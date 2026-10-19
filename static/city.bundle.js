var zh=0,uc=1,Bh=2;var dc=1,ta=2,Gn=3,ni=0,Vt=1,_n=2,Ln=0,Hi=1,Nr=2,fc=3,pc=4,kh=5,bi=100,Vh=101,Hh=102,Gh=103,Wh=104,Xh=200,qh=201,Yh=202,Zh=203,So=204,To=205,$h=206,Jh=207,Kh=208,jh=209,Qh=210,eu=211,tu=212,nu=213,iu=214,na=0,ia=1,sa=2,Gi=3,ra=4,oa=5,aa=6,la=7,ca=0,su=1,ru=2,li=0,ha=1,ua=2,da=3,Ps=4,fa=5,pa=6,ma=7;var mc=300,Ji=301,Ki=302,ga=303,xa=304,Fr=306,Wi=1e3,Mi=1001,Eo=1002,Qt=1003,ou=1004;var Or=1005;var In=1006,_a=1007;var wi=1008;var Dn=1009,gc=1010,xc=1011,Ls=1012,ya=1013,Ai=1014,Un=1015,yn=1016,va=1017,Ma=1018,Ds=1020,_c=35902,yc=35899,vc=1021,Mc=1022,vn=1023,ys=1026,Us=1027,ba=1028,Sa=1029,bc=1030,Ta=1031;var Ea=1033,zr=33776,Br=33777,kr=33778,Vr=33779,wa=35840,Aa=35841,Ca=35842,Ra=35843,Ia=36196,Pa=37492,La=37496,Da=37808,Ua=37809,Na=37810,Fa=37811,Oa=37812,za=37813,Ba=37814,ka=37815,Va=37816,Ha=37817,Ga=37818,Wa=37819,Xa=37820,qa=37821,Ya=36492,Za=36494,$a=36495,Ja=36283,Ka=36284,ja=36285,Qa=36286;var ar=2300,wo=2301,bo=2302,nc=2400,ic=2401,sc=2402;var au=3200,lu=3201;var el=0,cu=1,ci="",At="srgb",Xi="srgb-linear",lr="linear",dt="srgb";var Vi=7680;var rc=519,hu=512,uu=513,du=514,Sc=515,fu=516,pu=517,mu=518,gu=519,oc=35044,Tc=35048;var Ec="300 es",Rn=2e3,cr=2001;var ii=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Gt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],lh=1234567,ir=Math.PI/180,vs=180/Math.PI;function Ns(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Gt[i&255]+Gt[i>>8&255]+Gt[i>>16&255]+Gt[i>>24&255]+"-"+Gt[e&255]+Gt[e>>8&255]+"-"+Gt[e>>16&15|64]+Gt[e>>24&255]+"-"+Gt[t&63|128]+Gt[t>>8&255]+"-"+Gt[t>>16&255]+Gt[t>>24&255]+Gt[n&255]+Gt[n>>8&255]+Gt[n>>16&255]+Gt[n>>24&255]).toLowerCase()}function Ke(i,e,t){return Math.max(e,Math.min(t,i))}function wc(i,e){return(i%e+e)%e}function Ud(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Nd(i,e,t){return i!==e?(t-i)/(e-i):0}function sr(i,e,t){return(1-t)*i+t*e}function Fd(i,e,t,n){return sr(i,e,1-Math.exp(-t*n))}function Od(i,e=1){return e-Math.abs(wc(i,e*2)-e)}function zd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Bd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function kd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Vd(i,e){return i+Math.random()*(e-i)}function Hd(i){return i*(.5-Math.random())}function Gd(i){i!==void 0&&(lh=i);let e=lh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Wd(i){return i*ir}function Xd(i){return i*vs}function qd(i){return(i&i-1)===0&&i!==0}function Yd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Zd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function $d(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(a*u,l*h,l*d,a*c);break;case"YZY":i.set(l*d,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*d,a*u,a*c);break;case"XZX":i.set(a*u,l*m,l*f,a*c);break;case"YXY":i.set(l*f,a*u,l*m,a*c);break;case"ZYZ":i.set(l*m,l*f,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function xs(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Zt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var hi={DEG2RAD:ir,RAD2DEG:vs,generateUUID:Ns,clamp:Ke,euclideanModulo:wc,mapLinear:Ud,inverseLerp:Nd,lerp:sr,damp:Fd,pingpong:Od,smoothstep:zd,smootherstep:Bd,randInt:kd,randFloat:Vd,randFloatSpread:Hd,seededRandom:Gd,degToRad:Wd,radToDeg:Xd,isPowerOfTwo:qd,ceilPowerOfTwo:Yd,floorPowerOfTwo:Zd,setQuaternionFromProperEuler:$d,normalize:Zt,denormalize:xs},be=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Bt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[o+0],f=r[o+1],m=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=m,e[t+3]=x;return}if(h!==x||l!==d||c!==f||u!==m){let g=1-a,p=l*d+c*f+u*m+h*x,v=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let b=Math.sqrt(y),E=Math.atan2(b,p*v);g=Math.sin(g*E)/b,a=Math.sin(a*E)/b}let M=a*v;if(l=l*g+d*M,c=c*g+f*M,u=u*g+m*M,h=h*g+x*M,g===1-a){let b=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=b,c*=b,u*=b,h*=b}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return e[t]=a*m+u*h+l*f-c*d,e[t+1]=l*m+u*d+c*h-a*f,e[t+2]=c*m+u*f+a*d-l*h,e[t+3]=u*m-a*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),d=l(n/2),f=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h-d*f*m;break;case"YXZ":this._x=d*u*h+c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h+d*f*m;break;case"ZXY":this._x=d*u*h-c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h-d*f*m;break;case"ZYX":this._x=d*u*h-c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h+d*f*m;break;case"YZX":this._x=d*u*h+c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h-d*f*m;break;case"XZY":this._x=d*u*h-c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ch.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ch.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Rl.copy(this).projectOnVector(e),this.sub(Rl)}reflect(e){return this.sub(Rl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Rl=new O,ch=new Bt,$e=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],m=n[8],x=s[0],g=s[3],p=s[6],v=s[1],y=s[4],M=s[7],b=s[2],E=s[5],R=s[8];return r[0]=o*x+a*v+l*b,r[3]=o*g+a*y+l*E,r[6]=o*p+a*M+l*R,r[1]=c*x+u*v+h*b,r[4]=c*g+u*y+h*E,r[7]=c*p+u*M+h*R,r[2]=d*x+f*v+m*b,r[5]=d*g+f*y+m*E,r[8]=d*p+f*M+m*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*r,f=c*r-o*l,m=t*h+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=h*x,e[1]=(s*c-u*n)*x,e[2]=(a*n-s*o)*x,e[3]=d*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Il.makeScale(e,t)),this}rotate(e){return this.premultiply(Il.makeRotation(-e)),this}translate(e,t){return this.premultiply(Il.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Il=new $e;function Ac(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function hr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function xu(){let i=hr("canvas");return i.style.display="block",i}var hh={};function Ms(i){i in hh||(hh[i]=!0,console.warn(i))}function _u(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var uh=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dh=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jd(){let i={enabled:!0,workingColorSpace:Xi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===dt&&(s.r=ti(s.r),s.g=ti(s.g),s.b=ti(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===dt&&(s.r=_s(s.r),s.g=_s(s.g),s.b=_s(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ci?lr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ms("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ms("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Xi]:{primaries:e,whitePoint:n,transfer:lr,toXYZ:uh,fromXYZ:dh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:At},outputColorSpaceConfig:{drawingBufferColorSpace:At}},[At]:{primaries:e,whitePoint:n,transfer:dt,toXYZ:uh,fromXYZ:dh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:At}}}),i}var st=Jd();function ti(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function _s(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ss,Ao=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ss===void 0&&(ss=hr("canvas")),ss.width=e.width,ss.height=e.height;let s=ss.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ss}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=hr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ti(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ti(t[n]/255)*255):t[n]=ti(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Kd=0,bs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=Ns(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Pl(s[o].image)):r.push(Pl(s[o]))}else r=Pl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Pl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ao.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var jd=0,Ll=new O,$t=class i extends ii{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Mi,s=Mi,r=In,o=wi,a=vn,l=Dn,c=i.DEFAULT_ANISOTROPY,u=ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=Ns(),this.name="",this.source=new bs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ll).x}get height(){return this.source.getSize(Ll).y}get depth(){return this.source.getSize(Ll).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==mc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Wi:e.x=e.x-Math.floor(e.x);break;case Mi:e.x=e.x<0?0:1;break;case Eo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Wi:e.y=e.y-Math.floor(e.y);break;case Mi:e.y=e.y<0?0:1;break;case Eo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};$t.DEFAULT_IMAGE=null;$t.DEFAULT_MAPPING=mc;$t.DEFAULT_ANISOTROPY=1;var mt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,M=(f+1)/2,b=(p+1)/2,E=(u+d)/4,R=(h+x)/4,D=(m+g)/4;return y>M&&y>b?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=E/n,r=R/n):M>b?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=E/s,r=D/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=R/r,s=D/r),this.set(n,s,r,t),this}let v=Math.sqrt((g-m)*(g-m)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(h-x)/v,this.z=(d-u)/v,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this.w=Ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this.w=Ke(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Co=class extends ii{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:In,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new $t(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:In,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new bs(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xt=class extends Co{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ur=class extends $t{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ro=class extends $t{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gn=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,wn):wn.fromBufferAttribute(r,o),wn.applyMatrix4(e.matrixWorld),this.expandByPoint(wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Kr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Kr.copy(n.boundingBox)),Kr.applyMatrix4(e.matrixWorld),this.union(Kr)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,wn),wn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter($s),jr.subVectors(this.max,$s),rs.subVectors(e.a,$s),os.subVectors(e.b,$s),as.subVectors(e.c,$s),pi.subVectors(os,rs),mi.subVectors(as,os),Oi.subVectors(rs,as);let t=[0,-pi.z,pi.y,0,-mi.z,mi.y,0,-Oi.z,Oi.y,pi.z,0,-pi.x,mi.z,0,-mi.x,Oi.z,0,-Oi.x,-pi.y,pi.x,0,-mi.y,mi.x,0,-Oi.y,Oi.x,0];return!Dl(t,rs,os,as,jr)||(t=[1,0,0,0,1,0,0,0,1],!Dl(t,rs,os,as,jr))?!1:(Qr.crossVectors(pi,mi),t=[Qr.x,Qr.y,Qr.z],Dl(t,rs,os,as,jr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Jn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Jn=[new O,new O,new O,new O,new O,new O,new O,new O],wn=new O,Kr=new gn,rs=new O,os=new O,as=new O,pi=new O,mi=new O,Oi=new O,$s=new O,jr=new O,Qr=new O,zi=new O;function Dl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){zi.fromArray(i,r);let a=s.x*Math.abs(zi.x)+s.y*Math.abs(zi.y)+s.z*Math.abs(zi.z),l=e.dot(zi),c=t.dot(zi),u=n.dot(zi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Qd=new gn,Js=new O,Ul=new O,Hn=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Qd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Js.subVectors(e,this.center);let t=Js.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Js,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ul.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Js.copy(e.center).add(Ul)),this.expandByPoint(Js.copy(e.center).sub(Ul))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Kn=new O,Nl=new O,eo=new O,gi=new O,Fl=new O,to=new O,Ol=new O,Ss=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Kn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Kn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Kn.copy(this.origin).addScaledVector(this.direction,t),Kn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Nl.copy(e).add(t).multiplyScalar(.5),eo.copy(t).sub(e).normalize(),gi.copy(this.origin).sub(Nl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(eo),a=gi.dot(this.direction),l=-gi.dot(eo),c=gi.lengthSq(),u=Math.abs(1-o*o),h,d,f,m;if(u>0)if(h=o*l-a,d=o*a-l,m=r*u,h>=0)if(d>=-m)if(d<=m){let x=1/u;h*=x,d*=x,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-m?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=m?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Nl).addScaledVector(eo,d),f}intersectSphere(e,t){Kn.subVectors(e.center,this.origin);let n=Kn.dot(this.direction),s=Kn.dot(Kn)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Kn)!==null}intersectTriangle(e,t,n,s,r){Fl.subVectors(t,e),to.subVectors(n,e),Ol.crossVectors(Fl,to);let o=this.direction.dot(Ol),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;gi.subVectors(this.origin,e);let l=a*this.direction.dot(to.crossVectors(gi,to));if(l<0)return null;let c=a*this.direction.dot(Fl.cross(gi));if(c<0||l+c>o)return null;let u=-a*gi.dot(Ol);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ht=class i{constructor(e,t,n,s,r,o,a,l,c,u,h,d,f,m,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,h,d,f,m,x,g)}set(e,t,n,s,r,o,a,l,c,u,h,d,f,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/ls.setFromMatrixColumn(e,0).length(),r=1/ls.setFromMatrixColumn(e,1).length(),o=1/ls.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,f=o*h,m=a*u,x=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+m*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=m+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,m=c*u,x=c*h;t[0]=d+x*a,t[4]=m*a-f,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-m,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,m=c*u,x=c*h;t[0]=d-x*a,t[4]=-o*h,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*u,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*u,f=o*h,m=a*u,x=a*h;t[0]=l*u,t[4]=m*c-f,t[8]=d*c+x,t[1]=l*h,t[5]=x*c+d,t[9]=f*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,m=a*l,x=a*c;t[0]=l*u,t[4]=x-d*h,t[8]=m*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*h+m,t[10]=d-x*h}else if(e.order==="XZY"){let d=o*l,f=o*c,m=a*l,x=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+x,t[5]=o*u,t[9]=f*h-m,t[2]=m*h-f,t[6]=a*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ef,e,tf)}lookAt(e,t,n){let s=this.elements;return on.subVectors(e,t),on.lengthSq()===0&&(on.z=1),on.normalize(),xi.crossVectors(n,on),xi.lengthSq()===0&&(Math.abs(n.z)===1?on.x+=1e-4:on.z+=1e-4,on.normalize(),xi.crossVectors(n,on)),xi.normalize(),no.crossVectors(on,xi),s[0]=xi.x,s[4]=no.x,s[8]=on.x,s[1]=xi.y,s[5]=no.y,s[9]=on.y,s[2]=xi.z,s[6]=no.z,s[10]=on.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],m=n[2],x=n[6],g=n[10],p=n[14],v=n[3],y=n[7],M=n[11],b=n[15],E=s[0],R=s[4],D=s[8],T=s[12],w=s[1],F=s[5],k=s[9],_=s[13],I=s[2],z=s[6],V=s[10],J=s[14],A=s[3],L=s[7],W=s[11],N=s[15];return r[0]=o*E+a*w+l*I+c*A,r[4]=o*R+a*F+l*z+c*L,r[8]=o*D+a*k+l*V+c*W,r[12]=o*T+a*_+l*J+c*N,r[1]=u*E+h*w+d*I+f*A,r[5]=u*R+h*F+d*z+f*L,r[9]=u*D+h*k+d*V+f*W,r[13]=u*T+h*_+d*J+f*N,r[2]=m*E+x*w+g*I+p*A,r[6]=m*R+x*F+g*z+p*L,r[10]=m*D+x*k+g*V+p*W,r[14]=m*T+x*_+g*J+p*N,r[3]=v*E+y*w+M*I+b*A,r[7]=v*R+y*F+M*z+b*L,r[11]=v*D+y*k+M*V+b*W,r[15]=v*T+y*_+M*J+b*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+r*l*h-s*c*h-r*a*d+n*c*d+s*a*f-n*l*f)+x*(+t*l*f-t*c*d+r*o*d-s*o*f+s*c*u-r*l*u)+g*(+t*c*h-t*a*f-r*o*h+n*o*f+r*a*u-n*c*u)+p*(-s*a*u-t*l*h+t*a*d+s*o*h-n*o*d+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],m=e[12],x=e[13],g=e[14],p=e[15],v=h*g*c-x*d*c+x*l*f-a*g*f-h*l*p+a*d*p,y=m*d*c-u*g*c-m*l*f+o*g*f+u*l*p-o*d*p,M=u*x*c-m*h*c+m*a*f-o*x*f-u*a*p+o*h*p,b=m*h*l-u*x*l-m*a*d+o*x*d+u*a*g-o*h*g,E=t*v+n*y+s*M+r*b;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/E;return e[0]=v*R,e[1]=(x*d*r-h*g*r-x*s*f+n*g*f+h*s*p-n*d*p)*R,e[2]=(a*g*r-x*l*r+x*s*c-n*g*c-a*s*p+n*l*p)*R,e[3]=(h*l*r-a*d*r-h*s*c+n*d*c+a*s*f-n*l*f)*R,e[4]=y*R,e[5]=(u*g*r-m*d*r+m*s*f-t*g*f-u*s*p+t*d*p)*R,e[6]=(m*l*r-o*g*r-m*s*c+t*g*c+o*s*p-t*l*p)*R,e[7]=(o*d*r-u*l*r+u*s*c-t*d*c-o*s*f+t*l*f)*R,e[8]=M*R,e[9]=(m*h*r-u*x*r-m*n*f+t*x*f+u*n*p-t*h*p)*R,e[10]=(o*x*r-m*a*r+m*n*c-t*x*c-o*n*p+t*a*p)*R,e[11]=(u*a*r-o*h*r-u*n*c+t*h*c+o*n*f-t*a*f)*R,e[12]=b*R,e[13]=(u*x*s-m*h*s+m*n*d-t*x*d-u*n*g+t*h*g)*R,e[14]=(m*a*s-o*x*s-m*n*l+t*x*l+o*n*g-t*a*g)*R,e[15]=(o*h*s-u*a*s+u*n*l-t*h*l-o*n*d+t*a*d)*R,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,d=r*c,f=r*u,m=r*h,x=o*u,g=o*h,p=a*h,v=l*c,y=l*u,M=l*h,b=n.x,E=n.y,R=n.z;return s[0]=(1-(x+p))*b,s[1]=(f+M)*b,s[2]=(m-y)*b,s[3]=0,s[4]=(f-M)*E,s[5]=(1-(d+p))*E,s[6]=(g+v)*E,s[7]=0,s[8]=(m+y)*R,s[9]=(g-v)*R,s[10]=(1-(d+x))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=ls.set(s[0],s[1],s[2]).length(),o=ls.set(s[4],s[5],s[6]).length(),a=ls.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],An.copy(this);let c=1/r,u=1/o,h=1/a;return An.elements[0]*=c,An.elements[1]*=c,An.elements[2]*=c,An.elements[4]*=u,An.elements[5]*=u,An.elements[6]*=u,An.elements[8]*=h,An.elements[9]*=h,An.elements[10]*=h,t.setFromRotationMatrix(An),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Rn,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),m,x;if(l)m=r/(o-r),x=o*r/(o-r);else if(a===Rn)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===cr)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Rn,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),m,x;if(l)m=1/(o-r),x=o/(o-r);else if(a===Rn)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===cr)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ls=new O,An=new ht,ef=new O(0,0,0),tf=new O(1,1,1),xi=new O,no=new O,on=new O,fh=new ht,ph=new Bt,en=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ke(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return fh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ph.setFromEuler(this),this.setFromQuaternion(ph,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};en.DEFAULT_ORDER="XYZ";var dr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},nf=0,mh=new O,cs=new Bt,jn=new ht,io=new O,Ks=new O,sf=new O,rf=new Bt,gh=new O(1,0,0),xh=new O(0,1,0),_h=new O(0,0,1),yh={type:"added"},of={type:"removed"},hs={type:"childadded",child:null},zl={type:"childremoved",child:null},Rt=class i extends ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nf++}),this.uuid=Ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new en,n=new Bt,s=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ht},normalMatrix:{value:new $e}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return cs.setFromAxisAngle(e,t),this.quaternion.multiply(cs),this}rotateOnWorldAxis(e,t){return cs.setFromAxisAngle(e,t),this.quaternion.premultiply(cs),this}rotateX(e){return this.rotateOnAxis(gh,e)}rotateY(e){return this.rotateOnAxis(xh,e)}rotateZ(e){return this.rotateOnAxis(_h,e)}translateOnAxis(e,t){return mh.copy(e).applyQuaternion(this.quaternion),this.position.add(mh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(gh,e)}translateY(e){return this.translateOnAxis(xh,e)}translateZ(e){return this.translateOnAxis(_h,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(jn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?io.copy(e):io.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?jn.lookAt(Ks,io,this.up):jn.lookAt(io,Ks,this.up),this.quaternion.setFromRotationMatrix(jn),s&&(jn.extractRotation(s.matrixWorld),cs.setFromRotationMatrix(jn),this.quaternion.premultiply(cs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(yh),hs.child=e,this.dispatchEvent(hs),hs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(of),zl.child=e,this.dispatchEvent(zl),zl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),jn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),jn.multiply(e.parent.matrixWorld)),e.applyMatrix4(jn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(yh),hs.child=e,this.dispatchEvent(hs),hs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,e,sf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,rf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Rt.DEFAULT_UP=new O(0,1,0);Rt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Cn=new O,Qn=new O,Bl=new O,ei=new O,us=new O,ds=new O,vh=new O,kl=new O,Vl=new O,Hl=new O,Gl=new mt,Wl=new mt,Xl=new mt,vi=class i{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Cn.subVectors(e,t),s.cross(Cn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Cn.subVectors(s,t),Qn.subVectors(n,t),Bl.subVectors(e,t);let o=Cn.dot(Cn),a=Cn.dot(Qn),l=Cn.dot(Bl),c=Qn.dot(Qn),u=Qn.dot(Bl),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-a*u)*d,m=(o*u-a*l)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ei)===null?!1:ei.x>=0&&ei.y>=0&&ei.x+ei.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ei.x),l.addScaledVector(o,ei.y),l.addScaledVector(a,ei.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Gl.setScalar(0),Wl.setScalar(0),Xl.setScalar(0),Gl.fromBufferAttribute(e,t),Wl.fromBufferAttribute(e,n),Xl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Gl,r.x),o.addScaledVector(Wl,r.y),o.addScaledVector(Xl,r.z),o}static isFrontFacing(e,t,n,s){return Cn.subVectors(n,t),Qn.subVectors(e,t),Cn.cross(Qn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Cn.subVectors(this.c,this.b),Qn.subVectors(this.a,this.b),Cn.cross(Qn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;us.subVectors(s,n),ds.subVectors(r,n),kl.subVectors(e,n);let l=us.dot(kl),c=ds.dot(kl);if(l<=0&&c<=0)return t.copy(n);Vl.subVectors(e,s);let u=us.dot(Vl),h=ds.dot(Vl);if(u>=0&&h<=u)return t.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(us,o);Hl.subVectors(e,r);let f=us.dot(Hl),m=ds.dot(Hl);if(m>=0&&f<=m)return t.copy(r);let x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(ds,a);let g=u*m-f*h;if(g<=0&&h-u>=0&&f-m>=0)return vh.subVectors(r,s),a=(h-u)/(h-u+(f-m)),t.copy(s).addScaledVector(vh,a);let p=1/(g+x+d);return o=x*p,a=d*p,t.copy(n).addScaledVector(us,o).addScaledVector(ds,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},yu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_i={h:0,s:0,l:0},so={h:0,s:0,l:0};function ql(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var He=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=At){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=st.workingColorSpace){if(e=wc(e,1),t=Ke(t,0,1),n=Ke(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=ql(o,r,e+1/3),this.g=ql(o,r,e),this.b=ql(o,r,e-1/3)}return st.colorSpaceToWorking(this,s),this}setStyle(e,t=At){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=At){let n=yu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ti(e.r),this.g=ti(e.g),this.b=ti(e.b),this}copyLinearToSRGB(e){return this.r=_s(e.r),this.g=_s(e.g),this.b=_s(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=At){return st.workingToColorSpace(Wt.copy(this),e),Math.round(Ke(Wt.r*255,0,255))*65536+Math.round(Ke(Wt.g*255,0,255))*256+Math.round(Ke(Wt.b*255,0,255))}getHexString(e=At){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(Wt.copy(this),t);let n=Wt.r,s=Wt.g,r=Wt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(Wt.copy(this),t),e.r=Wt.r,e.g=Wt.g,e.b=Wt.b,e}getStyle(e=At){st.workingToColorSpace(Wt.copy(this),e);let t=Wt.r,n=Wt.g,s=Wt.b;return e!==At?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(_i),this.setHSL(_i.h+e,_i.s+t,_i.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(_i),e.getHSL(so);let n=sr(_i.h,so.h,t),s=sr(_i.s,so.s,t),r=sr(_i.l,so.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Wt=new He;He.NAMES=yu;var af=0,Pn=class extends ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:af++}),this.uuid=Ns(),this.name="",this.type="Material",this.blending=Hi,this.side=ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=So,this.blendDst=To,this.blendEquation=bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=Gi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vi,this.stencilZFail=Vi,this.stencilZPass=Vi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Hi&&(n.blending=this.blending),this.side!==ni&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==So&&(n.blendSrc=this.blendSrc),this.blendDst!==To&&(n.blendDst=this.blendDst),this.blendEquation!==bi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Gi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==rc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Vi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Vi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Vi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ft=class extends Pn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.combine=ca,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ct=new O,ro=new be,lf=0,zt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:lf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=oc,this.updateRanges=[],this.gpuType=Un,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ro.fromBufferAttribute(this,t),ro.applyMatrix3(e),this.setXY(t,ro.x,ro.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix3(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix4(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyNormalMatrix(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.transformDirection(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=xs(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Zt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=xs(t,this.array)),t}setX(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=xs(t,this.array)),t}setY(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=xs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=xs(t,this.array)),t}setW(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),n=Zt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),n=Zt(n,this.array),s=Zt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),n=Zt(n,this.array),s=Zt(s,this.array),r=Zt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==oc&&(e.usage=this.usage),e}};var fr=class extends zt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var pr=class extends zt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var et=class extends zt{constructor(e,t,n){super(new Float32Array(e),t,n)}},cf=0,mn=new ht,Yl=new Rt,fs=new O,an=new gn,js=new gn,Nt=new O,vt=class i extends ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cf++}),this.uuid=Ns(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ac(e)?pr:fr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $e().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return mn.makeRotationFromQuaternion(e),this.applyMatrix4(mn),this}rotateX(e){return mn.makeRotationX(e),this.applyMatrix4(mn),this}rotateY(e){return mn.makeRotationY(e),this.applyMatrix4(mn),this}rotateZ(e){return mn.makeRotationZ(e),this.applyMatrix4(mn),this}translate(e,t,n){return mn.makeTranslation(e,t,n),this.applyMatrix4(mn),this}scale(e,t,n){return mn.makeScale(e,t,n),this.applyMatrix4(mn),this}lookAt(e){return Yl.lookAt(e),Yl.updateMatrix(),this.applyMatrix4(Yl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fs).negate(),this.translate(fs.x,fs.y,fs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new et(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];an.setFromBufferAttribute(r),this.morphTargetsRelative?(Nt.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(Nt),Nt.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(Nt)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(an.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];js.setFromBufferAttribute(a),this.morphTargetsRelative?(Nt.addVectors(an.min,js.min),an.expandByPoint(Nt),Nt.addVectors(an.max,js.max),an.expandByPoint(Nt)):(an.expandByPoint(js.min),an.expandByPoint(js.max))}an.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Nt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Nt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Nt.fromBufferAttribute(a,c),l&&(fs.fromBufferAttribute(e,c),Nt.add(fs)),s=Math.max(s,n.distanceToSquared(Nt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new zt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let D=0;D<n.count;D++)a[D]=new O,l[D]=new O;let c=new O,u=new O,h=new O,d=new be,f=new be,m=new be,x=new O,g=new O;function p(D,T,w){c.fromBufferAttribute(n,D),u.fromBufferAttribute(n,T),h.fromBufferAttribute(n,w),d.fromBufferAttribute(r,D),f.fromBufferAttribute(r,T),m.fromBufferAttribute(r,w),u.sub(c),h.sub(c),f.sub(d),m.sub(d);let F=1/(f.x*m.y-m.x*f.y);isFinite(F)&&(x.copy(u).multiplyScalar(m.y).addScaledVector(h,-f.y).multiplyScalar(F),g.copy(h).multiplyScalar(f.x).addScaledVector(u,-m.x).multiplyScalar(F),a[D].add(x),a[T].add(x),a[w].add(x),l[D].add(g),l[T].add(g),l[w].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let D=0,T=v.length;D<T;++D){let w=v[D],F=w.start,k=w.count;for(let _=F,I=F+k;_<I;_+=3)p(e.getX(_+0),e.getX(_+1),e.getX(_+2))}let y=new O,M=new O,b=new O,E=new O;function R(D){b.fromBufferAttribute(s,D),E.copy(b);let T=a[D];y.copy(T),y.sub(b.multiplyScalar(b.dot(T))).normalize(),M.crossVectors(E,T);let F=M.dot(l[D])<0?-1:1;o.setXYZW(D,y.x,y.y,y.z,F)}for(let D=0,T=v.length;D<T;++D){let w=v[D],F=w.start,k=w.count;for(let _=F,I=F+k;_<I;_+=3)R(e.getX(_+0)),R(e.getX(_+1)),R(e.getX(_+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new zt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new O,r=new O,o=new O,a=new O,l=new O,c=new O,u=new O,h=new O;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(u),l.add(u),c.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Nt.fromBufferAttribute(e,t),Nt.normalize(),e.setXYZ(t,Nt.x,Nt.y,Nt.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),f=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*u;for(let p=0;p<u;p++)d[m++]=c[f++]}return new zt(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mh=new ht,Bi=new Ss,oo=new Hn,bh=new O,ao=new O,lo=new O,co=new O,Zl=new O,ho=new O,Sh=new O,uo=new O,ke=class extends Rt{constructor(e=new vt,t=new Ft){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ho.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(Zl.fromBufferAttribute(h,e),o?ho.addScaledVector(Zl,u):ho.addScaledVector(Zl.sub(t),u))}t.add(ho)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),oo.copy(n.boundingSphere),oo.applyMatrix4(r),Bi.copy(e.ray).recast(e.near),!(oo.containsPoint(Bi.origin)===!1&&(Bi.intersectSphere(oo,bh)===null||Bi.origin.distanceToSquared(bh)>(e.far-e.near)**2))&&(Mh.copy(r).invert(),Bi.copy(e.ray).applyMatrix4(Mh),!(n.boundingBox!==null&&Bi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Bi)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],v=Math.max(g.start,f.start),y=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let M=v,b=y;M<b;M+=3){let E=a.getX(M),R=a.getX(M+1),D=a.getX(M+2);s=fo(this,p,e,n,c,u,h,E,R,D),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let v=a.getX(g),y=a.getX(g+1),M=a.getX(g+2);s=fo(this,o,e,n,c,u,h,v,y,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],v=Math.max(g.start,f.start),y=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let M=v,b=y;M<b;M+=3){let E=M,R=M+1,D=M+2;s=fo(this,p,e,n,c,u,h,E,R,D),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let v=g,y=g+1,M=g+2;s=fo(this,o,e,n,c,u,h,v,y,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function hf(i,e,t,n,s,r,o,a){let l;if(e.side===Vt?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===ni,a),l===null)return null;uo.copy(a),uo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(uo);return c<t.near||c>t.far?null:{distance:c,point:uo.clone(),object:i}}function fo(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,ao),i.getVertexPosition(l,lo),i.getVertexPosition(c,co);let u=hf(i,e,t,n,ao,lo,co,Sh);if(u){let h=new O;vi.getBarycoord(Sh,ao,lo,co,h),s&&(u.uv=vi.getInterpolatedAttribute(s,a,l,c,h,new be)),r&&(u.uv1=vi.getInterpolatedAttribute(r,a,l,c,h,new be)),o&&(u.normal=vi.getInterpolatedAttribute(o,a,l,c,h,new O),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new O,materialIndex:0};vi.getNormal(ao,lo,co,d.normal),u.face=d,u.barycoord=h}return u}var Jt=class i extends vt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new et(c,3)),this.setAttribute("normal",new et(u,3)),this.setAttribute("uv",new et(h,2));function m(x,g,p,v,y,M,b,E,R,D,T){let w=M/R,F=b/D,k=M/2,_=b/2,I=E/2,z=R+1,V=D+1,J=0,A=0,L=new O;for(let W=0;W<V;W++){let N=W*F-_;for(let oe=0;oe<z;oe++){let j=oe*w-k;L[x]=j*v,L[g]=N*y,L[p]=I,c.push(L.x,L.y,L.z),L[x]=0,L[g]=0,L[p]=E>0?1:-1,u.push(L.x,L.y,L.z),h.push(oe/R),h.push(1-W/D),J+=1}}for(let W=0;W<D;W++)for(let N=0;N<R;N++){let oe=d+N+z*W,j=d+N+z*(W+1),ne=d+(N+1)+z*(W+1),K=d+(N+1)+z*W;l.push(oe,j,K),l.push(j,ne,K),A+=6}a.addGroup(f,A,T),f+=A,d+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ji(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function qt(i){let e={};for(let t=0;t<i.length;t++){let n=ji(i[t]);for(let s in n)e[s]=n[s]}return e}function uf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Cc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var ui={clone:ji,merge:qt},df=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ff=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,It=class extends Pn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=df,this.fragmentShader=ff,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ji(e.uniforms),this.uniformsGroups=uf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},mr=class extends Rt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=Rn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},yi=new O,Th=new be,Eh=new be,Ot=class extends mr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=vs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ir*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return vs*2*Math.atan(Math.tan(ir*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(yi.x,yi.y).multiplyScalar(-e/yi.z),yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(yi.x,yi.y).multiplyScalar(-e/yi.z)}getViewSize(e,t){return this.getViewBounds(e,Th,Eh),t.subVectors(Eh,Th)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ir*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ps=-90,ms=1,Io=class extends Rt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ot(ps,ms,e,t);s.layers=this.layers,this.add(s);let r=new Ot(ps,ms,e,t);r.layers=this.layers,this.add(r);let o=new Ot(ps,ms,e,t);o.layers=this.layers,this.add(o);let a=new Ot(ps,ms,e,t);a.layers=this.layers,this.add(a);let l=new Ot(ps,ms,e,t);l.layers=this.layers,this.add(l);let c=new Ot(ps,ms,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Rn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===cr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},gr=class extends $t{constructor(e=[],t=Ji,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Po=class extends Xt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new gr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Jt(5,5,5),r=new It({name:"CubemapFromEquirect",uniforms:ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Vt,blending:Ln});r.uniforms.tEquirect.value=t;let o=new ke(s,r),a=t.minFilter;return t.minFilter===wi&&(t.minFilter=In),new Io(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Qe=class extends Rt{constructor(){super(),this.isGroup=!0,this.type="Group"}},pf={type:"move"},Ts=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(pf)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Qe;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},xr=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new He(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var qi=class extends Rt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new en,this.environmentIntensity=1,this.environmentRotation=new en,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Lo=class extends $t{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Qt,u=Qt,h,d){super(null,o,a,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _r=class extends zt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},gs=new ht,wh=new ht,po=[],Ah=new gn,mf=new ht,Qs=new ke,er=new Hn,si=class extends ke{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new _r(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,mf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new gn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gs),Ah.copy(e.boundingBox).applyMatrix4(gs),this.boundingBox.union(Ah)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gs),er.copy(e.boundingSphere).applyMatrix4(gs),this.boundingSphere.union(er)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Qs.geometry=this.geometry,Qs.material=this.material,Qs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),er.copy(this.boundingSphere),er.applyMatrix4(n),e.ray.intersectsSphere(er)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,gs),wh.multiplyMatrices(n,gs),Qs.matrixWorld=wh,Qs.raycast(e,po);for(let o=0,a=po.length;o<a;o++){let l=po[o];l.instanceId=r,l.object=this,t.push(l)}po.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new _r(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Lo(new Float32Array(s*this.count),s,this.count,ba,Un));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},$l=new O,gf=new O,xf=new $e,Vn=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=$l.subVectors(n,t).cross(gf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta($l),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||xf.getNormalMatrix(e),s=this.coplanarPoint($l).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ki=new Hn,_f=new be(.5,.5),mo=new O,Es=class{constructor(e=new Vn,t=new Vn,n=new Vn,s=new Vn,r=new Vn,o=new Vn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Rn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],m=r[8],x=r[9],g=r[10],p=r[11],v=r[12],y=r[13],M=r[14],b=r[15];if(s[0].setComponents(c-o,f-u,p-m,b-v).normalize(),s[1].setComponents(c+o,f+u,p+m,b+v).normalize(),s[2].setComponents(c+a,f+h,p+x,b+y).normalize(),s[3].setComponents(c-a,f-h,p-x,b-y).normalize(),n)s[4].setComponents(l,d,g,M).normalize(),s[5].setComponents(c-l,f-d,p-g,b-M).normalize();else if(s[4].setComponents(c-l,f-d,p-g,b-M).normalize(),t===Rn)s[5].setComponents(c+l,f+d,p+g,b+M).normalize();else if(t===cr)s[5].setComponents(l,d,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ki.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ki.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ki)}intersectsSprite(e){ki.center.set(0,0,0);let t=_f.distanceTo(e.center);return ki.radius=.7071067811865476+t,ki.applyMatrix4(e.matrixWorld),this.intersectsSphere(ki)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(mo.x=s.normal.x>0?e.max.x:e.min.x,mo.y=s.normal.y>0?e.max.y:e.min.y,mo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(mo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Si=class extends Pn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new He(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Do=new O,Uo=new O,Ch=new ht,tr=new Ss,go=new Hn,Jl=new O,Rh=new O,ws=class extends Rt{constructor(e=new vt,t=new Si){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Do.fromBufferAttribute(t,s-1),Uo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Do.distanceTo(Uo);e.setAttribute("lineDistance",new et(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),go.copy(n.boundingSphere),go.applyMatrix4(s),go.radius+=r,e.ray.intersectsSphere(go)===!1)return;Ch.copy(s).invert(),tr.copy(e.ray).applyMatrix4(Ch);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let x=f,g=m-1;x<g;x+=c){let p=u.getX(x),v=u.getX(x+1),y=xo(this,e,tr,l,p,v,x);y&&t.push(y)}if(this.isLineLoop){let x=u.getX(m-1),g=u.getX(f),p=xo(this,e,tr,l,x,g,m-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let x=f,g=m-1;x<g;x+=c){let p=xo(this,e,tr,l,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=xo(this,e,tr,l,m-1,f,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function xo(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Do.fromBufferAttribute(a,s),Uo.fromBufferAttribute(a,r),t.distanceSqToSegment(Do,Uo,Jl,Rh)>n)return;Jl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Jl);if(!(c<e.near||c>e.far))return{distance:c,point:Rh.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Ih=new O,Ph=new O,yr=class extends ws{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Ih.fromBufferAttribute(t,s),Ph.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ih.distanceTo(Ph);e.setAttribute("lineDistance",new et(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var As=class extends Pn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Lh=new ht,ac=new Ss,_o=new Hn,yo=new O,vr=class extends Rt{constructor(e=new vt,t=new As){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_o.copy(n.boundingSphere),_o.applyMatrix4(s),_o.radius+=r,e.ray.intersectsSphere(_o)===!1)return;Lh.copy(s).invert(),ac.copy(e.ray).applyMatrix4(Lh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let m=d,x=f;m<x;m++){let g=c.getX(m);yo.fromBufferAttribute(h,g),Dh(yo,g,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let m=d,x=f;m<x;m++)yo.fromBufferAttribute(h,m),Dh(yo,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Dh(i,e,t,n,s,r,o){let a=ac.distanceSqToPoint(i);if(a<t){let l=new O;ac.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ri=class extends $t{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Mr=class extends $t{constructor(e,t,n=Ai,s,r,o,a=Qt,l=Qt,c,u=ys,h=1){if(u!==ys&&u!==Us)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new bs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},br=class extends $t{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Sr=class i extends vt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],u=t/2,h=Math.PI/2*e,d=t,f=2*h+d,m=n*2+r,x=s+1,g=new O,p=new O;for(let v=0;v<=m;v++){let y=0,M=0,b=0,E=0;if(v<=n){let T=v/n,w=T*Math.PI/2;M=-u-e*Math.cos(w),b=e*Math.sin(w),E=-e*Math.cos(w),y=T*h}else if(v<=n+r){let T=(v-n)/r;M=-u+T*t,b=e,E=0,y=h+T*d}else{let T=(v-n-r)/n,w=T*Math.PI/2;M=u+e*Math.sin(w),b=e*Math.cos(w),E=e*Math.sin(w),y=h+d+T*h}let R=Math.max(0,Math.min(1,y/f)),D=0;v===0?D=.5/s:v===m&&(D=-.5/s);for(let T=0;T<=s;T++){let w=T/s,F=w*Math.PI*2,k=Math.sin(F),_=Math.cos(F);p.x=-b*_,p.y=M,p.z=b*k,a.push(p.x,p.y,p.z),g.set(-b*_,E,b*k),g.normalize(),l.push(g.x,g.y,g.z),c.push(w+D,R)}if(v>0){let T=(v-1)*x;for(let w=0;w<s;w++){let F=T+w,k=T+w+1,_=v*x+w,I=v*x+w+1;o.push(F,k,_),o.push(k,I,_)}}}this.setIndex(o),this.setAttribute("position",new et(a,3)),this.setAttribute("normal",new et(l,3)),this.setAttribute("uv",new et(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Tr=class i extends vt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new O,u=new be;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let f=n+h/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new et(o,3)),this.setAttribute("normal",new et(a,3)),this.setAttribute("uv",new et(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},tn=class i extends vt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],m=0,x=[],g=n/2,p=0;v(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new et(h,3)),this.setAttribute("normal",new et(d,3)),this.setAttribute("uv",new et(f,2));function v(){let M=new O,b=new O,E=0,R=(t-e)/n;for(let D=0;D<=r;D++){let T=[],w=D/r,F=w*(t-e)+e;for(let k=0;k<=s;k++){let _=k/s,I=_*l+a,z=Math.sin(I),V=Math.cos(I);b.x=F*z,b.y=-w*n+g,b.z=F*V,h.push(b.x,b.y,b.z),M.set(z,R,V).normalize(),d.push(M.x,M.y,M.z),f.push(_,1-w),T.push(m++)}x.push(T)}for(let D=0;D<s;D++)for(let T=0;T<r;T++){let w=x[T][D],F=x[T+1][D],k=x[T+1][D+1],_=x[T][D+1];(e>0||T!==0)&&(u.push(w,F,_),E+=3),(t>0||T!==r-1)&&(u.push(F,k,_),E+=3)}c.addGroup(p,E,0),p+=E}function y(M){let b=m,E=new be,R=new O,D=0,T=M===!0?e:t,w=M===!0?1:-1;for(let k=1;k<=s;k++)h.push(0,g*w,0),d.push(0,w,0),f.push(.5,.5),m++;let F=m;for(let k=0;k<=s;k++){let I=k/s*l+a,z=Math.cos(I),V=Math.sin(I);R.x=T*V,R.y=g*w,R.z=T*z,h.push(R.x,R.y,R.z),d.push(0,w,0),E.x=z*.5+.5,E.y=V*.5*w+.5,f.push(E.x,E.y),m++}for(let k=0;k<s;k++){let _=b+k,I=F+k;M===!0?u.push(I,I+1,_):u.push(I+1,I,_),D+=3}c.addGroup(p,D,M===!0?1:2),p+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Yi=class i extends tn{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],d=n[s+1]-u,f=(o-u)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new be:new O);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new O,s=[],r=[],o=[],a=new O,l=new ht;for(let f=0;f<=e;f++){let m=f/e;s[f]=this.getTangentAt(m,new O)}r[0]=new O,o[0]=new O;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Ke(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Ke(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Er=class extends xn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new be){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},No=class extends Er{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Rc(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let d=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,f*=u,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var vo=new O,Kl=new Rc,jl=new Rc,Ql=new Rc,Cs=class extends xn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new O){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(vo.subVectors(s[0],s[1]).add(s[0]),c=vo);let h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(vo.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=vo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(u),f);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Kl.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,m,x,g),jl.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,m,x,g),Ql.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,m,x,g)}else this.curveType==="catmullrom"&&(Kl.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),jl.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),Ql.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(Kl.calc(l),jl.calc(l),Ql.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new O().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Uh(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function yf(i,e){let t=1-i;return t*t*e}function vf(i,e){return 2*(1-i)*i*e}function Mf(i,e){return i*i*e}function rr(i,e,t,n){return yf(i,e)+vf(i,t)+Mf(i,n)}function bf(i,e){let t=1-i;return t*t*t*e}function Sf(i,e){let t=1-i;return 3*t*t*i*e}function Tf(i,e){return 3*(1-i)*i*i*e}function Ef(i,e){return i*i*i*e}function or(i,e,t,n,s){return bf(i,e)+Sf(i,t)+Tf(i,n)+Ef(i,s)}var Fo=class extends xn{constructor(e=new be,t=new be,n=new be,s=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new be){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(or(e,s.x,r.x,o.x,a.x),or(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Oo=class extends xn{constructor(e=new O,t=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new O){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(or(e,s.x,r.x,o.x,a.x),or(e,s.y,r.y,o.y,a.y),or(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},zo=class extends xn{constructor(e=new be,t=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new be){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bo=class extends xn{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ko=class extends xn{constructor(e=new be,t=new be,n=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new be){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(rr(e,s.x,r.x,o.x),rr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wr=class extends xn{constructor(e=new O,t=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new O){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(rr(e,s.x,r.x,o.x),rr(e,s.y,r.y,o.y),rr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vo=class extends xn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new be){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Uh(a,l.x,c.x,u.x,h.x),Uh(a,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new be().fromArray(s))}return this}},wf=Object.freeze({__proto__:null,ArcCurve:No,CatmullRomCurve3:Cs,CubicBezierCurve:Fo,CubicBezierCurve3:Oo,EllipseCurve:Er,LineCurve:zo,LineCurve3:Bo,QuadraticBezierCurve:ko,QuadraticBezierCurve3:wr,SplineCurve:Vo});var Ar=class i extends vt{constructor(e=[new be(0,-.5),new be(.5,0),new be(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Ke(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/t,h=new O,d=new be,f=new O,m=new O,x=new O,g=0,p=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:g=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,f.x=p*1,f.y=-g,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:g=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(m)}for(let v=0;v<=t;v++){let y=n+v*u*s,M=Math.sin(y),b=Math.cos(y);for(let E=0;E<=e.length-1;E++){h.x=e[E].x*M,h.y=e[E].y,h.z=e[E].x*b,o.push(h.x,h.y,h.z),d.x=v/t,d.y=E/(e.length-1),a.push(d.x,d.y);let R=l[3*E+0]*M,D=l[3*E+1],T=l[3*E+0]*b;c.push(R,D,T)}}for(let v=0;v<t;v++)for(let y=0;y<e.length-1;y++){let M=y+v*e.length,b=M,E=M+e.length,R=M+e.length+1,D=M+1;r.push(b,E,D),r.push(R,D,E)}this.setIndex(r),this.setAttribute("position",new et(o,3)),this.setAttribute("uv",new et(a,2)),this.setAttribute("normal",new et(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var ln=class i extends vt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=e/a,d=t/l,f=[],m=[],x=[],g=[];for(let p=0;p<u;p++){let v=p*d-o;for(let y=0;y<c;y++){let M=y*h-r;m.push(M,-v,0),x.push(0,0,1),g.push(y/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){let y=v+c*p,M=v+c*(p+1),b=v+1+c*(p+1),E=v+1+c*p;f.push(y,M,E),f.push(M,b,E)}this.setIndex(f),this.setAttribute("position",new et(m,3)),this.setAttribute("normal",new et(x,3)),this.setAttribute("uv",new et(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var nn=class i extends vt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new O,d=new O,f=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let v=[],y=p/n,M=0;p===0&&o===0?M=.5/t:p===n&&l===Math.PI&&(M=-.5/t);for(let b=0;b<=t;b++){let E=b/t;h.x=-e*Math.cos(s+E*r)*Math.sin(o+y*a),h.y=e*Math.cos(o+y*a),h.z=e*Math.sin(s+E*r)*Math.sin(o+y*a),m.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),g.push(E+M,1-y),v.push(c++)}u.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){let y=u[p][v+1],M=u[p][v],b=u[p+1][v],E=u[p+1][v+1];(p!==0||o>0)&&f.push(y,M,E),(p!==n-1||l<Math.PI)&&f.push(M,b,E)}this.setIndex(f),this.setAttribute("position",new et(m,3)),this.setAttribute("normal",new et(x,3)),this.setAttribute("uv",new et(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var oi=class i extends vt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],u=new O,h=new O,d=new O;for(let f=0;f<=n;f++)for(let m=0;m<=s;m++){let x=m/s*r,g=f/n*Math.PI*2;h.x=(e+t*Math.cos(g))*Math.cos(x),h.y=(e+t*Math.cos(g))*Math.sin(x),h.z=t*Math.sin(g),a.push(h.x,h.y,h.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(m/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=s;m++){let x=(s+1)*f+m-1,g=(s+1)*(f-1)+m-1,p=(s+1)*(f-1)+m,v=(s+1)*f+m;o.push(x,g,v),o.push(g,p,v)}this.setIndex(o),this.setAttribute("position",new et(a,3)),this.setAttribute("normal",new et(l,3)),this.setAttribute("uv",new et(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Cr=class i extends vt{constructor(e=new wr(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new O,l=new O,c=new be,u=new O,h=[],d=[],f=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new et(h,3)),this.setAttribute("normal",new et(d,3)),this.setAttribute("uv",new et(f,2));function x(){for(let y=0;y<t;y++)g(y);g(r===!1?t:0),v(),p()}function g(y){u=e.getPointAt(y/t,u);let M=o.normals[y],b=o.binormals[y];for(let E=0;E<=s;E++){let R=E/s*Math.PI*2,D=Math.sin(R),T=-Math.cos(R);l.x=T*M.x+D*b.x,l.y=T*M.y+D*b.y,l.z=T*M.z+D*b.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,h.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=t;y++)for(let M=1;M<=s;M++){let b=(s+1)*(y-1)+(M-1),E=(s+1)*y+(M-1),R=(s+1)*y+M,D=(s+1)*(y-1)+M;m.push(b,E,D),m.push(E,R,D)}}function v(){for(let y=0;y<=t;y++)for(let M=0;M<=s;M++)c.x=y/t,c.y=M/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new wf[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Rr=class extends It{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},kt=class extends Pn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=el,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ir=class extends kt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new be(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ke(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new He(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new He(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new He(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Pr=class extends Pn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=el,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.combine=ca,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ho=class extends Pn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=au,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Go=class extends Pn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Mo(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Af(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Zi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Wo=class extends Zi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nc,endingEnd:nc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ic:r=e,a=2*t-n;break;case sc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ic:o=e,l=2*n-t;break;case sc:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(s-t),x=m*m,g=x*m,p=-d*g+2*d*x-d*m,v=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,y=(-1-f)*g+(1.5+f)*x+.5*m,M=f*g-f*x;for(let b=0;b!==a;++b)r[b]=p*o[u+b]+v*o[c+b]+y*o[l+b]+M*o[h+b];return r}},Xo=class extends Zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}},qo=class extends Zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},cn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Mo(t,this.TimeBufferType),this.values=Mo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Mo(e.times,Array),values:Mo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new qo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Xo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Wo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ar:t=this.InterpolantFactoryMethodDiscrete;break;case wo:t=this.InterpolantFactoryMethodLinear;break;case bo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ar;case this.InterpolantFactoryMethodLinear:return wo;case this.InterpolantFactoryMethodSmooth:return bo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Af(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===bo,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*n,d=h-n,f=h+n;for(let m=0;m!==n;++m){let x=t[h+m];if(x!==t[d+m]||x!==t[f+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};cn.prototype.ValueTypeName="";cn.prototype.TimeBufferType=Float32Array;cn.prototype.ValueBufferType=Float32Array;cn.prototype.DefaultInterpolation=wo;var Ti=class extends cn{constructor(e,t,n){super(e,t,n)}};Ti.prototype.ValueTypeName="bool";Ti.prototype.ValueBufferType=Array;Ti.prototype.DefaultInterpolation=ar;Ti.prototype.InterpolantFactoryMethodLinear=void 0;Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var Yo=class extends cn{constructor(e,t,n,s){super(e,t,n,s)}};Yo.prototype.ValueTypeName="color";var Zo=class extends cn{constructor(e,t,n,s){super(e,t,n,s)}};Zo.prototype.ValueTypeName="number";var $o=class extends Zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)Bt.slerpFlat(r,0,o,c-a,o,c,l);return r}},Lr=class extends cn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new $o(this.times,this.values,this.getValueSize(),e)}};Lr.prototype.ValueTypeName="quaternion";Lr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ei=class extends cn{constructor(e,t,n){super(e,t,n)}};Ei.prototype.ValueTypeName="string";Ei.prototype.ValueBufferType=Array;Ei.prototype.DefaultInterpolation=ar;Ei.prototype.InterpolantFactoryMethodLinear=void 0;Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var Jo=class extends cn{constructor(e,t,n,s){super(e,t,n,s)}};Jo.prototype.ValueTypeName="vector";var Ko=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],m=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},vu=new Ko,jo=class{constructor(e){this.manager=e!==void 0?e:vu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};jo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Rs=class extends Rt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Dr=class extends Rs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new He(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ec=new ht,Nh=new O,Fh=new O,Qo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.mapType=Dn,this.map=null,this.mapPass=null,this.matrix=new ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Es,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Nh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Nh),Fh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Fh),t.updateMatrixWorld(),ec.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ec,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ec)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Oh=new ht,nr=new O,tc=new O,lc=class extends Qo{constructor(){super(new Ot(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new be(4,2),this._viewportCount=6,this._viewports=[new mt(2,1,1,1),new mt(0,1,1,1),new mt(3,1,1,1),new mt(1,1,1,1),new mt(3,0,1,1),new mt(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),nr.setFromMatrixPosition(e.matrixWorld),n.position.copy(nr),tc.copy(n.position),tc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(tc),n.updateMatrixWorld(),s.makeTranslation(-nr.x,-nr.y,-nr.z),Oh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Oh,n.coordinateSystem,n.reversedDepth)}},ai=class extends Rs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new lc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},$i=class extends mr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},cc=class extends Qo{constructor(){super(new $i(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Is=class extends Rs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.shadow=new cc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ea=class extends Ot{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Ur=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};var Ic="\\[\\]\\.:\\/",Cf=new RegExp("["+Ic+"]","g"),Pc="[^"+Ic+"]",Rf="[^"+Ic.replace("\\.","")+"]",If=/((?:WC+[\/:])*)/.source.replace("WC",Pc),Pf=/(WCOD+)?/.source.replace("WCOD",Rf),Lf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pc),Df=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pc),Uf=new RegExp("^"+If+Pf+Lf+Df+"$"),Nf=["material","materials","bones","map"],hc=class{constructor(e,t,n){let s=n||bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},bt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Cf,"")}static parseTrackName(e){let t=Uf.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Nf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bt.Composite=hc;bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bt.prototype.GetterByBindingType=[bt.prototype._getValue_direct,bt.prototype._getValue_array,bt.prototype._getValue_arrayElement,bt.prototype._getValue_toArray];bt.prototype.SetterByBindingTypeAndVersioning=[[bt.prototype._setValue_direct,bt.prototype._setValue_direct_setNeedsUpdate,bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_array,bt.prototype._setValue_array_setNeedsUpdate,bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_arrayElement,bt.prototype._setValue_arrayElement_setNeedsUpdate,bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_fromArray,bt.prototype._setValue_fromArray_setNeedsUpdate,bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ox=new Float32Array(1);function Lc(i,e,t,n){let s=Ff(n);switch(t){case vc:return i*e;case ba:return i*e/s.components*s.byteLength;case Sa:return i*e/s.components*s.byteLength;case bc:return i*e*2/s.components*s.byteLength;case Ta:return i*e*2/s.components*s.byteLength;case Mc:return i*e*3/s.components*s.byteLength;case vn:return i*e*4/s.components*s.byteLength;case Ea:return i*e*4/s.components*s.byteLength;case zr:case Br:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case kr:case Vr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Aa:case Ra:return Math.max(i,16)*Math.max(e,8)/4;case wa:case Ca:return Math.max(i,8)*Math.max(e,8)/2;case Ia:case Pa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case La:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Da:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ua:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Na:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Fa:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Oa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case za:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ba:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ka:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Va:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ha:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ga:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Wa:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Xa:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case qa:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ya:case Za:case $a:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ja:case Ka:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ja:case Qa:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ff(i){switch(i){case Dn:case gc:return{byteLength:1,components:1};case Ls:case xc:case yn:return{byteLength:2,components:1};case va:case Ma:return{byteLength:2,components:4};case Ai:case ya:case Un:return{byteLength:4,components:1};case _c:case yc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Wu(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function zf(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<h.length;f++){let m=h[d],x=h[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,h[d]=x)}h.length=d+1;for(let f=0,m=h.length;f<m;f++){let x=h[f];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Bf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kf=`#ifdef USE_ALPHAHASH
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
#endif`,Vf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xf=`#ifdef USE_AOMAP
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
#endif`,qf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yf=`#ifdef USE_BATCHING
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
#endif`,Zf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$f=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jf=`#ifdef USE_IRIDESCENCE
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
#endif`,Qf=`#ifdef USE_BUMPMAP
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
#endif`,ep=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,tp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,np=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ip=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,rp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,op=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ap=`#if defined( USE_COLOR_ALPHA )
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
#endif`,lp=`#define PI 3.141592653589793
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
} // validated`,cp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,hp=`vec3 transformedNormal = objectNormal;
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
#endif`,up=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mp="gl_FragColor = linearToOutputTexel( gl_FragColor );",gp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xp=`#ifdef USE_ENVMAP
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
#endif`,_p=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,yp=`#ifdef USE_ENVMAP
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
#endif`,vp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mp=`#ifdef USE_ENVMAP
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
#endif`,bp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ep=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wp=`#ifdef USE_GRADIENTMAP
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
}`,Ap=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ip=`uniform bool receiveShadow;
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
#endif`,Pp=`#ifdef USE_ENVMAP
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
#endif`,Lp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Up=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Np=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fp=`PhysicalMaterial material;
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
#endif`,Op=`struct PhysicalMaterial {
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
}`,zp=`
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
#endif`,Bp=`#if defined( RE_IndirectDiffuse )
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
#endif`,kp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zp=`#if defined( USE_POINTS_UV )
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
#endif`,$p=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Kp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Qp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,em=`#ifdef USE_MORPHTARGETS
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
#endif`,tm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,im=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,om=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,am=`#ifdef USE_NORMALMAP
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
#endif`,lm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,um=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,pm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_m=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ym=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sm=`float getShadowMask() {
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
}`,Tm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Em=`#ifdef USE_SKINNING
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
#endif`,wm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Am=`#ifdef USE_SKINNING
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
#endif`,Cm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Im=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lm=`#ifdef USE_TRANSMISSION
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
#endif`,Dm=`#ifdef USE_TRANSMISSION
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
#endif`,Um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Om=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,zm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bm=`uniform sampler2D t2D;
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
}`,km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wm=`#include <common>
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
}`,Xm=`#if DEPTH_PACKING == 3200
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
}`,qm=`#define DISTANCE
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
}`,Ym=`#define DISTANCE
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
}`,Zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$m=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jm=`uniform float scale;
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
}`,Km=`uniform vec3 diffuse;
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
}`,jm=`#include <common>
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
}`,Qm=`uniform vec3 diffuse;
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
}`,eg=`#define LAMBERT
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
}`,tg=`#define LAMBERT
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
}`,ng=`#define MATCAP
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
}`,ig=`#define MATCAP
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
}`,sg=`#define NORMAL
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
}`,rg=`#define NORMAL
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
}`,og=`#define PHONG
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
}`,ag=`#define PHONG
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
}`,lg=`#define STANDARD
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
}`,cg=`#define STANDARD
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
}`,hg=`#define TOON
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
}`,ug=`#define TOON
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
}`,dg=`uniform float size;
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
}`,fg=`uniform vec3 diffuse;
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
}`,pg=`#include <common>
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
}`,mg=`uniform vec3 color;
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
}`,gg=`uniform float rotation;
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
}`,xg=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:Bf,alphahash_pars_fragment:kf,alphamap_fragment:Vf,alphamap_pars_fragment:Hf,alphatest_fragment:Gf,alphatest_pars_fragment:Wf,aomap_fragment:Xf,aomap_pars_fragment:qf,batching_pars_vertex:Yf,batching_vertex:Zf,begin_vertex:$f,beginnormal_vertex:Jf,bsdfs:Kf,iridescence_fragment:jf,bumpmap_pars_fragment:Qf,clipping_planes_fragment:ep,clipping_planes_pars_fragment:tp,clipping_planes_pars_vertex:np,clipping_planes_vertex:ip,color_fragment:sp,color_pars_fragment:rp,color_pars_vertex:op,color_vertex:ap,common:lp,cube_uv_reflection_fragment:cp,defaultnormal_vertex:hp,displacementmap_pars_vertex:up,displacementmap_vertex:dp,emissivemap_fragment:fp,emissivemap_pars_fragment:pp,colorspace_fragment:mp,colorspace_pars_fragment:gp,envmap_fragment:xp,envmap_common_pars_fragment:_p,envmap_pars_fragment:yp,envmap_pars_vertex:vp,envmap_physical_pars_fragment:Pp,envmap_vertex:Mp,fog_vertex:bp,fog_pars_vertex:Sp,fog_fragment:Tp,fog_pars_fragment:Ep,gradientmap_pars_fragment:wp,lightmap_pars_fragment:Ap,lights_lambert_fragment:Cp,lights_lambert_pars_fragment:Rp,lights_pars_begin:Ip,lights_toon_fragment:Lp,lights_toon_pars_fragment:Dp,lights_phong_fragment:Up,lights_phong_pars_fragment:Np,lights_physical_fragment:Fp,lights_physical_pars_fragment:Op,lights_fragment_begin:zp,lights_fragment_maps:Bp,lights_fragment_end:kp,logdepthbuf_fragment:Vp,logdepthbuf_pars_fragment:Hp,logdepthbuf_pars_vertex:Gp,logdepthbuf_vertex:Wp,map_fragment:Xp,map_pars_fragment:qp,map_particle_fragment:Yp,map_particle_pars_fragment:Zp,metalnessmap_fragment:$p,metalnessmap_pars_fragment:Jp,morphinstance_vertex:Kp,morphcolor_vertex:jp,morphnormal_vertex:Qp,morphtarget_pars_vertex:em,morphtarget_vertex:tm,normal_fragment_begin:nm,normal_fragment_maps:im,normal_pars_fragment:sm,normal_pars_vertex:rm,normal_vertex:om,normalmap_pars_fragment:am,clearcoat_normal_fragment_begin:lm,clearcoat_normal_fragment_maps:cm,clearcoat_pars_fragment:hm,iridescence_pars_fragment:um,opaque_fragment:dm,packing:fm,premultiplied_alpha_fragment:pm,project_vertex:mm,dithering_fragment:gm,dithering_pars_fragment:xm,roughnessmap_fragment:_m,roughnessmap_pars_fragment:ym,shadowmap_pars_fragment:vm,shadowmap_pars_vertex:Mm,shadowmap_vertex:bm,shadowmask_pars_fragment:Sm,skinbase_vertex:Tm,skinning_pars_vertex:Em,skinning_vertex:wm,skinnormal_vertex:Am,specularmap_fragment:Cm,specularmap_pars_fragment:Rm,tonemapping_fragment:Im,tonemapping_pars_fragment:Pm,transmission_fragment:Lm,transmission_pars_fragment:Dm,uv_pars_fragment:Um,uv_pars_vertex:Nm,uv_vertex:Fm,worldpos_vertex:Om,background_vert:zm,background_frag:Bm,backgroundCube_vert:km,backgroundCube_frag:Vm,cube_vert:Hm,cube_frag:Gm,depth_vert:Wm,depth_frag:Xm,distanceRGBA_vert:qm,distanceRGBA_frag:Ym,equirect_vert:Zm,equirect_frag:$m,linedashed_vert:Jm,linedashed_frag:Km,meshbasic_vert:jm,meshbasic_frag:Qm,meshlambert_vert:eg,meshlambert_frag:tg,meshmatcap_vert:ng,meshmatcap_frag:ig,meshnormal_vert:sg,meshnormal_frag:rg,meshphong_vert:og,meshphong_frag:ag,meshphysical_vert:lg,meshphysical_frag:cg,meshtoon_vert:hg,meshtoon_frag:ug,points_vert:dg,points_frag:fg,shadow_vert:pg,shadow_frag:mg,sprite_vert:gg,sprite_frag:xg},Se={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},Wn={basic:{uniforms:qt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:qt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new He(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:qt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:qt([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:qt([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new He(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:qt([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:qt([Se.points,Se.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:qt([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:qt([Se.common,Se.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:qt([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:qt([Se.sprite,Se.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:qt([Se.common,Se.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:qt([Se.lights,Se.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};Wn.physical={uniforms:qt([Wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var tl={r:0,b:0,g:0},Qi=new en,_g=new ht;function yg(i,e,t,n,s,r,o){let a=new He(0),l=r===!0?0:1,c,u,h=null,d=0,f=null;function m(y){let M=y.isScene===!0?y.background:null;return M&&M.isTexture&&(M=(y.backgroundBlurriness>0?t:e).get(M)),M}function x(y){let M=!1,b=m(y);b===null?p(a,l):b&&b.isColor&&(p(b,1),M=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(y,M){let b=m(M);b&&(b.isCubeTexture||b.mapping===Fr)?(u===void 0&&(u=new ke(new Jt(1,1,1),new It({name:"BackgroundCubeMaterial",uniforms:ji(Wn.backgroundCube.uniforms),vertexShader:Wn.backgroundCube.vertexShader,fragmentShader:Wn.backgroundCube.fragmentShader,side:Vt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,R,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Qi.copy(M.backgroundRotation),Qi.x*=-1,Qi.y*=-1,Qi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Qi.y*=-1,Qi.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(_g.makeRotationFromEuler(Qi)),u.material.toneMapped=st.getTransfer(b.colorSpace)!==dt,(h!==b||d!==b.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=b,d=b.version,f=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new ke(new ln(2,2),new It({name:"BackgroundMaterial",uniforms:ji(Wn.background.uniforms),vertexShader:Wn.background.vertexShader,fragmentShader:Wn.background.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=st.getTransfer(b.colorSpace)!==dt,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||d!==b.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=b,d=b.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,M){y.getRGB(tl,Cc(i)),n.buffers.color.setClear(tl.r,tl.g,tl.b,M,o)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,M=1){a.set(y),l=M,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:x,addToRenderList:g,dispose:v}}function vg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(w,F,k,_,I){let z=!1,V=h(_,k,F);r!==V&&(r=V,c(r.object)),z=f(w,_,k,I),z&&m(w,_,k,I),I!==null&&e.update(I,i.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,M(w,F,k,_),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function l(){return i.createVertexArray()}function c(w){return i.bindVertexArray(w)}function u(w){return i.deleteVertexArray(w)}function h(w,F,k){let _=k.wireframe===!0,I=n[w.id];I===void 0&&(I={},n[w.id]=I);let z=I[F.id];z===void 0&&(z={},I[F.id]=z);let V=z[_];return V===void 0&&(V=d(l()),z[_]=V),V}function d(w){let F=[],k=[],_=[];for(let I=0;I<t;I++)F[I]=0,k[I]=0,_[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:k,attributeDivisors:_,object:w,attributes:{},index:null}}function f(w,F,k,_){let I=r.attributes,z=F.attributes,V=0,J=k.getAttributes();for(let A in J)if(J[A].location>=0){let W=I[A],N=z[A];if(N===void 0&&(A==="instanceMatrix"&&w.instanceMatrix&&(N=w.instanceMatrix),A==="instanceColor"&&w.instanceColor&&(N=w.instanceColor)),W===void 0||W.attribute!==N||N&&W.data!==N.data)return!0;V++}return r.attributesNum!==V||r.index!==_}function m(w,F,k,_){let I={},z=F.attributes,V=0,J=k.getAttributes();for(let A in J)if(J[A].location>=0){let W=z[A];W===void 0&&(A==="instanceMatrix"&&w.instanceMatrix&&(W=w.instanceMatrix),A==="instanceColor"&&w.instanceColor&&(W=w.instanceColor));let N={};N.attribute=W,W&&W.data&&(N.data=W.data),I[A]=N,V++}r.attributes=I,r.attributesNum=V,r.index=_}function x(){let w=r.newAttributes;for(let F=0,k=w.length;F<k;F++)w[F]=0}function g(w){p(w,0)}function p(w,F){let k=r.newAttributes,_=r.enabledAttributes,I=r.attributeDivisors;k[w]=1,_[w]===0&&(i.enableVertexAttribArray(w),_[w]=1),I[w]!==F&&(i.vertexAttribDivisor(w,F),I[w]=F)}function v(){let w=r.newAttributes,F=r.enabledAttributes;for(let k=0,_=F.length;k<_;k++)F[k]!==w[k]&&(i.disableVertexAttribArray(k),F[k]=0)}function y(w,F,k,_,I,z,V){V===!0?i.vertexAttribIPointer(w,F,k,I,z):i.vertexAttribPointer(w,F,k,_,I,z)}function M(w,F,k,_){x();let I=_.attributes,z=k.getAttributes(),V=F.defaultAttributeValues;for(let J in z){let A=z[J];if(A.location>=0){let L=I[J];if(L===void 0&&(J==="instanceMatrix"&&w.instanceMatrix&&(L=w.instanceMatrix),J==="instanceColor"&&w.instanceColor&&(L=w.instanceColor)),L!==void 0){let W=L.normalized,N=L.itemSize,oe=e.get(L);if(oe===void 0)continue;let j=oe.buffer,ne=oe.type,K=oe.bytesPerElement,Q=ne===i.INT||ne===i.UNSIGNED_INT||L.gpuType===ya;if(L.isInterleavedBufferAttribute){let X=L.data,ye=X.stride,Z=L.offset;if(X.isInstancedInterleavedBuffer){for(let ie=0;ie<A.locationSize;ie++)p(A.location+ie,X.meshPerAttribute);w.isInstancedMesh!==!0&&_._maxInstanceCount===void 0&&(_._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let ie=0;ie<A.locationSize;ie++)g(A.location+ie);i.bindBuffer(i.ARRAY_BUFFER,j);for(let ie=0;ie<A.locationSize;ie++)y(A.location+ie,N/A.locationSize,ne,W,ye*K,(Z+N/A.locationSize*ie)*K,Q)}else{if(L.isInstancedBufferAttribute){for(let X=0;X<A.locationSize;X++)p(A.location+X,L.meshPerAttribute);w.isInstancedMesh!==!0&&_._maxInstanceCount===void 0&&(_._maxInstanceCount=L.meshPerAttribute*L.count)}else for(let X=0;X<A.locationSize;X++)g(A.location+X);i.bindBuffer(i.ARRAY_BUFFER,j);for(let X=0;X<A.locationSize;X++)y(A.location+X,N/A.locationSize,ne,W,N*K,N/A.locationSize*X*K,Q)}}else if(V!==void 0){let W=V[J];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv(A.location,W);break;case 3:i.vertexAttrib3fv(A.location,W);break;case 4:i.vertexAttrib4fv(A.location,W);break;default:i.vertexAttrib1fv(A.location,W)}}}}v()}function b(){D();for(let w in n){let F=n[w];for(let k in F){let _=F[k];for(let I in _)u(_[I].object),delete _[I];delete F[k]}delete n[w]}}function E(w){if(n[w.id]===void 0)return;let F=n[w.id];for(let k in F){let _=F[k];for(let I in _)u(_[I].object),delete _[I];delete F[k]}delete n[w.id]}function R(w){for(let F in n){let k=n[F];if(k[w.id]===void 0)continue;let _=k[w.id];for(let I in _)u(_[I].object),delete _[I];delete k[w.id]}}function D(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:T,dispose:b,releaseStatesOfGeometry:E,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function Mg(i,e,t){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let f=0;for(let m=0;m<h;m++)f+=u[m];t.update(f,n,1)}function l(c,u,h,d){if(h===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)o(c[m],u[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let m=0;for(let x=0;x<h;x++)m+=u[x]*d[x];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function bg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==vn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let D=R===yn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Dn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Un&&!D)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=m>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:M,vertexTextures:b,maxSamples:E}}function Sg(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Vn,a=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let m=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,p=i.get(h);if(!s||m===null||m.length===0||r&&!g)r?u(null):c();else{let v=r?0:n,y=v*4,M=p.clippingState||null;l.value=M,M=u(m,d,y,f);for(let b=0;b!==y;++b)M[b]=t[b];p.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,m){let x=h!==null?h.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=f+x*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,M=f;y!==x;++y,M+=4)o.copy(h[y]).applyMatrix4(v,a),o.normal.toArray(g,M),g[M+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function Tg(i){let e=new WeakMap;function t(o,a){return a===ga?o.mapping=Ji:a===xa&&(o.mapping=Ki),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ga||a===xa)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Po(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Os=4,Mu=[.125,.215,.35,.446,.526,.582],ns=20,Dc=new $i,bu=new He,Uc=null,Nc=0,Fc=0,Oc=!1,ts=(1+Math.sqrt(5))/2,Fs=1/ts,Su=[new O(-ts,Fs,0),new O(ts,Fs,0),new O(-Fs,0,ts),new O(Fs,0,ts),new O(0,ts,-Fs),new O(0,ts,Fs),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],Eg=new O,Bs=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Eg}=r;Uc=this._renderer.getRenderTarget(),Nc=this._renderer.getActiveCubeFace(),Fc=this._renderer.getActiveMipmapLevel(),Oc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Eu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Uc,Nc,Fc),this._renderer.xr.enabled=Oc,e.scissorTest=!1,nl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ji||e.mapping===Ki?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Uc=this._renderer.getRenderTarget(),Nc=this._renderer.getActiveCubeFace(),Fc=this._renderer.getActiveMipmapLevel(),Oc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:In,minFilter:In,generateMipmaps:!1,type:yn,format:vn,colorSpace:Xi,depthBuffer:!1},s=Tu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Tu(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=wg(r)),this._blurMaterial=Ag(r,e,t)}return s}_compileMaterial(e){let t=new ke(this._lodPlanes[0],e);this._renderer.compile(t,Dc)}_sceneToCubeUV(e,t,n,s,r){let l=new Ot(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(bu),h.toneMapping=li,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let x=new Ft({name:"PMREM.Background",side:Vt,depthWrite:!1,depthTest:!1}),g=new ke(new Jt,x),p=!1,v=e.background;v?v.isColor&&(x.color.copy(v),e.background=null,p=!0):(x.color.copy(bu),p=!0);for(let y=0;y<6;y++){let M=y%3;M===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[y],r.y,r.z)):M===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[y]));let b=this._cubeSize;nl(s,M*b,y>2?b:0,b,b),h.setRenderTarget(s),p&&h.render(g,l),h.render(e,l)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=d,e.background=v}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Ji||e.mapping===Ki;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=wu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Eu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ke(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;nl(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Dc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Su[(s-r-1)%Su.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new ke(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ns-1),x=r/m,g=isFinite(r)?1+Math.floor(u*x):ns;g>ns&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ns}`);let p=[],v=0;for(let R=0;R<ns;++R){let D=R/x,T=Math.exp(-D*D/2);p.push(T),R===0?v+=T:R<g&&(v+=2*T)}for(let R=0;R<p.length;R++)p[R]=p[R]/v;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:y}=this;d.dTheta.value=m,d.mipInt.value=y-n;let M=this._sizeLods[s],b=3*M*(s>y-Os?s-y+Os:0),E=4*(this._cubeSize-M);nl(t,b,E,3*M,2*M),l.setRenderTarget(t),l.render(h,Dc)}};function wg(i){let e=[],t=[],n=[],s=i,r=i-Os+1+Mu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-Os?l=Mu[o-i+Os-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,m=6,x=3,g=2,p=1,v=new Float32Array(x*m*f),y=new Float32Array(g*m*f),M=new Float32Array(p*m*f);for(let E=0;E<f;E++){let R=E%3*2/3-1,D=E>2?0:-1,T=[R,D,0,R+2/3,D,0,R+2/3,D+1,0,R,D,0,R+2/3,D+1,0,R,D+1,0];v.set(T,x*m*E),y.set(d,g*m*E);let w=[E,E,E,E,E,E];M.set(w,p*m*E)}let b=new vt;b.setAttribute("position",new zt(v,x)),b.setAttribute("uv",new zt(y,g)),b.setAttribute("faceIndex",new zt(M,p)),e.push(b),s>Os&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Tu(i,e,t){let n=new Xt(i,e,t);return n.texture.mapping=Fr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function nl(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Ag(i,e,t){let n=new Float32Array(ns),s=new O(0,1,0);return new It({name:"SphericalGaussianBlur",defines:{n:ns,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Yc(),fragmentShader:`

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
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function Eu(){return new It({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yc(),fragmentShader:`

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
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function wu(){return new It({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function Yc(){return`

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
	`}function Cg(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===ga||l===xa,u=l===Ji||l===Ki;if(c||u){let h=e.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Bs(i)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let f=a.image;return c&&f&&f.height>0||u&&f&&s(f)?(t===null&&(t=new Bs(i)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Rg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ms("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Ig(i,e,t,n){let s={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(h){let d=h.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function c(h){let d=[],f=h.index,m=h.attributes.position,x=0;if(f!==null){let v=f.array;x=f.version;for(let y=0,M=v.length;y<M;y+=3){let b=v[y+0],E=v[y+1],R=v[y+2];d.push(b,E,E,R,R,b)}}else if(m!==void 0){let v=m.array;x=m.version;for(let y=0,M=v.length/3-1;y<M;y+=3){let b=y+0,E=y+1,R=y+2;d.push(b,E,E,R,R,b)}}else return;let g=new(Ac(d)?pr:fr)(d,1);g.version=x;let p=r.get(h);p&&e.remove(p),r.set(h,g)}function u(h){let d=r.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function Pg(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),t.update(f,n,1)}function c(d,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,d*o,m),t.update(f,n,m))}function u(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,n,1)}function h(d,f,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,m);let p=0;for(let v=0;v<m;v++)p+=f[v]*x[v];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Lg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Dg(i,e,t){let n=new WeakMap,s=new mt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let T=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;f===!0&&(y=1),m===!0&&(y=2),x===!0&&(y=3);let M=a.attributes.position.count*y,b=1;M>e.maxTextureSize&&(b=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let E=new Float32Array(M*b*4*h),R=new ur(E,M,b,h);R.type=Un,R.needsUpdate=!0;let D=y*4;for(let w=0;w<h;w++){let F=g[w],k=p[w],_=v[w],I=M*b*4*w;for(let z=0;z<F.count;z++){let V=z*D;f===!0&&(s.fromBufferAttribute(F,z),E[I+V+0]=s.x,E[I+V+1]=s.y,E[I+V+2]=s.z,E[I+V+3]=0),m===!0&&(s.fromBufferAttribute(k,z),E[I+V+4]=s.x,E[I+V+5]=s.y,E[I+V+6]=s.z,E[I+V+7]=0),x===!0&&(s.fromBufferAttribute(_,z),E[I+V+8]=s.x,E[I+V+9]=s.y,E[I+V+10]=s.z,E[I+V+11]=_.itemSize===4?s.w:1)}}d={count:h,texture:R,size:new be(M,b)},n.set(a,d),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Ug(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Xu=new $t,Au=new Mr(1,1),qu=new ur,Yu=new Ro,Zu=new gr,Cu=[],Ru=[],Iu=new Float32Array(16),Pu=new Float32Array(9),Lu=new Float32Array(4);function ks(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Cu[s];if(r===void 0&&(r=new Float32Array(s),Cu[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Pt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Lt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function rl(i,e){let t=Ru[e];t===void 0&&(t=new Int32Array(e),Ru[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ng(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Fg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;i.uniform2fv(this.addr,e),Lt(t,e)}}function Og(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Pt(t,e))return;i.uniform3fv(this.addr,e),Lt(t,e)}}function zg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;i.uniform4fv(this.addr,e),Lt(t,e)}}function Bg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,n))return;Lu.set(n),i.uniformMatrix2fv(this.addr,!1,Lu),Lt(t,n)}}function kg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,n))return;Pu.set(n),i.uniformMatrix3fv(this.addr,!1,Pu),Lt(t,n)}}function Vg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,n))return;Iu.set(n),i.uniformMatrix4fv(this.addr,!1,Iu),Lt(t,n)}}function Hg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Gg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;i.uniform2iv(this.addr,e),Lt(t,e)}}function Wg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;i.uniform3iv(this.addr,e),Lt(t,e)}}function Xg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;i.uniform4iv(this.addr,e),Lt(t,e)}}function qg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Yg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;i.uniform2uiv(this.addr,e),Lt(t,e)}}function Zg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;i.uniform3uiv(this.addr,e),Lt(t,e)}}function $g(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;i.uniform4uiv(this.addr,e),Lt(t,e)}}function Jg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Au.compareFunction=Sc,r=Au):r=Xu,t.setTexture2D(e||r,s)}function Kg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Yu,s)}function jg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Zu,s)}function Qg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||qu,s)}function e0(i){switch(i){case 5126:return Ng;case 35664:return Fg;case 35665:return Og;case 35666:return zg;case 35674:return Bg;case 35675:return kg;case 35676:return Vg;case 5124:case 35670:return Hg;case 35667:case 35671:return Gg;case 35668:case 35672:return Wg;case 35669:case 35673:return Xg;case 5125:return qg;case 36294:return Yg;case 36295:return Zg;case 36296:return $g;case 35678:case 36198:case 36298:case 36306:case 35682:return Jg;case 35679:case 36299:case 36307:return Kg;case 35680:case 36300:case 36308:case 36293:return jg;case 36289:case 36303:case 36311:case 36292:return Qg}}function t0(i,e){i.uniform1fv(this.addr,e)}function n0(i,e){let t=ks(e,this.size,2);i.uniform2fv(this.addr,t)}function i0(i,e){let t=ks(e,this.size,3);i.uniform3fv(this.addr,t)}function s0(i,e){let t=ks(e,this.size,4);i.uniform4fv(this.addr,t)}function r0(i,e){let t=ks(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function o0(i,e){let t=ks(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function a0(i,e){let t=ks(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function l0(i,e){i.uniform1iv(this.addr,e)}function c0(i,e){i.uniform2iv(this.addr,e)}function h0(i,e){i.uniform3iv(this.addr,e)}function u0(i,e){i.uniform4iv(this.addr,e)}function d0(i,e){i.uniform1uiv(this.addr,e)}function f0(i,e){i.uniform2uiv(this.addr,e)}function p0(i,e){i.uniform3uiv(this.addr,e)}function m0(i,e){i.uniform4uiv(this.addr,e)}function g0(i,e,t){let n=this.cache,s=e.length,r=rl(t,s);Pt(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Xu,r[o])}function x0(i,e,t){let n=this.cache,s=e.length,r=rl(t,s);Pt(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Yu,r[o])}function _0(i,e,t){let n=this.cache,s=e.length,r=rl(t,s);Pt(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Zu,r[o])}function y0(i,e,t){let n=this.cache,s=e.length,r=rl(t,s);Pt(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||qu,r[o])}function v0(i){switch(i){case 5126:return t0;case 35664:return n0;case 35665:return i0;case 35666:return s0;case 35674:return r0;case 35675:return o0;case 35676:return a0;case 5124:case 35670:return l0;case 35667:case 35671:return c0;case 35668:case 35672:return h0;case 35669:case 35673:return u0;case 5125:return d0;case 36294:return f0;case 36295:return p0;case 36296:return m0;case 35678:case 36198:case 36298:case 36306:case 35682:return g0;case 35679:case 36299:case 36307:return x0;case 35680:case 36300:case 36308:case 36293:return _0;case 36289:case 36303:case 36311:case 36292:return y0}}var Bc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=e0(t.type)}},kc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=v0(t.type)}},Vc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},zc=/(\w+)(\])?(\[|\.)?/g;function Du(i,e){i.seq.push(e),i.map[e.id]=e}function M0(i,e,t){let n=i.name,s=n.length;for(zc.lastIndex=0;;){let r=zc.exec(n),o=zc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Du(t,c===void 0?new Bc(a,i,e):new kc(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Vc(a),Du(t,h)),t=h}}}var zs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);M0(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Uu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var b0=37297,S0=0;function T0(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Nu=new $e;function E0(i){st._getMatrix(Nu,st.workingColorSpace,i);let e=`mat3( ${Nu.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(i)){case lr:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Fu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+T0(i.getShaderSource(e),a)}else return r}function w0(i,e){let t=E0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function A0(i,e){let t;switch(e){case ha:t="Linear";break;case ua:t="Reinhard";break;case da:t="Cineon";break;case Ps:t="ACESFilmic";break;case pa:t="AgX";break;case ma:t="Neutral";break;case fa:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var il=new O;function C0(){st.getLuminanceCoefficients(il);let i=il.x.toFixed(4),e=il.y.toFixed(4),t=il.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function R0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hr).join(`
`)}function I0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function P0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Hr(i){return i!==""}function Ou(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function zu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var L0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hc(i){return i.replace(L0,U0)}var D0=new Map;function U0(i,e){let t=je[e];if(t===void 0){let n=D0.get(e);if(n!==void 0)t=je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Hc(t)}var N0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bu(i){return i.replace(N0,F0)}function F0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ku(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function O0(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===dc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===ta?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Gn&&(e="SHADOWMAP_TYPE_VSM"),e}function z0(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ji:case Ki:e="ENVMAP_TYPE_CUBE";break;case Fr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function B0(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ki:e="ENVMAP_MODE_REFRACTION";break}return e}function k0(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ca:e="ENVMAP_BLENDING_MULTIPLY";break;case su:e="ENVMAP_BLENDING_MIX";break;case ru:e="ENVMAP_BLENDING_ADD";break}return e}function V0(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function H0(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=O0(t),c=z0(t),u=B0(t),h=k0(t),d=V0(t),f=R0(t),m=I0(r),x=s.createProgram(),g,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Hr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Hr).join(`
`),p.length>0&&(p+=`
`)):(g=[ku(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hr).join(`
`),p=[ku(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==li?"#define TONE_MAPPING":"",t.toneMapping!==li?je.tonemapping_pars_fragment:"",t.toneMapping!==li?A0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,w0("linearToOutputTexel",t.outputColorSpace),C0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Hr).join(`
`)),o=Hc(o),o=Ou(o,t),o=zu(o,t),a=Hc(a),a=Ou(a,t),a=zu(a,t),o=Bu(o),a=Bu(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Ec?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ec?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=v+g+o,M=v+p+a,b=Uu(s,s.VERTEX_SHADER,y),E=Uu(s,s.FRAGMENT_SHADER,M);s.attachShader(x,b),s.attachShader(x,E),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function R(F){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(x)||"",_=s.getShaderInfoLog(b)||"",I=s.getShaderInfoLog(E)||"",z=k.trim(),V=_.trim(),J=I.trim(),A=!0,L=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(A=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,b,E);else{let W=Fu(s,b,"vertex"),N=Fu(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+z+`
`+W+`
`+N)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(V===""||J==="")&&(L=!1);L&&(F.diagnostics={runnable:A,programLog:z,vertexShader:{log:V,prefix:g},fragmentShader:{log:J,prefix:p}})}s.deleteShader(b),s.deleteShader(E),D=new zs(s,x),T=P0(s,x)}let D;this.getUniforms=function(){return D===void 0&&R(this),D};let T;this.getAttributes=function(){return T===void 0&&R(this),T};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(x,b0)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=S0++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=E,this}var G0=0,Gc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Wc(e),t.set(e,n)),n}},Wc=class{constructor(e){this.id=G0++,this.code=e,this.usedTimes=0}};function W0(i,e,t,n,s,r,o){let a=new dr,l=new Gc,c=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(T){return c.add(T),T===0?"uv":`uv${T}`}function g(T,w,F,k,_){let I=k.fog,z=_.geometry,V=T.isMeshStandardMaterial?k.environment:null,J=(T.isMeshStandardMaterial?t:e).get(T.envMap||V),A=J&&J.mapping===Fr?J.image.height:null,L=m[T.type];T.precision!==null&&(f=s.getMaxPrecision(T.precision),f!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",f,"instead."));let W=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,N=W!==void 0?W.length:0,oe=0;z.morphAttributes.position!==void 0&&(oe=1),z.morphAttributes.normal!==void 0&&(oe=2),z.morphAttributes.color!==void 0&&(oe=3);let j,ne,K,Q;if(L){let lt=Wn[L];j=lt.vertexShader,ne=lt.fragmentShader}else j=T.vertexShader,ne=T.fragmentShader,l.update(T),K=l.getVertexShaderID(T),Q=l.getFragmentShaderID(T);let X=i.getRenderTarget(),ye=i.state.buffers.depth.getReversed(),Z=_.isInstancedMesh===!0,ie=_.isBatchedMesh===!0,G=!!T.map,he=!!T.matcap,P=!!J,Ue=!!T.aoMap,se=!!T.lightMap,fe=!!T.bumpMap,ve=!!T.normalMap,Je=!!T.displacementMap,Ce=!!T.emissiveMap,qe=!!T.metalnessMap,xt=!!T.roughnessMap,ut=T.anisotropy>0,U=T.clearcoat>0,S=T.dispersion>0,$=T.iridescence>0,ae=T.sheen>0,de=T.transmission>0,re=ut&&!!T.anisotropyMap,Re=U&&!!T.clearcoatMap,pe=U&&!!T.clearcoatNormalMap,Ne=U&&!!T.clearcoatRoughnessMap,Oe=$&&!!T.iridescenceMap,xe=$&&!!T.iridescenceThicknessMap,Ee=ae&&!!T.sheenColorMap,H=ae&&!!T.sheenRoughnessMap,me=!!T.specularMap,le=!!T.specularColorMap,Fe=!!T.specularIntensityMap,B=de&&!!T.transmissionMap,ce=de&&!!T.thicknessMap,Me=!!T.gradientMap,Ie=!!T.alphaMap,ge=T.alphaTest>0,ue=!!T.alphaHash,Pe=!!T.extensions,Ye=li;T.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Ye=i.toneMapping);let ft={shaderID:L,shaderType:T.type,shaderName:T.name,vertexShader:j,fragmentShader:ne,defines:T.defines,customVertexShaderID:K,customFragmentShaderID:Q,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:f,batching:ie,batchingColor:ie&&_._colorsTexture!==null,instancing:Z,instancingColor:Z&&_.instanceColor!==null,instancingMorph:Z&&_.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:X===null?i.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:Xi,alphaToCoverage:!!T.alphaToCoverage,map:G,matcap:he,envMap:P,envMapMode:P&&J.mapping,envMapCubeUVHeight:A,aoMap:Ue,lightMap:se,bumpMap:fe,normalMap:ve,displacementMap:d&&Je,emissiveMap:Ce,normalMapObjectSpace:ve&&T.normalMapType===cu,normalMapTangentSpace:ve&&T.normalMapType===el,metalnessMap:qe,roughnessMap:xt,anisotropy:ut,anisotropyMap:re,clearcoat:U,clearcoatMap:Re,clearcoatNormalMap:pe,clearcoatRoughnessMap:Ne,dispersion:S,iridescence:$,iridescenceMap:Oe,iridescenceThicknessMap:xe,sheen:ae,sheenColorMap:Ee,sheenRoughnessMap:H,specularMap:me,specularColorMap:le,specularIntensityMap:Fe,transmission:de,transmissionMap:B,thicknessMap:ce,gradientMap:Me,opaque:T.transparent===!1&&T.blending===Hi&&T.alphaToCoverage===!1,alphaMap:Ie,alphaTest:ge,alphaHash:ue,combine:T.combine,mapUv:G&&x(T.map.channel),aoMapUv:Ue&&x(T.aoMap.channel),lightMapUv:se&&x(T.lightMap.channel),bumpMapUv:fe&&x(T.bumpMap.channel),normalMapUv:ve&&x(T.normalMap.channel),displacementMapUv:Je&&x(T.displacementMap.channel),emissiveMapUv:Ce&&x(T.emissiveMap.channel),metalnessMapUv:qe&&x(T.metalnessMap.channel),roughnessMapUv:xt&&x(T.roughnessMap.channel),anisotropyMapUv:re&&x(T.anisotropyMap.channel),clearcoatMapUv:Re&&x(T.clearcoatMap.channel),clearcoatNormalMapUv:pe&&x(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ne&&x(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Oe&&x(T.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&x(T.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&x(T.sheenColorMap.channel),sheenRoughnessMapUv:H&&x(T.sheenRoughnessMap.channel),specularMapUv:me&&x(T.specularMap.channel),specularColorMapUv:le&&x(T.specularColorMap.channel),specularIntensityMapUv:Fe&&x(T.specularIntensityMap.channel),transmissionMapUv:B&&x(T.transmissionMap.channel),thicknessMapUv:ce&&x(T.thicknessMap.channel),alphaMapUv:Ie&&x(T.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(ve||ut),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!z.attributes.uv&&(G||Ie),fog:!!I,useFog:T.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ye,skinning:_.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:N,morphTextureStride:oe,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ye,decodeVideoTexture:G&&T.map.isVideoTexture===!0&&st.getTransfer(T.map.colorSpace)===dt,decodeVideoTextureEmissive:Ce&&T.emissiveMap.isVideoTexture===!0&&st.getTransfer(T.emissiveMap.colorSpace)===dt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===_n,flipSided:T.side===Vt,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Pe&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&T.extensions.multiDraw===!0||ie)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return ft.vertexUv1s=c.has(1),ft.vertexUv2s=c.has(2),ft.vertexUv3s=c.has(3),c.clear(),ft}function p(T){let w=[];if(T.shaderID?w.push(T.shaderID):(w.push(T.customVertexShaderID),w.push(T.customFragmentShaderID)),T.defines!==void 0)for(let F in T.defines)w.push(F),w.push(T.defines[F]);return T.isRawShaderMaterial===!1&&(v(w,T),y(w,T),w.push(i.outputColorSpace)),w.push(T.customProgramCacheKey),w.join()}function v(T,w){T.push(w.precision),T.push(w.outputColorSpace),T.push(w.envMapMode),T.push(w.envMapCubeUVHeight),T.push(w.mapUv),T.push(w.alphaMapUv),T.push(w.lightMapUv),T.push(w.aoMapUv),T.push(w.bumpMapUv),T.push(w.normalMapUv),T.push(w.displacementMapUv),T.push(w.emissiveMapUv),T.push(w.metalnessMapUv),T.push(w.roughnessMapUv),T.push(w.anisotropyMapUv),T.push(w.clearcoatMapUv),T.push(w.clearcoatNormalMapUv),T.push(w.clearcoatRoughnessMapUv),T.push(w.iridescenceMapUv),T.push(w.iridescenceThicknessMapUv),T.push(w.sheenColorMapUv),T.push(w.sheenRoughnessMapUv),T.push(w.specularMapUv),T.push(w.specularColorMapUv),T.push(w.specularIntensityMapUv),T.push(w.transmissionMapUv),T.push(w.thicknessMapUv),T.push(w.combine),T.push(w.fogExp2),T.push(w.sizeAttenuation),T.push(w.morphTargetsCount),T.push(w.morphAttributeCount),T.push(w.numDirLights),T.push(w.numPointLights),T.push(w.numSpotLights),T.push(w.numSpotLightMaps),T.push(w.numHemiLights),T.push(w.numRectAreaLights),T.push(w.numDirLightShadows),T.push(w.numPointLightShadows),T.push(w.numSpotLightShadows),T.push(w.numSpotLightShadowsWithMaps),T.push(w.numLightProbes),T.push(w.shadowMapType),T.push(w.toneMapping),T.push(w.numClippingPlanes),T.push(w.numClipIntersection),T.push(w.depthPacking)}function y(T,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),T.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),T.push(a.mask)}function M(T){let w=m[T.type],F;if(w){let k=Wn[w];F=ui.clone(k.uniforms)}else F=T.uniforms;return F}function b(T,w){let F;for(let k=0,_=u.length;k<_;k++){let I=u[k];if(I.cacheKey===w){F=I,++F.usedTimes;break}}return F===void 0&&(F=new H0(i,w,T,r),u.push(F)),F}function E(T){if(--T.usedTimes===0){let w=u.indexOf(T);u[w]=u[u.length-1],u.pop(),T.destroy()}}function R(T){l.remove(T)}function D(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:M,acquireProgram:b,releaseProgram:E,releaseShaderCache:R,programs:u,dispose:D}}function X0(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function q0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Vu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Hu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h,d,f,m,x,g){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:m,renderOrder:h.renderOrder,z:x,group:g},i[e]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=x,p.group=g),e++,p}function a(h,d,f,m,x,g){let p=o(h,d,f,m,x,g);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(h,d,f,m,x,g){let p=o(h,d,f,m,x,g);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(h,d){t.length>1&&t.sort(h||q0),n.length>1&&n.sort(d||Vu),s.length>1&&s.sort(d||Vu)}function u(){for(let h=e,d=i.length;h<d;h++){let f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function Y0(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Hu,i.set(n,[o])):s>=r.length?(o=new Hu,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Z0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new He};break;case"SpotLight":t={position:new O,direction:new O,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function $0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var J0=0;function K0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function j0(i){let e=new Z0,t=$0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);let s=new O,r=new ht,o=new ht;function a(c){let u=0,h=0,d=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,v=0,y=0,M=0,b=0,E=0,R=0;c.sort(K0);for(let T=0,w=c.length;T<w;T++){let F=c[T],k=F.color,_=F.intensity,I=F.distance,z=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)u+=k.r*_,h+=k.g*_,d+=k.b*_;else if(F.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(F.sh.coefficients[V],_);R++}else if(F.isDirectionalLight){let V=e.get(F);if(V.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let J=F.shadow,A=t.get(F);A.shadowIntensity=J.intensity,A.shadowBias=J.bias,A.shadowNormalBias=J.normalBias,A.shadowRadius=J.radius,A.shadowMapSize=J.mapSize,n.directionalShadow[f]=A,n.directionalShadowMap[f]=z,n.directionalShadowMatrix[f]=F.shadow.matrix,v++}n.directional[f]=V,f++}else if(F.isSpotLight){let V=e.get(F);V.position.setFromMatrixPosition(F.matrixWorld),V.color.copy(k).multiplyScalar(_),V.distance=I,V.coneCos=Math.cos(F.angle),V.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),V.decay=F.decay,n.spot[x]=V;let J=F.shadow;if(F.map&&(n.spotLightMap[b]=F.map,b++,J.updateMatrices(F),F.castShadow&&E++),n.spotLightMatrix[x]=J.matrix,F.castShadow){let A=t.get(F);A.shadowIntensity=J.intensity,A.shadowBias=J.bias,A.shadowNormalBias=J.normalBias,A.shadowRadius=J.radius,A.shadowMapSize=J.mapSize,n.spotShadow[x]=A,n.spotShadowMap[x]=z,M++}x++}else if(F.isRectAreaLight){let V=e.get(F);V.color.copy(k).multiplyScalar(_),V.halfWidth.set(F.width*.5,0,0),V.halfHeight.set(0,F.height*.5,0),n.rectArea[g]=V,g++}else if(F.isPointLight){let V=e.get(F);if(V.color.copy(F.color).multiplyScalar(F.intensity),V.distance=F.distance,V.decay=F.decay,F.castShadow){let J=F.shadow,A=t.get(F);A.shadowIntensity=J.intensity,A.shadowBias=J.bias,A.shadowNormalBias=J.normalBias,A.shadowRadius=J.radius,A.shadowMapSize=J.mapSize,A.shadowCameraNear=J.camera.near,A.shadowCameraFar=J.camera.far,n.pointShadow[m]=A,n.pointShadowMap[m]=z,n.pointShadowMatrix[m]=F.shadow.matrix,y++}n.point[m]=V,m++}else if(F.isHemisphereLight){let V=e.get(F);V.skyColor.copy(F.color).multiplyScalar(_),V.groundColor.copy(F.groundColor).multiplyScalar(_),n.hemi[p]=V,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Se.LTC_FLOAT_1,n.rectAreaLTC2=Se.LTC_FLOAT_2):(n.rectAreaLTC1=Se.LTC_HALF_1,n.rectAreaLTC2=Se.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let D=n.hash;(D.directionalLength!==f||D.pointLength!==m||D.spotLength!==x||D.rectAreaLength!==g||D.hemiLength!==p||D.numDirectionalShadows!==v||D.numPointShadows!==y||D.numSpotShadows!==M||D.numSpotMaps!==b||D.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=M+b-E,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=R,D.directionalLength=f,D.pointLength=m,D.spotLength=x,D.rectAreaLength=g,D.hemiLength=p,D.numDirectionalShadows=v,D.numPointShadows=y,D.numSpotShadows=M,D.numSpotMaps=b,D.numLightProbes=R,n.version=J0++)}function l(c,u){let h=0,d=0,f=0,m=0,x=0,g=u.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){let y=c[p];if(y.isDirectionalLight){let M=n.directional[h];M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),h++}else if(y.isSpotLight){let M=n.spot[f];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),f++}else if(y.isRectAreaLight){let M=n.rectArea[m];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){let M=n.point[d];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let M=n.hemi[x];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:n}}function Gu(i){let e=new j0(i),t=[],n=[];function s(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Q0(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Gu(i),e.set(s,[a])):r>=o.length?(a=new Gu(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var ex=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tx=`uniform sampler2D shadow_pass;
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
}`;function nx(i,e,t){let n=new Es,s=new be,r=new be,o=new mt,a=new Ho({depthPacking:lu}),l=new Go,c={},u=t.maxTextureSize,h={[ni]:Vt,[Vt]:ni,[_n]:_n},d=new It({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:ex,fragmentShader:tx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new vt;m.setAttribute("position",new zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ke(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=dc;let p=this.type;this.render=function(E,R,D){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;let T=i.getRenderTarget(),w=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),k=i.state;k.setBlending(Ln),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let _=p!==Gn&&this.type===Gn,I=p===Gn&&this.type!==Gn;for(let z=0,V=E.length;z<V;z++){let J=E[z],A=J.shadow;if(A===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(A.autoUpdate===!1&&A.needsUpdate===!1)continue;s.copy(A.mapSize);let L=A.getFrameExtents();if(s.multiply(L),r.copy(A.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/L.x),s.x=r.x*L.x,A.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/L.y),s.y=r.y*L.y,A.mapSize.y=r.y)),A.map===null||_===!0||I===!0){let N=this.type!==Gn?{minFilter:Qt,magFilter:Qt}:{};A.map!==null&&A.map.dispose(),A.map=new Xt(s.x,s.y,N),A.map.texture.name=J.name+".shadowMap",A.camera.updateProjectionMatrix()}i.setRenderTarget(A.map),i.clear();let W=A.getViewportCount();for(let N=0;N<W;N++){let oe=A.getViewport(N);o.set(r.x*oe.x,r.y*oe.y,r.x*oe.z,r.y*oe.w),k.viewport(o),A.updateMatrices(J,N),n=A.getFrustum(),M(R,D,A.camera,J,this.type)}A.isPointLightShadow!==!0&&this.type===Gn&&v(A,D),A.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(T,w,F)};function v(E,R){let D=e.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Xt(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(R,null,D,d,x,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(R,null,D,f,x,null)}function y(E,R,D,T){let w=null,F=D.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(F!==void 0)w=F;else if(w=D.isPointLight===!0?l:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let k=w.uuid,_=R.uuid,I=c[k];I===void 0&&(I={},c[k]=I);let z=I[_];z===void 0&&(z=w.clone(),I[_]=z,R.addEventListener("dispose",b)),w=z}if(w.visible=R.visible,w.wireframe=R.wireframe,T===Gn?w.side=R.shadowSide!==null?R.shadowSide:R.side:w.side=R.shadowSide!==null?R.shadowSide:h[R.side],w.alphaMap=R.alphaMap,w.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,w.map=R.map,w.clipShadows=R.clipShadows,w.clippingPlanes=R.clippingPlanes,w.clipIntersection=R.clipIntersection,w.displacementMap=R.displacementMap,w.displacementScale=R.displacementScale,w.displacementBias=R.displacementBias,w.wireframeLinewidth=R.wireframeLinewidth,w.linewidth=R.linewidth,D.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let k=i.properties.get(w);k.light=D}return w}function M(E,R,D,T,w){if(E.visible===!1)return;if(E.layers.test(R.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&w===Gn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,E.matrixWorld);let _=e.update(E),I=E.material;if(Array.isArray(I)){let z=_.groups;for(let V=0,J=z.length;V<J;V++){let A=z[V],L=I[A.materialIndex];if(L&&L.visible){let W=y(E,L,T,w);E.onBeforeShadow(i,E,R,D,_,W,A),i.renderBufferDirect(D,null,_,W,E,A),E.onAfterShadow(i,E,R,D,_,W,A)}}}else if(I.visible){let z=y(E,I,T,w);E.onBeforeShadow(i,E,R,D,_,z,null),i.renderBufferDirect(D,null,_,z,E,null),E.onAfterShadow(i,E,R,D,_,z,null)}}let k=E.children;for(let _=0,I=k.length;_<I;_++)M(k[_],R,D,T,w)}function b(E){E.target.removeEventListener("dispose",b);for(let D in c){let T=c[D],w=E.target.uuid;w in T&&(T[w].dispose(),delete T[w])}}}var ix={[na]:ia,[sa]:aa,[ra]:la,[Gi]:oa,[ia]:na,[aa]:sa,[la]:ra,[oa]:Gi};function sx(i,e){function t(){let B=!1,ce=new mt,Me=null,Ie=new mt(0,0,0,0);return{setMask:function(ge){Me!==ge&&!B&&(i.colorMask(ge,ge,ge,ge),Me=ge)},setLocked:function(ge){B=ge},setClear:function(ge,ue,Pe,Ye,ft){ft===!0&&(ge*=Ye,ue*=Ye,Pe*=Ye),ce.set(ge,ue,Pe,Ye),Ie.equals(ce)===!1&&(i.clearColor(ge,ue,Pe,Ye),Ie.copy(ce))},reset:function(){B=!1,Me=null,Ie.set(-1,0,0,0)}}}function n(){let B=!1,ce=!1,Me=null,Ie=null,ge=null;return{setReversed:function(ue){if(ce!==ue){let Pe=e.get("EXT_clip_control");ue?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),ce=ue;let Ye=ge;ge=null,this.setClear(Ye)}},getReversed:function(){return ce},setTest:function(ue){ue?X(i.DEPTH_TEST):ye(i.DEPTH_TEST)},setMask:function(ue){Me!==ue&&!B&&(i.depthMask(ue),Me=ue)},setFunc:function(ue){if(ce&&(ue=ix[ue]),Ie!==ue){switch(ue){case na:i.depthFunc(i.NEVER);break;case ia:i.depthFunc(i.ALWAYS);break;case sa:i.depthFunc(i.LESS);break;case Gi:i.depthFunc(i.LEQUAL);break;case ra:i.depthFunc(i.EQUAL);break;case oa:i.depthFunc(i.GEQUAL);break;case aa:i.depthFunc(i.GREATER);break;case la:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ie=ue}},setLocked:function(ue){B=ue},setClear:function(ue){ge!==ue&&(ce&&(ue=1-ue),i.clearDepth(ue),ge=ue)},reset:function(){B=!1,Me=null,Ie=null,ge=null,ce=!1}}}function s(){let B=!1,ce=null,Me=null,Ie=null,ge=null,ue=null,Pe=null,Ye=null,ft=null;return{setTest:function(lt){B||(lt?X(i.STENCIL_TEST):ye(i.STENCIL_TEST))},setMask:function(lt){ce!==lt&&!B&&(i.stencilMask(lt),ce=lt)},setFunc:function(lt,un,nt){(Me!==lt||Ie!==un||ge!==nt)&&(i.stencilFunc(lt,un,nt),Me=lt,Ie=un,ge=nt)},setOp:function(lt,un,nt){(ue!==lt||Pe!==un||Ye!==nt)&&(i.stencilOp(lt,un,nt),ue=lt,Pe=un,Ye=nt)},setLocked:function(lt){B=lt},setClear:function(lt){ft!==lt&&(i.clearStencil(lt),ft=lt)},reset:function(){B=!1,ce=null,Me=null,Ie=null,ge=null,ue=null,Pe=null,Ye=null,ft=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,u={},h={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,v=null,y=null,M=null,b=null,E=null,R=new He(0,0,0),D=0,T=!1,w=null,F=null,k=null,_=null,I=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,J=0,A=i.getParameter(i.VERSION);A.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(A)[1]),V=J>=1):A.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(A)[1]),V=J>=2);let L=null,W={},N=i.getParameter(i.SCISSOR_BOX),oe=i.getParameter(i.VIEWPORT),j=new mt().fromArray(N),ne=new mt().fromArray(oe);function K(B,ce,Me,Ie){let ge=new Uint8Array(4),ue=i.createTexture();i.bindTexture(B,ue),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pe=0;Pe<Me;Pe++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(ce,0,i.RGBA,1,1,Ie,0,i.RGBA,i.UNSIGNED_BYTE,ge):i.texImage2D(ce+Pe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ge);return ue}let Q={};Q[i.TEXTURE_2D]=K(i.TEXTURE_2D,i.TEXTURE_2D,1),Q[i.TEXTURE_CUBE_MAP]=K(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[i.TEXTURE_2D_ARRAY]=K(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Q[i.TEXTURE_3D]=K(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),X(i.DEPTH_TEST),o.setFunc(Gi),fe(!1),ve(uc),X(i.CULL_FACE),Ue(Ln);function X(B){u[B]!==!0&&(i.enable(B),u[B]=!0)}function ye(B){u[B]!==!1&&(i.disable(B),u[B]=!1)}function Z(B,ce){return h[B]!==ce?(i.bindFramebuffer(B,ce),h[B]=ce,B===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ce),B===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ce),!0):!1}function ie(B,ce){let Me=f,Ie=!1;if(B){Me=d.get(ce),Me===void 0&&(Me=[],d.set(ce,Me));let ge=B.textures;if(Me.length!==ge.length||Me[0]!==i.COLOR_ATTACHMENT0){for(let ue=0,Pe=ge.length;ue<Pe;ue++)Me[ue]=i.COLOR_ATTACHMENT0+ue;Me.length=ge.length,Ie=!0}}else Me[0]!==i.BACK&&(Me[0]=i.BACK,Ie=!0);Ie&&i.drawBuffers(Me)}function G(B){return m!==B?(i.useProgram(B),m=B,!0):!1}let he={[bi]:i.FUNC_ADD,[Vh]:i.FUNC_SUBTRACT,[Hh]:i.FUNC_REVERSE_SUBTRACT};he[Gh]=i.MIN,he[Wh]=i.MAX;let P={[Xh]:i.ZERO,[qh]:i.ONE,[Yh]:i.SRC_COLOR,[So]:i.SRC_ALPHA,[Qh]:i.SRC_ALPHA_SATURATE,[Kh]:i.DST_COLOR,[$h]:i.DST_ALPHA,[Zh]:i.ONE_MINUS_SRC_COLOR,[To]:i.ONE_MINUS_SRC_ALPHA,[jh]:i.ONE_MINUS_DST_COLOR,[Jh]:i.ONE_MINUS_DST_ALPHA,[eu]:i.CONSTANT_COLOR,[tu]:i.ONE_MINUS_CONSTANT_COLOR,[nu]:i.CONSTANT_ALPHA,[iu]:i.ONE_MINUS_CONSTANT_ALPHA};function Ue(B,ce,Me,Ie,ge,ue,Pe,Ye,ft,lt){if(B===Ln){x===!0&&(ye(i.BLEND),x=!1);return}if(x===!1&&(X(i.BLEND),x=!0),B!==kh){if(B!==g||lt!==T){if((p!==bi||M!==bi)&&(i.blendEquation(i.FUNC_ADD),p=bi,M=bi),lt)switch(B){case Hi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nr:i.blendFunc(i.ONE,i.ONE);break;case fc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case pc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Hi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case fc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case pc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}v=null,y=null,b=null,E=null,R.set(0,0,0),D=0,g=B,T=lt}return}ge=ge||ce,ue=ue||Me,Pe=Pe||Ie,(ce!==p||ge!==M)&&(i.blendEquationSeparate(he[ce],he[ge]),p=ce,M=ge),(Me!==v||Ie!==y||ue!==b||Pe!==E)&&(i.blendFuncSeparate(P[Me],P[Ie],P[ue],P[Pe]),v=Me,y=Ie,b=ue,E=Pe),(Ye.equals(R)===!1||ft!==D)&&(i.blendColor(Ye.r,Ye.g,Ye.b,ft),R.copy(Ye),D=ft),g=B,T=!1}function se(B,ce){B.side===_n?ye(i.CULL_FACE):X(i.CULL_FACE);let Me=B.side===Vt;ce&&(Me=!Me),fe(Me),B.blending===Hi&&B.transparent===!1?Ue(Ln):Ue(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let Ie=B.stencilWrite;a.setTest(Ie),Ie&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Ce(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?X(i.SAMPLE_ALPHA_TO_COVERAGE):ye(i.SAMPLE_ALPHA_TO_COVERAGE)}function fe(B){w!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),w=B)}function ve(B){B!==zh?(X(i.CULL_FACE),B!==F&&(B===uc?i.cullFace(i.BACK):B===Bh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ye(i.CULL_FACE),F=B}function Je(B){B!==k&&(V&&i.lineWidth(B),k=B)}function Ce(B,ce,Me){B?(X(i.POLYGON_OFFSET_FILL),(_!==ce||I!==Me)&&(i.polygonOffset(ce,Me),_=ce,I=Me)):ye(i.POLYGON_OFFSET_FILL)}function qe(B){B?X(i.SCISSOR_TEST):ye(i.SCISSOR_TEST)}function xt(B){B===void 0&&(B=i.TEXTURE0+z-1),L!==B&&(i.activeTexture(B),L=B)}function ut(B,ce,Me){Me===void 0&&(L===null?Me=i.TEXTURE0+z-1:Me=L);let Ie=W[Me];Ie===void 0&&(Ie={type:void 0,texture:void 0},W[Me]=Ie),(Ie.type!==B||Ie.texture!==ce)&&(L!==Me&&(i.activeTexture(Me),L=Me),i.bindTexture(B,ce||Q[B]),Ie.type=B,Ie.texture=ce)}function U(){let B=W[L];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function S(){try{i.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function $(){try{i.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ae(){try{i.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function de(){try{i.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function re(){try{i.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Re(){try{i.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function pe(){try{i.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ne(){try{i.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Oe(){try{i.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function xe(){try{i.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ee(B){j.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),j.copy(B))}function H(B){ne.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),ne.copy(B))}function me(B,ce){let Me=c.get(ce);Me===void 0&&(Me=new WeakMap,c.set(ce,Me));let Ie=Me.get(B);Ie===void 0&&(Ie=i.getUniformBlockIndex(ce,B.name),Me.set(B,Ie))}function le(B,ce){let Ie=c.get(ce).get(B);l.get(ce)!==Ie&&(i.uniformBlockBinding(ce,Ie,B.__bindingPointIndex),l.set(ce,Ie))}function Fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},L=null,W={},h={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,v=null,y=null,M=null,b=null,E=null,R=new He(0,0,0),D=0,T=!1,w=null,F=null,k=null,_=null,I=null,j.set(0,0,i.canvas.width,i.canvas.height),ne.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:X,disable:ye,bindFramebuffer:Z,drawBuffers:ie,useProgram:G,setBlending:Ue,setMaterial:se,setFlipSided:fe,setCullFace:ve,setLineWidth:Je,setPolygonOffset:Ce,setScissorTest:qe,activeTexture:xt,bindTexture:ut,unbindTexture:U,compressedTexImage2D:S,compressedTexImage3D:$,texImage2D:Oe,texImage3D:xe,updateUBOMapping:me,uniformBlockBinding:le,texStorage2D:pe,texStorage3D:Ne,texSubImage2D:ae,texSubImage3D:de,compressedTexSubImage2D:re,compressedTexSubImage3D:Re,scissor:Ee,viewport:H,reset:Fe}}function rx(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new be,u=new WeakMap,h,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(U,S){return f?new OffscreenCanvas(U,S):hr("canvas")}function x(U,S,$){let ae=1,de=ut(U);if((de.width>$||de.height>$)&&(ae=$/Math.max(de.width,de.height)),ae<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let re=Math.floor(ae*de.width),Re=Math.floor(ae*de.height);h===void 0&&(h=m(re,Re));let pe=S?m(re,Re):h;return pe.width=re,pe.height=Re,pe.getContext("2d").drawImage(U,0,0,re,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+re+"x"+Re+")."),pe}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),U;return U}function g(U){return U.generateMipmaps}function p(U){i.generateMipmap(U)}function v(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(U,S,$,ae,de=!1){if(U!==null){if(i[U]!==void 0)return i[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let re=S;if(S===i.RED&&($===i.FLOAT&&(re=i.R32F),$===i.HALF_FLOAT&&(re=i.R16F),$===i.UNSIGNED_BYTE&&(re=i.R8)),S===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(re=i.R8UI),$===i.UNSIGNED_SHORT&&(re=i.R16UI),$===i.UNSIGNED_INT&&(re=i.R32UI),$===i.BYTE&&(re=i.R8I),$===i.SHORT&&(re=i.R16I),$===i.INT&&(re=i.R32I)),S===i.RG&&($===i.FLOAT&&(re=i.RG32F),$===i.HALF_FLOAT&&(re=i.RG16F),$===i.UNSIGNED_BYTE&&(re=i.RG8)),S===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(re=i.RG8UI),$===i.UNSIGNED_SHORT&&(re=i.RG16UI),$===i.UNSIGNED_INT&&(re=i.RG32UI),$===i.BYTE&&(re=i.RG8I),$===i.SHORT&&(re=i.RG16I),$===i.INT&&(re=i.RG32I)),S===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(re=i.RGB8UI),$===i.UNSIGNED_SHORT&&(re=i.RGB16UI),$===i.UNSIGNED_INT&&(re=i.RGB32UI),$===i.BYTE&&(re=i.RGB8I),$===i.SHORT&&(re=i.RGB16I),$===i.INT&&(re=i.RGB32I)),S===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(re=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(re=i.RGBA16UI),$===i.UNSIGNED_INT&&(re=i.RGBA32UI),$===i.BYTE&&(re=i.RGBA8I),$===i.SHORT&&(re=i.RGBA16I),$===i.INT&&(re=i.RGBA32I)),S===i.RGB&&($===i.UNSIGNED_INT_5_9_9_9_REV&&(re=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(re=i.R11F_G11F_B10F)),S===i.RGBA){let Re=de?lr:st.getTransfer(ae);$===i.FLOAT&&(re=i.RGBA32F),$===i.HALF_FLOAT&&(re=i.RGBA16F),$===i.UNSIGNED_BYTE&&(re=Re===dt?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT_4_4_4_4&&(re=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(re=i.RGB5_A1)}return(re===i.R16F||re===i.R32F||re===i.RG16F||re===i.RG32F||re===i.RGBA16F||re===i.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function M(U,S){let $;return U?S===null||S===Ai||S===Ds?$=i.DEPTH24_STENCIL8:S===Un?$=i.DEPTH32F_STENCIL8:S===Ls&&($=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ai||S===Ds?$=i.DEPTH_COMPONENT24:S===Un?$=i.DEPTH_COMPONENT32F:S===Ls&&($=i.DEPTH_COMPONENT16),$}function b(U,S){return g(U)===!0||U.isFramebufferTexture&&U.minFilter!==Qt&&U.minFilter!==In?Math.log2(Math.max(S.width,S.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?S.mipmaps.length:1}function E(U){let S=U.target;S.removeEventListener("dispose",E),D(S),S.isVideoTexture&&u.delete(S)}function R(U){let S=U.target;S.removeEventListener("dispose",R),w(S)}function D(U){let S=n.get(U);if(S.__webglInit===void 0)return;let $=U.source,ae=d.get($);if(ae){let de=ae[S.__cacheKey];de.usedTimes--,de.usedTimes===0&&T(U),Object.keys(ae).length===0&&d.delete($)}n.remove(U)}function T(U){let S=n.get(U);i.deleteTexture(S.__webglTexture);let $=U.source,ae=d.get($);delete ae[S.__cacheKey],o.memory.textures--}function w(U){let S=n.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),n.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(S.__webglFramebuffer[ae]))for(let de=0;de<S.__webglFramebuffer[ae].length;de++)i.deleteFramebuffer(S.__webglFramebuffer[ae][de]);else i.deleteFramebuffer(S.__webglFramebuffer[ae]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[ae])}else{if(Array.isArray(S.__webglFramebuffer))for(let ae=0;ae<S.__webglFramebuffer.length;ae++)i.deleteFramebuffer(S.__webglFramebuffer[ae]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ae=0;ae<S.__webglColorRenderbuffer.length;ae++)S.__webglColorRenderbuffer[ae]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[ae]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let $=U.textures;for(let ae=0,de=$.length;ae<de;ae++){let re=n.get($[ae]);re.__webglTexture&&(i.deleteTexture(re.__webglTexture),o.memory.textures--),n.remove($[ae])}n.remove(U)}let F=0;function k(){F=0}function _(){let U=F;return U>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+s.maxTextures),F+=1,U}function I(U){let S=[];return S.push(U.wrapS),S.push(U.wrapT),S.push(U.wrapR||0),S.push(U.magFilter),S.push(U.minFilter),S.push(U.anisotropy),S.push(U.internalFormat),S.push(U.format),S.push(U.type),S.push(U.generateMipmaps),S.push(U.premultiplyAlpha),S.push(U.flipY),S.push(U.unpackAlignment),S.push(U.colorSpace),S.join()}function z(U,S){let $=n.get(U);if(U.isVideoTexture&&qe(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&$.__version!==U.version){let ae=U.image;if(ae===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q($,U,S);return}}else U.isExternalTexture&&($.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+S)}function V(U,S){let $=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&$.__version!==U.version){Q($,U,S);return}t.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+S)}function J(U,S){let $=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&$.__version!==U.version){Q($,U,S);return}t.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+S)}function A(U,S){let $=n.get(U);if(U.version>0&&$.__version!==U.version){X($,U,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+S)}let L={[Wi]:i.REPEAT,[Mi]:i.CLAMP_TO_EDGE,[Eo]:i.MIRRORED_REPEAT},W={[Qt]:i.NEAREST,[ou]:i.NEAREST_MIPMAP_NEAREST,[Or]:i.NEAREST_MIPMAP_LINEAR,[In]:i.LINEAR,[_a]:i.LINEAR_MIPMAP_NEAREST,[wi]:i.LINEAR_MIPMAP_LINEAR},N={[hu]:i.NEVER,[gu]:i.ALWAYS,[uu]:i.LESS,[Sc]:i.LEQUAL,[du]:i.EQUAL,[mu]:i.GEQUAL,[fu]:i.GREATER,[pu]:i.NOTEQUAL};function oe(U,S){if(S.type===Un&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===In||S.magFilter===_a||S.magFilter===Or||S.magFilter===wi||S.minFilter===In||S.minFilter===_a||S.minFilter===Or||S.minFilter===wi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(U,i.TEXTURE_WRAP_S,L[S.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,L[S.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,L[S.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,W[S.magFilter]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,W[S.minFilter]),S.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,N[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Qt||S.minFilter!==Or&&S.minFilter!==wi||S.type===Un&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");i.texParameterf(U,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function j(U,S){let $=!1;U.__webglInit===void 0&&(U.__webglInit=!0,S.addEventListener("dispose",E));let ae=S.source,de=d.get(ae);de===void 0&&(de={},d.set(ae,de));let re=I(S);if(re!==U.__cacheKey){de[re]===void 0&&(de[re]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,$=!0),de[re].usedTimes++;let Re=de[U.__cacheKey];Re!==void 0&&(de[U.__cacheKey].usedTimes--,Re.usedTimes===0&&T(S)),U.__cacheKey=re,U.__webglTexture=de[re].texture}return $}function ne(U,S,$){return Math.floor(Math.floor(U/$)/S)}function K(U,S,$,ae){let re=U.updateRanges;if(re.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,$,ae,S.data);else{re.sort((xe,Ee)=>xe.start-Ee.start);let Re=0;for(let xe=1;xe<re.length;xe++){let Ee=re[Re],H=re[xe],me=Ee.start+Ee.count,le=ne(H.start,S.width,4),Fe=ne(Ee.start,S.width,4);H.start<=me+1&&le===Fe&&ne(H.start+H.count-1,S.width,4)===le?Ee.count=Math.max(Ee.count,H.start+H.count-Ee.start):(++Re,re[Re]=H)}re.length=Re+1;let pe=i.getParameter(i.UNPACK_ROW_LENGTH),Ne=i.getParameter(i.UNPACK_SKIP_PIXELS),Oe=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let xe=0,Ee=re.length;xe<Ee;xe++){let H=re[xe],me=Math.floor(H.start/4),le=Math.ceil(H.count/4),Fe=me%S.width,B=Math.floor(me/S.width),ce=le,Me=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Fe),i.pixelStorei(i.UNPACK_SKIP_ROWS,B),t.texSubImage2D(i.TEXTURE_2D,0,Fe,B,ce,Me,$,ae,S.data)}U.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,pe),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ne),i.pixelStorei(i.UNPACK_SKIP_ROWS,Oe)}}function Q(U,S,$){let ae=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ae=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ae=i.TEXTURE_3D);let de=j(U,S),re=S.source;t.bindTexture(ae,U.__webglTexture,i.TEXTURE0+$);let Re=n.get(re);if(re.version!==Re.__version||de===!0){t.activeTexture(i.TEXTURE0+$);let pe=st.getPrimaries(st.workingColorSpace),Ne=S.colorSpace===ci?null:st.getPrimaries(S.colorSpace),Oe=S.colorSpace===ci||pe===Ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe);let xe=x(S.image,!1,s.maxTextureSize);xe=xt(S,xe);let Ee=r.convert(S.format,S.colorSpace),H=r.convert(S.type),me=y(S.internalFormat,Ee,H,S.colorSpace,S.isVideoTexture);oe(ae,S);let le,Fe=S.mipmaps,B=S.isVideoTexture!==!0,ce=Re.__version===void 0||de===!0,Me=re.dataReady,Ie=b(S,xe);if(S.isDepthTexture)me=M(S.format===Us,S.type),ce&&(B?t.texStorage2D(i.TEXTURE_2D,1,me,xe.width,xe.height):t.texImage2D(i.TEXTURE_2D,0,me,xe.width,xe.height,0,Ee,H,null));else if(S.isDataTexture)if(Fe.length>0){B&&ce&&t.texStorage2D(i.TEXTURE_2D,Ie,me,Fe[0].width,Fe[0].height);for(let ge=0,ue=Fe.length;ge<ue;ge++)le=Fe[ge],B?Me&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,le.width,le.height,Ee,H,le.data):t.texImage2D(i.TEXTURE_2D,ge,me,le.width,le.height,0,Ee,H,le.data);S.generateMipmaps=!1}else B?(ce&&t.texStorage2D(i.TEXTURE_2D,Ie,me,xe.width,xe.height),Me&&K(S,xe,Ee,H)):t.texImage2D(i.TEXTURE_2D,0,me,xe.width,xe.height,0,Ee,H,xe.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){B&&ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,me,Fe[0].width,Fe[0].height,xe.depth);for(let ge=0,ue=Fe.length;ge<ue;ge++)if(le=Fe[ge],S.format!==vn)if(Ee!==null)if(B){if(Me)if(S.layerUpdates.size>0){let Pe=Lc(le.width,le.height,S.format,S.type);for(let Ye of S.layerUpdates){let ft=le.data.subarray(Ye*Pe/le.data.BYTES_PER_ELEMENT,(Ye+1)*Pe/le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,Ye,le.width,le.height,1,Ee,ft)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,le.width,le.height,xe.depth,Ee,le.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ge,me,le.width,le.height,xe.depth,0,le.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?Me&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,le.width,le.height,xe.depth,Ee,H,le.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ge,me,le.width,le.height,xe.depth,0,Ee,H,le.data)}else{B&&ce&&t.texStorage2D(i.TEXTURE_2D,Ie,me,Fe[0].width,Fe[0].height);for(let ge=0,ue=Fe.length;ge<ue;ge++)le=Fe[ge],S.format!==vn?Ee!==null?B?Me&&t.compressedTexSubImage2D(i.TEXTURE_2D,ge,0,0,le.width,le.height,Ee,le.data):t.compressedTexImage2D(i.TEXTURE_2D,ge,me,le.width,le.height,0,le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?Me&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,le.width,le.height,Ee,H,le.data):t.texImage2D(i.TEXTURE_2D,ge,me,le.width,le.height,0,Ee,H,le.data)}else if(S.isDataArrayTexture)if(B){if(ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,me,xe.width,xe.height,xe.depth),Me)if(S.layerUpdates.size>0){let ge=Lc(xe.width,xe.height,S.format,S.type);for(let ue of S.layerUpdates){let Pe=xe.data.subarray(ue*ge/xe.data.BYTES_PER_ELEMENT,(ue+1)*ge/xe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ue,xe.width,xe.height,1,Ee,H,Pe)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,xe.width,xe.height,xe.depth,Ee,H,xe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,me,xe.width,xe.height,xe.depth,0,Ee,H,xe.data);else if(S.isData3DTexture)B?(ce&&t.texStorage3D(i.TEXTURE_3D,Ie,me,xe.width,xe.height,xe.depth),Me&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,xe.width,xe.height,xe.depth,Ee,H,xe.data)):t.texImage3D(i.TEXTURE_3D,0,me,xe.width,xe.height,xe.depth,0,Ee,H,xe.data);else if(S.isFramebufferTexture){if(ce)if(B)t.texStorage2D(i.TEXTURE_2D,Ie,me,xe.width,xe.height);else{let ge=xe.width,ue=xe.height;for(let Pe=0;Pe<Ie;Pe++)t.texImage2D(i.TEXTURE_2D,Pe,me,ge,ue,0,Ee,H,null),ge>>=1,ue>>=1}}else if(Fe.length>0){if(B&&ce){let ge=ut(Fe[0]);t.texStorage2D(i.TEXTURE_2D,Ie,me,ge.width,ge.height)}for(let ge=0,ue=Fe.length;ge<ue;ge++)le=Fe[ge],B?Me&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,Ee,H,le):t.texImage2D(i.TEXTURE_2D,ge,me,Ee,H,le);S.generateMipmaps=!1}else if(B){if(ce){let ge=ut(xe);t.texStorage2D(i.TEXTURE_2D,Ie,me,ge.width,ge.height)}Me&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ee,H,xe)}else t.texImage2D(i.TEXTURE_2D,0,me,Ee,H,xe);g(S)&&p(ae),Re.__version=re.version,S.onUpdate&&S.onUpdate(S)}U.__version=S.version}function X(U,S,$){if(S.image.length!==6)return;let ae=j(U,S),de=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+$);let re=n.get(de);if(de.version!==re.__version||ae===!0){t.activeTexture(i.TEXTURE0+$);let Re=st.getPrimaries(st.workingColorSpace),pe=S.colorSpace===ci?null:st.getPrimaries(S.colorSpace),Ne=S.colorSpace===ci||Re===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let Oe=S.isCompressedTexture||S.image[0].isCompressedTexture,xe=S.image[0]&&S.image[0].isDataTexture,Ee=[];for(let ue=0;ue<6;ue++)!Oe&&!xe?Ee[ue]=x(S.image[ue],!0,s.maxCubemapSize):Ee[ue]=xe?S.image[ue].image:S.image[ue],Ee[ue]=xt(S,Ee[ue]);let H=Ee[0],me=r.convert(S.format,S.colorSpace),le=r.convert(S.type),Fe=y(S.internalFormat,me,le,S.colorSpace),B=S.isVideoTexture!==!0,ce=re.__version===void 0||ae===!0,Me=de.dataReady,Ie=b(S,H);oe(i.TEXTURE_CUBE_MAP,S);let ge;if(Oe){B&&ce&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ie,Fe,H.width,H.height);for(let ue=0;ue<6;ue++){ge=Ee[ue].mipmaps;for(let Pe=0;Pe<ge.length;Pe++){let Ye=ge[Pe];S.format!==vn?me!==null?B?Me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Pe,0,0,Ye.width,Ye.height,me,Ye.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Pe,Fe,Ye.width,Ye.height,0,Ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Pe,0,0,Ye.width,Ye.height,me,le,Ye.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Pe,Fe,Ye.width,Ye.height,0,me,le,Ye.data)}}}else{if(ge=S.mipmaps,B&&ce){ge.length>0&&Ie++;let ue=ut(Ee[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ie,Fe,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(xe){B?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,Ee[ue].width,Ee[ue].height,me,le,Ee[ue].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,Fe,Ee[ue].width,Ee[ue].height,0,me,le,Ee[ue].data);for(let Pe=0;Pe<ge.length;Pe++){let ft=ge[Pe].image[ue].image;B?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Pe+1,0,0,ft.width,ft.height,me,le,ft.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Pe+1,Fe,ft.width,ft.height,0,me,le,ft.data)}}else{B?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,me,le,Ee[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,Fe,me,le,Ee[ue]);for(let Pe=0;Pe<ge.length;Pe++){let Ye=ge[Pe];B?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Pe+1,0,0,me,le,Ye.image[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Pe+1,Fe,me,le,Ye.image[ue])}}}g(S)&&p(i.TEXTURE_CUBE_MAP),re.__version=de.version,S.onUpdate&&S.onUpdate(S)}U.__version=S.version}function ye(U,S,$,ae,de,re){let Re=r.convert($.format,$.colorSpace),pe=r.convert($.type),Ne=y($.internalFormat,Re,pe,$.colorSpace),Oe=n.get(S),xe=n.get($);if(xe.__renderTarget=S,!Oe.__hasExternalTextures){let Ee=Math.max(1,S.width>>re),H=Math.max(1,S.height>>re);de===i.TEXTURE_3D||de===i.TEXTURE_2D_ARRAY?t.texImage3D(de,re,Ne,Ee,H,S.depth,0,Re,pe,null):t.texImage2D(de,re,Ne,Ee,H,0,Re,pe,null)}t.bindFramebuffer(i.FRAMEBUFFER,U),Ce(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,de,xe.__webglTexture,0,Je(S)):(de===i.TEXTURE_2D||de>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ae,de,xe.__webglTexture,re),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Z(U,S,$){if(i.bindRenderbuffer(i.RENDERBUFFER,U),S.depthBuffer){let ae=S.depthTexture,de=ae&&ae.isDepthTexture?ae.type:null,re=M(S.stencilBuffer,de),Re=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=Je(S);Ce(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe,re,S.width,S.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe,re,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,re,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Re,i.RENDERBUFFER,U)}else{let ae=S.textures;for(let de=0;de<ae.length;de++){let re=ae[de],Re=r.convert(re.format,re.colorSpace),pe=r.convert(re.type),Ne=y(re.internalFormat,Re,pe,re.colorSpace),Oe=Je(S);$&&Ce(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe,Ne,S.width,S.height):Ce(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Oe,Ne,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Ne,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ie(U,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,U),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ae=n.get(S.depthTexture);ae.__renderTarget=S,(!ae.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),z(S.depthTexture,0);let de=ae.__webglTexture,re=Je(S);if(S.depthTexture.format===ys)Ce(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,de,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,de,0);else if(S.depthTexture.format===Us)Ce(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,de,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,de,0);else throw new Error("Unknown depthTexture format")}function G(U){let S=n.get(U),$=U.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==U.depthTexture){let ae=U.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ae){let de=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ae.removeEventListener("dispose",de)};ae.addEventListener("dispose",de),S.__depthDisposeCallback=de}S.__boundDepthTexture=ae}if(U.depthTexture&&!S.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");let ae=U.texture.mipmaps;ae&&ae.length>0?ie(S.__webglFramebuffer[0],U):ie(S.__webglFramebuffer,U)}else if($){S.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[ae]),S.__webglDepthbuffer[ae]===void 0)S.__webglDepthbuffer[ae]=i.createRenderbuffer(),Z(S.__webglDepthbuffer[ae],U,!1);else{let de=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=S.__webglDepthbuffer[ae];i.bindRenderbuffer(i.RENDERBUFFER,re),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,re)}}else{let ae=U.texture.mipmaps;if(ae&&ae.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Z(S.__webglDepthbuffer,U,!1);else{let de=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,re),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,re)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function he(U,S,$){let ae=n.get(U);S!==void 0&&ye(ae.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&G(U)}function P(U){let S=U.texture,$=n.get(U),ae=n.get(S);U.addEventListener("dispose",R);let de=U.textures,re=U.isWebGLCubeRenderTarget===!0,Re=de.length>1;if(Re||(ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture()),ae.__version=S.version,o.memory.textures++),re){$.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(S.mipmaps&&S.mipmaps.length>0){$.__webglFramebuffer[pe]=[];for(let Ne=0;Ne<S.mipmaps.length;Ne++)$.__webglFramebuffer[pe][Ne]=i.createFramebuffer()}else $.__webglFramebuffer[pe]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){$.__webglFramebuffer=[];for(let pe=0;pe<S.mipmaps.length;pe++)$.__webglFramebuffer[pe]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(Re)for(let pe=0,Ne=de.length;pe<Ne;pe++){let Oe=n.get(de[pe]);Oe.__webglTexture===void 0&&(Oe.__webglTexture=i.createTexture(),o.memory.textures++)}if(U.samples>0&&Ce(U)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let pe=0;pe<de.length;pe++){let Ne=de[pe];$.__webglColorRenderbuffer[pe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[pe]);let Oe=r.convert(Ne.format,Ne.colorSpace),xe=r.convert(Ne.type),Ee=y(Ne.internalFormat,Oe,xe,Ne.colorSpace,U.isXRRenderTarget===!0),H=Je(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,H,Ee,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,$.__webglColorRenderbuffer[pe])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),Z($.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(re){t.bindTexture(i.TEXTURE_CUBE_MAP,ae.__webglTexture),oe(i.TEXTURE_CUBE_MAP,S);for(let pe=0;pe<6;pe++)if(S.mipmaps&&S.mipmaps.length>0)for(let Ne=0;Ne<S.mipmaps.length;Ne++)ye($.__webglFramebuffer[pe][Ne],U,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ne);else ye($.__webglFramebuffer[pe],U,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);g(S)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let pe=0,Ne=de.length;pe<Ne;pe++){let Oe=de[pe],xe=n.get(Oe),Ee=i.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Ee=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ee,xe.__webglTexture),oe(Ee,Oe),ye($.__webglFramebuffer,U,Oe,i.COLOR_ATTACHMENT0+pe,Ee,0),g(Oe)&&p(Ee)}t.unbindTexture()}else{let pe=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(pe=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(pe,ae.__webglTexture),oe(pe,S),S.mipmaps&&S.mipmaps.length>0)for(let Ne=0;Ne<S.mipmaps.length;Ne++)ye($.__webglFramebuffer[Ne],U,S,i.COLOR_ATTACHMENT0,pe,Ne);else ye($.__webglFramebuffer,U,S,i.COLOR_ATTACHMENT0,pe,0);g(S)&&p(pe),t.unbindTexture()}U.depthBuffer&&G(U)}function Ue(U){let S=U.textures;for(let $=0,ae=S.length;$<ae;$++){let de=S[$];if(g(de)){let re=v(U),Re=n.get(de).__webglTexture;t.bindTexture(re,Re),p(re),t.unbindTexture()}}}let se=[],fe=[];function ve(U){if(U.samples>0){if(Ce(U)===!1){let S=U.textures,$=U.width,ae=U.height,de=i.COLOR_BUFFER_BIT,re=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=n.get(U),pe=S.length>1;if(pe)for(let Oe=0;Oe<S.length;Oe++)t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer);let Ne=U.texture.mipmaps;Ne&&Ne.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Oe=0;Oe<S.length;Oe++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(de|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(de|=i.STENCIL_BUFFER_BIT)),pe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Re.__webglColorRenderbuffer[Oe]);let xe=n.get(S[Oe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,xe,0)}i.blitFramebuffer(0,0,$,ae,0,0,$,ae,de,i.NEAREST),l===!0&&(se.length=0,fe.length=0,se.push(i.COLOR_ATTACHMENT0+Oe),U.depthBuffer&&U.resolveDepthBuffer===!1&&(se.push(re),fe.push(re),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,fe)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,se))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pe)for(let Oe=0;Oe<S.length;Oe++){t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.RENDERBUFFER,Re.__webglColorRenderbuffer[Oe]);let xe=n.get(S[Oe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.TEXTURE_2D,xe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&l){let S=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Je(U){return Math.min(s.maxSamples,U.samples)}function Ce(U){let S=n.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function qe(U){let S=o.render.frame;u.get(U)!==S&&(u.set(U,S),U.update())}function xt(U,S){let $=U.colorSpace,ae=U.format,de=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||$!==Xi&&$!==ci&&(st.getTransfer($)===dt?(ae!==vn||de!==Dn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),S}function ut(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=_,this.resetTextureUnits=k,this.setTexture2D=z,this.setTexture2DArray=V,this.setTexture3D=J,this.setTextureCube=A,this.rebindTextures=he,this.setupRenderTarget=P,this.updateRenderTargetMipmap=Ue,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=G,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=Ce}function ox(i,e){function t(n,s=ci){let r,o=st.getTransfer(s);if(n===Dn)return i.UNSIGNED_BYTE;if(n===va)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ma)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_c)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===yc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===gc)return i.BYTE;if(n===xc)return i.SHORT;if(n===Ls)return i.UNSIGNED_SHORT;if(n===ya)return i.INT;if(n===Ai)return i.UNSIGNED_INT;if(n===Un)return i.FLOAT;if(n===yn)return i.HALF_FLOAT;if(n===vc)return i.ALPHA;if(n===Mc)return i.RGB;if(n===vn)return i.RGBA;if(n===ys)return i.DEPTH_COMPONENT;if(n===Us)return i.DEPTH_STENCIL;if(n===ba)return i.RED;if(n===Sa)return i.RED_INTEGER;if(n===bc)return i.RG;if(n===Ta)return i.RG_INTEGER;if(n===Ea)return i.RGBA_INTEGER;if(n===zr||n===Br||n===kr||n===Vr)if(o===dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===zr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===zr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Br)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===kr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Vr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wa||n===Aa||n===Ca||n===Ra)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===wa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Aa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ca)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ra)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ia||n===Pa||n===La)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ia||n===Pa)return o===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===La)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Da||n===Ua||n===Na||n===Fa||n===Oa||n===za||n===Ba||n===ka||n===Va||n===Ha||n===Ga||n===Wa||n===Xa||n===qa)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Da)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ua)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Na)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fa)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Oa)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===za)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ba)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ka)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Va)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ha)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ga)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wa)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xa)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===qa)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ya||n===Za||n===$a)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ya)return o===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Za)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$a)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ja||n===Ka||n===ja||n===Qa)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ja)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ka)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ja)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Qa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ds?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var ax=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lx=`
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

}`,Xc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new br(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new It({vertexShader:ax,fragmentShader:lx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ke(new ln(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qc=class extends ii{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,m=null,x=typeof XRWebGLBinding<"u",g=new Xc,p={},v=t.getContextAttributes(),y=null,M=null,b=[],E=[],R=new be,D=null,T=new Ot;T.viewport=new mt;let w=new Ot;w.viewport=new mt;let F=[T,w],k=new ea,_=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let X=b[Q];return X===void 0&&(X=new Ts,b[Q]=X),X.getTargetRaySpace()},this.getControllerGrip=function(Q){let X=b[Q];return X===void 0&&(X=new Ts,b[Q]=X),X.getGripSpace()},this.getHand=function(Q){let X=b[Q];return X===void 0&&(X=new Ts,b[Q]=X),X.getHandSpace()};function z(Q){let X=E.indexOf(Q.inputSource);if(X===-1)return;let ye=b[X];ye!==void 0&&(ye.update(Q.inputSource,Q.frame,c||o),ye.dispatchEvent({type:Q.type,data:Q.inputSource}))}function V(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",J);for(let Q=0;Q<b.length;Q++){let X=E[Q];X!==null&&(E[Q]=null,b[Q].disconnect(X))}_=null,I=null,g.reset();for(let Q in p)delete p[Q];e.setRenderTarget(y),f=null,d=null,h=null,s=null,M=null,K.stop(),n.isPresenting=!1,e.setPixelRatio(D),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",V),s.addEventListener("inputsourceschange",J),v.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(R),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,Z=null,ie=null;v.depth&&(ie=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=v.stencil?Us:ys,Z=v.stencil?Ds:Ai);let G={colorFormat:t.RGBA8,depthFormat:ie,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(G),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new Xt(d.textureWidth,d.textureHeight,{format:vn,type:Dn,depthTexture:new Mr(d.textureWidth,d.textureHeight,Z,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ye={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ye),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Xt(f.framebufferWidth,f.framebufferHeight,{format:vn,type:Dn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),K.setContext(s),K.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function J(Q){for(let X=0;X<Q.removed.length;X++){let ye=Q.removed[X],Z=E.indexOf(ye);Z>=0&&(E[Z]=null,b[Z].disconnect(ye))}for(let X=0;X<Q.added.length;X++){let ye=Q.added[X],Z=E.indexOf(ye);if(Z===-1){for(let G=0;G<b.length;G++)if(G>=E.length){E.push(ye),Z=G;break}else if(E[G]===null){E[G]=ye,Z=G;break}if(Z===-1)break}let ie=b[Z];ie&&ie.connect(ye)}}let A=new O,L=new O;function W(Q,X,ye){A.setFromMatrixPosition(X.matrixWorld),L.setFromMatrixPosition(ye.matrixWorld);let Z=A.distanceTo(L),ie=X.projectionMatrix.elements,G=ye.projectionMatrix.elements,he=ie[14]/(ie[10]-1),P=ie[14]/(ie[10]+1),Ue=(ie[9]+1)/ie[5],se=(ie[9]-1)/ie[5],fe=(ie[8]-1)/ie[0],ve=(G[8]+1)/G[0],Je=he*fe,Ce=he*ve,qe=Z/(-fe+ve),xt=qe*-fe;if(X.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(xt),Q.translateZ(qe),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),ie[10]===-1)Q.projectionMatrix.copy(X.projectionMatrix),Q.projectionMatrixInverse.copy(X.projectionMatrixInverse);else{let ut=he+qe,U=P+qe,S=Je-xt,$=Ce+(Z-xt),ae=Ue*P/U*ut,de=se*P/U*ut;Q.projectionMatrix.makePerspective(S,$,ae,de,ut,U),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function N(Q,X){X===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(X.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let X=Q.near,ye=Q.far;g.texture!==null&&(g.depthNear>0&&(X=g.depthNear),g.depthFar>0&&(ye=g.depthFar)),k.near=w.near=T.near=X,k.far=w.far=T.far=ye,(_!==k.near||I!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),_=k.near,I=k.far),k.layers.mask=Q.layers.mask|6,T.layers.mask=k.layers.mask&3,w.layers.mask=k.layers.mask&5;let Z=Q.parent,ie=k.cameras;N(k,Z);for(let G=0;G<ie.length;G++)N(ie[G],Z);ie.length===2?W(k,T,w):k.projectionMatrix.copy(T.projectionMatrix),oe(Q,k,Z)};function oe(Q,X,ye){ye===null?Q.matrix.copy(X.matrixWorld):(Q.matrix.copy(ye.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(X.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(X.projectionMatrix),Q.projectionMatrixInverse.copy(X.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=vs*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Q){l=Q,d!==null&&(d.fixedFoveation=Q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(k)},this.getCameraTexture=function(Q){return p[Q]};let j=null;function ne(Q,X){if(u=X.getViewerPose(c||o),m=X,u!==null){let ye=u.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let Z=!1;ye.length!==k.cameras.length&&(k.cameras.length=0,Z=!0);for(let P=0;P<ye.length;P++){let Ue=ye[P],se=null;if(f!==null)se=f.getViewport(Ue);else{let ve=h.getViewSubImage(d,Ue);se=ve.viewport,P===0&&(e.setRenderTargetTextures(M,ve.colorTexture,ve.depthStencilTexture),e.setRenderTarget(M))}let fe=F[P];fe===void 0&&(fe=new Ot,fe.layers.enable(P),fe.viewport=new mt,F[P]=fe),fe.matrix.fromArray(Ue.transform.matrix),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.projectionMatrix.fromArray(Ue.projectionMatrix),fe.projectionMatrixInverse.copy(fe.projectionMatrix).invert(),fe.viewport.set(se.x,se.y,se.width,se.height),P===0&&(k.matrix.copy(fe.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Z===!0&&k.cameras.push(fe)}let ie=s.enabledFeatures;if(ie&&ie.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let P=h.getDepthInformation(ye[0]);P&&P.isValid&&P.texture&&g.init(P,s.renderState)}if(ie&&ie.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let P=0;P<ye.length;P++){let Ue=ye[P].camera;if(Ue){let se=p[Ue];se||(se=new br,p[Ue]=se);let fe=h.getCameraImage(Ue);se.sourceTexture=fe}}}}for(let ye=0;ye<b.length;ye++){let Z=E[ye],ie=b[ye];Z!==null&&ie!==void 0&&ie.update(Z,X,c||o)}j&&j(Q,X),X.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:X}),m=null}let K=new Wu;K.setAnimationLoop(ne),this.setAnimationLoop=function(Q){j=Q},this.dispose=function(){}}},es=new en,cx=new ht;function hx(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Cc(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,v,y,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,M)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,v,y):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Vt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Vt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let v=e.get(p),y=v.envMap,M=v.envMapRotation;y&&(g.envMap.value=y,es.copy(M),es.x*=-1,es.y*=-1,es.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(es.y*=-1,es.z*=-1),g.envMapRotation.value.setFromMatrix4(cx.makeRotationFromEuler(es)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,v,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=y*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,v){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Vt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let v=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ux(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){let M=y.program;n.uniformBlockBinding(v,M)}function c(v,y){let M=s[v.id];M===void 0&&(m(v),M=u(v),s[v.id]=M,v.addEventListener("dispose",g));let b=y.program;n.updateUBOMapping(v,b);let E=e.render.frame;r[v.id]!==E&&(d(v),r[v.id]=E)}function u(v){let y=h();v.__bindingPointIndex=y;let M=i.createBuffer(),b=v.__size,E=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,b,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,M),M}function h(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let y=s[v.id],M=v.uniforms,b=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let E=0,R=M.length;E<R;E++){let D=Array.isArray(M[E])?M[E]:[M[E]];for(let T=0,w=D.length;T<w;T++){let F=D[T];if(f(F,E,T,b)===!0){let k=F.__offset,_=Array.isArray(F.value)?F.value:[F.value],I=0;for(let z=0;z<_.length;z++){let V=_[z],J=x(V);typeof V=="number"||typeof V=="boolean"?(F.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,k+I,F.__data)):V.isMatrix3?(F.__data[0]=V.elements[0],F.__data[1]=V.elements[1],F.__data[2]=V.elements[2],F.__data[3]=0,F.__data[4]=V.elements[3],F.__data[5]=V.elements[4],F.__data[6]=V.elements[5],F.__data[7]=0,F.__data[8]=V.elements[6],F.__data[9]=V.elements[7],F.__data[10]=V.elements[8],F.__data[11]=0):(V.toArray(F.__data,I),I+=J.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,F.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(v,y,M,b){let E=v.value,R=y+"_"+M;if(b[R]===void 0)return typeof E=="number"||typeof E=="boolean"?b[R]=E:b[R]=E.clone(),!0;{let D=b[R];if(typeof E=="number"||typeof E=="boolean"){if(D!==E)return b[R]=E,!0}else if(D.equals(E)===!1)return D.copy(E),!0}return!1}function m(v){let y=v.uniforms,M=0,b=16;for(let R=0,D=y.length;R<D;R++){let T=Array.isArray(y[R])?y[R]:[y[R]];for(let w=0,F=T.length;w<F;w++){let k=T[w],_=Array.isArray(k.value)?k.value:[k.value];for(let I=0,z=_.length;I<z;I++){let V=_[I],J=x(V),A=M%b,L=A%J.boundary,W=A+L;M+=L,W!==0&&b-W<J.storage&&(M+=b-W),k.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=M,M+=J.storage}}}let E=M%b;return E>0&&(M+=b-E),v.__size=M,v.__cache={},this}function x(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function g(v){let y=v.target;y.removeEventListener("dispose",g);let M=o.indexOf(y.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var sl=class{constructor(e={}){let{canvas:t=xu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,v=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,b=!1;this._outputColorSpace=At;let E=0,R=0,D=null,T=-1,w=null,F=new mt,k=new mt,_=null,I=new He(0),z=0,V=t.width,J=t.height,A=1,L=null,W=null,N=new mt(0,0,V,J),oe=new mt(0,0,V,J),j=!1,ne=new Es,K=!1,Q=!1,X=new ht,ye=new O,Z=new mt,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},G=!1;function he(){return D===null?A:1}let P=n;function Ue(C,q){return t.getContext(C,q)}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Me,!1),t.addEventListener("webglcontextrestored",Ie,!1),t.addEventListener("webglcontextcreationerror",ge,!1),P===null){let q="webgl2";if(P=Ue(q,C),P===null)throw Ue(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let se,fe,ve,Je,Ce,qe,xt,ut,U,S,$,ae,de,re,Re,pe,Ne,Oe,xe,Ee,H,me,le,Fe;function B(){se=new Rg(P),se.init(),me=new ox(P,se),fe=new bg(P,se,e,me),ve=new sx(P,se),fe.reversedDepthBuffer&&d&&ve.buffers.depth.setReversed(!0),Je=new Lg(P),Ce=new X0,qe=new rx(P,se,ve,Ce,fe,me,Je),xt=new Tg(M),ut=new Cg(M),U=new zf(P),le=new vg(P,U),S=new Ig(P,U,Je,le),$=new Ug(P,S,U,Je),xe=new Dg(P,fe,qe),pe=new Sg(Ce),ae=new W0(M,xt,ut,se,fe,le,pe),de=new hx(M,Ce),re=new Y0,Re=new Q0(se),Oe=new yg(M,xt,ut,ve,$,f,l),Ne=new nx(M,$,fe),Fe=new ux(P,Je,fe,ve),Ee=new Mg(P,se,Je),H=new Pg(P,se,Je),Je.programs=ae.programs,M.capabilities=fe,M.extensions=se,M.properties=Ce,M.renderLists=re,M.shadowMap=Ne,M.state=ve,M.info=Je}B();let ce=new qc(M,P);this.xr=ce,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let C=se.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=se.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return A},this.setPixelRatio=function(C){C!==void 0&&(A=C,this.setSize(V,J,!1))},this.getSize=function(C){return C.set(V,J)},this.setSize=function(C,q,ee=!0){if(ce.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=C,J=q,t.width=Math.floor(C*A),t.height=Math.floor(q*A),ee===!0&&(t.style.width=C+"px",t.style.height=q+"px"),this.setViewport(0,0,C,q)},this.getDrawingBufferSize=function(C){return C.set(V*A,J*A).floor()},this.setDrawingBufferSize=function(C,q,ee){V=C,J=q,A=ee,t.width=Math.floor(C*ee),t.height=Math.floor(q*ee),this.setViewport(0,0,C,q)},this.getCurrentViewport=function(C){return C.copy(F)},this.getViewport=function(C){return C.copy(N)},this.setViewport=function(C,q,ee,te){C.isVector4?N.set(C.x,C.y,C.z,C.w):N.set(C,q,ee,te),ve.viewport(F.copy(N).multiplyScalar(A).round())},this.getScissor=function(C){return C.copy(oe)},this.setScissor=function(C,q,ee,te){C.isVector4?oe.set(C.x,C.y,C.z,C.w):oe.set(C,q,ee,te),ve.scissor(k.copy(oe).multiplyScalar(A).round())},this.getScissorTest=function(){return j},this.setScissorTest=function(C){ve.setScissorTest(j=C)},this.setOpaqueSort=function(C){L=C},this.setTransparentSort=function(C){W=C},this.getClearColor=function(C){return C.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor(...arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha(...arguments)},this.clear=function(C=!0,q=!0,ee=!0){let te=0;if(C){let Y=!1;if(D!==null){let _e=D.texture.format;Y=_e===Ea||_e===Ta||_e===Sa}if(Y){let _e=D.texture.type,we=_e===Dn||_e===Ai||_e===Ls||_e===Ds||_e===va||_e===Ma,ze=Oe.getClearColor(),Le=Oe.getClearAlpha(),We=ze.r,Xe=ze.g,Ve=ze.b;we?(m[0]=We,m[1]=Xe,m[2]=Ve,m[3]=Le,P.clearBufferuiv(P.COLOR,0,m)):(x[0]=We,x[1]=Xe,x[2]=Ve,x[3]=Le,P.clearBufferiv(P.COLOR,0,x))}else te|=P.COLOR_BUFFER_BIT}q&&(te|=P.DEPTH_BUFFER_BIT),ee&&(te|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Me,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),Oe.dispose(),re.dispose(),Re.dispose(),Ce.dispose(),xt.dispose(),ut.dispose(),$.dispose(),le.dispose(),Fe.dispose(),ae.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",nt),ce.removeEventListener("sessionend",dn),Ni.stop()};function Me(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Ie(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let C=Je.autoReset,q=Ne.enabled,ee=Ne.autoUpdate,te=Ne.needsUpdate,Y=Ne.type;B(),Je.autoReset=C,Ne.enabled=q,Ne.autoUpdate=ee,Ne.needsUpdate=te,Ne.type=Y}function ge(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ue(C){let q=C.target;q.removeEventListener("dispose",ue),Pe(q)}function Pe(C){Ye(C),Ce.remove(C)}function Ye(C){let q=Ce.get(C).programs;q!==void 0&&(q.forEach(function(ee){ae.releaseProgram(ee)}),C.isShaderMaterial&&ae.releaseShaderCache(C))}this.renderBufferDirect=function(C,q,ee,te,Y,_e){q===null&&(q=ie);let we=Y.isMesh&&Y.matrixWorld.determinant()<0,ze=Cd(C,q,ee,te,Y);ve.setMaterial(te,we);let Le=ee.index,We=1;if(te.wireframe===!0){if(Le=S.getWireframeAttribute(ee),Le===void 0)return;We=2}let Xe=ee.drawRange,Ve=ee.attributes.position,it=Xe.start*We,gt=(Xe.start+Xe.count)*We;_e!==null&&(it=Math.max(it,_e.start*We),gt=Math.min(gt,(_e.start+_e.count)*We)),Le!==null?(it=Math.max(it,0),gt=Math.min(gt,Le.count)):Ve!=null&&(it=Math.max(it,0),gt=Math.min(gt,Ve.count));let wt=gt-it;if(wt<0||wt===1/0)return;le.setup(Y,te,ze,ee,Le);let Mt,_t=Ee;if(Le!==null&&(Mt=U.get(Le),_t=H,_t.setIndex(Mt)),Y.isMesh)te.wireframe===!0?(ve.setLineWidth(te.wireframeLinewidth*he()),_t.setMode(P.LINES)):_t.setMode(P.TRIANGLES);else if(Y.isLine){let Ge=te.linewidth;Ge===void 0&&(Ge=1),ve.setLineWidth(Ge*he()),Y.isLineSegments?_t.setMode(P.LINES):Y.isLineLoop?_t.setMode(P.LINE_LOOP):_t.setMode(P.LINE_STRIP)}else Y.isPoints?_t.setMode(P.POINTS):Y.isSprite&&_t.setMode(P.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)Ms("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_t.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(se.get("WEBGL_multi_draw"))_t.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Ge=Y._multiDrawStarts,St=Y._multiDrawCounts,ct=Y._multiDrawCount,sn=Le?U.get(Le).bytesPerElement:1,is=Ce.get(te).currentProgram.getUniforms();for(let rn=0;rn<ct;rn++)is.setValue(P,"_gl_DrawID",rn),_t.render(Ge[rn]/sn,St[rn])}else if(Y.isInstancedMesh)_t.renderInstances(it,wt,Y.count);else if(ee.isInstancedBufferGeometry){let Ge=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,St=Math.min(ee.instanceCount,Ge);_t.renderInstances(it,wt,St)}else _t.render(it,wt)};function ft(C,q,ee){C.transparent===!0&&C.side===_n&&C.forceSinglePass===!1?(C.side=Vt,C.needsUpdate=!0,Jr(C,q,ee),C.side=ni,C.needsUpdate=!0,Jr(C,q,ee),C.side=_n):Jr(C,q,ee)}this.compile=function(C,q,ee=null){ee===null&&(ee=C),p=Re.get(ee),p.init(q),y.push(p),ee.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),C!==ee&&C.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),p.setupLights();let te=new Set;return C.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let _e=Y.material;if(_e)if(Array.isArray(_e))for(let we=0;we<_e.length;we++){let ze=_e[we];ft(ze,ee,Y),te.add(ze)}else ft(_e,ee,Y),te.add(_e)}),p=y.pop(),te},this.compileAsync=function(C,q,ee=null){let te=this.compile(C,q,ee);return new Promise(Y=>{function _e(){if(te.forEach(function(we){Ce.get(we).currentProgram.isReady()&&te.delete(we)}),te.size===0){Y(C);return}setTimeout(_e,10)}se.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let lt=null;function un(C){lt&&lt(C)}function nt(){Ni.stop()}function dn(){Ni.start()}let Ni=new Wu;Ni.setAnimationLoop(un),typeof self<"u"&&Ni.setContext(self),this.setAnimationLoop=function(C){lt=C,ce.setAnimationLoop(C),C===null?Ni.stop():Ni.start()},ce.addEventListener("sessionstart",nt),ce.addEventListener("sessionend",dn),this.render=function(C,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(q),q=ce.getCamera()),C.isScene===!0&&C.onBeforeRender(M,C,q,D),p=Re.get(C,y.length),p.init(q),y.push(p),X.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),ne.setFromProjectionMatrix(X,Rn,q.reversedDepth),Q=this.localClippingEnabled,K=pe.init(this.clippingPlanes,Q),g=re.get(C,v.length),g.init(),v.push(g),ce.enabled===!0&&ce.isPresenting===!0){let _e=M.xr.getDepthSensingMesh();_e!==null&&Al(_e,q,-1/0,M.sortObjects)}Al(C,q,0,M.sortObjects),g.finish(),M.sortObjects===!0&&g.sort(L,W),G=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,G&&Oe.addToRenderList(g,C),this.info.render.frame++,K===!0&&pe.beginShadows();let ee=p.state.shadowsArray;Ne.render(ee,C,q),K===!0&&pe.endShadows(),this.info.autoReset===!0&&this.info.reset();let te=g.opaque,Y=g.transmissive;if(p.setupLights(),q.isArrayCamera){let _e=q.cameras;if(Y.length>0)for(let we=0,ze=_e.length;we<ze;we++){let Le=_e[we];sh(te,Y,C,Le)}G&&Oe.render(C);for(let we=0,ze=_e.length;we<ze;we++){let Le=_e[we];ih(g,C,Le,Le.viewport)}}else Y.length>0&&sh(te,Y,C,q),G&&Oe.render(C),ih(g,C,q);D!==null&&R===0&&(qe.updateMultisampleRenderTarget(D),qe.updateRenderTargetMipmap(D)),C.isScene===!0&&C.onAfterRender(M,C,q),le.resetDefaultState(),T=-1,w=null,y.pop(),y.length>0?(p=y[y.length-1],K===!0&&pe.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function Al(C,q,ee,te){if(C.visible===!1)return;if(C.layers.test(q.layers)){if(C.isGroup)ee=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(q);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||ne.intersectsSprite(C)){te&&Z.setFromMatrixPosition(C.matrixWorld).applyMatrix4(X);let we=$.update(C),ze=C.material;ze.visible&&g.push(C,we,ze,ee,Z.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||ne.intersectsObject(C))){let we=$.update(C),ze=C.material;if(te&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Z.copy(C.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),Z.copy(we.boundingSphere.center)),Z.applyMatrix4(C.matrixWorld).applyMatrix4(X)),Array.isArray(ze)){let Le=we.groups;for(let We=0,Xe=Le.length;We<Xe;We++){let Ve=Le[We],it=ze[Ve.materialIndex];it&&it.visible&&g.push(C,we,it,ee,Z.z,Ve)}}else ze.visible&&g.push(C,we,ze,ee,Z.z,null)}}let _e=C.children;for(let we=0,ze=_e.length;we<ze;we++)Al(_e[we],q,ee,te)}function ih(C,q,ee,te){let Y=C.opaque,_e=C.transmissive,we=C.transparent;p.setupLightsView(ee),K===!0&&pe.setGlobalState(M.clippingPlanes,ee),te&&ve.viewport(F.copy(te)),Y.length>0&&$r(Y,q,ee),_e.length>0&&$r(_e,q,ee),we.length>0&&$r(we,q,ee),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function sh(C,q,ee,te){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[te.id]===void 0&&(p.state.transmissionRenderTarget[te.id]=new Xt(1,1,{generateMipmaps:!0,type:se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float")?yn:Dn,minFilter:wi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));let _e=p.state.transmissionRenderTarget[te.id],we=te.viewport||F;_e.setSize(we.z*M.transmissionResolutionScale,we.w*M.transmissionResolutionScale);let ze=M.getRenderTarget(),Le=M.getActiveCubeFace(),We=M.getActiveMipmapLevel();M.setRenderTarget(_e),M.getClearColor(I),z=M.getClearAlpha(),z<1&&M.setClearColor(16777215,.5),M.clear(),G&&Oe.render(ee);let Xe=M.toneMapping;M.toneMapping=li;let Ve=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),p.setupLightsView(te),K===!0&&pe.setGlobalState(M.clippingPlanes,te),$r(C,ee,te),qe.updateMultisampleRenderTarget(_e),qe.updateRenderTargetMipmap(_e),se.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let gt=0,wt=q.length;gt<wt;gt++){let Mt=q[gt],_t=Mt.object,Ge=Mt.geometry,St=Mt.material,ct=Mt.group;if(St.side===_n&&_t.layers.test(te.layers)){let sn=St.side;St.side=Vt,St.needsUpdate=!0,rh(_t,ee,te,Ge,St,ct),St.side=sn,St.needsUpdate=!0,it=!0}}it===!0&&(qe.updateMultisampleRenderTarget(_e),qe.updateRenderTargetMipmap(_e))}M.setRenderTarget(ze,Le,We),M.setClearColor(I,z),Ve!==void 0&&(te.viewport=Ve),M.toneMapping=Xe}function $r(C,q,ee){let te=q.isScene===!0?q.overrideMaterial:null;for(let Y=0,_e=C.length;Y<_e;Y++){let we=C[Y],ze=we.object,Le=we.geometry,We=we.group,Xe=we.material;Xe.allowOverride===!0&&te!==null&&(Xe=te),ze.layers.test(ee.layers)&&rh(ze,q,ee,Le,Xe,We)}}function rh(C,q,ee,te,Y,_e){C.onBeforeRender(M,q,ee,te,Y,_e),C.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Y.onBeforeRender(M,q,ee,te,C,_e),Y.transparent===!0&&Y.side===_n&&Y.forceSinglePass===!1?(Y.side=Vt,Y.needsUpdate=!0,M.renderBufferDirect(ee,q,te,Y,C,_e),Y.side=ni,Y.needsUpdate=!0,M.renderBufferDirect(ee,q,te,Y,C,_e),Y.side=_n):M.renderBufferDirect(ee,q,te,Y,C,_e),C.onAfterRender(M,q,ee,te,Y,_e)}function Jr(C,q,ee){q.isScene!==!0&&(q=ie);let te=Ce.get(C),Y=p.state.lights,_e=p.state.shadowsArray,we=Y.state.version,ze=ae.getParameters(C,Y.state,_e,q,ee),Le=ae.getProgramCacheKey(ze),We=te.programs;te.environment=C.isMeshStandardMaterial?q.environment:null,te.fog=q.fog,te.envMap=(C.isMeshStandardMaterial?ut:xt).get(C.envMap||te.environment),te.envMapRotation=te.environment!==null&&C.envMap===null?q.environmentRotation:C.envMapRotation,We===void 0&&(C.addEventListener("dispose",ue),We=new Map,te.programs=We);let Xe=We.get(Le);if(Xe!==void 0){if(te.currentProgram===Xe&&te.lightsStateVersion===we)return ah(C,ze),Xe}else ze.uniforms=ae.getUniforms(C),C.onBeforeCompile(ze,M),Xe=ae.acquireProgram(ze,Le),We.set(Le,Xe),te.uniforms=ze.uniforms;let Ve=te.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ve.clippingPlanes=pe.uniform),ah(C,ze),te.needsLights=Id(C),te.lightsStateVersion=we,te.needsLights&&(Ve.ambientLightColor.value=Y.state.ambient,Ve.lightProbe.value=Y.state.probe,Ve.directionalLights.value=Y.state.directional,Ve.directionalLightShadows.value=Y.state.directionalShadow,Ve.spotLights.value=Y.state.spot,Ve.spotLightShadows.value=Y.state.spotShadow,Ve.rectAreaLights.value=Y.state.rectArea,Ve.ltc_1.value=Y.state.rectAreaLTC1,Ve.ltc_2.value=Y.state.rectAreaLTC2,Ve.pointLights.value=Y.state.point,Ve.pointLightShadows.value=Y.state.pointShadow,Ve.hemisphereLights.value=Y.state.hemi,Ve.directionalShadowMap.value=Y.state.directionalShadowMap,Ve.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ve.spotShadowMap.value=Y.state.spotShadowMap,Ve.spotLightMatrix.value=Y.state.spotLightMatrix,Ve.spotLightMap.value=Y.state.spotLightMap,Ve.pointShadowMap.value=Y.state.pointShadowMap,Ve.pointShadowMatrix.value=Y.state.pointShadowMatrix),te.currentProgram=Xe,te.uniformsList=null,Xe}function oh(C){if(C.uniformsList===null){let q=C.currentProgram.getUniforms();C.uniformsList=zs.seqWithValue(q.seq,C.uniforms)}return C.uniformsList}function ah(C,q){let ee=Ce.get(C);ee.outputColorSpace=q.outputColorSpace,ee.batching=q.batching,ee.batchingColor=q.batchingColor,ee.instancing=q.instancing,ee.instancingColor=q.instancingColor,ee.instancingMorph=q.instancingMorph,ee.skinning=q.skinning,ee.morphTargets=q.morphTargets,ee.morphNormals=q.morphNormals,ee.morphColors=q.morphColors,ee.morphTargetsCount=q.morphTargetsCount,ee.numClippingPlanes=q.numClippingPlanes,ee.numIntersection=q.numClipIntersection,ee.vertexAlphas=q.vertexAlphas,ee.vertexTangents=q.vertexTangents,ee.toneMapping=q.toneMapping}function Cd(C,q,ee,te,Y){q.isScene!==!0&&(q=ie),qe.resetTextureUnits();let _e=q.fog,we=te.isMeshStandardMaterial?q.environment:null,ze=D===null?M.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Xi,Le=(te.isMeshStandardMaterial?ut:xt).get(te.envMap||we),We=te.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,Xe=!!ee.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),Ve=!!ee.morphAttributes.position,it=!!ee.morphAttributes.normal,gt=!!ee.morphAttributes.color,wt=li;te.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(wt=M.toneMapping);let Mt=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,_t=Mt!==void 0?Mt.length:0,Ge=Ce.get(te),St=p.state.lights;if(K===!0&&(Q===!0||C!==w)){let Yt=C===w&&te.id===T;pe.setState(te,C,Yt)}let ct=!1;te.version===Ge.__version?(Ge.needsLights&&Ge.lightsStateVersion!==St.state.version||Ge.outputColorSpace!==ze||Y.isBatchedMesh&&Ge.batching===!1||!Y.isBatchedMesh&&Ge.batching===!0||Y.isBatchedMesh&&Ge.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&Ge.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&Ge.instancing===!1||!Y.isInstancedMesh&&Ge.instancing===!0||Y.isSkinnedMesh&&Ge.skinning===!1||!Y.isSkinnedMesh&&Ge.skinning===!0||Y.isInstancedMesh&&Ge.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ge.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ge.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ge.instancingMorph===!1&&Y.morphTexture!==null||Ge.envMap!==Le||te.fog===!0&&Ge.fog!==_e||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==pe.numPlanes||Ge.numIntersection!==pe.numIntersection)||Ge.vertexAlphas!==We||Ge.vertexTangents!==Xe||Ge.morphTargets!==Ve||Ge.morphNormals!==it||Ge.morphColors!==gt||Ge.toneMapping!==wt||Ge.morphTargetsCount!==_t)&&(ct=!0):(ct=!0,Ge.__version=te.version);let sn=Ge.currentProgram;ct===!0&&(sn=Jr(te,q,Y));let is=!1,rn=!1,Zs=!1,Tt=sn.getUniforms(),fn=Ge.uniforms;if(ve.useProgram(sn.program)&&(is=!0,rn=!0,Zs=!0),te.id!==T&&(T=te.id,rn=!0),is||w!==C){ve.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Tt.setValue(P,"projectionMatrix",C.projectionMatrix),Tt.setValue(P,"viewMatrix",C.matrixWorldInverse);let jt=Tt.map.cameraPosition;jt!==void 0&&jt.setValue(P,ye.setFromMatrixPosition(C.matrixWorld)),fe.logarithmicDepthBuffer&&Tt.setValue(P,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&Tt.setValue(P,"isOrthographic",C.isOrthographicCamera===!0),w!==C&&(w=C,rn=!0,Zs=!0)}if(Y.isSkinnedMesh){Tt.setOptional(P,Y,"bindMatrix"),Tt.setOptional(P,Y,"bindMatrixInverse");let Yt=Y.skeleton;Yt&&(Yt.boneTexture===null&&Yt.computeBoneTexture(),Tt.setValue(P,"boneTexture",Yt.boneTexture,qe))}Y.isBatchedMesh&&(Tt.setOptional(P,Y,"batchingTexture"),Tt.setValue(P,"batchingTexture",Y._matricesTexture,qe),Tt.setOptional(P,Y,"batchingIdTexture"),Tt.setValue(P,"batchingIdTexture",Y._indirectTexture,qe),Tt.setOptional(P,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Tt.setValue(P,"batchingColorTexture",Y._colorsTexture,qe));let pn=ee.morphAttributes;if((pn.position!==void 0||pn.normal!==void 0||pn.color!==void 0)&&xe.update(Y,ee,sn),(rn||Ge.receiveShadow!==Y.receiveShadow)&&(Ge.receiveShadow=Y.receiveShadow,Tt.setValue(P,"receiveShadow",Y.receiveShadow)),te.isMeshGouraudMaterial&&te.envMap!==null&&(fn.envMap.value=Le,fn.flipEnvMap.value=Le.isCubeTexture&&Le.isRenderTargetTexture===!1?-1:1),te.isMeshStandardMaterial&&te.envMap===null&&q.environment!==null&&(fn.envMapIntensity.value=q.environmentIntensity),rn&&(Tt.setValue(P,"toneMappingExposure",M.toneMappingExposure),Ge.needsLights&&Rd(fn,Zs),_e&&te.fog===!0&&de.refreshFogUniforms(fn,_e),de.refreshMaterialUniforms(fn,te,A,J,p.state.transmissionRenderTarget[C.id]),zs.upload(P,oh(Ge),fn,qe)),te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(zs.upload(P,oh(Ge),fn,qe),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&Tt.setValue(P,"center",Y.center),Tt.setValue(P,"modelViewMatrix",Y.modelViewMatrix),Tt.setValue(P,"normalMatrix",Y.normalMatrix),Tt.setValue(P,"modelMatrix",Y.matrixWorld),te.isShaderMaterial||te.isRawShaderMaterial){let Yt=te.uniformsGroups;for(let jt=0,Cl=Yt.length;jt<Cl;jt++){let Fi=Yt[jt];Fe.update(Fi,sn),Fe.bind(Fi,sn)}}return sn}function Rd(C,q){C.ambientLightColor.needsUpdate=q,C.lightProbe.needsUpdate=q,C.directionalLights.needsUpdate=q,C.directionalLightShadows.needsUpdate=q,C.pointLights.needsUpdate=q,C.pointLightShadows.needsUpdate=q,C.spotLights.needsUpdate=q,C.spotLightShadows.needsUpdate=q,C.rectAreaLights.needsUpdate=q,C.hemisphereLights.needsUpdate=q}function Id(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(C,q,ee){let te=Ce.get(C);te.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),Ce.get(C.texture).__webglTexture=q,Ce.get(C.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:ee,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,q){let ee=Ce.get(C);ee.__webglFramebuffer=q,ee.__useDefaultFramebuffer=q===void 0};let Pd=P.createFramebuffer();this.setRenderTarget=function(C,q=0,ee=0){D=C,E=q,R=ee;let te=!0,Y=null,_e=!1,we=!1;if(C){let Le=Ce.get(C);if(Le.__useDefaultFramebuffer!==void 0)ve.bindFramebuffer(P.FRAMEBUFFER,null),te=!1;else if(Le.__webglFramebuffer===void 0)qe.setupRenderTarget(C);else if(Le.__hasExternalTextures)qe.rebindTextures(C,Ce.get(C.texture).__webglTexture,Ce.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Ve=C.depthTexture;if(Le.__boundDepthTexture!==Ve){if(Ve!==null&&Ce.has(Ve)&&(C.width!==Ve.image.width||C.height!==Ve.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");qe.setupDepthRenderbuffer(C)}}let We=C.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(we=!0);let Xe=Ce.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Xe[q])?Y=Xe[q][ee]:Y=Xe[q],_e=!0):C.samples>0&&qe.useMultisampledRTT(C)===!1?Y=Ce.get(C).__webglMultisampledFramebuffer:Array.isArray(Xe)?Y=Xe[ee]:Y=Xe,F.copy(C.viewport),k.copy(C.scissor),_=C.scissorTest}else F.copy(N).multiplyScalar(A).floor(),k.copy(oe).multiplyScalar(A).floor(),_=j;if(ee!==0&&(Y=Pd),ve.bindFramebuffer(P.FRAMEBUFFER,Y)&&te&&ve.drawBuffers(C,Y),ve.viewport(F),ve.scissor(k),ve.setScissorTest(_),_e){let Le=Ce.get(C.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+q,Le.__webglTexture,ee)}else if(we){let Le=q;for(let We=0;We<C.textures.length;We++){let Xe=Ce.get(C.textures[We]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+We,Xe.__webglTexture,ee,Le)}}else if(C!==null&&ee!==0){let Le=Ce.get(C.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Le.__webglTexture,ee)}T=-1},this.readRenderTargetPixels=function(C,q,ee,te,Y,_e,we,ze=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=Ce.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&we!==void 0&&(Le=Le[we]),Le){ve.bindFramebuffer(P.FRAMEBUFFER,Le);try{let We=C.textures[ze],Xe=We.format,Ve=We.type;if(!fe.textureFormatReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!fe.textureTypeReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=C.width-te&&ee>=0&&ee<=C.height-Y&&(C.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+ze),P.readPixels(q,ee,te,Y,me.convert(Xe),me.convert(Ve),_e))}finally{let We=D!==null?Ce.get(D).__webglFramebuffer:null;ve.bindFramebuffer(P.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(C,q,ee,te,Y,_e,we,ze=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=Ce.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&we!==void 0&&(Le=Le[we]),Le)if(q>=0&&q<=C.width-te&&ee>=0&&ee<=C.height-Y){ve.bindFramebuffer(P.FRAMEBUFFER,Le);let We=C.textures[ze],Xe=We.format,Ve=We.type;if(!fe.textureFormatReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!fe.textureTypeReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let it=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,it),P.bufferData(P.PIXEL_PACK_BUFFER,_e.byteLength,P.STREAM_READ),C.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+ze),P.readPixels(q,ee,te,Y,me.convert(Xe),me.convert(Ve),0);let gt=D!==null?Ce.get(D).__webglFramebuffer:null;ve.bindFramebuffer(P.FRAMEBUFFER,gt);let wt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await _u(P,wt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,it),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,_e),P.deleteBuffer(it),P.deleteSync(wt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,q=null,ee=0){let te=Math.pow(2,-ee),Y=Math.floor(C.image.width*te),_e=Math.floor(C.image.height*te),we=q!==null?q.x:0,ze=q!==null?q.y:0;qe.setTexture2D(C,0),P.copyTexSubImage2D(P.TEXTURE_2D,ee,0,0,we,ze,Y,_e),ve.unbindTexture()};let Ld=P.createFramebuffer(),Dd=P.createFramebuffer();this.copyTextureToTexture=function(C,q,ee=null,te=null,Y=0,_e=null){_e===null&&(Y!==0?(Ms("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),_e=Y,Y=0):_e=0);let we,ze,Le,We,Xe,Ve,it,gt,wt,Mt=C.isCompressedTexture?C.mipmaps[_e]:C.image;if(ee!==null)we=ee.max.x-ee.min.x,ze=ee.max.y-ee.min.y,Le=ee.isBox3?ee.max.z-ee.min.z:1,We=ee.min.x,Xe=ee.min.y,Ve=ee.isBox3?ee.min.z:0;else{let pn=Math.pow(2,-Y);we=Math.floor(Mt.width*pn),ze=Math.floor(Mt.height*pn),C.isDataArrayTexture?Le=Mt.depth:C.isData3DTexture?Le=Math.floor(Mt.depth*pn):Le=1,We=0,Xe=0,Ve=0}te!==null?(it=te.x,gt=te.y,wt=te.z):(it=0,gt=0,wt=0);let _t=me.convert(q.format),Ge=me.convert(q.type),St;q.isData3DTexture?(qe.setTexture3D(q,0),St=P.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(qe.setTexture2DArray(q,0),St=P.TEXTURE_2D_ARRAY):(qe.setTexture2D(q,0),St=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,q.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,q.unpackAlignment);let ct=P.getParameter(P.UNPACK_ROW_LENGTH),sn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),is=P.getParameter(P.UNPACK_SKIP_PIXELS),rn=P.getParameter(P.UNPACK_SKIP_ROWS),Zs=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Mt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Mt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,We),P.pixelStorei(P.UNPACK_SKIP_ROWS,Xe),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ve);let Tt=C.isDataArrayTexture||C.isData3DTexture,fn=q.isDataArrayTexture||q.isData3DTexture;if(C.isDepthTexture){let pn=Ce.get(C),Yt=Ce.get(q),jt=Ce.get(pn.__renderTarget),Cl=Ce.get(Yt.__renderTarget);ve.bindFramebuffer(P.READ_FRAMEBUFFER,jt.__webglFramebuffer),ve.bindFramebuffer(P.DRAW_FRAMEBUFFER,Cl.__webglFramebuffer);for(let Fi=0;Fi<Le;Fi++)Tt&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ce.get(C).__webglTexture,Y,Ve+Fi),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ce.get(q).__webglTexture,_e,wt+Fi)),P.blitFramebuffer(We,Xe,we,ze,it,gt,we,ze,P.DEPTH_BUFFER_BIT,P.NEAREST);ve.bindFramebuffer(P.READ_FRAMEBUFFER,null),ve.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(Y!==0||C.isRenderTargetTexture||Ce.has(C)){let pn=Ce.get(C),Yt=Ce.get(q);ve.bindFramebuffer(P.READ_FRAMEBUFFER,Ld),ve.bindFramebuffer(P.DRAW_FRAMEBUFFER,Dd);for(let jt=0;jt<Le;jt++)Tt?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,pn.__webglTexture,Y,Ve+jt):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,pn.__webglTexture,Y),fn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Yt.__webglTexture,_e,wt+jt):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Yt.__webglTexture,_e),Y!==0?P.blitFramebuffer(We,Xe,we,ze,it,gt,we,ze,P.COLOR_BUFFER_BIT,P.NEAREST):fn?P.copyTexSubImage3D(St,_e,it,gt,wt+jt,We,Xe,we,ze):P.copyTexSubImage2D(St,_e,it,gt,We,Xe,we,ze);ve.bindFramebuffer(P.READ_FRAMEBUFFER,null),ve.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else fn?C.isDataTexture||C.isData3DTexture?P.texSubImage3D(St,_e,it,gt,wt,we,ze,Le,_t,Ge,Mt.data):q.isCompressedArrayTexture?P.compressedTexSubImage3D(St,_e,it,gt,wt,we,ze,Le,_t,Mt.data):P.texSubImage3D(St,_e,it,gt,wt,we,ze,Le,_t,Ge,Mt):C.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,_e,it,gt,we,ze,_t,Ge,Mt.data):C.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,_e,it,gt,Mt.width,Mt.height,_t,Mt.data):P.texSubImage2D(P.TEXTURE_2D,_e,it,gt,we,ze,_t,Ge,Mt);P.pixelStorei(P.UNPACK_ROW_LENGTH,ct),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,sn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,is),P.pixelStorei(P.UNPACK_SKIP_ROWS,rn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Zs),_e===0&&q.generateMipmaps&&P.generateMipmap(St),ve.unbindTexture()},this.initRenderTarget=function(C){Ce.get(C).__webglFramebuffer===void 0&&qe.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?qe.setTextureCube(C,0):C.isData3DTexture?qe.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?qe.setTexture2DArray(C,0):qe.setTexture2D(C,0),ve.unbindTexture()},this.resetState=function(){E=0,R=0,D=null,ve.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};var Vs={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var hn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},dx=new $i(-1,1,1,-1,0,1),Zc=class extends vt{constructor(){super(),this.setAttribute("position",new et([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new et([0,2,0,0,2,0],2))}},fx=new Zc,Ci=class{constructor(e){this._mesh=new ke(fx,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,dx)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Hs=class extends hn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof It?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ui.clone(e.uniforms),this.material=new It({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Ci(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Gr=class extends hn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},ol=class extends hn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var al=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new be);this._width=n.width,this._height=n.height,t=new Xt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:yn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Hs(Vs),this.copyPass.material.blending=Ln,this.clock=new Ur}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Gr!==void 0&&(o instanceof Gr?n=!0:o instanceof ol&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new be);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ll=class extends hn{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new He}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var $u={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new He(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Gs=class i extends hn{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new be(e.x,e.y):new be(256,256),this.clearColor=new He(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Xt(r,o,{type:yn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let h=new Xt(r,o,{type:yn});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);let d=new Xt(r,o,{type:yn});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=$u;this.highPassUniforms=ui.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new It({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new be(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ui.clone(Vs.uniforms),this.blendMaterial=new It({uniforms:this.copyUniforms,vertexShader:Vs.vertexShader,fragmentShader:Vs.fragmentShader,blending:Nr,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new He,this._oldClearAlpha=1,this._basic=new Ft,this._fsQuad=new Ci(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new be(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new It({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new be(.5,.5)},direction:{value:new be(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(e){return new It({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Gs.BlurDirectionX=new be(1,0);Gs.BlurDirectionY=new be(0,1);var Wr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var cl=class extends hn{constructor(){super(),this.uniforms=ui.clone(Wr.uniforms),this.material=new Rr({name:Wr.name,uniforms:this.uniforms,vertexShader:Wr.vertexShader,fragmentShader:Wr.fragmentShader}),this._fsQuad=new Ci(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},st.getTransfer(this._outputColorSpace)===dt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ha?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ua?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===da?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ps?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===pa?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ma?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===fa&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ju={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new be(1/1024,1/512)}},vertexShader:`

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

		}`};var hl=class extends qi{constructor(){super();let e=new Jt;e.deleteAttribute("uv");let t=new kt({side:Vt}),n=new kt,s=new ai(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new ke(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new si(e,n,6),a=new Rt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new ke(e,Ws(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new ke(e,Ws(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new ke(e,Ws(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let h=new ke(e,Ws(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let d=new ke(e,Ws(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new ke(e,Ws(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Ws(i){return new Pr({color:0,emissive:16777215,emissiveIntensity:i})}var Xr=new O;function bn(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Xr.copy(e),Xr[n]=0,Xr.normalize();let c=.5*o/(o+a),u=1-Xr.angleTo(i)/l;return Math.sign(Xr[t])===1?u*c:a/(o+a)+c+c*(1-u)}var Xs=class i extends Jt{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new O,c=new O,u=new O(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,m=h.length/6,x=new O,g=.5/o;for(let p=0,v=0;p<h.length;p+=3,v+=2)switch(l.fromArray(h,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),h[p+0]=u.x*Math.sign(l.x)+c.x*r,h[p+1]=u.y*Math.sign(l.y)+c.y*r,h[p+2]=u.z*Math.sign(l.z)+c.z*r,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/m)){case 0:x.set(1,0,0),f[v+0]=bn(x,c,"z","y",r,n),f[v+1]=1-bn(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),f[v+0]=1-bn(x,c,"z","y",r,n),f[v+1]=1-bn(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),f[v+0]=1-bn(x,c,"x","z",r,e),f[v+1]=bn(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),f[v+0]=1-bn(x,c,"x","z",r,e),f[v+1]=1-bn(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),f[v+0]=1-bn(x,c,"x","y",r,e),f[v+1]=1-bn(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),f[v+0]=bn(x,c,"x","y",r,e),f[v+1]=1-bn(x,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var ul=class{constructor(e){this.scene=e,this.groups=new Map,this.boxGeometry=new Jt(1,1,1),this.roundGeometry=new Xs(1,1,1,3,.12),this.cylinderGeometry=new tn(1,1,1,10),this.sphereGeometry=new nn(1,10,7),this.torusGeometry=new oi(1,.025,6,32)}add(e,t,n,s,r=[0,0,0],o=null){let a=new ht().compose(new O(...n),new Bt().setFromEuler(new en(...r)),new O(...s));o&&(o.updateMatrixWorld(!0),a.premultiply(o.matrixWorld));let l=e.uuid+t.uuid;return this.groups.has(l)||this.groups.set(l,{geometry:e,material:t,matrices:[]}),this.groups.get(l).matrices.push(a),a}box(e,t,n,s,r,o,a,l=null,c=[0,0,0]){return this.add(this.boxGeometry,e,[t,n,s],[r,o,a],c,l)}softBox(e,t,n,s,r,o,a,l=null,c=[0,0,0]){return this.add(this.roundGeometry,e,[t,n,s],[r,o,a],c,l)}cylinder(e,t,n,s,r,o,a=null,l=[0,0,0]){return this.add(this.cylinderGeometry,e,[t,n,s],[r,o,r],l,a)}sphere(e,t,n,s,r,o=null,a=[1,1,1]){return this.add(this.sphereGeometry,e,[t,n,s],a.map(l=>l*r),[0,0,0],o)}torus(e,t,n,s,r,o=null,a=[0,0,0]){return this.add(this.torusGeometry,e,[t,n,s],[r,r,r],a,o)}flush(){for(let e of this.groups.values()){let t=new si(e.geometry,e.material,e.matrices.length);e.matrices.forEach((n,s)=>t.setMatrixAt(s,n)),t.castShadow=!e.material.transparent&&(!e.material.emissive||e.material.emissive.getHex()===0),t.receiveShadow=!0,t.computeBoundingSphere(),this.scene.add(t)}this.groups.clear()}},px=new Jt(1,1,1);function Be(i,e,t,n,s,r,o,a){let l=new ke(px,e);return l.position.set(t,n,s),l.scale.set(r,o,a),l.castShadow=!0,l.receiveShadow=!0,i.add(l),l}function rt(i,e,t,n){return i.updateMatrixWorld(!0),new O(e,t,n).applyMatrix4(i.matrixWorld)}function pt(i,e,t,n,s,r={}){let o=rt(i,e,0,t),a=i.rotation.y,l=Math.abs(Math.cos(a)*n)+Math.abs(Math.sin(a)*s),c=Math.abs(Math.sin(a)*n)+Math.abs(Math.cos(a)*s);return{minX:o.x-l/2,maxX:o.x+l/2,minZ:o.z-c/2,maxZ:o.z+c/2,...r}}function dl(i,e,t,n=.045){let s=new Cs(t.map(o=>new O(...o))),r=new ke(new Cr(s,20,n,5,!1),e);return i.add(r),r}function Ku(i=13){return()=>(i=i*1664525+1013904223>>>0,i/4294967296)}function Xn(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new ri(n);return s.colorSpace=At,s.anisotropy=4,s}function mx(i){return Xn(512,512,(e,t,n)=>{let s=Ku(i.length*179),r={concrete:"#667171",metal:"#46545b",road:"#33393c",floor:"#333633",plaster:"#8a8275"};e.fillStyle=r[i]||r.metal,e.fillRect(0,0,t,n);for(let o=0;o<19e3;o++){let a=s()>.5?255:0;e.fillStyle=`rgba(${a},${a},${a},${s()*.13})`;let l=s()*t,c=s()*n;e.fillRect(l,c,s()*3+.5,s()*2+.5)}if(e.lineWidth=2,e.strokeStyle="#080e1088",i==="floor")for(let o=0;o<512;o+=42){e.beginPath(),e.moveTo(o,0),e.lineTo(o,512),e.stroke();for(let a=0;a<512;a+=128)e.strokeRect(o,a+o%84,42,128)}else if(i!=="road")for(let o=0;o<512;o+=128){e.strokeRect(0,o,512,128);for(let a=12;a<512;a+=122)e.fillStyle="#121c23",e.beginPath(),e.arc(a,o+10,2,0,7),e.fill()}for(let o=0;o<30;o++){e.strokeStyle="#080c1022",e.beginPath();let a=s()*t,l=s()*n;e.moveTo(a,l),e.lineTo(a+s()*50,l+s()*100),e.stroke()}})}function gx(i){return Xn(256,512,(e,t,n)=>{let s=Ku(i);e.fillStyle="#202c36",e.fillRect(0,0,t,n);for(let r=8;r<n;r+=32)for(let o=8;o<t;o+=32){e.fillStyle="#0d141a",e.fillRect(o-2,r-2,22,23);let a=s();e.fillStyle=a>.73?"#bdcfc8":a>.55?"#719a9e":a>.42?"#cba47b":"#25333c",e.fillRect(o,r,18,18),e.fillStyle="#18252d88",e.fillRect(o+8,r,1,18),e.fillRect(o,r+8,18,1)}for(let r=0;r<n;r+=128)e.fillStyle="#080f16",e.fillRect(0,r,t,5)})}function ju(){let i={};for(let s of["concrete","metal","road","floor","plaster"])i[s]=mx(s);for(let[s,r]of Object.entries(i)){r.wrapS=r.wrapT=Wi;let o={road:70,floor:5,concrete:4,metal:2,plaster:3}[s];r.repeat.set(o,o)}let e=(s,r,o=.15,a=.7)=>new kt({color:s,map:r,metalness:o,roughness:a}),t={concrete:e("#8a9693",i.concrete),tan:e("#baad94",i.plaster),red:e("#874e49",i.plaster),steel:e("#52626a",i.metal,.8,.35),dark:e("#172126",i.metal,.65,.43),road:e("#969fa6",i.road,.25,.3),floor:e("#a5a19b",i.floor,.4,.34),sidewalk:e("#8e9291",i.concrete,.05,.9),brass:e("#b78a48",i.metal,.8,.3),black:e("#080e13",null,.5,.4),rubber:e("#171a1d",null,0,.92),skin:e("#b1836e",null,.02,.62),jacket:e("#334857",null,.02,.85),pants:e("#19252d",null,.05,.8),chrome:e("#8c9c9d",i.metal,.87,.25)};t.ceramic=e("#bdcec8",null,.24,.4),t.pinkPaint=e("#e99ec1",null,.18,.5),t.facadeShell=e("#526578",null,.12,.82),t.wood=e("#765a49",null,.05,.8),t.glass=new Ir({color:"#3d8285",metalness:.8,roughness:.18,transparent:!1,opacity:1,depthWrite:!0}),t.steel.color.set("#b0c1c6"),t.dark.color.set("#596b75"),t.jacket.color.set("#486073"),t.chrome.color.set("#c6d5d2"),t.concrete.color.set("#c0cbc5");for(let s=0;s<3;s++){let r=gx(41+s*72);r.wrapS=r.wrapT=Wi,r.repeat.set(1.5,3),t["facade"+s]=new kt({map:r,emissiveMap:r,emissive:"#aec5c6",emissiveIntensity:.42,roughness:.7,metalness:.4})}let n=(s,r=2)=>new kt({color:s,emissive:s,emissiveIntensity:r,toneMapped:!1});return t.cyan=n("#5adeeb"),t.amber=n("#ffc77d"),t.white=n("#c7e5df",2.5),t.pink=n("#f252aa"),t.blue=n("#538fff"),t.dimcyan=n("#508787",.3),t.redLight=n("#ff5144"),t.hazard=new kt({map:Xn(256,64,s=>{s.fillStyle="#d3a94c",s.fillRect(0,0,256,64),s.fillStyle="#202a29";for(let r=-64;r<300;r+=64)s.beginPath(),s.moveTo(r,0),s.lineTo(r+30,0),s.lineTo(r+94,64),s.lineTo(r+64,64),s.fill()}),roughness:.7}),t}function Qu(i,{subtitle:e="",color:t="#ace9e5",background:n="#111c25",size:s=1024}={}){return Xn(s,s/4,(r,o,a)=>{r.fillStyle=n,r.fillRect(0,0,o,a),r.strokeStyle=t+"88",r.lineWidth=3,r.strokeRect(12,12,o-24,a-24),r.fillStyle=t,r.textAlign="center",r.font=`600 ${Math.min(110,1400/Math.max(1,i.length))}px Arial`,r.fillText(i,o/2,e?a*.5:a*.65),e&&(r.font="22px monospace",r.fillText(e,o/2,a*.78)),r.fillStyle="#00000018";for(let l=0;l<a;l+=4)r.fillRect(0,l,o,1)})}function ed(i=1){return Xn(512,1024,(e,t,n)=>{let s=e.createLinearGradient(0,0,t,n);s.addColorStop(0,"#173f58"),s.addColorStop(.5,"#392d5c"),s.addColorStop(1,"#bc4b69"),e.fillStyle=s,e.fillRect(0,0,t,n),e.strokeStyle="#aaf8ff44";for(let o=0;o<18;o++)e.beginPath(),e.moveTo(o*42,0),e.lineTo(o*42-330,n),e.stroke();e.fillStyle="#d2b5a4",e.beginPath(),e.ellipse(278,265,78,105,-.15,0,7),e.fill(),e.fillStyle="#151e32",e.beginPath(),e.moveTo(193,280),e.bezierCurveTo(180,100,362,96,369,256),e.lineTo(335,306),e.lineTo(310,184),e.lineTo(225,195),e.fill();let r=e.createLinearGradient(120,380,410,730);r.addColorStop(0,"#ae75ce"),r.addColorStop(.5,"#3f4169"),r.addColorStop(1,"#ed884b"),e.fillStyle=r,e.beginPath(),e.moveTo(235,353),e.lineTo(307,351),e.lineTo(388,460),e.lineTo(416,780),e.lineTo(125,780),e.lineTo(170,455),e.fill(),e.strokeStyle="#e2bfb2",e.lineWidth=31,e.beginPath(),e.moveTo(181,447),e.lineTo(124,655),e.lineTo(253,581),e.stroke(),e.strokeStyle="#57d7da",e.lineWidth=6,e.strokeRect(225,527,108,82),e.fillStyle="#d7feff",e.font="bold 61px Arial",e.fillText(i%2?"AFTER":"NEURAL",35,90),e.fillText(i%2?"HOURS":"FORM",35,151),e.font="18px monospace",e.fillText("THE FUTURE FITS YOU.",35,870),e.font="bold 52px Arial",e.fillText("N / 2089",35,946),e.fillStyle="#e8b585",e.fillRect(35,978,430,6)})}var Tn={minX:-51,maxX:243,minZ:-153,maxZ:135},td={left:0,right:192,top:-106,bottom:86,radius:14,width:22},Sn=164,Nn=Math.PI*td.radius/2,Ze=4*(Sn+Nn);function Ht(i,e=0){let t=(i%Ze+Ze)%Ze,n=[[Sn,s=>({x:0,z:72-s,tx:0,tz:-1})],[Nn,s=>fl(14,-92,Math.PI+s/14)],[Sn,s=>({x:14+s,z:-106,tx:1,tz:0})],[Nn,s=>fl(178,-92,1.5*Math.PI+s/14)],[Sn,s=>({x:192,z:-92+s,tx:0,tz:1})],[Nn,s=>fl(178,72,s/14)],[Sn,s=>({x:178-s,z:86,tx:-1,tz:0})],[Nn,s=>fl(14,72,.5*Math.PI+s/14)]];for(let[s,r]of n){if(t<=s){let o=r(t);return{...o,x:o.x-o.tz*e,z:o.z+o.tx*e}}t-=s}return Ht(0,e)}function fl(i,e,t){return{x:i+14*Math.cos(t),z:e+14*Math.sin(t),tx:-Math.sin(t),tz:Math.cos(t)}}function pl(i,e){let t=(r,o,a)=>Math.max(o,Math.min(a,r)),n=[];n.push(72-t(e,-92,72),Sn+Nn+t(i-14,0,164),2*(Sn+Nn)+t(e+92,0,164),3*(Sn+Nn)+t(178-i,0,164));for(let[r,o,a,l]of[[14,-92,Math.PI,Sn],[178,-92,1.5*Math.PI,2*Sn+Nn],[178,72,0,3*Sn+2*Nn],[14,72,.5*Math.PI,4*Sn+3*Nn]]){let c=Math.atan2(e-o,i-r),u=a,h=1/0;for(let d of[c,c+Math.PI*2,c-Math.PI*2]){let f=t(d,a,a+Math.PI/2),m=Math.hypot(r+14*Math.cos(f)-i,o+14*Math.sin(f)-e);m<h&&(u=f,h=m)}n.push(l+(u-a)*14)}let s={distance:1/0,s:0};for(let r of n){let o=Ht(r),a=Math.hypot(o.x-i,o.z-e);a<s.distance&&(s={...o,distance:a,s:r})}return s}function nd(i,e,t=0){return pl(i,e).distance<td.width/2+t}function id(i,e=0){let t=(i.size||22)/2+e;return{minX:i.x-t,maxX:i.x+t,minZ:i.z-t,maxZ:i.z+t}}var sd=[{id:"aegis",name:"Aegis",x:27,z:5,angle:-Math.PI/2,color:"#ffbf7a",size:24},{id:"sentinel",name:"Sentinel",x:-27,z:-8,angle:Math.PI/2,color:"#6de0d6",size:24},{id:"vector",name:"Vector",x:27,z:-33,angle:-Math.PI/2,color:"#c0a5ff",size:24},{id:"bank",name:"Central Bank",x:27,z:-72,angle:-Math.PI/2,color:"#e7c792",size:24}];var ot=new tn(1,1,1,14),yt=new nn(1,16,12),rd=new Ar([new be(.155,0),new be(.178,.04),new be(.181,.15),new be(.211,.32),new be(.22,.4),new be(.18,.46),new be(.115,.49)],20),xx=new Xs(1,1,1,3,.16),_x=new oi(1,.12,6,24);function De(i,e,t,n,s,r,o,a,l){let c=new ke(e,t);return c.position.set(n,s,r),c.scale.set(o,a,l),c.castShadow=!0,i.add(c),c}function Ae(i,e,t,n,s,r,o,a){return De(i,xx,e,t,n,s,r,o,a)}function at(i,e,t,n){let s=new Qe;return s.position.set(e,t,n),i.add(s),s}function Ri(i,e,t,n,s,r){return De(i,_x,e,t,n,s,r,r,r)}function Fn(i,e,t,n,s,r=.06){De(i,ot,e.black,t,n,s,r,.035,r).rotation.x=Math.PI/2,Ri(i,e.chrome,t,n,s-.025,r),De(i,yt,e.cyan,t,n,s-.038,r*.6,r*.6,.022)}function Ii(i,{robot:e=!1,jacket:t=null,skin:n=null,hair:s=null,trousers:r=null,style:o=0,scale:a=1,variant:l=0}={}){if(e)return $c(i,l);i={...i,skin:n||i.skin,black:s||i.black,pants:r||i.pants};let c=new Qe,u=at(c,0,0,0),h=t||i.jacket;De(u,rd,h,0,1.01,0,1,1,.68),De(u,yt,h,0,1.45,0,.235,.12,.145),De(u,yt,i.pants,0,1.01,0,.2,.12,.145),De(u,ot,i.skin,0,1.57,0,.06,.14,.06),Ae(u,i.black,0,1.5,.005,.22,.06,.19),Ae(u,i.brass,.12,1.39,-.145,.035,.02,.008);let d=at(u,0,1.73,0);De(d,yt,i.skin,0,0,0,.127,.177,.125),De(d,yt,i.black,0,.07,.025,.132,.125,.119),De(d,yt,i.skin,0,-.016,-.122,.027,.035,.028);for(let g of[-.05,.05])De(d,yt,i.black,g,.027,-.116,.016,.008,.009);for(let g of[-.126,.126])De(d,yt,i.skin,g,-.006,0,.022,.038,.024);o===1&&De(u,rd,h,0,.8,.01,1.06,.7,.75),o===2&&(Ae(u,i.brass,-.17,1.35,-.15,.025,.25,.02),Ae(u,i.brass,.17,1.35,-.15,.025,.25,.02));let f=[],m=[];for(let g of[-1,1]){let p=at(u,g*.255,1.43,0);De(p,yt,h,0,-.035,0,.09,.105,.09),De(p,ot,h,0,-.18,0,.073,.29,.073);let v=at(p,0,-.33,0);De(v,yt,h,0,0,0,.072,.072,.072),De(v,ot,h,0,-.13,0,.059,.25,.059),De(v,yt,i.skin,0,-.29,0,.052,.083,.045),f.push({pivot:p,elbow:v});let y=at(u,g*.108,.99,0);De(y,ot,i.pants,0,-.2,0,.089,.39,.09);let M=at(y,0,-.41,0);De(M,yt,i.pants,0,0,0,.085,.085,.085),De(M,ot,i.pants,0,-.2,0,.07,.39,.075),Ae(M,i.rubber,0,-.505,-.038,.16,.145,.27),m.push({pivot:y,knee:M})}c.scale.setScalar(a);function x(g,p=0,v=!1,y={}){let M=Math.min(1,p/3.6),b=g*(p>4?12:8),E=y.fall||0;u.position.y=E*.24+(v?-.2:Math.abs(Math.sin(b))*M*.025)*(1-E),u.rotation.x=-E*Math.PI/2,m.forEach((R,D)=>{R.pivot.rotation.x=v?1.4:y.airborne?.35+D*.24:Math.sin(b+D*Math.PI)*.55*M,R.knee.rotation.x=v?-1.4:y.airborne?-.65:-Math.max(0,Math.sin(b+D*Math.PI))*.7*M}),f.forEach((R,D)=>{R.pivot.rotation.x=v?1.12:-Math.sin(b+D*Math.PI)*.45*M,R.pivot.rotation.z=(D?-.08:.08)*(1+E*7+(y.airborne?3:0)),R.elbow.rotation.x=v?.43:.12+E*.5}),y.weapon&&y.weapon!==3&&f.forEach((R,D)=>{R.pivot.rotation.x=y.reload?.7:1.35,R.elbow.rotation.x=D?.3:.9,R.pivot.rotation.z=D?-.05:-.25}),y.bagging?(f.forEach((R,D)=>{R.pivot.rotation.x=.9+Math.sin(g*5+D*Math.PI)*.45,R.elbow.rotation.x=.6}),d.rotation.x=.2):d.rotation.x=0,y.wave&&(f[0].pivot.rotation.z=2,f[0].elbow.rotation.x=1+Math.sin(g*5)*.3),d.rotation.y=Math.sin(g*.6)*.025,y.dance?(u.rotation.z=Math.sin(g*4)*.13,u.position.y+=Math.abs(Math.sin(g*5))*.08,f.forEach((R,D)=>{R.pivot.rotation.x=.7+Math.sin(g*4+D)*.8,R.pivot.rotation.z=(D?-1:1)*(.6+Math.sin(g*3)*.35)}),m.forEach((R,D)=>R.pivot.rotation.x=Math.sin(g*4+D*Math.PI)*.3)):u.rotation.z=0,y.punch?(f[1].pivot.rotation.x=1.7*Math.sin(y.punch*Math.PI),f[1].elbow.rotation.x=.1,u.rotation.y=-Math.sin(y.punch*Math.PI)*.23):u.rotation.y=0}return{root:c,animate:x,head:d,body:u,arms:f,legs:m,model:"human"}}function $c(i,e=0){let t=new Qe,n=at(t,0,0,0),s=[i.cyan,i.amber,i.pink,i.blue][e%4],r=i.ceramic||i.chrome;De(n,ot,i.black,0,1.22,0,.13,.49,.1);for(let h of[-1,1]){Ae(n,r,h*.12,1.31,0,.2,.39,.23).rotation.z=-h*.12;for(let d=0;d<4;d++)Ae(n,i.brass,h*.12,1.08+d*.07,.135,.16,.022,.035);Ae(n,s,h*.12,1.38,-.125,.08,.02,.015)}Ri(n,s,0,1.23,-.14,.073),Ae(n,i.steel,0,1,0,.32,.12,.25),De(n,ot,i.chrome,0,1.57,0,.048,.2,.048);let o=at(n,0,1.77,-.015);e%2===0?(Ae(o,r,0,0,0,.34,.26,.25),Ae(o,i.black,0,-.01,-.136,.29,.16,.035)):(De(o,yt,i.steel,0,0,0,.18,.17,.14),Ae(o,i.black,0,-.015,-.13,.29,.12,.06)),Fn(o,{...i,cyan:s},-.085,.015,-.16,.045),Fn(o,i,.07,.015,-.16,.061);for(let h=0;h<4;h++)Ae(o,i.brass,0,-.09+h*.055,.14,.22,.016,.045);De(o,ot,i.chrome,.19,.14,.045,.014,.24,.014),De(o,yt,s,.19,.27,.045,.025,.025,.025),Ae(o,i.chrome,0,-.14,-.055,.16,.045,.16);let a=[],l=[],c=[];for(let h of[-1,1]){let d=at(n,h*.27,1.43,0);De(d,yt,i.black,0,0,0,.095,.095,.095),Ae(d,i.steel,h*.022,-.055,0,.16,.14,.19);for(let p of[-.04,.04])De(d,ot,i.chrome,p,-.19,0,.026,.28,.026);let f=at(d,0,-.34,0);De(f,ot,i.brass,0,0,0,.071,.14,.071).rotation.z=Math.PI/2,Ae(f,r,0,-.16,0,.12,.27,.105),Ae(f,s,0,-.15,-.057,.036,.13,.012);let m=at(f,0,-.32,0);Ae(m,i.dark,0,-.025,-.015,.125,.09,.085);for(let p=0;p<4;p++){let v=at(m,-.046+p*.03,-.06,-.014);Ae(v,i.chrome,0,-.032,0,.021,.065,.024),Ae(v,i.brass,0,-.071,-.009,.019,.03,.021),c.push(v)}a.push({pivot:d,elbow:f,hand:m});let x=at(n,h*.11,.99,0);De(x,yt,i.black,0,0,0,.08,.08,.08),Ae(x,i.steel,0,-.21,0,.15,.34,.16);let g=at(x,0,-.43,0);De(g,yt,i.brass,0,0,0,.085,.085,.085);for(let p of[-.04,.04])De(g,ot,i.chrome,p,-.29,0,.026,.51,.026);Ae(g,i.dark,0,-.64,-.055,.18,.13,.3),l.push({pivot:x,knee:g})}function u(h,d=0,f=!0){n.position.y=f?-.2:.15,l.forEach((m,x)=>{m.pivot.rotation.x=f?1.4:Math.sin(h*5+x*Math.PI)*.35,m.knee.rotation.x=f?-1.4:-.1}),a.forEach((m,x)=>{m.pivot.rotation.x=f?1.25+Math.sin(h*5+x)*.018:0,m.pivot.rotation.z=x?-.05:.05,m.elbow.rotation.x=f?.3+Math.sin(h*7+x)*.025:0}),c.forEach((m,x)=>m.rotation.x=Math.sin(h*12+x*1.7)*.22),o.rotation.y=Math.sin(h*.4+e)*.16,o.rotation.x=f?.1:0}return u(0),{root:t,animate:u,head:o,body:n,arms:a,legs:l,fingers:c,model:"analyst-"+e}}function qn(i,e="hover"){let t=new Qe,n=at(t,0,0,0),s=[],r=[],o;if(e==="hover"){Ae(n,i.tan,0,1.05,0,.95,.56,.72),Ae(n,i.black,0,1.1,-.37,.75,.27,.04),Fn(n,i,-.24,1.12,-.4,.08),Ae(n,i.amber,.16,1.1,-.4,.29,.08,.025);for(let l of[-.59,.59])for(let c of[-.29,.29]){let u=at(n,l,.95,c),h=Ri(u,i.steel,0,0,0,.17);h.rotation.x=Math.PI/2,De(u,ot,i.cyan,0,-.025,0,.115,.045,.115);let d=Ae(u,i.black,0,.035,0,.29,.025,.045);r.push(d)}for(let l of[-.22,.22])De(n,ot,i.chrome,l,.62,0,.035,.28,.035),Ae(n,i.steel,l,.47,-.08,.1,.1,.25);for(let l=0;l<3;l++)Ae(n,i.dark,0,1.35,-.2+l*.2,.7,.025,.08);o=l=>{n.position.y=Math.sin(l*2.4)*.09,n.rotation.z=Math.sin(l*1.6)*.045,r.forEach(c=>c.rotation.y=l*18)}}else if(e==="heavy"){Ae(n,i.dark,0,1.97,0,1.12,.84,.6),Ae(n,i.tan,-.3,2.05,-.27,.42,.6,.18),Ri(n,i.amber,.22,2.02,-.34,.19),De(n,ot,i.black,.22,2.02,-.32,.14,.08,.14).rotation.x=Math.PI/2,Ae(n,i.steel,0,2.61,0,.48,.35,.42),Ae(n,i.black,0,2.61,-.23,.4,.18,.04);for(let l of[-.1,0,.1])Fn(n,{...i,cyan:i.amber},l,2.62,-.25,.032);for(let l of[-1,1]){Ae(n,i.brass,l*.71,2.18,0,.38,.4,.6);let c=at(n,l*.74,2.05,0);De(c,ot,i.chrome,0,-.24,0,.09,.45,.09),Ae(c,i.steel,0,-.61,0,.3,.4,.35),Ae(c,i.dark,0,-.89,-.035,.35,.22,.39),s.push(c);let u=at(n,l*.33,1.58,0);Ae(u,i.steel,0,-.34,0,.37,.58,.4),De(u,ot,i.brass,0,-.65,0,.19,.39,.19).rotation.z=Math.PI/2;let h=at(u,0,-.69,0);Ae(h,i.tan,0,-.32,0,.32,.55,.34),Ae(h,i.dark,0,-.76,-.12,.47,.23,.65),s.push(u);for(let d of[-.13,.13])De(h,ot,i.chrome,l*.18,-.28,d,.025,.5,.025)}for(let l=0;l<4;l++)Ae(n,i.brass,-.32+l*.21,2,.37,.055,.7,.12);for(let l of[-1,1])for(let c=0;c<3;c++)Ae(n,i.amber,l*.72,2.2+c*.045,-.31,.23,.018,.015);for(let l=0;l<5;l++)Ae(n,i.chrome,-.3,1.91+l*.07,-.37,.25,.021,.018);o=(l,c)=>{n.position.y=Math.abs(Math.sin(l*2.4))*.025,s.forEach((u,h)=>u.rotation.x=Math.sin(l*2.4+(h<2?0:Math.PI))*(h%2?.19:.12)*Math.min(1,c))}}else if(e==="surveyor"){De(n,ot,i.brass,0,1.95,0,.075,.85,.075),Ae(n,i.steel,0,2.18,0,.3,.38,.24);let l=at(n,0,2.75,0);Ae(l,i.dark,0,0,0,.53,.18,.25),Fn(l,i,-.19,0,-.14,.078),Fn(l,{...i,cyan:i.pink},.19,0,-.14,.078);for(let c of[-.25,.25])De(l,ot,i.chrome,c,.27,.02,.011,.46,.011),De(l,yt,i.pink,c,.52,.02,.023,.023,.023);for(let c of[-1,1]){let u=at(n,c*.12,1.68,0);De(u,ot,i.chrome,0,-.37,0,.038,.72,.038),De(u,yt,i.brass,0,-.76,0,.07,.07,.07),De(u,ot,i.steel,0,-1.14,.04,.046,.72,.046),Ae(u,i.dark,0,-1.61,-.07,.2,.12,.36),s.push(u);let h=at(n,c*.22,2.27,0);De(h,ot,i.chrome,0,-.44,0,.024,.83,.024),De(h,yt,i.brass,0,-.88,0,.05,.05,.05),De(h,ot,i.steel,0,-1.1,-.04,.025,.42,.025),s.push(h)}Ri(n,i.cyan,0,2.18,-.14,.07),o=(c,u)=>{s.forEach((h,d)=>h.rotation.x=Math.sin(c*3.2+(d<2?0:Math.PI))*(d%2?.1:.19)*Math.min(1,u)),l.rotation.y=Math.sin(c*.8)*.6}}else if(e==="disc"){let l=at(n,0,.47,0);De(l,ot,i.rubber,0,0,0,.46,.24,.46).rotation.z=Math.PI/2;for(let c of[-1,1]){let u=Ri(l,i.blue,c*.135,0,0,.36);u.rotation.y=Math.PI/2;for(let h=0;h<8;h++){let d=h*Math.PI/4;Ae(l,i.chrome,c*.15,Math.cos(d)*.27,Math.sin(d)*.27,.035,.06,.09).rotation.x=-d}}Ae(n,i.steel,0,.54,-.34,.25,.29,.2),Fn(n,i,0,.58,-.46,.075),De(n,ot,i.chrome,0,.92,.03,.016,.32,.016),De(n,yt,i.amber,0,1.1,.03,.045,.045,.045),o=(c,u)=>{l.rotation.x=-c*u/.46,n.rotation.z=Math.sin(c*2)*.035}}else if(e==="petal"){let l=i.pinkPaint||i.tan;De(n,yt,l,0,.84,0,.25,.28,.18),Ae(n,i.ceramic||i.chrome,0,.68,-.025,.32,.13,.25);let c=at(n,0,1.23,0);De(c,yt,l,0,0,0,.25,.22,.21),Ae(c,i.black,0,-.01,-.19,.34,.19,.045);for(let u of[-1,1]){Fn(c,i,u*.085,.025,-.225,.042),De(c,yt,i.pink,u*.145,-.06,-.23,.035,.018,.01),De(c,yt,l,u*.25,.12,.01,.1,.13,.08);let h=at(n,u*.28,.95,0);De(h,ot,i.ceramic||i.chrome,0,-.14,0,.045,.27,.045),De(h,yt,l,0,-.3,0,.07,.07,.065),s.push(h);let d=at(n,u*.11,.65,0);De(d,ot,i.chrome,0,-.24,0,.045,.45,.045),Ae(d,l,0,-.55,-.055,.15,.15,.25),s.push(d)}Ae(n,i.pink,0,.88,-.18,.07,.07,.018).rotation.z=Math.PI/4,o=(u,h)=>{s.forEach((d,f)=>d.rotation.x=Math.sin(u*5+(f<2?0:Math.PI))*.23*Math.min(1,h)),c.rotation.z=Math.sin(u*.8)*.06}}else if(e==="orb"){De(n,yt,i.ceramic||i.chrome,0,1.35,0,.4,.4,.4),Fn(n,i,0,1.35,-.39,.12);let l=Ri(n,i.amber,0,1.35,0,.65);l.rotation.x=Math.PI/2,r.push(l);for(let c of[-.35,.35])De(n,ot,i.chrome,c,.9,0,.025,.5,.025);o=c=>{n.position.y=Math.sin(c*2)*.13,r[0].rotation.z=c*.5}}else if(e==="crab"){Ae(n,i.steel,0,.54,0,.68,.3,.85),Ae(n,i.amber,0,.56,-.45,.35,.08,.03);for(let l of[-1,1])for(let c=0;c<3;c++){let u=at(n,l*.31,.5,-.3+c*.3);De(u,ot,i.brass,l*.15,-.11,0,.025,.39,.025).rotation.z=-l*.8,De(u,ot,i.chrome,l*.29,-.32,0,.025,.3,.025),s.push(u)}o=l=>s.forEach((c,u)=>c.rotation.y=Math.sin(l*7+u)*.25)}else if(e==="hound"){Ae(n,i.tan,0,.85,0,.5,.4,.9);let l=at(n,0,1.05,-.52);Ae(l,i.dark,0,0,0,.36,.27,.35),Fn(l,i,-.09,.03,-.19,.04),Fn(l,i,.09,.03,-.19,.04);for(let c of[-.24,.24])for(let u of[-.33,.33]){let h=at(n,c,.75,u);De(h,ot,i.chrome,0,-.28,0,.035,.52,.035),Ae(h,i.dark,0,-.67,-.04,.13,.13,.21),s.push(h)}De(n,ot,i.amber,0,1.02,.57,.025,.4,.025).rotation.x=.7,o=c=>{s.forEach((u,h)=>u.rotation.x=Math.sin(c*5+h*Math.PI*.7)*.3),l.rotation.y=Math.sin(c)*.25}}else throw new Error("Unknown street robot: "+e);let a=o;return o=(l,c,u=!1,h={})=>{n.position.y=0,a(l,c),h.dance?(n.rotation.y=Math.sin(l*2)*.2,n.position.y+=Math.abs(Math.sin(l*4))*.05,s.forEach((d,f)=>d.rotation.z=Math.sin(l*3+f)*.25)):n.rotation.y=0,h.bagging&&s.forEach((d,f)=>d.rotation.x=.6+Math.sin(l*5+f)*.4)},o(0,0),{root:t,body:n,animate:o,model:e}}function Pi(i,e){let t=new Map;for(let s of e)s.root.traverse(r=>{if(!r.isMesh)return;let o=r.material,a=[r.geometry.uuid,o.map?.uuid,o.metalness,o.roughness,o.emissive?.getHex(),o.emissiveIntensity,o.transparent,o.opacity,o.toneMapped].join("/");t.has(a)||t.set(a,{source:r,objects:[]}),t.get(a).objects.push({mesh:r,actor:s}),r.visible=!1});let n=new ht().makeScale(0,0,0);for(let s of t.values()){let r=s.source.material.clone();r.color.set("#ffffff"),s.mesh=new si(s.source.geometry,r,s.objects.length),s.mesh.instanceMatrix.setUsage(Tc),s.mesh.frustumCulled=!1,s.mesh.castShadow=!r.emissive?.getHex(),s.mesh.receiveShadow=!0,s.objects.forEach(({mesh:o},a)=>s.mesh.setColorAt(a,o.material.color)),i.add(s.mesh)}return{refreshColors(){for(let s of t.values())s.objects.forEach(({mesh:r},o)=>s.mesh.setColorAt(o,r.material.color)),s.mesh.instanceColor.needsUpdate=!0},sync(){e.forEach(s=>s.root.updateWorldMatrix(!0,!0));for(let s of t.values())s.objects.forEach(({mesh:r,actor:o},a)=>s.mesh.setMatrixAt(a,o.root.visible?r.matrixWorld:n)),s.mesh.instanceMatrix.needsUpdate=!0}}}function Jc(i,e="#477d91",t="sedan"){i={...i,glass:i.glass.clone()},i.glass.transparent=!0,i.glass.opacity=.22,i.glass.depthWrite=!1;let n=new Qe,s=i.steel.clone();s.color.set(e);let r=[],o=[],a=[],l=t==="hyper",c=l||t==="sports",u=t==="bus",h=t==="truck",d=u?8.8:h?5.5:c?4.8:4.25,f=u?2.5:2,m=u?3:h?2:c?1.2:1.51;if(Ae(n,i.black,0,.34,0,f,.2,d-.15),Ae(n,s,0,c?.5:.65,0,f,c?.4:.65,d),u){Ae(n,s,0,2.95,0,2.5,.16,8.6);for(let g of[-1,1])for(let p=-3.5;p<=3.5;p+=1.4)Ae(n,s,g*1.2,1.9,p,.1,2,.1),Be(n,i.glass,g*1.22,2,p+.6,.025,1.4,1.1);Be(n,i.glass,0,2,-4.3,2.3,1.6,.05);for(let g=0;g<6;g++){let p=qn(i,["petal","surveyor","hover"][g%3]);p.root.position.set(g%2?.65:-.65,.8,-1.8+Math.floor(g/2)*1.7),p.root.scale.setScalar(.6),n.add(p.root),a.push(p),Ae(n,i.rubber,p.root.position.x,.85,p.root.position.z,.65,.2,.8)}for(let g of[-3.1,2.4]){let p=at(n,1.27,1.7,g);Be(p,s,0,0,0,.08,2.3,1.15),Be(p,i.glass,.05,.35,0,.025,1.1,1),r.push(p)}}else if(h){Ae(n,s,0,1.9,-1.2,1.9,.15,2),Be(n,i.glass,0,1.5,-2.16,1.7,.6,.06),Ae(n,i.black,0,.95,1.4,1.75,.08,2.3);for(let g of[-.94,.94])Ae(n,s,g,1.15,1.4,.13,.7,2.4);Ae(n,s,0,1.15,2.6,1.9,.7,.12);for(let g of[-1,1]){let p=at(n,g*.94,1,-2.1);Ae(p,s,0,0,.8,.09,.7,1.6),Be(p,i.glass,0,.55,.8,.04,.5,1.5),r.push(p)}}else{Ae(n,s,0,m-.06,.15,1.68,.12,c?1.65:2.5);let g=Be(n,i.glass,0,m-.28,-.85,1.52,.55,.055);g.rotation.x=c?-.72:0,Be(n,i.glass,0,m-.26,1,1.5,.4,.05);for(let p of[-1,1]){let v=at(n,p*.93,.7,-.85);Ae(v,s,0,0,.78,.09,.4,1.6),Be(v,i.glass,0,.28,.75,.04,.32,1.5),r.push(v),Ae(n,i.black,p*.94,.65,1.2,.08,.25,.65)}if(c){for(let p of[-.7,.7]){Ae(n,i.black,p,.98,1.85,.1,.4,.14);for(let v of[-.6,.6]){let y=Be(n,i.white,p,.57,-2.42,.33,.035,.045);y.rotation.z=v}}Ae(n,l?i.black:s,0,1.16,1.95,2.15,.1,.5);for(let p=-.8;p<=.8;p+=.4)Ae(n,i.black,p,.35,2.35,.055,.24,.45)}}for(let g of[-f*.35,f*.35])Be(n,i.white,g,c?.57:.8,-d/2-.025,.38,.07,.04),Be(n,i.redLight,g,.7,d/2+.025,.4,.08,.04);let x=u?3.1:h?1.8:1.5;for(let g of[-f/2,f/2])for(let p of[-x,x]){let v=at(n,g,u?.5:.36,p),y=u?.5:.36;De(v,ot,i.rubber,0,0,0,y,.22,y).rotation.z=Math.PI/2;let M=Ri(v,i.chrome,Math.sign(g)*.12,0,0,y*.65);M.rotation.y=Math.PI/2;for(let b=0;b<5;b++){let E=Be(v,i.chrome,Math.sign(g)*.13,0,0,.02,y*1.2,.035);E.rotation.x=b*Math.PI/5}o.push(v)}if(!u){let g=qn(i,"petal");g.root.position.set(.4,c?.4:.57,.2),g.root.scale.setScalar(c?.38:.5),n.add(g.root),a.push(g)}return Be(n,i.cyan,0,.27,0,f*.7,.035,d*.75),{root:n,doors:r,wheels:o,paint:s,passengers:a,kind:t,passengerScale:u?.6:c?.38:.5,halfWidth:f/2+.08,halfLength:d/2+.05,roof:m,animate(g=0,p=0){r.forEach((v,y)=>{l?(v.rotation.z=(y?-1:1)*g*1.3,v.rotation.x=-g*.4):u?(v.position.x=1.27+g*.1,v.position.z=(y?2.4:-3.1)+g*1.25):v.rotation.y=(y?1:-1)*g*1.1}),o.forEach(v=>v.rotation.x=p)}}}function od(i,e){let t=[],n=["bus","sedan","truck","sports","hyper","sedan","sports","truck"];for(let l=0;l<16;l++){let c=n[l%8],u=Jc(e,["#467f95","#d8c59e","#764b70","#58a48d","#d29448","#8491ca"][l%6],c),h=l%2?1:-1,d=l*Ze/16,f=c==="hyper"||c==="sports"?3.3:7.3,m=Ht(d,h*f);t.push({...u,id:"car-"+l,direction:h,s:d,lane:f,x:m.x,z:m.z,previousX:m.x,previousZ:m.z,angle:Math.atan2(-m.tx*h,-m.tz*h),speed:c==="bus"?6:c==="truck"?7:c==="hyper"?19:c==="sports"?14:9+l%3,velocity:0,cabinHalfLength:c==="bus"?4:1.2,hoodHeight:c==="bus"?3:.85,vx:0,vz:0,flying:!1,stopTimer:0,door:0,stopS:c==="bus"?(Math.floor(d/(Ze/4))*Ze/4+70)%Ze:(d+h*40+Ze)%Ze,nextStop:c!=="hyper",wheel:0,passengerVisible:!0})}let s=Pi(i,t),r=()=>null;function o(l,c=!0,u=[]){for(let h of t){h.previousX=h.x,h.previousZ=h.z;let d=c?h.speed:0,f=((h.stopS-h.s)*h.direction%Ze+Ze)%Ze,m=h.kind==="hyper"||h.kind==="sports"?3.3:7.3,x=t.find(v=>v!==h&&v.direction===h.direction&&Math.abs(v.lane-h.lane)<1.8&&((v.s-h.s)*h.direction+Ze)%Ze<22),g=!t.some(v=>v!==h&&v.direction===h.direction&&v.lane<5&&Math.min((v.s-h.s+Ze)%Ze,(h.s-v.s+Ze)%Ze)<18);if(x&&x.speed<h.speed&&g&&!h.passTarget&&(h.passTarget=x.id),h.passTarget){let v=t.find(E=>E.id===h.passTarget),y=v?((v.s-h.s)*h.direction+Ze)%Ze:Ze/2,M=y>Ze/2&&Ze-y>12,b=!t.some(E=>E!==h&&E.direction===h.direction&&E.lane>5&&Math.min((E.s-h.s+Ze)%Ze,(h.s-E.s+Ze)%Ze)<14);M&&b?h.passTarget=null:m=3.3}if(h.nextStop&&f<25&&(d*=Math.max(.12,f/25),m=9.4),h.nextStop&&f<.65&&(h.stopTimer=1,h.nextStop=!1,h.transfer=null,h.transferred=!1),h.stopTimer>0&&c){if(d=0,m=9.4,h.door=Math.min(1,h.door+l*2),h.door>.95&&!h.transfer){let v=h.kind==="bus"?-3.1:0,y=Ht(h.s-h.direction*v,h.direction*13.4),M={x:h.x+Math.sin(h.angle)*v,z:h.z+Math.cos(h.angle)*v};h.transfer=r({...y,spawn:M,start:{x:M.x+Math.cos(h.angle)*(h.halfWidth+.2),z:M.z-Math.sin(h.angle)*(h.halfWidth+.2)}},h)}h.transfer?.done&&(h.stopTimer-=l,h.stopTimer<.65&&(h.door=Math.max(0,h.door-l*3)),h.stopTimer<=0&&(h.door=0,h.stopS=(h.stopS+h.direction*Ze/4+Ze)%Ze,h.nextStop=!0,h.transfer=null))}if(h.stopTimer<=0)for(let v of[...t,...u]){if(v===h||v.flying||v.active===!1)continue;let y=v.x-h.x,M=v.z-h.z,b=-Math.sin(h.angle)*y-Math.cos(h.angle)*M,E=Math.abs(Math.cos(h.angle)*y-Math.sin(h.angle)*M),R=h.halfLength+v.halfLength+2;b>0&&b<R+8&&E<h.halfWidth+v.halfWidth+.4&&(d=Math.min(d,Math.max(0,(b-R)*1.2)))}h.velocity+=Math.max(-l*12,Math.min(l*4,d-h.velocity)),(h.stopTimer>0||!c)&&(h.velocity=0),h.s=(h.s+h.direction*h.velocity*l+Ze)%Ze,h.lane+=(m-h.lane)*Math.min(1,l*2);let p=Ht(h.s,h.direction*h.lane);h.x=p.x,h.z=p.z,h.angle=Math.atan2(-p.tx*h.direction,-p.tz*h.direction),h.vx=l>0?(h.x-h.previousX)/l:0,h.vz=l>0?(h.z-h.previousZ)/l:0,h.wheel+=h.velocity*l/.36}}function a(){t.forEach(l=>{l.root.position.set(l.x,0,l.z),l.root.rotation.y=l.angle,l.animate(l.door,l.wheel),l.passengers[0]?.root.scale.setScalar(l.passengerVisible?l.passengerScale:0)}),s.sync()}return{cars:t,advance:o,sync:a,setDropOff(l){r=l},update(l,c){o(c),a()}}}var Dt=(i,e,t,n)=>({id:i,name:e,price:t,color:n,type:"food"}),On=(i,e,t,n="item",s)=>({id:i,name:e,price:t,type:n,color:s}),Yn=[{id:"food",name:"Noodle / 88",kind:"food",x:-27,z:30,angle:Math.PI/2,color:"#ffbd76",menu:[Dt("ramen","Midnight ramen",24,"#efbd72"),Dt("gyoza","Crispy gyoza",12,"#c6df9c")]},{id:"repair",name:"Patch Bay",kind:"repair",x:-27,z:-48,angle:Math.PI/2,color:"#7bf6cf"},{id:"arcade",name:"Pixel District",kind:"arcade",x:-27,z:-86,angle:Math.PI/2,color:"#b39cff"},{id:"icecream",name:"Zero Kelvin",kind:"food",x:98,z:-132,angle:0,color:"#9fe5ff",menu:[Dt("gelato","Aurora gelato",10,"#b7d4ff"),Dt("sundae","Pink comet sundae",14,"#ffa9d7")]},{id:"dessert",name:"Sugar Circuit",kind:"food",x:98,z:-80,angle:Math.PI,color:"#ff9bd0",menu:[Dt("mochi","Citrus mochi",9,"#f1c5df"),Dt("cake","Starlight cake",16,"#ffe5b6")]},{id:"books",name:"Orbital Books",kind:"shop",x:140,z:-80,angle:Math.PI,color:"#c9e3ad",menu:[On("book","Stories from Meridian",18),On("atlas","Orbital atlas",32)]},{id:"clothing",name:"Thread / Future",kind:"clothing",x:165,z:-62,angle:Math.PI/2,color:"#ff86c7",menu:[On("coat-cyan","Ion blue jacket",85,"jacket","#329caf"),On("coat-pink","Fuchsia street coat",85,"jacket","#c95791"),On("coat-gold","Amber flight jacket",95,"jacket","#ba894b"),On("coat-black","Obsidian jacket",70,"jacket","#26303c")]},{id:"sushi",name:"Koi / Station",kind:"food",x:165,z:-24,angle:Math.PI/2,color:"#ff927e",menu:[Dt("sushi","Neon maki set",28,"#ef907a"),Dt("miso","Miso and rice",14,"#dfc990")]},{id:"club",name:"Pulse / 2089",kind:"club",x:165,z:16,angle:Math.PI/2,color:"#d17aff"},{id:"casino",name:"Probability Club",kind:"casino",x:165,z:56,angle:Math.PI/2,color:"#f7d481"},{id:"restaurant",name:"Solar Kitchen",kind:"food",x:219,z:-70,angle:-Math.PI/2,color:"#f5b975",menu:[Dt("curry","Solar vegetable curry",26,"#e9b75a"),Dt("rice","Garden rice bowl",20,"#a9d78a")]},{id:"bar",name:"Low Orbit",kind:"bar",x:219,z:-32,angle:-Math.PI/2,color:"#76c8ff",menu:[Dt("tonic","Electric citrus tonic",12,"#a4eafd"),Dt("fizz","Violet nebula fizz",15,"#b8a7ee")]},{id:"apartments",name:"Skyline Residences",kind:"home",x:219,z:8,angle:-Math.PI/2,color:"#92ead8"},{id:"shop",name:"Night Market",kind:"shop",x:219,z:48,angle:-Math.PI/2,color:"#f4c96e",menu:[On("companion","Pocket robot figurine",45),On("camera","Instant city camera",65),On("plant","Bioluminescent plant",35)]},{id:"diner",name:"Chrome Diner",kind:"food",x:27,z:59,angle:0,color:"#fcaa80",menu:[Dt("burger","Meridian veggie burger",22,"#dca769"),Dt("fries","Comet fries",8,"#f0c574")]},{id:"garden",name:"Battery Bloom",kind:"shop",x:98,z:59,angle:0,color:"#a4e7a5",menu:[On("bonsai","Circuit bonsai",55),On("fern","Luminous fern",25)]},{id:"tea",name:"Boba Transit",kind:"food",x:27,z:112,angle:Math.PI,color:"#eda8dc",menu:[Dt("boba","Moon milk tea",10,"#deb394"),Dt("matcha","Iced matcha",11,"#aad3a2")]},{id:"homes",name:"Arc Light Homes",kind:"home",x:98,z:112,angle:Math.PI,color:"#a5ccff"},{id:"loft",name:"Meridian Skyhome",kind:"home",x:98,z:-5,angle:0,color:"#c0e5e8",size:26}],yx=[["wire-mart","Wire Mart",-27,11.5,10,Math.PI/2],["volt-mart","Volt Stop",-27,-28.5,12,Math.PI/2],["tiny-mart","Tiny Market",-27,-67,10,Math.PI/2],["west-home","Westward Apartments",-27,68,24,Math.PI/2,"home"],["west-charge","West Charge & Go",-27,109,22,Math.PI/2,"convenience",!0],["east-charge","Ion Fuel & Market",219,-100,22,-Math.PI/2,"convenience",!0],["mint-mart","Mint Market",219,-51,10,-Math.PI/2],["byte-mart","Byte Bites",219,-12,10,-Math.PI/2],["orbit-mart","Orbit Express",219,28,10,-Math.PI/2],["east-home","Eastbank Living",219,83,22,-Math.PI/2,"home"],["north-home","Northlight Homes",219,-130,22,-Math.PI/2,"home"],["north-mart","Northstar Market",27,-132,22,0],["canal-mart","Canal Pantry",51,-132,14,0],["north-charge","Neon Fuel & Go",134,-132,22,0,"convenience",!0],["north-rise","Rainhouse Apartments",170,-132,22,0,"home"],["inner-mart","Signal Supply",51,-80,18,Math.PI],["south-mart","Afterhours Market",51,112,14,Math.PI],["south-rise","Sunset Apartments",134,112,22,Math.PI,"home"],["south-charge","South Grid Charging",170,112,22,Math.PI,"convenience",!0],["south-shop","Lantern Market",134,59,22,0],["canal-home-a","Canal House One",51,-55,18,-Math.PI/2,"home"],["canal-shop-a","Canal Corner",51,-27,18,-Math.PI/2],["canal-home-b","Canal House Two",51,1,18,-Math.PI/2,"home"],["canal-shop-b","Copper Pantry",51,29,18,-Math.PI/2],["canal-home-c","Canal House Three",51,57,18,-Math.PI/2,"home"],["inner-home-a","Atlas Apartments",133,-50,22,-Math.PI/2,"home"],["inner-shop-a","Jade Market",133,-18,22,-Math.PI/2],["inner-home-b","Kinetic Apartments",133,14,22,-Math.PI/2,"home"],["central-home","Prism Residences",98,-48,22,0,"home"],["central-shop","Midnight Convenience",98,28,20,0]];for(let[i,e,t,n,s,r,o="convenience",a=!1]of yx)Yn.push({id:i,name:e,x:t,z:n,size:s,angle:r,kind:o,station:a,color:o==="home"?"#9dc8ff":"#8cf2c1",menu:o==="convenience"?[Dt(i+"-chips","Crispy seaweed chips",6,"#cfb77a"),Dt(i+"-beans","Warm can of beans",8,"#bd704c"),Dt(i+"-soda","Citrus soda",5,"#8ddbd3")]:void 0});var ml=Object.fromEntries(Yn.map(i=>[i.id,i])),gl=i=>["food","bar"].includes(i.kind);function ad(i,e,t,n,s,r,o){let a=[];for(let u of n.filter(h=>h.kind==="convenience")){let h=new Qe;h.position.copy(rt(u.root,0,1.3,-u.size/2+2.8)),h.rotation.y=u.angle,i.add(h);let d=new ke(new nn(.3,12,8),t.wood);d.scale.set(1,1.4,.65),h.add(d),Be(h,t.brass,0,.35,0,.16,.05,.14),h.visible=!1;let f={room:u,bag:h,phase:"idle",elapsed:0,cooldown:0,rewards:0};a.push(f);let m=u.register;if(r.push({type:"moneybag",id:u.id,name:"Collect fictional play credits",x:m.x,y:.23,z:m.z,radius:2.4,store:f,disabled:!0}),f.interaction=r.at(-1),u.station){let x=u.size/2;for(let g of[-x+3,x-3]){e.softBox(t.steel,g,1.1,x+2,1,2.1,1,u.root),e.box(t.cyan,g,1.4,x+2.54,.7,.6,.04,u.root),e.box(t.amber,g,2.3,x+2,1.1,.12,1.1,u.root),s.push(pt(u.root,g,x+2,1,1,{maxY:2.4}));let p=rt(u.root,g,.23,x+3);r.push({type:"charge",id:u.id,name:"Refuel / charge car \xB7 20 PC",x:p.x,y:.23,z:p.z,radius:2.5})}o(u.root,"ENERGY / CHARGE + FUEL",0,8,x+1,15,1.2,{color:"#b2ffbe"})}}let l=null,c=null;return{stores:a,bind(u,h){l=u,c=h},collect(u){return u.phase!=="ready"?!1:(l.credits=Math.min(1e6,l.credits+180),l.record("Fictional store scene: collected 180 play credits"),u.rewards++,u.phase="cooldown",u.cooldown=90,u.bag.visible=!1,u.interaction.disabled=!0,!0)},update(u,h,d,f){for(let m of a){m.cooldown=Math.max(0,m.cooldown-u);let x=c?.walkers.find(g=>g.venue===m.room.id&&g.role==="worker");if(m.phase==="cooldown"&&m.cooldown===0&&(m.phase="idle"),m.phase==="idle"&&d!==3&&f?.id===m.room.id&&Math.hypot(h.x-m.room.register.x,h.z-m.room.register.z)<5&&(m.phase="bagging",m.elapsed=0),m.phase==="bagging"){if(x?.knock>0){x.bagging=!1;continue}m.elapsed+=u,x&&(x.bagging=!0),m.bag.visible=!0,m.bag.scale.setScalar(Math.min(1,.3+m.elapsed*.12)),m.elapsed>=6&&(m.phase="ready",m.interaction.disabled=!1,x&&(x.bagging=!1))}}},snapshot:()=>a.filter(u=>u.phase!=="idle").map(u=>({id:u.room.id,phase:u.phase,rewards:u.rewards}))}}function ld(i,e,t,n,s){let r=new Qe;i.add(r);let o=[],a=[];e.box(t.concrete,72,-3.35,-5,16,.5,310),e.box(t.steel,62,-2.85,-5,4,.3,310),e.box(t.steel,82,-2.85,-5,4,.3,310);let l=new ke(new ln(15.7,310,12,80),new kt({color:"#14576a",metalness:.65,roughness:.24,transparent:!0,opacity:.88}));l.rotation.x=-Math.PI/2,l.position.set(72,-2.9,-5),i.add(l);let c=l.geometry.attributes.position,u=Float32Array.from(c.array);for(let h of[62,82]){let d=new ke(new Jt(3.8,.2,24),t.sidewalk);d.position.set(h,-1.23,-132),d.rotation.x=-Math.atan(2.93/24),i.add(d);for(let f of[-1,1])e.box(t.chrome,h+f*1.9,-1.2,-5,.08,3,310)}for(let h of[60.05,83.95])for(let[d,f]of[[-160,-145],[-119,-118],[-94,74],[98,142]])n.push({minX:h-.06,maxX:h+.06,minZ:d,maxZ:f,minY:-3,maxY:1.2,camera:!1});for(let[h,d]of[[-144,40],[-10,168],[119,44]])n.push({minX:64,maxX:80,minZ:h-d/2,maxZ:h+d/2,camera:!1,maxY:30});for(let h of[-106,86]){e.box(t.concrete,72,-.35,h,20,.7,23),n.push({minX:62,maxX:82,minZ:h-11.5,maxZ:h+11.5,minY:-.7,maxY:0,movement:!1});let d=new ai("#ffbc7b",18,14,2);d.position.set(62,-.8,h),i.add(d);for(let f of[h-11.7,h+11.7])e.box(t.steel,72,.7,f,20,1.4,.35),e.box(t.cyan,72,1.44,f,20,.06,.08),n.push({minX:62,maxX:82,minZ:f-.18,maxZ:f+.18,minY:0,maxY:1.45});for(let f of[60.4,83.6]){e.box(t.dark,f,-1.6,h,1,2.7,18),n.push({minX:f-.5,maxX:f+.5,minZ:h-9,maxZ:h+9,minY:-2.95,maxY:-.25});for(let m=h-7;m<=h+7;m+=7)e.box(t.amber,f+.55,-1.6,m,.08,.3,1)}s(r,"UNDERCURRENT / ROBOT CO-OP",62,-.5,h+5,5,1,{color:"#ecb77e"});for(let f=0;f<3;f++){let m=qn(t,["hover","petal","crab"][f]);m.root.position.set(61.8,-2.7,h-5+f*4),m.root.scale.multiplyScalar(.65),i.add(m.root),a.push(m),e.softBox(t.steel,60.8,-2.1,h-5+f*4,1.2,1.1,1.5),e.box(t.amber,60.75,-1.7,h-4.2,.8,.15,.05)}}for(let h=0;h<5;h++){let d=new Qe;i.add(d);let f=new ke(new Sr(.6,2.1,4,12),h%2?t.steel:t.wood);f.rotation.x=Math.PI/2,f.scale.y=.6,d.add(f),Be(d,t.chrome,0,.5,.2,1,.65,1.4),Be(d,t.cyan,0,.9,.2,.8,.1,1.1),Be(d,t.redLight,0,.4,-1.4,.14,.12,.1),o.push({root:d,offset:h*53,speed:1.3+h*.3})}return{boats:o,ground(h,d,f){return h>=64&&h<=80&&f<-.6?-2.9:h>=60&&h<64||h>80&&h<=84?d>=-144&&d<=-120?.23-(d+144)/24*2.93:(Math.abs(d+106)<11.6||Math.abs(d-86)<11.6)&&f>-.5?0:-2.7:null},ceiling(h,d,f){return f<-.6&&h>=60&&h<=84&&(Math.abs(d+106)<11.5||Math.abs(d-86)<11.5)?-.7:1/0},update(h){for(let d=0;d<c.count;d++)c.setZ(d,Math.sin(u[d*3]*1.8+h*1.5+u[d*3+1]*.25)*.045);c.needsUpdate=!0;for(let d of o)d.root.position.set(72+Math.sin(d.offset)*2.6,-2.65+Math.sin(h*1.7+d.offset)*.06,(h*d.speed+d.offset)%290-150),d.root.rotation.y=Math.PI,d.root.rotation.z=Math.sin(h+d.offset)*.03;a.forEach((d,f)=>d.animate(h+f,0,!1,{dance:f%3===1}))}}}function cd(i,e,t,n,s,r,o){let a=0;for(let l of n){if(l.kind==="casino"||l.kind==="home")continue;let c=l.size/2,u=c+1.1,h=-c+2;e.softBox(t.steel,u,.65,h,1.2,1.25,1.7,l.root),e.box(t.dark,u,1.3,h,1.3,.12,1.8,l.root);for(let d of[-1,1])e.sphere(t.rubber,u+d*.4,.13,h,.13,l.root);s.push(pt(l.root,u,h,1.3,1.8,{maxY:1.4})),e.cylinder(t.chrome,u,.5,h+2,.36,.9,l.root),e.sphere(t.black,u,.4,h+3,.4,l.root,[1,.8,1.3]);for(let d=0;d<4;d+=.4)e.cylinder(t.steel,u,1,h-3+d,.025,2,l.root);for(let d of[.2,1,1.9])e.box(t.chrome,u,d,h-1,.05,.035,4,l.root);if(s.push(pt(l.root,u,h-1,.08,4,{maxY:2})),a++%6===0){let d=qn(t,"surveyor");d.root.position.set(u,.23,h+4.5),d.root.rotation.z=.2,d.root.scale.multiplyScalar(.7),l.root.add(d.root),d.role="display",r.push(d),e.softBox(t.wood,u,.28,h+5,1.4,.1,1.5,l.root),e.cylinder(t.chrome,u+.6,.47,h+5,.13,.35,l.root),o(l.root,"BEANS",u+.6,.48,h+5.14,.25,.18,{color:"#fbc88a"}),e.box(t.amber,u,.3,h+6,.2,.05,.2,l.root)}}}function hd(i,e,t,n,s,r){t={...t,glass:t.glass.clone()},t.glass.transparent=!0,t.glass.opacity=.23,t.glass.depthWrite=!1;let o=[],a=null;function l(c){let u=c.size/2,h=-u+2,d=-u+2,f=[.23,7.63,11.83,16.03],m=c.root,x=new Qe;x.position.set(h,.23,d),m.add(x),Be(x,t.chrome,0,-.12,0,2.7,.22,2.7),Be(x,t.steel,0,1.5,-1.35,2.7,3,.12);for(let v of[-1,1])Be(x,t.glass,v*1.35,1.5,0,.1,3,2.7),Be(x,t.cyan,v*1.25,2.8,0,.05,.06,2.6);Be(x,t.white,0,3,0,2.7,.1,2.7);let g=[-1,1].map(v=>Be(x,t.steel,v*.68,1.4,1.36,1.34,2.8,.08)),p={room:c,cabin:x,panels:g,levels:f,x:h,z:d,y:.23,target:0,floor:0,selected:0,phase:"open",door:1};o.push(p),c.lift=p;for(let v=0;v<4;v++){let y=f[v];if(v){e.box(t.floor,2,y-.16,0,c.size-4,.3,c.size,m),e.box(t.floor,-u+2,y-.16,2,4,.3,c.size-4,m);for(let E of[-1,1]){let R=pt(m,E*u,0,.3,c.size,{minY:y,maxY:y+4.1});n.push(R),e.box(t.steel,E*u,y+2,0,.18,4,c.size,m)}for(let E of[-u,u]){e.box(t.steel,0,y+.7,E,c.size,1.4,.2,m),e.box(t.steel,0,y+3.9,E,c.size,.4,.2,m),n.push(pt(m,0,E,c.size,.25,{minY:y,maxY:y+4.2}));for(let R=-u+1;R<u;R+=2)e.box(t.chrome,R,y+2.5,E,.08,2.4,.2,m),e.box(t.glass,R+1,y+2.5,E,1.85,2.3,.06,m)}e.softBox(t.wood,3,y+.35,-2,3.8,.6,5,m),e.softBox(t.ceramic,3,y+.74,-2,3.6,.25,4.8,m),e.softBox(t.pinkPaint,3,y+.93,-3.7,3.4,.18,1,m),n.push(pt(m,3,-2,3.8,5,{minY:y,maxY:y+1})),e.softBox(t.rubber,-2,y+.6,2,3,.6,1.5,m),e.box(t.blue,0,y+2.5,-u+.2,5,1.8,.08,m),e.box(t.white,0,y+3.8,0,6,.06,1,m),r(m,"SKYHOME / LEVEL "+v,0,y+2.6,u-.2,6,1,{rotation:Math.PI,color:"#a5e8fa"});let b=rt(m,2,y,2);s.push({type:"apartment",id:c.id,name:"Rest in apartment / floor "+v,x:b.x,y:b.y,z:b.z,radius:2.8,bed:rt(m,3,y+.95,-2)})}for(let b of[-1,1])n.push(pt(m,h+b*1.5,d,.12,3,{minY:y,maxY:y+3.6}));let M=rt(m,h,y,d+2.4);s.push({type:"elevator",id:c.id,name:"Elevator / floor "+v,x:M.x,y:M.y,z:M.z,radius:2.1,lift:p,floor:v}),r(m,"LIFT / "+v,h,y+2.7,d+1.55,2.6,.6,{color:"#b4ffff"})}e.box(t.dark,0,20.2,0,c.size,.3,c.size,m),c.levels=f}return{add:l,lifts:o,get active(){return a},enter(c,u){return a=c,c.floor=u,c.selected=u,c.y=c.levels[u],c.cabin.position.y=c.y,c.phase="open",c.door=1,this.position()},position(){return a?rt(a.room.root,a.x,a.y,a.z):null},exit(){if(!a||a.phase!=="open")return null;let c=rt(a.room.root,a.x,a.y,a.z+2.7);return a=null,c},key(c){if(!a)return;let u=a;u.phase==="open"&&((c==="ArrowUp"||c==="BracketRight")&&(u.selected=Math.min(3,u.selected+1)),(c==="ArrowDown"||c==="BracketLeft")&&(u.selected=Math.max(0,u.selected-1)),c==="KeyE"&&u.selected!==u.floor&&(u.target=u.selected,u.phase="closing"))},update(c){for(let u of o){if(u.phase==="closing")u.door=Math.max(0,u.door-c*1.8),u.door===0&&(u.phase="travel");else if(u.phase==="travel"){let h=u.levels[u.target],d=h-u.y;u.y+=Math.sign(d)*Math.min(Math.abs(d),c*2.8),u.cabin.position.y=u.y,Math.abs(d)<.02&&(u.floor=u.target,u.phase="opening")}else u.phase==="opening"&&(u.door=Math.min(1,u.door+c*1.8),u.door===1&&(u.phase="open"));u.panels.forEach((h,d)=>h.position.x=(d?1:-1)*(.68+u.door*1.4))}},snapshot(){return a?{building:a.room.id,floor:a.floor,selected:a.selected,height:a.y,phase:a.phase}:null}}}var vl=[10,20,50,100],qr=[0,32,15,19,4,21,2,25,17,34,6,27,13,36,11,30,8,23,10,5,24,16,33,1,20,14,31,9,22,18,29,7,28,12,35,3,26],vx=new Set([1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36]),Kc=i=>i===0?"green":vx.has(i)?"red":"black",xl=i=>Math.round(i*100)/100;function Mx(i=Math.random){let e=Array.from({length:52},(t,n)=>({rank:n%13+1,suit:Math.floor(n/13)}));for(let t=e.length-1;t>0;t--){let n=Math.floor(i()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e}function zn(i){let e=i.reduce((n,s)=>n+(s.rank===1?11:Math.min(10,s.rank)),0),t=i.filter(n=>n.rank===1).length;for(;e>21&&t-- >0;)e-=10;return e}var _l=i=>i.reduce((e,t)=>e+Math.min(t.rank,10)%10,0)%10;function bx(i,e){return e===null?i<=5:i<=2||i===3&&e!==8||i===4&&e>=2&&e<=7||i===5&&e>=4&&e<=7||i===6&&e>=6&&e<=7}function Sx(i=Math.random){let e=Array.from({length:5},()=>Array.from({length:3},()=>Math.floor(i()*8))),t=[[0,0,0,0,0],[1,1,1,1,1],[2,2,2,2,2],[0,1,2,1,0],[2,1,0,1,2]],n=0,s=[];for(let l of t){let c=l.map((d,f)=>e[f][d]),u=c.find(d=>d!==0)??0,h=0;for(let d of c)if(d===u||d===0)h++;else break;if(h>=3){let d=[0,0,0,1,3,10][h]*(u===0?3:1);n+=d/5,s.push({rows:l,count:h})}}let r=e.map(l=>l.map(c=>c===1?1+Math.floor(i()*5):0)),o=[],a=r.flat().filter(Boolean).length;if(a>=6){let l=3;for(let c=0;c<40&&l>0&&a<15;c++){let u=0;for(let h of r)for(let d=0;d<3;d++)!h[d]&&i()<.08&&(h[d]=1+Math.floor(i()*10),u++);a+=u,l=u?3:l-1,o.push({held:r.map(h=>[...h]),remaining:l})}n+=r.flat().reduce((c,u)=>c+u,0)/5}return{grid:e,multiple:n,wins:s,bonus:o}}var yl=class{constructor(e,t=Math.random){this.wallet=e,this.random=t,this.round=null}start(e,t,n="red"){if(this.round&&!this.round.settled)throw new Error("Finish the current round first.");if(!vl.includes(t))throw new Error("Choose a listed stake.");if(!["roulette","slots","blackjack","baccarat"].includes(e))throw new Error("Unknown table.");if(e==="roulette"&&!["red","black","green"].includes(n))throw new Error("Choose red, black or green.");if(e==="baccarat"&&!["player","banker","tie"].includes(n))throw new Error("Choose player, banker or tie.");this.wallet.spend(t);let s=this.round={kind:e,bet:t,choice:n,settled:!1,ready:!1,stage:"animating",payout:0,player:[],dealer:[],actions:[]};if(e==="roulette")s.number=Math.floor(this.random()*37),s.color=Kc(s.number),s.payout=s.color===n?t*(n==="green"?36:2):0,s.label=`${s.number} ${s.color.toUpperCase()}`,s.ready=!0;else if(e==="slots")Object.assign(s,Sx(this.random)),s.payout=xl(t*s.multiple),s.label=s.bonus.length?"PEARL HOLD FEATURE":s.payout?"WINNING LINE":"NEXT SPIN AWAITS",s.ready=!0;else if(s.deck=Mx(this.random),s.player.push(s.deck.pop()),s.dealer.push(s.deck.pop()),s.player.push(s.deck.pop()),s.dealer.push(s.deck.pop()),e==="blackjack"){if(s.stage="player",zn(s.player)===21||zn(s.dealer)===21){let r=zn(s.player),o=zn(s.dealer);s.payout=r===o?t:r===21?xl(t*2.5):0,s.label=r===o?"NATURAL PUSH":r===21?"BLACKJACK":"DEALER BLACKJACK",s.ready=!0}}else this.baccarat();return s}hit(){let e=this.round;return!e||e.kind!=="blackjack"||e.ready?!1:(e.player.push(e.deck.pop()),e.actions.push("hit"),zn(e.player)>21?(e.payout=0,e.label="BUST",e.ready=!0):zn(e.player)===21&&this.stand(),!0)}stand(){let e=this.round;if(!e||e.kind!=="blackjack"||e.ready)return;for(;zn(e.dealer)<17;)e.dealer.push(e.deck.pop());let t=zn(e.player),n=zn(e.dealer);e.payout=t>21?0:n>21||t>n?e.bet*2:t===n?e.bet:0,e.label=t>21?"BUST":n>21?"DEALER BUST":t>n?"PLAYER WINS":t===n?"PUSH":"DEALER WINS",e.ready=!0,e.stage="dealer"}double(){let e=this.round;return!e||e.kind!=="blackjack"||e.ready||e.player.length!==2?!1:(this.wallet.spend(e.bet),e.bet*=2,e.player.push(e.deck.pop()),this.stand(),!0)}baccarat(){let e=this.round,t=_l(e.player),n=_l(e.dealer);if(t<8&&n<8){let a=null;if(t<=5){let l=e.deck.pop();e.player.push(l),a=Math.min(l.rank,10)%10}bx(n,a)&&e.dealer.push(e.deck.pop())}let s=_l(e.player),r=_l(e.dealer),o=s>r?"player":s<r?"banker":"tie";e.payout=o===e.choice?xl(e.bet*(o==="tie"?9:o==="banker"?1.95:2)):o==="tie"&&e.choice!=="tie"?e.bet:0,e.label=`${o.toUpperCase()} / ${s} : ${r}`,e.ready=!0}settle(){let e=this.round;return!e?.ready||e.settled?!1:(e.settled=!0,e.stage="complete",this.wallet.credits=Math.min(1e6,xl(this.wallet.credits+e.payout)),this.wallet.record(`${e.kind}: ${e.label} \xB7 ${e.payout} PC returned`),!0)}leave(){this.round&&!this.round.ready&&this.stand(),this.settle()}};var Tx=["","A","2","3","4","5","6","7","8","9","10","J","Q","K"],ud=["\u2660","\u2665","\u2663","\u2666"],jc=(i,e,t)=>new ke(new ln(e,t),new Ft({map:i,toneMapped:!1}));function Ex(i,e,t,n,s,r){let o=document.createElement("canvas");o.width=1024,o.height=256;let a=new ri(o);a.colorSpace=At;let l="",c=jc(a,s,r);return c.position.set(e,t,n),i.add(c),{mesh:c,write(u,h="",d=""){let f=u+"|"+h+"|"+d;if(l===f)return;l=f;let m=o.getContext("2d");m.fillStyle="#071c25",m.fillRect(0,0,1024,256),m.strokeStyle="#e7c78b",m.strokeRect(8,8,1008,240),m.textAlign="center",m.fillStyle="#ead5a8",m.font="bold 58px Arial",m.fillText(u,512,80),m.fillStyle="#b9e3df",m.font="34px monospace",m.fillText(h,512,145),m.font="25px monospace",m.fillText(d,512,205),a.needsUpdate=!0}}}function wx(i){return Xn(256,256,e=>{let t=["#fbca7c","#d5f7f5","#fb92c4","#e8ba51","#fd6d60","#b497eb","#79dfea","#9cef91"],n=e.createRadialGradient(128,128,10,128,128,180);if(n.addColorStop(0,"#26435d"),n.addColorStop(1,"#080f23"),e.fillStyle=n,e.fillRect(0,0,256,256),e.strokeStyle=t[i],e.fillStyle=t[i],e.lineWidth=9,i===0)e.beginPath(),e.moveTo(65,175),e.bezierCurveTo(220,220,30,45,175,72),e.lineTo(200,45),e.lineTo(190,100),e.bezierCurveTo(75,75,210,250,45,190),e.stroke(),e.beginPath(),e.moveTo(132,90),e.lineTo(70,45),e.lineTo(90,125),e.stroke(),e.fillStyle="#fff",e.fillRect(170,76,9,9);else if(i===1)e.shadowBlur=20,e.shadowColor="#75e5ff",e.beginPath(),e.arc(128,121,58,0,7),e.fill(),e.shadowBlur=0,e.strokeStyle="#fff",e.beginPath(),e.arc(112,110,32,3.6,5.2),e.stroke();else if(i===2)for(let s=0;s<6;s++)e.save(),e.translate(128,133),e.rotate(s*Math.PI/3),e.beginPath(),e.ellipse(0,-35,20,55,0,0,7),e.stroke(),e.restore();else if(i===3)e.beginPath(),e.arc(128,120,65,0,7),e.stroke(),e.strokeRect(105,97,46,46);else if(i===4){e.fillRect(100,43,56,16),e.beginPath(),e.ellipse(128,124,55,62,0,0,7),e.stroke();for(let s=100;s<=156;s+=28)e.beginPath(),e.moveTo(s,70),e.lineTo(s,180),e.stroke();e.fillRect(123,190,10,25)}else i===5?(e.beginPath(),e.moveTo(128,200),e.arc(128,200,145,Math.PI*1.15,Math.PI*1.85),e.closePath(),e.stroke()):(e.beginPath(),e.moveTo(128,42),e.lineTo(197,118),e.lineTo(128,200),e.lineTo(59,118),e.closePath(),e.stroke(),e.font="bold 78px Arial",e.textAlign="center",e.fillText(i===6?"7":"K",128,151));e.fillStyle="#eee4cc",e.font="18px monospace",e.textAlign="center",e.fillText(["DRAGON","PEARL","LOTUS","COIN","LANTERN","FAN","SEVEN","JADE"][i],128,240)})}var dd=i=>Xn(256,352,e=>{if(e.fillStyle=i?"#f4eddf":"#192b54",e.fillRect(0,0,256,352),e.strokeStyle="#b99457",e.lineWidth=8,e.strokeRect(9,9,238,334),i)e.fillStyle=i.suit%2?"#b52d43":"#152333",e.font="bold 52px serif",e.fillText(Tx[i.rank],24,65),e.font="48px serif",e.fillText(ud[i.suit],24,116),e.font="118px serif",e.textAlign="center",e.fillText(ud[i.suit],128,249);else{e.strokeStyle="#6ca2bf";for(let t=25;t<250;t+=25)e.beginPath(),e.moveTo(t,18),e.lineTo(256-t,334),e.stroke()}});function fd(i,e,t,n){let s=[],r=Array.from({length:8},(_,I)=>wx(I)),o=null,a=null,l=0,c=0,u=0,h="",d="",f={roulette:["red","black","green"],baccarat:["player","banker","tie"],slots:["5 PAYLINES"],blackjack:["H HIT / S STAND / D DOUBLE"]};function m(_,I,z){let V=new Qe;V.position.set(I,0,z),i.add(V);let J=rt(i,I,.23,z+2.8),A={kind:_,group:V,seat:J,angle:i.rotation.y,board:Ex(V,0,3.6,-1.6,5.3,1.32),cards:[],symbols:[]};s.push(A);let L=rt(i,I,0,z+2.4);return n.push({type:"casino",id:"casino:"+_,name:_.toUpperCase(),x:L.x,z:L.z,radius:2.15,station:A}),A.board.write(_.toUpperCase(),"10 PC / E TO PLAY","FICTIONAL CREDITS ONLY"),A}let x=m("roulette",-5,-4);Be(x.group,e.wood,0,.75,0,5.5,1.1,3.4);let g=new Qe;g.position.set(0,1.36,0),x.group.add(g),x.wheel=g;let p=Xn(1024,1024,_=>{_.translate(512,512);for(let I=0;I<37;I++){let z=I/37*Math.PI*2,V=(I+1)/37*Math.PI*2;_.fillStyle=Kc(qr[I])==="red"?"#9d273e":qr[I]===0?"#237a55":"#18262c",_.beginPath(),_.moveTo(0,0),_.arc(0,0,490,z,V),_.closePath(),_.fill(),_.save(),_.rotate((z+V)/2),_.fillStyle="#fff0cf",_.font="bold 32px Arial",_.textAlign="center",_.fillText(String(qr[I]),400,10),_.restore()}_.fillStyle="#4a382c",_.beginPath(),_.arc(0,0,270,0,7),_.fill()}),v=new ke(new Tr(1.55,74),new kt({map:p,roughness:.4,metalness:.3}));v.rotation.x=-Math.PI/2,g.add(v);let y=new ke(new oi(1.6,.07,10,74),e.brass);y.rotation.x=Math.PI/2,g.add(y);let M=new ke(new Yi(.5,.4,32),e.chrome);M.position.y=.2,g.add(M),x.ball=new ke(new nn(.065,12,8),e.ceramic),x.group.add(x.ball),x.ball.position.set(1.4,1.5,0);let b=m("slots",5,-4);Be(b.group,e.steel,0,1.8,0,5.9,3.5,1.4),Be(b.group,e.black,0,2,.76,5.6,2.8,.12),b.board.mesh.position.set(0,4.2,.4),b.board.write("NEON DRAGON","5 REELS / 3 ROWS","PEARL HOLD FEATURE / ORIGINAL ART");for(let _=0;_<5;_++)for(let I=0;I<3;I++){let z=jc(r[(_+I)%8],1.02,.78);z.position.set((_-2)*1.08,2.75-I*.84,.84),b.group.add(z),b.symbols.push({mesh:z,c:_,r:I,last:(_+I)%8})}for(let[_,I]of[["blackjack",-5],["baccarat",5]]){let z=m(_,I,4);Be(z.group,e.wood,0,.78,0,5.8,1,3.6),Be(z.group,new kt({color:_==="blackjack"?"#19594c":"#243c79",roughness:.85}),0,1.31,0,5.5,.08,3.3),z.board.mesh.position.set(0,3.1,-1.45)}for(let _ of s){t.push(pt(i,_.group.position.x,_.group.position.z,5.8,3.5,{maxY:_.kind==="slots"?3.6:1.4}));for(let I of[-1,1])Be(_.group,e.amber,I*2.75,1.4,1.7,.06,.06,.05)}for(let _ of s)if(_.chair=new Qe,_.group.add(_.chair),Be(_.chair,e.chrome,0,.57,2.8,.14,.9,.14),Be(_.chair,e.rubber,0,.89,2.8,.9,.14,.85),Be(_.chair,e.rubber,0,1.3,3.2,.9,.8,.12),_.kind!=="slots")for(let I of[-2.4,2.4])for(let z=0;z<10;z++){let V=new ke(new tn(.12,.12,.035,16),[e.red,e.ceramic,e.brass][z%3]);V.position.set(I,1.4+z*.035,-1.1),_.group.add(V)}for(let _ of[-2.9,2.9])Be(b.group,e.amber,_,2,.8,.045,3,.04);let E=new Map;function R(_){return E.has(_)||E.set(_,Xn(256,256,I=>{I.drawImage(r[1].image,0,0),I.fillStyle="#133249",I.textAlign="center",I.font="bold 56px Arial",I.fillText(_+"\xD7",128,140)})),E.get(_)}let D=dd(null),T=new Map;function w(_){if(!_)return D;let I=_.rank+":"+_.suit;return T.has(I)||T.set(I,dd(_)),T.get(I)}function F(_,I){let z=JSON.stringify([I.player,I.dealer,I.ready]);if(z!==h){h=z;for(let V of _.cards)_.group.remove(V),V.geometry.dispose(),V.material.dispose();_.cards=[];for(let[V,J]of[[I.dealer,-.8],[I.player,.7]])V.forEach((A,L)=>{let W=_.kind==="blackjack"&&V===I.dealer&&L===1&&!I.ready,N=jc(w(W?null:A),.66,.91);N.position.set(-1.6+L*.8,1.38,J),N.rotation.x=-Math.PI/2,N.userData={delay:(V===I.dealer?L*2+1:L*2)*.22,landing:N.position.clone()},_.group.add(N),_.cards.push(N)})}}function k(_){let I=o?.round,z=vl[l],V=f[_.kind][c%f[_.kind].length];_.board.write((_.kind==="slots"?"NEON DRAGON":_.kind.toUpperCase())+" / "+z+" PC",I&&I.kind===_.kind?I.settled?`${I.label} / ${I.payout} PC RETURNED`:_.kind==="blackjack"&&!I.ready?`PLAYER ${zn(I.player)} / H HIT  S STAND`:"ROUND IN PLAY":d||`${z} PC / ${V.toUpperCase()}`,a===_?`[ ] BET / ${V} / E PLAY / SPACE LEAVE`:"E TO TAKE A SEAT / FICTIONAL CREDITS")}return{stations:s,bind(_){o=new yl(_)},enter(_){if(!o)throw new Error("Casino wallet unavailable");return a&&this.leave(),a=_,_.chair.visible=!1,c=0,u=0,d="",o.round=null,h="",k(_),_},leave(){o?.leave(),a&&(a.chair.visible=!0,k(a),a=null)},get active(){return a},get round(){return o?.round},key(_){if(!a)return!1;let I=o.round;try{_==="BracketLeft"||_==="BracketRight"?(!I||I.settled)&&(l=(l+(_==="BracketRight"?1:3))%4):_==="ArrowLeft"||_==="ArrowRight"?(!I||I.settled)&&(c=(c+(_==="ArrowRight"?1:f[a.kind].length-1))%f[a.kind].length):_==="KeyE"&&(!I||I.settled)?(o.start(a.kind,vl[l],f[a.kind][c%f[a.kind].length]),u=0,h="",d=""):["KeyH","KeyS","KeyD"].includes(_)&&a.kind==="blackjack"&&u>1.2&&I&&!I.settled&&(_==="KeyH"&&(o.hit(),u=0),_==="KeyS"&&o.stand(),_==="KeyD"&&o.double(),I.ready&&(u=0),h=""),k(a)}catch(z){d=z.message,a.board.write(a.kind.toUpperCase(),d,"[ ] CHANGE STAKE / SPACE LEAVE")}return!0},update(_,I){if(!a||!o.round)return;u+=_;let z=a,V=o.round;if(z.kind==="roulette"){let J=Math.min(1,u/5),A=1-(1-J)**3,L=qr.indexOf(V.number)/37*Math.PI*2+Math.PI/37;z.wheel.rotation.y=-A*Math.PI*8;let W=(1-J)*Math.PI*22+L-z.wheel.rotation.y,N=J<.75?1.46:1.46-(J-.75)*1.1;z.ball.position.set(Math.cos(W)*N,1.45+Math.abs(Math.sin(u*27))*.23*(1-J),Math.sin(W)*N),J===1&&o.settle()}else if(z.kind==="slots"){for(let J of z.symbols){let A=u>1.2+J.c*.5,L=A?V.grid[J.c][J.r]:Math.floor(I*17+J.c*2+J.r)%8;L!==J.last&&(J.mesh.material.map=r[L],J.mesh.material.needsUpdate=!0,J.last=L),J.mesh.position.y=2.75-J.r*.84+(A?0:Math.sin(I*45)*.05)}if(u>4+V.bonus.length*.35)o.settle();else if(u>4&&V.bonus.length){let J=Math.min(V.bonus.length-1,Math.floor((u-4)/.35));for(let A of z.symbols){let L=V.bonus[J].held[A.c][A.r];L&&(A.mesh.material.map=R(L),A.mesh.material.needsUpdate=!0)}z.board.write("PEARL HOLD FEATURE",`${V.bonus[J].remaining} RESPINS / LOCKED PEARLS`,`${V.bonus[J].held.flat().filter(Boolean).length} / 15`);return}}else{F(z,V);for(let J of z.cards){let A=Math.min(1,Math.max(0,(u-J.userData.delay)*3));J.position.copy(J.userData.landing),J.position.z-=2*(1-A),J.position.y+=.8*(1-A),J.rotation.y=(1-A)*Math.PI,J.visible=A>0}V.ready&&u>2.5&&o.settle()}k(z)},snapshot:()=>({active:a?.kind||null,round:o?.round?{kind:o.round.kind,stage:o.round.stage,settled:o.round.settled,payout:o.round.payout,player:o.round.player,dealer:o.round.dealer}:null})}}function Li(i,e,t,n){let s=Math.max(n.minX,Math.min(i,n.maxX)),r=Math.max(n.minZ,Math.min(e,n.maxZ));return(i-s)**2+(e-r)**2<t**2}function Di(i,e,t,n,s=.36){let r=Math.max(1,Math.ceil(Math.hypot(e,t)/Math.max(.1,s*.6))),o=i.x,a=i.z;n=n.filter(l=>i.y===void 0||(l.maxY??1/0)>i.y+.05&&(l.minY??0)<i.y+1.9);for(let l=0;l<r;l++){let c=o+e/r;n.some(h=>h.enabled!==!1&&h.movement!==!1&&Li(c,a,s,h))||(o=c);let u=a+t/r;n.some(h=>h.enabled!==!1&&h.movement!==!1&&Li(o,u,s,h))||(a=u)}return{x:o,z:a}}function Zn(i,e,t,n=.22){let s=e.x-i.x,r=e.z-i.z,o=1;for(let a of t){if(a.enabled===!1||a.camera===!1)continue;let l=0,c=1;for(let[u,h,d,f]of[[i.x,s,a.minX-n,a.maxX+n],[i.z,r,a.minZ-n,a.maxZ+n],...i.y!==void 0&&e.y!==void 0?[[i.y,e.y-i.y,(a.minY??0)-n,(a.maxY??1e3)+n]]:[]])if(Math.abs(h)<1e-8){if(u<d||u>f){l=2;break}}else{let m=(d-u)/h,x=(f-u)/h;l=Math.max(l,Math.min(m,x)),c=Math.min(c,Math.max(m,x))}l>=0&&l<=c&&l<o&&(o=Math.max(.08,l-.03))}return o}function pd(i,e){return e.filter(t=>!t.disabled&&Math.abs((i.y??0)-(t.y??.23))<2.1&&Math.hypot(i.x-t.x,i.z-t.z)<t.radius).sort((t,n)=>Math.hypot(i.x-t.x,i.z-t.z)-Math.hypot(i.x-n.x,i.z-n.z))[0]||null}function md(i,e=3){let t=Tn,n=Math.ceil((t.maxX-t.minX)/e),s=Math.ceil((t.maxZ-t.minZ)/e),r=i.filter(f=>f.movement!==!1&&!f.door&&(f.minY??0)<2&&(f.maxY??1/0)>.2),o=f=>({x:t.minX+(f%n+.5)*e,z:t.minZ+(Math.floor(f/n)+.5)*e}),a=new Uint8Array(n*s),l=new Uint8Array(n*s),c=[[1,0],[-1,0],[0,1],[0,-1]],u=(f,m)=>Zn(f,m,r,.3)>=1;for(let f=0;f<a.length;f++){let m=o(f);a[f]=r.some(x=>Li(m.x,m.z,.32,x))?1:0}for(let f=0;f<a.length;f++){if(a[f])continue;let m=f%n,x=Math.floor(f/n),g=o(f);for(let p=0;p<4;p++){let[v,y]=c[p],M=m+v,b=x+y,E=b*n+M;M>=0&&M<n&&b>=0&&b<s&&!a[E]&&u(g,o(E))&&(l[f]|=1<<p)}}let h=(f,m)=>Math.max(0,Math.min(s-1,Math.floor((m-t.minZ)/e)))*n+Math.max(0,Math.min(n-1,Math.floor((f-t.minX)/e)));function d(f){let m=h(f.x,f.z),x=-1,g=1/0;for(let p=-2;p<=2;p++)for(let v=-2;v<=2;v++){let y=m%n+v,M=Math.floor(m/n)+p;if(y<0||y>=n||M<0||M>=s)continue;let b=M*n+y,E=o(b),R=Math.hypot(E.x-f.x,E.z-f.z);!a[b]&&R<g&&u(f,E)&&(g=R,x=b)}return x}return{route(f,m){if(u(f,m))return[{x:m.x,z:m.z}];let x=d(f),g=d(m);if(x<0||g<0)return[];let p=[x],v=new Map,y=new Map([[x,0]]),M=new Set,b=0,E=g%n,R=Math.floor(g/n),D=T=>(Math.abs(T%n-E)+Math.abs(Math.floor(T/n)-R))*e;for(;p.length&&b++<12e3;){let T=0;for(let F=1;F<p.length;F++)y.get(p[F])+D(p[F])<y.get(p[T])+D(p[T])&&(T=F);let w=p.splice(T,1)[0];if(w===g){let F=[],k=g;for(;k!==x;)F.unshift(o(k)),k=v.get(k);return F.unshift(o(x)),F.push({x:m.x,z:m.z}),F}M.add(w);for(let F=0;F<4;F++){if(!(l[w]&1<<F))continue;let[k,_]=c[F],I=w+k+_*n;if(M.has(I))continue;let z=y.get(w)+e;z<(y.get(I)??1/0)&&(v.set(I,w),y.set(I,z),p.includes(I)||p.push(I))}}return[]}}}function Qc(i,e,t){let n=i.angle||0,s=e-i.x,r=t-i.z;return{x:Math.cos(n)*s-Math.sin(n)*r,z:Math.sin(n)*s+Math.cos(n)*r}}function qs(i,e,t,n=.36){let s=Qc(i,e,t);return Li(s.x,s.z,n,{minX:-i.halfWidth,maxX:i.halfWidth,minZ:-i.halfLength,maxZ:i.halfLength})}function gd(i,e,t=[]){let n=i.angle||0,s=Math.cos(n),r=Math.sin(n);for(let o of[-i.halfWidth,0,i.halfWidth])for(let a of[-i.halfLength,0,i.halfLength]){let l=i.x+s*o+r*a,c=i.z-r*o+s*a;if(e.some(u=>u.enabled!==!1&&u.movement!==!1&&(u.minY??0)<2&&(u.maxY??1/0)>0&&Li(l,c,.15,u)))return!0}return t.some(o=>o!==i&&!o.flying&&Math.hypot(i.x-o.x,i.z-o.z)<5&&[[-.85,-1.8],[.85,-1.8],[-.85,1.8],[.85,1.8],[0,0]].some(([a,l])=>qs(o,i.x+s*a+r*l,i.z-r*a+s*l,.22)))}var Ml=class{constructor(){this.id="player-car",this.active=!1,this.driving=!1,this.x=0,this.z=0,this.angle=0,this.speed=0,this.vx=0,this.vz=0,this.halfWidth=1.08,this.halfLength=2.45,this.roof=1.2,this.cabinHalfLength=1.28,this.hoodHeight=.85,this.health=100,this.charge=100,this.door=0,this.collisionCooldown=0,this.impacts=0}spawn(e,t,n=[]){if(this.driving)throw new Error("Park and leave your current car first.");let s=pl(e.x,e.z);if(s.distance>25)throw new Error("Step outside near a road to summon your car.");let r={x:-Math.sin(e.angle||0),z:-Math.cos(e.angle||0)},o=[{x:e.x+r.x*5,z:e.z+r.z*5,angle:e.angle||0}],a=-s.tz*(e.x-s.x)+s.tx*(e.z-s.z)>=0?1:-1;for(let l of[0,-4,4,-8,8,-12,12])o.push({x:s.x+s.tx*l-s.tz*5.5*a,z:s.z+s.tz*l+s.tx*5.5*a,angle:Math.atan2(-s.tx*a,-s.tz*a)});for(let l of o){let c={...this,...l};if(pl(l.x,l.z).distance<7&&!gd(c,t,n)){Object.assign(this,l,{active:!0,driving:!1,speed:0,vx:0,vz:0,door:0,health:100});return}}throw new Error("There is no clear parking space here. Move along the sidewalk and try again.")}step(e,t,n,s=[]){if(!this.active)return;if(this.previousX=this.x,this.previousZ=this.z,this.collisionCooldown=Math.max(0,this.collisionCooldown-e),!this.driving){this.speed=0,this.vx=this.vz=0;return}let r=t.throttle||0,o=t.brake?1:0,a=this.health<20?6:this.charge<=0?2:24;this.charge=Math.max(0,this.charge-Math.abs(this.speed)*e*.002),this.speed+=r*(this.speed*r<0?17:8)*e,this.speed*=Math.exp(-e*(o?6:r?.12:1.3)),this.speed=Math.max(-6,Math.min(a,this.speed));let l={x:this.x,z:this.z,angle:this.angle};this.angle+=(t.steer||0)*1.3*Math.min(1,Math.abs(this.speed)/5)*Math.sign(this.speed)*e,this.x-=Math.sin(this.angle)*this.speed*e,this.z-=Math.cos(this.angle)*this.speed*e,(gd(this,n,s)||this.x<Tn.minX||this.x>Tn.maxX||this.z<Tn.minZ||this.z>Tn.maxZ)&&(Object.assign(this,l),this.collisionCooldown===0&&Math.abs(this.speed)>2&&(this.health=Math.max(0,this.health-Math.ceil(Math.abs(this.speed)*1.2)),this.impacts++,this.collisionCooldown=.7),this.speed*=-.18),this.vx=(this.x-this.previousX)/e,this.vz=(this.z-this.previousZ)/e}exit(e,t=[]){if(Math.abs(this.speed)>1)throw new Error("Brake to a stop before getting out.");for(let n of[-1,1]){let s={x:this.x+Math.cos(this.angle)*n*2,z:this.z-Math.sin(this.angle)*n*2};if(!e.some(r=>r.enabled!==!1&&r.movement!==!1&&(r.minY??0)<2&&(r.maxY??1/0)>0&&Li(s.x,s.z,.4,r))&&!t.some(r=>qs(r,s.x,s.z,.4)))return this.driving=!1,this.door=1,s}throw new Error("Both doors are blocked. Move to a clear parking space.")}};var xd=new O(0,-1,0),Ax=new O(0,1,0);function Cx(i){let e=[];return i.root.traverse(t=>{t.isMesh||e.push({o:t,p:t.position.clone(),q:t.quaternion.clone(),s:t.scale.clone()})}),()=>e.forEach(t=>{t.o.position.copy(t.p),t.o.quaternion.copy(t.q),t.o.scale.copy(t.s)})}var bl=class{constructor(e,t){this.actor=e,this.restore=Cx(e),this.nodes=[],this.edges=[],e.root.updateWorldMatrix(!0,!0),this.humanoid=!!(e.arms&&e.legs);let n=(s,r=.1)=>{let o={p:s.clone(),old:s.clone().addScaledVector(t,-.016666666666666666),r};return this.nodes.push(o),this.nodes.length-1};if(this.humanoid){this.hip=n(e.body.localToWorld(new O(0,.99,0)),.18),this.chest=n(e.body.localToWorld(new O(0,1.43,0)),.2),this.head=n(e.head.getWorldPosition(new O),.14),this.limbs=[];for(let[s,r]of[[e.arms,"arm"],[e.legs,"leg"]])for(let o of s){let a=r==="arm"?o.elbow:o.knee,l=n(o.pivot.getWorldPosition(new O)),c=n(a.getWorldPosition(new O)),u=n(a.localToWorld(new O(0,r==="arm"?-.3:-.49,0)));this.limbs.push({l:o,second:a,a:l,b:c,c:u,type:r}),this.link(l,c),this.link(c,u),this.link(l,r==="arm"?this.chest:this.hip),this.link(l,r==="arm"?this.hip:this.chest)}this.link(this.hip,this.chest),this.link(this.chest,this.head),this.link(this.limbs[0].a,this.limbs[1].a),this.link(this.limbs[2].a,this.limbs[3].a)}else{let s=new gn().setFromObject(e.root);this.height=s.max.y-s.min.y;let r=e.root.position.clone();r.y+=this.height/2,this.hip=n(r,Math.min(.6,this.height*.28)),this.spin=new O(t.z*.6,1,-t.x*.6)}}link(e,t){this.edges.push({a:e,b:t,length:this.nodes[e].p.distanceTo(this.nodes[t].p)})}step(e,t,n){let s=Math.max(1,Math.ceil(e/.011111111111111112)),r=e/s;for(let o=0;o<s;o++){for(let a of this.nodes){let l=a.p.clone().sub(a.old).multiplyScalar(.985),c=a.p.clone();a.p.add(l),a.p.y-=18*r*r,a.old.copy(c)}for(let a=0;a<5;a++){for(let l of this.edges){let c=this.nodes[l.a].p,u=this.nodes[l.b].p,h=u.clone().sub(c),d=h.length();d>1e-5&&(h.multiplyScalar((d-l.length)/d*.5),c.add(h),u.sub(h))}for(let l of this.nodes){let c=Di(l.old,l.p.x-l.old.x,l.p.z-l.old.z,t.filter(h=>h.enabled!==!1&&h.movement!==!1&&(h.maxY??1/0)>l.p.y),l.r);l.p.x=c.x,l.p.z=c.z;let u=n(l.p.x,l.p.z,l.p.y)+l.r;l.p.y<u&&(l.p.y=u,l.old.x+=(l.p.x-l.old.x)*.3,l.old.z+=(l.p.z-l.old.z)*.3)}}}}pose(e){let t=this.actor;if(!this.humanoid){let o=this.nodes[this.hip].p;t.root.position.set(o.x,0,o.z),t.body.rotation.set(Math.sin(e*3)*.3+e*this.spin.x,e*this.spin.y,e*this.spin.z);let a=new O(0,this.height/2,0).applyQuaternion(t.body.quaternion);t.body.position.set(-a.x,o.y-a.y,-a.z);return}t.root.position.set(0,0,0),t.root.scale.setScalar(1),t.root.rotation.set(0,0,0);let n=this.nodes[this.hip].p,s=this.nodes[this.chest].p,r=new Bt().setFromUnitVectors(Ax,s.clone().sub(n).normalize());t.body.quaternion.copy(r),t.body.position.copy(n).sub(new O(0,.99,0).applyQuaternion(r)),t.root.updateWorldMatrix(!0,!0);for(let{l:o,second:a,a:l,b:c,c:u}of this.limbs){o.pivot.position.copy(t.body.worldToLocal(this.nodes[l].p.clone()));let h=t.body.getWorldQuaternion(new Bt).invert();o.pivot.quaternion.copy(h.multiply(new Bt().setFromUnitVectors(xd,this.nodes[c].p.clone().sub(this.nodes[l].p).normalize()))),o.pivot.updateWorldMatrix(!0,!0),a.position.copy(o.pivot.worldToLocal(this.nodes[c].p.clone())),a.quaternion.copy(o.pivot.getWorldQuaternion(new Bt).invert().multiply(new Bt().setFromUnitVectors(xd,this.nodes[u].p.clone().sub(this.nodes[c].p).normalize())))}t.head.position.copy(t.body.worldToLocal(this.nodes[this.head].p.clone()))}get position(){return this.nodes[this.hip].p}};var Yr=48,Zr=68,_d=["hover","heavy","surveyor","disc","petal","orb","crab","hound"];function Rx(i){return i%3===0?"human":_d[(i-Math.floor(i/3)-1)%_d.length]}function yd(i,e,{rooms:t,workers:n,seats:s,solids:r,traffic:o,groundHeight:a}){let l=[],c=md(r),u=0,h=0,d=0;function f(_){let I=e.skin.clone();return I.color.set(["#e1bda6","#b37b58","#764a34","#4c3028","#d29e7e","#996b50"][_%6]),I}for(let _=0;_<Zr;_++){let I;if(_%3===0){let J=e.jacket.clone();J.color.set(["#447f96","#b56a9a","#aa885d","#6578ad","#5b9b80","#b96e58"][Math.floor(_/3)%6]);let A=e.pants.clone();A.color.set(_%2?"#343747":"#65606b"),I=Ii(e,{skin:f(_/3),jacket:J,trousers:A,style:_%4,scale:.94+Math.floor(_/3)%4*.035})}else I=qn(e,Rx(_));let z=Ht(_*Ze/Yr,_%2?13.5:-13.5);I.root.position.set(z.x,.23,z.z),i.add(I.root);let V={...I,id:"citizen-"+_,index:_,x:z.x,z:z.z,speed:I.model==="heavy"?.65:I.model==="disc"?1.75:1.1,state:_<Yr?"idle":"dormant",timer:_*.13,path:[],room:null,knock:0,immune:0,activity:"Walking the district"};_>=Yr&&(V.root.visible=!1),l.push(V)}n.forEach((_,I)=>{_.root.updateWorldMatrix(!0,!0),i.attach(_.root);let z={..._,id:"worker-"+I,index:I+Zr,x:_.root.position.x,z:_.root.position.z,home:_.root.position.clone(),homeAngle:_.root.rotation.y,speed:0,state:"worker",path:[],knock:0,immune:0,activity:_.role==="dancer"?"Dancing":_.role==="analyst"?"Monitoring signals":"Serving customers"};l.push(z)});let m=Pi(i,l),x=new vt,g=new Float32Array(300*3);x.setAttribute("position",new zt(g,3));let p=new vr(x,new As({color:"#7feeff",size:.07,transparent:!0,opacity:.9,depthWrite:!1}));i.add(p);let v=new vt,y=new Float32Array(480);v.setAttribute("position",new zt(y,3));let M=new yr(v,new Si({color:"#b2e9ff",transparent:!0,opacity:.75,depthWrite:!1}));i.add(M);function b(_){let I=t.filter(z=>z.kind);_.room=_.index>=Yr&&_.index<Zr&&_.visitedOnce?t.find(z=>z.id==="apartments"):I[(_.index+Math.floor(u/9)+Math.floor(Math.random()*I.length))%I.length],_.path=c.route(_,_.room.approach),_.stuck=0,_.state="travel",_.activity="Visiting "+_.room.name,_.path.length||(_.state="idle",_.timer=3)}let E=t.find(_=>_.id==="apartments");for(let _ of l.slice(0,5))_.root.position.copy(rt(E.root,-2+_.index%3*2,.23,3)),_.x=_.root.position.x,_.z=_.root.position.z,E.door.open=!0,_.path=[rt(E.root,0,.23,E.size/2-1),E.approach],_.room=E,_.state="leaving",_.activity="Leaving home";o.setDropOff((_,I)=>{let z={done:!1},V=l.find(J=>J.state==="dormant");return V&&I.passengerVisible?(V.root.visible=!0,V.root.position.set(_.spawn.x,.55,_.spawn.z),V.x=_.spawn.x,V.z=_.spawn.z,V.transfer={ticket:z,car:I,point:_,mode:"exit",elapsed:0,start:{..._.spawn}},V.state="transfer",V.visitedOnce=!1,V.activity="Exiting "+I.kind,I.passengerVisible=!1,d++,z):(V=l.filter(J=>J.index<Zr&&!["dormant","transfer","worker","returning"].includes(J.state)&&J.knock<=0&&!J.seat).sort((J,A)=>Math.hypot(J.x-_.x,J.z-_.z)-Math.hypot(A.x-_.x,A.z-_.z))[0],V?(V.path=c.route(V,_),V.transfer={ticket:z,car:I,point:_,mode:"board",elapsed:0},V.state="boarding",V.activity="Boarding "+I.kind,z):null)});function R(_,I){return _.immune>0||_.state==="dormant"||_.state==="transfer"||_.state==="boarding"||_.role==="display"?!1:(_.seat&&(_.seat.occupied=null,_.seat.plate.visible=!1,_.seat=null),_.ragdoll=new bl(_,new O(I.x,I.y||2.3,I.z)),_.knock=3.2,_.immune=4.8,_.activity=_.model==="human"?"Recovering from a fall":"Rebooting / electrical discharge",!0)}function D(_,I){let z=-Math.sin(I),V=-Math.cos(I),J=null,A=2.4;for(let L of l){let W=L.x-_.x,N=L.z-_.z,oe=Math.hypot(W,N);oe<A&&L.state!=="dormant"&&L.immune<=0&&(z*W+V*N)/Math.max(.01,oe)>.1&&Zn({x:_.x,y:1.2,z:_.z},{x:L.x,y:1.2,z:L.z},r)>=.95&&(J=L,A=oe)}return J&&R(J,{x:z*5,z:V*5,y:2.4})}function T(_){for(let I of _)if(!(I.active===!1||I.flying||Math.hypot(I.vx,I.vz)<2))for(let z of l)z.immune<=0&&z.state!=="dormant"&&z.root.position.y<2&&qs(I,z.x,z.z,.35)&&R(z,{x:I.vx*.8,z:I.vz*.8,y:Math.min(4,Math.hypot(I.vx,I.vz)*.3)})}function w(_){if(_.state==="boarding")_.state="transfer",_.transfer.start={x:_.x,z:_.z},_.transfer.elapsed=0;else if(_.state==="arrival")_.state="idle",_.timer=.5;else if(_.state==="travel")_.room.door.open=!0,_.path=[rt(_.room.root,0,.23,_.room.size/2-1),_.room.visit],_.state="entering";else if(_.state==="entering"){h++,_.visitedOnce=!0,_.state="visiting",_.timer=6+_.index%8,_.activity=_.room.kind==="club"?"Dancing":_.room.kind==="food"||_.room.kind==="bar"?"Ordering food":_.room.kind==="home"?"Resting at home":"Browsing "+_.room.name;let I=_.model==="human"?s.find(z=>z.venue===_.room.id&&!z.occupied):null;I&&(I.occupied=_.id,_.seat=I,_.path=c.route(_,I.position),_.state="seating")}else _.state==="seating"?(_.state="visiting",_.timer=10,_.root.position.copy(_.seat.position),_.x=_.root.position.x,_.z=_.root.position.z,_.root.rotation.y=_.seat.angle,_.seat.plate.visible=!0):_.state==="leaving"&&(_.state="idle",_.timer=1)}function F(){m.sync()}function k(_,I,z){u=_;let V=0,J=0;for(let A of l){if(A.immune=Math.max(0,A.immune-I),A.state==="dormant")continue;if(A.knock>0){if(A.knock-=I,A.knock>.6)A.ragdoll.step(I,r,a),A.ragdoll.pose(_),A.x=A.ragdoll.position.x,A.z=A.ragdoll.position.z;else{let X=A.x,ye=A.z;A.ragdoll.restore(),A.root.position.set(X,a(X,ye),ye),A.animate(_,0,!1,{fall:Math.max(0,A.knock/.6)})}if(A.model!=="human"){for(let X=0;X<10&&V<300;X++)g[V*3]=A.x+Math.sin(_*19+X)*(.2+X%4*.16),g[V*3+1]=.4+Math.abs(Math.sin(_*9+X))*1.2,g[V*3+2]=A.z+Math.cos(_*13+X)*.6,V++;for(let X=0;X<12&&J<160;X++)y[J*3]=A.x+Math.sin(X*1.7+_*22)*.6,y[J*3+1]=.5+Math.abs(Math.sin(X+_*18)),y[J*3+2]=A.z+Math.cos(X*2.1+_*17)*.6,J++}A.knock<=0&&(A.ragdoll.restore(),A.root.position.set(A.x,a(A.x,A.z),A.z),A.ragdoll=null,A.state==="worker"?(A.path=c.route(A,A.home),A.state="returning"):(A.state="idle",A.timer=1));continue}if(A.state==="transfer"){let X=A.transfer;X.elapsed+=I;let ye=Math.min(1,X.elapsed/2),Z=X.mode==="exit"?X.point:X.point.spawn;A.x=X.start.x+(Z.x-X.start.x)*ye,A.z=X.start.z+(Z.z-X.start.z)*ye,A.root.position.set(A.x,.23,A.z),A.root.rotation.y=Math.atan2(-(Z.x-X.start.x),-(Z.z-X.start.z)),A.animate(_+A.index,1),ye===1&&(X.ticket.done=!0,X.mode==="exit"?(A.state="idle",A.timer=1):(A.state="dormant",A.root.visible=!1,X.car.passengerVisible=!0),A.transfer=null);continue}if(A.state==="worker"){A.animate(_+A.index,0,!!A.seated,{dance:A.role==="dancer",bagging:A.bagging,wave:A.role==="worker"&&Math.sin(_*.3+A.index)>.92}),A.role==="dancer"&&A.model!=="human"&&(A.root.rotation.y=A.homeAngle+Math.sin(_*2+A.index)*.5);continue}if(A.state==="visiting"){if(A.timer-=I,A.animate(_+A.index,0,!!A.seat,{dance:A.room.kind==="club"}),A.room.kind==="club"&&(A.root.rotation.y+=I*.4),A.timer<=0){if(A.index>=Yr&&A.index<Zr&&A.room.kind==="home"){A.state="dormant",A.root.visible=!1;continue}A.seat&&(A.seat.occupied=null,A.seat.plate.visible=!1,A.seat=null),A.room.door.open=!0,A.path=c.route(A,rt(A.room.root,0,.23,A.room.size/2-1)),A.path.push(A.room.approach),A.state="leaving"}continue}if(A.state==="idle"){A.timer-=I,A.animate(_+A.index,0),A.timer<=0&&b(A);continue}A.room&&Math.hypot(A.x-A.room.approach.x,A.z-A.room.approach.z)<5&&(A.room.door.open=!0);let L=A.path[0];if(!L){A.state==="returning"?(A.root.position.copy(A.home),A.root.rotation.y=A.homeAngle,A.x=A.home.x,A.z=A.home.z,A.state="worker"):w(A);continue}let W=L.x-A.x,N=L.z-A.z,oe=Math.hypot(W,N),j=A.speed||1.1;if(oe<.35){A.path.shift();continue}let ne=0,K=0;for(let X of l){if(X===A||X.state==="dormant"||X.knock>0)continue;let ye=A.x-X.x,Z=A.z-X.z,ie=Math.hypot(ye,Z);ie>.01&&ie<.65&&(ne+=ye/ie*(.65-ie)*1.5,K+=Z/ie*(.65-ie)*1.5)}let Q=Di({...A,y:A.root.position.y},(W/oe*j+ne)*I,(N/oe*j+K)*I,r,.28);A.stuck=Math.hypot(Q.x-A.x,Q.z-A.z)<I*.1?(A.stuck||0)+I:0,A.stuck>2&&(A.path=c.route(A,L),A.stuck=0,A.path.length||(A.state="idle",A.timer=1)),A.x=Q.x,A.z=Q.z,A.root.position.set(A.x,a(A.x,A.z),A.z),A.root.rotation.y=Math.atan2(-W,-N),A.animate(_+A.index,j)}x.setDrawRange(0,V),x.attributes.position.needsUpdate=!0,p.frustumCulled=!1,v.setDrawRange(0,J),v.attributes.position.needsUpdate=!0,M.frustumCulled=!1,F()}return{walkers:l,update:k,sync:F,strike:D,contactCars:T,hit:R,stats:()=>({visits:h,drops:d,active:l.filter(_=>_.state!=="dormant").length,fallen:l.filter(_=>_.knock>0).length})}}function vd(i){let e=ju(),t=new ul(i),n=[],s=[],r=[],o=[],a=[],l=[],c=[],u=[],h;function d(L,W,N,oe,j,ne,K,{color:Q="#b2e5df",subtitle:X="",rotation:ye=0,background:Z="#111c25"}={}){let ie=new Ft({map:Qu(W,{color:Q,subtitle:X,background:Z}),toneMapped:!1}),G=new ke(new ln(ne,K),ie);return G.position.set(N,oe,j),G.rotation.y=ye,L.add(G),G}function f(L,W,N,oe,j,ne,K){t.box(e.dark,W,N,oe,j,ne,K,L),n.push(pt(L,W,oe,j,K,{minY:N-ne/2,maxY:N+ne/2}))}function m(L,W,N,oe=0){let j=new Qe;j.position.set(W,0,N),j.rotation.y=oe,L.add(j),t.softBox(e.rubber,0,.86,0,.85,.16,.85,j),t.softBox(e.rubber,0,1.3,.42,.8,.82,.13,j);for(let ne of[-.32,.32])for(let K of[-.32,.32])t.cylinder(e.chrome,ne,.45,K,.035,.8,j);return j}let x=hd(i,t,e,n,s,d);function g(L,W,N,oe,j,ne){let K=new Qe;K.position.set(N,0,oe),K.rotation.y=j,i.add(K),K.updateMatrixWorld(!0);let Q={id:L,name:W,root:K,x:N,z:oe,angle:j,color:ne,size:24};l.push(Q),t.box(e.floor,0,.08,0,24,.3,24,K),t.box(e.sidewalk,0,.06,12.7,4.4,.32,1.4,K),f(K,-12,3.65,0,.42,7.3,24),f(K,12,3.65,0,.42,7.3,24),f(K,0,3.65,-12,24,7.3,.42),f(K,-7.1,3.65,12,9.8,7.3,.5),f(K,7.1,3.65,12,9.8,7.3,.5),t.box(e.steel,0,6.2,12,4.4,2.2,.5,K),t.box(e.black,0,7.35,0,24,.5,24,K),n.push(pt(K,0,0,24,24,{movement:!1,minY:7.1,maxY:7.6}));for(let se=-10;se<=10;se+=2.5)for(let fe=-5;fe<=4;fe+=3)t.box(e.steel,se,6.8,fe,2.5,.16,3,K),Math.abs(se)<7.6&&t.box(e.white,se,6.69,fe,2.28,.08,2.75,K);for(let se of[-1,1])for(let fe=-10;fe<=10;fe+=2)t.box(e.steel,se*11.7,3.4,fe,.15,6.7,.08,K);for(let se of[-9,9])t.box(e.white,se,3,-11.7,.07,3.3,.04,K),t.box(e.white,se,3,11.68,.07,3,.04,K);t.box(e.steel,0,.65,-2.7,4.5,1.1,1.6,K),t.box(e.black,0,1.22,-2.7,4.8,.12,1.9,K),t.box(e.dark,0,1.3,-2.1,1.25,.055,.46,K);for(let se=0;se<4;se++)for(let fe=0;fe<14;fe++)t.box(e.dimcyan,-.52+fe*.08,1.34,-2.25+se*.09,.055,.01,.05,K);t.box(e.steel,0,.45,-1.25,.7,.8,.7,K),t.box(e.rubber,0,.87,-1.25,.88,.16,.9,K),t.box(e.rubber,0,1.36,-.78,.84,.9,.14,K);for(let se of[-.55,.55])t.box(e.chrome,se,1.03,-1.25,.1,.13,.7,K);let X=$c(e,a.length);X.seated=!0,X.role="analyst",X.root.position.set(0,.23,-1.25),K.add(X.root),a.push(X);for(let se of[-5.5,5.5]){t.box(e.steel,se,5.25,-2,1.25,2.25,1.8,K),t.box(e.tan,se,5.3,-1.04,1.08,1.9,.08,K),t.box(e.black,se,5.3,-.98,.75,.6,.05,K),t.box(e.redLight,se+.33,4.7,-.94,.09,.1,.03,K),t.box(e.hazard,se,6.27,-.96,1.05,.18,.04,K);for(let fe=0;fe<5;fe++)t.box(e.black,se,5.8+fe*.09,-.94,.75,.035,.04,K);dl(K,e.rubber,[[se,6.5,-2],[se*.7,5,-1],[se*.55,4.1,0],[se*.5,3,-2],[se*.4,1.3,-3]],.075),dl(K,e.dark,[[se,6.5,-4],[se*1.2,5,-3],[se*1.6,4.5,-4],[se*1.8,4.8,-8]],.06),t.cylinder(e.chrome,se*.4,2,-3,.07,1.6,K),t.box(e.steel,se*.3,2.5,-3,.9,.09,.09,K)}for(let se of[-1,1])for(let fe=-7;fe<=4;fe+=3){t.box(e.steel,se*10.7,1.4,fe,1.7,2.5,2,K),t.box(e.black,se*9.8,1.6,fe,.06,1.8,1.65,K);for(let ve=.7;ve<2.5;ve+=.25)t.box(e.dimcyan,se*9.74,ve,fe,.025,.035,1.3,K);t.box(e.redLight,se*9.72,2.48,fe+.5,.04,.055,.08,K)}t.box(e.steel,7,1.1,4,2.1,.1,1.1,K),t.box(e.steel,7,.4,4,2.1,.08,1.1,K);for(let se of[6.1,7.9])for(let fe of[3.55,4.45])t.cylinder(e.chrome,se,.65,fe,.035,1.05,K),t.sphere(e.rubber,se,.15,fe,.1,K);t.box(e.steel,-7,.55,3.5,1.6,.8,2.7,K),t.box(e.rubber,-7,1.1,3,1.4,.28,2.2,K),t.box(e.rubber,-7,1.62,4,1.4,1.2,.25,K,[.35,0,0]),t.box(e.redLight,-7,.3,3.5,1.4,.04,2,K),n.push(pt(K,0,-2.7,4.8,1.9,{maxY:1.35}),pt(K,-7,3.5,1.8,3,{maxY:2}),pt(K,7,4,2.2,1.3,{maxY:1.2}));for(let se=0;se<3;se++)dl(K,e.rubber,[[6+se*.13,.26,-7],[7+se*.13,.26,-4],[6+se*.13,.26,0],[8+se*.13,.26,2]],.035);function ye(se,fe,ve,Je,Ce,qe,xt=0){let ut=new Qe;ut.position.set(fe,ve,Je),ut.rotation.y=xt,K.add(ut),t.box(e.steel,0,0,-.08,Ce+.18,qe+.18,.18,ut);let U=document.createElement("canvas");U.width=1280,U.height=720;let S=new ri(U);S.colorSpace=At,S.anisotropy=4;let $=new Ft({map:S,toneMapped:!1}),ae=new ke(new ln(Ce,qe),$);return ae.position.z=.035,ut.add(ae),o.push({id:L,kind:se,canvas:U,texture:S}),ut}ye("overview",0,3.7,-11.7,9.6,5.4),ye("triggers",-11.65,3.7,-2,6.8,3.83,Math.PI/2),ye("trades",11.65,3.7,-2,6.8,3.83,-Math.PI/2),ye("desk",0,2.17,-3.35,2.4,1.35),d(K,"OPERATIONS / "+W.toUpperCase(),0,6.7,-11.65,10,1.1,{color:ne,subtitle:"RESEARCH OBSERVATORY  //  AUTHORIZED PERSONNEL"});let Z=new ke(new tn(5.7,7.5,5.6,20,1,!0),new Ft({color:"#7dc0c0",transparent:!0,opacity:.018,depthWrite:!1,side:_n}));Z.position.set(0,3.5,-1),K.add(Z);let ie=[];for(let se of[-1,1]){let fe=new Qe;fe.position.set(se*1.1,0,12),K.add(fe),Be(fe,e.steel,0,2.4,0,2.15,4.8,.32),Be(fe,e.black,0,2.8,.2,1.75,2.5,.04),Be(fe,e.cyan,-se*.85,2.4,.23,.04,4.2,.02),ie.push(fe)}t.box(e.hazard,0,.25,12.4,4.5,.025,.45,K),t.box(e.steel,0,4.95,12.2,5.2,.3,.7,K);let G=pt(K,0,12,4.4,.5,{door:!0,maxY:4.8});n.push(G);let he=rt(K,0,0,12.6),P=rt(K,0,0,7),Ue={id:L,panels:ie,collider:G,open:!1,fraction:0,root:K,half:12};Q.door=Ue,Q.approach=rt(K,0,0,14.5),Q.visit=rt(K,4,.23,5),r.push(Ue),s.push({type:"door",id:L,name:W,x:he.x,z:he.z,radius:3.3,door:Ue}),s.push({type:"terminal",id:L,name:W,x:P.x,z:P.z,radius:5.1}),d(K,W.toUpperCase(),0,6,12.32,11,2.2,{color:ne,subtitle:L==="bank"?"CAPITAL RESERVE / PORTFOLIO ARCHIVE":L==="aegis"?"VOLATILITY LAB / PAPER EXECUTION":"STRATEGY LAB / RESEARCH COMPARISON"}),t.box(e.dark,0,7.1,13,24,.45,2.8,K),t.box(e.cyan,0,7.12,14.42,24,.045,.05,K);for(let se of[-1,1])t.box(e.glass,se*7.6,2.7,12.32,7,3.9,.04,K),t.box(e.dimcyan,se*7.6,.7,12.38,7,.045,.04,K);return Q}function p(L,W){let N=26+W%5*9,oe=L.size/2,j=[e.cyan,e.pink,e.amber,e.blue][W%4];t.softBox(e["facade"+W%3],0,7.4+N/2,0,L.size,N,L.size,L.root),n.push(pt(L.root,0,0,L.size,L.size,{movement:!1,minY:7.5,maxY:8+N}));for(let ne=12;ne<8+N;ne+=8)t.softBox(e.dark,0,ne,0,L.size+.3,.4,L.size+.3,L.root),t.box(j,0,ne+.27,oe+.23,L.size*.8,.09,.08,L.root);for(let ne of[-1,1])t.box(j,ne*(oe-.75),8+N*.48,oe+.15,.11,N*.85,.08,L.root);if(W%3===0)t.cylinder(e.steel,0,9+N,0,L.size*.35,3,L.root),t.torus(j,0,11+N,0,L.size*.36,L.root,[Math.PI/2,0,0]);else for(let ne=0;ne<3;ne++)t.softBox(ne%2?j:e.steel,0,9+N+ne*1.3,0,L.size*(.72-ne*.14),.6,L.size*(.72-ne*.14),L.root);t.cylinder(e.chrome,oe*.5,16+N,0,.08,12,L.root),t.sphere(j,oe*.5,22+N,0,.15,L.root);for(let ne of[-1,1])t.cylinder(e.steel,ne*(oe-.6),9,oe+.4,.1,5,L.root),t.box(j,ne*(oe-.8),3,oe+.35,.09,5,.06,L.root);for(let ne of[-1,1])for(let K=15;K<N+5;K+=12){t.softBox(e.steel,ne*(oe+.35),K,1,1.5,.28,7,L.root);for(let Q=-2;Q<=4;Q+=2)t.cylinder(e.chrome,ne*(oe+.85),K+.7,Q,.035,1.4,L.root);t.box(j,ne*(oe+1),K+1.4,1,.07,.07,7,L.root)}for(let ne=0;ne<4;ne++){t.softBox(e.black,oe-.3,10+ne*2.3,-oe-.26,2.4,1.5,.35,L.root);for(let K=0;K<4;K++)t.box(e.chrome,oe-.3,9.5+ne*2.3+K*.3,-oe-.46,2,.045,.04,L.root)}if(W%2===0){let ne=new Qe;ne.position.set(-oe+4,15+N*.25,oe+.5),L.root.add(ne),t.softBox(e.black,0,0,-.15,6.2,12.2,.25,ne);let K=new ke(new ln(5.7,11.7),new Ft({map:ed(W),toneMapped:!1}));ne.add(K),t.box(j,3.12,0,0,.07,12.2,.05,ne)}else for(let ne=0;ne<3;ne++)t.box(j,-oe+3+ne*2,16+N*.35,oe+.3,.12,13,.08,L.root,[0,0,.3]);d(L.root,W%2?"N / RESIDENCES":"ORBITAL / SYSTEMS",0,8+N-2,oe+.3,L.size*.8,1.5,{color:L.color,subtitle:"MERIDIAN NETWORK / 2089"})}function v(L,W){let N=new Qe,oe=L.size||22,j=oe/2;N.position.set(L.x,0,L.z),N.rotation.y=L.angle,i.add(N),N.updateMatrixWorld(!0);let ne={...L,size:oe,root:N};l.push(ne),t.box(e.floor,0,.08,0,oe,.3,oe,N),t.box(e.sidewalk,0,.06,j+1,4.5,.32,2,N),f(N,-j,3.5,0,.35,7,oe),f(N,j,3.5,0,.35,7,oe),f(N,0,3.5,-j,oe,7,.35);for(let G of[-1,1])f(N,G*(j+2.2)/2,3.5,j,j-2.2,7,.4);L.kind!=="home"&&t.box(e.dark,0,7.2,0,oe,.4,oe,N),t.box(e.steel,0,5.9,j,4.4,2.2,.4,N),L.kind!=="home"&&n.push(pt(N,0,0,oe,oe,{movement:!1,minY:7,maxY:7.4})),t.softBox(e.dark,0,6.8,j+1,oe+1,.55,2.5,N),t.box(e.cyan,0,6.55,j+2.3,oe,.1,.08,N),d(N,L.name.toUpperCase(),0,5.65,j+.27,oe-1,1.7,{color:L.color,subtitle:L.kind==="casino"?"FICTIONAL PLAY CREDITS / NO REAL MONEY":"MERIDIAN / OPEN ALL NIGHT"});for(let G of[-1,1])t.softBox(e.facadeShell,G*(j+2.2)/2,2.9,j+.22,j-2.4,4.6,.15,N),t.box(e.cyan,G*(j+2.2)/2,.65,j+.35,j-2.5,.06,.06,N);let K=[];for(let G of[-1,1]){let he=new Qe;he.position.set(G*1.1,0,j),N.add(he),Be(he,e.steel,0,2.35,0,2.15,4.7,.26),Be(he,e.glass,0,2.7,.16,1.8,2.6,.04),Be(he,e.cyan,-G*.9,2.35,.2,.06,4.4,.025),K.push(he)}let Q=pt(N,0,j,4.4,.45,{door:!0,maxY:4.8}),X={id:L.id,root:N,panels:K,collider:Q,open:!1,fraction:0,half:j};n.push(Q),r.push(X),ne.door=X;let ye=rt(N,0,0,j+.65);ne.approach=rt(N,0,0,j+2.2),ne.visit=rt(N,4,.23,4),s.push({id:L.id,name:L.name,type:"door",x:ye.x,z:ye.z,radius:3.3,door:X});let Z=rt(N,0,0,3.5);L.kind!=="casino"&&s.push({id:L.id,name:L.name,type:"venue",x:Z.x,z:Z.z,radius:5});for(let G of[-j+2,j-2])t.box(e.white,G,6.9,0,.14,.06,oe-3,N),t.box(e.cyan,G,3,-j+.25,.07,4,.05,N);for(let G of[-j+.4,j-.4])t.box(e.dimcyan,G,.33,0,.07,.05,oe-1,N);let ie;if(W%3===0)ie=qn(e,W%2?"surveyor":"petal");else{let G=e.skin.clone();G.color.set(["#e0b89d","#b77e5a","#744731","#4c3028","#c99578"][W%5]);let he=e.jacket.clone();he.color.set(["#947b94","#5f9ba0","#c19b66","#758db5"][W%4]),ie=Ii(e,{skin:G,jacket:he,style:W%3})}if(ie.root.position.set(0,.23,-5.7),N.add(ie.root),ie.root.rotation.y=Math.PI,ie.role="worker",ie.venue=L.id,a.push(ie),gl(L)){t.softBox(e.wood,0,.68,-4,13,.9,2,N),t.softBox(e.chrome,0,1.16,-4,13.4,.13,2.2,N),n.push(pt(N,0,-4,13.4,2.2,{maxY:1.24})),d(N,L.name.toUpperCase(),0,4.2,-j+.24,13,2,{color:L.color,subtitle:L.menu.map(G=>G.name+" / "+G.price).join("  \xB7  ")});for(let G of[-4,0,4])t.sphere(e.amber,G,5.3,-4,.28,N),t.cylinder(e.chrome,G,6,-4,.018,1.4,N),t.cylinder(e.steel,G,.7,-7,.35,1.2,N);for(let G of[-1,1])for(let he of[1,6]){let P=G*5.4;t.cylinder(e.steel,P,.65,he,.07,1.1,N),t.softBox(e.wood,P,1.24,he,2.4,.14,1.7,N),n.push(pt(N,P,he,2.4,1.7,{maxY:1.32}));let Ue=m(N,P,he+1.4),se=rt(N,P,.23,he+1.4),fe={id:`seat:${L.id}:${c.length}`,venue:L.id,position:se,angle:L.angle,table:rt(N,P,1.34,he),occupied:null};c.push(fe),s.push({id:L.id,name:"Sit at "+L.name,type:"seat",seat:fe,x:se.x,z:se.z,radius:1.6});let ve=new Qe;ve.position.copy(fe.table),i.add(ve);let Je=new ke(new tn(.35,.32,.045,24),e.ceramic);ve.add(Je);let Ce=new ke(new nn(.26,12,8),e.amber.clone());Ce.scale.y=.32,Ce.position.y=.08,ve.add(Ce),ve.visible=!1,fe.plate=ve}if(L.id==="food"){t.cylinder(e.steel,0,13,-4,4,10,N);for(let G of[-4,4])t.cylinder(e.chrome,G,13,-1,.18,10,N);d(N,"HOT NOODLES / 88",0,9,j+.4,15,2,{color:"#ffc68b"})}if(L.id==="icecream"||L.id==="dessert")for(let G=0;G<6;G++)t.sphere([e.pinkPaint,e.ceramic,e.brass][G%3],-4+G*1.6,1.4,-4,.28,N);if(L.id==="sushi")for(let G=0;G<8;G++)t.cylinder(e.ceramic,-5+G*1.4,1.27,-4,.4,.05,N),t.softBox(e.red,-5+G*1.4,1.39,-4,.45,.12,.22,N);if(L.kind==="bar")for(let G=0;G<3;G++)for(let he=0;he<12;he++)t.box(e.wood,-5.5+he,2+G*.7,-j+.4,.7,.08,.8,N),t.cylinder([e.cyan,e.amber,e.pink][he%3],-5.5+he,2.3+G*.7,-j+.4,.09,.5,N)}else if(L.kind==="club"){ie.root.position.set(0,.9,-7),t.softBox(e.dark,0,.5,-7,11,1,4,N),t.box(e.cyan,0,1.1,-6.5,8,.08,1.5,N);for(let he=-6;he<=6;he+=2)for(let P=-3;P<=7;P+=2){let Ue=((he+6)/2+(P+3)/2)%2?e.blue:e.pink;t.softBox(e.dark,he,.25,P,1.92,.025,1.92,N);for(let se of[-1,1])t.box(Ue,he+se*.9,.275,P,.035,.02,1.8,N),t.box(Ue,he,.275,P+se*.9,1.8,.02,.035,N)}for(let he of[-1,1]){t.softBox(e.black,he*8,2,-7,2,4,2,N);for(let P of[1,2.4])t.torus(e.chrome,he*8,P,-5.94,.6,N)}let G=new Qe;N.add(G);for(let he=0;he<8;he++){let P=new ke(new tn(.018,.018,14,5),new Ft({color:["#62f7ff","#ff64d3","#a4ff87"][he%3],transparent:!0,opacity:.55,depthWrite:!1}));P.position.set((he-4)*1.4,4.5,-2),G.add(P)}u.push({kind:"lasers",root:G});for(let he=0;he<10;he++){let P=he%2?qn(e,["petal","surveyor","orb","disc"][he%4]):Ii(e,{jacket:[e.tan,e.pinkPaint,e.ceramic][he%3],skin:y(he)});P.root.position.set(-6+he%5*3,.23,-1+Math.floor(he/5)*4),N.add(P.root),P.role="dancer",P.venue=L.id,a.push(P)}d(N,"PULSE / DANCE FLOOR",0,4.7,-j+.23,15,2,{color:L.color,subtitle:"ENTER THE FLOOR / E TO DANCE / MUSIC IS OPT-IN"})}else if(L.kind==="casino")h=fd(N,e,n,s),ie.root.position.set(0,.23,-9);else if(L.kind==="arcade"){for(let G of[-1,1])for(let he=-6;he<=4;he+=4)t.softBox(e.steel,G*7,1.5,he,2,3,1.5,N),d(N,G>0?"REACT":"MEMORY",G*7,2,he+.81,1.7,1.1,{color:G>0?"#7effe9":"#dca1ff"}),t.box(e.pink,G*7,1.2,he+.82,1.7,.12,.35,N);d(N,"PIXEL DISTRICT",0,4.7,-j+.23,15,2,{color:L.color,subtitle:"REFLEX TEST / MEMORY SEQUENCE / E TO PLAY"})}else if(L.kind==="repair"){t.softBox(e.steel,0,.7,-4,12,1.1,2.4,N),n.push(pt(N,0,-4,12,2.4,{maxY:1.3}));for(let G=0;G<5;G++)t.torus(e.chrome,-4+G*2,1.5,-4,.35,N),t.box(e.cyan,-4+G*2,1.3,-4,.8,.06,.6,N);for(let G of[-1,1])t.cylinder(e.chrome,G*7,2,-6,.12,4,N),t.box(e.brass,G*5.7,3.9,-6,2.6,.2,.2,N);d(N,"PATCH BAY / DIAGNOSTICS",0,4.8,-j+.23,16,2,{color:L.color,subtitle:"REPAIR YOUR SUMMONED CAR / 80 PLAY CREDITS"})}else if(L.kind==="home")ie.root.position.set(-7,.23,6),t.softBox(e.wood,4,.55,-4,4,.6,6,N),t.softBox(e.ceramic,4,.94,-4,3.8,.3,5.7,N),t.softBox(e.pinkPaint,4,1.14,-6,3.5,.25,1.1,N),t.softBox(e.rubber,-5,.65,-3,4,.7,2,N),t.softBox(e.rubber,-5,1.2,-3.9,4,1,.25,N),n.push(pt(N,4,-4,4,6,{maxY:1.3}),pt(N,-5,-3,4,2,{maxY:1.8})),t.box(e.blue,0,3.2,-j+.3,9,3.5,.1,N),d(N,"SKYHOME / REST + RESTORE",0,5.8,-j+.4,15,1.4,{color:L.color,subtitle:"YOUR CLOTHES / YOUR CITY / YOUR TIME"});else if(L.kind==="convenience"){let G=-j+2.8;ie.root.position.set(0,.23,G-1.2),t.softBox(e.wood,0,.7,G,oe-3,1,1.5,N),n.push(pt(N,0,G,oe-3,1.5,{maxY:1.3})),t.box(e.black,1,1.4,G,.8,.5,.5,N),t.box(e.cyan,1,1.5,G+.27,.65,.24,.04,N);for(let he of[-1,1])for(let P=-j+2;P<j-2;P+=2.6){t.box(e.steel,he*(j-1),1.5,P,1,2.6,2,N);for(let Ue=.6;Ue<2.8;Ue+=.65)for(let se=0;se<3;se++)t.cylinder([e.red,e.brass,e.ceramic][se],he*(j-1),Ue,P-.6+se*.6,.14,.4,N)}d(N,"SNACKS / DRINKS / 24H",0,4,-j+.23,oe-1,1.3,{color:L.color}),ne.clerk=ie,ne.register=rt(N,0,.23,G+1.4)}else{t.softBox(e.wood,0,.7,-5,11,1,2,N),n.push(pt(N,0,-5,11,2,{maxY:1.3}));for(let G of[-1,1])for(let he=-6;he<=4;he+=4){t.box(e.wood,G*8,1.4,he,1.6,2.6,2.5,N);for(let P=0;P<3;P++)t.softBox([e.pinkPaint,e.brass,e.ceramic][P],G*7.2,.7+P*.75,he,.45,.5,1.5,N)}if(L.kind==="clothing")for(let G of[-5,5]){let he=Ii(e,{jacket:G<0?e.pinkPaint:e.ceramic,skin:e.chrome});he.root.position.set(G,.23,0),N.add(he.root),he.role="display",a.push(he)}d(N,L.name.toUpperCase(),0,4.8,-j+.24,15,2,{color:L.color,subtitle:"BROWSE / PURCHASE / INVENTORY"})}for(let G of[-1,1])t.softBox(e.steel,G*(j-2),.65,j+1.6,1.2,1.2,1.1,N),t.sphere(e.dimcyan,G*(j-2),1.7,j+1.6,.85,N,[.7,1.2,.7]);if(W%3===0){t.softBox(e.red,j-2,1.6,j+1.6,1.4,3,1.2,N),d(N,"DRINKS",j-2,2.1,j+2.23,1.15,.7,{color:"#adffff"});for(let G=0;G<3;G++)t.box(e.cyan,j-2,1+G*.23,j+2.22,1,.08,.04,N)}return L.kind==="home"?x.add(ne):p(ne,W+4),ne}function y(L){let W=e.skin.clone();return W.color.set(["#e0b89d","#b77e5a","#744731","#4c3028","#c99578","#99684c"][L%6]),W}t.box(e.concrete,1,-.28,-10,126,.4,310),t.box(e.concrete,169,-.28,-10,178,.4,310);let M=ld(i,t,e,n,d);function b(L,W,N,oe){let j=[],ne=[],K=[];for(let Z=0;Z<=400;Z++){let ie=Z/400*Ze;for(let G of[-W/2,W/2]){let he=Ht(ie,L+G);j.push(he.x,oe,he.z),ne.push(Z/400,(G+W/2)/W)}if(Z<400){let G=Z*2;K.push(G,G+1,G+2,G+1,G+3,G+2)}}let X=new vt;X.setAttribute("position",new et(j,3)),X.setAttribute("uv",new et(ne,2)),X.setIndex(K),X.computeVertexNormals();let ye=new ke(X,N);ye.receiveShadow=!0,i.add(ye)}b(0,22,e.road,.01);for(let L of[-1,1])b(L*13.4,4.6,e.sidewalk,.22),b(L*11.1,.12,e.amber,.235);for(let L=0;L<Ze;L+=8){let W=Ht(L);t.box(e.brass,W.x,.025,W.z,.1,.015,3,null,[0,Math.atan2(-W.tx,-W.tz),0])}for(let L=0;L<Ze;L+=8)for(let W of[-5.3,5.3]){let N=Ht(L,W);t.box(e.ceramic,N.x,.03,N.z,.08,.015,3,null,[0,Math.atan2(-N.tx,-N.tz),0])}for(let L=0;L<4;L++){let W=L*Ze/4+70;for(let N=-7;N<=7;N+=2){let oe=Ht(W,N);t.box(e.ceramic,oe.x,.035,oe.z,1,.02,3,null,[0,Math.atan2(-oe.tx,-oe.tz),0])}}for(let L=0;L<4;L++){let W=Ht(L*Ze/4+70,-13.8),N=new Qe;N.position.set(W.x,0,W.z),N.rotation.y=Math.atan2(-W.tx,-W.tz),i.add(N),t.softBox(e.steel,0,2.8,0,2.4,.2,5,N),t.box(e.cyan,1.1,2.6,0,.05,.06,4.8,N),t.box(e.rubber,0,.75,0,.6,.16,3.8,N);for(let oe of[-2,2])t.cylinder(e.chrome,0,1.4,oe,.05,2.8,N);d(N,"TRANSIT / 04",0,2,2.15,2,.5,{color:"#a4f6e4"})}for(let L of sd){let W=g(L.id,L.name,L.x,L.z,L.angle,L.color);p(W,l.length-1)}Yn.forEach(v);for(let L=0;L<Ze;L+=25)for(let W of[-1,1]){let N=Ht(L,W*14.8);t.cylinder(e.steel,N.x,3.5,N.z,.09,7),t.sphere(e.white,N.x,7,N.z,.2),t.torus(W>0?e.pink:e.cyan,N.x,6.6,N.z,.45)}for(let L=0;L<20;L++){let W=L%2?-1:1,N=W<0?-63:257,oe=-145+(L>>1)*31,j=55+L%4*17;t.softBox(e["facade"+L%3],N,j/2,oe,17,j,20);for(let ne=10;ne<j;ne+=10)t.box(L%2?e.cyan:e.pink,N,ne,oe+10.1,15,.08,.06)}let E=ad(i,t,e,l,n,s,d);cd(i,t,e,l,n,a,d),t.flush();let R=Pi(i,r.flatMap(L=>L.panels.map(W=>({root:W})))),D=od(i,e),T=yd(i,e,{rooms:l,workers:a,seats:c,solids:n,traffic:D,groundHeight:J}),w=new Dr("#b0cbea","#3c4855",1.1);i.add(w);let F=new Is("#9bb9d7",1.6);F.position.set(-40,75,30),F.castShadow=!0,F.shadow.mapSize.set(2048,2048),Object.assign(F.shadow.camera,{left:-70,right:70,top:70,bottom:-70,far:220}),F.shadow.normalBias=.06,F.shadow.bias=-2e-4,i.add(F);let k=new Is("#bca0e0",.7);k.position.set(80,40,80),i.add(k);let _=new ai("#b7d9e8",0,24,2);i.add(_);let I=new ke(new nn(4,20,16),new Ft({color:"#d9e5e0",fog:!1}));I.position.set(130,140,-230),i.add(I),i.fog=new xr("#152638",.003),i.background=new He("#152638");let z=l.map(L=>({r:L,b:id(L),floor:pt(L.root,0,0,L.size,L.size+3)}));function V(L){return z.find(({b:W})=>L.x>W.minX+.25&&L.x<W.maxX-.25&&L.z>W.minZ+.25&&L.z<W.maxZ-.25)?.r||null}function J(L,W,N=0){let oe=M.ground(L,W,N);if(oe!==null)return oe;let j=V({x:L,z:W});if(j?.levels){for(let ne=j.levels.length-1;ne>=0;ne--)if(N>=j.levels[ne]-.35)return j.levels[ne]}return z.some(({floor:ne})=>L>ne.minX&&L<ne.maxX&&W>ne.minZ&&W<ne.maxZ)?.23:nd(L,W)?0:.23}function A(L){let W=L==="day";i.background.set(W?"#a9bdcc":"#152638"),i.fog.color.copy(i.background),w.intensity=W?2.5:1.1,F.intensity=W?3:1.6,F.color.set(W?"#ffedcd":"#9bb9d7"),k.intensity=W?.4:.7,I.visible=!W;for(let N=0;N<3;N++)e["facade"+N].emissiveIntensity=W?.07:.38}return{services:E,river:M,casino:h,elevators:x,materials:e,solids:n,interactions:s,doors:r,screens:o,rooms:l,seats:c,crowd:T,traffic:D,workers:a,setDay:A,insideRoom:V,groundHeight:J,ceilingHeight:(L,W,N=0)=>{let oe=M.ceiling(L,W,N);if(oe!==1/0)return oe;let j=V({x:L,z:W});return j?.levels?(j.levels.find(ne=>ne>N+.5)??20.2)-.2:j?7:1/0},update(L,W,N,oe=!0){M.update(L),x.update(W),h?.update(W,L),oe?T.update(L,W,N):T.sync(),D.sync();for(let ne of r){let K=ne.root.worldToLocal(new O(N.x,0,N.z));!ne.open&&ne.fraction>.1&&Math.abs(K.x)<2.5&&Math.abs(K.z-ne.half)<1&&(ne.open=!0),ne.fraction=hi.damp(ne.fraction,ne.open?1:0,7,W),ne.panels.forEach((Q,X)=>Q.position.x=(X?1:-1)*(1.1+ne.fraction*2.15)),ne.collider.enabled=ne.fraction<.85}R.sync(),u.forEach(ne=>ne.root.children.forEach((K,Q)=>{K.rotation.z=Math.sin(L*.7+Q)*.7,K.rotation.x=Math.cos(L*.45+Q)*.6}));let j=V(N);return _.intensity=j?150:0,j&&_.position.copy(rt(j.root,0,J(N.x,N.z,N.y)+3.3,0)),F.target.position.set(N.x,0,N.z),F.position.set(N.x-40,75,N.z+30),F.target.updateMatrixWorld(),j}}}function Md(i,e,t,n,s){let r=new Qe;r.position.set(.23,1.3,-.43),e.body.add(r);let o=new Qe,a=new Qe;r.add(o,a),Be(o,t.black,0,0,-.22,.13,.16,.55),Be(o,t.steel,0,.02,-.62,.09,.11,.38),Be(o,t.black,0,.02,-.93,.055,.055,.25),Be(o,t.rubber,0,-.17,-.05,.095,.24,.12).rotation.x=-.25;let l=Be(o,t.steel,0,-.18,-.25,.1,.25,.15);l.rotation.x=-.15,Be(o,t.black,0,0,.23,.12,.19,.31),Be(o,t.chrome,0,.14,-.12,.05,.09,.18);for(let v=-.4;v>-.8;v-=.07)Be(o,t.chrome,0,.085,v,.12,.015,.025);Be(a,t.steel,0,.03,-.13,.095,.095,.3),Be(a,t.black,0,-.1,-.02,.085,.2,.11).rotation.x=-.15,Be(a,t.chrome,0,.095,-.25,.025,.02,.025);let c=new ke(new Yi(.08,.25,6),new Ft({color:"#ffd789",toneMapped:!1}));c.rotation.x=-Math.PI/2,r.add(c);let u=new ws(new vt().setFromPoints([new O,new O]),new Si({color:"#ffd78c",transparent:!0,opacity:.6}));i.add(u),u.visible=!1;let h=3,d=0,f=0,m=0,x=0,g=0;function p(v){h=v,o.visible=v===1,a.visible=v===2,c.visible=!1,r.visible=v!==3,d=0}return p(3),{get weapon(){return h},get reloading(){return d>0},equip:p,reload(){h!==3&&d===0&&(d=1.5,g++)},shoot(v,y,M=0){if(h===3||d>0||f>0)return!1;f=h===1?.12:.26,m=.065,x++;let b=new O(v.x,v.y+1.35,v.z),E=new O(-Math.sin(y)*Math.cos(M),Math.sin(-M)*.3,-Math.cos(y)*Math.cos(M)).normalize(),R=70,D=null;for(let k of n.walkers){if(k.state==="dormant"||!k.root.visible)continue;let _=new O(k.x,k.root.position.y+(k.model==="disc"||k.model==="crab"?.45:1.05),k.z),I=_.clone().sub(b),z=I.dot(E),V=k.model==="heavy"?.85:.65;z>0&&z<R&&I.addScaledVector(E,-z).length()<V&&Zn(b,_,s,.02)>=.99&&(R=z,D=k)}let T=b.clone().addScaledVector(E,R),w=Zn(b,T,s,.02);T.copy(b).addScaledVector(E,R*w),D&&w>=.99&&n.hit(D,{x:E.x*6,y:2,z:E.z*6});let F=u.geometry.attributes.position;return F.setXYZ(0,b.x,b.y,b.z),F.setXYZ(1,T.x,T.y,T.z),F.needsUpdate=!0,u.geometry.computeBoundingSphere(),!0},update(v){f=Math.max(0,f-v),m=Math.max(0,m-v),d=Math.max(0,d-v),c.position.set(0,.02,h===1?-1.1:-.34),c.visible=m>0,u.visible=m>0,r.rotation.x=d>0?-.7*Math.sin(d/1.5*Math.PI):m>0?.12:0,l.position.y=d>0?-.18-Math.sin(d/1.5*Math.PI)*.22:-.18},snapshot:()=>({weapon:["","rifle","pistol","fists"][h],reloading:d>0,shots:x,reloads:g})}}var bd="neon-meridian-play-v3",Sl=class{constructor(e=null){this.storage=e,this.credits=5e3,this.inventory=[],this.jacket="#486073",this.energy=100,this.bestReaction=null,this.home=!1,this.log=[];try{let t=JSON.parse(e?.getItem(bd)||"null");if(t&&Number.isFinite(t.credits)&&t.credits>=0){this.credits=Math.min(1e6,Math.round(t.credits*100)/100);let n=Yn.flatMap(s=>s.menu||[]);this.inventory=Array.isArray(t.inventory)?t.inventory.slice(0,100).flatMap(s=>{let r=s&&n.find(o=>o.id===s.id);return r&&typeof s.uid=="string"?[{...r,uid:s.uid}]:[]}):[],this.jacket=/^#[0-9a-f]{6}$/i.test(t.jacket)?t.jacket:this.jacket,this.home=!!t.home,this.bestReaction=Number.isFinite(t.bestReaction)?t.bestReaction:null}}catch{}}save(){try{this.storage?.setItem(bd,JSON.stringify({credits:this.credits,inventory:this.inventory,jacket:this.jacket,home:this.home,bestReaction:this.bestReaction}))}catch{}}record(e){this.log.unshift(e),this.log=this.log.slice(0,8),this.save()}spend(e){if(!Number.isFinite(e)||e<0||!Number.isInteger(e))throw new Error("Invalid play-credit amount.");if(this.credits<e)throw new Error("Not enough play credits. Refill them from your phone.");this.credits-=e}buy(e,t){let n=ml[e]?.menu?.find(s=>s.id===t);if(!n)throw new Error("Item unavailable.");if(this.inventory.length>=100)throw new Error("Inventory is full. Eat a meal before ordering more.");return this.spend(n.price),this.inventory.push({...n,uid:globalThis.crypto?.randomUUID?.()||`${Date.now()}-${Math.random()}`}),n.type==="jacket"&&(this.jacket=n.color),this.record(`Purchased ${n.name} \xB7 ${n.price} play credits`),n}eat(e){let t=this.inventory.findIndex(s=>s.uid===e&&s.type==="food");if(t<0)throw new Error("That meal is no longer in your inventory.");let[n]=this.inventory.splice(t,1);return this.energy=Math.min(100,this.energy+35),this.record(`Enjoyed ${n.name}`),n}equip(e){let t=this.inventory.find(n=>n.uid===e&&n.type==="jacket");if(!t)throw new Error("Choose a jacket you own.");this.jacket=t.color,this.record("Equipped "+t.name)}refill(){this.credits=Math.max(this.credits,5e3),this.record("Fictional play credits refilled. No money or account connection.")}};var Ui=i=>String(i).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Ut=(i,e,t="")=>`<button data-game="${e}" data-value="${Ui(t)}">${i}</button>`;function Sd(i,{world:e,car:t,release:n,toast:s,seat:r,stand:o,dance:a,rest:l,equip:c,spawn:u,drive:h,waypoint:d}){let f=document.getElementById("venue-dialog"),m=document.getElementById("phone-dialog"),x=null,g=null,p=null,v=[],y=null,M=!1,b=0,E=0,R=null,D=Z=>document.getElementById(Z),T=()=>`<div class="play-wallet"><b>${i.credits.toLocaleString()} PC</b><span>Fictional play credits \xB7 separate from your trading account</span></div>`,w=()=>`<h3>Your inventory</h3>${i.inventory.length?i.inventory.map(Z=>`<div class="menu-item"><span>${Ui(Z.name)}</span>${Z.type==="food"?Ut("Eat / drink","eat",Z.uid):Z.type==="jacket"?Ut("Wear","equip",Z.uid):"<small>Owned collectible</small>"}</div>`).join(""):"<p>No items yet. Order food or browse a shop.</p>"}`;function F(){v.forEach(clearTimeout),v=[],g=null,p=null}function k(Z){n(),Z.open||Z.showModal()}function _(){return`<span class="micro">MERIDIAN / POCKET OS</span><h2>Your city. Your time.</h2>${T()}<div class="game-grid">${Ut("Summon a car nearby","spawn")}${Ut(t.driving?"Park & leave car":"Enter nearby car","drive")}${Ut("Stand / stop dancing","stand")}${Ut("Refill free play credits","refill")}</div><p class="fine-print">WASD drive \xB7 Space brake \xB7 V enter / exit. Cars appear in a clear road space near you. Park before getting out. Vehicle condition: ${t.health}%.</p>${w()}<h3>Choose a destination</h3><div class="game-grid">${Yn.map(Z=>Ut(Ui(Z.name),"waypoint",Z.id)).join("")}</div><h3>Activity</h3><p class="fine-print">${i.log.map(Ui).join("<br>")||"Explore, meet the residents, and make yourself at home."}</p>`}function I(){let Z=x,ie="";return Z.menu&&(ie=`<div class="menu-list">${Z.menu.map(G=>`<div class="menu-item"><div><b>${Ui(G.name)}</b><small>${G.price} play credits</small></div>${Ut(G.type==="food"?"Order":"Buy","buy",G.id)}</div>`).join("")}</div>`),gl(Z)?ie+=`<div class="game-grid">${Ut("Sit at an available table","sit")}${Ut("Stand up","stand")}</div>${w()}`:Z.kind==="club"?ie=`<p>Humans, service bots, and night-shift engineers share the floor. Choose the original 132 BPM club mix or play an audio file from your PC. Files stay in your browser.</p><div class="game-grid">${Ut("Join the dance floor","dance")}${Ut(M?"Mute music":"Enable club music","music")}</div><label>Music volume <input id="music-volume" type="range" min="0" max="100" value="${Math.round(J*100)}"></label><label>Play your own music file <input id="club-track" type="file" accept="audio/*"></label><p>${Ui(W||"Original Meridian bass-house mix")}</p>`:Z.kind==="arcade"?ie=`<div class="game-grid">${Ut("Start reflex test","reaction")}${Ut("Start memory challenge","memory")}</div><div id="arcade-stage"><p>Reflex: wait for green, then tap. Memory: watch four colors, then repeat the sequence. Free to play.</p></div><p>Best reflex: ${i.bestReaction?i.bestReaction+" ms":"\u2014"}</p>`:Z.kind==="repair"?ie=`<p>Patch Bay checks the chassis, replaces damaged panels, and restores your summoned vehicle.</p><p>Vehicle condition: <b>${t.health}%</b></p>${Ut("Repair car \xB7 80 play credits","repair")}`:Z.kind==="home"?ie=`<p>A quiet apartment above the city. Rest on the bed or change into an outfit you own.</p><div class="game-grid">${Ut("Rest and restore energy","rest")}${Ut("Stand up","stand")}</div><p>Energy: ${Math.round(i.energy)}%</p>${w()}`:ie+=w(),`<span class="micro">MERIDIAN / ${Ui(Z.kind.toUpperCase())}</span><h2>${Ui(Z.name)}</h2>${T()}${ie}`}function z(){f.open&&(D("venue-content").innerHTML=I()),m.open&&(D("phone-content").innerHTML=_()),V()}function V(){let Z=D("music-volume");Z&&(Z.oninput=()=>{J=Number(Z.value)/100});let ie=D("club-track");ie&&(ie.onchange=async()=>{let G=ie.files[0];if(G)try{y||await N(),A&&(A.pause(),A.removeAttribute("src")),L&&URL.revokeObjectURL(L),L=URL.createObjectURL(G),A=new window.Audio(L),A.loop=!0,W=G.name,M=!0,await y.resume(),await A.play(),z()}catch(he){s("Could not play that file: "+he.message)}})}let J=.72,A=null,L=null,W="";async function N(){if(M=!M,M){let Z=window.AudioContext||window.webkitAudioContext;if(!Z)throw M=!1,new Error("This browser does not support synthesized music.");if(!y){y=new Z,y.master=y.createGain(),y.master.gain.value=0;let ie=y.createDynamicsCompressor();ie.threshold.value=-8,ie.ratio.value=12,y.master.connect(ie),ie.connect(y.destination)}await y.resume(),E=y.currentTime}z()}function oe(Z,ie,G,he,P){let Ue=y.createOscillator(),se=y.createGain();Ue.type=he,Ue.frequency.setValueAtTime(Z,ie),se.gain.setValueAtTime(.001,ie),se.gain.exponentialRampToValueAtTime(P,ie+.012),se.gain.exponentialRampToValueAtTime(.001,ie+G),Ue.connect(se),se.connect(y.master),Ue.start(ie),Ue.stop(ie+G+.02),Ue.onended=()=>{Ue.disconnect(),se.disconnect()}}function j(Z,ie=!1){let G=ie?.05:.14,he=y.createBuffer(1,Math.ceil(y.sampleRate*G),y.sampleRate),P=he.getChannelData(0);for(let ve=0;ve<P.length;ve++)P[ve]=(Math.random()*2-1)*(1-ve/P.length);let Ue=y.createBufferSource(),se=y.createBiquadFilter(),fe=y.createGain();Ue.buffer=he,se.type="highpass",se.frequency.value=ie?7e3:1300,fe.gain.setValueAtTime(ie?.12:.25,Z),fe.gain.exponentialRampToValueAtTime(.001,Z+G),Ue.connect(se),se.connect(fe),fe.connect(y.master),Ue.start(Z),Ue.onended=()=>{Ue.disconnect(),se.disconnect(),fe.disconnect()}}function ne(Z){R=Z;let ie=M&&Z==="club"&&!document.hidden;if(A&&(A.volume=ie?J:0,ie&&A.paused&&A.play().catch(()=>{}),!ie&&!A.paused&&A.pause()),!!y){if(y.master.gain.setTargetAtTime(ie&&!A?J*.85:0,y.currentTime,.15),!ie||A){E=y.currentTime;return}for(;E<y.currentTime+.08;){let G=Math.max(E,y.currentTime),he=[55,55,82.41,55,65.41,55,73.42,82.41];if(b%2===0){let P=y.createOscillator(),Ue=y.createGain();P.frequency.setValueAtTime(155,G),P.frequency.exponentialRampToValueAtTime(42,G+.12),Ue.gain.setValueAtTime(.8,G),Ue.gain.exponentialRampToValueAtTime(.001,G+.23),P.connect(Ue),Ue.connect(y.master),P.start(G),P.stop(G+.25),P.onended=()=>{P.disconnect(),Ue.disconnect()}}b%4===2&&j(G),j(G,!0),(b%2===1||b%8===4)&&(oe(he[b%8],G+.02,.16,"sawtooth",.19),oe(he[b%8]/2,G,.16,"sine",.3)),b%8===7&&(oe(329.63,G,.1,"triangle",.16),oe(392,G+.08,.1,"triangle",.13)),b++,E=G+60/132/2}}}function K(){F(),D("arcade-stage").innerHTML=""}function Q(){K(),g={ready:!1,started:0},D("arcade-stage").innerHTML=Ut("Wait for green\u2026","tap"),v.push(setTimeout(()=>{if(!g||!f.open)return;g.ready=!0,g.started=performance.now();let Z=D("arcade-stage").querySelector("button");Z.textContent="NOW \u2014 TAP!",Z.classList.add("ready")},1200+Math.random()*2e3))}function X(){K(),p={sequence:Array.from({length:4},()=>Math.floor(Math.random()*4)),input:[],ready:!1},D("arcade-stage").innerHTML='<p id="memory-status">Watch the sequence\u2026</p><div class="memory-pads">'+["CYAN","PINK","GOLD","LIME"].map((Z,ie)=>Ut(Z,"memory-tap",ie)).join("")+"</div>",p.sequence.forEach((Z,ie)=>{v.push(setTimeout(()=>{let G=D("arcade-stage").querySelectorAll("button")[Z];G.classList.add("lit"),v.push(setTimeout(()=>G.classList.remove("lit"),400))},500+ie*700))}),v.push(setTimeout(()=>{p&&(p.ready=!0,D("memory-status").textContent="Your turn \u2014 repeat the four colors.")},3500))}async function ye(Z){let ie=Z.target.closest("[data-game]");if(!ie)return;let G=ie.dataset.game,he=ie.dataset.value;try{if(G==="buy"){let P=i.buy(x.id,he);c(),s("Purchased "+P.name+". Find it in your inventory."),z()}else if(G==="eat"){let P=i.eat(he),Ue=e.seats.find(se=>se.occupied==="player");Ue&&(Ue.plate.visible=!0,Ue.plate.children[1].material.color.set(P.color||"#e9b75a")),s("Enjoying "+P.name+"."),z()}else if(G==="equip")i.equip(he),c(),s("Outfit updated."),z();else if(G==="sit")r(x.id),f.close();else if(G==="stand")o(),f.close(),m.close();else if(G==="dance")a(x.id),f.close();else if(G==="music")await N();else if(G==="reaction")Q();else if(G==="tap"){if(!g)return;if(!g.ready)F(),D("arcade-stage").textContent="Too soon! Start again and wait for green.";else{let P=Math.round(performance.now()-g.started);i.bestReaction=Math.min(P,i.bestReaction||1/0),i.record(`Reflex test: ${P} ms`),F(),D("arcade-stage").textContent=`${P} ms \xB7 Best ${i.bestReaction} ms`}}else if(G==="memory")X();else if(G==="memory-tap"){if(!p?.ready)return;p.input.push(Number(he)),p.sequence[p.input.length-1]!==Number(he)?(F(),D("arcade-stage").textContent="Sequence missed. Start again to try a new pattern."):p.input.length===4?(i.record("Completed a memory challenge"),F(),D("arcade-stage").textContent="Perfect sequence. All four colors matched!"):D("memory-status").textContent=p.input.length+" / 4 matched"}else if(G==="repair"){if(!t.active)throw new Error("Summon a car from your phone first.");if(t.health===100)throw new Error("Your car is already in perfect condition.");i.spend(80),t.health=100,i.record("Patch Bay restored your car"),z(),s("Vehicle restored to 100%.")}else G==="rest"?(l(x.id),i.energy=100,i.home=!0,i.record("Rested at "+x.name),f.close()):G==="spawn"?(u(),m.close()):G==="drive"?(h(),m.close()):G==="refill"?(i.refill(),z()):G==="waypoint"&&(d(he),m.close())}catch(P){s(P.message)}}return f.addEventListener("click",ye),m.addEventListener("click",ye),f.addEventListener("close",F),{open(Z){if(x=ml[Z],!!x){if(x.kind==="casino"){s("Walk to a casino table or slot cabinet and press E to play in the room.");return}F(),k(f),z()}},phone(){k(m),z()},update(Z){ne(Z),D("play-credits").textContent=i.credits.toLocaleString()+" PC"},snapshot:()=>({track:W,trackPlaying:!!A&&!A.paused&&A.readyState>=2,trackTime:A?.currentTime||0,trackError:A?.error?.message||null,volume:J,venue:f.open?x?.id:null,music:M,room:R,credits:i.credits,inventory:i.inventory.map(Z=>({id:Z.id,type:Z.type})),energy:i.energy})}}var Ix=18,Px=9.4,Lx=1/120,eh=(i,e,t)=>Math.max(e,Math.min(t,i)),Tl=class{constructor(e=3,t=0,n=33){this.x=e,this.y=t,this.z=n,this.vx=0,this.vy=0,this.vz=0,this.grounded=!0,this.support=null,this.knockdown=0,this.invulnerable=0,this.impacts=0,this.jumps=0,this.fall=0,this.airTime=0,this.jumpBuffer=0}jump(){this.jumpBuffer=.14}advance(e,t,n){let s=eh(e,0,.1);for(;s>1e-8;){let r=Math.min(Lx,s);n.advanceTraffic?.(r),this.step(r,t,n),s-=r}}step(e,t,{solids:n=[],vehicles:s=[],groundHeight:r=()=>0,ceilingHeight:o=()=>1/0}){this.invulnerable=Math.max(0,this.invulnerable-e),this.knockdown=Math.max(0,this.knockdown-e),this.jumpBuffer=Math.max(0,this.jumpBuffer-e);let a=s.find(x=>x.id===this.support&&!x.flying);if(a&&this.grounded&&!a.wrapped){let x=Di(this,a.x-a.previousX,a.z-a.previousZ,n);this.x=x.x,this.z=x.z}if(this.jumpBuffer>0&&this.grounded&&this.knockdown===0&&(this.vy=Px,this.grounded=!1,this.support=null,this.jumpBuffer=0,this.jumps++),this.knockdown>0){let x=Math.exp(-e*(this.grounded?3.5:1.2));this.vx*=x,this.vz*=x}else{let x=1-Math.exp(-e*(this.grounded?22:8));this.vx+=(t.x-this.vx)*x,this.vz+=(t.z-this.vz)*x}let c=this.y,u=Di(this,this.vx*e,this.vz*e,n);this.x=eh(u.x,Tn.minX,Tn.maxX),this.z=eh(u.z,Tn.minZ,Tn.maxZ),this.vy-=Ix*e,this.y+=this.vy*e;let h=o(this.x,this.z,c)-1.94;this.y>h&&(this.y=h,this.vy=Math.min(0,this.vy));let d=r(this.x,this.z,c),f=null;for(let x of s){if(x.flying||x.active===!1||!qs(x,this.x,this.z,.36))continue;let g=Qc(x,this.x,this.z),p=x.cabinHalfLength!==void 0&&Math.abs(g.z)>x.cabinHalfLength?x.hoodHeight:x.roof;if(c>=p-.07&&this.vy<=0){d=Math.max(d,p),f=x.id;continue}if(this.y>=p-.01)continue;let v={minX:-x.halfWidth,maxX:x.halfWidth,minZ:-x.halfLength,maxZ:x.halfLength},M=[{d:Math.abs(g.x-(v.minX-.36-.02)),x:v.minX-.36-.02,z:g.z},{d:Math.abs(g.x-(v.maxX+.36+.02)),x:v.maxX+.36+.02,z:g.z},{d:Math.abs(g.z-(v.minZ-.36-.02)),x:g.x,z:v.minZ-.36-.02},{d:Math.abs(g.z-(v.maxZ+.36+.02)),x:g.x,z:v.maxZ+.36+.02}].sort((T,w)=>T.d-w.d)[0],b=x.angle||0,E=x.x+Math.cos(b)*M.x+Math.sin(b)*M.z,R=x.z-Math.sin(b)*M.x+Math.cos(b)*M.z,D=Di(this,E-this.x,R-this.z,n,.22);if(this.x=D.x,this.z=D.z,Math.hypot(x.vx||0,x.vz||0)>1&&this.invulnerable===0){let T=g.x>=0?1:-1;this.y=Math.max(this.y,d),this.vx=Math.cos(x.angle||0)*T*5.8+(x.vx||0)*1.15,this.vz=-Math.sin(x.angle||0)*T*5.8+(x.vz||0)*1.15,this.vy=3.2,this.knockdown=2.15,this.invulnerable=3.15,this.impacts++,this.grounded=!1,this.support=null}}this.y<=d&&this.vy<=0?(this.y=d,this.vy=0,this.grounded=!0,this.support=f,this.airTime=0):(this.grounded=!1,this.support=null,this.airTime+=e);let m=this.knockdown>.55?1:this.knockdown/.55;this.fall+=(m-this.fall)*(1-Math.exp(-e*18)),this.knockdown===0&&this.fall<.002&&(this.fall=0)}snapshot(){return{height:this.y,grounded:this.grounded,support:this.support,verticalSpeed:this.vy,knockdown:this.knockdown,fall:this.fall,impacts:this.impacts,jumps:this.jumps}}};var th="4.0.0";function Td(i){if(i.body.dataset.citySchema!=="5")throw new Error("The page and city script are from different app versions. Stop the app, extract the complete new ZIP into a new folder, copy your .env files and data folder, restart launch.bat, then press Ctrl+F5.");let t=["world","loading","loading-message","load-progress","enter-city","hud","minimap","quality","touch-jump","motion-state","terminal-dialog","venue-dialog","phone-dialog","open-phone","play-credits"].filter(n=>!i.getElementById(n));if(t.length)throw new Error("City page is incomplete (missing "+t.join(", ")+"). Re-extract the complete app ZIP and restart.")}function Ed(i,e){let t=e instanceof Error?`${e.name}: ${e.message}`:String(e);return`City ${th}
Step: ${i}
${t.slice(0,700)}`}function nh(i,e,t,n,s=1){let r=Math.min(s,i==="high"?1.5:i==="balanced"?1.15:.8);return Math.min(r,(e?1280:2560)/Math.max(1,t,n))}var tt=i=>document.getElementById(i),fi=i=>i==null||!Number.isFinite(Number(i))?"\u2014":new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",maximumFractionDigits:0}).format(i),Ys=i=>i==null||!Number.isFinite(Number(i))?"\u2014":"$"+Number(i).toFixed(2),$n=i=>i==null||!Number.isFinite(Number(i))?"\u2014":(Number(i)*100).toFixed(2)+"%",Bn=i=>String(i??"\u2014").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Dx={aegis:"Aegis",sentinel:"Sentinel",vector:"Vector",bank:"Central Bank"};function wd(i){let e=null,t=null,n="historical",s=!1,r="aegis",o,a=document.querySelector('meta[name="neon-token"]').content;async function l(y,M=!1){let b=await fetch(y,{method:M?"POST":"GET",headers:M?{"X-Neon-Token":a}:{},signal:AbortSignal.timeout(15e3)}),E=await b.json();if(!b.ok)throw new Error(E.error||"Request failed");return E}function c(){return t?.connected&&!s}function u(y){let M=y==="bank"?"aegis":y,b=n==="paper"&&M==="aegis",E=e?.candidates[M],R=c()?t.account:null,D=b?c()?t.orders:[]:E?[...E.trades].reverse():[],T=b?c()?t.signal:null:e?.signals[M],w=c()?t.portfolio:null,F=b?(w?.equity||[]).map((k,_)=>({date:new Date(w.timestamp[_]*1e3).toISOString().slice(0,10),value:k})).filter(k=>k.value>0):(E?.curve||[]).map(k=>({date:k.date,value:k.equity}));return{id:y,strategy:M,live:b,r:E,a:R,trades:D,signal:T,curve:F,title:Dx[y],label:b?c()?"ALPACA PAPER / "+t.profile:"PAPER / NO VERIFIED CONNECTION":"HISTORICAL RESEARCH / 2018\u2013AUG 2025",equity:b?R?.equity:E?.metrics.final_equity,profit:b?R?Number(R.equity)-Number(R.last_equity):null:E?.metrics.net_profit,stats:b?[["ACCOUNT EQUITY",fi(R?.equity)],["SINCE PRIOR CLOSE",R?fi(Number(R.equity)-Number(R.last_equity)):"\u2014"],["OBSERVED DRAWDOWN",c()?$n(t.drawdown):"\u2014"],["LATEST IEX TRADE",c()?Ys(t.price):"\u2014"]]:[["MODEL EQUITY",fi(E?.metrics.final_equity)],["NET PROFIT",fi(E?.metrics.net_profit)],["CAGR",$n(E?.metrics.cagr)],["MAX DRAWDOWN",$n(E?.metrics.max_drawdown)]]}}function h(y,M,b,E,R,D,{labels:T=!0}={}){y.strokeStyle="#28404c",y.lineWidth=1;for(let z=0;z<4;z++)y.beginPath(),y.moveTo(b,E+z*D/3),y.lineTo(b+R,E+z*D/3),y.stroke();if(!M.length){y.fillStyle="#8aa4af",y.font="24px monospace",y.fillText("No verified account curve",b+20,E+D/2);return}let w=Math.min(...M.map(z=>z.value))*.98,F=Math.max(...M.map(z=>z.value))*1.02,k=z=>b+z/Math.max(1,M.length-1)*R,_=z=>E+D-(z-w)/Math.max(1,F-w)*D;y.beginPath(),M.forEach((z,V)=>V?y.lineTo(k(V),_(z.value)):y.moveTo(k(V),_(z.value))),y.strokeStyle="#e5bd86",y.lineWidth=3,y.stroke(),y.lineTo(b+R,E+D),y.lineTo(b,E+D),y.closePath();let I=y.createLinearGradient(0,E,0,E+D);I.addColorStop(0,"#e5bd862a"),I.addColorStop(1,"#e5bd8600"),y.fillStyle=I,y.fill(),T&&(y.fillStyle="#8ca7b2",y.font="18px monospace",y.fillText(M[0].date,b,E+D+30),y.textAlign="right",y.fillText(M.at(-1).date,b+R,E+D+30),y.textAlign="left")}function d(y){let M=u(y.id),b=y.canvas.getContext("2d"),E=1280,R=720;if(b.fillStyle="#07141e",b.fillRect(0,0,E,R),b.fillStyle="#0e2632",b.fillRect(0,0,E,104),b.fillStyle="#b9dadb",b.font="22px monospace",b.fillText("NQ / "+M.title.toUpperCase(),42,44),b.fillStyle="#8aa6b1",b.font="17px monospace",b.fillText(M.label,42,79),b.fillStyle="#dfb781",b.fillRect(E-170,34,120,3),b.fillStyle="#9bb8c1",b.font="14px monospace",b.fillText("MERIDIAN / 04",E-190,72),!e){b.fillText("Loading verified research\u2026",45,180),y.texture.needsUpdate=!0;return}if(y.kind==="overview"||y.kind==="desk")b.fillStyle="#a2bbc1",b.font="20px monospace",b.fillText(M.live?"PAPER ACCOUNT EQUITY":"MODEL PORTFOLIO EQUITY",44,154),b.fillStyle="#e2ece8",b.font="72px sans-serif",b.fillText(fi(M.equity),40,236),b.fillStyle="#83cfc4",b.font="24px monospace",b.fillText((M.live?"SINCE PRIOR CLOSE  ":"NET PROFIT  ")+fi(M.profit),48,282),h(b,M.curve,48,330,1180,230),M.stats.slice(2).forEach(([D,T],w)=>{b.fillStyle="#829ea7",b.font="16px monospace",b.fillText(D,48+w*420,644),b.fillStyle="#d9e4df",b.font="30px monospace",b.fillText(T,48+w*420,685)});else if(y.kind==="triggers"){b.fillStyle="#e0ece9",b.font="38px sans-serif",b.fillText("Signal monitor",44,166);let D=M.signal;D?[["200-SESSION TREND",D.trend_pass?"PASS / ABOVE MEAN":"OFF / BELOW MEAN"],["252-SESSION MOMENTUM",$n(D.momentum252)],["63-SESSION VOLATILITY",$n(D.volatility63)],["TARGET ALLOCATION",$n(D.target_weight)],["COMPLETED SESSION",D.as_of]].forEach(([w,F],k)=>{let _=246+k*76;b.fillStyle="#809ba7",b.font="21px monospace",b.fillText(w,46,_),b.fillStyle="#9bded5",b.font="26px monospace",b.textAlign="right",b.fillText(F,1225,_),b.textAlign="left",b.fillStyle="#1c333e",b.fillRect(44,_+22,1185,1)}):(b.fillStyle="#a4bbc2",b.font="24px monospace",b.fillText("No verified current signal",44,240)),b.fillStyle="#dfb781",b.font="17px monospace",b.fillText("COMPLETED CLOSES / DAILY SPY / NO LEVERAGE",44,688)}else b.fillStyle="#e0ece9",b.font="38px sans-serif",b.fillText(M.live?"Broker orders":"Historical transactions",44,165),b.fillStyle="#8ea8b2",b.font="17px monospace",b.fillText(M.live?"SUBMITTED \u2260 FILLED / LAST 100 ORDERS":"ADJUSTED UNITS / MODELED FILLS / NOT BROKER ORDERS",44,205),M.trades.length||(b.font="24px monospace",b.fillText("No verified orders to display",44,300)),M.trades.slice(0,6).forEach((D,T)=>{let w=270+T*62;b.font="23px monospace",b.fillStyle="#9db4bd",b.fillText(M.live?(D.submitted_at||"").slice(0,10):D.date,44,w),b.fillStyle=D.side==="buy"?"#8bd2be":"#dd9e9e",b.fillText((D.side||"").toUpperCase(),300,w),b.fillStyle="#dfebe5",b.fillText(M.live?String(D.filled_qty)+" filled":Number(D.units).toFixed(3)+" units",470,w),b.textAlign="right",b.fillText(M.live?String(D.status):Ys(D.price),1230,w),b.textAlign="left",b.fillStyle="#1c333e",b.fillRect(44,w+23,1185,1)}),b.fillStyle="#dfb781",b.font="17px monospace",b.fillText("APPROACH THE CONSOLE / PRESS E FOR THE FULL VIEW",44,688);y.texture.needsUpdate=!0}function f(){let y=u("aegis");tt("data-label").textContent=n==="historical"?"HISTORICAL MODEL \xB7 2018\u2013AUG 2025":c()?"ALPACA PAPER \xB7 "+new Date(t.updated).toLocaleTimeString():"PAPER \xB7 "+(s?"CONNECTION LOST":"DISCONNECTED"),tt("paper-state").textContent=s?"PAPER ARM STATE UNKNOWN":t?.armed?"PAPER EXECUTION ARMED":"PAPER EXECUTION PAUSED",tt("balance-label").textContent=y.live?"ALPACA / ACCOUNT EQUITY":"AEGIS / MODEL EQUITY",tt("city-equity").textContent=fi(y.equity),tt("city-profit").textContent=(y.live?"Since prior close ":"Historical net profit ")+fi(y.profit),tt("profile-name").textContent=t?.profile||"\u2014",tt("config-name").textContent=t?.config_source||"\u2014",tt("history-mode").classList.toggle("selected",n==="historical"),tt("paper-mode").classList.toggle("selected",n==="paper")}function m(){let y=u(r);tt("terminal-context").textContent=y.title.toUpperCase()+" / OPERATIONS TERMINAL",tt("terminal-title").textContent=y.id==="bank"?"The capital reserve.":y.title+" \xB7 the work behind the lights.",tt("terminal-banner").textContent=y.label+(y.live?c()?" \xB7 Updated "+new Date(t.updated).toLocaleString():" \xB7 No current values are being inferred from historical results.":" \xB7 $100,000 initial capital \xB7 10 bps per side \xB7 Historical profit is not guaranteed future profit."),tt("terminal-metrics").innerHTML=y.stats.map(([R,D])=>`<div><small>${Bn(R)}</small><b>${Bn(D)}</b></div>`).join("");let M=tt("terminal-chart"),b=M.getContext("2d");b.clearRect(0,0,900,280),h(b,y.curve,10,10,880,225),tt("chart-source").textContent=y.live?"Broker-reported account equity; deposits and withdrawals affect account changes.":"Fixed held-out evaluation. Aegis underperformed passive SPY return and Sharpe; see the full dashboard for comparisons.";let E=y.signal;tt("terminal-signals").innerHTML=E?[["Completed signal session",E.as_of],["SPY adjusted close",Ys(E.close)],["200-session mean",Ys(E.sma200)],["Trend filter",E.trend_pass?"PASS":"OFF"],["252-session momentum",$n(E.momentum252)],["63-session volatility",$n(E.volatility63)],["Target allocation",$n(E.target_weight)]].map(([R,D])=>`<div class="signal-line"><span>${Bn(R)}</span><span>${Bn(D)}</span></div>`).join(""):"<p>No verified current signal data.</p>",tt("terminal-trades").innerHTML=y.trades.length?y.trades.slice(0,35).map(R=>`<div class="trade-row"><span>${Bn(y.live?(R.submitted_at||"").slice(0,10):R.date)}<small>${y.live?Bn(R.status):"Adjusted historical fill"}</small></span><span class="${R.side==="buy"?"positive":"negative"}">${Bn(R.side?.toUpperCase())}</span><span>${y.live?Bn(R.filled_qty)+" filled":Number(R.units).toFixed(3)+" units"}<small>${Bn(y.live?Ys(R.filled_avg_price):Ys(R.price))}</small></span></div>`).join(""):"<p>No verified account orders.</p>",tt("terminal-export").hidden=y.live,tt("terminal-export").href="/api/export/"+y.strategy,tt("terminal-paper-status").textContent=s?"App connection lost. Arm state cannot be confirmed.":t?.status||"Waiting for account status",tt("terminal-profile").textContent=`Profile ${t?.profile||"\u2014"} \xB7 ${t?.config_source||"\u2014"} \xB7 Only Aegis executes paper orders.`,tt("arm-account").disabled=!c()||!t.checks_passed||!t.eligible||t.armed,tt("pause-account").disabled=!t?.armed,tt("terminal-events").innerHTML=(t?.events||[]).slice(0,8).map(R=>`<div>${Bn(R.time)} \xB7 ${Bn(R.message)}</div>`).join("")}function x(){f(),i.forEach(d),tt("terminal-dialog").open&&m()}function g(y){clearTimeout(o),tt("toast").textContent=y,tt("toast").hidden=!1,o=setTimeout(()=>{tt("toast").hidden=!0},6e3)}async function p(){try{t=await l("/api/paper"),s=!1}catch{s=!0}x()}async function v(y){try{t=await l("/api/paper/"+y,!0),s=!1,x(),g(y==="refresh"?"Refresh requested. Waiting for broker validation.":y==="pause"?"New submissions paused. Existing broker orders and positions remain active.":"Aegis paper submissions enabled."),y==="refresh"&&setTimeout(p,2e3)}catch(M){g(M.message)}}return tt("history-mode").onclick=()=>{n="historical",x()},tt("paper-mode").onclick=()=>{n="paper",x()},tt("refresh-account").onclick=()=>v("refresh"),tt("pause-account").onclick=()=>v("pause"),tt("arm-account").onclick=()=>{tt("arm-review").textContent=`Profile: ${t.profile}. File: ${t.config_source}. Account equity: ${fi(t.account?.equity)}. Target allocation: ${$n(t.signal?.target_weight)}.`,tt("arm-dialog").showModal()},tt("confirm-arm").onclick=()=>{tt("arm-dialog").close(),v("arm")},{async init(){e=await l("/api/research");try{t=await l("/api/paper")}catch{s=!0}x(),setInterval(p,15e3)},toast:g,openTerminal(y){r=y,m(),tt("terminal-dialog").showModal()},get state(){return{mode:n,connected:!!c(),profile:t?.profile,armed:t?.armed||!1}}}}var Te=i=>document.getElementById(i),Kt=Te("world"),kn=new URLSearchParams(location.search).get("graphics")==="safe",Et,En="checking app files",El=!1;function Ad(i,e){if(Te("loading").hidden=!1,Te("hud")&&(Te("hud").hidden=!0),Te("loading-message").textContent=i,Te("loading-message").style.maxWidth="480px",Te("loading-message").style.fontSize="12px",Te("loading-message").style.letterSpacing="0",Te("enter-city").hidden=!0,Te("startup-recovery")&&(Te("startup-recovery").hidden=!1),e){let t=Ed(En,e);Te("startup-detail")?(Te("startup-detail").textContent=t,Te("startup-diagnostics").hidden=!1):Te("loading-message").textContent+=" "+t}}function wl(i){El=!0,console.error("City startup failed at "+En,i),Ad("The city stopped while "+En+". Read the details below. Your trading controls remain available in the classic dashboard.",i)}try{Td(document),En="starting WebGL 2",Et=new sl({canvas:Kt,antialias:!kn,powerPreference:kn?"default":"high-performance",alpha:!1}),Kt.addEventListener("webglcontextlost",i=>{i.preventDefault(),El=!0,Ad("The graphics context was lost. Try reduced graphics below, or open the classic dashboard. This does not pause the trading engine.",new Error("WebGL context lost during "+En))})}catch(i){wl(i)}Et&&Ux().catch(wl);async function Ux(){Te("load-progress").style.width="15%",Et.outputColorSpace=At,Et.toneMapping=Ps,Et.toneMappingExposure=1.15,Et.shadowMap.type=ta;let i=new qi,e=new Ot(62,innerWidth/innerHeight,.12,650);if(En="creating reflections",!kn){let H=new Bs(Et),me=new hl;try{i.environment=H.fromScene(me,.05).texture,i.environmentIntensity=.35}finally{me.dispose(),H.dispose()}}await new Promise(H=>requestAnimationFrame(H)),En="building the district";let t=vd(i);Te("load-progress").style.width="55%";let n;try{n=localStorage}catch{}let s=new Sl(n),r=t.materials.jacket.clone();r.color.set(s.jacket),t.casino.bind(s);let o=Ii(t.materials,{jacket:r});i.add(o.root),o.root.position.set(-10,.23,33);let a=new Ml,l=Jc(t.materials,"#a9d957","hyper");l.root.visible=!1,i.add(l.root);let c=Pi(i,[l]),u=0,h=0,d=null,f=0,m=new Tl(-10,t.groundHeight(-10,33),33),x=Pi(i,[o]),g=0,p=Md(i,o,t.materials,t.crowd,t.solids);t.services.bind(s,t.crowd);let v=null,y=null,M=null;function b(){v||kn||(v=new al(Et),v.addPass(new ll(i,e)),y=new Gs(new be(1,1),.22,.45,1.2),v.addPass(y),v.addPass(new cl),M=new Hs(Ju),v.addPass(M))}En="loading trading displays";let E=wd(t.screens);await E.init(),Te("load-progress").style.width="90%";let R=kn?"low":Nx("neon-city-quality","balanced"),D=!1,T=0,w=.09,F=7.2,k=!0,_=null,I=null,z=!matchMedia("(prefers-reduced-motion: reduce)").matches,V=0,J=performance.now(),A=0,L=0,W=60,N=!1,oe=!1,j=new Set,ne={x:0,z:0},K={active:!1,x:0,y:0,pointer:null},Q=!1,X=t.interactions.find(H=>H.id==="aegis"&&H.type==="door"),ye=Te("minimap"),Z=ye.getContext("2d");function ie(H,me=!0){R=kn?"low":["high","balanced","low"].includes(H)?H:"balanced",Et.setPixelRatio(nh(R,kn,innerWidth,innerHeight,devicePixelRatio||1)),Et.shadowMap.enabled=R==="high",Et.shadowMap.needsUpdate=!0,R!=="low"&&b(),y&&(y.strength=R==="high"?.32:.2),Te("quality").value=R,G(),me&&!kn&&Fx("neon-city-quality",R)}function G(){e.aspect=innerWidth/innerHeight,e.updateProjectionMatrix(),Et.setPixelRatio(nh(R,kn,innerWidth,innerHeight,devicePixelRatio||1)),Et.setSize(innerWidth,innerHeight,!1),v&&(v.setPixelRatio(Et.getPixelRatio()),v.setSize(innerWidth,innerHeight),M.uniforms.resolution.value.set(1/(innerWidth*Et.getPixelRatio()),1/(innerHeight*Et.getPixelRatio())))}En="configuring graphics",ie(R,!1),addEventListener("resize",()=>{try{G()}catch(H){wl(H)}}),kn&&(Te("quality").disabled=!0,Te("performance-note").hidden=!1,Te("performance-note").textContent="Reduced-graphics startup active. Open the normal city URL to restore effects."),En="connecting city controls",Te("ambient-animation").checked=z;let he=()=>!!document.querySelector("dialog[open]");function P(){j.clear(),ne.x=ne.z=0,K.active=!1,Q=!1,m.jumpBuffer=0,document.pointerLockElement===Kt&&document.exitPointerLock()}function Ue(H){P(),Te(H).showModal()}document.querySelectorAll("[data-close]").forEach(H=>H.addEventListener("click",()=>H.closest("dialog").close())),document.querySelectorAll("dialog").forEach(H=>H.addEventListener("close",()=>{j.clear(),Kt.focus({preventScroll:!0})})),Te("open-help").onclick=()=>Ue("help-dialog"),Te("open-map").onclick=()=>Ue("map-dialog"),Te("quality").onchange=()=>{N=!0,Te("performance-note").hidden=!0,ie(Te("quality").value)},Te("ambient-animation").onchange=()=>{z=Te("ambient-animation").checked},Te("capture-mouse").onclick=async()=>{Te("help-dialog").close();try{await Kt.requestPointerLock()}catch{E.toast("Mouse capture is unavailable. Drag the scene to look around.")}},Te("day-toggle").onclick=()=>{k=!k,t.setDay(k?"night":"day"),Te("day-toggle").innerHTML=k?"\u263E <span>Night</span>":"\u2600 <span>Day</span>",Et.toneMappingExposure=k?1.15:1};let se=document.querySelector("#map-dialog .destinations");for(let H of Yn){let me=se.querySelector(`[data-destination="${H.id}"]`);me&&me.remove();let le=document.createElement("button");le.dataset.destination=H.id,le.textContent=H.name+" / "+H.kind+" \u2192",se.append(le)}function fe(H){X=t.interactions.find(me=>me.id===H&&me.type==="door"),X&&(Te("objective-title").textContent="Destination: "+X.name,Te("objective-detail").textContent="Follow the map to the illuminated entrance.",Te("map-dialog").close(),E.toast("Waypoint set: "+X.name))}document.querySelectorAll("[data-destination]").forEach(H=>H.onclick=()=>fe(H.dataset.destination));function ve(H){m.x=H.x,m.z=H.z,m.y=H.y??t.groundHeight(H.x,H.z),m.vx=m.vy=m.vz=0,m.grounded=!0,m.support=null,o.root.position.set(m.x,m.y,m.z)}function Je(){if(d?.type==="elevator"){let H=t.elevators.exit();if(!H)return;ve(H),d=null;return}d?.type==="casino"&&t.casino.leave(),d?.seat&&(d.seat.occupied=null,d.seat.plate.visible=!1),d?.returnTo&&ve(d.returnTo),d=null}function Ce(H,me){Je();let le=me||t.seats.filter(B=>B.venue===H&&!B.occupied).sort((B,ce)=>B.position.distanceTo(o.root.position)-ce.position.distanceTo(o.root.position))[0];if(!le||le.occupied)throw new Error("Every table is occupied. Try another table shortly.");le.occupied="player";let Fe=new O(Math.sin(le.angle)*1.2,0,Math.cos(le.angle)*1.2).add(le.position);d={type:"sit",seat:le,returnTo:Fe},ve(le.position),o.root.rotation.y=le.angle,E.toast("Seated. Press E to order, or Space to stand.")}function qe(){if(!a.active)throw new Error("Summon your car from the phone first.");if(a.driving){let H=a.exit(t.solids,t.traffic.cars);ve(H),h=1.1,E.toast("Parked. Press V beside the car to drive again.");return}if(m.knockdown>0||!m.grounded)throw new Error("Wait until you are standing.");if(Math.hypot(m.x-a.x,m.z-a.z)>3.6)throw new Error("Walk to your summoned car first.");Je(),a.driving=!0,a.door=1,h=1,d=null,T=a.angle,ve({x:a.x,z:a.z,y:0}),E.toast("WASD drive \xB7 SPACE brake \xB7 V park and get out.")}let xt=Sd(s,{world:t,car:a,release:P,toast:E.toast,seat:Ce,stand:Je,dance(H){Je(),d={type:"dance"},E.toast("Dancing. Space to stop.")},rest(H){Je();let me=t.rooms.find(le=>le.id===H);d={type:"rest",returnTo:o.root.position.clone()},ve(rt(me.root,4,1.18,-3)),o.root.rotation.y=me.angle,E.toast("Resting. Space to get up.")},equip(){r.color.set(s.jacket),x.refreshColors()},spawn(){if(I)throw new Error("Step outside before summoning your car.");a.spawn({x:m.x,z:m.z,angle:o.root.rotation.y},t.solids,t.traffic.cars),l.root.visible=!0,E.toast("Your car is waiting nearby. Walk beside it and press V.")},drive:qe,waypoint:fe});Te("open-phone").onclick=()=>xt.phone();function ut(){a.driving||(d?Je():m.jump())}function U(){if(!(he()||!D||a.driving||m.knockdown>0||!m.grounded)){if(d?.seat){xt.open(d.seat.venue);return}if(_)if(_.type==="door")_.door.open=!_.door.open,E.toast(_.door.open?_.name+" entrance opening. Walk through the doorway.":"Door closing.");else if(_.type==="moneybag")t.services.collect(_.store)&&E.toast("180 fictional play credits collected.");else if(_.type==="charge")try{if(!a.active||Math.hypot(a.x-m.x,a.z-m.z)>20)throw new Error("Park your car beside this station first.");s.spend(20),a.charge=100,s.record("Charged vehicle \xB7 20 PC"),E.toast("Vehicle energy restored.")}catch(H){E.toast(H.message)}else if(_.type==="elevator")Je(),d={type:"elevator"},ve(t.elevators.enter(_.lift,_.floor)),o.root.rotation.y=_.lift.room.angle+Math.PI,P(),E.toast("Up / Down select floor \xB7 E travel \xB7 Space exit when doors open");else if(_.type==="apartment")Je(),d={type:"rest",returnTo:o.root.position.clone()},ve(_.bed),s.energy=100;else if(_.type==="casino")Je(),d={type:"casino",station:_.station,returnTo:o.root.position.clone()},t.casino.enter(_.station),ve(_.station.seat),o.root.rotation.y=_.station.angle,P(),E.toast("[ ] bet \xB7 arrows choose \xB7 E deal/spin \xB7 H hit / S stand / D double \xB7 Space leave");else if(_.type==="venue")xt.open(_.id);else if(_.type==="seat")try{Ce(_.id,_.seat)}catch(H){E.toast(H.message)}else P(),E.openTerminal(_.id)}}Te("touch-jump").onclick=()=>{D&&!he()&&ut()},Te("touch-jump").onpointerdown=H=>{a.driving&&(H.preventDefault(),j.add("Space"),Te("touch-jump").setPointerCapture(H.pointerId))},Te("touch-jump").onpointerup=Te("touch-jump").onpointercancel=()=>j.delete("Space"),Te("interact-button").onclick=U,Te("touch-interact").onclick=U,Te("touch-run").onpointerdown=H=>{H.preventDefault(),Q=!0,Te("touch-run").setPointerCapture(H.pointerId)},Te("touch-run").onpointerup=Te("touch-run").onpointercancel=()=>{Q=!1},addEventListener("keydown",H=>{if(d?.type==="elevator"&&!he()){H.preventDefault(),H.code==="Space"||H.code==="Escape"?Je():H.repeat||t.elevators.key(H.code);return}if(d?.type==="casino"&&!he()){H.preventDefault(),H.code==="Space"||H.code==="Escape"?Je():H.repeat||t.casino.key(H.code);return}if(H.code==="Escape"){P();return}if(!(!D||he()||H.ctrlKey||H.metaKey||H.altKey)){if(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(H.code)&&H.preventDefault(),!H.repeat&&H.code==="Space"&&ut(),!H.repeat&&H.code==="KeyP"&&xt.phone(),!H.repeat&&H.code==="KeyV")try{qe()}catch(me){E.toast(me.message)}!d&&!a.driving&&(["Digit1","Digit2","Digit3"].includes(H.code)&&(p.equip(Number(H.code.slice(-1))),E.toast(p.weapon===3?"Fists equipped":"Left click shoot \xB7 R reload \xB7 Right drag aim")),H.code==="KeyR"&&!H.repeat&&p.reload()),!H.repeat&&H.code==="KeyF"&&!d&&!a.driving&&m.knockdown===0&&f===0&&(f=.4,t.crowd.strike(o.root.position,o.root.rotation.y)),!H.repeat&&H.code==="KeyE"&&U(),!H.repeat&&H.code==="KeyM"&&Ue("map-dialog"),he()||j.add(H.code)}}),addEventListener("keyup",H=>j.delete(H.code)),addEventListener("blur",P),document.addEventListener("visibilitychange",()=>{P(),J=performance.now()}),Kt.addEventListener("pointerdown",H=>{if(!(!D||he())){if(Kt.focus({preventScroll:!0}),H.button===0&&p.weapon!==3&&!d&&!a.driving){o.root.rotation.y=T,p.shoot(o.root.position,T,w);return}K.active=!0,K.x=H.clientX,K.y=H.clientY,K.pointer=H.pointerId,Kt.setPointerCapture(H.pointerId)}}),Kt.addEventListener("contextmenu",H=>H.preventDefault()),Kt.addEventListener("pointerup",()=>{K.active=!1}),Kt.addEventListener("pointercancel",()=>{K.active=!1}),document.addEventListener("pointerlockchange",()=>{K.active=!1}),addEventListener("pointermove",H=>{if(!D||he())return;let me=0,le=0;document.pointerLockElement===Kt?(me=H.movementX,le=H.movementY):K.active&&H.pointerId===K.pointer&&(me=H.clientX-K.x,le=H.clientY-K.y,K.x=H.clientX,K.y=H.clientY),T-=me*.003,w=hi.clamp(w+le*.002,-.75,.75)}),Kt.addEventListener("wheel",H=>{!D||he()||(H.preventDefault(),F=hi.clamp(F+H.deltaY*.004,2.6,10))},{passive:!1});let S=Te("move-pad"),$=null;function ae(H){let me=S.getBoundingClientRect(),le=(H.clientX-me.left-me.width/2)/34,Fe=(H.clientY-me.top-me.height/2)/34,B=Math.max(1,Math.hypot(le,Fe));ne.x=le/B,ne.z=Fe/B,Te("stick").style.transform=`translate(${ne.x*30}px,${ne.z*30}px)`}S.onpointerdown=H=>{he()||(H.preventDefault(),$=H.pointerId,S.setPointerCapture(H.pointerId),ae(H))},S.onpointermove=H=>{H.pointerId===$&&ae(H)},S.onpointerup=S.onpointercancel=()=>{$=null,ne.x=ne.z=0,Te("stick").style.transform=""};function de(){Z.clearRect(0,0,210,180),Z.fillStyle="#0b1b26",Z.fillRect(0,0,210,180);let H=o.root.position.x,me=o.root.position.z,le=.56,Fe=ce=>105+(ce-96)*le,B=ce=>90+(ce+9)*le;Z.strokeStyle="#526771",Z.lineWidth=9,Z.beginPath();for(let ce=0;ce<=160;ce++){let Me=Ht(ce/160*Ze);ce?Z.lineTo(Fe(Me.x),B(Me.z)):Z.moveTo(Fe(Me.x),B(Me.z))}Z.stroke(),t.rooms.forEach(ce=>{Z.fillStyle=ce.id===I?.id?"#487276":"#233a46",Z.fillRect(Fe(ce.x-ce.size/2),B(ce.z-ce.size/2),ce.size*le,ce.size*le),Z.strokeStyle=ce.color,Z.lineWidth=1,Z.strokeRect(Fe(ce.x-ce.size/2),B(ce.z-ce.size/2),ce.size*le,ce.size*le)}),X&&(Z.strokeStyle="#e9bd84",Z.setLineDash([3,4]),Z.beginPath(),Z.moveTo(Fe(H),B(me)),Z.lineTo(Fe(X.x),B(X.z)),Z.stroke(),Z.setLineDash([]),Z.fillStyle="#edbd86",Z.beginPath(),Z.arc(Fe(X.x),B(X.z),4,0,7),Z.fill()),a.active&&(Z.fillStyle="#8edcff",Z.fillRect(Fe(a.x)-2,B(a.z)-2,4,4)),Z.save(),Z.translate(Fe(H),B(me)),Z.rotate(-T),Z.fillStyle="#fff",Z.beginPath(),Z.moveTo(0,-5),Z.lineTo(3,4),Z.lineTo(0,2),Z.lineTo(-3,4),Z.closePath(),Z.fill(),Z.restore(),Te("coordinates").textContent=Math.round(H)+" / "+Math.round(me)}let re=new O,Re=new O,pe=new O,Ne=0,Oe=0,xe=0;function Ee(H){if(!(oe||El)){requestAnimationFrame(Ee);try{let ft=function(nt){t.traffic.advance(nt,z,a.active?[a]:[]),a.step(nt,{throttle:Fe?-ce:0,steer:Fe?-B:0,brake:j.has("Space")},t.solids,t.traffic.cars),t.crowd.contactCars(Ye)};if(xt.update(I?.id),document.hidden||D&&he()){J=H;return}let me=(H-J)/1e3,le=Math.min(.1,Math.max(.001,me));J=H,V+=le;let Fe=D&&!he()&&!d;Fe&&(j.has("ArrowLeft")&&(T+=le*1.7),j.has("ArrowRight")&&(T-=le*1.7));let B=Fe?Number(j.has("KeyD"))-Number(j.has("KeyA"))+ne.x:0,ce=Fe?Number(j.has("KeyS")||j.has("ArrowDown"))-Number(j.has("KeyW")||j.has("ArrowUp"))+ne.z:0,Me=Math.max(1,Math.hypot(B,ce));B/=Me,ce/=Me;let Ie=j.has("ShiftLeft")||j.has("ShiftRight")||Q?5.5:2.8,ge=(B*Math.cos(T)+ce*Math.sin(T))*Ie,ue=(-B*Math.sin(T)+ce*Math.cos(T))*Ie,Pe=o.root.position.clone(),Ye=a.active?[...t.traffic.cars,a]:t.traffic.cars;if(a.driving){let nt=le;for(;nt>1e-8;){let dn=Math.min(.008333333333333333,nt);ft(dn),nt-=dn}if(ve({x:a.x,z:a.z,y:0}),!K.active&&!document.pointerLockElement){let dn=hi.euclideanModulo(a.angle-T+Math.PI,Math.PI*2)-Math.PI;T+=dn*Math.min(1,le*2)}}else if(d){let nt=le;for(;nt>1e-8;){let dn=Math.min(.008333333333333333,nt);ft(dn),nt-=dn}}else m.advance(le,{x:ge,z:ue},{solids:t.solids,vehicles:Ye,groundHeight:t.groundHeight,ceilingHeight:t.ceilingHeight,advanceTraffic:ft});if(d?.type==="elevator"&&ve(t.elevators.position()),o.root.position.set(m.x,m.y,m.z),Ne=Math.hypot(m.x-Pe.x,m.z-Pe.z)/le,Ne>.05&&!a.driving&&!d&&m.knockdown===0){let nt=Math.atan2(-(m.x-Pe.x),-(m.z-Pe.z)),dn=hi.euclideanModulo(nt-o.root.rotation.y+Math.PI,Math.PI*2)-Math.PI;o.root.rotation.y+=dn*Math.min(1,le*12)}p.update(le),f=Math.max(0,f-le),o.animate(V,m.knockdown||d||a.driving?0:Ne,d?.type==="sit"||d?.type==="casino",{airborne:!m.grounded,fall:d?.type==="rest"?1:m.fall,dance:d?.type==="dance",weapon:p.weapon,reload:p.reloading,punch:f>0?1-f/.4:0}),h=Math.max(0,h-le),h===0&&(a.door=Math.max(0,a.door-le*2)),u+=a.speed*le/.35,l.root.visible=a.active,l.root.position.set(a.x,0,a.z),l.root.rotation.y=a.angle,l.animate(a.door,u),c.sync(),m.impacts>g&&(g=m.impacts,E.toast("Vehicle impact \u2014 recovering. Time a running jump with SPACE to clear traffic.")),document.body.classList.toggle("casino-focus",d?.type==="casino"),I=t.update(V,le,o.root.position,z),t.services.update(le,o.root.position,p.weapon,I),_=pd(o.root.position,t.interactions.filter(nt=>nt.type==="door"||nt.type==="charge"||nt.id===I?.id||nt.type==="casino"&&I?.id==="casino")),pe.copy(o.root.position),pe.y+=(a.driving?1.9:1.45)+Math.max(0,-w-.15)*7.5,Re.set(pe.x+Math.sin(T)*F*Math.cos(w),pe.y+F*Math.sin(w)+.65,pe.z+Math.cos(T)*F*Math.cos(w)),m.y<-.5&&m.x>=60&&m.x<=84&&(Re.x=hi.clamp(Re.x,60.4,83.6),Re.y=Math.min(Re.y,t.ceilingHeight(m.x,m.z,m.y)-.4)),Re.y=Math.max(t.groundHeight(Re.x,Re.z,m.y)+.45,Re.y);let lt=Zn(pe,Re,t.solids);re.copy(pe).lerp(Re,lt),I&&(re.y=Math.min(re.y,t.ceilingHeight(m.x,m.z,m.y)-.65)),e.position.lerp(re,1-Math.exp(-le*14));let un=Zn(pe,e.position,t.solids);if(un<1&&(re.copy(pe).lerp(e.position,un),e.position.copy(re)),e.lookAt(pe),d?.type==="casino"){let nt=d.station;e.position.copy(rt(nt.group,0,nt.kind==="slots"?2.9:4.8,nt.kind==="slots"?6.3:5.3)),pe.copy(rt(nt.group,0,nt.kind==="slots"?2.1:1.3,0)),e.lookAt(pe)}if(o.root.visible=d?.type!=="casino"&&!a.driving&&e.position.distanceTo(pe)>.85,x.sync(),Et.info.autoReset=!1,Et.info.reset(),R==="low"||!v?Et.render(i,e):v.render(),xe=Et.info.render.calls,A++,L+=me,Oe+=le,L>2&&(W=Math.round(A/L),A=0,L=0,!N&&D&&H>12e3&&W<22&&R!=="low"&&(ie("low",!1),Te("performance-note").hidden=!1,N=!0)),Oe>.14){Oe=0,de(),Te("location-name").textContent=I?I.name:"Meridian District",Te("location-detail").textContent=I?"INTERIOR \xB7 "+(I.kind?I.kind.toUpperCase():I.id==="aegis"?"PAPER STRATEGY LAB":I.id==="bank"?"CAPITAL RESERVE":"RESEARCH COMPARISON"):"STREET LEVEL \xB7 FREE ROAM",Te("sector").textContent=I?"AUTHORIZED ACCESS / "+I.name.toUpperCase():"SECTOR 04 / FINANCIAL QUARTER",Te("interaction").hidden=!_&&!d?.seat||!D||a.driving||he()||m.knockdown>0||!m.grounded,Te("touch-jump").textContent=a.driving?"BRAKE":d?"STAND":"JUMP";let nt=a.driving?Math.round(Math.abs(a.speed)*3.6)+" KM/H \xB7 "+a.health+"% CONDITION \xB7 SPACE BRAKE":d?.type==="elevator"?"LIFT \xB7 FLOOR "+t.elevators.active.selected+" \xB7 \u2191\u2193 SELECT / E TRAVEL / SPACE EXIT":d?d.type.toUpperCase()+" / SPACE TO STAND":m.knockdown>0?"IMPACT / GETTING UP":m.grounded?m.support?"ON VEHICLE":"SPACE / JUMP":"AIRBORNE";Te("motion-state").textContent!==nt&&(Te("motion-state").textContent=nt),Te("motion-state").classList.toggle("impacted",m.knockdown>0),_&&(Te("interaction-title").textContent=_.type==="door"?(_.door.open?"Close ":"Enter ")+_.name:_.type==="venue"?"Visit "+_.name:["seat","casino","elevator","apartment","charge","moneybag"].includes(_.type)?_.name:"Inspect "+_.name+" terminal",Te("interaction-detail").textContent=_.type==="door"?"SLIDING ENTRY / WALK THROUGH":_.type==="venue"?"MENU / ACTIVITIES / PLAY CREDITS":_.type==="casino"?"E SIT / PLAY ON THE TABLE":_.type==="elevator"?"E ENTER / \u2191\u2193 FLOOR / E TRAVEL":_.type==="moneybag"?"E COLLECT / FICTIONAL CURRENCY":_.type==="charge"?"PARK NEARBY / E CHARGE":_.type==="seat"?"TAKE A SEAT / E TO ORDER":"SIGNALS / TRADES / CAPITAL"),X&&(Te("waypoint-distance").textContent=I?.id===X.id?"DESTINATION REACHED / "+X.name.toUpperCase():Math.round(Math.hypot(X.x-o.root.position.x,X.z-o.root.position.z))+" M  /  "+X.name.toUpperCase(),Te("objective-title").textContent=I?"Inside "+I.name+".":"Destination: "+X.name,Te("objective-detail").textContent=I?I.kind?"Press E to browse activities. P opens your phone.":"Approach the console. Press E to inspect signals, transactions and capital.":"Follow the map to the illuminated entrance.")}}catch(me){En="rendering the city",wl(me)}}}Object.defineProperty(window,"neonCity",{value:Object.freeze({snapshot:()=>({version:th,combat:p.snapshot(),services:t.services.snapshot(),casino:t.casino.snapshot(),elevator:t.elevators.snapshot(),game:xt.snapshot(),pose:d?.type||null,car:{active:a.active,driving:a.driving,x:a.x,z:a.z,speed:a.speed,health:a.health,charge:a.charge,impacts:a.impacts},citizens:t.crowd.stats(),safeGraphics:kn,postProcessing:!!v,reflections:!!i.environment,position:{x:o.root.position.x,y:o.root.position.y,z:o.root.position.z},physics:m.snapshot(),robots:t.crowd.walkers.map(H=>({model:H.model,x:H.x,z:H.z,activity:H.activity,fallen:H.knock>0})),vehicles:t.traffic.cars.filter(H=>!H.flying).map(H=>({id:H.id,x:H.x,z:H.z,speed:Math.hypot(H.vx,H.vz),door:H.door})),camera:{x:e.position.x,y:e.position.y,z:e.position.z},yaw:T,inside:I?.id||null,interaction:_?.id||null,started:D,quality:R,fps:W,day:!k,doorStates:t.doors.map(H=>({id:H.id,open:H.open,passable:!H.collider.enabled})),data:E.state,renderCalls:xe,geometries:Et.info.memory.geometries,contextLost:Et.getContext().isContextLost()})})}),e.position.set(-10,3.2,40.2),e.lookAt(-10,1.7,33),t.crowd.update(0,0),t.traffic.update(0,0),requestAnimationFrame(Ee),!El&&(En="rendering the city",Te("load-progress").style.width="100%",Te("loading-message").textContent="DISTRICT ONLINE / YOUR AGENTS ARE WAITING",Te("enter-city").disabled=!1,Te("enter-city").onclick=()=>{D=!0,Te("loading").hidden=!0,Te("hud").hidden=!1,Kt.focus({preventScroll:!0}),E.toast("WASD walk \xB7 E interact \xB7 P phone \xB7 V car \xB7 F punch. Drag to look; Space jumps or stands up.")},Kt.addEventListener("webglcontextlost",()=>{oe=!0,P()}))}function Nx(i,e){try{return localStorage.getItem(i)||e}catch{return e}}function Fx(i,e){try{localStorage.setItem(i,e)}catch{}}
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
