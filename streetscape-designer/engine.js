(()=>{var $l="169";var Td=0,cu=1,Ed=2;var Ch=1,Rd=2,Nn=3,on=0,qt=1,kt=2,si=0,Qi=1,uu=2,hu=3,du=4,Cd=5,Mi=100,Pd=101,Id=102,Ld=103,Ud=104,Dd=200,Nd=201,kd=202,Od=203,Io=204,Lo=205,Fd=206,Bd=207,zd=208,Gd=209,Hd=210,Vd=211,Wd=212,Xd=213,qd=214,Uo=0,Do=1,No=2,is=3,ko=4,Oo=5,Fo=6,Bo=7,Ph=0,Yd=1,Zd=2,ri=0,Kd=1,Jd=2,$d=3,jl=4,jd=5,Qd=6,ef=7,fu="attached",tf="detached",Ih=300,ss=301,rs=302,zo=303,Go=304,Da=306,Bn=1e3,On=1001,Gs=1002,Ot=1003,Ql=1004;var Ji=1005;var Xt=1006,Ds=1007;var bn=1008;var zn=1009,Lh=1010,Uh=1011,Hs=1012,ec=1013,Ti=1014,yn=1015,rr=1016,tc=1017,nc=1018,as=1020,Dh=35902,Nh=1021,kh=1022,rn=1023,Oh=1024,Fh=1025,es=1026,os=1027,ic=1028,sc=1029,Bh=1030,rc=1031;var ac=1033,Vr=33776,Wr=33777,Xr=33778,qr=33779,Ho=35840,Vo=35841,Wo=35842,Xo=35843,qo=36196,Yo=37492,Zo=37496,Ko=37808,Jo=37809,$o=37810,jo=37811,Qo=37812,el=37813,tl=37814,nl=37815,il=37816,sl=37817,rl=37818,al=37819,ol=37820,ll=37821,Yr=36492,cl=36494,ul=36495,zh=36283,hl=36284,dl=36285,fl=36286;var ls=2300,cs=2301,Za=2302,pu=2400,mu=2401,gu=2402,nf=2500;var Gh=0,Na=1,ar=2,sf=3200,rf=3201;var Hh=0,af=1,ni="",vt="srgb",Pt="srgb-linear",oc="display-p3",ka="display-p3-linear",Kr="linear",ht="srgb",Jr="rec709",$r="p3";var Ni=7680;var yu=519,of=512,lf=513,cf=514,Vh=515,uf=516,hf=517,df=518,ff=519,pl=35044;var vu="300 es",Fn=2e3,jr=2001,ai=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Dt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_u=1234567,Ns=Math.PI/180,us=180/Math.PI;function an(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Dt[i&255]+Dt[i>>8&255]+Dt[i>>16&255]+Dt[i>>24&255]+"-"+Dt[e&255]+Dt[e>>8&255]+"-"+Dt[e>>16&15|64]+Dt[e>>24&255]+"-"+Dt[t&63|128]+Dt[t>>8&255]+"-"+Dt[t>>16&255]+Dt[t>>24&255]+Dt[n&255]+Dt[n>>8&255]+Dt[n>>16&255]+Dt[n>>24&255]).toLowerCase()}function Rt(i,e,t){return Math.max(e,Math.min(t,i))}function lc(i,e){return(i%e+e)%e}function pf(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function mf(i,e,t){return i!==e?(t-i)/(e-i):0}function ks(i,e,t){return(1-t)*i+t*e}function gf(i,e,t,n){return ks(i,e,1-Math.exp(-t*n))}function yf(i,e=1){return e-Math.abs(lc(i,e*2)-e)}function vf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function _f(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function xf(i,e){return i+Math.floor(Math.random()*(e-i+1))}function wf(i,e){return i+Math.random()*(e-i)}function bf(i){return i*(.5-Math.random())}function Mf(i){i!==void 0&&(_u=i);let e=_u+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Sf(i){return i*Ns}function Af(i){return i*us}function Tf(i){return(i&i-1)===0&&i!==0}function Ef(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Rf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Cf(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),h=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*u,l*h,l*d,o*c);break;case"YZY":i.set(l*d,o*u,l*h,o*c);break;case"ZXZ":i.set(l*h,l*d,o*u,o*c);break;case"XZX":i.set(o*u,l*g,l*f,o*c);break;case"YXY":i.set(l*f,o*u,l*g,o*c);break;case"ZYZ":i.set(l*g,l*f,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function gn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function rt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Pi={DEG2RAD:Ns,RAD2DEG:us,generateUUID:an,clamp:Rt,euclideanModulo:lc,mapLinear:pf,inverseLerp:mf,lerp:ks,damp:gf,pingpong:yf,smoothstep:vf,smootherstep:_f,randInt:xf,randFloat:wf,randFloatSpread:bf,seededRandom:Mf,degToRad:Sf,radToDeg:Af,isPowerOfTwo:Tf,ceilPowerOfTwo:Ef,floorPowerOfTwo:Rf,setQuaternionFromProperEuler:Cf,normalize:rt,denormalize:gn},ge=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ge=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],y=s[0],p=s[3],m=s[6],x=s[1],v=s[4],w=s[7],R=s[2],T=s[5],M=s[8];return r[0]=a*y+o*x+l*R,r[3]=a*p+o*v+l*T,r[6]=a*m+o*w+l*M,r[1]=c*y+u*x+h*R,r[4]=c*p+u*v+h*T,r[7]=c*m+u*w+h*M,r[2]=d*y+f*x+g*R,r[5]=d*p+f*v+g*T,r[8]=d*m+f*w+g*M,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,d=o*l-u*r,f=c*r-a*l,g=t*h+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=h*y,e[1]=(s*c-u*n)*y,e[2]=(o*n-s*a)*y,e[3]=d*y,e[4]=(u*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=f*y,e[7]=(n*l-c*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ka.makeScale(e,t)),this}rotate(e){return this.premultiply(Ka.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ka.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ka=new Ge;function Wh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Vs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Pf(){let i=Vs("canvas");return i.style.display="block",i}var xu={};function Zr(i){i in xu||(xu[i]=!0,console.warn(i))}function If(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Lf(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Uf(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var wu=new Ge().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),bu=new Ge().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ss={[Pt]:{transfer:Kr,primaries:Jr,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i,fromReference:i=>i},[vt]:{transfer:ht,primaries:Jr,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[ka]:{transfer:Kr,primaries:$r,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.applyMatrix3(bu),fromReference:i=>i.applyMatrix3(wu)},[oc]:{transfer:ht,primaries:$r,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.convertSRGBToLinear().applyMatrix3(bu),fromReference:i=>i.applyMatrix3(wu).convertLinearToSRGB()}},Df=new Set([Pt,ka]),je={enabled:!0,_workingColorSpace:Pt,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Df.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=Ss[e].toReference,s=Ss[t].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return Ss[i].primaries},getTransfer:function(i){return i===ni?Kr:Ss[i].transfer},getLuminanceCoefficients:function(i,e=this._workingColorSpace){return i.fromArray(Ss[e].luminanceCoefficients)}};function ts(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ja(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ki,ml=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ki===void 0&&(ki=Vs("canvas")),ki.width=e.width,ki.height=e.height;let n=ki.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ki}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Vs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ts(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ts(t[n]/255)*255):t[n]=ts(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Nf=0,Qr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Nf++}),this.uuid=an(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push($a(s[a].image)):r.push($a(s[a]))}else r=$a(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function $a(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ml.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var kf=0,Ct=class i extends ai{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=On,s=On,r=Xt,a=bn,o=rn,l=zn,c=i.DEFAULT_ANISOTROPY,u=ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kf++}),this.uuid=an(),this.name="",this.source=new Qr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ih)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Bn:e.x=e.x-Math.floor(e.x);break;case On:e.x=e.x<0?0:1;break;case Gs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Bn:e.y=e.y-Math.floor(e.y);break;case On:e.y=e.y<0?0:1;break;case Gs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ct.DEFAULT_IMAGE=null;Ct.DEFAULT_MAPPING=Ih;Ct.DEFAULT_ANISOTROPY=1;var tt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],g=l[9],y=l[2],p=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-y)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+y)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,w=(f+1)/2,R=(m+1)/2,T=(u+d)/4,M=(h+y)/4,C=(g+p)/4;return v>w&&v>R?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=T/n,r=M/n):w>R?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=T/s,r=C/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=M/r,s=C/r),this.set(n,s,r,t),this}let x=Math.sqrt((p-g)*(p-g)+(h-y)*(h-y)+(d-u)*(d-u));return Math.abs(x)<.001&&(x=1),this.x=(p-g)/x,this.y=(h-y)/x,this.z=(d-u)/x,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},gl=class extends ai{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new tt(0,0,e,t),this.scissorTest=!1,this.viewport=new tt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Ct(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Qr(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gn=class extends gl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ea=class extends Ct{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var yl=class extends Ct{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ke=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[a+0],f=r[a+1],g=r[a+2],y=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=y;return}if(h!==y||l!==d||c!==f||u!==g){let p=1-o,m=l*d+c*f+u*g+h*y,x=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){let R=Math.sqrt(v),T=Math.atan2(R,m*x);p=Math.sin(p*T)/R,o=Math.sin(o*T)/R}let w=o*x;if(l=l*p+d*w,c=c*p+f*w,u=u*p+g*w,h=h*p+y*w,p===1-o){let R=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=R,c*=R,u*=R,h*=R}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+u*h+l*f-c*d,e[t+1]=l*g+u*d+c*h-o*f,e[t+2]=c*g+u*f+o*d-l*h,e[t+3]=u*g-o*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),h=o(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"YZX":this._x=d*u*h+c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h-d*f*g;break;case"XZY":this._x=d*u*h-c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+o+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>h){let f=2*Math.sqrt(1+n-o-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>h){let f=2*Math.sqrt(1+o-n-h);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Rt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=a*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Mu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Mu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ja.copy(this).projectOnVector(e),this.sub(ja)}reflect(e){return this.sub(ja.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ja=new P,Mu=new Ke,Gt=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(fn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(fn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=fn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,fn):fn.fromBufferAttribute(r,a),fn.applyMatrix4(e.matrixWorld),this.expandByPoint(fn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),fr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),fr.copy(n.boundingBox)),fr.applyMatrix4(e.matrixWorld),this.union(fr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,fn),fn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(As),pr.subVectors(this.max,As),Oi.subVectors(e.a,As),Fi.subVectors(e.b,As),Bi.subVectors(e.c,As),Jn.subVectors(Fi,Oi),$n.subVectors(Bi,Fi),gi.subVectors(Oi,Bi);let t=[0,-Jn.z,Jn.y,0,-$n.z,$n.y,0,-gi.z,gi.y,Jn.z,0,-Jn.x,$n.z,0,-$n.x,gi.z,0,-gi.x,-Jn.y,Jn.x,0,-$n.y,$n.x,0,-gi.y,gi.x,0];return!Qa(t,Oi,Fi,Bi,pr)||(t=[1,0,0,0,1,0,0,0,1],!Qa(t,Oi,Fi,Bi,pr))?!1:(mr.crossVectors(Jn,$n),t=[mr.x,mr.y,mr.z],Qa(t,Oi,Fi,Bi,pr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Cn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Cn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Cn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Cn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Cn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Cn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Cn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Cn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Cn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Cn=[new P,new P,new P,new P,new P,new P,new P,new P],fn=new P,fr=new Gt,Oi=new P,Fi=new P,Bi=new P,Jn=new P,$n=new P,gi=new P,As=new P,pr=new P,mr=new P,yi=new P;function Qa(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){yi.fromArray(i,r);let o=s.x*Math.abs(yi.x)+s.y*Math.abs(yi.y)+s.z*Math.abs(yi.z),l=e.dot(yi),c=t.dot(yi),u=n.dot(yi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Of=new Gt,Ts=new P,eo=new P,jt=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Of.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ts.subVectors(e,this.center);let t=Ts.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ts,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(eo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ts.copy(e.center).add(eo)),this.expandByPoint(Ts.copy(e.center).sub(eo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Pn=new P,to=new P,gr=new P,jn=new P,no=new P,yr=new P,io=new P,hs=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Pn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Pn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Pn.copy(this.origin).addScaledVector(this.direction,t),Pn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){to.copy(e).add(t).multiplyScalar(.5),gr.copy(t).sub(e).normalize(),jn.copy(this.origin).sub(to);let r=e.distanceTo(t)*.5,a=-this.direction.dot(gr),o=jn.dot(this.direction),l=-jn.dot(gr),c=jn.lengthSq(),u=Math.abs(1-a*a),h,d,f,g;if(u>0)if(h=a*l-o,d=a*o-l,g=r*u,h>=0)if(d>=-g)if(d<=g){let y=1/u;h*=y,d*=y,f=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(to).addScaledVector(gr,d),f}intersectSphere(e,t){Pn.subVectors(e.center,this.origin);let n=Pn.dot(this.direction),s=Pn.dot(Pn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Pn)!==null}intersectTriangle(e,t,n,s,r){no.subVectors(t,e),yr.subVectors(n,e),io.crossVectors(no,yr);let a=this.direction.dot(io),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;jn.subVectors(this.origin,e);let l=o*this.direction.dot(yr.crossVectors(jn,yr));if(l<0)return null;let c=o*this.direction.dot(no.cross(jn));if(c<0||l+c>a)return null;let u=-o*jn.dot(io);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pe=class i{constructor(e,t,n,s,r,a,o,l,c,u,h,d,f,g,y,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,h,d,f,g,y,p)}set(e,t,n,s,r,a,o,l,c,u,h,d,f,g,y,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=d,m[3]=f,m[7]=g,m[11]=y,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/zi.setFromMatrixColumn(e,0).length(),r=1/zi.setFromMatrixColumn(e,1).length(),a=1/zi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=a*u,f=a*h,g=o*u,y=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+g*c,t[5]=d-y*c,t[9]=-o*l,t[2]=y-d*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,g=c*u,y=c*h;t[0]=d+y*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=f*o-g,t[6]=y+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,g=c*u,y=c*h;t[0]=d-y*o,t[4]=-a*h,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*u,t[9]=y-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*u,f=a*h,g=o*u,y=o*h;t[0]=l*u,t[4]=g*c-f,t[8]=d*c+y,t[1]=l*h,t[5]=y*c+d,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,g=o*l,y=o*c;t[0]=l*u,t[4]=y-d*h,t[8]=g*h+f,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*h+g,t[10]=d-y*h}else if(e.order==="XZY"){let d=a*l,f=a*c,g=o*l,y=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+y,t[5]=a*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=o*u,t[10]=y*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ff,e,Bf)}lookAt(e,t,n){let s=this.elements;return Jt.subVectors(e,t),Jt.lengthSq()===0&&(Jt.z=1),Jt.normalize(),Qn.crossVectors(n,Jt),Qn.lengthSq()===0&&(Math.abs(n.z)===1?Jt.x+=1e-4:Jt.z+=1e-4,Jt.normalize(),Qn.crossVectors(n,Jt)),Qn.normalize(),vr.crossVectors(Jt,Qn),s[0]=Qn.x,s[4]=vr.x,s[8]=Jt.x,s[1]=Qn.y,s[5]=vr.y,s[9]=Jt.y,s[2]=Qn.z,s[6]=vr.z,s[10]=Jt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],y=n[6],p=n[10],m=n[14],x=n[3],v=n[7],w=n[11],R=n[15],T=s[0],M=s[4],C=s[8],U=s[12],_=s[1],b=s[5],I=s[9],N=s[13],F=s[2],Z=s[6],z=s[10],q=s[14],B=s[3],ie=s[7],j=s[11],te=s[15];return r[0]=a*T+o*_+l*F+c*B,r[4]=a*M+o*b+l*Z+c*ie,r[8]=a*C+o*I+l*z+c*j,r[12]=a*U+o*N+l*q+c*te,r[1]=u*T+h*_+d*F+f*B,r[5]=u*M+h*b+d*Z+f*ie,r[9]=u*C+h*I+d*z+f*j,r[13]=u*U+h*N+d*q+f*te,r[2]=g*T+y*_+p*F+m*B,r[6]=g*M+y*b+p*Z+m*ie,r[10]=g*C+y*I+p*z+m*j,r[14]=g*U+y*N+p*q+m*te,r[3]=x*T+v*_+w*F+R*B,r[7]=x*M+v*b+w*Z+R*ie,r[11]=x*C+v*I+w*z+R*j,r[15]=x*U+v*N+w*q+R*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],g=e[3],y=e[7],p=e[11],m=e[15];return g*(+r*l*h-s*c*h-r*o*d+n*c*d+s*o*f-n*l*f)+y*(+t*l*f-t*c*d+r*a*d-s*a*f+s*c*u-r*l*u)+p*(+t*c*h-t*o*f-r*a*h+n*a*f+r*o*u-n*c*u)+m*(-s*o*u-t*l*h+t*o*d+s*a*h-n*a*d+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],g=e[12],y=e[13],p=e[14],m=e[15],x=h*p*c-y*d*c+y*l*f-o*p*f-h*l*m+o*d*m,v=g*d*c-u*p*c-g*l*f+a*p*f+u*l*m-a*d*m,w=u*y*c-g*h*c+g*o*f-a*y*f-u*o*m+a*h*m,R=g*h*l-u*y*l-g*o*d+a*y*d+u*o*p-a*h*p,T=t*x+n*v+s*w+r*R;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let M=1/T;return e[0]=x*M,e[1]=(y*d*r-h*p*r-y*s*f+n*p*f+h*s*m-n*d*m)*M,e[2]=(o*p*r-y*l*r+y*s*c-n*p*c-o*s*m+n*l*m)*M,e[3]=(h*l*r-o*d*r-h*s*c+n*d*c+o*s*f-n*l*f)*M,e[4]=v*M,e[5]=(u*p*r-g*d*r+g*s*f-t*p*f-u*s*m+t*d*m)*M,e[6]=(g*l*r-a*p*r-g*s*c+t*p*c+a*s*m-t*l*m)*M,e[7]=(a*d*r-u*l*r+u*s*c-t*d*c-a*s*f+t*l*f)*M,e[8]=w*M,e[9]=(g*h*r-u*y*r-g*n*f+t*y*f+u*n*m-t*h*m)*M,e[10]=(a*y*r-g*o*r+g*n*c-t*y*c-a*n*m+t*o*m)*M,e[11]=(u*o*r-a*h*r-u*n*c+t*h*c+a*n*f-t*o*f)*M,e[12]=R*M,e[13]=(u*y*s-g*h*s+g*n*d-t*y*d-u*n*p+t*h*p)*M,e[14]=(g*o*s-a*y*s-g*n*l+t*y*l+a*n*p-t*o*p)*M,e[15]=(a*h*s-u*o*s+u*n*l-t*h*l-a*n*d+t*o*d)*M,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,d=r*c,f=r*u,g=r*h,y=a*u,p=a*h,m=o*h,x=l*c,v=l*u,w=l*h,R=n.x,T=n.y,M=n.z;return s[0]=(1-(y+m))*R,s[1]=(f+w)*R,s[2]=(g-v)*R,s[3]=0,s[4]=(f-w)*T,s[5]=(1-(d+m))*T,s[6]=(p+x)*T,s[7]=0,s[8]=(g+v)*M,s[9]=(p-x)*M,s[10]=(1-(d+y))*M,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=zi.set(s[0],s[1],s[2]).length(),a=zi.set(s[4],s[5],s[6]).length(),o=zi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],pn.copy(this);let c=1/r,u=1/a,h=1/o;return pn.elements[0]*=c,pn.elements[1]*=c,pn.elements[2]*=c,pn.elements[4]*=u,pn.elements[5]*=u,pn.elements[6]*=u,pn.elements[8]*=h,pn.elements[9]*=h,pn.elements[10]*=h,t.setFromRotationMatrix(pn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Fn){let l=this.elements,c=2*r/(t-e),u=2*r/(n-s),h=(t+e)/(t-e),d=(n+s)/(n-s),f,g;if(o===Fn)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===jr)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Fn){let l=this.elements,c=1/(t-e),u=1/(n-s),h=1/(a-r),d=(t+e)*c,f=(n+s)*u,g,y;if(o===Fn)g=(a+r)*h,y=-2*h;else if(o===jr)g=r*h,y=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=y,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},zi=new P,pn=new Pe,Ff=new P(0,0,0),Bf=new P(1,1,1),Qn=new P,vr=new P,Jt=new P,Su=new Pe,Au=new Ke,Mn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Rt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Rt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Rt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Su.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Su,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Au.setFromEuler(this),this.setFromQuaternion(Au,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mn.DEFAULT_ORDER="XYZ";var ta=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},zf=0,Tu=new P,Gi=new Ke,In=new Pe,_r=new P,Es=new P,Gf=new P,Hf=new Ke,Eu=new P(1,0,0),Ru=new P(0,1,0),Cu=new P(0,0,1),Pu={type:"added"},Vf={type:"removed"},Hi={type:"childadded",child:null},so={type:"childremoved",child:null},ft=class i extends ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zf++}),this.uuid=an(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new P,t=new Mn,n=new Ke,s=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Pe},normalMatrix:{value:new Ge}}),this.matrix=new Pe,this.matrixWorld=new Pe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ta,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gi.setFromAxisAngle(e,t),this.quaternion.multiply(Gi),this}rotateOnWorldAxis(e,t){return Gi.setFromAxisAngle(e,t),this.quaternion.premultiply(Gi),this}rotateX(e){return this.rotateOnAxis(Eu,e)}rotateY(e){return this.rotateOnAxis(Ru,e)}rotateZ(e){return this.rotateOnAxis(Cu,e)}translateOnAxis(e,t){return Tu.copy(e).applyQuaternion(this.quaternion),this.position.add(Tu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Eu,e)}translateY(e){return this.translateOnAxis(Ru,e)}translateZ(e){return this.translateOnAxis(Cu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(In.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?_r.copy(e):_r.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Es.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?In.lookAt(Es,_r,this.up):In.lookAt(_r,Es,this.up),this.quaternion.setFromRotationMatrix(In),s&&(In.extractRotation(s.matrixWorld),Gi.setFromRotationMatrix(In),this.quaternion.premultiply(Gi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Pu),Hi.child=e,this.dispatchEvent(Hi),Hi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Vf),so.child=e,this.dispatchEvent(so),so.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),In.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),In.multiply(e.parent.matrixWorld)),e.applyMatrix4(In),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Pu),Hi.child=e,this.dispatchEvent(Hi),Hi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,e,Gf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,Hf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};ft.DEFAULT_UP=new P(0,1,0);ft.DEFAULT_MATRIX_AUTO_UPDATE=!0;ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var mn=new P,Ln=new P,ro=new P,Un=new P,Vi=new P,Wi=new P,Iu=new P,ao=new P,oo=new P,lo=new P,co=new tt,uo=new tt,ho=new tt,Si=class i{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),mn.subVectors(e,t),s.cross(mn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){mn.subVectors(s,t),Ln.subVectors(n,t),ro.subVectors(e,t);let a=mn.dot(mn),o=mn.dot(Ln),l=mn.dot(ro),c=Ln.dot(Ln),u=Ln.dot(ro),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-o*u)*d,g=(a*u-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Un)===null?!1:Un.x>=0&&Un.y>=0&&Un.x+Un.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Un)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Un.x),l.addScaledVector(a,Un.y),l.addScaledVector(o,Un.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return co.setScalar(0),uo.setScalar(0),ho.setScalar(0),co.fromBufferAttribute(e,t),uo.fromBufferAttribute(e,n),ho.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(co,r.x),a.addScaledVector(uo,r.y),a.addScaledVector(ho,r.z),a}static isFrontFacing(e,t,n,s){return mn.subVectors(n,t),Ln.subVectors(e,t),mn.cross(Ln).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mn.subVectors(this.c,this.b),Ln.subVectors(this.a,this.b),mn.cross(Ln).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Vi.subVectors(s,n),Wi.subVectors(r,n),ao.subVectors(e,n);let l=Vi.dot(ao),c=Wi.dot(ao);if(l<=0&&c<=0)return t.copy(n);oo.subVectors(e,s);let u=Vi.dot(oo),h=Wi.dot(oo);if(u>=0&&h<=u)return t.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(Vi,a);lo.subVectors(e,r);let f=Vi.dot(lo),g=Wi.dot(lo);if(g>=0&&f<=g)return t.copy(r);let y=f*c-l*g;if(y<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Wi,o);let p=u*g-f*h;if(p<=0&&h-u>=0&&f-g>=0)return Iu.subVectors(r,s),o=(h-u)/(h-u+(f-g)),t.copy(s).addScaledVector(Iu,o);let m=1/(p+y+d);return a=y*m,o=d*m,t.copy(n).addScaledVector(Vi,a).addScaledVector(Wi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Xh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ei={h:0,s:0,l:0},xr={h:0,s:0,l:0};function fo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Te=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,je.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=je.workingColorSpace){return this.r=e,this.g=t,this.b=n,je.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=je.workingColorSpace){if(e=lc(e,1),t=Rt(t,0,1),n=Rt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=fo(a,r,e+1/3),this.g=fo(a,r,e),this.b=fo(a,r,e-1/3)}return je.toWorkingColorSpace(this,s),this}setStyle(e,t=vt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vt){let n=Xh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ts(e.r),this.g=ts(e.g),this.b=ts(e.b),this}copyLinearToSRGB(e){return this.r=Ja(e.r),this.g=Ja(e.g),this.b=Ja(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vt){return je.fromWorkingColorSpace(Nt.copy(this),e),Math.round(Rt(Nt.r*255,0,255))*65536+Math.round(Rt(Nt.g*255,0,255))*256+Math.round(Rt(Nt.b*255,0,255))}getHexString(e=vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=je.workingColorSpace){je.fromWorkingColorSpace(Nt.copy(this),t);let n=Nt.r,s=Nt.g,r=Nt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=je.workingColorSpace){return je.fromWorkingColorSpace(Nt.copy(this),t),e.r=Nt.r,e.g=Nt.g,e.b=Nt.b,e}getStyle(e=vt){je.fromWorkingColorSpace(Nt.copy(this),e);let t=Nt.r,n=Nt.g,s=Nt.b;return e!==vt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ei),this.setHSL(ei.h+e,ei.s+t,ei.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ei),e.getHSL(xr);let n=ks(ei.h,xr.h,t),s=ks(ei.s,xr.s,t),r=ks(ei.l,xr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nt=new Te;Te.NAMES=Xh;var Wf=0,Qt=class extends ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wf++}),this.uuid=an(),this.name="",this.type="Material",this.blending=Qi,this.side=on,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Io,this.blendDst=Lo,this.blendEquation=Mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Te(0,0,0),this.blendAlpha=0,this.depthFunc=is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ni,this.stencilZFail=Ni,this.stencilZPass=Ni,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Qi&&(n.blending=this.blending),this.side!==on&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Io&&(n.blendSrc=this.blendSrc),this.blendDst!==Lo&&(n.blendDst=this.blendDst),this.blendEquation!==Mi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==is&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==yu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ni&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ni&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ni&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Sn=class extends Qt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=Ph,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var bt=new P,wr=new ge,St=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=pl,this.updateRanges=[],this.gpuType=yn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)wr.fromBufferAttribute(this,t),wr.applyMatrix3(e),this.setXY(t,wr.x,wr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix3(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix4(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyNormalMatrix(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.transformDirection(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=gn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=rt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=gn(t,this.array)),t}setX(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=gn(t,this.array)),t}setY(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=gn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=gn(t,this.array)),t}setW(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),s=rt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),s=rt(s,this.array),r=rt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==pl&&(e.usage=this.usage),e}};var na=class extends St{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ia=class extends St{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ot=class extends St{constructor(e,t,n){super(new Float32Array(e),t,n)}},Xf=0,sn=new Pe,po=new ft,Xi=new P,$t=new Gt,Rs=new Gt,Et=new P,mt=class i extends ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xf++}),this.uuid=an(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Wh(e)?ia:na)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ge().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return sn.makeRotationFromQuaternion(e),this.applyMatrix4(sn),this}rotateX(e){return sn.makeRotationX(e),this.applyMatrix4(sn),this}rotateY(e){return sn.makeRotationY(e),this.applyMatrix4(sn),this}rotateZ(e){return sn.makeRotationZ(e),this.applyMatrix4(sn),this}translate(e,t,n){return sn.makeTranslation(e,t,n),this.applyMatrix4(sn),this}scale(e,t,n){return sn.makeScale(e,t,n),this.applyMatrix4(sn),this}lookAt(e){return po.lookAt(e),po.updateMatrix(),this.applyMatrix4(po.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xi).negate(),this.translate(Xi.x,Xi.y,Xi.z),this}setFromPoints(e){let t=[];for(let n=0,s=e.length;n<s;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new ot(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];$t.setFromBufferAttribute(r),this.morphTargetsRelative?(Et.addVectors(this.boundingBox.min,$t.min),this.boundingBox.expandByPoint(Et),Et.addVectors(this.boundingBox.max,$t.max),this.boundingBox.expandByPoint(Et)):(this.boundingBox.expandByPoint($t.min),this.boundingBox.expandByPoint($t.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new jt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if($t.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Rs.setFromBufferAttribute(o),this.morphTargetsRelative?(Et.addVectors($t.min,Rs.min),$t.expandByPoint(Et),Et.addVectors($t.max,Rs.max),$t.expandByPoint(Et)):($t.expandByPoint(Rs.min),$t.expandByPoint(Rs.max))}$t.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Et.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Et));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Et.fromBufferAttribute(o,c),l&&(Xi.fromBufferAttribute(e,c),Et.add(Xi)),s=Math.max(s,n.distanceToSquared(Et))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new St(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<n.count;C++)o[C]=new P,l[C]=new P;let c=new P,u=new P,h=new P,d=new ge,f=new ge,g=new ge,y=new P,p=new P;function m(C,U,_){c.fromBufferAttribute(n,C),u.fromBufferAttribute(n,U),h.fromBufferAttribute(n,_),d.fromBufferAttribute(r,C),f.fromBufferAttribute(r,U),g.fromBufferAttribute(r,_),u.sub(c),h.sub(c),f.sub(d),g.sub(d);let b=1/(f.x*g.y-g.x*f.y);isFinite(b)&&(y.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(b),p.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(b),o[C].add(y),o[U].add(y),o[_].add(y),l[C].add(p),l[U].add(p),l[_].add(p))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let C=0,U=x.length;C<U;++C){let _=x[C],b=_.start,I=_.count;for(let N=b,F=b+I;N<F;N+=3)m(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let v=new P,w=new P,R=new P,T=new P;function M(C){R.fromBufferAttribute(s,C),T.copy(R);let U=o[C];v.copy(U),v.sub(R.multiplyScalar(R.dot(U))).normalize(),w.crossVectors(T,U);let b=w.dot(l[C])<0?-1:1;a.setXYZW(C,v.x,v.y,v.z,b)}for(let C=0,U=x.length;C<U;++C){let _=x[C],b=_.start,I=_.count;for(let N=b,F=b+I;N<F;N+=3)M(e.getX(N+0)),M(e.getX(N+1)),M(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new St(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new P,r=new P,a=new P,o=new P,l=new P,c=new P,u=new P,h=new P;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),y=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,p),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,p),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Et.fromBufferAttribute(e,t),Et.normalize(),e.setXYZ(t,Et.x,Et.y,Et.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u),f=0,g=0;for(let y=0,p=l.length;y<p;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*u;for(let m=0;m<u;m++)d[g++]=c[f++]}return new St(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Lu=new Pe,vi=new hs,br=new jt,Uu=new P,Mr=new P,Sr=new P,Ar=new P,mo=new P,Tr=new P,Du=new P,Er=new P,Mt=class extends ft{constructor(e=new mt,t=new Sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Tr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],h=r[l];u!==0&&(mo.fromBufferAttribute(h,e),a?Tr.addScaledVector(mo,u):Tr.addScaledVector(mo.sub(t),u))}t.add(Tr)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),br.copy(n.boundingSphere),br.applyMatrix4(r),vi.copy(e.ray).recast(e.near),!(br.containsPoint(vi.origin)===!1&&(vi.intersectSphere(br,Uu)===null||vi.origin.distanceToSquared(Uu)>(e.far-e.near)**2))&&(Lu.copy(r).invert(),vi.copy(e.ray).applyMatrix4(Lu),!(n.boundingBox!==null&&vi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,vi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=d.length;g<y;g++){let p=d[g],m=a[p.materialIndex],x=Math.max(p.start,f.start),v=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let w=x,R=v;w<R;w+=3){let T=o.getX(w),M=o.getX(w+1),C=o.getX(w+2);s=Rr(this,m,e,n,c,u,h,T,M,C),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let p=g,m=y;p<m;p+=3){let x=o.getX(p),v=o.getX(p+1),w=o.getX(p+2);s=Rr(this,a,e,n,c,u,h,x,v,w),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,y=d.length;g<y;g++){let p=d[g],m=a[p.materialIndex],x=Math.max(p.start,f.start),v=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let w=x,R=v;w<R;w+=3){let T=w,M=w+1,C=w+2;s=Rr(this,m,e,n,c,u,h,T,M,C),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let p=g,m=y;p<m;p+=3){let x=p,v=p+1,w=p+2;s=Rr(this,a,e,n,c,u,h,x,v,w),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function qf(i,e,t,n,s,r,a,o){let l;if(e.side===qt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===on,o),l===null)return null;Er.copy(o),Er.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Er);return c<t.near||c>t.far?null:{distance:c,point:Er.clone(),object:i}}function Rr(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Mr),i.getVertexPosition(l,Sr),i.getVertexPosition(c,Ar);let u=qf(i,e,t,n,Mr,Sr,Ar,Du);if(u){let h=new P;Si.getBarycoord(Du,Mr,Sr,Ar,h),s&&(u.uv=Si.getInterpolatedAttribute(s,o,l,c,h,new ge)),r&&(u.uv1=Si.getInterpolatedAttribute(r,o,l,c,h,new ge)),a&&(u.normal=Si.getInterpolatedAttribute(a,o,l,c,h,new P),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new P,materialIndex:0};Si.getNormal(Mr,Sr,Ar,d.normal),u.face=d,u.barycoord=h}return u}var Ws=class i extends mt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ot(c,3)),this.setAttribute("normal",new ot(u,3)),this.setAttribute("uv",new ot(h,2));function g(y,p,m,x,v,w,R,T,M,C,U){let _=w/M,b=R/C,I=w/2,N=R/2,F=T/2,Z=M+1,z=C+1,q=0,B=0,ie=new P;for(let j=0;j<z;j++){let te=j*b-N;for(let be=0;be<Z;be++){let De=be*_-I;ie[y]=De*x,ie[p]=te*v,ie[m]=F,c.push(ie.x,ie.y,ie.z),ie[y]=0,ie[p]=0,ie[m]=T>0?1:-1,u.push(ie.x,ie.y,ie.z),h.push(be/M),h.push(1-j/C),q+=1}}for(let j=0;j<C;j++)for(let te=0;te<M;te++){let be=d+te+Z*j,De=d+te+Z*(j+1),X=d+(te+1)+Z*(j+1),Q=d+(te+1)+Z*j;l.push(be,De,Q),l.push(De,X,Q),B+=6}o.addGroup(f,B,U),f+=B,d+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ds(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Bt(i){let e={};for(let t=0;t<i.length;t++){let n=ds(i[t]);for(let s in n)e[s]=n[s]}return e}function Yf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function qh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:je.workingColorSpace}var Zf={clone:ds,merge:Bt},Kf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,An=class extends Qt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Kf,this.fragmentShader=Jf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ds(e.uniforms),this.uniformsGroups=Yf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},sa=class extends ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pe,this.projectionMatrix=new Pe,this.projectionMatrixInverse=new Pe,this.coordinateSystem=Fn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ti=new P,Nu=new ge,ku=new ge,Lt=class extends sa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=us*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ns*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return us*2*Math.atan(Math.tan(Ns*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ti.x,ti.y).multiplyScalar(-e/ti.z),ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ti.x,ti.y).multiplyScalar(-e/ti.z)}getViewSize(e,t){return this.getViewBounds(e,Nu,ku),t.subVectors(ku,Nu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ns*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},qi=-90,Yi=1,vl=class extends ft{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Lt(qi,Yi,e,t);s.layers=this.layers,this.add(s);let r=new Lt(qi,Yi,e,t);r.layers=this.layers,this.add(r);let a=new Lt(qi,Yi,e,t);a.layers=this.layers,this.add(a);let o=new Lt(qi,Yi,e,t);o.layers=this.layers,this.add(o);let l=new Lt(qi,Yi,e,t);l.layers=this.layers,this.add(l);let c=new Lt(qi,Yi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Fn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===jr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ra=class extends Ct{constructor(e,t,n,s,r,a,o,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:ss,super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},_l=class extends Gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ra(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Xt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ws(5,5,5),r=new An({name:"CubemapFromEquirect",uniforms:ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qt,blending:si});r.uniforms.tEquirect.value=t;let a=new Mt(s,r),o=t.minFilter;return t.minFilter===bn&&(t.minFilter=Xt),new vl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},go=new P,$f=new P,jf=new Ge,kn=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=go.subVectors(n,t).cross($f.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(go),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||jf.getNormalMatrix(e),s=this.coplanarPoint(go).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},_i=new jt,Cr=new P,Xs=class{constructor(e=new kn,t=new kn,n=new kn,s=new kn,r=new kn,a=new kn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Fn){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],u=s[5],h=s[6],d=s[7],f=s[8],g=s[9],y=s[10],p=s[11],m=s[12],x=s[13],v=s[14],w=s[15];if(n[0].setComponents(l-r,d-c,p-f,w-m).normalize(),n[1].setComponents(l+r,d+c,p+f,w+m).normalize(),n[2].setComponents(l+a,d+u,p+g,w+x).normalize(),n[3].setComponents(l-a,d-u,p-g,w-x).normalize(),n[4].setComponents(l-o,d-h,p-y,w-v).normalize(),t===Fn)n[5].setComponents(l+o,d+h,p+y,w+v).normalize();else if(t===jr)n[5].setComponents(o,h,y,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_i.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_i.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_i)}intersectsSprite(e){return _i.center.set(0,0,0),_i.radius=.7071067811865476,_i.applyMatrix4(e.matrixWorld),this.intersectsSphere(_i)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Cr.x=s.normal.x>0?e.max.x:e.min.x,Cr.y=s.normal.y>0?e.max.y:e.min.y,Cr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Cr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Yh(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Qf(i){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){let g=h[d],y=h[f];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++d,h[d]=y)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){let y=h[f];i.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var aa=class i extends mt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,h=e/o,d=t/l,f=[],g=[],y=[],p=[];for(let m=0;m<u;m++){let x=m*d-a;for(let v=0;v<c;v++){let w=v*h-r;g.push(w,-x,0),y.push(0,0,1),p.push(v/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<o;x++){let v=x+c*m,w=x+c*(m+1),R=x+1+c*(m+1),T=x+1+c*m;f.push(v,w,T),f.push(w,R,T)}this.setIndex(f),this.setAttribute("position",new ot(g,3)),this.setAttribute("normal",new ot(y,3)),this.setAttribute("uv",new ot(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},ep=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tp=`#ifdef USE_ALPHAHASH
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
#endif`,np=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ip=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ap=`#ifdef USE_AOMAP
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
#endif`,op=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lp=`#ifdef USE_BATCHING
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
#endif`,cp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,up=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fp=`#ifdef USE_IRIDESCENCE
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
#endif`,pp=`#ifdef USE_BUMPMAP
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
#endif`,mp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_p=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,xp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,wp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,bp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Mp=`#define PI 3.141592653589793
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
} // validated`,Sp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ap=`vec3 transformedNormal = objectNormal;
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
#endif`,Tp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ep=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ip=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Lp=`#ifdef USE_ENVMAP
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
#endif`,Up=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Dp=`#ifdef USE_ENVMAP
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
#endif`,Np=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kp=`#ifdef USE_ENVMAP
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
#endif`,Op=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gp=`#ifdef USE_GRADIENTMAP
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
}`,Hp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xp=`uniform bool receiveShadow;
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
#endif`,qp=`#ifdef USE_ENVMAP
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
#endif`,Yp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Kp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$p=`PhysicalMaterial material;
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
#endif`,jp=`struct PhysicalMaterial {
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
}`,Qp=`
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
#endif`,em=`#if defined( RE_IndirectDiffuse )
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
#endif`,tm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,nm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,im=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,am=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,om=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cm=`#if defined( USE_POINTS_UV )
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
#endif`,um=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,pm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mm=`#ifdef USE_MORPHTARGETS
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
#endif`,gm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ym=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_m=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,bm=`#ifdef USE_NORMALMAP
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
#endif`,Mm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Am=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Tm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Em=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Cm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Im=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Lm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Um=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Dm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Nm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,km=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Om=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Fm=`float getShadowMask() {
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
}`,Bm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zm=`#ifdef USE_SKINNING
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
#endif`,Gm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hm=`#ifdef USE_SKINNING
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
#endif`,Vm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ym=`#ifdef USE_TRANSMISSION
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
#endif`,Zm=`#ifdef USE_TRANSMISSION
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
#endif`,Km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Qm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,eg=`uniform sampler2D t2D;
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
}`,tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ng=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rg=`#include <common>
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
}`,ag=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,og=`#define DISTANCE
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
}`,lg=`#define DISTANCE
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
}`,cg=`varying vec3 vWorldDirection;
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
}`,hg=`uniform float scale;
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
}`,dg=`uniform vec3 diffuse;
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
}`,fg=`#include <common>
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
}`,pg=`uniform vec3 diffuse;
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
}`,mg=`#define LAMBERT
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
}`,gg=`#define LAMBERT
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
}`,yg=`#define MATCAP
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
}`,vg=`#define MATCAP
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
}`,_g=`#define NORMAL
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
}`,xg=`#define NORMAL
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
}`,wg=`#define PHONG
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
}`,bg=`#define PHONG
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
}`,Mg=`#define STANDARD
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
}`,Sg=`#define STANDARD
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
}`,Ag=`#define TOON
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
}`,Tg=`#define TOON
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
}`,Eg=`uniform float size;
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
}`,Rg=`uniform vec3 diffuse;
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
}`,Cg=`#include <common>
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
}`,Pg=`uniform vec3 color;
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
}`,Ig=`uniform float rotation;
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
}`,Lg=`uniform vec3 diffuse;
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
}`,He={alphahash_fragment:ep,alphahash_pars_fragment:tp,alphamap_fragment:np,alphamap_pars_fragment:ip,alphatest_fragment:sp,alphatest_pars_fragment:rp,aomap_fragment:ap,aomap_pars_fragment:op,batching_pars_vertex:lp,batching_vertex:cp,begin_vertex:up,beginnormal_vertex:hp,bsdfs:dp,iridescence_fragment:fp,bumpmap_pars_fragment:pp,clipping_planes_fragment:mp,clipping_planes_pars_fragment:gp,clipping_planes_pars_vertex:yp,clipping_planes_vertex:vp,color_fragment:_p,color_pars_fragment:xp,color_pars_vertex:wp,color_vertex:bp,common:Mp,cube_uv_reflection_fragment:Sp,defaultnormal_vertex:Ap,displacementmap_pars_vertex:Tp,displacementmap_vertex:Ep,emissivemap_fragment:Rp,emissivemap_pars_fragment:Cp,colorspace_fragment:Pp,colorspace_pars_fragment:Ip,envmap_fragment:Lp,envmap_common_pars_fragment:Up,envmap_pars_fragment:Dp,envmap_pars_vertex:Np,envmap_physical_pars_fragment:qp,envmap_vertex:kp,fog_vertex:Op,fog_pars_vertex:Fp,fog_fragment:Bp,fog_pars_fragment:zp,gradientmap_pars_fragment:Gp,lightmap_pars_fragment:Hp,lights_lambert_fragment:Vp,lights_lambert_pars_fragment:Wp,lights_pars_begin:Xp,lights_toon_fragment:Yp,lights_toon_pars_fragment:Zp,lights_phong_fragment:Kp,lights_phong_pars_fragment:Jp,lights_physical_fragment:$p,lights_physical_pars_fragment:jp,lights_fragment_begin:Qp,lights_fragment_maps:em,lights_fragment_end:tm,logdepthbuf_fragment:nm,logdepthbuf_pars_fragment:im,logdepthbuf_pars_vertex:sm,logdepthbuf_vertex:rm,map_fragment:am,map_pars_fragment:om,map_particle_fragment:lm,map_particle_pars_fragment:cm,metalnessmap_fragment:um,metalnessmap_pars_fragment:hm,morphinstance_vertex:dm,morphcolor_vertex:fm,morphnormal_vertex:pm,morphtarget_pars_vertex:mm,morphtarget_vertex:gm,normal_fragment_begin:ym,normal_fragment_maps:vm,normal_pars_fragment:_m,normal_pars_vertex:xm,normal_vertex:wm,normalmap_pars_fragment:bm,clearcoat_normal_fragment_begin:Mm,clearcoat_normal_fragment_maps:Sm,clearcoat_pars_fragment:Am,iridescence_pars_fragment:Tm,opaque_fragment:Em,packing:Rm,premultiplied_alpha_fragment:Cm,project_vertex:Pm,dithering_fragment:Im,dithering_pars_fragment:Lm,roughnessmap_fragment:Um,roughnessmap_pars_fragment:Dm,shadowmap_pars_fragment:Nm,shadowmap_pars_vertex:km,shadowmap_vertex:Om,shadowmask_pars_fragment:Fm,skinbase_vertex:Bm,skinning_pars_vertex:zm,skinning_vertex:Gm,skinnormal_vertex:Hm,specularmap_fragment:Vm,specularmap_pars_fragment:Wm,tonemapping_fragment:Xm,tonemapping_pars_fragment:qm,transmission_fragment:Ym,transmission_pars_fragment:Zm,uv_pars_fragment:Km,uv_pars_vertex:Jm,uv_vertex:$m,worldpos_vertex:jm,background_vert:Qm,background_frag:eg,backgroundCube_vert:tg,backgroundCube_frag:ng,cube_vert:ig,cube_frag:sg,depth_vert:rg,depth_frag:ag,distanceRGBA_vert:og,distanceRGBA_frag:lg,equirect_vert:cg,equirect_frag:ug,linedashed_vert:hg,linedashed_frag:dg,meshbasic_vert:fg,meshbasic_frag:pg,meshlambert_vert:mg,meshlambert_frag:gg,meshmatcap_vert:yg,meshmatcap_frag:vg,meshnormal_vert:_g,meshnormal_frag:xg,meshphong_vert:wg,meshphong_frag:bg,meshphysical_vert:Mg,meshphysical_frag:Sg,meshtoon_vert:Ag,meshtoon_frag:Tg,points_vert:Eg,points_frag:Rg,shadow_vert:Cg,shadow_frag:Pg,sprite_vert:Ig,sprite_frag:Lg},ae={common:{diffuse:{value:new Te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new Te(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},wn={basic:{uniforms:Bt([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:Bt([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new Te(0)}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:Bt([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new Te(0)},specular:{value:new Te(1118481)},shininess:{value:30}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:Bt([ae.common,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.roughnessmap,ae.metalnessmap,ae.fog,ae.lights,{emissive:{value:new Te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:Bt([ae.common,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.gradientmap,ae.fog,ae.lights,{emissive:{value:new Te(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:Bt([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:Bt([ae.points,ae.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:Bt([ae.common,ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:Bt([ae.common,ae.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:Bt([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:Bt([ae.sprite,ae.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distanceRGBA:{uniforms:Bt([ae.common,ae.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distanceRGBA_vert,fragmentShader:He.distanceRGBA_frag},shadow:{uniforms:Bt([ae.lights,ae.fog,{color:{value:new Te(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};wn.physical={uniforms:Bt([wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new Te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new Te(0)},specularColor:{value:new Te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};var Pr={r:0,b:0,g:0},xi=new Mn,Ug=new Pe;function Dg(i,e,t,n,s,r,a){let o=new Te(0),l=r===!0?0:1,c,u,h=null,d=0,f=null;function g(x){let v=x.isScene===!0?x.background:null;return v&&v.isTexture&&(v=(x.backgroundBlurriness>0?t:e).get(v)),v}function y(x){let v=!1,w=g(x);w===null?m(o,l):w&&w.isColor&&(m(w,1),v=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(x,v){let w=g(v);w&&(w.isCubeTexture||w.mapping===Da)?(u===void 0&&(u=new Mt(new Ws(1,1,1),new An({name:"BackgroundCubeMaterial",uniforms:ds(wn.backgroundCube.uniforms),vertexShader:wn.backgroundCube.vertexShader,fragmentShader:wn.backgroundCube.fragmentShader,side:qt,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,T,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),xi.copy(v.backgroundRotation),xi.x*=-1,xi.y*=-1,xi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(xi.y*=-1,xi.z*=-1),u.material.uniforms.envMap.value=w,u.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Ug.makeRotationFromEuler(xi)),u.material.toneMapped=je.getTransfer(w.colorSpace)!==ht,(h!==w||d!==w.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=w,d=w.version,f=i.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new Mt(new aa(2,2),new An({name:"BackgroundMaterial",uniforms:ds(wn.background.uniforms),vertexShader:wn.background.vertexShader,fragmentShader:wn.background.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=je.getTransfer(w.colorSpace)!==ht,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(h!==w||d!==w.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=w,d=w.version,f=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function m(x,v){x.getRGB(Pr,qh(i)),n.buffers.color.setClear(Pr.r,Pr.g,Pr.b,v,a)}return{getClearColor:function(){return o},setClearColor:function(x,v=1){o.set(x),l=v,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,m(o,l)},render:y,addToRenderList:p}}function Ng(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(_,b,I,N,F){let Z=!1,z=h(N,I,b);r!==z&&(r=z,c(r.object)),Z=f(_,N,I,F),Z&&g(_,N,I,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,w(_,b,I,N),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return i.createVertexArray()}function c(_){return i.bindVertexArray(_)}function u(_){return i.deleteVertexArray(_)}function h(_,b,I){let N=I.wireframe===!0,F=n[_.id];F===void 0&&(F={},n[_.id]=F);let Z=F[b.id];Z===void 0&&(Z={},F[b.id]=Z);let z=Z[N];return z===void 0&&(z=d(l()),Z[N]=z),z}function d(_){let b=[],I=[],N=[];for(let F=0;F<t;F++)b[F]=0,I[F]=0,N[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:I,attributeDivisors:N,object:_,attributes:{},index:null}}function f(_,b,I,N){let F=r.attributes,Z=b.attributes,z=0,q=I.getAttributes();for(let B in q)if(q[B].location>=0){let j=F[B],te=Z[B];if(te===void 0&&(B==="instanceMatrix"&&_.instanceMatrix&&(te=_.instanceMatrix),B==="instanceColor"&&_.instanceColor&&(te=_.instanceColor)),j===void 0||j.attribute!==te||te&&j.data!==te.data)return!0;z++}return r.attributesNum!==z||r.index!==N}function g(_,b,I,N){let F={},Z=b.attributes,z=0,q=I.getAttributes();for(let B in q)if(q[B].location>=0){let j=Z[B];j===void 0&&(B==="instanceMatrix"&&_.instanceMatrix&&(j=_.instanceMatrix),B==="instanceColor"&&_.instanceColor&&(j=_.instanceColor));let te={};te.attribute=j,j&&j.data&&(te.data=j.data),F[B]=te,z++}r.attributes=F,r.attributesNum=z,r.index=N}function y(){let _=r.newAttributes;for(let b=0,I=_.length;b<I;b++)_[b]=0}function p(_){m(_,0)}function m(_,b){let I=r.newAttributes,N=r.enabledAttributes,F=r.attributeDivisors;I[_]=1,N[_]===0&&(i.enableVertexAttribArray(_),N[_]=1),F[_]!==b&&(i.vertexAttribDivisor(_,b),F[_]=b)}function x(){let _=r.newAttributes,b=r.enabledAttributes;for(let I=0,N=b.length;I<N;I++)b[I]!==_[I]&&(i.disableVertexAttribArray(I),b[I]=0)}function v(_,b,I,N,F,Z,z){z===!0?i.vertexAttribIPointer(_,b,I,F,Z):i.vertexAttribPointer(_,b,I,N,F,Z)}function w(_,b,I,N){y();let F=N.attributes,Z=I.getAttributes(),z=b.defaultAttributeValues;for(let q in Z){let B=Z[q];if(B.location>=0){let ie=F[q];if(ie===void 0&&(q==="instanceMatrix"&&_.instanceMatrix&&(ie=_.instanceMatrix),q==="instanceColor"&&_.instanceColor&&(ie=_.instanceColor)),ie!==void 0){let j=ie.normalized,te=ie.itemSize,be=e.get(ie);if(be===void 0)continue;let De=be.buffer,X=be.type,Q=be.bytesPerElement,re=X===i.INT||X===i.UNSIGNED_INT||ie.gpuType===ec;if(ie.isInterleavedBufferAttribute){let le=ie.data,Ie=le.stride,xe=ie.offset;if(le.isInstancedInterleavedBuffer){for(let Be=0;Be<B.locationSize;Be++)m(B.location+Be,le.meshPerAttribute);_.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Be=0;Be<B.locationSize;Be++)p(B.location+Be);i.bindBuffer(i.ARRAY_BUFFER,De);for(let Be=0;Be<B.locationSize;Be++)v(B.location+Be,te/B.locationSize,X,j,Ie*Q,(xe+te/B.locationSize*Be)*Q,re)}else{if(ie.isInstancedBufferAttribute){for(let le=0;le<B.locationSize;le++)m(B.location+le,ie.meshPerAttribute);_.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let le=0;le<B.locationSize;le++)p(B.location+le);i.bindBuffer(i.ARRAY_BUFFER,De);for(let le=0;le<B.locationSize;le++)v(B.location+le,te/B.locationSize,X,j,te*Q,te/B.locationSize*le*Q,re)}}else if(z!==void 0){let j=z[q];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(B.location,j);break;case 3:i.vertexAttrib3fv(B.location,j);break;case 4:i.vertexAttrib4fv(B.location,j);break;default:i.vertexAttrib1fv(B.location,j)}}}}x()}function R(){C();for(let _ in n){let b=n[_];for(let I in b){let N=b[I];for(let F in N)u(N[F].object),delete N[F];delete b[I]}delete n[_]}}function T(_){if(n[_.id]===void 0)return;let b=n[_.id];for(let I in b){let N=b[I];for(let F in N)u(N[F].object),delete N[F];delete b[I]}delete n[_.id]}function M(_){for(let b in n){let I=n[b];if(I[_.id]===void 0)continue;let N=I[_.id];for(let F in N)u(N[F].object),delete N[F];delete I[_.id]}}function C(){U(),a=!0,r!==s&&(r=s,c(r.object))}function U(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:U,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfProgram:M,initAttributes:y,enableAttribute:p,disableUnusedAttributes:x}}function kg(i,e,t){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function a(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function o(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];t.update(f,n,1)}function l(c,u,h,d){if(h===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],u[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let g=0;for(let y=0;y<h;y++)g+=u[y];for(let y=0;y<d.length;y++)t.update(g,n,d[y])}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Og(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let M=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(M){return!(M!==rn&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(M){let C=M===rr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==zn&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&M!==yn&&!C)}function l(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control");if(d===!0){let M=e.get("EXT_clip_control");M.clipControlEXT(M.LOWER_LEFT_EXT,M.ZERO_TO_ONE_EXT)}let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:x,maxVaryings:v,maxFragmentUniforms:w,vertexTextures:R,maxSamples:T}}function Fg(i){let e=this,t=null,n=0,s=!1,r=!1,a=new kn,o=new Ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let g=h.clippingPlanes,y=h.clipIntersection,p=h.clipShadows,m=i.get(h);if(!s||g===null||g.length===0||r&&!p)r?u(null):c();else{let x=r?0:n,v=x*4,w=m.clippingState||null;l.value=w,w=u(g,d,v,f);for(let R=0;R!==v;++R)w[R]=t[R];m.clippingState=w,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,g){let y=h!==null?h.length:0,p=null;if(y!==0){if(p=l.value,g!==!0||p===null){let m=f+y*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(p===null||p.length<m)&&(p=new Float32Array(m));for(let v=0,w=f;v!==y;++v,w+=4)a.copy(h[v]).applyMatrix4(x,o),a.normal.toArray(p,w),p[w+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,p}}function Bg(i){let e=new WeakMap;function t(a,o){return o===zo?a.mapping=ss:o===Go&&(a.mapping=rs),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===zo||o===Go)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new _l(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var oi=class extends sa{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},$i=4,Ou=[.125,.215,.35,.446,.526,.582],Ai=20,yo=new oi,Fu=new Te,vo=null,_o=0,xo=0,wo=!1,bi=(1+Math.sqrt(5))/2,Zi=1/bi,Bu=[new P(-bi,Zi,0),new P(bi,Zi,0),new P(-Zi,0,bi),new P(Zi,0,bi),new P(0,bi,-Zi),new P(0,bi,Zi),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],oa=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){vo=this._renderer.getRenderTarget(),_o=this._renderer.getActiveCubeFace(),xo=this._renderer.getActiveMipmapLevel(),wo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(vo,_o,xo),this._renderer.xr.enabled=wo,e.scissorTest=!1,Ir(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ss||e.mapping===rs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),vo=this._renderer.getRenderTarget(),_o=this._renderer.getActiveCubeFace(),xo=this._renderer.getActiveMipmapLevel(),wo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Xt,minFilter:Xt,generateMipmaps:!1,type:rr,format:rn,colorSpace:Pt,depthBuffer:!1},s=zu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zu(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=zg(r)),this._blurMaterial=Gg(r,e,t)}return s}_compileMaterial(e){let t=new Mt(this._lodPlanes[0],e);this._renderer.compile(t,yo)}_sceneToCubeUV(e,t,n,s){let o=new Lt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(Fu),u.toneMapping=ri,u.autoClear=!1;let f=new Sn({name:"PMREM.Background",side:qt,depthWrite:!1,depthTest:!1}),g=new Mt(new Ws,f),y=!1,p=e.background;p?p.isColor&&(f.color.copy(p),e.background=null,y=!0):(f.color.copy(Fu),y=!0);for(let m=0;m<6;m++){let x=m%3;x===0?(o.up.set(0,l[m],0),o.lookAt(c[m],0,0)):x===1?(o.up.set(0,0,l[m]),o.lookAt(0,c[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,c[m]));let v=this._cubeSize;Ir(s,x*v,m>2?v:0,v,v),u.setRenderTarget(s),y&&u.render(g,o),u.render(e,o)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=h,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ss||e.mapping===rs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Gu());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Mt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Ir(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,yo)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Bu[(s-r-1)%Bu.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Mt(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ai-1),y=r/g,p=isFinite(r)?1+Math.floor(u*y):Ai;p>Ai&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ai}`);let m=[],x=0;for(let M=0;M<Ai;++M){let C=M/y,U=Math.exp(-C*C/2);m.push(U),M===0?x+=U:M<p&&(x+=2*U)}for(let M=0;M<m.length;M++)m[M]=m[M]/x;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-n;let w=this._sizeLods[s],R=3*w*(s>v-$i?s-v+$i:0),T=4*(this._cubeSize-w);Ir(t,R,T,3*w,2*w),l.setRenderTarget(t),l.render(h,yo)}};function zg(i){let e=[],t=[],n=[],s=i,r=i-$i+1+Ou.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-$i?l=Ou[a-i+$i-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,y=3,p=2,m=1,x=new Float32Array(y*g*f),v=new Float32Array(p*g*f),w=new Float32Array(m*g*f);for(let T=0;T<f;T++){let M=T%3*2/3-1,C=T>2?0:-1,U=[M,C,0,M+2/3,C,0,M+2/3,C+1,0,M,C,0,M+2/3,C+1,0,M,C+1,0];x.set(U,y*g*T),v.set(d,p*g*T);let _=[T,T,T,T,T,T];w.set(_,m*g*T)}let R=new mt;R.setAttribute("position",new St(x,y)),R.setAttribute("uv",new St(v,p)),R.setAttribute("faceIndex",new St(w,m)),e.push(R),s>$i&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function zu(i,e,t){let n=new Gn(i,e,t);return n.texture.mapping=Da,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ir(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Gg(i,e,t){let n=new Float32Array(Ai),s=new P(0,1,0);return new An({name:"SphericalGaussianBlur",defines:{n:Ai,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:cc(),fragmentShader:`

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
		`,blending:si,depthTest:!1,depthWrite:!1})}function Gu(){return new An({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:cc(),fragmentShader:`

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
		`,blending:si,depthTest:!1,depthWrite:!1})}function Hu(){return new An({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:cc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:si,depthTest:!1,depthWrite:!1})}function cc(){return`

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
	`}function Hg(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===zo||l===Go,u=l===ss||l===rs;if(c||u){let h=e.get(o),d=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new oa(i)),h=c?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{let f=o.image;return c&&f&&f.height>0||u&&f&&s(f)?(t===null&&(t=new oa(i)),h=c?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function s(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Vg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Zr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Wg(i,e,t,n){let s={},r=new WeakMap;function a(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let y=d.morphAttributes[g];for(let p=0,m=y.length;p<m;p++)e.remove(y[p])}d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(h,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(h){let d=h.attributes;for(let g in d)e.update(d[g],i.ARRAY_BUFFER);let f=h.morphAttributes;for(let g in f){let y=f[g];for(let p=0,m=y.length;p<m;p++)e.update(y[p],i.ARRAY_BUFFER)}}function c(h){let d=[],f=h.index,g=h.attributes.position,y=0;if(f!==null){let x=f.array;y=f.version;for(let v=0,w=x.length;v<w;v+=3){let R=x[v+0],T=x[v+1],M=x[v+2];d.push(R,T,T,M,M,R)}}else if(g!==void 0){let x=g.array;y=g.version;for(let v=0,w=x.length/3-1;v<w;v+=3){let R=v+0,T=v+1,M=v+2;d.push(R,T,T,M,M,R)}}else return;let p=new(Wh(d)?ia:na)(d,1);p.version=y;let m=r.get(h);m&&e.remove(m),r.set(h,p)}function u(h){let d=r.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return r.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function Xg(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*a),t.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*a,g),t.update(f,n,g))}function u(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];t.update(p,n,1)}function h(d,f,g,y){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<d.length;m++)c(d[m]/a,f[m],y[m]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,y,0,g);let m=0;for(let x=0;x<g;x++)m+=f[x];for(let x=0;x<y.length;x++)t.update(m,n,y[x])}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function qg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Yg(i,e,t){let n=new WeakMap,s=new tt;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==h){let U=function(){M.dispose(),n.delete(o),o.removeEventListener("dispose",U)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],v=0;f===!0&&(v=1),g===!0&&(v=2),y===!0&&(v=3);let w=o.attributes.position.count*v,R=1;w>e.maxTextureSize&&(R=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let T=new Float32Array(w*R*4*h),M=new ea(T,w,R,h);M.type=yn,M.needsUpdate=!0;let C=v*4;for(let _=0;_<h;_++){let b=p[_],I=m[_],N=x[_],F=w*R*4*_;for(let Z=0;Z<b.count;Z++){let z=Z*C;f===!0&&(s.fromBufferAttribute(b,Z),T[F+z+0]=s.x,T[F+z+1]=s.y,T[F+z+2]=s.z,T[F+z+3]=0),g===!0&&(s.fromBufferAttribute(I,Z),T[F+z+4]=s.x,T[F+z+5]=s.y,T[F+z+6]=s.z,T[F+z+7]=0),y===!0&&(s.fromBufferAttribute(N,Z),T[F+z+8]=s.x,T[F+z+9]=s.y,T[F+z+10]=s.z,T[F+z+11]=N.itemSize===4?s.w:1)}}d={count:h,texture:M,size:new ge(w,R)},n.set(o,d),o.addEventListener("dispose",U)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Zg(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var la=class extends Ct{constructor(e,t,n,s,r,a,o,l,c,u=es){if(u!==es&&u!==os)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===es&&(n=Ti),n===void 0&&u===os&&(n=as),super(null,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Ot,this.minFilter=l!==void 0?l:Ot,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Zh=new Ct,Vu=new la(1,1),Kh=new ea,Jh=new yl,$h=new ra,Wu=[],Xu=[],qu=new Float32Array(16),Yu=new Float32Array(9),Zu=new Float32Array(4);function gs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Wu[s];if(r===void 0&&(r=new Float32Array(s),Wu[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function At(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Tt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Oa(i,e){let t=Xu[e];t===void 0&&(t=new Int32Array(e),Xu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Kg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Jg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;i.uniform2fv(this.addr,e),Tt(t,e)}}function $g(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(At(t,e))return;i.uniform3fv(this.addr,e),Tt(t,e)}}function jg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;i.uniform4fv(this.addr,e),Tt(t,e)}}function Qg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Tt(t,e)}else{if(At(t,n))return;Zu.set(n),i.uniformMatrix2fv(this.addr,!1,Zu),Tt(t,n)}}function e0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Tt(t,e)}else{if(At(t,n))return;Yu.set(n),i.uniformMatrix3fv(this.addr,!1,Yu),Tt(t,n)}}function t0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Tt(t,e)}else{if(At(t,n))return;qu.set(n),i.uniformMatrix4fv(this.addr,!1,qu),Tt(t,n)}}function n0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function i0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;i.uniform2iv(this.addr,e),Tt(t,e)}}function s0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;i.uniform3iv(this.addr,e),Tt(t,e)}}function r0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;i.uniform4iv(this.addr,e),Tt(t,e)}}function a0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function o0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;i.uniform2uiv(this.addr,e),Tt(t,e)}}function l0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;i.uniform3uiv(this.addr,e),Tt(t,e)}}function c0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;i.uniform4uiv(this.addr,e),Tt(t,e)}}function u0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Vu.compareFunction=Vh,r=Vu):r=Zh,t.setTexture2D(e||r,s)}function h0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Jh,s)}function d0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||$h,s)}function f0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Kh,s)}function p0(i){switch(i){case 5126:return Kg;case 35664:return Jg;case 35665:return $g;case 35666:return jg;case 35674:return Qg;case 35675:return e0;case 35676:return t0;case 5124:case 35670:return n0;case 35667:case 35671:return i0;case 35668:case 35672:return s0;case 35669:case 35673:return r0;case 5125:return a0;case 36294:return o0;case 36295:return l0;case 36296:return c0;case 35678:case 36198:case 36298:case 36306:case 35682:return u0;case 35679:case 36299:case 36307:return h0;case 35680:case 36300:case 36308:case 36293:return d0;case 36289:case 36303:case 36311:case 36292:return f0}}function m0(i,e){i.uniform1fv(this.addr,e)}function g0(i,e){let t=gs(e,this.size,2);i.uniform2fv(this.addr,t)}function y0(i,e){let t=gs(e,this.size,3);i.uniform3fv(this.addr,t)}function v0(i,e){let t=gs(e,this.size,4);i.uniform4fv(this.addr,t)}function _0(i,e){let t=gs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function x0(i,e){let t=gs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function w0(i,e){let t=gs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function b0(i,e){i.uniform1iv(this.addr,e)}function M0(i,e){i.uniform2iv(this.addr,e)}function S0(i,e){i.uniform3iv(this.addr,e)}function A0(i,e){i.uniform4iv(this.addr,e)}function T0(i,e){i.uniform1uiv(this.addr,e)}function E0(i,e){i.uniform2uiv(this.addr,e)}function R0(i,e){i.uniform3uiv(this.addr,e)}function C0(i,e){i.uniform4uiv(this.addr,e)}function P0(i,e,t){let n=this.cache,s=e.length,r=Oa(t,s);At(n,r)||(i.uniform1iv(this.addr,r),Tt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Zh,r[a])}function I0(i,e,t){let n=this.cache,s=e.length,r=Oa(t,s);At(n,r)||(i.uniform1iv(this.addr,r),Tt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Jh,r[a])}function L0(i,e,t){let n=this.cache,s=e.length,r=Oa(t,s);At(n,r)||(i.uniform1iv(this.addr,r),Tt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||$h,r[a])}function U0(i,e,t){let n=this.cache,s=e.length,r=Oa(t,s);At(n,r)||(i.uniform1iv(this.addr,r),Tt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Kh,r[a])}function D0(i){switch(i){case 5126:return m0;case 35664:return g0;case 35665:return y0;case 35666:return v0;case 35674:return _0;case 35675:return x0;case 35676:return w0;case 5124:case 35670:return b0;case 35667:case 35671:return M0;case 35668:case 35672:return S0;case 35669:case 35673:return A0;case 5125:return T0;case 36294:return E0;case 36295:return R0;case 36296:return C0;case 35678:case 36198:case 36298:case 36306:case 35682:return P0;case 35679:case 36299:case 36307:return I0;case 35680:case 36300:case 36308:case 36293:return L0;case 36289:case 36303:case 36311:case 36292:return U0}}var xl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=p0(t.type)}},wl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=D0(t.type)}},bl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},bo=/(\w+)(\])?(\[|\.)?/g;function Ku(i,e){i.seq.push(e),i.map[e.id]=e}function N0(i,e,t){let n=i.name,s=n.length;for(bo.lastIndex=0;;){let r=bo.exec(n),a=bo.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ku(t,c===void 0?new xl(o,i,e):new wl(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new bl(o),Ku(t,h)),t=h}}}var ns=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);N0(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Ju(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var k0=37297,O0=0;function F0(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function B0(i){let e=je.getPrimaries(je.workingColorSpace),t=je.getPrimaries(i),n;switch(e===t?n="":e===$r&&t===Jr?n="LinearDisplayP3ToLinearSRGB":e===Jr&&t===$r&&(n="LinearSRGBToLinearDisplayP3"),i){case Pt:case ka:return[n,"LinearTransferOETF"];case vt:case oc:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function $u(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+F0(i.getShaderSource(e),a)}else return s}function z0(i,e){let t=B0(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function G0(i,e){let t;switch(e){case Kd:t="Linear";break;case Jd:t="Reinhard";break;case $d:t="Cineon";break;case jl:t="ACESFilmic";break;case Qd:t="AgX";break;case ef:t="Neutral";break;case jd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Lr=new P;function H0(){je.getLuminanceCoefficients(Lr);let i=Lr.x.toFixed(4),e=Lr.y.toFixed(4),t=Lr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function V0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Us).join(`
`)}function W0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function X0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Us(i){return i!==""}function ju(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Qu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var q0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ml(i){return i.replace(q0,Z0)}var Y0=new Map;function Z0(i,e){let t=He[e];if(t===void 0){let n=Y0.get(e);if(n!==void 0)t=He[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ml(t)}var K0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function eh(i){return i.replace(K0,J0)}function J0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function th(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function $0(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ch?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Rd?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Nn&&(e="SHADOWMAP_TYPE_VSM"),e}function j0(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ss:case rs:e="ENVMAP_TYPE_CUBE";break;case Da:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Q0(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case rs:e="ENVMAP_MODE_REFRACTION";break}return e}function ey(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ph:e="ENVMAP_BLENDING_MULTIPLY";break;case Yd:e="ENVMAP_BLENDING_MIX";break;case Zd:e="ENVMAP_BLENDING_ADD";break}return e}function ty(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function ny(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=$0(t),c=j0(t),u=Q0(t),h=ey(t),d=ty(t),f=V0(t),g=W0(r),y=s.createProgram(),p,m,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Us).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Us).join(`
`),m.length>0&&(m+=`
`)):(p=[th(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Us).join(`
`),m=[th(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ri?"#define TONE_MAPPING":"",t.toneMapping!==ri?He.tonemapping_pars_fragment:"",t.toneMapping!==ri?G0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,z0("linearToOutputTexel",t.outputColorSpace),H0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Us).join(`
`)),a=Ml(a),a=ju(a,t),a=Qu(a,t),o=Ml(o),o=ju(o,t),o=Qu(o,t),a=eh(a),o=eh(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===vu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===vu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=x+p+a,w=x+m+o,R=Ju(s,s.VERTEX_SHADER,v),T=Ju(s,s.FRAGMENT_SHADER,w);s.attachShader(y,R),s.attachShader(y,T),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function M(b){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(y).trim(),N=s.getShaderInfoLog(R).trim(),F=s.getShaderInfoLog(T).trim(),Z=!0,z=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,R,T);else{let q=$u(s,R,"vertex"),B=$u(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+I+`
`+q+`
`+B)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(N===""||F==="")&&(z=!1);z&&(b.diagnostics={runnable:Z,programLog:I,vertexShader:{log:N,prefix:p},fragmentShader:{log:F,prefix:m}})}s.deleteShader(R),s.deleteShader(T),C=new ns(s,y),U=X0(s,y)}let C;this.getUniforms=function(){return C===void 0&&M(this),C};let U;this.getAttributes=function(){return U===void 0&&M(this),U};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(y,k0)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=O0++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=R,this.fragmentShader=T,this}var iy=0,Sl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Al(e),t.set(e,n)),n}},Al=class{constructor(e){this.id=iy++,this.code=e,this.usedTimes=0}};function sy(i,e,t,n,s,r,a){let o=new ta,l=new Sl,c=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.reverseDepthBuffer,f=s.vertexTextures,g=s.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return c.add(_),_===0?"uv":`uv${_}`}function m(_,b,I,N,F){let Z=N.fog,z=F.geometry,q=_.isMeshStandardMaterial?N.environment:null,B=(_.isMeshStandardMaterial?t:e).get(_.envMap||q),ie=B&&B.mapping===Da?B.image.height:null,j=y[_.type];_.precision!==null&&(g=s.getMaxPrecision(_.precision),g!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",g,"instead."));let te=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,be=te!==void 0?te.length:0,De=0;z.morphAttributes.position!==void 0&&(De=1),z.morphAttributes.normal!==void 0&&(De=2),z.morphAttributes.color!==void 0&&(De=3);let X,Q,re,le;if(j){let Wt=wn[j];X=Wt.vertexShader,Q=Wt.fragmentShader}else X=_.vertexShader,Q=_.fragmentShader,l.update(_),re=l.getVertexShaderID(_),le=l.getFragmentShaderID(_);let Ie=i.getRenderTarget(),xe=F.isInstancedMesh===!0,Be=F.isBatchedMesh===!0,Ye=!!_.map,Ve=!!_.matcap,L=!!B,xt=!!_.aoMap,Ee=!!_.lightMap,qe=!!_.bumpMap,Le=!!_.normalMap,Je=!!_.displacementMap,Fe=!!_.emissiveMap,E=!!_.metalnessMap,S=!!_.roughnessMap,G=_.anisotropy>0,J=_.clearcoat>0,ee=_.dispersion>0,K=_.iridescence>0,Me=_.sheen>0,oe=_.transmission>0,fe=G&&!!_.anisotropyMap,Qe=J&&!!_.clearcoatMap,ne=J&&!!_.clearcoatNormalMap,pe=J&&!!_.clearcoatRoughnessMap,ke=K&&!!_.iridescenceMap,Oe=K&&!!_.iridescenceThicknessMap,me=Me&&!!_.sheenColorMap,Ze=Me&&!!_.sheenRoughnessMap,ze=!!_.specularMap,lt=!!_.specularColorMap,D=!!_.specularIntensityMap,he=oe&&!!_.transmissionMap,Y=oe&&!!_.thicknessMap,$=!!_.gradientMap,ce=!!_.alphaMap,de=_.alphaTest>0,$e=!!_.alphaHash,wt=!!_.extensions,Vt=ri;_.toneMapped&&(Ie===null||Ie.isXRRenderTarget===!0)&&(Vt=i.toneMapping);let et={shaderID:j,shaderType:_.type,shaderName:_.name,vertexShader:X,fragmentShader:Q,defines:_.defines,customVertexShaderID:re,customFragmentShaderID:le,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:g,batching:Be,batchingColor:Be&&F._colorsTexture!==null,instancing:xe,instancingColor:xe&&F.instanceColor!==null,instancingMorph:xe&&F.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Ie===null?i.outputColorSpace:Ie.isXRRenderTarget===!0?Ie.texture.colorSpace:Pt,alphaToCoverage:!!_.alphaToCoverage,map:Ye,matcap:Ve,envMap:L,envMapMode:L&&B.mapping,envMapCubeUVHeight:ie,aoMap:xt,lightMap:Ee,bumpMap:qe,normalMap:Le,displacementMap:f&&Je,emissiveMap:Fe,normalMapObjectSpace:Le&&_.normalMapType===af,normalMapTangentSpace:Le&&_.normalMapType===Hh,metalnessMap:E,roughnessMap:S,anisotropy:G,anisotropyMap:fe,clearcoat:J,clearcoatMap:Qe,clearcoatNormalMap:ne,clearcoatRoughnessMap:pe,dispersion:ee,iridescence:K,iridescenceMap:ke,iridescenceThicknessMap:Oe,sheen:Me,sheenColorMap:me,sheenRoughnessMap:Ze,specularMap:ze,specularColorMap:lt,specularIntensityMap:D,transmission:oe,transmissionMap:he,thicknessMap:Y,gradientMap:$,opaque:_.transparent===!1&&_.blending===Qi&&_.alphaToCoverage===!1,alphaMap:ce,alphaTest:de,alphaHash:$e,combine:_.combine,mapUv:Ye&&p(_.map.channel),aoMapUv:xt&&p(_.aoMap.channel),lightMapUv:Ee&&p(_.lightMap.channel),bumpMapUv:qe&&p(_.bumpMap.channel),normalMapUv:Le&&p(_.normalMap.channel),displacementMapUv:Je&&p(_.displacementMap.channel),emissiveMapUv:Fe&&p(_.emissiveMap.channel),metalnessMapUv:E&&p(_.metalnessMap.channel),roughnessMapUv:S&&p(_.roughnessMap.channel),anisotropyMapUv:fe&&p(_.anisotropyMap.channel),clearcoatMapUv:Qe&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:ne&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pe&&p(_.clearcoatRoughnessMap.channel),iridescenceMapUv:ke&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:Oe&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:me&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:Ze&&p(_.sheenRoughnessMap.channel),specularMapUv:ze&&p(_.specularMap.channel),specularColorMapUv:lt&&p(_.specularColorMap.channel),specularIntensityMapUv:D&&p(_.specularIntensityMap.channel),transmissionMapUv:he&&p(_.transmissionMap.channel),thicknessMapUv:Y&&p(_.thicknessMap.channel),alphaMapUv:ce&&p(_.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Le||G),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!z.attributes.uv&&(Ye||ce),fog:!!Z,useFog:_.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:d,skinning:F.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:be,morphTextureStride:De,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Vt,decodeVideoTexture:Ye&&_.map.isVideoTexture===!0&&je.getTransfer(_.map.colorSpace)===ht,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===kt,flipSided:_.side===qt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:wt&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(wt&&_.extensions.multiDraw===!0||Be)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return et.vertexUv1s=c.has(1),et.vertexUv2s=c.has(2),et.vertexUv3s=c.has(3),c.clear(),et}function x(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let I in _.defines)b.push(I),b.push(_.defines[I]);return _.isRawShaderMaterial===!1&&(v(b,_),w(b,_),b.push(i.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function v(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapCubeUVHeight),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.morphAttributeCount),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function w(_,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),_.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reverseDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.alphaToCoverage&&o.enable(20),_.push(o.mask)}function R(_){let b=y[_.type],I;if(b){let N=wn[b];I=Zf.clone(N.uniforms)}else I=_.uniforms;return I}function T(_,b){let I;for(let N=0,F=u.length;N<F;N++){let Z=u[N];if(Z.cacheKey===b){I=Z,++I.usedTimes;break}}return I===void 0&&(I=new ny(i,b,_,r),u.push(I)),I}function M(_){if(--_.usedTimes===0){let b=u.indexOf(_);u[b]=u[u.length-1],u.pop(),_.destroy()}}function C(_){l.remove(_)}function U(){l.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:R,acquireProgram:T,releaseProgram:M,releaseShaderCache:C,programs:u,dispose:U}}function ry(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function ay(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function nh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ih(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h,d,f,g,y,p){let m=i[e];return m===void 0?(m={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:y,group:p},i[e]=m):(m.id=h.id,m.object=h,m.geometry=d,m.material=f,m.groupOrder=g,m.renderOrder=h.renderOrder,m.z=y,m.group=p),e++,m}function o(h,d,f,g,y,p){let m=a(h,d,f,g,y,p);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):t.push(m)}function l(h,d,f,g,y,p){let m=a(h,d,f,g,y,p);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):t.unshift(m)}function c(h,d){t.length>1&&t.sort(h||ay),n.length>1&&n.sort(d||nh),s.length>1&&s.sort(d||nh)}function u(){for(let h=e,d=i.length;h<d;h++){let f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function oy(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new ih,i.set(n,[a])):s>=r.length?(a=new ih,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function ly(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new Te};break;case"SpotLight":t={position:new P,direction:new P,color:new Te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Te,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Te,groundColor:new Te};break;case"RectAreaLight":t={color:new Te,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function cy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var uy=0;function hy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function dy(i){let e=new ly,t=cy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);let s=new P,r=new Pe,a=new Pe;function o(c){let u=0,h=0,d=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let f=0,g=0,y=0,p=0,m=0,x=0,v=0,w=0,R=0,T=0,M=0;c.sort(hy);for(let U=0,_=c.length;U<_;U++){let b=c[U],I=b.color,N=b.intensity,F=b.distance,Z=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)u+=I.r*N,h+=I.g*N,d+=I.b*N;else if(b.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(b.sh.coefficients[z],N);M++}else if(b.isDirectionalLight){let z=e.get(b);if(z.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let q=b.shadow,B=t.get(b);B.shadowIntensity=q.intensity,B.shadowBias=q.bias,B.shadowNormalBias=q.normalBias,B.shadowRadius=q.radius,B.shadowMapSize=q.mapSize,n.directionalShadow[f]=B,n.directionalShadowMap[f]=Z,n.directionalShadowMatrix[f]=b.shadow.matrix,x++}n.directional[f]=z,f++}else if(b.isSpotLight){let z=e.get(b);z.position.setFromMatrixPosition(b.matrixWorld),z.color.copy(I).multiplyScalar(N),z.distance=F,z.coneCos=Math.cos(b.angle),z.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),z.decay=b.decay,n.spot[y]=z;let q=b.shadow;if(b.map&&(n.spotLightMap[R]=b.map,R++,q.updateMatrices(b),b.castShadow&&T++),n.spotLightMatrix[y]=q.matrix,b.castShadow){let B=t.get(b);B.shadowIntensity=q.intensity,B.shadowBias=q.bias,B.shadowNormalBias=q.normalBias,B.shadowRadius=q.radius,B.shadowMapSize=q.mapSize,n.spotShadow[y]=B,n.spotShadowMap[y]=Z,w++}y++}else if(b.isRectAreaLight){let z=e.get(b);z.color.copy(I).multiplyScalar(N),z.halfWidth.set(b.width*.5,0,0),z.halfHeight.set(0,b.height*.5,0),n.rectArea[p]=z,p++}else if(b.isPointLight){let z=e.get(b);if(z.color.copy(b.color).multiplyScalar(b.intensity),z.distance=b.distance,z.decay=b.decay,b.castShadow){let q=b.shadow,B=t.get(b);B.shadowIntensity=q.intensity,B.shadowBias=q.bias,B.shadowNormalBias=q.normalBias,B.shadowRadius=q.radius,B.shadowMapSize=q.mapSize,B.shadowCameraNear=q.camera.near,B.shadowCameraFar=q.camera.far,n.pointShadow[g]=B,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=b.shadow.matrix,v++}n.point[g]=z,g++}else if(b.isHemisphereLight){let z=e.get(b);z.skyColor.copy(b.color).multiplyScalar(N),z.groundColor.copy(b.groundColor).multiplyScalar(N),n.hemi[m]=z,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ae.LTC_FLOAT_1,n.rectAreaLTC2=ae.LTC_FLOAT_2):(n.rectAreaLTC1=ae.LTC_HALF_1,n.rectAreaLTC2=ae.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let C=n.hash;(C.directionalLength!==f||C.pointLength!==g||C.spotLength!==y||C.rectAreaLength!==p||C.hemiLength!==m||C.numDirectionalShadows!==x||C.numPointShadows!==v||C.numSpotShadows!==w||C.numSpotMaps!==R||C.numLightProbes!==M)&&(n.directional.length=f,n.spot.length=y,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=w,n.spotShadowMap.length=w,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=w+R-T,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=M,C.directionalLength=f,C.pointLength=g,C.spotLength=y,C.rectAreaLength=p,C.hemiLength=m,C.numDirectionalShadows=x,C.numPointShadows=v,C.numSpotShadows=w,C.numSpotMaps=R,C.numLightProbes=M,n.version=uy++)}function l(c,u){let h=0,d=0,f=0,g=0,y=0,p=u.matrixWorldInverse;for(let m=0,x=c.length;m<x;m++){let v=c[m];if(v.isDirectionalLight){let w=n.directional[h];w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),h++}else if(v.isSpotLight){let w=n.spot[f];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),f++}else if(v.isRectAreaLight){let w=n.rectArea[g];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(p),a.identity(),r.copy(v.matrixWorld),r.premultiply(p),a.extractRotation(r),w.halfWidth.set(v.width*.5,0,0),w.halfHeight.set(0,v.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),g++}else if(v.isPointLight){let w=n.point[d];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(p),d++}else if(v.isHemisphereLight){let w=n.hemi[y];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(p),y++}}}return{setup:o,setupView:l,state:n}}function sh(i){let e=new dy(i),t=[],n=[];function s(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function fy(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new sh(i),e.set(s,[o])):r>=a.length?(o=new sh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Tl=class extends Qt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},El=class extends Qt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},py=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,my=`uniform sampler2D shadow_pass;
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
}`;function gy(i,e,t){let n=new Xs,s=new ge,r=new ge,a=new tt,o=new Tl({depthPacking:rf}),l=new El,c={},u=t.maxTextureSize,h={[on]:qt,[qt]:on,[kt]:kt},d=new An({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:py,fragmentShader:my}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new mt;g.setAttribute("position",new St(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Mt(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ch;let m=this.type;this.render=function(T,M,C){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;let U=i.getRenderTarget(),_=i.getActiveCubeFace(),b=i.getActiveMipmapLevel(),I=i.state;I.setBlending(si),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let N=m!==Nn&&this.type===Nn,F=m===Nn&&this.type!==Nn;for(let Z=0,z=T.length;Z<z;Z++){let q=T[Z],B=q.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let ie=B.getFrameExtents();if(s.multiply(ie),r.copy(B.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ie.x),s.x=r.x*ie.x,B.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ie.y),s.y=r.y*ie.y,B.mapSize.y=r.y)),B.map===null||N===!0||F===!0){let te=this.type!==Nn?{minFilter:Ot,magFilter:Ot}:{};B.map!==null&&B.map.dispose(),B.map=new Gn(s.x,s.y,te),B.map.texture.name=q.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();let j=B.getViewportCount();for(let te=0;te<j;te++){let be=B.getViewport(te);a.set(r.x*be.x,r.y*be.y,r.x*be.z,r.y*be.w),I.viewport(a),B.updateMatrices(q,te),n=B.getFrustum(),w(M,C,B.camera,q,this.type)}B.isPointLightShadow!==!0&&this.type===Nn&&x(B,C),B.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(U,_,b)};function x(T,M){let C=e.update(y);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Gn(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(M,null,C,d,y,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(M,null,C,f,y,null)}function v(T,M,C,U){let _=null,b=C.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(b!==void 0)_=b;else if(_=C.isPointLight===!0?l:o,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0){let I=_.uuid,N=M.uuid,F=c[I];F===void 0&&(F={},c[I]=F);let Z=F[N];Z===void 0&&(Z=_.clone(),F[N]=Z,M.addEventListener("dispose",R)),_=Z}if(_.visible=M.visible,_.wireframe=M.wireframe,U===Nn?_.side=M.shadowSide!==null?M.shadowSide:M.side:_.side=M.shadowSide!==null?M.shadowSide:h[M.side],_.alphaMap=M.alphaMap,_.alphaTest=M.alphaTest,_.map=M.map,_.clipShadows=M.clipShadows,_.clippingPlanes=M.clippingPlanes,_.clipIntersection=M.clipIntersection,_.displacementMap=M.displacementMap,_.displacementScale=M.displacementScale,_.displacementBias=M.displacementBias,_.wireframeLinewidth=M.wireframeLinewidth,_.linewidth=M.linewidth,C.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let I=i.properties.get(_);I.light=C}return _}function w(T,M,C,U,_){if(T.visible===!1)return;if(T.layers.test(M.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&_===Nn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,T.matrixWorld);let N=e.update(T),F=T.material;if(Array.isArray(F)){let Z=N.groups;for(let z=0,q=Z.length;z<q;z++){let B=Z[z],ie=F[B.materialIndex];if(ie&&ie.visible){let j=v(T,ie,U,_);T.onBeforeShadow(i,T,M,C,N,j,B),i.renderBufferDirect(C,null,N,j,T,B),T.onAfterShadow(i,T,M,C,N,j,B)}}}else if(F.visible){let Z=v(T,F,U,_);T.onBeforeShadow(i,T,M,C,N,Z,null),i.renderBufferDirect(C,null,N,Z,T,null),T.onAfterShadow(i,T,M,C,N,Z,null)}}let I=T.children;for(let N=0,F=I.length;N<F;N++)w(I[N],M,C,U,_)}function R(T){T.target.removeEventListener("dispose",R);for(let C in c){let U=c[C],_=T.target.uuid;_ in U&&(U[_].dispose(),delete U[_])}}}var yy={[Uo]:Do,[No]:Fo,[ko]:Bo,[is]:Oo,[Do]:Uo,[Fo]:No,[Bo]:ko,[Oo]:is};function vy(i){function e(){let D=!1,he=new tt,Y=null,$=new tt(0,0,0,0);return{setMask:function(ce){Y!==ce&&!D&&(i.colorMask(ce,ce,ce,ce),Y=ce)},setLocked:function(ce){D=ce},setClear:function(ce,de,$e,wt,Vt){Vt===!0&&(ce*=wt,de*=wt,$e*=wt),he.set(ce,de,$e,wt),$.equals(he)===!1&&(i.clearColor(ce,de,$e,wt),$.copy(he))},reset:function(){D=!1,Y=null,$.set(-1,0,0,0)}}}function t(){let D=!1,he=!1,Y=null,$=null,ce=null;return{setReversed:function(de){he=de},setTest:function(de){de?re(i.DEPTH_TEST):le(i.DEPTH_TEST)},setMask:function(de){Y!==de&&!D&&(i.depthMask(de),Y=de)},setFunc:function(de){if(he&&(de=yy[de]),$!==de){switch(de){case Uo:i.depthFunc(i.NEVER);break;case Do:i.depthFunc(i.ALWAYS);break;case No:i.depthFunc(i.LESS);break;case is:i.depthFunc(i.LEQUAL);break;case ko:i.depthFunc(i.EQUAL);break;case Oo:i.depthFunc(i.GEQUAL);break;case Fo:i.depthFunc(i.GREATER);break;case Bo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}$=de}},setLocked:function(de){D=de},setClear:function(de){ce!==de&&(i.clearDepth(de),ce=de)},reset:function(){D=!1,Y=null,$=null,ce=null}}}function n(){let D=!1,he=null,Y=null,$=null,ce=null,de=null,$e=null,wt=null,Vt=null;return{setTest:function(et){D||(et?re(i.STENCIL_TEST):le(i.STENCIL_TEST))},setMask:function(et){he!==et&&!D&&(i.stencilMask(et),he=et)},setFunc:function(et,Wt,Rn){(Y!==et||$!==Wt||ce!==Rn)&&(i.stencilFunc(et,Wt,Rn),Y=et,$=Wt,ce=Rn)},setOp:function(et,Wt,Rn){(de!==et||$e!==Wt||wt!==Rn)&&(i.stencilOp(et,Wt,Rn),de=et,$e=Wt,wt=Rn)},setLocked:function(et){D=et},setClear:function(et){Vt!==et&&(i.clearStencil(et),Vt=et)},reset:function(){D=!1,he=null,Y=null,$=null,ce=null,de=null,$e=null,wt=null,Vt=null}}}let s=new e,r=new t,a=new n,o=new WeakMap,l=new WeakMap,c={},u={},h=new WeakMap,d=[],f=null,g=!1,y=null,p=null,m=null,x=null,v=null,w=null,R=null,T=new Te(0,0,0),M=0,C=!1,U=null,_=null,b=null,I=null,N=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,z=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(q)[1]),Z=z>=1):q.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),Z=z>=2);let B=null,ie={},j=i.getParameter(i.SCISSOR_BOX),te=i.getParameter(i.VIEWPORT),be=new tt().fromArray(j),De=new tt().fromArray(te);function X(D,he,Y,$){let ce=new Uint8Array(4),de=i.createTexture();i.bindTexture(D,de),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $e=0;$e<Y;$e++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(he,0,i.RGBA,1,1,$,0,i.RGBA,i.UNSIGNED_BYTE,ce):i.texImage2D(he+$e,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ce);return de}let Q={};Q[i.TEXTURE_2D]=X(i.TEXTURE_2D,i.TEXTURE_2D,1),Q[i.TEXTURE_CUBE_MAP]=X(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[i.TEXTURE_2D_ARRAY]=X(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Q[i.TEXTURE_3D]=X(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),re(i.DEPTH_TEST),r.setFunc(is),Ee(!1),qe(cu),re(i.CULL_FACE),L(si);function re(D){c[D]!==!0&&(i.enable(D),c[D]=!0)}function le(D){c[D]!==!1&&(i.disable(D),c[D]=!1)}function Ie(D,he){return u[D]!==he?(i.bindFramebuffer(D,he),u[D]=he,D===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=he),D===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=he),!0):!1}function xe(D,he){let Y=d,$=!1;if(D){Y=h.get(he),Y===void 0&&(Y=[],h.set(he,Y));let ce=D.textures;if(Y.length!==ce.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let de=0,$e=ce.length;de<$e;de++)Y[de]=i.COLOR_ATTACHMENT0+de;Y.length=ce.length,$=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,$=!0);$&&i.drawBuffers(Y)}function Be(D){return f!==D?(i.useProgram(D),f=D,!0):!1}let Ye={[Mi]:i.FUNC_ADD,[Pd]:i.FUNC_SUBTRACT,[Id]:i.FUNC_REVERSE_SUBTRACT};Ye[Ld]=i.MIN,Ye[Ud]=i.MAX;let Ve={[Dd]:i.ZERO,[Nd]:i.ONE,[kd]:i.SRC_COLOR,[Io]:i.SRC_ALPHA,[Hd]:i.SRC_ALPHA_SATURATE,[zd]:i.DST_COLOR,[Fd]:i.DST_ALPHA,[Od]:i.ONE_MINUS_SRC_COLOR,[Lo]:i.ONE_MINUS_SRC_ALPHA,[Gd]:i.ONE_MINUS_DST_COLOR,[Bd]:i.ONE_MINUS_DST_ALPHA,[Vd]:i.CONSTANT_COLOR,[Wd]:i.ONE_MINUS_CONSTANT_COLOR,[Xd]:i.CONSTANT_ALPHA,[qd]:i.ONE_MINUS_CONSTANT_ALPHA};function L(D,he,Y,$,ce,de,$e,wt,Vt,et){if(D===si){g===!0&&(le(i.BLEND),g=!1);return}if(g===!1&&(re(i.BLEND),g=!0),D!==Cd){if(D!==y||et!==C){if((p!==Mi||v!==Mi)&&(i.blendEquation(i.FUNC_ADD),p=Mi,v=Mi),et)switch(D){case Qi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case uu:i.blendFunc(i.ONE,i.ONE);break;case hu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case du:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Qi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case uu:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case hu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case du:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}m=null,x=null,w=null,R=null,T.set(0,0,0),M=0,y=D,C=et}return}ce=ce||he,de=de||Y,$e=$e||$,(he!==p||ce!==v)&&(i.blendEquationSeparate(Ye[he],Ye[ce]),p=he,v=ce),(Y!==m||$!==x||de!==w||$e!==R)&&(i.blendFuncSeparate(Ve[Y],Ve[$],Ve[de],Ve[$e]),m=Y,x=$,w=de,R=$e),(wt.equals(T)===!1||Vt!==M)&&(i.blendColor(wt.r,wt.g,wt.b,Vt),T.copy(wt),M=Vt),y=D,C=!1}function xt(D,he){D.side===kt?le(i.CULL_FACE):re(i.CULL_FACE);let Y=D.side===qt;he&&(Y=!Y),Ee(Y),D.blending===Qi&&D.transparent===!1?L(si):L(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),r.setFunc(D.depthFunc),r.setTest(D.depthTest),r.setMask(D.depthWrite),s.setMask(D.colorWrite);let $=D.stencilWrite;a.setTest($),$&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Je(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?re(i.SAMPLE_ALPHA_TO_COVERAGE):le(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ee(D){U!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),U=D)}function qe(D){D!==Td?(re(i.CULL_FACE),D!==_&&(D===cu?i.cullFace(i.BACK):D===Ed?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):le(i.CULL_FACE),_=D}function Le(D){D!==b&&(Z&&i.lineWidth(D),b=D)}function Je(D,he,Y){D?(re(i.POLYGON_OFFSET_FILL),(I!==he||N!==Y)&&(i.polygonOffset(he,Y),I=he,N=Y)):le(i.POLYGON_OFFSET_FILL)}function Fe(D){D?re(i.SCISSOR_TEST):le(i.SCISSOR_TEST)}function E(D){D===void 0&&(D=i.TEXTURE0+F-1),B!==D&&(i.activeTexture(D),B=D)}function S(D,he,Y){Y===void 0&&(B===null?Y=i.TEXTURE0+F-1:Y=B);let $=ie[Y];$===void 0&&($={type:void 0,texture:void 0},ie[Y]=$),($.type!==D||$.texture!==he)&&(B!==Y&&(i.activeTexture(Y),B=Y),i.bindTexture(D,he||Q[D]),$.type=D,$.texture=he)}function G(){let D=ie[B];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function J(){try{i.compressedTexImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ee(){try{i.compressedTexImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function K(){try{i.texSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Me(){try{i.texSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function oe(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function fe(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Qe(){try{i.texStorage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ne(){try{i.texStorage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function pe(){try{i.texImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ke(){try{i.texImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Oe(D){be.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),be.copy(D))}function me(D){De.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),De.copy(D))}function Ze(D,he){let Y=l.get(he);Y===void 0&&(Y=new WeakMap,l.set(he,Y));let $=Y.get(D);$===void 0&&($=i.getUniformBlockIndex(he,D.name),Y.set(D,$))}function ze(D,he){let $=l.get(he).get(D);o.get(he)!==$&&(i.uniformBlockBinding(he,$,D.__bindingPointIndex),o.set(he,$))}function lt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},B=null,ie={},u={},h=new WeakMap,d=[],f=null,g=!1,y=null,p=null,m=null,x=null,v=null,w=null,R=null,T=new Te(0,0,0),M=0,C=!1,U=null,_=null,b=null,I=null,N=null,be.set(0,0,i.canvas.width,i.canvas.height),De.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:re,disable:le,bindFramebuffer:Ie,drawBuffers:xe,useProgram:Be,setBlending:L,setMaterial:xt,setFlipSided:Ee,setCullFace:qe,setLineWidth:Le,setPolygonOffset:Je,setScissorTest:Fe,activeTexture:E,bindTexture:S,unbindTexture:G,compressedTexImage2D:J,compressedTexImage3D:ee,texImage2D:pe,texImage3D:ke,updateUBOMapping:Ze,uniformBlockBinding:ze,texStorage2D:Qe,texStorage3D:ne,texSubImage2D:K,texSubImage3D:Me,compressedTexSubImage2D:oe,compressedTexSubImage3D:fe,scissor:Oe,viewport:me,reset:lt}}function rh(i,e,t,n){let s=_y(n);switch(t){case Nh:return i*e;case Oh:return i*e;case Fh:return i*e*2;case ic:return i*e/s.components*s.byteLength;case sc:return i*e/s.components*s.byteLength;case Bh:return i*e*2/s.components*s.byteLength;case rc:return i*e*2/s.components*s.byteLength;case kh:return i*e*3/s.components*s.byteLength;case rn:return i*e*4/s.components*s.byteLength;case ac:return i*e*4/s.components*s.byteLength;case Vr:case Wr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xr:case qr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Vo:case Xo:return Math.max(i,16)*Math.max(e,8)/4;case Ho:case Wo:return Math.max(i,8)*Math.max(e,8)/2;case qo:case Yo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Zo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ko:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Jo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case $o:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case jo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Qo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case el:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case tl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case nl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case il:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case sl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case rl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case al:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ol:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ll:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Yr:case cl:case ul:return Math.ceil(i/4)*Math.ceil(e/4)*16;case zh:case hl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case dl:case fl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function _y(i){switch(i){case zn:case Lh:return{byteLength:1,components:1};case Hs:case Uh:case rr:return{byteLength:2,components:1};case tc:case nc:return{byteLength:2,components:4};case Ti:case ec:case yn:return{byteLength:4,components:1};case Dh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function xy(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ge,u=new WeakMap,h,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,S){return f?new OffscreenCanvas(E,S):Vs("canvas")}function y(E,S,G){let J=1,ee=Fe(E);if((ee.width>G||ee.height>G)&&(J=G/Math.max(ee.width,ee.height)),J<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let K=Math.floor(J*ee.width),Me=Math.floor(J*ee.height);h===void 0&&(h=g(K,Me));let oe=S?g(K,Me):h;return oe.width=K,oe.height=Me,oe.getContext("2d").drawImage(E,0,0,K,Me),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+K+"x"+Me+")."),oe}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),E;return E}function p(E){return E.generateMipmaps&&E.minFilter!==Ot&&E.minFilter!==Xt}function m(E){i.generateMipmap(E)}function x(E,S,G,J,ee=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let K=S;if(S===i.RED&&(G===i.FLOAT&&(K=i.R32F),G===i.HALF_FLOAT&&(K=i.R16F),G===i.UNSIGNED_BYTE&&(K=i.R8)),S===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.R8UI),G===i.UNSIGNED_SHORT&&(K=i.R16UI),G===i.UNSIGNED_INT&&(K=i.R32UI),G===i.BYTE&&(K=i.R8I),G===i.SHORT&&(K=i.R16I),G===i.INT&&(K=i.R32I)),S===i.RG&&(G===i.FLOAT&&(K=i.RG32F),G===i.HALF_FLOAT&&(K=i.RG16F),G===i.UNSIGNED_BYTE&&(K=i.RG8)),S===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.RG8UI),G===i.UNSIGNED_SHORT&&(K=i.RG16UI),G===i.UNSIGNED_INT&&(K=i.RG32UI),G===i.BYTE&&(K=i.RG8I),G===i.SHORT&&(K=i.RG16I),G===i.INT&&(K=i.RG32I)),S===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.RGB8UI),G===i.UNSIGNED_SHORT&&(K=i.RGB16UI),G===i.UNSIGNED_INT&&(K=i.RGB32UI),G===i.BYTE&&(K=i.RGB8I),G===i.SHORT&&(K=i.RGB16I),G===i.INT&&(K=i.RGB32I)),S===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),G===i.UNSIGNED_INT&&(K=i.RGBA32UI),G===i.BYTE&&(K=i.RGBA8I),G===i.SHORT&&(K=i.RGBA16I),G===i.INT&&(K=i.RGBA32I)),S===i.RGB&&G===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),S===i.RGBA){let Me=ee?Kr:je.getTransfer(J);G===i.FLOAT&&(K=i.RGBA32F),G===i.HALF_FLOAT&&(K=i.RGBA16F),G===i.UNSIGNED_BYTE&&(K=Me===ht?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function v(E,S){let G;return E?S===null||S===Ti||S===as?G=i.DEPTH24_STENCIL8:S===yn?G=i.DEPTH32F_STENCIL8:S===Hs&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ti||S===as?G=i.DEPTH_COMPONENT24:S===yn?G=i.DEPTH_COMPONENT32F:S===Hs&&(G=i.DEPTH_COMPONENT16),G}function w(E,S){return p(E)===!0||E.isFramebufferTexture&&E.minFilter!==Ot&&E.minFilter!==Xt?Math.log2(Math.max(S.width,S.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?S.mipmaps.length:1}function R(E){let S=E.target;S.removeEventListener("dispose",R),M(S),S.isVideoTexture&&u.delete(S)}function T(E){let S=E.target;S.removeEventListener("dispose",T),U(S)}function M(E){let S=n.get(E);if(S.__webglInit===void 0)return;let G=E.source,J=d.get(G);if(J){let ee=J[S.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&C(E),Object.keys(J).length===0&&d.delete(G)}n.remove(E)}function C(E){let S=n.get(E);i.deleteTexture(S.__webglTexture);let G=E.source,J=d.get(G);delete J[S.__cacheKey],a.memory.textures--}function U(E){let S=n.get(E);if(E.depthTexture&&E.depthTexture.dispose(),E.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(S.__webglFramebuffer[J]))for(let ee=0;ee<S.__webglFramebuffer[J].length;ee++)i.deleteFramebuffer(S.__webglFramebuffer[J][ee]);else i.deleteFramebuffer(S.__webglFramebuffer[J]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[J])}else{if(Array.isArray(S.__webglFramebuffer))for(let J=0;J<S.__webglFramebuffer.length;J++)i.deleteFramebuffer(S.__webglFramebuffer[J]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let J=0;J<S.__webglColorRenderbuffer.length;J++)S.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[J]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let G=E.textures;for(let J=0,ee=G.length;J<ee;J++){let K=n.get(G[J]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),a.memory.textures--),n.remove(G[J])}n.remove(E)}let _=0;function b(){_=0}function I(){let E=_;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),_+=1,E}function N(E){let S=[];return S.push(E.wrapS),S.push(E.wrapT),S.push(E.wrapR||0),S.push(E.magFilter),S.push(E.minFilter),S.push(E.anisotropy),S.push(E.internalFormat),S.push(E.format),S.push(E.type),S.push(E.generateMipmaps),S.push(E.premultiplyAlpha),S.push(E.flipY),S.push(E.unpackAlignment),S.push(E.colorSpace),S.join()}function F(E,S){let G=n.get(E);if(E.isVideoTexture&&Le(E),E.isRenderTargetTexture===!1&&E.version>0&&G.__version!==E.version){let J=E.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{De(G,E,S);return}}t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+S)}function Z(E,S){let G=n.get(E);if(E.version>0&&G.__version!==E.version){De(G,E,S);return}t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+S)}function z(E,S){let G=n.get(E);if(E.version>0&&G.__version!==E.version){De(G,E,S);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+S)}function q(E,S){let G=n.get(E);if(E.version>0&&G.__version!==E.version){X(G,E,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+S)}let B={[Bn]:i.REPEAT,[On]:i.CLAMP_TO_EDGE,[Gs]:i.MIRRORED_REPEAT},ie={[Ot]:i.NEAREST,[Ql]:i.NEAREST_MIPMAP_NEAREST,[Ji]:i.NEAREST_MIPMAP_LINEAR,[Xt]:i.LINEAR,[Ds]:i.LINEAR_MIPMAP_NEAREST,[bn]:i.LINEAR_MIPMAP_LINEAR},j={[of]:i.NEVER,[ff]:i.ALWAYS,[lf]:i.LESS,[Vh]:i.LEQUAL,[cf]:i.EQUAL,[df]:i.GEQUAL,[uf]:i.GREATER,[hf]:i.NOTEQUAL};function te(E,S){if(S.type===yn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Xt||S.magFilter===Ds||S.magFilter===Ji||S.magFilter===bn||S.minFilter===Xt||S.minFilter===Ds||S.minFilter===Ji||S.minFilter===bn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,B[S.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,B[S.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,B[S.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,ie[S.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,ie[S.minFilter]),S.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,j[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ot||S.minFilter!==Ji&&S.minFilter!==bn||S.type===yn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function be(E,S){let G=!1;E.__webglInit===void 0&&(E.__webglInit=!0,S.addEventListener("dispose",R));let J=S.source,ee=d.get(J);ee===void 0&&(ee={},d.set(J,ee));let K=N(S);if(K!==E.__cacheKey){ee[K]===void 0&&(ee[K]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),ee[K].usedTimes++;let Me=ee[E.__cacheKey];Me!==void 0&&(ee[E.__cacheKey].usedTimes--,Me.usedTimes===0&&C(S)),E.__cacheKey=K,E.__webglTexture=ee[K].texture}return G}function De(E,S,G){let J=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(J=i.TEXTURE_3D);let ee=be(E,S),K=S.source;t.bindTexture(J,E.__webglTexture,i.TEXTURE0+G);let Me=n.get(K);if(K.version!==Me.__version||ee===!0){t.activeTexture(i.TEXTURE0+G);let oe=je.getPrimaries(je.workingColorSpace),fe=S.colorSpace===ni?null:je.getPrimaries(S.colorSpace),Qe=S.colorSpace===ni||oe===fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe);let ne=y(S.image,!1,s.maxTextureSize);ne=Je(S,ne);let pe=r.convert(S.format,S.colorSpace),ke=r.convert(S.type),Oe=x(S.internalFormat,pe,ke,S.colorSpace,S.isVideoTexture);te(J,S);let me,Ze=S.mipmaps,ze=S.isVideoTexture!==!0,lt=Me.__version===void 0||ee===!0,D=K.dataReady,he=w(S,ne);if(S.isDepthTexture)Oe=v(S.format===os,S.type),lt&&(ze?t.texStorage2D(i.TEXTURE_2D,1,Oe,ne.width,ne.height):t.texImage2D(i.TEXTURE_2D,0,Oe,ne.width,ne.height,0,pe,ke,null));else if(S.isDataTexture)if(Ze.length>0){ze&&lt&&t.texStorage2D(i.TEXTURE_2D,he,Oe,Ze[0].width,Ze[0].height);for(let Y=0,$=Ze.length;Y<$;Y++)me=Ze[Y],ze?D&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,me.width,me.height,pe,ke,me.data):t.texImage2D(i.TEXTURE_2D,Y,Oe,me.width,me.height,0,pe,ke,me.data);S.generateMipmaps=!1}else ze?(lt&&t.texStorage2D(i.TEXTURE_2D,he,Oe,ne.width,ne.height),D&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ne.width,ne.height,pe,ke,ne.data)):t.texImage2D(i.TEXTURE_2D,0,Oe,ne.width,ne.height,0,pe,ke,ne.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ze&&lt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,he,Oe,Ze[0].width,Ze[0].height,ne.depth);for(let Y=0,$=Ze.length;Y<$;Y++)if(me=Ze[Y],S.format!==rn)if(pe!==null)if(ze){if(D)if(S.layerUpdates.size>0){let ce=rh(me.width,me.height,S.format,S.type);for(let de of S.layerUpdates){let $e=me.data.subarray(de*ce/me.data.BYTES_PER_ELEMENT,(de+1)*ce/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,de,me.width,me.height,1,pe,$e,0,0)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,me.width,me.height,ne.depth,pe,me.data,0,0)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,Oe,me.width,me.height,ne.depth,0,me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ze?D&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,me.width,me.height,ne.depth,pe,ke,me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Y,Oe,me.width,me.height,ne.depth,0,pe,ke,me.data)}else{ze&&lt&&t.texStorage2D(i.TEXTURE_2D,he,Oe,Ze[0].width,Ze[0].height);for(let Y=0,$=Ze.length;Y<$;Y++)me=Ze[Y],S.format!==rn?pe!==null?ze?D&&t.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,me.width,me.height,pe,me.data):t.compressedTexImage2D(i.TEXTURE_2D,Y,Oe,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ze?D&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,me.width,me.height,pe,ke,me.data):t.texImage2D(i.TEXTURE_2D,Y,Oe,me.width,me.height,0,pe,ke,me.data)}else if(S.isDataArrayTexture)if(ze){if(lt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,he,Oe,ne.width,ne.height,ne.depth),D)if(S.layerUpdates.size>0){let Y=rh(ne.width,ne.height,S.format,S.type);for(let $ of S.layerUpdates){let ce=ne.data.subarray($*Y/ne.data.BYTES_PER_ELEMENT,($+1)*Y/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$,ne.width,ne.height,1,pe,ke,ce)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,pe,ke,ne.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Oe,ne.width,ne.height,ne.depth,0,pe,ke,ne.data);else if(S.isData3DTexture)ze?(lt&&t.texStorage3D(i.TEXTURE_3D,he,Oe,ne.width,ne.height,ne.depth),D&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,pe,ke,ne.data)):t.texImage3D(i.TEXTURE_3D,0,Oe,ne.width,ne.height,ne.depth,0,pe,ke,ne.data);else if(S.isFramebufferTexture){if(lt)if(ze)t.texStorage2D(i.TEXTURE_2D,he,Oe,ne.width,ne.height);else{let Y=ne.width,$=ne.height;for(let ce=0;ce<he;ce++)t.texImage2D(i.TEXTURE_2D,ce,Oe,Y,$,0,pe,ke,null),Y>>=1,$>>=1}}else if(Ze.length>0){if(ze&&lt){let Y=Fe(Ze[0]);t.texStorage2D(i.TEXTURE_2D,he,Oe,Y.width,Y.height)}for(let Y=0,$=Ze.length;Y<$;Y++)me=Ze[Y],ze?D&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,pe,ke,me):t.texImage2D(i.TEXTURE_2D,Y,Oe,pe,ke,me);S.generateMipmaps=!1}else if(ze){if(lt){let Y=Fe(ne);t.texStorage2D(i.TEXTURE_2D,he,Oe,Y.width,Y.height)}D&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,pe,ke,ne)}else t.texImage2D(i.TEXTURE_2D,0,Oe,pe,ke,ne);p(S)&&m(J),Me.__version=K.version,S.onUpdate&&S.onUpdate(S)}E.__version=S.version}function X(E,S,G){if(S.image.length!==6)return;let J=be(E,S),ee=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+G);let K=n.get(ee);if(ee.version!==K.__version||J===!0){t.activeTexture(i.TEXTURE0+G);let Me=je.getPrimaries(je.workingColorSpace),oe=S.colorSpace===ni?null:je.getPrimaries(S.colorSpace),fe=S.colorSpace===ni||Me===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);let Qe=S.isCompressedTexture||S.image[0].isCompressedTexture,ne=S.image[0]&&S.image[0].isDataTexture,pe=[];for(let $=0;$<6;$++)!Qe&&!ne?pe[$]=y(S.image[$],!0,s.maxCubemapSize):pe[$]=ne?S.image[$].image:S.image[$],pe[$]=Je(S,pe[$]);let ke=pe[0],Oe=r.convert(S.format,S.colorSpace),me=r.convert(S.type),Ze=x(S.internalFormat,Oe,me,S.colorSpace),ze=S.isVideoTexture!==!0,lt=K.__version===void 0||J===!0,D=ee.dataReady,he=w(S,ke);te(i.TEXTURE_CUBE_MAP,S);let Y;if(Qe){ze&&lt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,he,Ze,ke.width,ke.height);for(let $=0;$<6;$++){Y=pe[$].mipmaps;for(let ce=0;ce<Y.length;ce++){let de=Y[ce];S.format!==rn?Oe!==null?ze?D&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ce,0,0,de.width,de.height,Oe,de.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ce,Ze,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ze?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ce,0,0,de.width,de.height,Oe,me,de.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ce,Ze,de.width,de.height,0,Oe,me,de.data)}}}else{if(Y=S.mipmaps,ze&&lt){Y.length>0&&he++;let $=Fe(pe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,he,Ze,$.width,$.height)}for(let $=0;$<6;$++)if(ne){ze?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,pe[$].width,pe[$].height,Oe,me,pe[$].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Ze,pe[$].width,pe[$].height,0,Oe,me,pe[$].data);for(let ce=0;ce<Y.length;ce++){let $e=Y[ce].image[$].image;ze?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ce+1,0,0,$e.width,$e.height,Oe,me,$e.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ce+1,Ze,$e.width,$e.height,0,Oe,me,$e.data)}}else{ze?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Oe,me,pe[$]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Ze,Oe,me,pe[$]);for(let ce=0;ce<Y.length;ce++){let de=Y[ce];ze?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ce+1,0,0,Oe,me,de.image[$]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ce+1,Ze,Oe,me,de.image[$])}}}p(S)&&m(i.TEXTURE_CUBE_MAP),K.__version=ee.version,S.onUpdate&&S.onUpdate(S)}E.__version=S.version}function Q(E,S,G,J,ee,K){let Me=r.convert(G.format,G.colorSpace),oe=r.convert(G.type),fe=x(G.internalFormat,Me,oe,G.colorSpace);if(!n.get(S).__hasExternalTextures){let ne=Math.max(1,S.width>>K),pe=Math.max(1,S.height>>K);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,K,fe,ne,pe,S.depth,0,Me,oe,null):t.texImage2D(ee,K,fe,ne,pe,0,Me,oe,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),qe(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,ee,n.get(G).__webglTexture,0,Ee(S)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,ee,n.get(G).__webglTexture,K),t.bindFramebuffer(i.FRAMEBUFFER,null)}function re(E,S,G){if(i.bindRenderbuffer(i.RENDERBUFFER,E),S.depthBuffer){let J=S.depthTexture,ee=J&&J.isDepthTexture?J.type:null,K=v(S.stencilBuffer,ee),Me=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=Ee(S);qe(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe,K,S.width,S.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,K,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,K,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,E)}else{let J=S.textures;for(let ee=0;ee<J.length;ee++){let K=J[ee],Me=r.convert(K.format,K.colorSpace),oe=r.convert(K.type),fe=x(K.internalFormat,Me,oe,K.colorSpace),Qe=Ee(S);G&&qe(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qe,fe,S.width,S.height):qe(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qe,fe,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,fe,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function le(E,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),F(S.depthTexture,0);let J=n.get(S.depthTexture).__webglTexture,ee=Ee(S);if(S.depthTexture.format===es)qe(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0);else if(S.depthTexture.format===os)qe(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function Ie(E){let S=n.get(E),G=E.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==E.depthTexture){let J=E.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),J){let ee=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,J.removeEventListener("dispose",ee)};J.addEventListener("dispose",ee),S.__depthDisposeCallback=ee}S.__boundDepthTexture=J}if(E.depthTexture&&!S.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");le(S.__webglFramebuffer,E)}else if(G){S.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[J]),S.__webglDepthbuffer[J]===void 0)S.__webglDepthbuffer[J]=i.createRenderbuffer(),re(S.__webglDepthbuffer[J],E,!1);else{let ee=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=S.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,K)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),re(S.__webglDepthbuffer,E,!1);else{let J=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,ee)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function xe(E,S,G){let J=n.get(E);S!==void 0&&Q(J.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Ie(E)}function Be(E){let S=E.texture,G=n.get(E),J=n.get(S);E.addEventListener("dispose",T);let ee=E.textures,K=E.isWebGLCubeRenderTarget===!0,Me=ee.length>1;if(Me||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=S.version,a.memory.textures++),K){G.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer[oe]=[];for(let fe=0;fe<S.mipmaps.length;fe++)G.__webglFramebuffer[oe][fe]=i.createFramebuffer()}else G.__webglFramebuffer[oe]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer=[];for(let oe=0;oe<S.mipmaps.length;oe++)G.__webglFramebuffer[oe]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Me)for(let oe=0,fe=ee.length;oe<fe;oe++){let Qe=n.get(ee[oe]);Qe.__webglTexture===void 0&&(Qe.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&qe(E)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let oe=0;oe<ee.length;oe++){let fe=ee[oe];G.__webglColorRenderbuffer[oe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[oe]);let Qe=r.convert(fe.format,fe.colorSpace),ne=r.convert(fe.type),pe=x(fe.internalFormat,Qe,ne,fe.colorSpace,E.isXRRenderTarget===!0),ke=Ee(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,ke,pe,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,G.__webglColorRenderbuffer[oe])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),re(G.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),te(i.TEXTURE_CUBE_MAP,S);for(let oe=0;oe<6;oe++)if(S.mipmaps&&S.mipmaps.length>0)for(let fe=0;fe<S.mipmaps.length;fe++)Q(G.__webglFramebuffer[oe][fe],E,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,fe);else Q(G.__webglFramebuffer[oe],E,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);p(S)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Me){for(let oe=0,fe=ee.length;oe<fe;oe++){let Qe=ee[oe],ne=n.get(Qe);t.bindTexture(i.TEXTURE_2D,ne.__webglTexture),te(i.TEXTURE_2D,Qe),Q(G.__webglFramebuffer,E,Qe,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,0),p(Qe)&&m(i.TEXTURE_2D)}t.unbindTexture()}else{let oe=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(oe=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,J.__webglTexture),te(oe,S),S.mipmaps&&S.mipmaps.length>0)for(let fe=0;fe<S.mipmaps.length;fe++)Q(G.__webglFramebuffer[fe],E,S,i.COLOR_ATTACHMENT0,oe,fe);else Q(G.__webglFramebuffer,E,S,i.COLOR_ATTACHMENT0,oe,0);p(S)&&m(oe),t.unbindTexture()}E.depthBuffer&&Ie(E)}function Ye(E){let S=E.textures;for(let G=0,J=S.length;G<J;G++){let ee=S[G];if(p(ee)){let K=E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Me=n.get(ee).__webglTexture;t.bindTexture(K,Me),m(K),t.unbindTexture()}}}let Ve=[],L=[];function xt(E){if(E.samples>0){if(qe(E)===!1){let S=E.textures,G=E.width,J=E.height,ee=i.COLOR_BUFFER_BIT,K=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=n.get(E),oe=S.length>1;if(oe)for(let fe=0;fe<S.length;fe++)t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let fe=0;fe<S.length;fe++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),oe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Me.__webglColorRenderbuffer[fe]);let Qe=n.get(S[fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Qe,0)}i.blitFramebuffer(0,0,G,J,0,0,G,J,ee,i.NEAREST),l===!0&&(Ve.length=0,L.length=0,Ve.push(i.COLOR_ATTACHMENT0+fe),E.depthBuffer&&E.resolveDepthBuffer===!1&&(Ve.push(K),L.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ve))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),oe)for(let fe=0;fe<S.length;fe++){t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,Me.__webglColorRenderbuffer[fe]);let Qe=n.get(S[fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,Qe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let S=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Ee(E){return Math.min(s.maxSamples,E.samples)}function qe(E){let S=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Le(E){let S=a.render.frame;u.get(E)!==S&&(u.set(E,S),E.update())}function Je(E,S){let G=E.colorSpace,J=E.format,ee=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||G!==Pt&&G!==ni&&(je.getTransfer(G)===ht?(J!==rn||ee!==zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),S}function Fe(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=b,this.setTexture2D=F,this.setTexture2DArray=Z,this.setTexture3D=z,this.setTextureCube=q,this.rebindTextures=xe,this.setupRenderTarget=Be,this.updateRenderTargetMipmap=Ye,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=qe}function wy(i,e){function t(n,s=ni){let r,a=je.getTransfer(s);if(n===zn)return i.UNSIGNED_BYTE;if(n===tc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===nc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Dh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Lh)return i.BYTE;if(n===Uh)return i.SHORT;if(n===Hs)return i.UNSIGNED_SHORT;if(n===ec)return i.INT;if(n===Ti)return i.UNSIGNED_INT;if(n===yn)return i.FLOAT;if(n===rr)return i.HALF_FLOAT;if(n===Nh)return i.ALPHA;if(n===kh)return i.RGB;if(n===rn)return i.RGBA;if(n===Oh)return i.LUMINANCE;if(n===Fh)return i.LUMINANCE_ALPHA;if(n===es)return i.DEPTH_COMPONENT;if(n===os)return i.DEPTH_STENCIL;if(n===ic)return i.RED;if(n===sc)return i.RED_INTEGER;if(n===Bh)return i.RG;if(n===rc)return i.RG_INTEGER;if(n===ac)return i.RGBA_INTEGER;if(n===Vr||n===Wr||n===Xr||n===qr)if(a===ht)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Vr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Vr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ho||n===Vo||n===Wo||n===Xo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ho)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Vo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Wo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Xo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===qo||n===Yo||n===Zo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===qo||n===Yo)return a===ht?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Zo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ko||n===Jo||n===$o||n===jo||n===Qo||n===el||n===tl||n===nl||n===il||n===sl||n===rl||n===al||n===ol||n===ll)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ko)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Jo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$o)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===jo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===el)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===tl)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===nl)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===il)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===sl)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===rl)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===al)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ol)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ll)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Yr||n===cl||n===ul)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Yr)return a===ht?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===cl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ul)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zh||n===hl||n===dl||n===fl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Yr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===hl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===dl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===as?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Rl=class extends Lt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},zt=class extends ft{constructor(){super(),this.isGroup=!0,this.type="Group"}},by={type:"move"},Os=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let p=t.getJointPose(y,n),m=this._getHandJoint(c,y);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(by)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new zt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},My=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Sy=`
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

}`,Cl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Ct,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new An({vertexShader:My,fragmentShader:Sy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Mt(new aa(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pl=class extends ai{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,g=null,y=new Cl,p=t.getContextAttributes(),m=null,x=null,v=[],w=[],R=new ge,T=null,M=new Lt;M.layers.enable(1),M.viewport=new tt;let C=new Lt;C.layers.enable(2),C.viewport=new tt;let U=[M,C],_=new Rl;_.layers.enable(1),_.layers.enable(2);let b=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let Q=v[X];return Q===void 0&&(Q=new Os,v[X]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(X){let Q=v[X];return Q===void 0&&(Q=new Os,v[X]=Q),Q.getGripSpace()},this.getHand=function(X){let Q=v[X];return Q===void 0&&(Q=new Os,v[X]=Q),Q.getHandSpace()};function N(X){let Q=w.indexOf(X.inputSource);if(Q===-1)return;let re=v[Q];re!==void 0&&(re.update(X.inputSource,X.frame,c||a),re.dispatchEvent({type:X.type,data:X.inputSource}))}function F(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",Z);for(let X=0;X<v.length;X++){let Q=w[X];Q!==null&&(w[X]=null,v[X].disconnect(Q))}b=null,I=null,y.reset(),e.setRenderTarget(m),f=null,d=null,h=null,s=null,x=null,De.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",F),s.addEventListener("inputsourceschange",Z),p.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(R),s.renderState.layers===void 0){let Q={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Q),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Gn(f.framebufferWidth,f.framebufferHeight,{format:rn,type:zn,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let Q=null,re=null,le=null;p.depth&&(le=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Q=p.stencil?os:es,re=p.stencil?as:Ti);let Ie={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:r};h=new XRWebGLBinding(s,t),d=h.createProjectionLayer(Ie),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new Gn(d.textureWidth,d.textureHeight,{format:rn,type:zn,depthTexture:new la(d.textureWidth,d.textureHeight,re,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),De.setContext(s),De.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function Z(X){for(let Q=0;Q<X.removed.length;Q++){let re=X.removed[Q],le=w.indexOf(re);le>=0&&(w[le]=null,v[le].disconnect(re))}for(let Q=0;Q<X.added.length;Q++){let re=X.added[Q],le=w.indexOf(re);if(le===-1){for(let xe=0;xe<v.length;xe++)if(xe>=w.length){w.push(re),le=xe;break}else if(w[xe]===null){w[xe]=re,le=xe;break}if(le===-1)break}let Ie=v[le];Ie&&Ie.connect(re)}}let z=new P,q=new P;function B(X,Q,re){z.setFromMatrixPosition(Q.matrixWorld),q.setFromMatrixPosition(re.matrixWorld);let le=z.distanceTo(q),Ie=Q.projectionMatrix.elements,xe=re.projectionMatrix.elements,Be=Ie[14]/(Ie[10]-1),Ye=Ie[14]/(Ie[10]+1),Ve=(Ie[9]+1)/Ie[5],L=(Ie[9]-1)/Ie[5],xt=(Ie[8]-1)/Ie[0],Ee=(xe[8]+1)/xe[0],qe=Be*xt,Le=Be*Ee,Je=le/(-xt+Ee),Fe=Je*-xt;if(Q.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Fe),X.translateZ(Je),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Ie[10]===-1)X.projectionMatrix.copy(Q.projectionMatrix),X.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let E=Be+Je,S=Ye+Je,G=qe-Fe,J=Le+(le-Fe),ee=Ve*Ye/S*E,K=L*Ye/S*E;X.projectionMatrix.makePerspective(G,J,ee,K,E,S),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function ie(X,Q){Q===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(Q.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let Q=X.near,re=X.far;y.texture!==null&&(y.depthNear>0&&(Q=y.depthNear),y.depthFar>0&&(re=y.depthFar)),_.near=C.near=M.near=Q,_.far=C.far=M.far=re,(b!==_.near||I!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),b=_.near,I=_.far);let le=X.parent,Ie=_.cameras;ie(_,le);for(let xe=0;xe<Ie.length;xe++)ie(Ie[xe],le);Ie.length===2?B(_,M,C):_.projectionMatrix.copy(M.projectionMatrix),j(X,_,le)};function j(X,Q,re){re===null?X.matrix.copy(Q.matrixWorld):(X.matrix.copy(re.matrixWorld),X.matrix.invert(),X.matrix.multiply(Q.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(Q.projectionMatrix),X.projectionMatrixInverse.copy(Q.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=us*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(_)};let te=null;function be(X,Q){if(u=Q.getViewerPose(c||a),g=Q,u!==null){let re=u.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let le=!1;re.length!==_.cameras.length&&(_.cameras.length=0,le=!0);for(let xe=0;xe<re.length;xe++){let Be=re[xe],Ye=null;if(f!==null)Ye=f.getViewport(Be);else{let L=h.getViewSubImage(d,Be);Ye=L.viewport,xe===0&&(e.setRenderTargetTextures(x,L.colorTexture,d.ignoreDepthValues?void 0:L.depthStencilTexture),e.setRenderTarget(x))}let Ve=U[xe];Ve===void 0&&(Ve=new Lt,Ve.layers.enable(xe),Ve.viewport=new tt,U[xe]=Ve),Ve.matrix.fromArray(Be.transform.matrix),Ve.matrix.decompose(Ve.position,Ve.quaternion,Ve.scale),Ve.projectionMatrix.fromArray(Be.projectionMatrix),Ve.projectionMatrixInverse.copy(Ve.projectionMatrix).invert(),Ve.viewport.set(Ye.x,Ye.y,Ye.width,Ye.height),xe===0&&(_.matrix.copy(Ve.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),le===!0&&_.cameras.push(Ve)}let Ie=s.enabledFeatures;if(Ie&&Ie.includes("depth-sensing")){let xe=h.getDepthInformation(re[0]);xe&&xe.isValid&&xe.texture&&y.init(e,xe,s.renderState)}}for(let re=0;re<v.length;re++){let le=w[re],Ie=v[re];le!==null&&Ie!==void 0&&Ie.update(le,Q,c||a)}te&&te(X,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),g=null}let De=new Yh;De.setAnimationLoop(be),this.setAnimationLoop=function(X){te=X},this.dispose=function(){}}},wi=new Mn,Ay=new Pe;function Ty(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,qh(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,x,v,w){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),h(p,m)):m.isMeshPhongMaterial?(r(p,m),u(p,m)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,w)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),y(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,x,v):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===qt&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===qt&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let x=e.get(m),v=x.envMap,w=x.envMapRotation;v&&(p.envMap.value=v,wi.copy(w),wi.x*=-1,wi.y*=-1,wi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(wi.y*=-1,wi.z*=-1),p.envMapRotation.value.setFromMatrix4(Ay.makeRotationFromEuler(wi)),p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,x,v){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*x,p.scale.value=v*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,x){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===qt&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function y(p,m){let x=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ey(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,v){let w=v.program;n.uniformBlockBinding(x,w)}function c(x,v){let w=s[x.id];w===void 0&&(g(x),w=u(x),s[x.id]=w,x.addEventListener("dispose",p));let R=v.program;n.updateUBOMapping(x,R);let T=e.render.frame;r[x.id]!==T&&(d(x),r[x.id]=T)}function u(x){let v=h();x.__bindingPointIndex=v;let w=i.createBuffer(),R=x.__size,T=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,R,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,w),w}function h(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){let v=s[x.id],w=x.uniforms,R=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let T=0,M=w.length;T<M;T++){let C=Array.isArray(w[T])?w[T]:[w[T]];for(let U=0,_=C.length;U<_;U++){let b=C[U];if(f(b,T,U,R)===!0){let I=b.__offset,N=Array.isArray(b.value)?b.value:[b.value],F=0;for(let Z=0;Z<N.length;Z++){let z=N[Z],q=y(z);typeof z=="number"||typeof z=="boolean"?(b.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,I+F,b.__data)):z.isMatrix3?(b.__data[0]=z.elements[0],b.__data[1]=z.elements[1],b.__data[2]=z.elements[2],b.__data[3]=0,b.__data[4]=z.elements[3],b.__data[5]=z.elements[4],b.__data[6]=z.elements[5],b.__data[7]=0,b.__data[8]=z.elements[6],b.__data[9]=z.elements[7],b.__data[10]=z.elements[8],b.__data[11]=0):(z.toArray(b.__data,F),F+=q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,b.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(x,v,w,R){let T=x.value,M=v+"_"+w;if(R[M]===void 0)return typeof T=="number"||typeof T=="boolean"?R[M]=T:R[M]=T.clone(),!0;{let C=R[M];if(typeof T=="number"||typeof T=="boolean"){if(C!==T)return R[M]=T,!0}else if(C.equals(T)===!1)return C.copy(T),!0}return!1}function g(x){let v=x.uniforms,w=0,R=16;for(let M=0,C=v.length;M<C;M++){let U=Array.isArray(v[M])?v[M]:[v[M]];for(let _=0,b=U.length;_<b;_++){let I=U[_],N=Array.isArray(I.value)?I.value:[I.value];for(let F=0,Z=N.length;F<Z;F++){let z=N[F],q=y(z),B=w%R,ie=B%q.boundary,j=B+ie;w+=ie,j!==0&&R-j<q.storage&&(w+=R-j),I.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=w,w+=q.storage}}}let T=w%R;return T>0&&(w+=R-T),x.__size=w,x.__cache={},this}function y(x){let v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=48,v.storage=48):x.isMatrix4?(v.boundary=64,v.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),v}function p(x){let v=x.target;v.removeEventListener("dispose",p);let w=a.indexOf(v.__bindingPointIndex);a.splice(w,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function m(){for(let x in s)i.deleteBuffer(s[x]);a=[],s={},r={}}return{bind:l,update:c,dispose:m}}var ca=class{constructor(e={}){let{canvas:t=Pf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let f=new Uint32Array(4),g=new Int32Array(4),y=null,p=null,m=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=vt,this.toneMapping=ri,this.toneMappingExposure=1;let v=this,w=!1,R=0,T=0,M=null,C=-1,U=null,_=new tt,b=new tt,I=null,N=new Te(0),F=0,Z=t.width,z=t.height,q=1,B=null,ie=null,j=new tt(0,0,Z,z),te=new tt(0,0,Z,z),be=!1,De=new Xs,X=!1,Q=!1,re=new Pe,le=new Pe,Ie=new P,xe=new tt,Be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ye=!1;function Ve(){return M===null?q:1}let L=n;function xt(A,k){return t.getContext(A,k)}try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${$l}`),t.addEventListener("webglcontextlost",$,!1),t.addEventListener("webglcontextrestored",ce,!1),t.addEventListener("webglcontextcreationerror",de,!1),L===null){let k="webgl2";if(L=xt(k,A),L===null)throw xt(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Ee,qe,Le,Je,Fe,E,S,G,J,ee,K,Me,oe,fe,Qe,ne,pe,ke,Oe,me,Ze,ze,lt,D;function he(){Ee=new Vg(L),Ee.init(),ze=new wy(L,Ee),qe=new Og(L,Ee,e,ze),Le=new vy(L),qe.reverseDepthBuffer&&Le.buffers.depth.setReversed(!0),Je=new qg(L),Fe=new ry,E=new xy(L,Ee,Le,Fe,qe,ze,Je),S=new Bg(v),G=new Hg(v),J=new Qf(L),lt=new Ng(L,J),ee=new Wg(L,J,Je,lt),K=new Zg(L,ee,J,Je),Oe=new Yg(L,qe,E),ne=new Fg(Fe),Me=new sy(v,S,G,Ee,qe,lt,ne),oe=new Ty(v,Fe),fe=new oy,Qe=new fy(Ee),ke=new Dg(v,S,G,Le,K,d,l),pe=new gy(v,K,qe),D=new Ey(L,Je,qe,Le),me=new kg(L,Ee,Je),Ze=new Xg(L,Ee,Je),Je.programs=Me.programs,v.capabilities=qe,v.extensions=Ee,v.properties=Fe,v.renderLists=fe,v.shadowMap=pe,v.state=Le,v.info=Je}he();let Y=new Pl(v,L);this.xr=Y,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let A=Ee.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Ee.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(A){A!==void 0&&(q=A,this.setSize(Z,z,!1))},this.getSize=function(A){return A.set(Z,z)},this.setSize=function(A,k,H=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Z=A,z=k,t.width=Math.floor(A*q),t.height=Math.floor(k*q),H===!0&&(t.style.width=A+"px",t.style.height=k+"px"),this.setViewport(0,0,A,k)},this.getDrawingBufferSize=function(A){return A.set(Z*q,z*q).floor()},this.setDrawingBufferSize=function(A,k,H){Z=A,z=k,q=H,t.width=Math.floor(A*H),t.height=Math.floor(k*H),this.setViewport(0,0,A,k)},this.getCurrentViewport=function(A){return A.copy(_)},this.getViewport=function(A){return A.copy(j)},this.setViewport=function(A,k,H,V){A.isVector4?j.set(A.x,A.y,A.z,A.w):j.set(A,k,H,V),Le.viewport(_.copy(j).multiplyScalar(q).round())},this.getScissor=function(A){return A.copy(te)},this.setScissor=function(A,k,H,V){A.isVector4?te.set(A.x,A.y,A.z,A.w):te.set(A,k,H,V),Le.scissor(b.copy(te).multiplyScalar(q).round())},this.getScissorTest=function(){return be},this.setScissorTest=function(A){Le.setScissorTest(be=A)},this.setOpaqueSort=function(A){B=A},this.setTransparentSort=function(A){ie=A},this.getClearColor=function(A){return A.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor.apply(ke,arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha.apply(ke,arguments)},this.clear=function(A=!0,k=!0,H=!0){let V=0;if(A){let O=!1;if(M!==null){let se=M.texture.format;O=se===ac||se===rc||se===sc}if(O){let se=M.texture.type,ue=se===zn||se===Ti||se===Hs||se===as||se===tc||se===nc,_e=ke.getClearColor(),we=ke.getClearAlpha(),Ue=_e.r,Ne=_e.g,Se=_e.b;ue?(f[0]=Ue,f[1]=Ne,f[2]=Se,f[3]=we,L.clearBufferuiv(L.COLOR,0,f)):(g[0]=Ue,g[1]=Ne,g[2]=Se,g[3]=we,L.clearBufferiv(L.COLOR,0,g))}else V|=L.COLOR_BUFFER_BIT}k&&(V|=L.DEPTH_BUFFER_BIT,L.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),H&&(V|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",$,!1),t.removeEventListener("webglcontextrestored",ce,!1),t.removeEventListener("webglcontextcreationerror",de,!1),fe.dispose(),Qe.dispose(),Fe.dispose(),S.dispose(),G.dispose(),K.dispose(),lt.dispose(),D.dispose(),Me.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",tu),Y.removeEventListener("sessionend",nu),mi.stop()};function $(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function ce(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let A=Je.autoReset,k=pe.enabled,H=pe.autoUpdate,V=pe.needsUpdate,O=pe.type;he(),Je.autoReset=A,pe.enabled=k,pe.autoUpdate=H,pe.needsUpdate=V,pe.type=O}function de(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function $e(A){let k=A.target;k.removeEventListener("dispose",$e),wt(k)}function wt(A){Vt(A),Fe.remove(A)}function Vt(A){let k=Fe.get(A).programs;k!==void 0&&(k.forEach(function(H){Me.releaseProgram(H)}),A.isShaderMaterial&&Me.releaseShaderCache(A))}this.renderBufferDirect=function(A,k,H,V,O,se){k===null&&(k=Be);let ue=O.isMesh&&O.matrixWorld.determinant()<0,_e=bd(A,k,H,V,O);Le.setMaterial(V,ue);let we=H.index,Ue=1;if(V.wireframe===!0){if(we=ee.getWireframeAttribute(H),we===void 0)return;Ue=2}let Ne=H.drawRange,Se=H.attributes.position,st=Ne.start*Ue,ut=(Ne.start+Ne.count)*Ue;se!==null&&(st=Math.max(st,se.start*Ue),ut=Math.min(ut,(se.start+se.count)*Ue)),we!==null?(st=Math.max(st,0),ut=Math.min(ut,we.count)):Se!=null&&(st=Math.max(st,0),ut=Math.min(ut,Se.count));let pt=ut-st;if(pt<0||pt===1/0)return;lt.setup(O,V,_e,H,we);let Zt,nt=me;if(we!==null&&(Zt=J.get(we),nt=Ze,nt.setIndex(Zt)),O.isMesh)V.wireframe===!0?(Le.setLineWidth(V.wireframeLinewidth*Ve()),nt.setMode(L.LINES)):nt.setMode(L.TRIANGLES);else if(O.isLine){let Ae=V.linewidth;Ae===void 0&&(Ae=1),Le.setLineWidth(Ae*Ve()),O.isLineSegments?nt.setMode(L.LINES):O.isLineLoop?nt.setMode(L.LINE_LOOP):nt.setMode(L.LINE_STRIP)}else O.isPoints?nt.setMode(L.POINTS):O.isSprite&&nt.setMode(L.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)nt.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Ee.get("WEBGL_multi_draw"))nt.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Ae=O._multiDrawStarts,It=O._multiDrawCounts,it=O._multiDrawCount,dn=we?J.get(we).bytesPerElement:1,Di=Fe.get(V).currentProgram.getUniforms();for(let Kt=0;Kt<it;Kt++)Di.setValue(L,"_gl_DrawID",Kt),nt.render(Ae[Kt]/dn,It[Kt])}else if(O.isInstancedMesh)nt.renderInstances(st,pt,O.count);else if(H.isInstancedBufferGeometry){let Ae=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,It=Math.min(H.instanceCount,Ae);nt.renderInstances(st,pt,It)}else nt.render(st,pt)};function et(A,k,H){A.transparent===!0&&A.side===kt&&A.forceSinglePass===!1?(A.side=qt,A.needsUpdate=!0,dr(A,k,H),A.side=on,A.needsUpdate=!0,dr(A,k,H),A.side=kt):dr(A,k,H)}this.compile=function(A,k,H=null){H===null&&(H=A),p=Qe.get(H),p.init(k),x.push(p),H.traverseVisible(function(O){O.isLight&&O.layers.test(k.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),A!==H&&A.traverseVisible(function(O){O.isLight&&O.layers.test(k.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();let V=new Set;return A.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let se=O.material;if(se)if(Array.isArray(se))for(let ue=0;ue<se.length;ue++){let _e=se[ue];et(_e,H,O),V.add(_e)}else et(se,H,O),V.add(se)}),x.pop(),p=null,V},this.compileAsync=function(A,k,H=null){let V=this.compile(A,k,H);return new Promise(O=>{function se(){if(V.forEach(function(ue){Fe.get(ue).currentProgram.isReady()&&V.delete(ue)}),V.size===0){O(A);return}setTimeout(se,10)}Ee.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let Wt=null;function Rn(A){Wt&&Wt(A)}function tu(){mi.stop()}function nu(){mi.start()}let mi=new Yh;mi.setAnimationLoop(Rn),typeof self<"u"&&mi.setContext(self),this.setAnimationLoop=function(A){Wt=A,Y.setAnimationLoop(A),A===null?mi.stop():mi.start()},Y.addEventListener("sessionstart",tu),Y.addEventListener("sessionend",nu),this.render=function(A,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(k),k=Y.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,k,M),p=Qe.get(A,x.length),p.init(k),x.push(p),le.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),De.setFromProjectionMatrix(le),Q=this.localClippingEnabled,X=ne.init(this.clippingPlanes,Q),y=fe.get(A,m.length),y.init(),m.push(y),Y.enabled===!0&&Y.isPresenting===!0){let se=v.xr.getDepthSensingMesh();se!==null&&Wa(se,k,-1/0,v.sortObjects)}Wa(A,k,0,v.sortObjects),y.finish(),v.sortObjects===!0&&y.sort(B,ie),Ye=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,Ye&&ke.addToRenderList(y,A),this.info.render.frame++,X===!0&&ne.beginShadows();let H=p.state.shadowsArray;pe.render(H,A,k),X===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset();let V=y.opaque,O=y.transmissive;if(p.setupLights(),k.isArrayCamera){let se=k.cameras;if(O.length>0)for(let ue=0,_e=se.length;ue<_e;ue++){let we=se[ue];su(V,O,A,we)}Ye&&ke.render(A);for(let ue=0,_e=se.length;ue<_e;ue++){let we=se[ue];iu(y,A,we,we.viewport)}}else O.length>0&&su(V,O,A,k),Ye&&ke.render(A),iu(y,A,k);M!==null&&(E.updateMultisampleRenderTarget(M),E.updateRenderTargetMipmap(M)),A.isScene===!0&&A.onAfterRender(v,A,k),lt.resetDefaultState(),C=-1,U=null,x.pop(),x.length>0?(p=x[x.length-1],X===!0&&ne.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,m.pop(),m.length>0?y=m[m.length-1]:y=null};function Wa(A,k,H,V){if(A.visible===!1)return;if(A.layers.test(k.layers)){if(A.isGroup)H=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(k);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||De.intersectsSprite(A)){V&&xe.setFromMatrixPosition(A.matrixWorld).applyMatrix4(le);let ue=K.update(A),_e=A.material;_e.visible&&y.push(A,ue,_e,H,xe.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||De.intersectsObject(A))){let ue=K.update(A),_e=A.material;if(V&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),xe.copy(A.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),xe.copy(ue.boundingSphere.center)),xe.applyMatrix4(A.matrixWorld).applyMatrix4(le)),Array.isArray(_e)){let we=ue.groups;for(let Ue=0,Ne=we.length;Ue<Ne;Ue++){let Se=we[Ue],st=_e[Se.materialIndex];st&&st.visible&&y.push(A,ue,st,H,xe.z,Se)}}else _e.visible&&y.push(A,ue,_e,H,xe.z,null)}}let se=A.children;for(let ue=0,_e=se.length;ue<_e;ue++)Wa(se[ue],k,H,V)}function iu(A,k,H,V){let O=A.opaque,se=A.transmissive,ue=A.transparent;p.setupLightsView(H),X===!0&&ne.setGlobalState(v.clippingPlanes,H),V&&Le.viewport(_.copy(V)),O.length>0&&hr(O,k,H),se.length>0&&hr(se,k,H),ue.length>0&&hr(ue,k,H),Le.buffers.depth.setTest(!0),Le.buffers.depth.setMask(!0),Le.buffers.color.setMask(!0),Le.setPolygonOffset(!1)}function su(A,k,H,V){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[V.id]===void 0&&(p.state.transmissionRenderTarget[V.id]=new Gn(1,1,{generateMipmaps:!0,type:Ee.has("EXT_color_buffer_half_float")||Ee.has("EXT_color_buffer_float")?rr:zn,minFilter:bn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:je.workingColorSpace}));let se=p.state.transmissionRenderTarget[V.id],ue=V.viewport||_;se.setSize(ue.z,ue.w);let _e=v.getRenderTarget();v.setRenderTarget(se),v.getClearColor(N),F=v.getClearAlpha(),F<1&&v.setClearColor(16777215,.5),v.clear(),Ye&&ke.render(H);let we=v.toneMapping;v.toneMapping=ri;let Ue=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),p.setupLightsView(V),X===!0&&ne.setGlobalState(v.clippingPlanes,V),hr(A,H,V),E.updateMultisampleRenderTarget(se),E.updateRenderTargetMipmap(se),Ee.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let Se=0,st=k.length;Se<st;Se++){let ut=k[Se],pt=ut.object,Zt=ut.geometry,nt=ut.material,Ae=ut.group;if(nt.side===kt&&pt.layers.test(V.layers)){let It=nt.side;nt.side=qt,nt.needsUpdate=!0,ru(pt,H,V,Zt,nt,Ae),nt.side=It,nt.needsUpdate=!0,Ne=!0}}Ne===!0&&(E.updateMultisampleRenderTarget(se),E.updateRenderTargetMipmap(se))}v.setRenderTarget(_e),v.setClearColor(N,F),Ue!==void 0&&(V.viewport=Ue),v.toneMapping=we}function hr(A,k,H){let V=k.isScene===!0?k.overrideMaterial:null;for(let O=0,se=A.length;O<se;O++){let ue=A[O],_e=ue.object,we=ue.geometry,Ue=V===null?ue.material:V,Ne=ue.group;_e.layers.test(H.layers)&&ru(_e,k,H,we,Ue,Ne)}}function ru(A,k,H,V,O,se){A.onBeforeRender(v,k,H,V,O,se),A.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),O.onBeforeRender(v,k,H,V,A,se),O.transparent===!0&&O.side===kt&&O.forceSinglePass===!1?(O.side=qt,O.needsUpdate=!0,v.renderBufferDirect(H,k,V,O,A,se),O.side=on,O.needsUpdate=!0,v.renderBufferDirect(H,k,V,O,A,se),O.side=kt):v.renderBufferDirect(H,k,V,O,A,se),A.onAfterRender(v,k,H,V,O,se)}function dr(A,k,H){k.isScene!==!0&&(k=Be);let V=Fe.get(A),O=p.state.lights,se=p.state.shadowsArray,ue=O.state.version,_e=Me.getParameters(A,O.state,se,k,H),we=Me.getProgramCacheKey(_e),Ue=V.programs;V.environment=A.isMeshStandardMaterial?k.environment:null,V.fog=k.fog,V.envMap=(A.isMeshStandardMaterial?G:S).get(A.envMap||V.environment),V.envMapRotation=V.environment!==null&&A.envMap===null?k.environmentRotation:A.envMapRotation,Ue===void 0&&(A.addEventListener("dispose",$e),Ue=new Map,V.programs=Ue);let Ne=Ue.get(we);if(Ne!==void 0){if(V.currentProgram===Ne&&V.lightsStateVersion===ue)return ou(A,_e),Ne}else _e.uniforms=Me.getUniforms(A),A.onBeforeCompile(_e,v),Ne=Me.acquireProgram(_e,we),Ue.set(we,Ne),V.uniforms=_e.uniforms;let Se=V.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Se.clippingPlanes=ne.uniform),ou(A,_e),V.needsLights=Sd(A),V.lightsStateVersion=ue,V.needsLights&&(Se.ambientLightColor.value=O.state.ambient,Se.lightProbe.value=O.state.probe,Se.directionalLights.value=O.state.directional,Se.directionalLightShadows.value=O.state.directionalShadow,Se.spotLights.value=O.state.spot,Se.spotLightShadows.value=O.state.spotShadow,Se.rectAreaLights.value=O.state.rectArea,Se.ltc_1.value=O.state.rectAreaLTC1,Se.ltc_2.value=O.state.rectAreaLTC2,Se.pointLights.value=O.state.point,Se.pointLightShadows.value=O.state.pointShadow,Se.hemisphereLights.value=O.state.hemi,Se.directionalShadowMap.value=O.state.directionalShadowMap,Se.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Se.spotShadowMap.value=O.state.spotShadowMap,Se.spotLightMatrix.value=O.state.spotLightMatrix,Se.spotLightMap.value=O.state.spotLightMap,Se.pointShadowMap.value=O.state.pointShadowMap,Se.pointShadowMatrix.value=O.state.pointShadowMatrix),V.currentProgram=Ne,V.uniformsList=null,Ne}function au(A){if(A.uniformsList===null){let k=A.currentProgram.getUniforms();A.uniformsList=ns.seqWithValue(k.seq,A.uniforms)}return A.uniformsList}function ou(A,k){let H=Fe.get(A);H.outputColorSpace=k.outputColorSpace,H.batching=k.batching,H.batchingColor=k.batchingColor,H.instancing=k.instancing,H.instancingColor=k.instancingColor,H.instancingMorph=k.instancingMorph,H.skinning=k.skinning,H.morphTargets=k.morphTargets,H.morphNormals=k.morphNormals,H.morphColors=k.morphColors,H.morphTargetsCount=k.morphTargetsCount,H.numClippingPlanes=k.numClippingPlanes,H.numIntersection=k.numClipIntersection,H.vertexAlphas=k.vertexAlphas,H.vertexTangents=k.vertexTangents,H.toneMapping=k.toneMapping}function bd(A,k,H,V,O){k.isScene!==!0&&(k=Be),E.resetTextureUnits();let se=k.fog,ue=V.isMeshStandardMaterial?k.environment:null,_e=M===null?v.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:Pt,we=(V.isMeshStandardMaterial?G:S).get(V.envMap||ue),Ue=V.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Ne=!!H.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Se=!!H.morphAttributes.position,st=!!H.morphAttributes.normal,ut=!!H.morphAttributes.color,pt=ri;V.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(pt=v.toneMapping);let Zt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,nt=Zt!==void 0?Zt.length:0,Ae=Fe.get(V),It=p.state.lights;if(X===!0&&(Q===!0||A!==U)){let nn=A===U&&V.id===C;ne.setState(V,A,nn)}let it=!1;V.version===Ae.__version?(Ae.needsLights&&Ae.lightsStateVersion!==It.state.version||Ae.outputColorSpace!==_e||O.isBatchedMesh&&Ae.batching===!1||!O.isBatchedMesh&&Ae.batching===!0||O.isBatchedMesh&&Ae.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Ae.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Ae.instancing===!1||!O.isInstancedMesh&&Ae.instancing===!0||O.isSkinnedMesh&&Ae.skinning===!1||!O.isSkinnedMesh&&Ae.skinning===!0||O.isInstancedMesh&&Ae.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Ae.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Ae.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Ae.instancingMorph===!1&&O.morphTexture!==null||Ae.envMap!==we||V.fog===!0&&Ae.fog!==se||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==ne.numPlanes||Ae.numIntersection!==ne.numIntersection)||Ae.vertexAlphas!==Ue||Ae.vertexTangents!==Ne||Ae.morphTargets!==Se||Ae.morphNormals!==st||Ae.morphColors!==ut||Ae.toneMapping!==pt||Ae.morphTargetsCount!==nt)&&(it=!0):(it=!0,Ae.__version=V.version);let dn=Ae.currentProgram;it===!0&&(dn=dr(V,k,O));let Di=!1,Kt=!1,Xa=!1,yt=dn.getUniforms(),Kn=Ae.uniforms;if(Le.useProgram(dn.program)&&(Di=!0,Kt=!0,Xa=!0),V.id!==C&&(C=V.id,Kt=!0),Di||U!==A){qe.reverseDepthBuffer?(re.copy(A.projectionMatrix),Lf(re),Uf(re),yt.setValue(L,"projectionMatrix",re)):yt.setValue(L,"projectionMatrix",A.projectionMatrix),yt.setValue(L,"viewMatrix",A.matrixWorldInverse);let nn=yt.map.cameraPosition;nn!==void 0&&nn.setValue(L,Ie.setFromMatrixPosition(A.matrixWorld)),qe.logarithmicDepthBuffer&&yt.setValue(L,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&yt.setValue(L,"isOrthographic",A.isOrthographicCamera===!0),U!==A&&(U=A,Kt=!0,Xa=!0)}if(O.isSkinnedMesh){yt.setOptional(L,O,"bindMatrix"),yt.setOptional(L,O,"bindMatrixInverse");let nn=O.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),yt.setValue(L,"boneTexture",nn.boneTexture,E))}O.isBatchedMesh&&(yt.setOptional(L,O,"batchingTexture"),yt.setValue(L,"batchingTexture",O._matricesTexture,E),yt.setOptional(L,O,"batchingIdTexture"),yt.setValue(L,"batchingIdTexture",O._indirectTexture,E),yt.setOptional(L,O,"batchingColorTexture"),O._colorsTexture!==null&&yt.setValue(L,"batchingColorTexture",O._colorsTexture,E));let qa=H.morphAttributes;if((qa.position!==void 0||qa.normal!==void 0||qa.color!==void 0)&&Oe.update(O,H,dn),(Kt||Ae.receiveShadow!==O.receiveShadow)&&(Ae.receiveShadow=O.receiveShadow,yt.setValue(L,"receiveShadow",O.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(Kn.envMap.value=we,Kn.flipEnvMap.value=we.isCubeTexture&&we.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&k.environment!==null&&(Kn.envMapIntensity.value=k.environmentIntensity),Kt&&(yt.setValue(L,"toneMappingExposure",v.toneMappingExposure),Ae.needsLights&&Md(Kn,Xa),se&&V.fog===!0&&oe.refreshFogUniforms(Kn,se),oe.refreshMaterialUniforms(Kn,V,q,z,p.state.transmissionRenderTarget[A.id]),ns.upload(L,au(Ae),Kn,E)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(ns.upload(L,au(Ae),Kn,E),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&yt.setValue(L,"center",O.center),yt.setValue(L,"modelViewMatrix",O.modelViewMatrix),yt.setValue(L,"normalMatrix",O.normalMatrix),yt.setValue(L,"modelMatrix",O.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let nn=V.uniformsGroups;for(let Ya=0,Ad=nn.length;Ya<Ad;Ya++){let lu=nn[Ya];D.update(lu,dn),D.bind(lu,dn)}}return dn}function Md(A,k){A.ambientLightColor.needsUpdate=k,A.lightProbe.needsUpdate=k,A.directionalLights.needsUpdate=k,A.directionalLightShadows.needsUpdate=k,A.pointLights.needsUpdate=k,A.pointLightShadows.needsUpdate=k,A.spotLights.needsUpdate=k,A.spotLightShadows.needsUpdate=k,A.rectAreaLights.needsUpdate=k,A.hemisphereLights.needsUpdate=k}function Sd(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(A,k,H){Fe.get(A.texture).__webglTexture=k,Fe.get(A.depthTexture).__webglTexture=H;let V=Fe.get(A);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=H===void 0,V.__autoAllocateDepthBuffer||Ee.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,k){let H=Fe.get(A);H.__webglFramebuffer=k,H.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(A,k=0,H=0){M=A,R=k,T=H;let V=!0,O=null,se=!1,ue=!1;if(A){let we=Fe.get(A);if(we.__useDefaultFramebuffer!==void 0)Le.bindFramebuffer(L.FRAMEBUFFER,null),V=!1;else if(we.__webglFramebuffer===void 0)E.setupRenderTarget(A);else if(we.__hasExternalTextures)E.rebindTextures(A,Fe.get(A.texture).__webglTexture,Fe.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Se=A.depthTexture;if(we.__boundDepthTexture!==Se){if(Se!==null&&Fe.has(Se)&&(A.width!==Se.image.width||A.height!==Se.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(A)}}let Ue=A.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(ue=!0);let Ne=Fe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ne[k])?O=Ne[k][H]:O=Ne[k],se=!0):A.samples>0&&E.useMultisampledRTT(A)===!1?O=Fe.get(A).__webglMultisampledFramebuffer:Array.isArray(Ne)?O=Ne[H]:O=Ne,_.copy(A.viewport),b.copy(A.scissor),I=A.scissorTest}else _.copy(j).multiplyScalar(q).floor(),b.copy(te).multiplyScalar(q).floor(),I=be;if(Le.bindFramebuffer(L.FRAMEBUFFER,O)&&V&&Le.drawBuffers(A,O),Le.viewport(_),Le.scissor(b),Le.setScissorTest(I),se){let we=Fe.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+k,we.__webglTexture,H)}else if(ue){let we=Fe.get(A.texture),Ue=k||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,we.__webglTexture,H||0,Ue)}C=-1},this.readRenderTargetPixels=function(A,k,H,V,O,se,ue){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=Fe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ue!==void 0&&(_e=_e[ue]),_e){Le.bindFramebuffer(L.FRAMEBUFFER,_e);try{let we=A.texture,Ue=we.format,Ne=we.type;if(!qe.textureFormatReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!qe.textureTypeReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=A.width-V&&H>=0&&H<=A.height-O&&L.readPixels(k,H,V,O,ze.convert(Ue),ze.convert(Ne),se)}finally{let we=M!==null?Fe.get(M).__webglFramebuffer:null;Le.bindFramebuffer(L.FRAMEBUFFER,we)}}},this.readRenderTargetPixelsAsync=async function(A,k,H,V,O,se,ue){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=Fe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ue!==void 0&&(_e=_e[ue]),_e){let we=A.texture,Ue=we.format,Ne=we.type;if(!qe.textureFormatReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!qe.textureTypeReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=A.width-V&&H>=0&&H<=A.height-O){Le.bindFramebuffer(L.FRAMEBUFFER,_e);let Se=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Se),L.bufferData(L.PIXEL_PACK_BUFFER,se.byteLength,L.STREAM_READ),L.readPixels(k,H,V,O,ze.convert(Ue),ze.convert(Ne),0);let st=M!==null?Fe.get(M).__webglFramebuffer:null;Le.bindFramebuffer(L.FRAMEBUFFER,st);let ut=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await If(L,ut,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Se),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,se),L.deleteBuffer(Se),L.deleteSync(ut),se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,k=null,H=0){A.isTexture!==!0&&(Zr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,A=arguments[1]);let V=Math.pow(2,-H),O=Math.floor(A.image.width*V),se=Math.floor(A.image.height*V),ue=k!==null?k.x:0,_e=k!==null?k.y:0;E.setTexture2D(A,0),L.copyTexSubImage2D(L.TEXTURE_2D,H,0,0,ue,_e,O,se),Le.unbindTexture()},this.copyTextureToTexture=function(A,k,H=null,V=null,O=0){A.isTexture!==!0&&(Zr("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,A=arguments[1],k=arguments[2],O=arguments[3]||0,H=null);let se,ue,_e,we,Ue,Ne;H!==null?(se=H.max.x-H.min.x,ue=H.max.y-H.min.y,_e=H.min.x,we=H.min.y):(se=A.image.width,ue=A.image.height,_e=0,we=0),V!==null?(Ue=V.x,Ne=V.y):(Ue=0,Ne=0);let Se=ze.convert(k.format),st=ze.convert(k.type);E.setTexture2D(k,0),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,k.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,k.unpackAlignment);let ut=L.getParameter(L.UNPACK_ROW_LENGTH),pt=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Zt=L.getParameter(L.UNPACK_SKIP_PIXELS),nt=L.getParameter(L.UNPACK_SKIP_ROWS),Ae=L.getParameter(L.UNPACK_SKIP_IMAGES),It=A.isCompressedTexture?A.mipmaps[O]:A.image;L.pixelStorei(L.UNPACK_ROW_LENGTH,It.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,It.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,_e),L.pixelStorei(L.UNPACK_SKIP_ROWS,we),A.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,O,Ue,Ne,se,ue,Se,st,It.data):A.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,O,Ue,Ne,It.width,It.height,Se,It.data):L.texSubImage2D(L.TEXTURE_2D,O,Ue,Ne,se,ue,Se,st,It),L.pixelStorei(L.UNPACK_ROW_LENGTH,ut),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,pt),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Zt),L.pixelStorei(L.UNPACK_SKIP_ROWS,nt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ae),O===0&&k.generateMipmaps&&L.generateMipmap(L.TEXTURE_2D),Le.unbindTexture()},this.copyTextureToTexture3D=function(A,k,H=null,V=null,O=0){A.isTexture!==!0&&(Zr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,V=arguments[1]||null,A=arguments[2],k=arguments[3],O=arguments[4]||0);let se,ue,_e,we,Ue,Ne,Se,st,ut,pt=A.isCompressedTexture?A.mipmaps[O]:A.image;H!==null?(se=H.max.x-H.min.x,ue=H.max.y-H.min.y,_e=H.max.z-H.min.z,we=H.min.x,Ue=H.min.y,Ne=H.min.z):(se=pt.width,ue=pt.height,_e=pt.depth,we=0,Ue=0,Ne=0),V!==null?(Se=V.x,st=V.y,ut=V.z):(Se=0,st=0,ut=0);let Zt=ze.convert(k.format),nt=ze.convert(k.type),Ae;if(k.isData3DTexture)E.setTexture3D(k,0),Ae=L.TEXTURE_3D;else if(k.isDataArrayTexture||k.isCompressedArrayTexture)E.setTexture2DArray(k,0),Ae=L.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,k.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,k.unpackAlignment);let It=L.getParameter(L.UNPACK_ROW_LENGTH),it=L.getParameter(L.UNPACK_IMAGE_HEIGHT),dn=L.getParameter(L.UNPACK_SKIP_PIXELS),Di=L.getParameter(L.UNPACK_SKIP_ROWS),Kt=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,pt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,pt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,we),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ue),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ne),A.isDataTexture||A.isData3DTexture?L.texSubImage3D(Ae,O,Se,st,ut,se,ue,_e,Zt,nt,pt.data):k.isCompressedArrayTexture?L.compressedTexSubImage3D(Ae,O,Se,st,ut,se,ue,_e,Zt,pt.data):L.texSubImage3D(Ae,O,Se,st,ut,se,ue,_e,Zt,nt,pt),L.pixelStorei(L.UNPACK_ROW_LENGTH,It),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,it),L.pixelStorei(L.UNPACK_SKIP_PIXELS,dn),L.pixelStorei(L.UNPACK_SKIP_ROWS,Di),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Kt),O===0&&k.generateMipmaps&&L.generateMipmap(Ae),Le.unbindTexture()},this.initRenderTarget=function(A){Fe.get(A).__webglFramebuffer===void 0&&E.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?E.setTextureCube(A,0):A.isData3DTexture?E.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?E.setTexture2DArray(A,0):E.setTexture2D(A,0),Le.unbindTexture()},this.resetState=function(){R=0,T=0,M=null,Le.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===oc?"display-p3":"srgb",t.unpackColorSpace=je.workingColorSpace===ka?"display-p3":"srgb"}};var ua=class extends ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},qs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=pl,this.updateRanges=[],this.version=0,this.uuid=an()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=an()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=an()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ft=new P,Ys=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=gn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=rt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=gn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=gn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=gn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=gn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),s=rt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),s=rt(s,this.array),r=rt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new St(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var ah=new P,oh=new tt,lh=new tt,Ry=new P,ch=new Pe,Ur=new P,Mo=new jt,uh=new Pe,So=new hs,ha=class extends Mt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=fu,this.bindMatrix=new Pe,this.bindMatrixInverse=new Pe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Gt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ur),this.boundingBox.expandByPoint(Ur)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new jt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ur),this.boundingSphere.expandByPoint(Ur)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mo.copy(this.boundingSphere),Mo.applyMatrix4(s),e.ray.intersectsSphere(Mo)!==!1&&(uh.copy(s).invert(),So.copy(e.ray).applyMatrix4(uh),!(this.boundingBox!==null&&So.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,So)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new tt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===fu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===tf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;oh.fromBufferAttribute(s.attributes.skinIndex,e),lh.fromBufferAttribute(s.attributes.skinWeight,e),ah.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=lh.getComponent(r);if(a!==0){let o=oh.getComponent(r);ch.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Ry.copy(ah).applyMatrix4(ch),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},Zs=class extends ft{constructor(){super(),this.isBone=!0,this.type="Bone"}},da=class extends Ct{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Ot,u=Ot,h,d){super(null,a,o,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},hh=new Pe,Cy=new Pe,fa=class i{constructor(e=[],t=[]){this.uuid=an(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Pe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Pe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Cy;hh.multiplyMatrices(o,t[r]),hh.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new da(t,e,e,rn,yn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Zs),this.bones.push(a),this.boneInverses.push(new Pe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},Ei=class extends St{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ki=new Pe,dh=new Pe,Dr=[],fh=new Gt,Py=new Pe,Cs=new Mt,Ps=new jt,pa=class extends Mt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ei(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Py)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Gt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ki),fh.copy(e.boundingBox).applyMatrix4(Ki),this.boundingBox.union(fh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new jt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ki),Ps.copy(e.boundingSphere).applyMatrix4(Ki),this.boundingSphere.union(Ps)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Cs.geometry=this.geometry,Cs.material=this.material,Cs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ps.copy(this.boundingSphere),Ps.applyMatrix4(n),e.ray.intersectsSphere(Ps)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ki),dh.multiplyMatrices(n,Ki),Cs.matrixWorld=dh,Cs.raycast(e,Dr);for(let a=0,o=Dr.length;a<o;a++){let l=Dr[a];l.instanceId=r,l.object=this,t.push(l)}Dr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ei(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new da(new Float32Array(s*this.count),s,this.count,ic,yn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Ks=class extends Qt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Te(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ma=new P,ga=new P,ph=new Pe,Is=new hs,Nr=new jt,Ao=new P,mh=new P,fs=class extends ft{constructor(e=new mt,t=new Ks){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ma.fromBufferAttribute(t,s-1),ga.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ma.distanceTo(ga);e.setAttribute("lineDistance",new ot(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Nr.copy(n.boundingSphere),Nr.applyMatrix4(s),Nr.radius+=r,e.ray.intersectsSphere(Nr)===!1)return;ph.copy(s).invert(),Is.copy(e.ray).applyMatrix4(ph);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let y=f,p=g-1;y<p;y+=c){let m=u.getX(y),x=u.getX(y+1),v=kr(this,e,Is,l,m,x);v&&t.push(v)}if(this.isLineLoop){let y=u.getX(g-1),p=u.getX(f),m=kr(this,e,Is,l,y,p);m&&t.push(m)}}else{let f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let y=f,p=g-1;y<p;y+=c){let m=kr(this,e,Is,l,y,y+1);m&&t.push(m)}if(this.isLineLoop){let y=kr(this,e,Is,l,g-1,f);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function kr(i,e,t,n,s,r){let a=i.geometry.attributes.position;if(ma.fromBufferAttribute(a,s),ga.fromBufferAttribute(a,r),t.distanceSqToSegment(ma,ga,Ao,mh)>n)return;Ao.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ao);if(!(l<e.near||l>e.far))return{distance:l,point:mh.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var gh=new P,yh=new P,ya=class extends fs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)gh.fromBufferAttribute(t,s),yh.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+gh.distanceTo(yh);e.setAttribute("lineDistance",new ot(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},va=class extends fs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Js=class extends Qt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},vh=new Pe,Il=new hs,Or=new jt,Fr=new P,_a=class extends ft{constructor(e=new mt,t=new Js){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Or.copy(n.boundingSphere),Or.applyMatrix4(s),Or.radius+=r,e.ray.intersectsSphere(Or)===!1)return;vh.copy(s).invert(),Il.copy(e.ray).applyMatrix4(vh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=d,y=f;g<y;g++){let p=c.getX(g);Fr.fromBufferAttribute(h,p),_h(Fr,p,l,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let g=d,y=f;g<y;g++)Fr.fromBufferAttribute(h,g),_h(Fr,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function _h(i,e,t,n,s,r,a){let o=Il.distanceSqToPoint(i);if(o<t){let l=new P;Il.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var $s=class extends Ct{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],d=n[s+1]-u,f=(a-u)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ge:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new P,s=[],r=[],a=[],o=new P,l=new Pe;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Rt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Rt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},js=class extends ln{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ge){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ll=class extends js{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function uc(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let d=(a-r)/c-(o-r)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+h)+(l-o)/h;d*=u,f*=u,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Br=new P,To=new uc,Eo=new uc,Ro=new uc,Ul=class extends ln{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new P){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(Br.subVectors(s[0],s[1]).add(s[0]),c=Br);let h=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Br.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Br),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(h),f),y=Math.pow(h.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(u),f);y<1e-4&&(y=1),g<1e-4&&(g=y),p<1e-4&&(p=y),To.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,g,y,p),Eo.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,g,y,p),Ro.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,g,y,p)}else this.curveType==="catmullrom"&&(To.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),Eo.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),Ro.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(To.calc(l),Eo.calc(l),Ro.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function xh(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Iy(i,e){let t=1-i;return t*t*e}function Ly(i,e){return 2*(1-i)*i*e}function Uy(i,e){return i*i*e}function Fs(i,e,t,n){return Iy(i,e)+Ly(i,t)+Uy(i,n)}function Dy(i,e){let t=1-i;return t*t*t*e}function Ny(i,e){let t=1-i;return 3*t*t*i*e}function ky(i,e){return 3*(1-i)*i*i*e}function Oy(i,e){return i*i*i*e}function Bs(i,e,t,n,s){return Dy(i,e)+Ny(i,t)+ky(i,n)+Oy(i,s)}var xa=class extends ln{constructor(e=new ge,t=new ge,n=new ge,s=new ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ge){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Bs(e,s.x,r.x,a.x,o.x),Bs(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Dl=class extends ln{constructor(e=new P,t=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Bs(e,s.x,r.x,a.x,o.x),Bs(e,s.y,r.y,a.y,o.y),Bs(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},wa=class extends ln{constructor(e=new ge,t=new ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ge){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ge){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Nl=class extends ln{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ba=class extends ln{constructor(e=new ge,t=new ge,n=new ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ge){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Fs(e,s.x,r.x,a.x),Fs(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},kl=class extends ln{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Fs(e,s.x,r.x,a.x),Fs(e,s.y,r.y,a.y),Fs(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ma=class extends ln{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ge){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(xh(o,l.x,c.x,u.x,h.x),xh(o,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ge().fromArray(s))}return this}},wh=Object.freeze({__proto__:null,ArcCurve:Ll,CatmullRomCurve3:Ul,CubicBezierCurve:xa,CubicBezierCurve3:Dl,EllipseCurve:js,LineCurve:wa,LineCurve3:Nl,QuadraticBezierCurve:ba,QuadraticBezierCurve3:kl,SplineCurve:Ma}),Ol=class extends ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new wh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new wh[s.type]().fromJSON(s))}return this}},Sa=class extends Ol{constructor(e){super(),this.type="Path",this.currentPoint=new ge,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new wa(this.currentPoint.clone(),new ge(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ba(this.currentPoint.clone(),new ge(e,t),new ge(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new xa(this.currentPoint.clone(),new ge(e,t),new ge(n,s),new ge(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ma(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new js(e,t,n,s,r,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var Aa=class i extends mt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],g=0,y=[],p=n/2,m=0;x(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new ot(h,3)),this.setAttribute("normal",new ot(d,3)),this.setAttribute("uv",new ot(f,2));function x(){let w=new P,R=new P,T=0,M=(t-e)/n;for(let C=0;C<=r;C++){let U=[],_=C/r,b=_*(t-e)+e;for(let I=0;I<=s;I++){let N=I/s,F=N*l+o,Z=Math.sin(F),z=Math.cos(F);R.x=b*Z,R.y=-_*n+p,R.z=b*z,h.push(R.x,R.y,R.z),w.set(Z,M,z).normalize(),d.push(w.x,w.y,w.z),f.push(N,1-_),U.push(g++)}y.push(U)}for(let C=0;C<s;C++)for(let U=0;U<r;U++){let _=y[U][C],b=y[U+1][C],I=y[U+1][C+1],N=y[U][C+1];e>0&&(u.push(_,b,N),T+=3),t>0&&(u.push(b,I,N),T+=3)}c.addGroup(m,T,0),m+=T}function v(w){let R=g,T=new ge,M=new P,C=0,U=w===!0?e:t,_=w===!0?1:-1;for(let I=1;I<=s;I++)h.push(0,p*_,0),d.push(0,_,0),f.push(.5,.5),g++;let b=g;for(let I=0;I<=s;I++){let F=I/s*l+o,Z=Math.cos(F),z=Math.sin(F);M.x=U*z,M.y=p*_,M.z=U*Z,h.push(M.x,M.y,M.z),d.push(0,_,0),T.x=Z*.5+.5,T.y=z*.5*_+.5,f.push(T.x,T.y),g++}for(let I=0;I<s;I++){let N=R+I,F=b+I;w===!0?u.push(F,F+1,N):u.push(F+1,F,N),C+=3}c.addGroup(m,C,w===!0?1:2),m+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ps=class extends Sa{constructor(e){super(e),this.uuid=an(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Sa().fromJSON(s))}return this}},Fy={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=jh(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,u,h,d,f;if(n&&(r=Vy(i,e,r,t)),i.length>80*t){o=c=i[0],l=u=i[1];for(let g=t;g<s;g+=t)h=i[g],d=i[g+1],h<o&&(o=h),d<l&&(l=d),h>c&&(c=h),d>u&&(u=d);f=Math.max(c-o,u-l),f=f!==0?32767/f:0}return Qs(r,a,t,o,l,f,0),a}};function jh(i,e,t,n,s){let r,a;if(s===ev(i,e,t,n)>0)for(r=e;r<t;r+=n)a=bh(r,i[r],i[r+1],a);else for(r=t-n;r>=e;r-=n)a=bh(r,i[r],i[r+1],a);return a&&Fa(a,a.next)&&(tr(a),a=a.next),a}function Ri(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Fa(t,t.next)||dt(t.prev,t,t.next)===0)){if(tr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Qs(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Zy(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?zy(i,n,s,r):By(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),tr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Gy(Ri(i),e,t),Qs(i,e,t,n,s,r,2)):a===2&&Hy(i,e,t,n,s,r):Qs(Ri(i),e,t,n,s,r,1);break}}}function By(i){let e=i.prev,t=i,n=i.next;if(dt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=s<r?s<a?s:a:r<a?r:a,h=o<l?o<c?o:c:l<c?l:c,d=s>r?s>a?s:a:r>a?r:a,f=o>l?o>c?o:c:l>c?l:c,g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=d&&g.y>=h&&g.y<=f&&ji(s,o,r,l,a,c,g.x,g.y)&&dt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function zy(i,e,t,n){let s=i.prev,r=i,a=i.next;if(dt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,h=r.y,d=a.y,f=o<l?o<c?o:c:l<c?l:c,g=u<h?u<d?u:d:h<d?h:d,y=o>l?o>c?o:c:l>c?l:c,p=u>h?u>d?u:d:h>d?h:d,m=Fl(f,g,e,t,n),x=Fl(y,p,e,t,n),v=i.prevZ,w=i.nextZ;for(;v&&v.z>=m&&w&&w.z<=x;){if(v.x>=f&&v.x<=y&&v.y>=g&&v.y<=p&&v!==s&&v!==a&&ji(o,u,l,h,c,d,v.x,v.y)&&dt(v.prev,v,v.next)>=0||(v=v.prevZ,w.x>=f&&w.x<=y&&w.y>=g&&w.y<=p&&w!==s&&w!==a&&ji(o,u,l,h,c,d,w.x,w.y)&&dt(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;v&&v.z>=m;){if(v.x>=f&&v.x<=y&&v.y>=g&&v.y<=p&&v!==s&&v!==a&&ji(o,u,l,h,c,d,v.x,v.y)&&dt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;w&&w.z<=x;){if(w.x>=f&&w.x<=y&&w.y>=g&&w.y<=p&&w!==s&&w!==a&&ji(o,u,l,h,c,d,w.x,w.y)&&dt(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function Gy(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!Fa(s,r)&&Qh(s,n,n.next,r)&&er(s,r)&&er(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),tr(n),tr(n.next),n=i=r),n=n.next}while(n!==i);return Ri(n)}function Hy(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&$y(a,o)){let l=ed(a,o);a=Ri(a,a.next),l=Ri(l,l.next),Qs(a,e,t,n,s,r,0),Qs(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Vy(i,e,t,n){let s=[],r,a,o,l,c;for(r=0,a=e.length;r<a;r++)o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=jh(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Jy(c));for(s.sort(Wy),r=0;r<s.length;r++)t=Xy(s[r],t);return t}function Wy(i,e){return i.x-e.x}function Xy(i,e){let t=qy(i,e);if(!t)return e;let n=ed(t,i);return Ri(n,n.next),Ri(t,t.next)}function qy(i,e){let t=e,n=-1/0,s,r=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let d=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,l=s.x,c=s.y,u=1/0,h;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&ji(a<c?r:n,a,l,c,a<c?n:r,a,t.x,t.y)&&(h=Math.abs(a-t.y)/(r-t.x),er(t,i)&&(h<u||h===u&&(t.x>s.x||t.x===s.x&&Yy(s,t)))&&(s=t,u=h)),t=t.next;while(t!==o);return s}function Yy(i,e){return dt(i.prev,i,e.prev)<0&&dt(e.next,i,i.next)<0}function Zy(i,e,t,n){let s=i;do s.z===0&&(s.z=Fl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ky(s)}function Ky(i){let e,t,n,s,r,a,o,l,c=1;do{for(t=i,i=null,r=null,a=0;t;){for(a++,n=t,o=0,e=0;e<c&&(o++,n=n.nextZ,!!n);e++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,c*=2}while(a>1);return i}function Fl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Jy(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function ji(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function $y(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!jy(i,e)&&(er(i,e)&&er(e,i)&&Qy(i,e)&&(dt(i.prev,i,e.prev)||dt(i,e.prev,e))||Fa(i,e)&&dt(i.prev,i,i.next)>0&&dt(e.prev,e,e.next)>0)}function dt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Fa(i,e){return i.x===e.x&&i.y===e.y}function Qh(i,e,t,n){let s=Gr(dt(i,e,t)),r=Gr(dt(i,e,n)),a=Gr(dt(t,n,i)),o=Gr(dt(t,n,e));return!!(s!==r&&a!==o||s===0&&zr(i,t,e)||r===0&&zr(i,n,e)||a===0&&zr(t,i,n)||o===0&&zr(t,e,n))}function zr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Gr(i){return i>0?1:i<0?-1:0}function jy(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Qh(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function er(i,e){return dt(i.prev,i,i.next)<0?dt(i,e,i.next)>=0&&dt(i,i.prev,e)>=0:dt(i,e,i.prev)<0||dt(i,i.next,e)<0}function Qy(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function ed(i,e){let t=new Bl(i.i,i.x,i.y),n=new Bl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function bh(i,e,t,n){let s=new Bl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function tr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Bl(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function ev(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var zs=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Mh(e),Sh(n,e);let a=e.length;t.forEach(Mh);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Sh(n,t[l]);let o=Fy.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Mh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Sh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ta=class i extends mt{constructor(e=new ps([new ge(0,.5),new ge(-.5,-.5),new ge(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new ot(s,3)),this.setAttribute("normal",new ot(r,3)),this.setAttribute("uv",new ot(a,2));function c(u){let h=s.length/3,d=u.extractPoints(t),f=d.shape,g=d.holes;zs.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=g.length;p<m;p++){let x=g[p];zs.isClockWise(x)===!0&&(g[p]=x.reverse())}let y=zs.triangulateShape(f,g);for(let p=0,m=g.length;p<m;p++){let x=g[p];f=f.concat(x)}for(let p=0,m=f.length;p<m;p++){let x=f[p];s.push(x.x,x.y,0),r.push(0,0,1),a.push(x.x,x.y)}for(let p=0,m=y.length;p<m;p++){let x=y[p],v=x[0]+h,w=x[1]+h,R=x[2]+h;n.push(v,w,R),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return tv(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function tv(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var nr=class i extends mt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new P,d=new P,f=[],g=[],y=[],p=[];for(let m=0;m<=n;m++){let x=[],v=m/n,w=0;m===0&&a===0?w=.5/t:m===n&&l===Math.PI&&(w=-.5/t);for(let R=0;R<=t;R++){let T=R/t;h.x=-e*Math.cos(s+T*r)*Math.sin(a+v*o),h.y=e*Math.cos(a+v*o),h.z=e*Math.sin(s+T*r)*Math.sin(a+v*o),g.push(h.x,h.y,h.z),d.copy(h).normalize(),y.push(d.x,d.y,d.z),p.push(T+w,1-v),x.push(c++)}u.push(x)}for(let m=0;m<n;m++)for(let x=0;x<t;x++){let v=u[m][x+1],w=u[m][x],R=u[m+1][x],T=u[m+1][x+1];(m!==0||a>0)&&f.push(v,w,T),(m!==n-1||l<Math.PI)&&f.push(w,R,T)}this.setIndex(f),this.setAttribute("position",new ot(g,3)),this.setAttribute("normal",new ot(y,3)),this.setAttribute("uv",new ot(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var vn=class extends Qt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hh,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},en=class extends vn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ge(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Rt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Te(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Te(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Te(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Hr(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function nv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function iv(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Ah(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function td(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push.apply(t,a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var li=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},zl=class extends li{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pu,endingEnd:pu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case mu:r=e,o=2*t-n;break;case gu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case mu:a=e,l=2*n-t;break;case gu:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),y=g*g,p=y*g,m=-d*p+2*d*y-d*g,x=(1+d)*p+(-1.5-2*d)*y+(-.5+d)*g+1,v=(-1-f)*p+(1.5+f)*y+.5*g,w=f*p-f*y;for(let R=0;R!==o;++R)r[R]=m*a[u+R]+x*a[c+R]+v*a[l+R]+w*a[h+R];return r}},Gl=class extends li{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*h+a[l+d]*u;return r}},Hl=class extends li{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},cn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Hr(t,this.TimeBufferType),this.values=Hr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Hr(e.times,Array),values:Hr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Hl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Gl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new zl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ls:t=this.InterpolantFactoryMethodDiscrete;break;case cs:t=this.InterpolantFactoryMethodLinear;break;case Za:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ls;case this.InterpolantFactoryMethodLinear:return cs;case this.InterpolantFactoryMethodSmooth:return Za}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&nv(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Za,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let h=o*n,d=h-n,f=h+n;for(let g=0;g!==n;++g){let y=t[h+g];if(y!==t[d+g]||y!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};cn.prototype.TimeBufferType=Float32Array;cn.prototype.ValueBufferType=Float32Array;cn.prototype.DefaultInterpolation=cs;var ci=class extends cn{constructor(e,t,n){super(e,t,n)}};ci.prototype.ValueTypeName="bool";ci.prototype.ValueBufferType=Array;ci.prototype.DefaultInterpolation=ls;ci.prototype.InterpolantFactoryMethodLinear=void 0;ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Ea=class extends cn{};Ea.prototype.ValueTypeName="color";var Hn=class extends cn{};Hn.prototype.ValueTypeName="number";var Vl=class extends li{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)Ke.slerpFlat(r,0,a,c-o,a,c,l);return r}},Vn=class extends cn{InterpolantFactoryMethodLinear(e){return new Vl(this.times,this.values,this.getValueSize(),e)}};Vn.prototype.ValueTypeName="quaternion";Vn.prototype.InterpolantFactoryMethodSmooth=void 0;var ui=class extends cn{constructor(e,t,n){super(e,t,n)}};ui.prototype.ValueTypeName="string";ui.prototype.ValueBufferType=Array;ui.prototype.DefaultInterpolation=ls;ui.prototype.InterpolantFactoryMethodLinear=void 0;ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Wn=class extends cn{};Wn.prototype.ValueTypeName="vector";var Ra=class{constructor(e="",t=-1,n=[],s=nf){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=an(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(rv(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,a=n.length;r!==a;++r)t.push(cn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let u=iv(l);l=Ah(l,1,u),c=Ah(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Hn(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],u=c.name.match(r);if(u&&u.length>1){let h=u[1],d=s[h];d||(s[h]=d=[]),d.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,d,f,g,y){if(f.length!==0){let p=[],m=[];td(f,p,m,g),p.length!==0&&y.push(new h(d,p,m))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let d=c[h].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let y=0;y<d[g].morphTargets.length;y++)f[d[g].morphTargets[y]]=-1;for(let y in f){let p=[],m=[];for(let x=0;x!==d[g].morphTargets.length;++x){let v=d[g];p.push(v.time),m.push(v.morphTarget===y?1:0)}s.push(new Hn(".morphTargetInfluence["+y+"]",p,m))}l=f.length*a}else{let f=".bones["+t[h].name+"]";n(Wn,f+".position",d,"pos",s),n(Vn,f+".quaternion",d,"rot",s),n(Wn,f+".scale",d,"scl",s)}}return s.length===0?null:new this(r,l,s,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function sv(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Hn;case"vector":case"vector2":case"vector3":case"vector4":return Wn;case"color":return Ea;case"quaternion":return Vn;case"bool":case"boolean":return ci;case"string":return ui}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function rv(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=sv(i.type);if(i.times===void 0){let t=[],n=[];td(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var ii={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Wl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],g=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null}}},av=new Wl,Xn=class{constructor(e){this.manager=e!==void 0?e:av,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Xn.DEFAULT_MATERIAL_NAME="__DEFAULT";var Dn={},Xl=class extends Error{constructor(e,t){super(e),this.response=t}},ir=class extends Xn{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ii.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Dn[e]!==void 0){Dn[e].push({onLoad:t,onProgress:n,onError:s});return}Dn[e]=[],Dn[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Dn[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,y=0,p=new ReadableStream({start(m){x();function x(){h.read().then(({done:v,value:w})=>{if(v)m.close();else{y+=w.byteLength;let R=new ProgressEvent("progress",{lengthComputable:g,loaded:y,total:f});for(let T=0,M=u.length;T<M;T++){let C=u[T];C.onProgress&&C.onProgress(R)}m.enqueue(w),x()}},v=>{m.error(v)})}}});return new Response(p)}else throw new Xl(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o===void 0)return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{ii.add(e,c);let u=Dn[e];delete Dn[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=Dn[e];if(u===void 0)throw this.manager.itemError(e),c;delete Dn[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var ql=class extends Xn{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ii.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=Vs("img");function l(){u(),ii.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var Ca=class extends Xn{constructor(e){super(e)}load(e,t,n,s){let r=new Ct,a=new ql(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},ms=class extends ft{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Te(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Pa=class extends ms{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Te(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Co=new Pe,Th=new P,Eh=new P,sr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.map=null,this.mapPass=null,this.matrix=new Pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xs,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Th.setFromMatrixPosition(e.matrixWorld),t.position.copy(Th),Eh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Eh),t.updateMatrixWorld(),Co.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Co),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Co)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Yl=class extends sr{constructor(){super(new Lt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=us*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Ia=class extends ms{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.target=new ft,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Yl}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Rh=new Pe,Ls=new P,Po=new P,Zl=class extends sr{constructor(){super(new Lt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ge(4,2),this._viewportCount=6,this._viewports=[new tt(2,1,1,1),new tt(0,1,1,1),new tt(3,1,1,1),new tt(1,1,1,1),new tt(3,0,1,1),new tt(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ls.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ls),Po.copy(n.position),Po.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Po),n.updateMatrixWorld(),s.makeTranslation(-Ls.x,-Ls.y,-Ls.z),Rh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rh)}},La=class extends ms{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Zl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Kl=class extends sr{constructor(){super(new oi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ci=class extends ms{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.target=new ft,this.shadow=new Kl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var hi=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Ua=class extends Xn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ii.get(e);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{s&&s(c)});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ii.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),ii.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});ii.add(e,l),r.manager.itemStart(e)}};var hc="\\[\\]\\.:\\/",ov=new RegExp("["+hc+"]","g"),dc="[^"+hc+"]",lv="[^"+hc.replace("\\.","")+"]",cv=/((?:WC+[\/:])*)/.source.replace("WC",dc),uv=/(WCOD+)?/.source.replace("WCOD",lv),hv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dc),dv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dc),fv=new RegExp("^"+cv+uv+hv+dv+"$"),pv=["material","materials","bones","map"],Jl=class{constructor(e,t,n){let s=n||ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ct=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ov,"")}static parseTrackName(e){let t=fv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);pv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ct.Composite=Jl;ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ct.prototype.GetterByBindingType=[ct.prototype._getValue_direct,ct.prototype._getValue_array,ct.prototype._getValue_arrayElement,ct.prototype._getValue_toArray];ct.prototype.SetterByBindingTypeAndVersioning=[[ct.prototype._setValue_direct,ct.prototype._setValue_direct_setNeedsUpdate,ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_array,ct.prototype._setValue_array_setNeedsUpdate,ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_arrayElement,ct.prototype._setValue_arrayElement_setNeedsUpdate,ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_fromArray,ct.prototype._setValue_fromArray_setNeedsUpdate,ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var r_=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:$l}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=$l);function id(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new mt,c=0;for(let u=0;u<i.length;++u){let h=i[u],d=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in h.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(h.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in h.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(h.morphAttributes[f])}if(e){let f;if(t)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,u),c+=f}}if(t){let u=0,h=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let g=0;g<f.count;++g)h.push(f.getX(g)+u);u+=i[d].attributes.position.count}l.setIndex(h)}for(let u in r){let h=nd(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in a){let h=a[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<h;++d){let f=[];for(let y=0;y<a[u].length;++y)f.push(a[u][y][d]);let g=nd(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}return l}function nd(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let a=new e(r),o=new St(a,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let d=0,f=u.count;d<f;d++)for(let g=0;g<t;g++){let y=u.getComponent(d,g);o.setComponent(d+h,g,y)}}else a.set(u.array,l);l+=u.count*t}return s!==void 0&&(o.gpuType=s),o}function fc(i,e){if(e===Gh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===ar||e===Na){let t=i.getIndex();if(t===null){let a=[],o=i.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===ar)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var lr=class extends Xn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new xc(t)}),this.register(function(t){return new wc(t)}),this.register(function(t){return new Pc(t)}),this.register(function(t){return new Ic(t)}),this.register(function(t){return new Lc(t)}),this.register(function(t){return new Mc(t)}),this.register(function(t){return new Sc(t)}),this.register(function(t){return new Ac(t)}),this.register(function(t){return new Tc(t)}),this.register(function(t){return new _c(t)}),this.register(function(t){return new Ec(t)}),this.register(function(t){return new bc(t)}),this.register(function(t){return new Cc(t)}),this.register(function(t){return new Rc(t)}),this.register(function(t){return new yc(t)}),this.register(function(t){return new Uc(t)}),this.register(function(t){return new Dc(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=hi.extractUrlBase(e);a=hi.resolveURL(c,this.path)}else a=hi.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new ir(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===ld){try{a[We.KHR_BINARY_GLTF]=new Nc(e)}catch(h){s&&s(h);return}r=JSON.parse(a[We.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Hc(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case We.KHR_MATERIALS_UNLIT:a[h]=new vc;break;case We.KHR_DRACO_MESH_COMPRESSION:a[h]=new kc(r,this.dracoLoader);break;case We.KHR_TEXTURE_TRANSFORM:a[h]=new Oc;break;case We.KHR_MESH_QUANTIZATION:a[h]=new Fc;break;default:d.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function gv(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var We={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},yc=class{constructor(e){this.parser=e,this.name=We.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new Te(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Pt);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ci(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new La(u),c.distance=h;break;case"spot":c=new Ia(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,qn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},vc=class{constructor(){this.name=We.KHR_MATERIALS_UNLIT}getMaterialType(){return Sn}extendParams(e,t,n){let s=[];e.color=new Te(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Pt),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,vt))}return Promise.all(s)}},_c=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},xc=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ge(o,o)}return Promise.all(r)}},wc=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},bc=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},Mc=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Te(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=s.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],Pt)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,vt)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},Sc=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},Ac=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Te().setRGB(o[0],o[1],o[2],Pt),Promise.all(r)}},Tc=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Ec=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new Te().setRGB(o[0],o[1],o[2],Pt),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,vt)),Promise.all(r)}},Rc=class{constructor(e){this.parser=e,this.name=We.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}},Cc=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},Pc=class{constructor(e){this.parser=e,this.name=We.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Ic=class{constructor(e){this.parser=e,this.name=We.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Lc=class{constructor(e){this.parser=e,this.name=We.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Uc=class{constructor(e){this.name=We.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(f),u,h,d,s.mode,s.filter),f})})}else return null}},Dc=class{constructor(e){this.name=We.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==un.TRIANGLES&&c.mode!==un.TRIANGLE_STRIP&&c.mode!==un.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,f=[];for(let g of h){let y=new Pe,p=new P,m=new Ke,x=new P(1,1,1),v=new pa(g.geometry,g.material,d);for(let w=0;w<d;w++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,w),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,w),l.SCALE&&x.fromBufferAttribute(l.SCALE,w),v.setMatrixAt(w,y.compose(p,m,x));for(let w in l)if(w==="_COLOR_0"){let R=l[w];v.instanceColor=new Ei(R.array,R.itemSize,R.normalized)}else w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"&&g.geometry.setAttribute(w,l[w]);ft.prototype.copy.call(v,g),this.parser.assignFinalMaterial(v),f.push(v)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},ld="glTF",or=12,sd={JSON:1313821514,BIN:5130562},Nc=class{constructor(e){this.name=We.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,or),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==ld)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-or,r=new DataView(e,or),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===sd.JSON){let c=new Uint8Array(e,or+a,o);this.content=n.decode(c)}else if(l===sd.BIN){let c=or+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},kc=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=We.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let u in a){let h=zc[u]||u.toLowerCase();o[h]=a[u]}for(let u in e.attributes){let h=zc[u]||u.toLowerCase();if(a[u]!==void 0){let d=n.accessors[e.attributes[u]],f=ys[d.componentType];c[h]=f.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(f){for(let g in f.attributes){let y=f.attributes[g],p=l[g];p!==void 0&&(y.normalized=p)}h(f)},o,c,Pt,d)})})}},Oc=class{constructor(){this.name=We.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Fc=class{constructor(){this.name=We.KHR_MESH_QUANTIZATION}},Ba=class extends li{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=s-t,h=(n-t)/u,d=h*h,f=d*h,g=e*c,y=g-c,p=-2*f+3*d,m=f-d,x=1-p,v=m-d+h;for(let w=0;w!==o;w++){let R=a[y+w+o],T=a[y+w+l]*u,M=a[g+w+o],C=a[g+w]*u;r[w]=x*R+v*T+p*M+m*C}return r}},yv=new Ke,Bc=class extends Ba{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return yv.fromArray(r).normalize().toArray(r),r}},un={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ys={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},rd={9728:Ot,9729:Xt,9984:Ql,9985:Ds,9986:Ji,9987:bn},ad={33071:On,33648:Gs,10497:Bn},pc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},zc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},di={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},vv={CUBICSPLINE:void 0,LINEAR:cs,STEP:ls},mc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function _v(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new vn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:on})),i.DefaultMaterial}function Ii(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function qn(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function xv(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;a.push(d)}if(s){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;o.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],d=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function wv(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function bv(i){let e,t=i.extensions&&i.extensions[We.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+gc(t.attributes):e=i.indices+":"+gc(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+gc(i.targets[n]);return e}function gc(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Gc(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Mv(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}var Sv=new Pe,Hc=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new gv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new Ca(this.options.manager):this.textureLoader=new Ua(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ir(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Ii(r,o,s),qn(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,u]of a.children.entries())r(u,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[We.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(hi.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=pc[s.type],o=ys[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new St(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=pc[s.type],c=ys[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,y,p;if(f&&f!==h){let m=Math.floor(d/f),x="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,v=t.cache.get(x);v||(y=new c(o,m*f,s.count*f/u),v=new qs(y,f/u),t.cache.add(x,v)),p=new Ys(v,l,d%f/u,g)}else o===null?y=new c(s.count*l):y=new c(o,d,s.count*l),p=new St(y,l,g);if(s.sparse!==void 0){let m=pc.SCALAR,x=ys[s.sparse.indices.componentType],v=s.sparse.indices.byteOffset||0,w=s.sparse.values.byteOffset||0,R=new x(a[1],v,s.sparse.count*m),T=new c(a[2],w,s.sparse.count*l);o!==null&&(p=new St(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let M=0,C=R.length;M<C;M++){let U=R[M];if(p.setX(U,T[M*l]),l>=2&&p.setY(U,T[M*l+1]),l>=3&&p.setZ(U,T[M*l+2]),l>=4&&p.setW(U,T[M*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=g}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return u.magFilter=rd[d.magFilter]||Xt,u.minFilter=rd[d.minFilter]||bn,u.wrapS=ad[d.wrapS]||Bn,u.wrapT=ad[d.wrapT]||Bn,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(h){c=!0;let d=new Blob([h],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(h){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(y){let p=new Ct(y);p.needsUpdate=!0,d(p)}),t.load(hi.resolveURL(h,r.path),g,void 0,f)})}).then(function(h){return c===!0&&o.revokeObjectURL(l),qn(h,a),h.userData.mimeType=a.mimeType||Mv(a.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[We.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[We.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[We.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Js,Qt.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Ks,Qt.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return vn}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[We.KHR_MATERIALS_UNLIT]){let h=s[We.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),c.push(h.extendParams(o,r,t))}else{let h=r.pbrMetallicRoughness||{};if(o.color=new Te(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],Pt),o.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",h.baseColorTexture,vt)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=kt);let u=r.alphaMode||mc.OPAQUE;if(u===mc.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===mc.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Sn&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new ge(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==Sn&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Sn){let h=r.emissiveFactor;o.emissive=new Te().setRGB(h[0],h[1],h[2],Pt)}return r.emissiveTexture!==void 0&&a!==Sn&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,vt)),Promise.all(c).then(function(){let h=new a(o);return r.name&&(h.name=r.name),qn(h,r),t.associations.set(h,{materials:e}),r.extensions&&Ii(s,h,r),h})}createUniqueName(e){let t=ct.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[We.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return od(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],u=bv(c),h=s[u];if(h)a.push(h.promise);else{let d;c.extensions&&c.extensions[We.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=od(new mt,c,t),s[u]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let u=a[l].material===void 0?_v(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let f=0,g=u.length;f<g;f++){let y=u[f],p=a[f],m,x=c[f];if(p.mode===un.TRIANGLES||p.mode===un.TRIANGLE_STRIP||p.mode===un.TRIANGLE_FAN||p.mode===void 0)m=r.isSkinnedMesh===!0?new ha(y,x):new Mt(y,x),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),p.mode===un.TRIANGLE_STRIP?m.geometry=fc(m.geometry,Na):p.mode===un.TRIANGLE_FAN&&(m.geometry=fc(m.geometry,ar));else if(p.mode===un.LINES)m=new ya(y,x);else if(p.mode===un.LINE_STRIP)m=new fs(y,x);else if(p.mode===un.LINE_LOOP)m=new va(y,x);else if(p.mode===un.POINTS)m=new _a(y,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&wv(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),qn(m,r),p.extensions&&Ii(s,m,p),t.assignFinalMaterial(m),h.push(m)}for(let f=0,g=h.length;f<g;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&Ii(s,h[0],r),h[0];let d=new zt;r.extensions&&Ii(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=h.length;f<g;f++)d.add(h[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Lt(Pi.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new oi(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),qn(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,u=a.length;c<u;c++){let h=a[c];if(h){o.push(h);let d=new Pe;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new fa(o,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){let f=s.channels[h],g=s.samplers[f.sampler],y=f.target,p=y.node,m=s.parameters!==void 0?s.parameters[g.input]:g.input,x=s.parameters!==void 0?s.parameters[g.output]:g.output;y.node!==void 0&&(a.push(this.getDependency("node",p)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",x)),c.push(g),u.push(y))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],g=h[2],y=h[3],p=h[4],m=[];for(let x=0,v=d.length;x<v;x++){let w=d[x],R=f[x],T=g[x],M=y[x],C=p[x];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let U=n._createAnimationTracks(w,R,T,M,C);if(U)for(let _=0;_<U.length;_++)m.push(U[_])}return new Ra(r,void 0,m)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,u=o.length;c<u;c++)a.push(n.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Sv)});for(let f=0,g=h.length;f<g;f++)u.add(h[f]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(r.isBone===!0?u=new Zs:c.length>1?u=new zt:c.length===1?u=c[0]:u=new ft,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=a),qn(u,r),r.extensions&&Ii(n,u,r),r.matrix!==void 0){let h=new Pe;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);return s.associations.has(u)||s.associations.set(u,{}),s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new zt;n.name&&(r.name=s.createUniqueName(n.name)),qn(r,n),n.extensions&&Ii(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,h=l.length;u<h;u++)r.add(l[u]);let c=u=>{let h=new Map;for(let[d,f]of s.associations)(d instanceof Qt||d instanceof Ct)&&h.set(d,f);return u.traverse(d=>{let f=s.associations.get(d);f!=null&&h.set(d,f)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];di[r.path]===di.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(o);let c;switch(di[r.path]){case di.weights:c=Hn;break;case di.rotation:c=Vn;break;case di.position:case di.scale:c=Wn;break;default:switch(n.itemSize){case 1:c=Hn;break;case 2:case 3:default:c=Wn;break}break}let u=s.interpolation!==void 0?vv[s.interpolation]:cs,h=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){let g=new c(l[d]+"."+di[r.path],t.array,h,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Gc(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Vn?Bc:Ba;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Av(i,e,t){let n=e.attributes,s=new Gt;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new P(l[0],l[1],l[2]),new P(c[0],c[1],c[2])),o.normalized){let u=Gc(ys[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new P,l=new P;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let y=Gc(ys[d.componentType]);l.multiplyScalar(y)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new jt;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function od(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=zc[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return je.workingColorSpace!==Pt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${je.workingColorSpace}" not supported.`),qn(i,e),Av(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?xv(i,e.targets,t):i})}var W=(i,e,t)=>new P(i,e,t),$c=i=>()=>(i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296),cd=Pi.lerp,f_=Pi.clamp;var Re=!0,jc=[{id:"all",name:"All regions",sub:"Browse the complete plant library. Filter by sunlight or select your region.",season:"Seasonal display"},{id:"pnw",name:"Pacific Northwest / Coastal BC",sub:"Cool, maritime summers and mild winters. Choose spring/fall violas or summer annuals after local frost dates.",season:"Cool / maritime"},{id:"prairie",name:"Prairies, Rockies & Northern climates",sub:"Shorter growing season and colder winters. Plant tender annuals after local frost dates; use nursery transplants.",season:"Short warm season"},{id:"greatlakes",name:"Great Lakes, Northeast & Atlantic",sub:"Warm summers and cold winters. Use frost-tender annuals for the summer season; change out spring/fall colour.",season:"Temperate summer"},{id:"southeast",name:"Southeast / Humid heat",sub:"Long warm season with high humidity. Select heat-tolerant annuals and provide airflow; consider afternoon shade.",season:"Hot / humid"},{id:"southwest",name:"Southwest / Hot & dry",sub:"Intense sun and dry heat. Select heat-tolerant plants, monitor moisture and provide afternoon shade during extreme heat.",season:"Hot / dry"}],Ce=["pnw","prairie","greatlakes","southeast","southwest"],Ut=Ce.slice(0,3),za=Ce.slice(2),ud=Ce.slice(3);function ye(i,e,t,n,s,r,a,o,l,c,u,h,d){return{id:i,name:e,short:t,form:n,color:s,light:r,dark:a,radius:o,height:l,exposure:c,regions:u,type:h,notes:d||""}}var En=[ye("petunia","Purple petunia","Petunia","petunia","#9749b5","#c788de","#682575",7.6,12.8,["sun","part"],Ce,"Mounding / trailing","Summer colour"),ye("petuniawhite","White petunia","White pet.","petunia","#f2eee4","#ffffff","#b8b9a2",7.6,12.8,["sun","part"],Ce,"Mounding / trailing","Summer colour"),ye("petuniapink","Pink petunia","Pink pet.","petunia","#dd529a","#f5a8ce","#a72f68",7.6,12.8,["sun","part"],Ce,"Mounding / trailing","Summer colour"),ye("marigold","Golden marigold","Marigold","marigold","#e59518","#ffcb52","#a45c0d",5.4,12.4,["sun"],Ce,"Compact mound","Choose a compact French marigold"),ye("marigoldorange","Orange marigold","Orange mar.","marigold","#ea681c","#ffac37","#a23d09",5.4,12.4,["sun"],Ce,"Compact mound","Choose a compact French marigold"),ye("geranium","Coral geranium","Geranium","geranium","#d85e57","#f59d91","#ac3633",5.8,16.5,["sun","part"],Ce,"Upright clusters","Seasonal Pelargonium"),ye("geraniumred","Red geranium","Red ger.","geranium","#bc293b","#f16b71","#8a1829",5.8,16.5,["sun","part"],Ce,"Upright clusters","Seasonal Pelargonium"),ye("geraniumwhite","White geranium","White ger.","geranium","#f3ede3","#ffffff","#c2bfb3",5.8,16.5,["sun","part"],Ce,"Upright clusters","Seasonal Pelargonium"),ye("pansy","Purple/yellow pansy","Pansy","pansy","#7251ad","#cfb8eb","#f0ca42",4.9,8.7,["sun","part"],Ce,"Low mound","Cool-season spring/fall; hot climates in cool months"),ye("viola","Yellow viola","Viola","pansy","#f1c63b","#ffe775","#4b3871",4.8,7.8,["sun","part"],Ce,"Low mound","Cool-season colour"),ye("snapdragon","Pink snapdragon","Snapdrag.","spike","#df5a92","#f4aec8","#9d376e",4.6,20,["sun","part"],Ce,"Upright spikes","Choose compact cultivar; cooler season"),ye("snapwhite","White snapdragon","White snap.","spike","#f1eee5","#ffffff","#cbc6ae",4.6,20,["sun","part"],Ce,"Upright spikes","Choose compact cultivar; cooler season"),ye("lobelia","Blue lobelia","Lobelia","tiny","#365cce","#8cb1ff","#233a99",7.5,7.6,["part","sun"],Ut,"Trailing / edging","Cool-season or part sun"),ye("bacopa","White bacopa","Bacopa","tiny","#f6f2e9","#ffffff","#d1c78c",7.9,8.1,["part","sun"],Ut,"Trailing / edging","Bright partial shade or moderate sun"),ye("calibrachoa","Pink calibrachoa","Calibrachoa","mini","#c63a8e","#f388be","#9b245f",7,10,["sun"],Ce,"Mounding / trailing","Summer container annual"),ye("calibrayellow","Yellow calibrachoa","Yellow bells","mini","#eebc24","#ffde69","#b88712",7,10,["sun"],Ce,"Mounding / trailing","Summer container annual"),ye("salvia","Blue salvia","Salvia","spike","#6455ba","#a19be6","#403284",5,20.2,["sun"],Ut.concat("southeast"),"Upright spikes","Annual bedding salvia"),ye("zinnia","Magenta zinnia","Zinnia","daisy","#df4289","#f67bb0","#ad205f",5.6,14,["sun"],Ce,"Compact upright","Choose compact container cultivar"),ye("zinniaorange","Orange zinnia","Orange zin.","daisy","#ed7b35","#ffb36a","#bd4b13",5.6,14,["sun"],Ce,"Compact upright","Choose compact container cultivar"),ye("angelonia","Purple angelonia","Angelonia","spike","#8c57bb","#c897df","#60388b",5.3,21.5,["sun"],za,"Upright spikes","Heat-tolerant summer annual"),ye("angeloniawhite","White angelonia","White angel.","spike","#f4f0e8","#ffffff","#c9c4ad",5.3,21.5,["sun"],za,"Upright spikes","Heat-tolerant summer annual"),ye("celosia","Red celosia","Celosia","plume","#cc334b","#f66c74","#8b1d31",5.2,17.4,["sun"],Ce,"Upright plumes","Choose a compact plume cultivar"),ye("celosiayellow","Golden celosia","Gold plume","plume","#e6ac25","#fdd36d","#aa7110",5.2,17.4,["sun"],Ce,"Upright plumes","Choose a compact plume cultivar"),ye("begonia","Pink wax begonia","Begonia","begonia","#e56c92","#f9acb9","#ae3d61",5.7,11.3,["part","shade"],Ce,"Low mound","Shade/part sun cultivar"),ye("begoniawhite","White wax begonia","White beg.","begonia","#f7f2e8","#ffffff","#d7c56b",5.7,11.3,["part","shade"],Ce,"Low mound","Shade/part sun cultivar"),ye("coleus","Ruby coleus","Coleus","foliage","#9f335c","#d66d75","#5c1846",6.5,19,["part","shade"],Ce,"Colourful foliage","Select for the light exposure"),ye("coleuslime","Lime coleus","Lime coleus","foliage","#a9c84e","#d1e58a","#668b27",6.5,19,["part","shade"],Ce,"Colourful foliage","Select for the light exposure"),ye("impatiens","Pink impatiens","Impatiens","begonia","#df5da4","#f8add8","#a42873",6,11.5,["part","shade"],Ce,"Shade mound","Use disease-resistant cultivars where appropriate"),ye("torenia","Purple torenia","Torenia","mini","#5c56b7","#b2a2e9","#3c3184",7,9.5,["part","shade"],za.concat("pnw"),"Trailing / edging","Heat-tolerant shade annual"),ye("scaevola","Blue fan flower","Fan flower","fan","#8591da","#b7bdf2","#4c58ad",7.7,10.2,["sun","part"],za,"Mounding / trailing","Heat-tolerant seasonal colour"),ye("alyssum","White sweet alyssum","Alyssum","tiny","#f2eee3","#ffffff","#d3c997",6.7,6.5,["sun","part"],Ut,"Low edging","Check local suitability; cool season"),ye("forestgrass","Golden forest grass","Forest grass","grass","#a5bc55","#e2d982","#5a7434",6.5,17.3,["part","shade"],Ut,"Arching foliage","Clumping Hakonechloa; choose locally suitable cultivar"),ye("millet","Purple ornamental millet","Millet","millet","#74435c","#a56882","#492b40",6.4,24,["sun"],Ce,"Upright foliage","Compact cultivated ornamental millet; not invasive fountain grass"),ye("grass","Ornamental grass","Grass","grass","#72975c","#a9ba80","#45673c",6.3,23,["sun","part"],Ce,"Height & texture","Illustrative compact clumping grass; confirm species locally")],Tv=[ye("petuniared","Red petunia","Red pet.","petunia","#b91b2f","#ee4e54","#780e1c",7.4,12.6,["sun","part"],Ce,"Mounding flowers","Seasonal bedding petunia"),ye("petuniablue","Blue-violet petunia","Blue pet.","petunia","#5045b5","#9389e4","#332b7d",7.4,12.6,["sun","part"],Ce,"Mounding flowers","Seasonal bedding petunia"),ye("petunialavender","Lavender petunia","Lavender pet.","petunia","#ad84ce","#e0c3f0","#755299",7.4,12.6,["sun","part"],Ce,"Mounding flowers","Seasonal bedding petunia"),ye("petuniayellow","Yellow petunia","Yellow pet.","petunia","#ebd151","#fff4ac","#b3a236",7.4,12.6,["sun","part"],Ce,"Mounding flowers","Seasonal bedding petunia"),ye("petuniasalmon","Salmon petunia","Salmon pet.","petunia","#f08274","#ffc0a7","#c4554c",7.4,12.6,["sun","part"],Ce,"Mounding flowers","Seasonal bedding petunia"),ye("petuniapicotee","Pink & white petunia","Picotee pet.","petunia","#c64482","#fdf3eb","#8b255d",7.4,12.6,["sun","part"],Ce,"Bicolour flowers","Illustrative picotee-type petunia"),ye("trailpetpink","Trailing pink petunia","Trail pink pet.","petunia","#df4d9a","#f69dc9","#a32870",8.2,9.7,["sun","part"],Ce,"Cascading flowers","Spreading or trailing cultivar; best near a rim"),ye("trailpetpurple","Trailing purple petunia","Trail purple","petunia","#8042b7","#c78ae4","#573082",8.2,9.7,["sun","part"],Ce,"Cascading flowers","Spreading or trailing cultivar; best near a rim"),ye("trailpetwhite","Trailing white petunia","Trail white","petunia","#f2efe5","#ffffff","#b3bba0",8.2,9.7,["sun","part"],Ce,"Cascading flowers","Spreading or trailing cultivar; best near a rim"),ye("trailpetred","Trailing red petunia","Trail red","petunia","#bd2138","#ee6670","#7f1427",8.2,9.7,["sun","part"],Ce,"Cascading flowers","Spreading or trailing cultivar; best near a rim"),ye("trailpetmagenta","Trailing magenta petunia","Trail magenta","petunia","#b82d96","#ed79cb","#7e1c65",8.2,9.7,["sun","part"],Ce,"Cascading flowers","Spreading or trailing cultivar; best near a rim"),ye("calibraorange","Orange calibrachoa","Orange bells","mini","#f27625","#ffb764","#9d3a13",7,9,["sun"],Ce,"Cascading flowers","Summer container annual; use well-drained mix"),ye("calibrapurple","Purple calibrachoa","Purple bells","mini","#7849bf","#b192e2","#513183",7,9,["sun"],Ce,"Cascading flowers","Summer container annual; use well-drained mix"),ye("calibrawhite","White calibrachoa","White bells","mini","#f8f4e9","#ffffff","#c1b975",7,9,["sun"],Ce,"Cascading flowers","Summer container annual; use well-drained mix"),ye("verbena","Purple trailing verbena","Verbena","tiny","#8b57be","#bbaaed","#5a368d",7.1,10,["sun"],Ce,"Cascading flowers","Trailing annual cultivar; good drainage"),ye("verbenared","Red trailing verbena","Red verbena","tiny","#d83a4b","#f98a95","#a32539",7.1,10,["sun"],Ce,"Cascading flowers","Trailing annual cultivar; good drainage"),ye("nasturtium","Orange trailing nasturtium","Nasturtium","petunia","#e97a23","#ffbd62","#b14813",8,8.6,["sun","part"],Ut,"Cascading flowers","Trailing cultivar; moderate moisture, cool season in heat"),ye("fuchsia","Pink & purple trailing fuchsia","Fuchsia","fuchsia","#d93e8a","#f39cc9","#6845a4",7.2,13,["part","shade"],Ut.concat("southeast"),"Cascading flowers","Cool, sheltered conditions; avoid excessive heat"),ye("sweetlime","Lime sweet potato vine","Lime vine","vine","#9dc747","#c7e777","#5f892b",7.5,7.5,["sun","part"],Ce,"Cascading foliage","Vigorous; choose compact cultivar and trim"),ye("sweetpurple","Purple sweet potato vine","Purple vine","vine","#62345d","#9a5b8b","#3c233e",7.5,7.5,["sun","part"],Ce,"Cascading foliage","Vigorous; choose compact cultivar and trim"),ye("sweettri","Tricolour sweet potato vine","Tricolour vine","vine","#88b562","#eac5c4","#526f3a",7.1,7.5,["sun","part"],Ce,"Cascading foliage","Green, cream and pink leaves; choose compact cultivar"),ye("dichondra","Silver Falls dichondra","Silver Falls","vine","#aebdb0","#d7e2d5","#788b7d",6.7,6.2,["sun","part"],Ce,"Cascading silver foliage","Use well-drained mix and avoid constantly saturated soil"),ye("variegatedivy","Variegated Swedish ivy","Swedish ivy","vine","#69a35a","#e8e8c6","#3f793f",7.2,9,["part","shade"],Ut,"Cascading foliage","Tender Plectranthus/Coleus cultivar; confirm local suitability"),ye("trailcoleus","Burgundy trailing coleus","Trail coleus","vine","#822d53","#c06b83","#4e2241",7.1,10.5,["part","shade"],Ce,"Cascading foliage","Choose a trailing shade cultivar"),ye("silverleaf","Silverleaf spurflower","Silverleaf","vine","#5b9166","#adbfac","#4a6956",7,8.6,["part","shade"],Ut.concat("southeast"),"Cascading foliage","Tender, sheltered shade specimen; avoid frost"),ye("boxwood","Dwarf boxwood","Boxwood","shrub","#426b38","#769a56","#274c32",11.6,24.5,["sun","part"],Ut.concat("southeast"),"Compact evergreen shrub","Specimen only; confirm mature size, winter protection and pest risks"),ye("holly","Dwarf Japanese holly","Dwarf holly","shrub","#285a3a","#649155","#193d2a",10.7,23,["sun","part"],["pnw","greatlakes"],"Compact evergreen shrub","Stokes-type dwarf; confirm mature root space and winter protection"),ye("potentilla","Dwarf yellow potentilla","Potentilla","shrubflower","#e7c638","#fff086","#9c7b1b",11.2,23,["sun","part"],Ut,"Flowering shrub","Select a dwarf shrubby cultivar; allow specimen space"),ye("hydrangea","Dwarf panicle hydrangea","Hydrangea","shrubpanicle","#ecebd9","#faf9ed","#b5c477",12.5,27.5,["sun","part"],Ut.concat("southeast"),"Flowering shrub","Compact cultivar only; mature spread may exceed this planter, confirm fit and winter care")];for(let i of Tv)En.push(i);var hd={petunia:{length:6.2,leaf:"oval",flowers:!0},petuniawhite:{length:6.2,leaf:"oval",flowers:!0},petuniapink:{length:6.2,leaf:"oval",flowers:!0},trailpetpink:{length:16,leaf:"oval",flowers:!0},trailpetpurple:{length:16,leaf:"oval",flowers:!0},trailpetwhite:{length:16,leaf:"oval",flowers:!0},trailpetred:{length:16,leaf:"oval",flowers:!0},trailpetmagenta:{length:16,leaf:"oval",flowers:!0},calibrachoa:{length:12,leaf:"oval",flowers:!0},calibrayellow:{length:12,leaf:"oval",flowers:!0},calibraorange:{length:13,leaf:"oval",flowers:!0},calibrapurple:{length:13,leaf:"oval",flowers:!0},calibrawhite:{length:13,leaf:"oval",flowers:!0},lobelia:{length:10,leaf:"round",flowers:!0},bacopa:{length:11,leaf:"round",flowers:!0},scaevola:{length:11,leaf:"oval",flowers:!0},torenia:{length:9,leaf:"oval",flowers:!0},verbena:{length:13,leaf:"oval",flowers:!0},verbenared:{length:13,leaf:"oval",flowers:!0},nasturtium:{length:15,leaf:"round",flowers:!0},fuchsia:{length:12,leaf:"oval",flowers:!0},sweetlime:{length:20,leaf:"heart",leaves:1.35},sweetpurple:{length:20,leaf:"heart",leaves:1.35},sweettri:{length:17,leaf:"heart",leaves:1.15,variegated:!0},dichondra:{length:21,leaf:"round",leaves:.7},variegatedivy:{length:17,leaf:"round",leaves:1.05,variegated:!0},trailcoleus:{length:15,leaf:"heart",leaves:1.2},silverleaf:{length:15,leaf:"heart",leaves:.85,variegated:!0}};for(let i of En)hd[i.id]&&(i.spill=hd[i.id]),i.form.startsWith("shrub")&&(i.specimen=!0);var Ev=[{id:"vinca1",name:"Pink annual vinca",short:"Pink annual",form:"petunia",color:"#e75a98",light:"#f5a2c8",dark:"#a23266",radius:5.2,height:11,exposure:["sun"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Compact flowering mound",notes:"Warm-season bedding cultivar; use well-drained mix, avoid cold or saturated soil. Not edible.",colorGroups:["pink"],family:"annual vinca",special:"",largeOnly:!1},{id:"vinca2",name:"Red annual vinca",short:"Red annual",form:"petunia",color:"#c63a46",light:"#f57369",dark:"#7c1928",radius:5.2,height:11,exposure:["sun"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Compact flowering mound",notes:"Warm-season bedding cultivar; use well-drained mix, avoid cold or saturated soil. Not edible.",colorGroups:["red"],family:"annual vinca",special:"",largeOnly:!1},{id:"vinca3",name:"White annual vinca",short:"White annual",form:"petunia",color:"#f5f1e6",light:"#ffffff",dark:"#c3bea2",radius:5.2,height:11,exposure:["sun"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Compact flowering mound",notes:"Warm-season bedding cultivar; use well-drained mix, avoid cold or saturated soil. Not edible.",colorGroups:["white"],family:"annual vinca",special:"",largeOnly:!1},{id:"vinca4",name:"Purple annual vinca",short:"Purple annual",form:"petunia",color:"#8655b4",light:"#c5a6e3",dark:"#553275",radius:5.2,height:11,exposure:["sun"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Compact flowering mound",notes:"Warm-season bedding cultivar; use well-drained mix, avoid cold or saturated soil. Not edible.",colorGroups:["purple"],family:"annual vinca",special:"",largeOnly:!1},{id:"vinca5",name:"Coral annual vinca",short:"Coral annual",form:"petunia",color:"#e97872",light:"#f7a899",dark:"#b84d55",radius:5.2,height:11,exposure:["sun"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Compact flowering mound",notes:"Warm-season bedding cultivar; use well-drained mix, avoid cold or saturated soil. Not edible.",colorGroups:["pink","orange"],family:"annual vinca",special:"",largeOnly:!1},{id:"ageratum1",name:"Blue ageratum",short:"Blue ageratum",form:"tiny",color:"#5877c6",light:"#a3b9ed",dark:"#2f458f",radius:4.9,height:9,exposure:["sun","part"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Low flowering mound",notes:"Compact flossflower; use moist, well-drained mix.",colorGroups:["blue"],family:"ageratum",special:"",largeOnly:!1},{id:"ageratum2",name:"Lavender ageratum",short:"Lavender ageratum",form:"tiny",color:"#aa91d0",light:"#e2cffa",dark:"#7b5eaa",radius:4.9,height:9,exposure:["sun","part"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Low flowering mound",notes:"Compact flossflower; use moist, well-drained mix.",colorGroups:["purple"],family:"ageratum",special:"",largeOnly:!1},{id:"ageratum3",name:"Pink ageratum",short:"Pink ageratum",form:"tiny",color:"#e75a98",light:"#f5a2c8",dark:"#a23266",radius:4.9,height:9,exposure:["sun","part"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Low flowering mound",notes:"Compact flossflower; use moist, well-drained mix.",colorGroups:["pink"],family:"ageratum",special:"",largeOnly:!1},{id:"ageratum4",name:"White ageratum",short:"White ageratum",form:"tiny",color:"#f5f1e6",light:"#ffffff",dark:"#c3bea2",radius:4.9,height:9,exposure:["sun","part"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Low flowering mound",notes:"Compact flossflower; use moist, well-drained mix.",colorGroups:["white"],family:"ageratum",special:"",largeOnly:!1},{id:"osteos1",name:"White African daisy",short:"White African",form:"daisy",color:"#f5f1e6",light:"#ffffff",dark:"#c3bea2",radius:6.3,height:13,exposure:["sun"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Upright flowering mound",notes:"Cool-season flowering; choose suitable cultivar in hot regions.",colorGroups:["white"],family:"African daisy",special:"",largeOnly:!1},{id:"osteos2",name:"Purple African daisy",short:"Purple African",form:"daisy",color:"#8655b4",light:"#c5a6e3",dark:"#553275",radius:6.3,height:13,exposure:["sun"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Upright flowering mound",notes:"Cool-season flowering; choose suitable cultivar in hot regions.",colorGroups:["purple"],family:"African daisy",special:"",largeOnly:!1},{id:"osteos3",name:"Pink African daisy",short:"Pink African",form:"daisy",color:"#e75a98",light:"#f5a2c8",dark:"#a23266",radius:6.3,height:13,exposure:["sun"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Upright flowering mound",notes:"Cool-season flowering; choose suitable cultivar in hot regions.",colorGroups:["pink"],family:"African daisy",special:"",largeOnly:!1},{id:"osteos4",name:"Yellow African daisy",short:"Yellow African",form:"daisy",color:"#ebc32f",light:"#fff190",dark:"#a58015",radius:6.3,height:13,exposure:["sun"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Upright flowering mound",notes:"Cool-season flowering; choose suitable cultivar in hot regions.",colorGroups:["yellow"],family:"African daisy",special:"",largeOnly:!1},{id:"osteos5",name:"Orange African daisy",short:"Orange African",form:"daisy",color:"#e77729",light:"#ffb15f",dark:"#b54510",radius:6.3,height:13,exposure:["sun"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Upright flowering mound",notes:"Cool-season flowering; choose suitable cultivar in hot regions.",colorGroups:["orange"],family:"African daisy",special:"",largeOnly:!1},{id:"dianthus1",name:"Pink dianthus",short:"Pink dianthus",form:"daisy",color:"#e75a98",light:"#f5a2c8",dark:"#a23266",radius:4.6,height:10,exposure:["sun","part"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Low flowering mound",notes:"Cool-season garden pink; good drainage.",colorGroups:["pink"],family:"dianthus",special:"",largeOnly:!1},{id:"dianthus2",name:"Red dianthus",short:"Red dianthus",form:"daisy",color:"#c63a46",light:"#f57369",dark:"#7c1928",radius:4.6,height:10,exposure:["sun","part"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Low flowering mound",notes:"Cool-season garden pink; good drainage.",colorGroups:["red"],family:"dianthus",special:"",largeOnly:!1},{id:"dianthus3",name:"White dianthus",short:"White dianthus",form:"daisy",color:"#f5f1e6",light:"#ffffff",dark:"#c3bea2",radius:4.6,height:10,exposure:["sun","part"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Low flowering mound",notes:"Cool-season garden pink; good drainage.",colorGroups:["white"],family:"dianthus",special:"",largeOnly:!1},{id:"dianthus4",name:"Pink & white dianthus",short:"Pink & white dianthus",form:"daisy",color:"#dc6e95",light:"#fff3eb",dark:"#983254",radius:4.6,height:10,exposure:["sun","part"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Low flowering mound",notes:"Cool-season garden pink; good drainage.",colorGroups:["pink","white","multi"],family:"dianthus",special:"",largeOnly:!1},{id:"nemesia1",name:"Blue nemesia",short:"Blue nemesia",form:"tiny",color:"#5877c6",light:"#a3b9ed",dark:"#2f458f",radius:5.2,height:10,exposure:["sun","part"],regions:["pnw","prairie","greatlakes"],type:"Low flowering mound",notes:"Cool-season colour in mild or short-summer climates.",colorGroups:["blue"],family:"nemesia",special:"",largeOnly:!1},{id:"nemesia2",name:"Lavender nemesia",short:"Lavender nemesia",form:"tiny",color:"#aa91d0",light:"#e2cffa",dark:"#7b5eaa",radius:5.2,height:10,exposure:["sun","part"],regions:["pnw","prairie","greatlakes"],type:"Low flowering mound",notes:"Cool-season colour in mild or short-summer climates.",colorGroups:["purple"],family:"nemesia",special:"",largeOnly:!1},{id:"nemesia3",name:"Pink nemesia",short:"Pink nemesia",form:"tiny",color:"#e75a98",light:"#f5a2c8",dark:"#a23266",radius:5.2,height:10,exposure:["sun","part"],regions:["pnw","prairie","greatlakes"],type:"Low flowering mound",notes:"Cool-season colour in mild or short-summer climates.",colorGroups:["pink"],family:"nemesia",special:"",largeOnly:!1},{id:"nemesia4",name:"White nemesia",short:"White nemesia",form:"tiny",color:"#f5f1e6",light:"#ffffff",dark:"#c3bea2",radius:5.2,height:10,exposure:["sun","part"],regions:["pnw","prairie","greatlakes"],type:"Low flowering mound",notes:"Cool-season colour in mild or short-summer climates.",colorGroups:["white"],family:"nemesia",special:"",largeOnly:!1},{id:"nemesia5",name:"Yellow nemesia",short:"Yellow nemesia",form:"tiny",color:"#ebc32f",light:"#fff190",dark:"#a58015",radius:5.2,height:10,exposure:["sun","part"],regions:["pnw","prairie","greatlakes"],type:"Low flowering mound",notes:"Cool-season colour in mild or short-summer climates.",colorGroups:["yellow"],family:"nemesia",special:"",largeOnly:!1},{id:"nemesia6",name:"Orange nemesia",short:"Orange nemesia",form:"tiny",color:"#e77729",light:"#ffb15f",dark:"#b54510",radius:5.2,height:10,exposure:["sun","part"],regions:["pnw","prairie","greatlakes"],type:"Low flowering mound",notes:"Cool-season colour in mild or short-summer climates.",colorGroups:["orange"],family:"nemesia",special:"",largeOnly:!1},{id:"diascia1",name:"Pink diascia",short:"Pink diascia",form:"tiny",color:"#e75a98",light:"#f5a2c8",dark:"#a23266",radius:5.5,height:10,exposure:["sun","part"],regions:["pnw","prairie","greatlakes"],type:"Cascading flowers",notes:"Cool-season container annual.",colorGroups:["pink"],family:"diascia",special:"",largeOnly:!1,spill:{length:9,leaf:"oval",flowers:!0}},{id:"diascia2",name:"Coral diascia",short:"Coral diascia",form:"tiny",color:"#e97872",light:"#f7a899",dark:"#b84d55",radius:5.5,height:10,exposure:["sun","part"],regions:["pnw","prairie","greatlakes"],type:"Cascading flowers",notes:"Cool-season container annual.",colorGroups:["pink","orange"],family:"diascia",special:"",largeOnly:!1,spill:{length:9,leaf:"oval",flowers:!0}},{id:"diascia3",name:"White diascia",short:"White diascia",form:"tiny",color:"#f5f1e6",light:"#ffffff",dark:"#c3bea2",radius:5.5,height:10,exposure:["sun","part"],regions:["pnw","prairie","greatlakes"],type:"Cascading flowers",notes:"Cool-season container annual.",colorGroups:["white"],family:"diascia",special:"",largeOnly:!1,spill:{length:9,leaf:"oval",flowers:!0}},{id:"pentas1",name:"Pink pentas",short:"Pink pentas",form:"tiny",color:"#e75a98",light:"#f5a2c8",dark:"#a23266",radius:5.8,height:17,exposure:["sun"],regions:["greatlakes","southeast","southwest"],type:"Upright clusters",notes:"Warm climate; select compact cultivar.",colorGroups:["pink"],family:"pentas",special:"",largeOnly:!1},{id:"pentas2",name:"Red pentas",short:"Red pentas",form:"tiny",color:"#c63a46",light:"#f57369",dark:"#7c1928",radius:5.8,height:17,exposure:["sun"],regions:["greatlakes","southeast","southwest"],type:"Upright clusters",notes:"Warm climate; select compact cultivar.",colorGroups:["red"],family:"pentas",special:"",largeOnly:!1},{id:"pentas3",name:"White pentas",short:"White pentas",form:"tiny",color:"#f5f1e6",light:"#ffffff",dark:"#c3bea2",radius:5.8,height:17,exposure:["sun"],regions:["greatlakes","southeast","southwest"],type:"Upright clusters",notes:"Warm climate; select compact cultivar.",colorGroups:["white"],family:"pentas",special:"",largeOnly:!1},{id:"pentas4",name:"Purple pentas",short:"Purple pentas",form:"tiny",color:"#8655b4",light:"#c5a6e3",dark:"#553275",radius:5.8,height:17,exposure:["sun"],regions:["greatlakes","southeast","southwest"],type:"Upright clusters",notes:"Warm climate; select compact cultivar.",colorGroups:["purple"],family:"pentas",special:"",largeOnly:!1},{id:"heliotrope1",name:"Purple heliotrope",short:"Purple heliotrope",form:"tiny",color:"#8655b4",light:"#c5a6e3",dark:"#553275",radius:5.5,height:16,exposure:["sun","part"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Upright clusters",notes:"Seasonal fragrant cultivar. Not edible; check toxicity.",colorGroups:["purple"],family:"heliotrope",special:"",largeOnly:!1},{id:"heliotrope2",name:"Lavender heliotrope",short:"Lavender heliotrope",form:"tiny",color:"#aa91d0",light:"#e2cffa",dark:"#7b5eaa",radius:5.5,height:16,exposure:["sun","part"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Upright clusters",notes:"Seasonal fragrant cultivar. Not edible; check toxicity.",colorGroups:["purple"],family:"heliotrope",special:"",largeOnly:!1},{id:"heliotrope3",name:"White heliotrope",short:"White heliotrope",form:"tiny",color:"#f5f1e6",light:"#ffffff",dark:"#c3bea2",radius:5.5,height:16,exposure:["sun","part"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Upright clusters",notes:"Seasonal fragrant cultivar. Not edible; check toxicity.",colorGroups:["white"],family:"heliotrope",special:"",largeOnly:!1},{id:"lavender1",name:"Purple lavender",short:"Purple lavender",form:"spike",color:"#8655b4",light:"#c5a6e3",dark:"#553275",radius:5,height:18,exposure:["sun"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Upright flower spikes",notes:"Compact cultivar; prefer dry, well-drained soil, not persistently wet reservoirs.",colorGroups:["purple"],family:"lavender",special:"",largeOnly:!1},{id:"lavender2",name:"Lavender lavender",short:"Lavender lavender",form:"spike",color:"#aa91d0",light:"#e2cffa",dark:"#7b5eaa",radius:5,height:18,exposure:["sun"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Upright flower spikes",notes:"Compact cultivar; prefer dry, well-drained soil, not persistently wet reservoirs.",colorGroups:["purple"],family:"lavender",special:"",largeOnly:!1},{id:"lavender3",name:"White lavender",short:"White lavender",form:"spike",color:"#f5f1e6",light:"#ffffff",dark:"#c3bea2",radius:5,height:18,exposure:["sun"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Upright flower spikes",notes:"Compact cultivar; prefer dry, well-drained soil, not persistently wet reservoirs.",colorGroups:["white"],family:"lavender",special:"",largeOnly:!1},{id:"stock1",name:"Pink stock",short:"Pink stock",form:"spike",color:"#e75a98",light:"#f5a2c8",dark:"#a23266",radius:4.7,height:18,exposure:["sun","part"],regions:["pnw","prairie","greatlakes"],type:"Upright flower spikes",notes:"Cool-season compact cultivar.",colorGroups:["pink"],family:"stock",special:"",largeOnly:!1},{id:"stock2",name:"White stock",short:"White stock",form:"spike",color:"#f5f1e6",light:"#ffffff",dark:"#c3bea2",radius:4.7,height:18,exposure:["sun","part"],regions:["pnw","prairie","greatlakes"],type:"Upright flower spikes",notes:"Cool-season compact cultivar.",colorGroups:["white"],family:"stock",special:"",largeOnly:!1},{id:"stock3",name:"Purple stock",short:"Purple stock",form:"spike",color:"#8655b4",light:"#c5a6e3",dark:"#553275",radius:4.7,height:18,exposure:["sun","part"],regions:["pnw","prairie","greatlakes"],type:"Upright flower spikes",notes:"Cool-season compact cultivar.",colorGroups:["purple"],family:"stock",special:"",largeOnly:!1},{id:"stock4",name:"Cream stock",short:"Cream stock",form:"spike",color:"#efe1ae",light:"#fff3d9",dark:"#bba369",radius:4.7,height:18,exposure:["sun","part"],regions:["pnw","prairie","greatlakes"],type:"Upright flower spikes",notes:"Cool-season compact cultivar.",colorGroups:["white","yellow"],family:"stock",special:"",largeOnly:!1},{id:"snap1",name:"Red snapdragon",short:"Red snapdragon",form:"spike",color:"#c63a46",light:"#f57369",dark:"#7c1928",radius:4.5,height:20,exposure:["sun","part"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Upright flower spikes",notes:"Cool-season, compact bedding type.",colorGroups:["red"],family:"snapdragon",special:"",largeOnly:!1},{id:"snap2",name:"Yellow snapdragon",short:"Yellow snapdragon",form:"spike",color:"#ebc32f",light:"#fff190",dark:"#a58015",radius:4.5,height:20,exposure:["sun","part"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Upright flower spikes",notes:"Cool-season, compact bedding type.",colorGroups:["yellow"],family:"snapdragon",special:"",largeOnly:!1},{id:"snap3",name:"Orange snapdragon",short:"Orange snapdragon",form:"spike",color:"#e77729",light:"#ffb15f",dark:"#b54510",radius:4.5,height:20,exposure:["sun","part"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Upright flower spikes",notes:"Cool-season, compact bedding type.",colorGroups:["orange"],family:"snapdragon",special:"",largeOnly:!1},{id:"snap4",name:"Cream snapdragon",short:"Cream snapdragon",form:"spike",color:"#efe1ae",light:"#fff3d9",dark:"#bba369",radius:4.5,height:20,exposure:["sun","part"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Upright flower spikes",notes:"Cool-season, compact bedding type.",colorGroups:["white","yellow"],family:"snapdragon",special:"",largeOnly:!1},{id:"snap5",name:"Lavender snapdragon",short:"Lavender snapdragon",form:"spike",color:"#aa91d0",light:"#e2cffa",dark:"#7b5eaa",radius:4.5,height:20,exposure:["sun","part"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Upright flower spikes",notes:"Cool-season, compact bedding type.",colorGroups:["purple"],family:"snapdragon",special:"",largeOnly:!1},{id:"salvianew1",name:"Red salvia",short:"Red salvia",form:"spike",color:"#c63a46",light:"#f57369",dark:"#7c1928",radius:5.1,height:21,exposure:["sun"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Upright flower spikes",notes:"Compact bedding salvia; choose cultivar locally.",colorGroups:["red"],family:"salvia",special:"",largeOnly:!1},{id:"salvianew2",name:"White salvia",short:"White salvia",form:"spike",color:"#f5f1e6",light:"#ffffff",dark:"#c3bea2",radius:5.1,height:21,exposure:["sun"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Upright flower spikes",notes:"Compact bedding salvia; choose cultivar locally.",colorGroups:["white"],family:"salvia",special:"",largeOnly:!1},{id:"salvianew3",name:"Purple salvia",short:"Purple salvia",form:"spike",color:"#8655b4",light:"#c5a6e3",dark:"#553275",radius:5.1,height:21,exposure:["sun"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Upright flower spikes",notes:"Compact bedding salvia; choose cultivar locally.",colorGroups:["purple"],family:"salvia",special:"",largeOnly:!1},{id:"salvianew4",name:"Pink salvia",short:"Pink salvia",form:"spike",color:"#e75a98",light:"#f5a2c8",dark:"#a23266",radius:5.1,height:21,exposure:["sun"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Upright flower spikes",notes:"Compact bedding salvia; choose cultivar locally.",colorGroups:["pink"],family:"salvia",special:"",largeOnly:!1},{id:"dahlia1",name:"Pink dwarf dahlia",short:"Pink dwarf",form:"marigold",color:"#e75a98",light:"#f5a2c8",dark:"#a23266",radius:6.5,height:17,exposure:["sun"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Upright flowers",notes:"Choose dwarf container cultivar; tender after frost.",colorGroups:["pink"],family:"dwarf dahlia",special:"",largeOnly:!1},{id:"dahlia2",name:"Red dwarf dahlia",short:"Red dwarf",form:"marigold",color:"#c63a46",light:"#f57369",dark:"#7c1928",radius:6.5,height:17,exposure:["sun"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Upright flowers",notes:"Choose dwarf container cultivar; tender after frost.",colorGroups:["red"],family:"dwarf dahlia",special:"",largeOnly:!1},{id:"dahlia3",name:"White dwarf dahlia",short:"White dwarf",form:"marigold",color:"#f5f1e6",light:"#ffffff",dark:"#c3bea2",radius:6.5,height:17,exposure:["sun"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Upright flowers",notes:"Choose dwarf container cultivar; tender after frost.",colorGroups:["white"],family:"dwarf dahlia",special:"",largeOnly:!1},{id:"dahlia4",name:"Orange dwarf dahlia",short:"Orange dwarf",form:"marigold",color:"#e77729",light:"#ffb15f",dark:"#b54510",radius:6.5,height:17,exposure:["sun"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Upright flowers",notes:"Choose dwarf container cultivar; tender after frost.",colorGroups:["orange"],family:"dwarf dahlia",special:"",largeOnly:!1},{id:"dahlia5",name:"Yellow dwarf dahlia",short:"Yellow dwarf",form:"marigold",color:"#ebc32f",light:"#fff190",dark:"#a58015",radius:6.5,height:17,exposure:["sun"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Upright flowers",notes:"Choose dwarf container cultivar; tender after frost.",colorGroups:["yellow"],family:"dwarf dahlia",special:"",largeOnly:!1},{id:"dahlia6",name:"Purple dwarf dahlia",short:"Purple dwarf",form:"marigold",color:"#8655b4",light:"#c5a6e3",dark:"#553275",radius:6.5,height:17,exposure:["sun"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Upright flowers",notes:"Choose dwarf container cultivar; tender after frost.",colorGroups:["purple"],family:"dwarf dahlia",special:"",largeOnly:!1},{id:"cosmos1",name:"Pink dwarf cosmos",short:"Pink dwarf",form:"daisy",color:"#e75a98",light:"#f5a2c8",dark:"#a23266",radius:5.8,height:21,exposure:["sun"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Airy upright flowers",notes:"Compact cultivar, not tall garden cosmos.",colorGroups:["pink"],family:"dwarf cosmos",special:"",largeOnly:!1},{id:"cosmos2",name:"White dwarf cosmos",short:"White dwarf",form:"daisy",color:"#f5f1e6",light:"#ffffff",dark:"#c3bea2",radius:5.8,height:21,exposure:["sun"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Airy upright flowers",notes:"Compact cultivar, not tall garden cosmos.",colorGroups:["white"],family:"dwarf cosmos",special:"",largeOnly:!1},{id:"cosmos3",name:"Red dwarf cosmos",short:"Red dwarf",form:"daisy",color:"#c63a46",light:"#f57369",dark:"#7c1928",radius:5.8,height:21,exposure:["sun"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Airy upright flowers",notes:"Compact cultivar, not tall garden cosmos.",colorGroups:["red"],family:"dwarf cosmos",special:"",largeOnly:!1},{id:"cosmos4",name:"Yellow dwarf cosmos",short:"Yellow dwarf",form:"daisy",color:"#ebc32f",light:"#fff190",dark:"#a58015",radius:5.8,height:21,exposure:["sun"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Airy upright flowers",notes:"Compact cultivar, not tall garden cosmos.",colorGroups:["yellow"],family:"dwarf cosmos",special:"",largeOnly:!1},{id:"zinnianew1",name:"Yellow zinnia",short:"Yellow zinnia",form:"daisy",color:"#ebc32f",light:"#fff190",dark:"#a58015",radius:5.7,height:14,exposure:["sun"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Upright flowers",notes:"Compact bedding zinnia.",colorGroups:["yellow"],family:"zinnia",special:"",largeOnly:!1},{id:"zinnianew2",name:"White zinnia",short:"White zinnia",form:"daisy",color:"#f5f1e6",light:"#ffffff",dark:"#c3bea2",radius:5.7,height:14,exposure:["sun"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Upright flowers",notes:"Compact bedding zinnia.",colorGroups:["white"],family:"zinnia",special:"",largeOnly:!1},{id:"zinnianew3",name:"Scarlet zinnia",short:"Scarlet zinnia",form:"daisy",color:"#ce3434",light:"#f37a69",dark:"#90212b",radius:5.7,height:14,exposure:["sun"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Upright flowers",notes:"Compact bedding zinnia.",colorGroups:["red"],family:"zinnia",special:"",largeOnly:!1},{id:"zinnianew4",name:"Pink zinnia",short:"Pink zinnia",form:"daisy",color:"#e75a98",light:"#f5a2c8",dark:"#a23266",radius:5.7,height:14,exposure:["sun"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Upright flowers",notes:"Compact bedding zinnia.",colorGroups:["pink"],family:"zinnia",special:"",largeOnly:!1},{id:"gaillardia1",name:"Red & gold blanket flower",short:"Red & gold blanket",form:"daisy",color:"#c64936",light:"#f7ca50",dark:"#762b21",radius:6.1,height:16,exposure:["sun"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Upright flowers",notes:"Compact cultivar; avoid wet soil.",colorGroups:["red","yellow","multi"],family:"blanket flower",special:"",largeOnly:!1},{id:"gaillardia2",name:"Yellow blanket flower",short:"Yellow blanket",form:"daisy",color:"#ebc32f",light:"#fff190",dark:"#a58015",radius:6.1,height:16,exposure:["sun"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Upright flowers",notes:"Compact cultivar; avoid wet soil.",colorGroups:["yellow"],family:"blanket flower",special:"",largeOnly:!1},{id:"gaillardia3",name:"Orange blanket flower",short:"Orange blanket",form:"daisy",color:"#e77729",light:"#ffb15f",dark:"#b54510",radius:6.1,height:16,exposure:["sun"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Upright flowers",notes:"Compact cultivar; avoid wet soil.",colorGroups:["orange"],family:"blanket flower",special:"",largeOnly:!1},{id:"coreopsis1",name:"Yellow tickseed",short:"Yellow tickseed",form:"daisy",color:"#ebc32f",light:"#fff190",dark:"#a58015",radius:5.4,height:14,exposure:["sun"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Upright flowers",notes:"Compact cultivar; good drainage.",colorGroups:["yellow"],family:"tickseed",special:"",largeOnly:!1},{id:"coreopsis2",name:"Burgundy & gold tickseed",short:"Burgundy & gold tickse",form:"daisy",color:"#b88d2c",light:"#edce64",dark:"#8a3440",radius:5.4,height:14,exposure:["sun"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Upright flowers",notes:"Compact cultivar; good drainage.",colorGroups:["yellow","red","multi"],family:"tickseed",special:"",largeOnly:!1},{id:"rudbeckia1",name:"Yellow dwarf black-eyed Susan",short:"Yellow dwarf",form:"daisy",color:"#ebc32f",light:"#fff190",dark:"#a58015",radius:6.6,height:21,exposure:["sun"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Tall flowering accent",notes:"Compact cultivar; allow adequate root space.",colorGroups:["yellow"],family:"dwarf black-eyed Susan",special:"",largeOnly:!1},{id:"rudbeckia2",name:"Mahogany dwarf black-eyed Susan",short:"Mahogany dwarf",form:"daisy",color:"#b26337",light:"#edc85e",dark:"#70352a",radius:6.6,height:21,exposure:["sun"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Tall flowering accent",notes:"Compact cultivar; allow adequate root space.",colorGroups:["orange","yellow","multi"],family:"dwarf black-eyed Susan",special:"",largeOnly:!1},{id:"gerbera1",name:"Pink gerbera daisy",short:"Pink gerbera",form:"daisy",color:"#e75a98",light:"#f5a2c8",dark:"#a23266",radius:5.9,height:15,exposure:["sun","part"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Upright flowers",notes:"Container gerbera; avoid wet crown.",colorGroups:["pink"],family:"gerbera daisy",special:"",largeOnly:!1},{id:"gerbera2",name:"Orange gerbera daisy",short:"Orange gerbera",form:"daisy",color:"#e77729",light:"#ffb15f",dark:"#b54510",radius:5.9,height:15,exposure:["sun","part"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Upright flowers",notes:"Container gerbera; avoid wet crown.",colorGroups:["orange"],family:"gerbera daisy",special:"",largeOnly:!1},{id:"gerbera3",name:"Yellow gerbera daisy",short:"Yellow gerbera",form:"daisy",color:"#ebc32f",light:"#fff190",dark:"#a58015",radius:5.9,height:15,exposure:["sun","part"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Upright flowers",notes:"Container gerbera; avoid wet crown.",colorGroups:["yellow"],family:"gerbera daisy",special:"",largeOnly:!1},{id:"gerbera4",name:"Red gerbera daisy",short:"Red gerbera",form:"daisy",color:"#c63a46",light:"#f57369",dark:"#7c1928",radius:5.9,height:15,exposure:["sun","part"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Upright flowers",notes:"Container gerbera; avoid wet crown.",colorGroups:["red"],family:"gerbera daisy",special:"",largeOnly:!1},{id:"gerbera5",name:"White gerbera daisy",short:"White gerbera",form:"daisy",color:"#f5f1e6",light:"#ffffff",dark:"#c3bea2",radius:5.9,height:15,exposure:["sun","part"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Upright flowers",notes:"Container gerbera; avoid wet crown.",colorGroups:["white"],family:"gerbera daisy",special:"",largeOnly:!1},{id:"frenchmar1",name:"Lemon French marigold",short:"Lemon French",form:"marigold",color:"#e2d83f",light:"#fff086",dark:"#a1941e",radius:4.6,height:10,exposure:["sun"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Low flowering mound",notes:"Choose dwarf French marigold.",colorGroups:["yellow"],family:"French marigold",special:"",largeOnly:!1},{id:"frenchmar2",name:"Bronze & gold French marigold",short:"Bronze & gold French",form:"marigold",color:"#b45325",light:"#ffbd39",dark:"#7a3219",radius:4.6,height:10,exposure:["sun"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Low flowering mound",notes:"Choose dwarf French marigold.",colorGroups:["orange","yellow","multi"],family:"French marigold",special:"",largeOnly:!1},{id:"frenchmar3",name:"Cream French marigold",short:"Cream French",form:"marigold",color:"#efe1ae",light:"#fff3d9",dark:"#bba369",radius:4.6,height:10,exposure:["sun"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Low flowering mound",notes:"Choose dwarf French marigold.",colorGroups:["white","yellow"],family:"French marigold",special:"",largeOnly:!1},{id:"begonianew1",name:"Red wax begonia",short:"Red wax",form:"begonia",color:"#c63a46",light:"#f57369",dark:"#7c1928",radius:5.2,height:11,exposure:["part","shade"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Low flowering mound",notes:"Confirm cultivar sun tolerance; tender.",colorGroups:["red"],family:"wax begonia",special:"",largeOnly:!1},{id:"begonianew2",name:"Coral wax begonia",short:"Coral wax",form:"begonia",color:"#e97872",light:"#f7a899",dark:"#b84d55",radius:5.2,height:11,exposure:["part","shade"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Low flowering mound",notes:"Confirm cultivar sun tolerance; tender.",colorGroups:["pink","orange"],family:"wax begonia",special:"",largeOnly:!1},{id:"begonianew3",name:"Rose wax begonia",short:"Rose wax",form:"begonia",color:"#ef5284",light:"#f8a4bf",dark:"#a82c54",radius:5.2,height:11,exposure:["part","shade"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Low flowering mound",notes:"Confirm cultivar sun tolerance; tender.",colorGroups:["pink"],family:"wax begonia",special:"",largeOnly:!1},{id:"tuberbeg1",name:"Yellow tuberous begonia",short:"Yellow tuberous",form:"marigold",color:"#ebc32f",light:"#fff190",dark:"#a58015",radius:6.1,height:13,exposure:["part","shade"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Flowering mound",notes:"Shade / part sun; protect from frost, avoid saturated mix.",colorGroups:["yellow"],family:"tuberous begonia",special:"",largeOnly:!1},{id:"tuberbeg2",name:"Orange tuberous begonia",short:"Orange tuberous",form:"marigold",color:"#e77729",light:"#ffb15f",dark:"#b54510",radius:6.1,height:13,exposure:["part","shade"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Flowering mound",notes:"Shade / part sun; protect from frost, avoid saturated mix.",colorGroups:["orange"],family:"tuberous begonia",special:"",largeOnly:!1},{id:"tuberbeg3",name:"Red tuberous begonia",short:"Red tuberous",form:"marigold",color:"#c63a46",light:"#f57369",dark:"#7c1928",radius:6.1,height:13,exposure:["part","shade"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Flowering mound",notes:"Shade / part sun; protect from frost, avoid saturated mix.",colorGroups:["red"],family:"tuberous begonia",special:"",largeOnly:!1},{id:"tuberbeg4",name:"White tuberous begonia",short:"White tuberous",form:"marigold",color:"#f5f1e6",light:"#ffffff",dark:"#c3bea2",radius:6.1,height:13,exposure:["part","shade"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Flowering mound",notes:"Shade / part sun; protect from frost, avoid saturated mix.",colorGroups:["white"],family:"tuberous begonia",special:"",largeOnly:!1},{id:"tuberbeg5",name:"Pink tuberous begonia",short:"Pink tuberous",form:"marigold",color:"#e75a98",light:"#f5a2c8",dark:"#a23266",radius:6.1,height:13,exposure:["part","shade"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Flowering mound",notes:"Shade / part sun; protect from frost, avoid saturated mix.",colorGroups:["pink"],family:"tuberous begonia",special:"",largeOnly:!1},{id:"impnew1",name:"White impatiens",short:"White impatiens",form:"begonia",color:"#f5f1e6",light:"#ffffff",dark:"#c3bea2",radius:5.4,height:11,exposure:["part","shade"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Low flowering mound",notes:"Choose locally suitable disease-resistant cultivars.",colorGroups:["white"],family:"impatiens",special:"",largeOnly:!1},{id:"impnew2",name:"Red impatiens",short:"Red impatiens",form:"begonia",color:"#c63a46",light:"#f57369",dark:"#7c1928",radius:5.4,height:11,exposure:["part","shade"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Low flowering mound",notes:"Choose locally suitable disease-resistant cultivars.",colorGroups:["red"],family:"impatiens",special:"",largeOnly:!1},{id:"impnew3",name:"Coral impatiens",short:"Coral impatiens",form:"begonia",color:"#e97872",light:"#f7a899",dark:"#b84d55",radius:5.4,height:11,exposure:["part","shade"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Low flowering mound",notes:"Choose locally suitable disease-resistant cultivars.",colorGroups:["pink","orange"],family:"impatiens",special:"",largeOnly:!1},{id:"impnew4",name:"Purple impatiens",short:"Purple impatiens",form:"begonia",color:"#8655b4",light:"#c5a6e3",dark:"#553275",radius:5.4,height:11,exposure:["part","shade"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Low flowering mound",notes:"Choose locally suitable disease-resistant cultivars.",colorGroups:["purple"],family:"impatiens",special:"",largeOnly:!1},{id:"newguinea1",name:"Pink New Guinea impatiens",short:"Pink New",form:"begonia",color:"#e75a98",light:"#f5a2c8",dark:"#a23266",radius:6.4,height:15,exposure:["part"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Flowering mound",notes:"Choose cultivar for exposure; protect from frost.",colorGroups:["pink"],family:"New Guinea impatiens",special:"",largeOnly:!1},{id:"newguinea2",name:"Red New Guinea impatiens",short:"Red New",form:"begonia",color:"#c63a46",light:"#f57369",dark:"#7c1928",radius:6.4,height:15,exposure:["part"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Flowering mound",notes:"Choose cultivar for exposure; protect from frost.",colorGroups:["red"],family:"New Guinea impatiens",special:"",largeOnly:!1},{id:"newguinea3",name:"White New Guinea impatiens",short:"White New",form:"begonia",color:"#f5f1e6",light:"#ffffff",dark:"#c3bea2",radius:6.4,height:15,exposure:["part"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Flowering mound",notes:"Choose cultivar for exposure; protect from frost.",colorGroups:["white"],family:"New Guinea impatiens",special:"",largeOnly:!1},{id:"newguinea4",name:"Orange New Guinea impatiens",short:"Orange New",form:"begonia",color:"#e77729",light:"#ffb15f",dark:"#b54510",radius:6.4,height:15,exposure:["part"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Flowering mound",notes:"Choose cultivar for exposure; protect from frost.",colorGroups:["orange"],family:"New Guinea impatiens",special:"",largeOnly:!1},{id:"newguinea5",name:"Purple New Guinea impatiens",short:"Purple New",form:"begonia",color:"#8655b4",light:"#c5a6e3",dark:"#553275",radius:6.4,height:15,exposure:["part"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Flowering mound",notes:"Choose cultivar for exposure; protect from frost.",colorGroups:["purple"],family:"New Guinea impatiens",special:"",largeOnly:!1},{id:"pansynew1",name:"White pansy",short:"White pansy",form:"pansy",color:"#f5f1e6",light:"#ffffff",dark:"#c3bea2",radius:4.4,height:8,exposure:["sun","part"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Low flowering mound",notes:"Cool-season, even in hot climates.",colorGroups:["white"],family:"pansy",special:"",largeOnly:!1},{id:"pansynew2",name:"Orange pansy",short:"Orange pansy",form:"pansy",color:"#e77729",light:"#ffb15f",dark:"#b54510",radius:4.4,height:8,exposure:["sun","part"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Low flowering mound",notes:"Cool-season, even in hot climates.",colorGroups:["orange"],family:"pansy",special:"",largeOnly:!1},{id:"pansynew3",name:"Blue pansy",short:"Blue pansy",form:"pansy",color:"#5877c6",light:"#a3b9ed",dark:"#2f458f",radius:4.4,height:8,exposure:["sun","part"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Low flowering mound",notes:"Cool-season, even in hot climates.",colorGroups:["blue"],family:"pansy",special:"",largeOnly:!1},{id:"pansynew4",name:"Yellow & purple pansy",short:"Yellow & purple pansy",form:"pansy",color:"#eac73b",light:"#f6e5a2",dark:"#8053ac",radius:4.4,height:8,exposure:["sun","part"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Low flowering mound",notes:"Cool-season, even in hot climates.",colorGroups:["yellow","purple","multi"],family:"pansy",special:"",largeOnly:!1},{id:"lobelianew1",name:"White lobelia",short:"White lobelia",form:"tiny",color:"#f5f1e6",light:"#ffffff",dark:"#c3bea2",radius:6.4,height:7,exposure:["sun","part"],regions:["pnw","prairie","greatlakes"],type:"Cascading flowers",notes:"Cool-season trailer.",colorGroups:["white"],family:"lobelia",special:"",largeOnly:!1,spill:{length:11,leaf:"round",flowers:!0}},{id:"lobelianew2",name:"Lavender lobelia",short:"Lavender lobelia",form:"tiny",color:"#aa91d0",light:"#e2cffa",dark:"#7b5eaa",radius:6.4,height:7,exposure:["sun","part"],regions:["pnw","prairie","greatlakes"],type:"Cascading flowers",notes:"Cool-season trailer.",colorGroups:["purple"],family:"lobelia",special:"",largeOnly:!1,spill:{length:11,leaf:"round",flowers:!0}},{id:"lobelianew3",name:"Pink lobelia",short:"Pink lobelia",form:"tiny",color:"#e75a98",light:"#f5a2c8",dark:"#a23266",radius:6.4,height:7,exposure:["sun","part"],regions:["pnw","prairie","greatlakes"],type:"Cascading flowers",notes:"Cool-season trailer.",colorGroups:["pink"],family:"lobelia",special:"",largeOnly:!1,spill:{length:11,leaf:"round",flowers:!0}},{id:"verbnew1",name:"White trailing verbena",short:"White trailing",form:"tiny",color:"#f5f1e6",light:"#ffffff",dark:"#c3bea2",radius:6.7,height:9,exposure:["sun"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Cascading flowers",notes:"Choose compact trailing cultivar.",colorGroups:["white"],family:"trailing verbena",special:"",largeOnly:!1,spill:{length:14,leaf:"oval",flowers:!0}},{id:"verbnew2",name:"Pink trailing verbena",short:"Pink trailing",form:"tiny",color:"#e75a98",light:"#f5a2c8",dark:"#a23266",radius:6.7,height:9,exposure:["sun"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Cascading flowers",notes:"Choose compact trailing cultivar.",colorGroups:["pink"],family:"trailing verbena",special:"",largeOnly:!1,spill:{length:14,leaf:"oval",flowers:!0}},{id:"verbnew3",name:"Lavender trailing verbena",short:"Lavender trailing",form:"tiny",color:"#aa91d0",light:"#e2cffa",dark:"#7b5eaa",radius:6.7,height:9,exposure:["sun"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Cascading flowers",notes:"Choose compact trailing cultivar.",colorGroups:["purple"],family:"trailing verbena",special:"",largeOnly:!1,spill:{length:14,leaf:"oval",flowers:!0}},{id:"bacopanew1",name:"Pink bacopa",short:"Pink bacopa",form:"tiny",color:"#e75a98",light:"#f5a2c8",dark:"#a23266",radius:6.8,height:8,exposure:["sun","part"],regions:["pnw","prairie","greatlakes"],type:"Cascading flowers",notes:"Choose cultivar and verify local heat tolerance.",colorGroups:["pink"],family:"bacopa",special:"",largeOnly:!1,spill:{length:13,leaf:"round",flowers:!0}},{id:"bacopanew2",name:"Lavender bacopa",short:"Lavender bacopa",form:"tiny",color:"#aa91d0",light:"#e2cffa",dark:"#7b5eaa",radius:6.8,height:8,exposure:["sun","part"],regions:["pnw","prairie","greatlakes"],type:"Cascading flowers",notes:"Choose cultivar and verify local heat tolerance.",colorGroups:["purple"],family:"bacopa",special:"",largeOnly:!1,spill:{length:13,leaf:"round",flowers:!0}},{id:"bacopanew3",name:"Blue bacopa",short:"Blue bacopa",form:"tiny",color:"#5877c6",light:"#a3b9ed",dark:"#2f458f",radius:6.8,height:8,exposure:["sun","part"],regions:["pnw","prairie","greatlakes"],type:"Cascading flowers",notes:"Choose cultivar and verify local heat tolerance.",colorGroups:["blue"],family:"bacopa",special:"",largeOnly:!1,spill:{length:13,leaf:"round",flowers:!0}},{id:"scaevolanew1",name:"White fan flower",short:"White fan",form:"fan",color:"#f5f1e6",light:"#ffffff",dark:"#c3bea2",radius:6.5,height:10,exposure:["sun","part"],regions:["greatlakes","southeast","southwest"],type:"Cascading flowers",notes:"Warm-season fan flower.",colorGroups:["white"],family:"fan flower",special:"",largeOnly:!1,spill:{length:13,leaf:"oval",flowers:!0}},{id:"scaevolanew2",name:"Pink fan flower",short:"Pink fan",form:"fan",color:"#e75a98",light:"#f5a2c8",dark:"#a23266",radius:6.5,height:10,exposure:["sun","part"],regions:["greatlakes","southeast","southwest"],type:"Cascading flowers",notes:"Warm-season fan flower.",colorGroups:["pink"],family:"fan flower",special:"",largeOnly:!1,spill:{length:13,leaf:"oval",flowers:!0}},{id:"scaevolanew3",name:"Purple fan flower",short:"Purple fan",form:"fan",color:"#8655b4",light:"#c5a6e3",dark:"#553275",radius:6.5,height:10,exposure:["sun","part"],regions:["greatlakes","southeast","southwest"],type:"Cascading flowers",notes:"Warm-season fan flower.",colorGroups:["purple"],family:"fan flower",special:"",largeOnly:!1,spill:{length:13,leaf:"oval",flowers:!0}},{id:"torenianew1",name:"Pink wishbone flower",short:"Pink wishbone",form:"mini",color:"#e75a98",light:"#f5a2c8",dark:"#a23266",radius:6.1,height:9,exposure:["part","shade"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Cascading flowers",notes:"Tender shade annual.",colorGroups:["pink"],family:"wishbone flower",special:"",largeOnly:!1,spill:{length:10,leaf:"oval",flowers:!0}},{id:"torenianew2",name:"White wishbone flower",short:"White wishbone",form:"mini",color:"#f5f1e6",light:"#ffffff",dark:"#c3bea2",radius:6.1,height:9,exposure:["part","shade"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Cascading flowers",notes:"Tender shade annual.",colorGroups:["white"],family:"wishbone flower",special:"",largeOnly:!1,spill:{length:10,leaf:"oval",flowers:!0}},{id:"torenianew3",name:"Blue wishbone flower",short:"Blue wishbone",form:"mini",color:"#5877c6",light:"#a3b9ed",dark:"#2f458f",radius:6.1,height:9,exposure:["part","shade"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Cascading flowers",notes:"Tender shade annual.",colorGroups:["blue"],family:"wishbone flower",special:"",largeOnly:!1,spill:{length:10,leaf:"oval",flowers:!0}},{id:"torenianew4",name:"Yellow wishbone flower",short:"Yellow wishbone",form:"mini",color:"#ebc32f",light:"#fff190",dark:"#a58015",radius:6.1,height:9,exposure:["part","shade"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Cascading flowers",notes:"Tender shade annual.",colorGroups:["yellow"],family:"wishbone flower",special:"",largeOnly:!1,spill:{length:10,leaf:"oval",flowers:!0}},{id:"nastnew1",name:"Red trailing nasturtium",short:"Red trailing",form:"petunia",color:"#c63a46",light:"#f57369",dark:"#7c1928",radius:7,height:9,exposure:["sun","part"],regions:["pnw","prairie","greatlakes"],type:"Cascading flowers",notes:"Cool-season trailer; avoid excess fertilizer.",colorGroups:["red"],family:"trailing nasturtium",special:"",largeOnly:!1,spill:{length:15,leaf:"round",flowers:!0}},{id:"nastnew2",name:"Yellow trailing nasturtium",short:"Yellow trailing",form:"petunia",color:"#ebc32f",light:"#fff190",dark:"#a58015",radius:7,height:9,exposure:["sun","part"],regions:["pnw","prairie","greatlakes"],type:"Cascading flowers",notes:"Cool-season trailer; avoid excess fertilizer.",colorGroups:["yellow"],family:"trailing nasturtium",special:"",largeOnly:!1,spill:{length:15,leaf:"round",flowers:!0}},{id:"nastnew3",name:"Cream trailing nasturtium",short:"Cream trailing",form:"petunia",color:"#efe1ae",light:"#fff3d9",dark:"#bba369",radius:7,height:9,exposure:["sun","part"],regions:["pnw","prairie","greatlakes"],type:"Cascading flowers",notes:"Cool-season trailer; avoid excess fertilizer.",colorGroups:["white","yellow"],family:"trailing nasturtium",special:"",largeOnly:!1,spill:{length:15,leaf:"round",flowers:!0}},{id:"alyssumnew1",name:"Purple sweet alyssum",short:"Purple sweet",form:"tiny",color:"#8655b4",light:"#c5a6e3",dark:"#553275",radius:6.1,height:6,exposure:["sun","part"],regions:["pnw","prairie","greatlakes"],type:"Cascading flowers",notes:"Cool-season edging.",colorGroups:["purple"],family:"sweet alyssum",special:"",largeOnly:!1,spill:{length:8,leaf:"oval",flowers:!0}},{id:"alyssumnew2",name:"Pink sweet alyssum",short:"Pink sweet",form:"tiny",color:"#e75a98",light:"#f5a2c8",dark:"#a23266",radius:6.1,height:6,exposure:["sun","part"],regions:["pnw","prairie","greatlakes"],type:"Cascading flowers",notes:"Cool-season edging.",colorGroups:["pink"],family:"sweet alyssum",special:"",largeOnly:!1,spill:{length:8,leaf:"oval",flowers:!0}},{id:"petnew1",name:"Deep plum petunia",short:"Deep plum petunia",form:"petunia",color:"#54245d",light:"#a475b3",dark:"#30123d",radius:7.4,height:12,exposure:["sun","part"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Flowering mound",notes:"Illustrative compact bedding petunia.",colorGroups:["purple"],family:"petunia",special:"",largeOnly:!1},{id:"petnew2",name:"Cherry star petunia",short:"Cherry star petunia",form:"petunia",color:"#da356f",light:"#fff6ed",dark:"#93294e",radius:7.4,height:12,exposure:["sun","part"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Flowering mound",notes:"Illustrative compact bedding petunia.",colorGroups:["pink","white","multi"],family:"petunia",special:"",largeOnly:!1},{id:"petnew3",name:"Purple & white petunia",short:"Purple & white petunia",form:"petunia",color:"#6e48aa",light:"#fffaf1",dark:"#4d2879",radius:7.4,height:12,exposure:["sun","part"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Flowering mound",notes:"Illustrative compact bedding petunia.",colorGroups:["purple","white","multi"],family:"petunia",special:"",largeOnly:!1},{id:"petnew4",name:"Peach petunia",short:"Peach petunia",form:"petunia",color:"#f4a17b",light:"#ffdbc0",dark:"#c96350",radius:7.4,height:12,exposure:["sun","part"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Flowering mound",notes:"Illustrative compact bedding petunia.",colorGroups:["orange","pink"],family:"petunia",special:"",largeOnly:!1},{id:"calnew1",name:"Red trailing calibrachoa",short:"Red trailing",form:"mini",color:"#c63a46",light:"#f57369",dark:"#7c1928",radius:6.9,height:9,exposure:["sun"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Cascading flowers",notes:"Container bells; good drainage.",colorGroups:["red"],family:"trailing calibrachoa",special:"",largeOnly:!1,spill:{length:13,leaf:"oval",flowers:!0}},{id:"calnew2",name:"Coral trailing calibrachoa",short:"Coral trailing",form:"mini",color:"#e97872",light:"#f7a899",dark:"#b84d55",radius:6.9,height:9,exposure:["sun"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Cascading flowers",notes:"Container bells; good drainage.",colorGroups:["pink","orange"],family:"trailing calibrachoa",special:"",largeOnly:!1,spill:{length:13,leaf:"oval",flowers:!0}},{id:"calnew3",name:"Peach trailing calibrachoa",short:"Peach trailing",form:"mini",color:"#ef9b6d",light:"#ffd1ab",dark:"#b76543",radius:6.9,height:9,exposure:["sun"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Cascading flowers",notes:"Container bells; good drainage.",colorGroups:["orange","pink"],family:"trailing calibrachoa",special:"",largeOnly:!1,spill:{length:13,leaf:"oval",flowers:!0}},{id:"calnew4",name:"Pink & yellow trailing calibrachoa",short:"Pink & yellow trailing",form:"mini",color:"#e46c93",light:"#ffe48c",dark:"#ac445d",radius:6.9,height:9,exposure:["sun"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Cascading flowers",notes:"Container bells; good drainage.",colorGroups:["pink","yellow","multi"],family:"trailing calibrachoa",special:"",largeOnly:!1,spill:{length:13,leaf:"oval",flowers:!0}},{id:"coleusnew1",name:"Copper coleus",short:"Copper coleus",form:"foliage",color:"#ad6246",light:"#e09a6b",dark:"#773737",radius:6,height:17,exposure:["part","shade"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Colourful foliage",notes:"Choose cultivar for exposure.",colorGroups:["orange","red"],family:"coleus",special:"",largeOnly:!1},{id:"coleusnew2",name:"Chartreuse & ruby coleus",short:"Chartreuse & ruby cole",form:"foliage",color:"#93b947",light:"#cb4762",dark:"#5e7c33",radius:6,height:17,exposure:["part","shade"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Colourful foliage",notes:"Choose cultivar for exposure.",colorGroups:["green","red","multi"],family:"coleus",special:"",largeOnly:!1},{id:"coleusnew3",name:"Deep burgundy coleus",short:"Deep burgundy coleus",form:"foliage",color:"#633448",light:"#a36378",dark:"#3c2338",radius:6,height:17,exposure:["part","shade"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Colourful foliage",notes:"Choose cultivar for exposure.",colorGroups:["red","purple"],family:"coleus",special:"",largeOnly:!1},{id:"coleusnew4",name:"Green & cream coleus",short:"Green & cream coleus",form:"foliage",color:"#76a260",light:"#e7e4ba",dark:"#456f40",radius:6,height:17,exposure:["part","shade"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Colourful foliage",notes:"Choose cultivar for exposure.",colorGroups:["green","white","multi"],family:"coleus",special:"",largeOnly:!1},{id:"caladium1",name:"White & green caladium",short:"White & green caladium",form:"foliage",color:"#e6e9d5",light:"#f1f3e6",dark:"#608d4d",radius:6.5,height:17,exposure:["part","shade"],regions:["greatlakes","southeast","southwest"],type:"Broad tropical foliage",notes:"Tender tropical foliage; not edible, check toxicity.",colorGroups:["white","green","multi"],family:"caladium",special:"broadleaf",largeOnly:!1},{id:"caladium2",name:"Rose & green caladium",short:"Rose & green caladium",form:"foliage",color:"#d34f7f",light:"#dcb5c3",dark:"#4e8147",radius:6.5,height:17,exposure:["part","shade"],regions:["greatlakes","southeast","southwest"],type:"Broad tropical foliage",notes:"Tender tropical foliage; not edible, check toxicity.",colorGroups:["pink","green","multi"],family:"caladium",special:"broadleaf",largeOnly:!1},{id:"caladium3",name:"Red & green caladium",short:"Red & green caladium",form:"foliage",color:"#bd464f",light:"#e67b73",dark:"#46733f",radius:6.5,height:17,exposure:["part","shade"],regions:["greatlakes","southeast","southwest"],type:"Broad tropical foliage",notes:"Tender tropical foliage; not edible, check toxicity.",colorGroups:["red","green","multi"],family:"caladium",special:"broadleaf",largeOnly:!1},{id:"hosta1",name:"Green mini hosta",short:"Green mini",form:"foliage",color:"#548444",light:"#a5bc76",dark:"#36582e",radius:5.7,height:10,exposure:["part","shade"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Broad foliage mound",notes:"Miniature cultivar; protect from winter pot freeze.",colorGroups:["green"],family:"mini hosta",special:"broadleaf",largeOnly:!1},{id:"hosta2",name:"Blue-green mini hosta",short:"Blue-green mini",form:"foliage",color:"#639a97",light:"#a1c0bc",dark:"#3b6864",radius:5.7,height:10,exposure:["part","shade"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Broad foliage mound",notes:"Miniature cultivar; protect from winter pot freeze.",colorGroups:["green","blue"],family:"mini hosta",special:"broadleaf",largeOnly:!1},{id:"hosta3",name:"Green & cream mini hosta",short:"Green & cream mini",form:"foliage",color:"#71934d",light:"#e4e2ac",dark:"#3f6537",radius:5.7,height:10,exposure:["part","shade"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Broad foliage mound",notes:"Miniature cultivar; protect from winter pot freeze.",colorGroups:["green","white","multi"],family:"mini hosta",special:"broadleaf",largeOnly:!1},{id:"heuchera1",name:"Burgundy coral bells",short:"Burgundy coral",form:"foliage",color:"#732c50",light:"#ae5874",dark:"#451d32",radius:5.8,height:11,exposure:["part","shade"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Low foliage mound",notes:"Choose compact local cultivar; protect roots in winter.",colorGroups:["red","purple"],family:"coral bells",special:"broadleaf",largeOnly:!1},{id:"heuchera2",name:"Lime coral bells",short:"Lime coral",form:"foliage",color:"#a9c54d",light:"#dce991",dark:"#6b8b31",radius:5.8,height:11,exposure:["part","shade"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Low foliage mound",notes:"Choose compact local cultivar; protect roots in winter.",colorGroups:["green","yellow"],family:"coral bells",special:"broadleaf",largeOnly:!1},{id:"heuchera3",name:"Caramel coral bells",short:"Caramel coral",form:"foliage",color:"#be8a53",light:"#f2c68a",dark:"#98613c",radius:5.8,height:11,exposure:["part","shade"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Low foliage mound",notes:"Choose compact local cultivar; protect roots in winter.",colorGroups:["orange","yellow"],family:"coral bells",special:"broadleaf",largeOnly:!1},{id:"heuchera4",name:"Silver coral bells",short:"Silver coral",form:"foliage",color:"#b4c4b6",light:"#e3e9e1",dark:"#798f85",radius:5.8,height:11,exposure:["part","shade"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Low foliage mound",notes:"Choose compact local cultivar; protect roots in winter.",colorGroups:["silver"],family:"coral bells",special:"broadleaf",largeOnly:!1},{id:"heuchera5",name:"Purple coral bells",short:"Purple coral",form:"foliage",color:"#79557f",light:"#a796bc",dark:"#4b345a",radius:5.8,height:11,exposure:["part","shade"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Low foliage mound",notes:"Choose compact local cultivar; protect roots in winter.",colorGroups:["purple"],family:"coral bells",special:"broadleaf",largeOnly:!1},{id:"dusty1",name:"Silver dusty miller",short:"Silver dusty",form:"foliage",color:"#b4c4b6",light:"#e3e9e1",dark:"#798f85",radius:4.7,height:10,exposure:["sun"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Silver foliage",notes:"Compact seasonal silver foliage; good drainage.",colorGroups:["silver"],family:"dusty miller",special:"lobed",largeOnly:!1},{id:"fern1",name:"Green container fern",short:"Green container",form:"foliage",color:"#548444",light:"#a5bc76",dark:"#36582e",radius:6.8,height:18,exposure:["part","shade"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Arching foliage",notes:"Choose container-sized locally suitable fern; humidity and shelter.",colorGroups:["green"],family:"container fern",special:"fern",largeOnly:!1},{id:"fern2",name:"Lime container fern",short:"Lime container",form:"foliage",color:"#9eb857",light:"#cddca1",dark:"#638642",radius:6.8,height:18,exposure:["part","shade"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Arching foliage",notes:"Choose container-sized locally suitable fern; humidity and shelter.",colorGroups:["green","yellow"],family:"container fern",special:"fern",largeOnly:!1},{id:"japanfern1",name:"Silver & burgundy Japanese painted fern",short:"Silver & burgundy Japa",form:"foliage",color:"#9bacaa",light:"#cbd7ca",dark:"#773e51",radius:6.5,height:15,exposure:["part","shade"],regions:["pnw","prairie","greatlakes"],type:"Arching silver foliage",notes:"Shade, keep moist but well drained; protect in winter.",colorGroups:["silver","red","multi"],family:"Japanese painted fern",special:"fern",largeOnly:!1},{id:"licorice1",name:"Silver licorice plant",short:"Silver licorice",form:"vine",color:"#b4c4b6",light:"#e3e9e1",dark:"#798f85",radius:6,height:8,exposure:["sun","part"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Cascading foliage",notes:"Trailing Helichrysum; ensure adequate drainage.",colorGroups:["silver"],family:"licorice plant",special:"",largeOnly:!1,spill:{length:14,leaf:"round",leaves:.85}},{id:"licorice2",name:"Lime licorice plant",short:"Lime licorice",form:"vine",color:"#a9c54d",light:"#dce991",dark:"#6b8b31",radius:6,height:8,exposure:["sun","part"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Cascading foliage",notes:"Trailing Helichrysum; ensure adequate drainage.",colorGroups:["green","yellow"],family:"licorice plant",special:"",largeOnly:!1,spill:{length:14,leaf:"round",leaves:.85}},{id:"creepingj1",name:"Golden creeping foliage",short:"Golden creeping",form:"vine",color:"#b2bc47",light:"#e3df8b",dark:"#68822e",radius:6,height:6,exposure:["sun","part"],regions:["pnw","prairie","greatlakes"],type:"Cascading foliage",notes:"Illustrative golden trailing foliage; choose non-invasive local cultivar.",colorGroups:["yellow","green"],family:"creeping foliage",special:"",largeOnly:!1,spill:{length:17,leaf:"round",leaves:.76}},{id:"sweetvine1",name:"Bronze sweet potato vine",short:"Bronze sweet",form:"vine",color:"#946046",light:"#ca9371",dark:"#5e3e3a",radius:7.2,height:8,exposure:["sun","part"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Cascading foliage",notes:"Choose compact ornamental cultivar.",colorGroups:["orange","red"],family:"sweet potato vine",special:"",largeOnly:!1,spill:{length:18,leaf:"heart",leaves:1.4}},{id:"sweetvine2",name:"Black-purple sweet potato vine",short:"Black-purple sweet",form:"vine",color:"#493342",light:"#805d7f",dark:"#291a2d",radius:7.2,height:8,exposure:["sun","part"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Cascading foliage",notes:"Choose compact ornamental cultivar.",colorGroups:["purple"],family:"sweet potato vine",special:"",largeOnly:!1,spill:{length:18,leaf:"heart",leaves:1.4}},{id:"sedge1",name:"Green compact ornamental sedge",short:"Green compact",form:"grass",color:"#548444",light:"#a5bc76",dark:"#36582e",radius:5.7,height:16,exposure:["sun","part"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Arching grass",notes:"Use locally appropriate non-invasive Carex cultivar.",colorGroups:["green"],family:"compact ornamental sedge",special:"",largeOnly:!1},{id:"sedge2",name:"Golden compact ornamental sedge",short:"Golden compact",form:"grass",color:"#b0b84d",light:"#e8d882",dark:"#747f35",radius:5.7,height:16,exposure:["sun","part"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Arching grass",notes:"Use locally appropriate non-invasive Carex cultivar.",colorGroups:["yellow","green"],family:"compact ornamental sedge",special:"",largeOnly:!1},{id:"sedge3",name:"Bronze compact ornamental sedge",short:"Bronze compact",form:"grass",color:"#ae7957",light:"#d5ad83",dark:"#77513b",radius:5.7,height:16,exposure:["sun","part"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Arching grass",notes:"Use locally appropriate non-invasive Carex cultivar.",colorGroups:["orange"],family:"compact ornamental sedge",special:"",largeOnly:!1},{id:"fescue1",name:"Blue-grey blue fescue",short:"Blue-grey blue",form:"grass",color:"#7b9ea2",light:"#b3cecf",dark:"#567479",radius:4.7,height:12,exposure:["sun"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Fine grass mound",notes:"Compact clumping grass; good drainage.",colorGroups:["blue","silver"],family:"blue fescue",special:"",largeOnly:!1},{id:"oatgrass1",name:"Blue-green blue oat grass",short:"Blue-green blue",form:"grass",color:"#688f93",light:"#a9c3c7",dark:"#416c72",radius:6.5,height:24,exposure:["sun"],regions:["pnw","prairie","greatlakes"],type:"Tall grass accent",notes:"Clumping cultivar, large container; good drainage.",colorGroups:["blue","green"],family:"blue oat grass",special:"",largeOnly:!0},{id:"dracaena1",name:"Green spike plant",short:"Green spike",form:"grass",color:"#548444",light:"#a5bc76",dark:"#36582e",radius:5.8,height:25,exposure:["sun","part"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Tall foliage accent",notes:"Compact seasonal spike plant; confirm local toxicity concerns.",colorGroups:["green"],family:"spike plant",special:"",largeOnly:!0},{id:"dracaena2",name:"Burgundy spike plant",short:"Burgundy spike",form:"grass",color:"#732c50",light:"#ae5874",dark:"#451d32",radius:5.8,height:25,exposure:["sun","part"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Tall foliage accent",notes:"Compact seasonal spike plant; confirm local toxicity concerns.",colorGroups:["red","purple"],family:"spike plant",special:"",largeOnly:!0},{id:"canna1",name:"Red dwarf canna",short:"Red dwarf",form:"spike",color:"#c63a46",light:"#f57369",dark:"#7c1928",radius:7.5,height:25,exposure:["sun"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Tall tropical flowering accent",notes:"Dwarf canna only, large container; plant after soil warms; leave space.",colorGroups:["red"],family:"dwarf canna",special:"canna",largeOnly:!0},{id:"canna2",name:"Orange dwarf canna",short:"Orange dwarf",form:"spike",color:"#e77729",light:"#ffb15f",dark:"#b54510",radius:7.5,height:25,exposure:["sun"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Tall tropical flowering accent",notes:"Dwarf canna only, large container; plant after soil warms; leave space.",colorGroups:["orange"],family:"dwarf canna",special:"canna",largeOnly:!0},{id:"canna3",name:"Yellow dwarf canna",short:"Yellow dwarf",form:"spike",color:"#ebc32f",light:"#fff190",dark:"#a58015",radius:7.5,height:25,exposure:["sun"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Tall tropical flowering accent",notes:"Dwarf canna only, large container; plant after soil warms; leave space.",colorGroups:["yellow"],family:"dwarf canna",special:"canna",largeOnly:!0},{id:"canna4",name:"Pink dwarf canna",short:"Pink dwarf",form:"spike",color:"#e75a98",light:"#f5a2c8",dark:"#a23266",radius:7.5,height:25,exposure:["sun"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Tall tropical flowering accent",notes:"Dwarf canna only, large container; plant after soil warms; leave space.",colorGroups:["pink"],family:"dwarf canna",special:"canna",largeOnly:!0},{id:"kale1",name:"Purple & green ornamental kale",short:"Purple & green ornamen",form:"foliage",color:"#85587d",light:"#b09fbc",dark:"#426d43",radius:6,height:10,exposure:["sun","part"],regions:["pnw","prairie","greatlakes"],type:"Low rosette foliage",notes:"Cool-season display; choose compact ornamental type.",colorGroups:["purple","green","multi"],family:"ornamental kale",special:"rosette",largeOnly:!1},{id:"kale2",name:"Cream & green ornamental kale",short:"Cream & green ornament",form:"foliage",color:"#e1dbb6",light:"#fff4d8",dark:"#52733b",radius:6,height:10,exposure:["sun","part"],regions:["pnw","prairie","greatlakes"],type:"Low rosette foliage",notes:"Cool-season display; choose compact ornamental type.",colorGroups:["white","green","multi"],family:"ornamental kale",special:"rosette",largeOnly:!1},{id:"heather1",name:"Pink compact heather",short:"Pink compact",form:"shrubflower",color:"#e75a98",light:"#f5a2c8",dark:"#a23266",radius:7.3,height:15,exposure:["sun"],regions:["pnw","prairie","greatlakes"],type:"Compact flowering shrub",notes:"Use container-sized cultivar and suitable acidic mix; check mature size.",colorGroups:["pink"],family:"compact heather",special:"",largeOnly:!0},{id:"heather2",name:"White compact heather",short:"White compact",form:"shrubflower",color:"#f5f1e6",light:"#ffffff",dark:"#c3bea2",radius:7.3,height:15,exposure:["sun"],regions:["pnw","prairie","greatlakes"],type:"Compact flowering shrub",notes:"Use container-sized cultivar and suitable acidic mix; check mature size.",colorGroups:["white"],family:"compact heather",special:"",largeOnly:!0},{id:"heather3",name:"Purple compact heather",short:"Purple compact",form:"shrubflower",color:"#8655b4",light:"#c5a6e3",dark:"#553275",radius:7.3,height:15,exposure:["sun"],regions:["pnw","prairie","greatlakes"],type:"Compact flowering shrub",notes:"Use container-sized cultivar and suitable acidic mix; check mature size.",colorGroups:["purple"],family:"compact heather",special:"",largeOnly:!0},{id:"spirea1",name:"Pink dwarf spirea",short:"Pink dwarf",form:"shrubflower",color:"#e75a98",light:"#f5a2c8",dark:"#a23266",radius:10,height:20,exposure:["sun","part"],regions:["pnw","prairie","greatlakes"],type:"Compact flowering shrub",notes:"Dwarf cultivar only; reserve ample root space, check local suitability.",colorGroups:["pink"],family:"dwarf spirea",special:"",largeOnly:!0},{id:"spirea2",name:"White dwarf spirea",short:"White dwarf",form:"shrubflower",color:"#f5f1e6",light:"#ffffff",dark:"#c3bea2",radius:10,height:20,exposure:["sun","part"],regions:["pnw","prairie","greatlakes"],type:"Compact flowering shrub",notes:"Dwarf cultivar only; reserve ample root space, check local suitability.",colorGroups:["white"],family:"dwarf spirea",special:"",largeOnly:!0},{id:"juniper1",name:"Blue-green dwarf juniper",short:"Blue-green dwarf",form:"shrub",color:"#719e9a",light:"#a3c0b3",dark:"#416c63",radius:10,height:20,exposure:["sun"],regions:["pnw","prairie","greatlakes","southeast","southwest"],type:"Compact evergreen shrub",notes:"Extra-small container cultivar, confirm mature size; needs drainage.",colorGroups:["blue","green"],family:"dwarf juniper",special:"",largeOnly:!0}];for(let i of Ev)i.form.startsWith("shrub")&&(i.specimen=!0),En.push(i);var dd={annual:["ageratum","dwarf cosmos","zinnia","French marigold","wishbone flower","trailing nasturtium"],tender:["annual vinca","African daisy","diascia","pentas","heliotrope","snapdragon","salvia","dwarf dahlia","gerbera daisy","wax begonia","tuberous begonia","impatiens","New Guinea impatiens","lobelia","trailing verbena","bacopa","fan flower","sweet alyssum","petunia","trailing calibrachoa","coleus","caladium","dusty miller","licorice plant","sweet potato vine","spike plant","dwarf canna"],perennial:["lavender","mini hosta","coral bells","Japanese painted fern","blue fescue","blue oat grass","compact heather","dwarf spirea","dwarf juniper"],biennial:["pansy","ornamental kale"],varies:["dianthus","nemesia","stock","blanket flower","tickseed","dwarf black-eyed Susan","container fern","creeping foliage","compact ornamental sedge"]},fd={annual:"marigold marigoldorange zinnia zinniaorange celosia celosiayellow torenia nasturtium millet",tender:"petunia petuniawhite petuniapink geranium geraniumred geraniumwhite snapdragon snapwhite lobelia bacopa calibrachoa calibrayellow salvia angelonia angeloniawhite begonia begoniawhite coleus coleuslime impatiens scaevola alyssum petuniared petuniablue petunialavender petuniayellow petuniasalmon petuniapicotee trailpetpink trailpetpurple trailpetwhite trailpetred trailpetmagenta calibraorange calibrapurple calibrawhite verbena verbenared fuchsia sweetlime sweetpurple sweettri dichondra variegatedivy trailcoleus silverleaf",perennial:"forestgrass boxwood holly potentilla hydrangea",biennial:"pansy viola",varies:"grass"};for(let i of En)i.lifecycle=Object.keys(dd).find(e=>dd[e].includes(i.family))||Object.keys(fd).find(e=>fd[e].split(" ").includes(i.id))||"varies";var Rv=[["treemaplered","Dwarf red Japanese maple","maple","#843140","#bb5155","#4d202c",18,46,["part","sun"],Ut.concat("southeast"),"Choose a compact container cultivar; sheltered light, protect roots in winter.","perennial"],["treemaplegreen","Dwarf green Japanese maple","maple","#5a8a41","#8fba61","#345a31",18,46,["part","sun"],Ut.concat("southeast"),"Choose a compact container cultivar; sheltered light, protect roots in winter.","perennial"],["treespruce","Dwarf Alberta spruce","conifer","#457b52","#78a871","#294b38",13,49,["sun","part"],Ut,"Choose a genuinely slow-growing compact specimen; winter root protection.","perennial"],["treepine","Dwarf mugo pine","pine","#4b713a","#8fa45a","#304c2a",17,37,["sun"],Ut,"Compact selection only; provide drainage and confirm eventual root space.","perennial"],["treeolive","Compact olive tree","olive","#7b9370","#aebd9a","#52634b",18,52,["sun"],ud.concat("pnw"),"Frost-tender in containers; excellent drainage and protected overwintering.","tender"],["treecitrus","Dwarf citrus tree","citrus","#43813b","#80b94c","#23582e",17,48,["sun"],ud,"Dwarf rootstock; protect from frost; confirm drainage and care.","tender"],["treeapple","Dwarf patio apple tree","apple","#5d9445","#94b967","#325b35",16,54,["sun"],Ut,"Use suitable dwarf rootstock and verify pollination, mature size and support.","perennial"]];for(let[i,e,t,n,s,r,a,o,l,c,u,h]of Rv)En.push({id:i,name:e,short:e,form:"tree",tree:!0,treeKind:t,color:n,light:s,dark:r,radius:a,height:o,exposure:l,regions:c,type:"Container tree \xB7 centre only",notes:u,lifecycle:h,colorGroups:t==="maple"&&i.endsWith("red")?["red"]:["green"],specimen:!0,largeOnly:!0,family:e});En.push({id:"vistabubblegum",name:"Supertunia Vista Bubblegum II petunia",short:"Vista Bubblegum",form:"petunia",color:"#e952a2",light:"#ff9ed2",dark:"#a72b64",radius:10.4,height:15.6,exposure:["sun","part"],regions:["pnw","prairie","greatlakes","southeast","southwest"],family:"petunia",type:"Vigorous flowering mound / trailing",notes:"Vigorous spreading petunia; current Bubblegum II cultivar. Give it room and trim if it crowds other plants.",colorGroups:["pink"],lifecycle:"tender",cultivarRef:"https://www.provenwinners.com/plants/petunia/supertunia-vista-bubblegum-ii-petunia",spill:{length:22,leaf:"oval",flowers:!0,leaves:1.15}},{id:"vistafuchsia",name:"Supertunia Vista Fuchsia petunia",short:"Vista Fuchsia",form:"petunia",color:"#d62a87",light:"#f178ba",dark:"#991552",radius:10.4,height:15.6,exposure:["sun","part"],regions:["pnw","prairie","greatlakes","southeast","southwest"],family:"petunia",type:"Vigorous flowering mound / trailing",notes:"Strong-growing petunia; use with similarly vigorous companions.",colorGroups:["pink","purple"],lifecycle:"tender",cultivarRef:"https://www.provenwinners.com/plants/petunia/supertunia-vista-fuchsia-ii-petunia",spill:{length:20,leaf:"oval",flowers:!0,leaves:1.15}},{id:"vistajazzberry",name:"Supertunia Vista Jazzberry petunia",short:"Vista Jazzberry",form:"petunia",color:"#b92a9c",light:"#e45ec5",dark:"#7b145f",radius:10.4,height:15.6,exposure:["sun","part"],regions:["pnw","prairie","greatlakes","southeast","southwest"],family:"petunia",type:"Vigorous flowering mound / trailing",notes:"Vigorous magenta-purple flowering cultivar; allow space for spreading stems.",colorGroups:["pink","purple"],lifecycle:"tender",cultivarRef:"https://www.provenwinners.com/plants/petunia/supertunia-vista-jazzberry-petunia",spill:{length:22,leaf:"oval",flowers:!0,leaves:1.15}},{id:"sunpatiensmagenta",name:"SunPatiens Compact Magenta impatiens",short:"SunPatiens Magenta",form:"begonia",color:"#e92983",light:"#fa6cac",dark:"#a91758",radius:7.7,height:17.5,exposure:["sun","part","shade"],regions:["pnw","prairie","greatlakes","southeast","southwest"],family:"New Guinea impatiens",type:"Flowering mound",notes:"Heat-tolerant compact, mounding impatiens with intense magenta flowers; monitor moisture in hot sun.",colorGroups:["pink","red"],lifecycle:"tender",cultivarRef:"https://www.provenwinners.com/plants/impatiens/sunpatiens-compact-magenta-impatiens"},{id:"fountainrubrum",name:"Graceful Grasses Purple Fountain Grass",short:"Purple fountain",form:"grass",color:"#6c394f",light:"#a97581",dark:"#442935",radius:11.5,height:34,exposure:["sun"],regions:["pnw","prairie","greatlakes","southeast","southwest"],family:"purple fountain grass",type:"Tall ornamental grass",notes:"Tender ornamental Cenchrus/Pennisetum \u2018Rubrum\u2019; seasonal in cold climates. Check cultivar suitability and local invasive-plant restrictions; allow room.",colorGroups:["purple","red"],lifecycle:"tender",cultivarRef:"https://www.provenwinners.com/plants/pennisetum/graceful-grasses-purple-fountain-grass-pennisetum-setaceum-rubrum",largeOnly:!0},{id:"sweetmargarita",name:"Margarita sweet potato vine",short:"Margarita vine",form:"vine",color:"#b4d336",light:"#d5e96b",dark:"#729a23",radius:8.4,height:7.4,exposure:["sun","part"],regions:["pnw","prairie","greatlakes","southeast","southwest"],family:"sweet potato vine",type:"Cascading foliage",notes:"Vigorous chartreuse ornamental sweet potato vine; trim to keep pathways and companions clear.",colorGroups:["green","yellow"],lifecycle:"tender",cultivarRef:"https://plants.ces.ncsu.edu/plants/ipomoea-batatas/",spill:{length:24,leaf:"heart",leaves:1.7}},{id:"sweettricolor",name:"Tricolor sweet potato vine",short:"Tricolor vine",form:"vine",color:"#6b945e",light:"#f1e8cf",dark:"#cc8ea6",radius:7.6,height:7.8,exposure:["sun","part"],regions:["pnw","prairie","greatlakes","southeast","southwest"],family:"sweet potato vine",type:"Cascading foliage",notes:"Green, cream and rose-pink variegated lobed foliage; seasonal ornamental cultivar.",colorGroups:["green","pink","white","multi"],lifecycle:"tender",cultivarRef:"https://plants.ces.ncsu.edu/plants/ipomoea-batatas/",spill:{length:19,leaf:"maple",leaves:1.45,variegated:!0}},{id:"cherrydrop",name:"ColorBlaze Cherry Drop coleus",short:"Cherry Drop",form:"vine",color:"#87b045",light:"#b92d57",dark:"#643044",radius:7.6,height:14.5,exposure:["sun","part","shade"],regions:["pnw","prairie","greatlakes","southeast","southwest"],family:"coleus",type:"Mounding / trailing foliage",notes:"Colourful foliage with red venation, contrasting green margin and red/yellow centre. Usually grown for leaves.",colorGroups:["green","red","yellow","multi"],lifecycle:"tender",cultivarRef:"https://www.provenwinners.com/plants/coleus/colorblaze-cherry-drop-coleus-scutellarioides",spill:{length:10.5,leaf:"coleus",leaves:1.38,variegated:!0}});En.push({id:"moonfloweralba",name:"White moonflower (Ipomoea alba)",short:"Moonflower",form:"climber",color:"#fffef3",light:"#ffffff",dark:"#759d51",radius:5.8,height:34,exposure:["sun"],regions:["pnw","prairie","greatlakes","southeast","southwest"],family:"moonflower",type:"Climbing evening-blooming vine \xB7 support needed",notes:"White tropical morning glory / evening glory / moonvine. Warm-season, frost-tender perennial grown as an annual in cool climates. Large container with a trellis; preview shows a trained 34-inch section, not eventual 10\u201315 ft growth. Start after frost and allow room to climb; seeds are toxic if ingested; check local restrictions.",lifecycle:"tender",colorGroups:["white"],largeOnly:!0});var Cv={moonflower:{ids:["moonflower"],bloom:"moonflower",leaf:"heart",leafLength:5.2,leafWidth:.87,habit:"climber",bloomRadius:2.8,source:"ipomoea-alba",traits:"Large fragrant white fused trumpets with soft green star throats, deep green heart-shaped leaves and twining stems; flowers open at dusk. Trellis illustration, not included.",stemCount:3},petunia:{ids:["petunia","petuniapicotee","trailpet"],bloom:"trumpet",leaf:"oval",leafLength:2.3,leafWidth:.43,habit:"spreading",bloomRadius:1.42,source:"petunia-x-hybrida",traits:"Broad, fused five-lobed trumpets; soft oval leaves and spreading stems.",stemCount:13},calibrachoa:{ids:["trailing calibrachoa","calibra","calnew"],bloom:"bell",leaf:"narrow",leafLength:1.4,leafWidth:.29,habit:"spreading",bloomRadius:.76,source:"calibrachoa-x-hybrida",traits:"Small five-lobed bells with a yellow throat, fine leaves and dense branching.",stemCount:17},marigold:{ids:["French marigold","marigold"],bloom:"marigold",leaf:"pinnate",leafLength:2.5,leafWidth:.39,habit:"bush",bloomRadius:.83,source:"tagetes-patula",traits:"Ruffled pompon blooms with finely divided, toothed foliage.",stemCount:9},geranium:{ids:["geranium"],bloom:"geranium",leaf:"geranium",leafLength:3.1,leafWidth:.82,habit:"umbel",bloomRadius:.61,source:"pelargonium-x-hybridum",traits:"Rounded scalloped leaves, dark leaf zones, long stalks and spherical flower clusters.",stemCount:6},pansy:{ids:["pansy","viola"],bloom:"pansy",leaf:"scalloped",leafLength:1.7,leafWidth:.52,habit:"low",bloomRadius:1.12,source:"viola-x-wittrockiana",traits:"Five overlapping, unequal petals with a dark face and a yellow eye.",stemCount:11},snapdragon:{ids:["snapdragon","snapwhite","snap"],bloom:"snapdragon",leaf:"narrow",leafLength:2.15,leafWidth:.24,habit:"spike",bloomRadius:.48,source:"antirrhinum-majus",traits:"Upright tapered racemes with distinctive two-lipped snapdragon flowers.",stemCount:5},lobelia:{ids:["lobelia"],bloom:"lobelia",leaf:"smalloval",leafLength:.76,leafWidth:.32,habit:"spreading",bloomRadius:.29,source:"lobelia-erinus",traits:"Tiny asymmetric flowers with three larger lower lobes and loose trailing stems.",stemCount:15},bacopa:{ids:["bacopa"],bloom:"bacopa",leaf:"scalloped",leafLength:.8,leafWidth:.5,habit:"spreading",bloomRadius:.38,source:"chaenostoma-cordatum",traits:"Small, five-petalled flowers with yellow eyes and rounded toothed leaves.",stemCount:17},salvia:{ids:["salvia","salvianew"],bloom:"salvia",leaf:"serrated",leafLength:2.4,leafWidth:.4,habit:"spike",bloomRadius:.42,source:"salvia-splendens",traits:"Tiered spikes of narrow tubular, two-lipped flowers; opposite toothed leaves.",stemCount:6},zinnia:{ids:["zinnia"],bloom:"zinnia",leaf:"oval",leafLength:2.6,leafWidth:.4,habit:"upright",bloomRadius:1.17,source:"zinnia-elegans",traits:"Layered rounded rays around a central disk; pairs of broad pointed leaves.",stemCount:8},angelonia:{ids:["angelonia"],bloom:"angelonia",leaf:"narrow",leafLength:2.1,leafWidth:.22,habit:"spike",bloomRadius:.44,source:"angelonia-angustifolia",traits:"Slim racemes of small orchid-like two-lipped blooms and narrow toothed leaves.",stemCount:6},celosia:{ids:["celosia"],bloom:"plume",leaf:"oval",leafLength:2.8,leafWidth:.38,habit:"plume",bloomRadius:.75,source:"celosia-argentea",traits:"Soft tapered feather-like plumes above upright lance-shaped green foliage.",stemCount:5},"wax begonia":{ids:["wax begonia","begonia"],bloom:"wax",leaf:"begonia",leafLength:2,leafWidth:.69,habit:"bush",bloomRadius:.61,source:"begonia-wax-types/common-name/wax-begonia",traits:"Fleshy asymmetrical leaves and clusters of simple four-petalled flowers.",stemCount:10},coleus:{ids:["coleus","trailcoleus"],bloom:"none",leaf:"coleus",leafLength:3.6,leafWidth:.65,habit:"foliage",bloomRadius:0,source:"coleus-scutellarioides",traits:"Paired pointed, scalloped leaves with cultivar-dependent coloured margins and centers.",stemCount:13},impatiens:{ids:["impatiens","impnew"],bloom:"impatiens",leaf:"serrated",leafLength:2.4,leafWidth:.49,habit:"bush",bloomRadius:.85,source:"impatiens-walleriana",traits:"Five broad, flat overlapping petals and ovate, toothed leaves.",stemCount:12},"new guinea impatiens":{ids:["New Guinea impatiens"],bloom:"impatiens",leaf:"serrated",leafLength:3.9,leafWidth:.35,habit:"bush",bloomRadius:1.12,source:"impatiens-hawkeri",traits:"Large flat flowers held over elongated, glossy pointed leaves.",stemCount:10},torenia:{ids:["wishbone flower","torenia"],bloom:"torenia",leaf:"serrated",leafLength:1.6,leafWidth:.4,habit:"spreading",bloomRadius:.52,source:"torenia-fournieri",traits:"Two-tone, open-mouthed tubular wishbone flowers with bright throats.",stemCount:12},"fan flower":{ids:["fan flower","scaevola"],bloom:"fan",leaf:"serrated",leafLength:1.45,leafWidth:.32,habit:"spreading",bloomRadius:.47,source:"scaevola-aemula",traits:"Five petals arranged on one side like a fan; trailing toothed foliage.",stemCount:13},alyssum:{ids:["sweet alyssum","alyssum"],bloom:"alyssum",leaf:"narrow",leafLength:.74,leafWidth:.25,habit:"mat",bloomRadius:.17,source:"lobularia-maritima",traits:"Masses of minute four-petalled blooms on a cushion of narrow grey-green leaves.",stemCount:20},"forest grass":{ids:["forestgrass"],bloom:"none",leaf:"strap",leafLength:9,leafWidth:.065,habit:"forestgrass",bloomRadius:0,source:"hakonechloa-macra",traits:"Graceful arching ribbons in a cascading, clumping mound.",stemCount:35},millet:{ids:["millet"],bloom:"millet",leaf:"strap",leafLength:13,leafWidth:.055,habit:"millet",bloomRadius:0,source:"cenchrus-americanus/common-name/pearl-millet",traits:"Broad upright blades and tall, thick cylindrical ornamental grain heads.",stemCount:15},grass:{ids:["grass"],bloom:"none",leaf:"strap",leafLength:13,leafWidth:.025,habit:"grass",bloomRadius:0,source:"",traits:"Representative clumping grass; choose an exact species and cultivar locally.",stemCount:32},verbena:{ids:["trailing verbena","verbena"],bloom:"verbena",leaf:"serrated",leafLength:1.6,leafWidth:.43,habit:"clustertrail",bloomRadius:.3,source:"verbena-x-hybrida",traits:"Flat rounded heads of little five-lobed flowers, branching trailing stems.",stemCount:10},nasturtium:{ids:["trailing nasturtium","nasturtium"],bloom:"nasturtium",leaf:"peltate",leafLength:2.8,leafWidth:.85,habit:"spreading",bloomRadius:1.03,source:"tropaeolum-majus/common-name/nasturtium",traits:"Round shield-like leaves on long stalks and irregular five-petalled orange-type blooms.",stemCount:12},fuchsia:{ids:["fuchsia"],bloom:"fuchsia",leaf:"serrated",leafLength:2.2,leafWidth:.42,habit:"spreading",bloomRadius:.72,source:"fuchsia-x-hybrida",traits:"Pendent flowers with reflexed sepals, contrasting skirts and hanging stamens.",stemCount:10},"sweet potato vine":{ids:["sweet potato vine","sweetlime","sweetpurple","sweettri"],bloom:"none",leaf:"heart",leafLength:3.8,leafWidth:.8,habit:"foliagetrail",bloomRadius:0,source:"ipomoea-batatas",traits:"Long trailing stems of broad heart-shaped or lobed foliage; cultivar colour varies.",stemCount:12},dichondra:{ids:["dichondra"],bloom:"none",leaf:"kidney",leafLength:.9,leafWidth:.92,habit:"foliagetrail",bloomRadius:0,source:"dichondra-argentea-silver-falls",traits:"Tiny silvery kidney-shaped leaves on slender, long cascading stems.",stemCount:22},"swedish ivy":{ids:["variegatedivy"],bloom:"none",leaf:"scalloped",leafLength:2.1,leafWidth:.72,habit:"foliagetrail",bloomRadius:0,source:"plectranthus-oertendahlii",traits:"Rounded scalloped succulent leaves on trailing stems.",stemCount:13},silverleaf:{ids:["silverleaf"],bloom:"none",leaf:"heart",leafLength:2.3,leafWidth:.61,habit:"foliagetrail",bloomRadius:0,source:"coleus-argentatus",traits:"Soft silvery-green, textured leaves on spreading stems.",stemCount:13},boxwood:{ids:["boxwood"],bloom:"none",leaf:"smalloval",leafLength:.75,leafWidth:.51,habit:"shrub",bloomRadius:0,source:"buxus",traits:"Dense evergreen branching with tiny, rounded opposite leaves."},holly:{ids:["holly"],bloom:"none",leaf:"smalloval",leafLength:.72,leafWidth:.42,habit:"shrub",bloomRadius:0,source:"ilex-crenata",traits:"Glossy little oval leaves in a compact, evergreen shrub."},potentilla:{ids:["potentilla"],bloom:"potentilla",leaf:"pinnate",leafLength:1.25,leafWidth:.48,habit:"shrub",bloomRadius:.68,source:"dasiphora-fruticosa",traits:"Five-petalled yellow flowers scattered across fine woody branches and divided leaves."},hydrangea:{ids:["hydrangea"],bloom:"hydrangea",leaf:"serrated",leafLength:3.4,leafWidth:.48,habit:"shrub",bloomRadius:.43,source:"hydrangea-paniculata",traits:"Broad pointed toothed leaves and tapering white panicles of tiny florets."},vinca:{ids:["annual vinca"],bloom:"vinca",leaf:"oval",leafLength:2.2,leafWidth:.43,habit:"bush",bloomRadius:.88,source:"catharanthus-roseus",traits:"Flat pinwheel-shaped five petals with a contrasting central eye and glossy opposite leaves.",stemCount:10},ageratum:{ids:["ageratum"],bloom:"fuzzy",leaf:"heart",leafLength:1.65,leafWidth:.55,habit:"cluster",bloomRadius:.23,source:"ageratum-houstonianum",traits:"Fluffy little blue-type flower heads in rounded clusters and fuzzy heart-shaped leaves.",stemCount:12},"african daisy":{ids:["African daisy"],bloom:"osteospermum",leaf:"serrated",leafLength:2.7,leafWidth:.31,habit:"upright",bloomRadius:1.18,source:"",traits:"Long narrow daisy rays with a contrasting blue-purple disk and toothed foliage.",stemCount:8},dianthus:{ids:["dianthus"],bloom:"dianthus",leaf:"narrow",leafLength:2.1,leafWidth:.16,habit:"upright",bloomRadius:.8,source:"dianthus-chinensis",traits:"Fringed, flat five-petalled flowers above narrow grassy grey-green leaves.",stemCount:9},nemesia:{ids:["nemesia"],bloom:"nemesia",leaf:"narrow",leafLength:1.3,leafWidth:.25,habit:"smallspike",bloomRadius:.43,source:"nemesia-strumosa",traits:"Small two-lipped flowers on loose upright stems, with narrow opposite leaves.",stemCount:9},diascia:{ids:["diascia"],bloom:"diascia",leaf:"smalloval",leafLength:1.05,leafWidth:.46,habit:"spreading",bloomRadius:.36,source:"diascia-barberae",traits:"Small pink-type two-spurred flowers along loose, spreading stems.",stemCount:14},pentas:{ids:["pentas"],bloom:"pentas",leaf:"serrated",leafLength:3,leafWidth:.41,habit:"cluster",bloomRadius:.31,source:"pentas-lanceolata",traits:"Flat-topped heads of star-shaped tubular flowers above prominent veined leaves.",stemCount:7},heliotrope:{ids:["heliotrope"],bloom:"heliotrope",leaf:"serrated",leafLength:2.8,leafWidth:.5,habit:"cluster",bloomRadius:.2,source:"heliotropium-arborescens",traits:"Dense rounded heads of tiny purple-type flowers and broad, wrinkled foliage.",stemCount:8},lavender:{ids:["lavender"],bloom:"lavender",leaf:"narrow",leafLength:1.4,leafWidth:.11,habit:"lavender",bloomRadius:.19,source:"lavandula-angustifolia",traits:"Silver-grey narrow leaves below tall bare stems carrying fine purple-type spikes.",stemCount:11},stock:{ids:["stock"],bloom:"stock",leaf:"oval",leafLength:2.4,leafWidth:.31,habit:"spike",bloomRadius:.52,source:"matthiola-incana",traits:"Upright spires of clustered four-petalled (often double) blooms and grey-green leaves.",stemCount:6},dahlia:{ids:["dwarf dahlia"],bloom:"dahlia",leaf:"pinnate",leafLength:3.2,leafWidth:.45,habit:"upright",bloomRadius:1.46,source:"dahlia",traits:"Layered double blooms with pointed incurving petals and compound toothed foliage.",stemCount:6},cosmos:{ids:["dwarf cosmos"],bloom:"cosmos",leaf:"threadleaf",leafLength:3.5,leafWidth:.4,habit:"airy",bloomRadius:1.1,source:"cosmos-bipinnatus",traits:"Eight broad ray petals around a yellow disk, held above feathery foliage.",stemCount:8},"blanket flower":{ids:["blanket flower"],bloom:"gaillardia",leaf:"narrow",leafLength:2.4,leafWidth:.3,habit:"upright",bloomRadius:1.21,source:"gaillardia",traits:"Flared notched daisy rays with contrasting basal colour and raised central disks.",stemCount:7},tickseed:{ids:["tickseed"],bloom:"coreopsis",leaf:"narrow",leafLength:2.1,leafWidth:.25,habit:"airy",bloomRadius:.96,source:"coreopsis-lanceolata",traits:"Eight typically notched golden rays with dark eye on fine branching stems.",stemCount:10},"black eyed susan":{ids:["dwarf black-eyed Susan"],bloom:"rudbeckia",leaf:"serrated",leafLength:3.1,leafWidth:.38,habit:"upright",bloomRadius:1.38,source:"rudbeckia",traits:"Long yellow or mahogany rays surrounding prominent domed dark-brown cones.",stemCount:7},gerbera:{ids:["gerbera daisy"],bloom:"gerbera",leaf:"lobedelongated",leafLength:3.8,leafWidth:.42,habit:"rosetteflower",bloomRadius:1.42,source:"gerbera-jamesonii/common-name/gerber-daisy",traits:"Long flat daisy rays, contrasting center, and basal lobed leaves below bare stalks.",stemCount:5},"tuberous begonia":{ids:["tuberous begonia"],bloom:"doublebegonia",leaf:"begonia",leafLength:3.8,leafWidth:.63,habit:"bush",bloomRadius:1.45,source:"begonia-tuberous-types",traits:"Large layered rose-like flowers above broad, asymmetrical toothed leaves.",stemCount:7},caladium:{ids:["caladium"],bloom:"none",leaf:"arrow",leafLength:5.8,leafWidth:.64,habit:"broadleaf",bloomRadius:0,source:"caladium",traits:"Large heart/arrow-shaped variegated leaves on individual upright stalks.",stemCount:13},hosta:{ids:["mini hosta"],bloom:"none",leaf:"heart",leafLength:4.4,leafWidth:.65,habit:"basal",bloomRadius:0,source:"",traits:"Low rosette of ribbed, arching leaves; use an actual miniature hosta cultivar.",stemCount:15},heuchera:{ids:["coral bells"],bloom:"none",leaf:"heuchera",leafLength:3,leafWidth:.77,habit:"basal",bloomRadius:0,source:"heuchera",traits:"Rounded, deeply lobed, colourful foliage on individual leaf stalks.",stemCount:20},"dusty miller":{ids:["dusty miller"],bloom:"none",leaf:"dissected",leafLength:3.5,leafWidth:.46,habit:"foliage",bloomRadius:0,source:"jacobaea-maritima",traits:"Deeply dissected, felted, pale silvery-grey leaves.",stemCount:12},fern:{ids:["container fern"],bloom:"none",leaf:"fern",leafLength:4,leafWidth:.2,habit:"fern",bloomRadius:0,source:"",traits:"Representative arching fern fronds with paired pinnate leaflets; choose the actual species.",stemCount:12},"painted fern":{ids:["Japanese painted fern"],bloom:"none",leaf:"fern",leafLength:4,leafWidth:.2,habit:"fern",bloomRadius:0,source:"athyrium-niponicum",traits:"Arching divided fronds with silvery leaflets and burgundy midribs.",stemCount:12},licorice:{ids:["licorice plant"],bloom:"none",leaf:"smalloval",leafLength:1.15,leafWidth:.7,habit:"foliagetrail",bloomRadius:0,source:"",traits:"Small soft grey or lime leaves on spreading stems.",stemCount:16},"creeping foliage":{ids:["creeping foliage"],bloom:"none",leaf:"round",leafLength:1.05,leafWidth:.85,habit:"foliagetrail",bloomRadius:0,source:"",traits:"Illustrative golden rounded trailing leaves; select a non-invasive cultivar.",stemCount:18},sedge:{ids:["compact ornamental sedge"],bloom:"none",leaf:"strap",leafLength:9,leafWidth:.045,habit:"sedge",bloomRadius:0,source:"carex",traits:"Fine flexible arching blades in a dense tuft.",stemCount:36},"blue fescue":{ids:["blue fescue"],bloom:"none",leaf:"strap",leafLength:6,leafWidth:.009,habit:"fescue",bloomRadius:0,source:"festuca-glauca",traits:"Compact pincushion of very fine blue-gray needlelike blades.",stemCount:48},"blue oat grass":{ids:["blue oat grass"],bloom:"none",leaf:"strap",leafLength:12,leafWidth:.015,habit:"oatgrass",bloomRadius:0,source:"helictotrichon-sempervirens/common-name/blue-oats-grass",traits:"Upright-to-arching blue-green blades with airy flowering stems.",stemCount:37},"spike plant":{ids:["spike plant"],bloom:"none",leaf:"strap",leafLength:14,leafWidth:.04,habit:"spikegrass",bloomRadius:0,source:"cordyline-australis",traits:"Tall fountain of long pointed strap leaves radiating from a central stem.",stemCount:20},canna:{ids:["dwarf canna"],bloom:"canna",leaf:"oval",leafLength:9.5,leafWidth:.37,habit:"canna",bloomRadius:1.35,source:"canna-indica/common-name/canna",traits:"Bold upright elliptical leaves and large asymmetric flowers above thick stems.",stemCount:5},kale:{ids:["ornamental kale"],bloom:"none",leaf:"ruffled",leafLength:5.1,leafWidth:.8,habit:"kale",bloomRadius:0,source:"brassica-oleracea-ornamental-kale-group/common-name/ornamental-kale",traits:"Wide rosette of overlapping ruffled green leaves with a contrasting coloured center.",stemCount:21},heather:{ids:["compact heather"],bloom:"heather",leaf:"smalloval",leafLength:.26,leafWidth:.33,habit:"heather",bloomRadius:.13,source:"calluna-vulgaris/common-name/heather",traits:"Fine upright woody branchlets with minute bell-shaped flowers and tiny foliage.",stemCount:19},spirea:{ids:["dwarf spirea"],bloom:"spirea",leaf:"serrated",leafLength:1.5,leafWidth:.36,habit:"shrub",bloomRadius:.18,source:"spiraea-japonica",traits:"Fine compact branches, tooth-edged leaves and flat clusters of tiny flowers."},juniper:{ids:["dwarf juniper"],bloom:"none",leaf:"needle",leafLength:.48,leafWidth:.1,habit:"juniper",bloomRadius:0,source:"juniperus-squamata-blue-star",traits:"Low densely branched evergreen with short blue-green needlelike leaves."},maple:{ids:["Dwarf red Japanese maple","Dwarf green Japanese maple"],bloom:"none",leaf:"maple",leafLength:2.5,leafWidth:.8,habit:"tree",bloomRadius:0,source:"",traits:"Fine branching and distinctive palmately lobed leaves.",sourceURL:"https://www.rhs.org.uk/plants/acer/japanese-maples"},spruce:{ids:["Dwarf Alberta spruce"],bloom:"none",leaf:"needle",leafLength:.64,leafWidth:.08,habit:"tree",bloomRadius:0,source:"",traits:"Dense conical silhouette with short needles on horizontal branches.",sourceURL:"https://www.rhs.org.uk/plants/types/trees/container-growing"},pine:{ids:["Dwarf mugo pine"],bloom:"none",leaf:"needle",leafLength:1.5,leafWidth:.08,habit:"tree",bloomRadius:0,source:"",traits:"Broad compact habit with longer paired needles.",sourceURL:"https://www.rhs.org.uk/plants/types/trees/container-growing"},olive:{ids:["Compact olive tree"],bloom:"none",leaf:"narrow",leafLength:1.9,leafWidth:.28,habit:"tree",bloomRadius:0,source:"",traits:"Grey-green, slender opposite leaves and a spreading woody crown.",sourceURL:"https://www.rhs.org.uk/plants/types/trees/container-growing"},citrus:{ids:["Dwarf citrus tree"],bloom:"citrus",leaf:"oval",leafLength:2.9,leafWidth:.52,habit:"tree",bloomRadius:.6,source:"",traits:"Rounded crown with glossy leaves and wax-white blossom.",sourceURL:"https://www.rhs.org.uk/plants/types/trees/container-growing"},apple:{ids:["Dwarf patio apple tree"],bloom:"apple",leaf:"serrated",leafLength:2.5,leafWidth:.52,habit:"tree",bloomRadius:.58,source:"",traits:"Branched crown of serrated leaves and five-petalled pink-white blossom.",sourceURL:"https://www.rhs.org.uk/plants/types/trees/container-growing"},"purple fountain grass":{ids:["purple fountain grass"],bloom:"none",leaf:"strap",leafLength:17,leafWidth:.027,habit:"fountaingrass",bloomRadius:0,sourceURL:"https://www.provenwinners.com/plants/pennisetum/graceful-grasses-purple-fountain-grass-pennisetum-setaceum-rubrum",traits:"Arching burgundy blades and long, soft rose-brown bottlebrush plumes, curving outward over the clump.",stemCount:47}},pd=Object.entries(Cv).flatMap(([i,e])=>e.ids.map(t=>({key:i,alias:t.toLowerCase(),data:e}))).sort((i,e)=>e.alias.length-i.alias.length);for(let i of En){let e=(i.family||"").toLowerCase(),t=i.id.toLowerCase(),n=pd.find(s=>e===s.alias)||pd.find(s=>t.startsWith(s.alias));if(!n)throw new Error("Missing botanical profile for "+i.id);i.visual={...n.data,key:n.key},i.visual.key==="hosta"&&(i.visual.source="hosta",i.height=6,i.visual.leafLength=3.6,i.visual.traits="Low, ribbed and gently cupped leaves in a miniature hosta rosette."),i.visual.key==="african daisy"&&(i.visual.sourceURL="https://www.rhs.org.uk/plants/46928/osteospermum-ecklonis/details"),i.visual.key==="licorice"&&(i.visual.sourceURL="https://www.rhs.org.uk/plants/8527/helichrysum-petiolare/details"),i.visual.key==="fern"&&(i.visual.source="nephrolepis-exaltata"),i.visual.key==="spruce"&&(i.visual.sourceURL="https://plants.ces.ncsu.edu/plants/picea-laxa-conica/"),i.visual.key==="pine"&&(i.visual.sourceURL="https://plants.ces.ncsu.edu/plants/pinus-mugo-compacta/"),i.visual.key==="olive"&&(i.visual.sourceURL="https://plants.ces.ncsu.edu/plants/olea-europaea/"),i.visual.key==="citrus"&&(i.visual.sourceURL="https://plants.ces.ncsu.edu/plants/citrus/common-name/citrus/"),i.visual.key==="apple"&&(i.visual.sourceURL="https://www.rhs.org.uk/plants/60558/malus-domestica-f/details"),i.visual.key==="marigold"&&(i.visual.bloomRadius=1.06,i.visual.stemCount=11,i.visual.traits="Rounded double flower heads with many individually cupped, crinkled ray florets and divided foliage."),i.visual.key==="zinnia"&&(i.visual.bloomRadius=1.47,i.visual.traits="Representative double to semi-double bedding zinnia: overlapping tiers of separate rounded ray florets, subtly raised centre and paired broad leaves."),i.visual.key==="dahlia"&&(i.visual.traits="Representative decorative double dahlia, rows of incurved, pointed petals forming a rounded deep flower head."),i.visual.key==="tuberous begonia"&&(i.visual.traits="Representative double tuberous begonia: layered, cupped, rose-like petals with scalloped edges."),i.visual.key==="geranium"&&(i.visual.stemCount=7,i.visual.leafLength=3.65),i.visual.key==="petunia"&&(i.visual.stemCount=16,i.visual.bloomRadius=1.48),i.id==="viola"&&(i.visual.bloomRadius=.64,i.visual.traits="Small, five-petalled violet blooms above a low mound of rounded toothed foliage."),["sweetpurple","sweetvine2"].includes(i.id)&&(i.visual.leaf="maple",i.visual.leafWidth=.8,i.visual.traits="Deep purple, palmately lobed ornamental sweet potato leaves on trailing stems."),i.visual.key==="juniper"&&(i.height=13.5,i.visual.traits="Dense low-growing blue-green conifer shrub, with short needlelike foliage."),i.visual.key==="dichondra"&&(i.height=4,i.visual.leafLength=.88),i.visual.key==="forest grass"&&(i.visual.stemCount=40),i.visual.key==="torenia"&&(i.lifecycle="annual"),i.id.startsWith("canna")&&i.family==="dwarf canna"&&(i.name=i.name.replace("dwarf canna","dwarf canna lily"),i.notes+=" Canna lily. Broad tropical foliage and showy blooms."),i.id.startsWith("vista")&&(i.visual.stemCount=23,i.visual.bloomRadius=1.52,i.visual.traits="Dense, vigorous mound of fused five-lobed trumpet flowers; long flower-covered trailing stems."),i.id==="sunpatiensmagenta"&&(i.visual.stemCount=23,i.visual.habit="spreading",i.visual.bloomRadius=1.32,i.visual.traits="Broad flat magenta blossoms above glossy elongated, toothed dark-green leaves."),i.id==="sweetmargarita"&&(i.visual.leaf="heart",i.visual.leafLength=4.3,i.visual.traits="Large, bright chartreuse heart-shaped foliage on long, vigorous cascading stems."),i.id==="sweettricolor"&&(i.visual.leaf="sweetpotatotri",i.visual.leafLength=3.4,i.visual.traits="Lobed green leaves with cream margins and irregular rose-pink accents along trailing stems."),i.id==="cherrydrop"&&(i.visual.leaf="coleus",i.visual.leafLength=3,i.visual.habit="foliagetrail",i.visual.traits="Scalloped green leaves with cherry-red veins and a red and golden-yellow centre; mounds and trails."),i.photoRef=i.cultivarRef||i.visual.sourceURL||(i.visual.source?"https://plants.ces.ncsu.edu/plants/"+i.visual.source+"/":"https://plants.ces.ncsu.edu/"),i.spill&&(i.spill={...i.spill,leaf:i.visual.leaf==="narrow"?"oval":i.visual.leaf},i.id==="sweetmargarita"||i.id==="sweettricolor"||i.id==="cherrydrop"||i.id.startsWith("vista")||(i.visual.key==="dichondra"?i.spill.leaves=.43:i.visual.key==="petunia"?i.spill.leaves=1.04:i.visual.key==="sweet potato vine"?i.spill.leaves=1.4:i.visual.key==="lobelia"||i.visual.key==="bacopa"?i.spill.leaves=.4:i.visual.key==="fuchsia"&&(i.spill.leaves=.87)))}var ws=Object.fromEntries(En.map(i=>[i.id,i])),hn={all:[{id:"warm",name:"Warm welcome",light:"sun",slots:["marigold","geranium","marigold","geranium","marigold","geranium","marigold","geranium","marigold","geranium","marigold","geranium","marigold","geranium","marigold"]},{id:"cool",name:"Colour contrast",light:"sun",slots:["petunia","geranium","petunia","geranium","petunia","geranium","petunia","geranium","petunia","geranium","petunia","geranium","petunia","geranium","petunia"]},{id:"grass",name:"Floral & grasses",light:"sun",slots:["grass","geranium","grass","geranium","grass","marigold","petunia","geranium","petunia","marigold","petunia","marigold","petunia","marigold","petunia"]}],pnw:[{id:"coastal",name:"Coastal summer",light:"part",slots:["snapdragon","petuniawhite","snapdragon","petuniapink","snapdragon","lobelia","petunia","petuniapink","petunia","lobelia","bacopa","lobelia","bacopa","lobelia","bacopa"]},{id:"pnwcool",name:"Spring & fall",light:"sun",slots:["snapdragon","pansy","snapwhite","pansy","snapdragon","viola","pansy","viola","pansy","viola","alyssum","pansy","alyssum","pansy","alyssum"]},{id:"pnwshade",name:"Woodland colours",light:"shade",slots:["forestgrass","coleus","forestgrass","coleuslime","forestgrass","begonia","coleuslime","begoniawhite","coleus","begonia","impatiens","begoniawhite","impatiens","begoniawhite","impatiens"]}],prairie:[{id:"prairiesummer",name:"Prairie summer",light:"sun",slots:["millet","zinnia","millet","zinnia","millet","marigold","petunia","marigold","petunia","marigold","calibrachoa","petuniapink","calibrayellow","petuniapink","calibrachoa"]},{id:"prairiecool",name:"Cool-season colour",light:"sun",slots:["snapwhite","viola","snapdragon","viola","snapwhite","pansy","viola","pansy","viola","pansy","alyssum","pansy","alyssum","pansy","alyssum"]},{id:"prairieshade",name:"Sheltered patio",light:"shade",slots:["coleus","begonia","coleuslime","begonia","coleus","impatiens","begoniawhite","impatiens","begoniawhite","impatiens","begonia","begoniawhite","begonia","begoniawhite","begonia"]}],greatlakes:[{id:"lakes",name:"Lakeside summer",light:"sun",slots:["salvia","zinnia","salvia","zinnia","salvia","petunia","marigold","zinniaorange","marigold","petunia","calibrachoa","petuniawhite","calibrayellow","petuniawhite","calibrachoa"]},{id:"lakespatio",name:"Colour in shade",light:"shade",slots:["coleus","begonia","coleuslime","begonia","coleus","impatiens","begoniawhite","impatiens","begoniawhite","impatiens","begonia","impatiens","begonia","impatiens","begonia"]},{id:"lakescool",name:"Spring & fall",light:"part",slots:["snapdragon","viola","snapwhite","viola","snapdragon","pansy","viola","pansy","viola","pansy","alyssum","viola","alyssum","viola","alyssum"]}],southeast:[{id:"southeastsun",name:"Southern sunshine",light:"sun",slots:["angelonia","celosiayellow","angeloniawhite","celosiayellow","angelonia","zinnia","zinniaorange","celosia","zinniaorange","zinnia","scaevola","petuniawhite","scaevola","petuniawhite","scaevola"]},{id:"southeastshade",name:"Shaded veranda",light:"shade",slots:["coleus","coleuslime","coleus","coleuslime","coleus","begonia","impatiens","begoniawhite","impatiens","begonia","torenia","begoniawhite","torenia","begoniawhite","torenia"]},{id:"southeastpart",name:"Soft summer colour",light:"part",slots:["coleuslime","begonia","coleus","begonia","coleuslime","scaevola","begoniawhite","torenia","begoniawhite","scaevola","torenia","scaevola","torenia","scaevola","torenia"]}],southwest:[{id:"desert",name:"Desert sunset",light:"sun",slots:["angelonia","celosiayellow","angeloniawhite","celosiayellow","angelonia","marigoldorange","zinnia","marigold","zinnia","marigoldorange","scaevola","calibrayellow","scaevola","calibrayellow","scaevola"]},{id:"desertcool",name:"Mild-winter colour",light:"sun",slots:["snapdragon","viola","snapwhite","viola","snapdragon","pansy","viola","pansy","viola","pansy","viola","pansy","viola","pansy","viola"]},{id:"desertshade",name:"Afternoon shade",light:"shade",slots:["coleus","begonia","coleuslime","begonia","coleus","impatiens","begoniawhite","impatiens","begoniawhite","impatiens","torenia","begonia","torenia","begonia","torenia"]}]};hn.all.push({id:"allpart",name:"Soft afternoon colour",light:"part",slots:["geranium","petuniapink","geranium","petuniapink","geranium","petuniawhite","begonia","petunia","begonia","petuniawhite","petuniapink","begoniawhite","petuniapink","begoniawhite","petuniapink"]},{id:"allshade",name:"Colour for shade",light:"shade",slots:["coleus","begonia","coleuslime","begonia","coleus","impatiens","begoniawhite","impatiens","begoniawhite","impatiens","begonia","begoniawhite","begonia","begoniawhite","begonia"]});hn.prairie.push({id:"prairiepart",name:"Sheltered summer",light:"part",slots:["geranium","petuniapink","geranium","petuniapink","geranium","petuniawhite","begonia","petunia","begonia","petuniawhite","bacopa","begoniawhite","bacopa","begoniawhite","bacopa"]});hn.southwest.push({id:"desertpart",name:"Afternoon colour",light:"part",slots:["coleus","geranium","coleuslime","geranium","coleus","scaevola","begonia","torenia","begonia","scaevola","torenia","scaevola","torenia","scaevola","torenia"]});hn.all.push({id:"waterfall",name:"Petunia waterfall",light:"sun",slots:["trailpetpurple","trailpetwhite","trailpetpink","trailpetwhite","trailpetpurple","petuniared","petunialavender","petuniayellow","petunialavender","petuniared","trailpetpink","trailpetpurple","dichondra","trailpetpurple","trailpetpink"]},{id:"foliagecascade",name:"Foliage cascade",light:"part",slots:["sweetlime","sweetpurple","trailcoleus","sweetpurple","sweetlime","sweetlime","coleuslime","coleus","coleuslime","sweetlime","sweetlime","sweetpurple","trailcoleus","sweetpurple","sweetlime"]});hn.pnw.push({id:"pnwspill",name:"Coastal cascade",light:"part",slots:["snapdragon","petuniablue","snapwhite","petuniapink","snapdragon","petuniapicotee","begoniawhite","petuniapink","begoniawhite","petuniapicotee","trailpetpurple","bacopa","variegatedivy","bacopa","trailpetpurple"]},{id:"pnwformal",name:"Evergreen & white",light:"part",slots:["bacopa",null,null,null,"bacopa","trailpetwhite",null,"boxwood",null,"trailpetwhite","dichondra",null,null,null,"dichondra"]});hn.prairie.push({id:"prairiespill",name:"Prairie waterfall",light:"sun",slots:["salvia","zinnia","millet","zinnia","salvia","petuniapicotee","marigold","petuniayellow","marigold","petuniapicotee","trailpetpurple","sweetlime","trailpetpink","sweetlime","trailpetpurple"]},{id:"prairieshrub",name:"Golden specimen",light:"sun",slots:["calibrayellow",null,null,null,"calibrayellow","petuniawhite",null,"potentilla",null,"petuniawhite","dichondra",null,null,null,"dichondra"]});hn.greatlakes.push({id:"lakecascade",name:"Lakeside cascade",light:"sun",slots:["salvia","geraniumred","salvia","geraniumred","salvia","petuniablue","petuniapink","petuniawhite","petuniapink","petuniablue","trailpetpink","sweetpurple","trailpetwhite","sweetpurple","trailpetpink"]},{id:"lakeformal",name:"White shrub & vines",light:"part",slots:["bacopa",null,null,null,"bacopa","begoniawhite",null,"hydrangea",null,"begoniawhite","trailcoleus",null,null,null,"trailcoleus"]});hn.southeast.push({id:"southernspill",name:"Southern spillers",light:"sun",slots:["angelonia","celosiayellow","angeloniawhite","celosia","angelonia","zinnia","petuniasalmon","zinniaorange","petuniasalmon","zinnia","trailpetmagenta","sweetlime","calibraorange","sweetlime","trailpetmagenta"]});hn.southwest.push({id:"desertspill",name:"Sunset waterfall",light:"sun",slots:["angelonia","celosia","angeloniawhite","celosia","angelonia","zinniaorange","marigold","petuniayellow","marigold","zinniaorange","trailpetred","calibraorange","dichondra","calibraorange","trailpetred"]});var Pv=[{id:"tropicalpink",name:"Tropical pink & lime",light:"sun",slots:["sweetmargarita","vistajazzberry","canna3","vistabubblegum","sweetmargarita","vistabubblegum",null,null,null,"vistabubblegum","sweetmargarita","vistajazzberry","vistabubblegum","vistajazzberry","sweetmargarita"],largeOnly:!0},{id:"plumeandpink",name:"Burgundy plumes & magenta",light:"sun",slots:["sweettricolor","sunpatiensmagenta","fountainrubrum","sunpatiensmagenta","sweettricolor","sunpatiensmagenta",null,null,null,"sunpatiensmagenta","sweettricolor","sunpatiensmagenta","sunpatiensmagenta","sunpatiensmagenta","sweettricolor"],largeOnly:!0},{id:"cherryandlime",name:"Cherry foliage & lime",light:"sun",slots:["sweetmargarita","cherrydrop","fountainrubrum","cherrydrop","sweetmargarita","cherrydrop",null,null,null,"cherrydrop","sweetmargarita","cherrydrop","sweetmargarita","cherrydrop","sweetmargarita"],largeOnly:!0}];for(let i of jc)for(let e of Pv)hn[i.id].push({...e,id:e.id+"-"+i.id});var Ha=[["Black","#21252e"],["Grey","#929dbd"],["Dark Green","#2e4744"],["Lime Green","#01a14b"],["Dark Blue","#0a2c5c"],["Recycle Blue","#1487d8"],["Teal","#25bfbd"],["Red","#910a1e"],["Orange","#b92f15"],["Dark Brown","#563e37"],["Tan","#ac6645"],["Magenta","#b136a0"],["Greystone","#9c9b96","greystone"],["Sandstone","#a48a70","sandstone"],["Millstone","#736b6d","millstone"],["Greenstone","#3d8274","greenstone"],["Bluestone","#3067a7","bluestone"]].map(([i,e,t])=>({name:i,hex:e,stone:t,value:parseInt(e.slice(1),16)})),p_=Ha.findIndex(i=>i.name==="Millstone"),Iv=i=>"https://static.wixstatic.com/3d/d478b2_"+i+".glb";function Yt(i,e,t,n,s,r,a,o,l,c,u,h,d,f,g={}){return{id:i,name:e,dims:t,url:n.startsWith("http")?n:Iv(n),w:s,d:r,h:a,soil:o,innerW:l,innerD:c,shape:u,rows:h,dx:d,dz:f,...g}}var Lv=[Yt("rect54","54\u2033 Rectangular","54\u2033 \xD7 26\u2033 \xD7 21\u2033","https://swrl-drop.github.io/swrl-ar/planter-3d/planter-54in-rectangular-uv.glb",54,26,21,19.5,49.8,21.1,"rect",[5,5,5],9.5,6.6,{corner:.75,slug:"54-inch-rectangular"}),Yt("flat48","48\u2033 Flat End","48\u2033 \xD7 20\u2033 \xD7 23\u2033","f9620b16350e448bb56b1cf4905aa43d",48,20,23,21,43.77,16.29,"rect",[5,5],8.1,6.6,{corner:1.4,slug:"48-inch-flat-end"}),Yt("round48","48\u2033 Round End","48\u2033 \xD7 20\u2033 \xD7 23\u2033","ebe0de07920641e1b931f7d442f829f7",48,20,23,21,44.37,16.37,"capsule",[5,5],8,6.6,{slug:"48-inch-round-end"}),Yt("divider48","48\u2033 Divider","48.7\u2033 \xD7 17.8\u2033 \xD7 22\u2033","https://swrl-drop.github.io/swrl-ar-barriers/barrier-test-roadside-686.glb",48.85,17.75,29.7579,27.7579,46.5,9.55,"rect",[5],9,0,{corner:1,centerZ:8.835,contourOffsetZ:6.61,rotation:Math.PI/2,barrier:!0,slug:"48-inch-divider"}),Yt("round30","30\u2033 Round","30\u2033 dia. \xD7 20\u2033 H","c06ea221bce54d1dac9b78c4ad2d7524",30,30,20.31,18.31,27.82,27.82,"round",[2,3,2],8.7,7.5,{slug:"30-inch-round"}),Yt("round36","36\u2033 Round","36\u2033 dia. \xD7 24\u2033 H","c06d91d5ecb241f2a9a52f314aec84be",35.75,35.75,23.95,21.95,33.15,33.15,"round",[2,4,4,2],7.6,6.8,{slug:"36-inch-round"}),Yt("round42","42\u2033 Round","42\u2033 dia. \xD7 30\u2033 H","b1c8eb67a94c42e7a77832f1c2b3cb88",42,42,30.13,28.13,38.78,38.78,"round",[2,3,3,3,2],8.8,7.3,{slug:"42-inch-round",positions:[[-8,-14.5],[8,-14.5],[-15.3,-6],[0,-8.8],[15.3,-6],[-8.8,0],[0,0],[8.8,0],[-15.3,6],[0,8.8],[15.3,6],[-8,14.5],[8,14.5]]}),Yt("square34","34\u2033 Square","34\u2033 \xD7 34\u2033 \xD7 26\u2033","95c20f71eed74346b44763d4f4898be1",34,34,26.66,24.66,29.56,29.56,"rect",[3,3,3,3],9.4,6.7,{corner:1.1,slug:"34%22-square"}),Yt("conical33","33\u2033 Conical","33\u2033 dia. \xD7 24\u2033 H","b6b15a693d334dbab917761131763671",33.99,33.99,23.43,21.43,26.75,26.75,"round",[3,3,3],7.6,7.3,{slug:"33-inch-conical"}),Yt("bowl36","36\u2033 Bowl","36\u2033 dia. \xD7 23.6\u2033 H","6eee8f1a79d24da9aadb96bf31270114",35.99,35.99,23.6,21.6,33.31,33.31,"round",[2,4,4,2],7.6,6.8,{slug:"36-inch-bowl-planter"}),Yt("square20","20\u2033 Square","20\u2033 \xD7 20\u2033 \xD7 23\u2033","6020def40ab045a9a6544c04b3783372",19.6,19.6,23,21,15.64,15.64,"rect",[2,2],7.6,7,{corner:1.1,slug:"20-inch-square",small:!0}),Yt("sconce","Sconce","24\u2033 D \xD7 13\u2033 W \xD7 16.25\u2033 H","2d31b046389d4983b20bfbc2e5d4984e",26.73,14.39,16.71,13.71,21.93,10.92,"sconce",[3],7,0,{centerZ:-.9,small:!0,slug:"sconce"}),Yt("basket20","20\u2033 Hanging Basket","20\u2033 dia. \xD7 9\u2033 H","75ae2f5290f04922982c3d59d2f38dd0",19.99,19.99,9.5,7.5,16.78,16.78,"round",[2,2],7.3,6.7,{small:!0,basket:!0,hardware:!0,hardwareFrom:"basket24",slug:"20-inch-hanging-basket"}),Yt("basket24","24\u2033 Hanging Basket","24\u2033 dia. \xD7 12\u2033 H","5b055ae8a1804c47942db9e92c7eb5ea",23.99,24,13.25,11.25,20.85,20.85,"round",[2,1,2],10,6.5,{small:!0,basket:!0,hardware:!0,slug:"24-inch-hanging-basket"})];for(let i of jc){let e=["trailpetpurple","trailpetpink","trailpetwhite","trailpetred","trailpetmagenta"];hn[i.id].push({id:"around-"+i.id,name:"360\xB0 flower cascade",light:"sun",slots:Array.from({length:15},(t,n)=>e[(n+Math.floor(n/5))%e.length])})}for(let i of jc){let e=[["treemaplered","Red maple & foliage","part",["heuchera1","hosta1","bacopa"]],["treespruce","Evergreen & seasonal colour","sun",["pansy","viola","petuniawhite"]],["treeolive","Mediterranean container","sun",["dichondra","lavender1","calibrayellow"]]];for(let[t,n,s,r]of e)(i.id==="all"||ws[t].regions.includes(i.id))&&hn[i.id].push({id:"tree-"+t+"-"+i.id,name:n,light:s,tree:t,edge:r,slots:[]})}var Ms=Object.fromEntries(Lv.map(i=>[i.id,i]));function Va(i){return i.positions?i.positions.map(e=>[...e]):i.rows.flatMap((e,t)=>Array.from({length:e},(n,s)=>[(s-(e-1)/2)*i.dx+(i.centerX||0),(t-(i.rows.length-1)/2)*i.dz+(i.centerZ||0)]))}var md={flat48:[[6.918,5.378],[7.799,5.046],[8.501,5.115],[9.035,5.378],[9.571,6.085],[9.828,7.658],[10.46,8.127],[21.398,8.147],[21.727,8.023],[21.886,7.591],[21.57,4.549],[21.393,.119],[21.57,-4.549],[21.886,-7.591],[21.629,-8.091],[-21.398,-8.147],[-21.86,-7.828],[-21.393,-.119],[-21.57,4.549],[-21.886,7.591],[-21.629,8.091],[5.385,8.142],[5.849,7.998],[6.124,7.659],[6.364,6.137]],round48:[[7.215,5.366],[6.428,6.105],[6.175,7.508],[5.61,8.183],[-14.1,8.183],[-16.44,7.836],[-17.906,7.231],[-19.241,6.337],[-20.337,5.241],[-21.231,3.906],[-21.836,2.44],[-22.143,.907],[-22.143,-.907],[-21.861,-2.349],[-20.815,-4.599],[-19.241,-6.337],[-17.175,-7.575],[-14.907,-8.143],[14.1,-8.183],[16.44,-7.836],[17.906,-7.231],[19.787,-5.843],[20.815,-4.599],[21.821,-2.489],[22.143,-.907],[22.143,.907],[21.575,3.175],[20.815,4.599],[19.787,5.843],[18.467,6.895],[16.489,7.821],[14.907,8.143],[10.268,8.183],[9.789,7.696],[9.53,6.291],[9.106,5.653],[8.103,5.223]],divider48:[[-22.511,6.967],[22.512,6.967],[23.117,6.502],[23.25,6.002],[23.203,-1.812],[22.917,-2.28],[22.243,-2.548],[-18.505,-2.527],[-19.017,-2.254],[-23.152,2.013],[-23.25,6.002],[-22.959,6.709]],round30:[[-11.564,-7.679],[-12.946,-5.092],[-13.672,-2.567],[-13.911,.05],[-13.653,2.666],[-12.778,5.486],[-11.271,8.153],[-9.537,10.127],[-7.463,11.74],[-5.123,12.934],[-2.592,13.668],[.017,13.911],[2.738,13.635],[5.858,12.616],[8.176,11.254],[10.179,9.482],[11.729,7.479],[12.921,5.153],[13.66,2.632],[13.911,.017],[13.652,-2.666],[12.585,-5.927],[11.246,-8.188],[9.506,-10.157],[7.427,-11.763],[5.093,-12.945],[2.592,-13.667],[0,-13.911],[-2.674,-13.651],[-5.093,-12.945],[-7.26,-11.865],[-9.54,-10.081]],round36:[[13.413,9.743],[10.981,12.419],[8.972,13.939],[5.88,15.501],[2.396,16.405],[0,16.579],[-3.578,16.188],[-6.573,15.21],[-9.086,13.867],[-11.769,11.675],[-13.413,9.743],[-15.153,6.725],[-16.244,3.316],[-16.577,-.268],[-16.303,-2.972],[-15.406,-6.129],[-13.72,-9.309],[-11.388,-12.051],[-8.942,-13.952],[-6.375,-15.306],[-2.931,-16.319],[.533,-16.571],[4.097,-16.066],[6.499,-15.252],[9.528,-13.57],[12.231,-11.194],[14.359,-8.291],[15.764,-5.125],[16.365,-2.66],[16.566,.379],[16.244,3.316],[15.153,6.725]],round42:[[-17.623,8.097],[-18.84,4.607],[-19.372,.901],[-19.199,-2.748],[-18.331,-6.335],[-16.797,-9.698],[-14.652,-12.708],[-11.975,-15.257],[-8.864,-17.251],[-5.147,-18.693],[-3.023,-19.158],[-.666,-19.383],[3.023,-19.158],[6.603,-18.236],[9.928,-16.661],[12.919,-14.466],[15.43,-11.751],[17.379,-8.61],[18.697,-5.157],[19.199,-2.748],[19.365,-.9],[19.372,.949],[19.11,3.309],[18.137,6.869],[16.505,10.185],[14.273,13.131],[11.523,15.601],[8.342,17.509],[4.883,18.771],[1.233,19.356],[-2.461,19.238],[-6.066,18.422],[-9.451,16.937],[-12.49,14.838],[-15.177,12.068],[-16.505,10.185]],square34:[[14.605,14.724],[14.74,14.532],[14.78,7.495],[14.709,-14.709],[-14.709,-14.709],[-14.709,14.709]],conical33:[[5.119,12.362],[7.436,11.125],[9.38,9.544],[10.997,7.623],[12.219,5.453],[13.015,3.103],[13.365,.606],[13.119,-2.605],[12.379,-5.069],[11.228,-7.271],[9.67,-9.241],[7.789,-10.873],[5.104,-12.357],[2.487,-13.141],[0,-13.374],[-2.487,-13.141],[-4.874,-12.455],[-7.09,-11.341],[-9.093,-9.809],[-10.748,-7.962],[-12.359,-5.115],[-13.102,-2.7],[-13.377,-.196],[-13.184,2.279],[-12.525,4.705],[-10.997,7.623],[-9.38,9.544],[-7.453,11.114],[-5.227,12.319],[-3.006,13.04],[-.433,13.376],[2.156,13.208]],bowl36:[[-10.421,-11.657],[-10.966,-11.923],[-10.577,-12.876],[-8.241,-14.479],[-6.018,-15.535],[-2.454,-16.478],[1.23,-16.615],[4.811,-15.949],[7.206,-15.019],[10.284,-13.107],[12.915,-10.524],[14.913,-7.426],[16.182,-3.964],[16.656,-.331],[16.521,2.149],[15.644,5.73],[14.629,7.972],[13.25,10.096],[10.761,12.718],[8.716,14.196],[5.44,15.747],[1.843,16.558],[-.616,16.649],[-4.262,16.106],[-7.646,14.8],[-9.793,13.478],[-12.517,10.994],[-14.629,7.972],[-15.657,5.69],[-16.521,2.149],[-16.589,-1.537],[-15.845,-5.148],[-14.324,-8.507],[-12.876,-10.578],[-12.396,-10.88],[-11.911,-10.961],[-11.492,-10.093],[-11.074,-9.771],[-10.564,-9.707],[-10.088,-9.905],[-9.775,-10.313],[-9.706,-10.823],[-9.969,-11.382]],square20:[[-5.516,-5.516],[-6.108,-5.207],[-6.729,-5.123],[-7.004,-5.247],[-7.488,-4.004],[-7.452,2.36],[-7.819,7.131],[-7.568,7.645],[-7.039,7.82],[-2.512,7.458],[.84,7.411],[7.131,7.819],[7.645,7.568],[7.82,7.039],[7.458,2.512],[7.411,-.84],[7.819,-7.131],[7.568,-7.645],[7.039,-7.82],[2.36,-7.452],[-4.004,-7.488],[-5.247,-7.004],[-5.121,-6.79],[-5.198,-6.16]],sconce:[[7.023,-6.118],[10.642,-6.118],[10.935,-5.941],[10.543,-3.134],[9.916,-1.485],[9.147,-.112],[7.373,1.956],[5.208,3.488],[2.668,4.474],[.036,4.802],[-2.001,4.619],[-3.969,4.06],[-5.737,3.183],[-7.374,1.956],[-8.753,.446],[-10.085,-1.849],[-10.712,-3.796],[-10.964,-5.805],[-10.642,-6.118]],basket20:[[-7.306,-4.13],[-7.972,-2.619],[-8.355,-.765],[-8.331,1.007],[-8.029,2.441],[-7.378,3.995],[-6.473,5.338],[-5.446,6.382],[-4.09,7.326],[-2.575,7.985],[-1.146,8.311],[.504,8.375],[2.136,8.114],[3.684,7.537],[4.94,6.782],[6.173,5.683],[7.296,4.145],[8.001,2.531],[8.342,.914],[8.36,-.738],[8.052,-2.361],[7.521,-3.726],[6.646,-5.127],[5.653,-6.205],[4.274,-7.223],[2.851,-7.895],[1.234,-8.302],[-.186,-8.393],[-2.22,-8.093],[-3.763,-7.503],[-5.174,-6.609],[-6.356,-5.482]],basket24:[[5.763,-8.688],[4.155,-9.565],[2.354,-10.16],[.06,-10.428],[-2.221,-10.188],[-4.133,-9.574],[-5.93,-8.578],[-7.48,-7.265],[-8.673,-5.79],[-9.631,-3.999],[-10.223,-2.055],[-10.427,-.17],[-10.262,1.855],[-9.726,3.76],[-8.782,5.618],[-7.24,7.504],[-5.648,8.766],[-3.847,9.693],[-2.022,10.23],[0,10.429],[2.022,10.23],[3.847,9.693],[5.648,8.766],[7.24,7.504],[8.782,5.618],[9.756,3.683],[10.262,1.855],[10.427,-.17],[10.196,-2.188],[9.631,-3.999],[8.673,-5.79],[7.406,-7.34]]},Uv=[3697470,5144647,6591569,3038261,8495198];async function Dv(i,e){if(!e.hardwareFrom)return;let t=c=>c.isMesh&&/chain|metal|hook|hardware/i.test((c.material?.name||"")+" "+(c.name||"")),n=!1;if(i.traverse(c=>{t(c)&&(n=!0)}),n)return;let s=Ms[e.hardwareFrom],r=await new lr().loadAsync(window.STREET_MODELS?.[s.id]||s.url);r.scene.updateMatrixWorld(!0);let a=new Pe().makeScale(e.w/s.w,1,e.d/s.d),o=new Pe().makeTranslation(0,e.h-s.h,0).multiply(a),l=0;if(r.scene.traverse(c=>{if(!t(c)||Array.isArray(c.material))return;let u=new Mt(c.geometry.clone(),c.material.clone());u.name="basket_chain_hardware_"+ ++l,u.geometry.applyMatrix4(o.clone().multiply(c.matrixWorld)),i.add(u)}),!l)throw Error("No original chain meshes found")}var bs=Uv.map(i=>new vn({color:i,roughness:.72,side:kt})),Ht=new vn({color:4945213,roughness:.88}),Vc={};function ve(i){return Vc[i]||(Vc[i]=new vn({color:i,roughness:.67,side:kt})),Vc[i]}var Ui=class{constructor(){this.items=new Map}add(e,t,n){let s=e.clone();if(!s.index){let r=s.attributes.position.count;s.setIndex(Array.from({length:r},(a,o)=>o))}n&&s.applyMatrix4(n),s.userData.arThin=e.type==="BufferGeometry";for(let r of Object.keys(s.attributes))r!=="position"&&r!=="normal"&&s.deleteAttribute(r);s.attributes.normal||s.computeVertexNormals(),this.items.has(t)||this.items.set(t,[]),this.items.get(t).push(s)}make(){let e=new zt;for(let[t,n]of this.items){let s=id(n,!1);if(s){let r=0,a=0,o=[];for(let c of n){let u=c.attributes.position.count,h=c.index.count;c.userData.arThin&&o.push([r,u,a,h]),r+=u,a+=h}s.userData.arThin=o;let l=new Mt(s,t);l.castShadow=!0,l.receiveShadow=!0,e.add(l)}n.forEach(r=>r.dispose())}return e}},Nv=new Aa(1,1,1,7,1),kv=new nr(1,10,7),Ov=new nr(1,6,4);function gt(i,e,t){return new Pe().compose(i,e,t)}function Xe(i,e,t,n,s=Ht){let r=t.clone().sub(e),a=r.length();if(a<.001)return;let o=new Ke().setFromUnitVectors(W(0,1,0),r.normalize());i.add(Nv,s,gt(e.clone().add(t).multiplyScalar(.5),o,W(n,a,n)))}function _t(i,e,t,n,s=new Ke){i.add(Math.max(t.x,t.y,t.z)<.26?Ov:kv,n,gt(e,s,t))}function vs(i,e,t,n,s,r,a,o,l=0){let c=[],u=[],h=Re?5:10,d=Re?4:6,f=W(Math.cos(t),0,Math.sin(t)),g=W(-Math.sin(t),0,Math.cos(t));for(let p=0;p<=h;p++){let m=p/h,x=Math.pow(Math.max(0,Math.sin(Math.PI*m)),.78),v=e.clone().addScaledVector(f,n*m).addScaledVector(g,l*Math.sin(Math.PI*m));v.y+=r*m+a*Math.sin(Math.PI*m);for(let w=0;w<=d;w++){let R=w/d*2-1,T=v.clone().addScaledVector(g,R*s*x);T.y-=Math.pow(Math.abs(R),1.55)*s*.4*x,T.y+=R*s*x*.46*Math.sin(t*3.13+e.y*.71),T.y+=Math.sin(m*Math.PI*2)*s*.13,c.push(T.x,T.y,T.z)}}for(let p=0;p<h;p++)for(let m=0;m<d;m++){let x=p*(d+1)+m,v=x+1,w=x+d+1,R=w+1;u.push(x,w,v,v,w,R)}let y=new mt;y.setAttribute("position",new ot(c,3)),y.setIndex(u),y.computeVertexNormals(),i.add(y,o),y.dispose()}function gd(i,e,t,n,s){let r=[],a=[],o=Re?2:5,l=Re?20:50;for(let u=0;u<=o;u++){let h=e+(t-e)*u/o;for(let d=0;d<=l;d++){let f=d/l*Math.PI*2,g=Math.cos(f*n+s),y=Math.sin(f*n*2+.5),p=i*(.1+.9*Math.pow(h,1.22))*(1+(.1*g+.025*y)*Math.pow(h,3)),m=i*(.03+.63*h-.31*h*h+.047*g*h*h+.022*y*h*h*h);r.push(Math.cos(f)*p,m,Math.sin(f)*p)}}for(let u=0;u<o;u++)for(let h=0;h<l;h++){let d=u*(l+1)+h,f=d+1,g=d+l+1,y=g+1;a.push(d,g,f,f,g,y)}let c=new mt;return c.setAttribute("position",new ot(r,3)),c.setIndex(a),c.computeVertexNormals(),c}var Wc={};function fi(i){if(Wc[i])return Wc[i];let e=new ps,t=["narrow","smalloval","serrated","scalloped","geranium","begonia","peltate","kidney","arrow","heuchera","maple","ruffled","lobedelongated","needle","pinnate","threadleaf","dissected","strap"];if(t.includes(i)){let l=[],c=Re?32:72;for(let u=0;u<c;u++){let h=u/c*Math.PI*2,d=Math.cos(h),f=Math.sin(h),g=1,y,p;i==="geranium"?g=.9+.1*Math.cos(h*7)+.035*Math.cos(h*21):i==="heuchera"?g=.81+.18*Math.cos(h*7)+.048*Math.cos(h*21):i==="maple"?g=.55+.39*Math.pow((1+Math.cos(h*7))/2,2)+.045*Math.cos(h*21):i==="ruffled"?g=.89+.1*Math.sin(h*13)+.055*Math.sin(h*27):i==="serrated"?g=.94+.075*Math.cos(h*23):i==="scalloped"?g=.92+.08*Math.cos(h*11):i==="begonia"?g=.94+.06*Math.cos(h*19):(i==="lobedelongated"||i==="dissected"||i==="pinnate")&&(g=.75+.24*Math.cos(h*13));let m=i==="narrow"||i==="needle"||i==="strap"?.32:i==="lobedelongated"?.74:i==="arrow"?.88:i==="begonia"?.83:i==="smalloval"?.79:1;y=d*g*m,p=f*g,i==="peltate"&&(p*=.88),i==="kidney"&&(p*=.77,f<-.55&&(p+=.28*(1-Math.abs(d)))),(i==="geranium"||i==="heuchera")&&f<-.65&&(p+=.18*(1-Math.abs(d))),i==="arrow"&&(y*=.72+.38*Math.max(0,f),f<-.4&&(p+=.44*(1-Math.abs(d))),f>.6&&(p*=1.28)),i==="begonia"&&(y+=.2*(1-f*.55),p*=1.08),(i==="serrated"||i==="narrow"||i==="smalloval"||i==="needle")&&(y*=.6+.4*Math.pow(1-f*f,.38)),l.push([y,p])}l.forEach(([u,h],d)=>d?e.lineTo(u,h):e.moveTo(u,h)),e.closePath()}else i==="heart"?(e.moveTo(0,-1.04),e.bezierCurveTo(-.64,-.5,-1.12,.26,-.57,.87),e.bezierCurveTo(-.31,1.02,-.07,.86,0,.54),e.bezierCurveTo(.07,.86,.31,1.02,.57,.87),e.bezierCurveTo(1.12,.26,.64,-.5,0,-1.04)):i==="sweetpotatotri"?(e.moveTo(0,-1.12),e.bezierCurveTo(-.24,-.86,-.35,-.5,-.4,-.43),e.quadraticCurveTo(-.65,-.62,-1.04,-.26),e.quadraticCurveTo(-1,.14,-.72,.48),e.quadraticCurveTo(-.54,.87,-.12,.76),e.quadraticCurveTo(0,.49,.12,.76),e.quadraticCurveTo(.54,.87,.72,.48),e.quadraticCurveTo(1,.14,1.04,-.26),e.quadraticCurveTo(.65,-.62,.4,-.43),e.bezierCurveTo(.35,-.5,.24,-.86,0,-1.12)):i==="coleus"?(e.moveTo(0,-1.24),e.bezierCurveTo(-.48,-.94,-.4,-.87,-.63,-.69),e.quadraticCurveTo(-.96,-.59,-.77,-.35),e.quadraticCurveTo(-1.03,-.16,-.84,.02),e.quadraticCurveTo(-1.04,.27,-.73,.4),e.quadraticCurveTo(-.85,.72,-.46,.77),e.quadraticCurveTo(-.4,1,0,.77),e.quadraticCurveTo(.4,1,.46,.77),e.quadraticCurveTo(.85,.72,.73,.4),e.quadraticCurveTo(1.04,.27,.84,.02),e.quadraticCurveTo(1.03,-.16,.77,-.35),e.quadraticCurveTo(.96,-.59,.63,-.69),e.bezierCurveTo(.4,-.87,.48,-.94,0,-1.24)):i==="round"?(e.moveTo(0,-.92),e.bezierCurveTo(-1,-.86,-1,.78,-.22,.91),e.quadraticCurveTo(0,.67,.22,.91),e.bezierCurveTo(1,.78,1,-.86,0,-.92)):(e.moveTo(0,-1),e.bezierCurveTo(-.75,-.5,-.78,.42,0,1),e.bezierCurveTo(.78,.42,.75,-.5,0,-1));let n=e.getSpacedPoints(t.includes(i)?Re?22:42:Re?14:28).slice(0,-1),s=[0,0,.3],r=[],a=n.length;for(let l=1;l<=3;l++){let c=l/3;for(let u=0;u<a;u++){let h=n[u],d=h.x*c,f=h.y*c,g=.3*(1-c*c)+.15*f*f-.16*Math.abs(d)+.055*Math.sin(u/a*6*Math.PI)*c*c;s.push(d,f,g)}}for(let l=0;l<a;l++){let c=(l+1)%a;r.push(0,1+l,1+c);for(let u=1;u<3;u++){let h=1+(u-1)*a+l,d=1+(u-1)*a+c,f=h+a,g=d+a;r.push(h,f,d,d,f,g)}}let o=new mt;return o.setAttribute("position",new ot(s,3)),o.setIndex(r),o.computeVertexNormals(),Wc[i]=o,o}function Fv(i,e,t){let[n,s]=Ga[i],r=tn,a=r.w/2,o=r.d/2,l=r.centerX||0,c=r.centerZ||0,u=n-l,h=s-c,d=[];for(let m=0;m<72;m++){let x=m/72*Math.PI*2,v=Math.cos(x),w=Math.sin(x),R;if(r.shape==="round"){let T=(v/a)**2+(w/o)**2,M=2*(u*v/a**2+h*w/o**2),C=(u/a)**2+(h/o)**2-1;R=(-M+Math.sqrt(Math.max(0,M*M-4*T*C)))/(2*T)}else if(r.shape==="sconce"){if(w<.1)continue;let T=(v/a)**2+(w/o)**2,M=2*(u*v/a**2+h*w/o**2),C=(u/a)**2+(h/o)**2-1;R=(-M+Math.sqrt(Math.max(0,M*M-4*T*C)))/(2*T)}else R=Math.min(v>1e-5?(a-u)/v:v<-1e-5?(-a-u)/v:1/0,w>1e-5?(o-h)/w:w<-1e-5?(-o-h)/w:1/0);Number.isFinite(R)&&R>0&&d.push({a:x,dir:W(v,0,w),side:W(-w,0,v),distance:Math.max(1,R)})}let f=Math.min(...d.map(m=>m.distance)),g=Math.max(6,e.radius*1.15,e.spill.length*.57),y=d.filter(m=>m.distance<=f+g+(r.basket?6:0));if(!y.length)return d.length?d.slice(0,1):[{dir:W(0,0,1),side:W(-1,0,0),distance:Math.max(1,o-h)}];let p=[];for(let m=0;m<t;m++){let x=Math.min(y.length-1,Math.floor((m+.48+(i%3-1)*.14)/t*y.length));p.push(y[x])}return p}function Bv(i,e,t,n){let s=e.spill;if(!s)return;let r=tn,a=e.form==="vine",o=Re?8:12,l=Re?a?6:5:a?10:8,c=Fv(t,e,l),u=Array.from({length:8},()=>new Ui),h=new zt;i.userData.spillGroup=h,i.userData.spillGroups=[];let d=fi(s.leaf),f=a?[e.color,e.color,e.light,e.dark]:["#386b3d","#57864d","#759551","#326938"],g=Math.max(2,r.h-ur+1.9),y=r.basket?s.length:Math.min(s.length,ur-.5);for(let p=0;p<l;p++){let{dir:m,side:x,distance:v}=c[p%c.length],w=v+1.2,R=[.24,.43,.59,.79,.98],T=R[(p*2+t)%R.length],M=y*Math.min(1.04,Math.max(.19,T+(n()-.5)*.17)),C=(n()-.5)*2.55,U=g*(.66+n()*.47),_=(n()-.5)*1.15,b=W(0,.25,0),I=.34+n()*.16,N=.01+n()*.23,F=.54+n()*.22,Z=(n()-.5)*2.15,z=b;for(let q=1;q<=o;q++){let B=q/o,ie=Math.min(1,B/I),j=Math.max(0,(B-I)/(1-I)),te=ie*w+j*(.45+n()*.42)+Math.sin(B*Math.PI)*.35,be=B<=I?Math.sin(ie*Math.PI*.67)*U+.4:Math.sin(Math.PI*.67)*U+.4-M*Math.pow(j,.86+n()*.22),De=C*(.3+Math.sin(B*Math.PI*.76)*1.45)+Math.sin(p*2.2+B*8)*.57+_+Math.sin(j*Math.PI)*Z,X=W(0,be,0).addScaledVector(m,te).addScaledVector(x,De),Q=Math.min(u.length-1,Math.floor((N+F*(q-1)/Math.max(1,o-1))*u.length)),re=u[Q];Xe(re,z,X,.045+(1-B)*.025,Ht);let le=new Ke().setFromUnitVectors(W(0,0,1),W(m.x*(.8+n()*.25),B<I?.7:.15+n()*.25,m.z*(.8+n()*.25)).normalize()),Ie=a||s.length>=11?2:1;for(let xe=0;xe<Ie;xe++){let Be=(q+p+xe)%2?1:-1,Ye=z.clone().lerp(X,.5+xe*.38).addScaledVector(x,Be*(.46+n()*.55)).addScaledVector(m,.18+n()*.45),Ve=m.clone().multiplyScalar(.6+n()*.65).addScaledVector(x,Be*(.3+n()*.9)).add(W(0,B<I?.65+n()*.7:(n()-.5)*1.4,0)).normalize(),L=new Ke().setFromAxisAngle(W(0,0,1),Be*(.25+n()*1.2)),xt=new Ke().setFromUnitVectors(W(0,0,1),Ve).multiply(L),Ee=(s.leaves||.8)*(.69+n()*.57)*(1-B*.22),qe=f[Math.floor(n()*f.length)],Le=gt(Ye,xt,W(Ee*(e.visual.leaf==="narrow"?.54:e.visual.leaf==="serrated"?.76:1),Ee*(s.leaf==="oval"?1.4:1),Ee*1.05));if(Xe(re,z.clone().lerp(X,.52+xe*.31),Ye,.037,ve("#64864a")),re.add(d,ve(["cherrydrop","sweettricolor"].includes(e.id)?e.color:s.variegated?e.light:qe),Le),e.id==="cherrydrop"){let Je=Ye.clone().addScaledVector(Ve,.025);re.add(d,ve(e.light),gt(Je,xt,W(Ee*.64,Ee*.66,Ee*1.06))),re.add(d,ve("#e6bb56"),gt(Je.clone().addScaledVector(Ve,.025),xt,W(Ee*.23,Ee*.3,Ee*1.06)))}else if(e.id==="sweettricolor"){let Je=Ye.clone().addScaledVector(Ve,.027).addScaledVector(x,(n()<.5?-1:1)*Ee*.26);re.add(d,ve(e.light),gt(Je,xt,W(Ee*.41,Ee*.7,Ee*1.05))),re.add(d,ve(e.dark),gt(Je.clone().addScaledVector(Ve,.03).addScaledVector(x,(n()-.5)*.2),xt,W(Ee*.21,Ee*.36,Ee*1.06)))}else if(s.variegated){let Je=Ye.clone().addScaledVector(m,.023).add(W(0,.025,0));re.add(d,ve((qe===e.light,e.color)),gt(Je,xt,W(Ee*.64,Ee*.66,Ee*.7)))}}if(s.flowers&&(q%2===0||q===o||s.length>=11&&B>.48)&&(p+q)%4!==0){let xe=X.clone().addScaledVector(m,.55).addScaledVector(x,(q%2?1:-1)*.45),Be=e.visual.bloomRadius*(.77+n()*.3);Xe(re,X,xe,.047,Ht),["clustertrail","mat"].includes(e.visual.habit)?Qc(re,xe,e,n,e.visual.habit==="mat"?.65:.8,e.visual.habit):Tn(re,xe,Be,e,n,.6,W(m.x,.5,m.z))}z=X}}for(let p=0;p<u.length;p++){let m=u[p].make();m.children.forEach(x=>{x.material=x.material.clone(),x.material.userData.stageOwned=!0}),m.userData.start=.06+p*.103,h.add(m),i.userData.spillGroups.push(m)}i.add(h)}function zv(i,e,t,n,s,r){let a=i.visual.bloom!=="none",o=i.visual.key==="juniper"?[i.dark,i.color,i.light,"#698984"]:["#365b37","#4d783f","#6c9751","#2d4b32"],l=Re?20:36,c=ve("#715b40"),u=fi(i.visual.leaf==="pinnate"?"smalloval":i.visual.leaf),h=Re?110:190,d=i.radius*.9,f=i.height*(i.visual.key==="juniper"?.28:.43),g=i.height*(i.visual.key==="juniper"?.34:.53);for(let y=0;y<h;y++){let p=1-2*(y+.5)/h,m=y*2.399963+r()*.3,x=Math.sqrt(Math.max(0,1-p*p)),v=.77+r()*.24,w=W(Math.cos(m)*x*d*v,g+p*f*v,Math.sin(m)*x*d*v);for(let R=0;R<(Re?3:4);R++){let T=m+R*2.094+r()*.65,M=w.clone().add(W(Math.cos(T)*(.35+r()*.7),(r()-.5)*1.1,Math.sin(T)*(.35+r()*.7))),C=W(Math.cos(T)*.7,.35+r()*.5,Math.sin(T)*.7).normalize(),U=new Ke().setFromUnitVectors(W(0,0,1),C).multiply(new Ke().setFromAxisAngle(W(0,0,1),(r()-.5)*2.6)),_=i.visual.leafLength*.5*(.8+r()*.6);e.add(u,ve(o[Math.floor(r()*o.length)]),gt(M,U,W(_*(i.visual.key==="juniper"?.25:.72),_,_*.62)))}}for(let y=0;y<l;y++){let p=y*2.399+r()*.22,m=i.radius*(.22+.76*Math.sqrt((y+.5)/l))*(.85+r()*.25),x=i.height*(.42+.46*Math.sqrt(Math.max(0,1-(m/i.radius)**2)))*(.9+r()*.13),v=W((r()-.5)*2,0,(r()-.5)*2),w=W(Math.cos(p)*m*.5,x*.48,Math.sin(p)*m*.5),R=W(Math.cos(p)*m,x,Math.sin(p)*m);Xe(e,v,w,.12,c),Xe(e,w,R,.085,c);for(let T=0;T<(Re?5:8);T++){let M=v.clone().lerp(R,.3+T*(.68/(Re?5:8))),C=p+(T%2?1.2:-1.2)+(r()-.5)*1.2,U=i.visual.leafLength*(.85+r()*.4);pi(e,i,M,C,U,ve(o[Math.floor(r()*4)]),r,.2)}if(a&&y%2===0){let T=y%5===0?t:y%3===0?n:s;if(i.visual.key==="hydrangea")for(let M=0;M<(Re?16:30);M++){let C=M/(Re?16:30),U=M*2.399,_=1.7*(1-C)+.16,b=R.clone().add(W(Math.cos(U)*_,.52+C*3.4,Math.sin(U)*_));Tn(T,b,i.visual.bloomRadius*(.8+r()*.26),i,r,.28)}else i.visual.key==="spirea"?Qc(T,R,i,r,1.25,"cluster"):Tn(T,R,i.visual.bloomRadius*(.78+r()*.35),i,r,.45)}}}function Gv(i,e,t,n,s,r){let a=i.height,o=i.radius,l=i.treeKind,c=ve(l==="olive"?"#867b5e":"#795e44"),u=[i.color,i.light,i.dark].map(ve),h=fi(i.visual.leaf),d=l==="conifer"||l==="pine",f=W(0,0,0),g=[];for(let p=0;p<=9;p++){let m=p/9,x=W(Math.sin(m*3.6)*a*.035,m*a*(d?.98:.88),Math.sin(m*5)*a*.016);g.push(x),p&&Xe(e,f,x,(1.05-.87*m)*(l==="olive"?1.35:1),c),f=x}let y=d?Re?36:52:l==="maple"?Re?38:57:Re?32:48;for(let p=0;p<y;p++){let m=(p+.5)/y,x=p*2.399963+(r()-.5)*.45,v=l==="conifer"?.17:l==="pine"?.26:.46,w=a*(v+(1-v)*m*.96),R=l==="conifer"?Math.pow(1-m,.76):l==="pine"?Math.sin(Math.PI*(.13+.82*m))*.85:Math.sin(Math.PI*(.18+.79*m)),T=o*R*(.69+r()*.28),M=g[Math.min(8,Math.floor((w/a-.12)*9))]||g[0],C=W(Math.cos(x)*T,w,Math.sin(x)*T),U=M.clone().lerp(C,.58);U.y-=a*.055,Xe(e,M,U,.26+.16*(1-m),c),Xe(e,U,C,.15,c);let _=d?Re?15:28:l==="maple"?Re?24:38:Re?18:30;for(let b=0;b<_;b++){let I=b*2.399+r()*.8,N=Math.sqrt(r())*o*(d?.19:.25),F=C.clone().add(W(Math.cos(I)*N,(r()-.4)*o*(d?.32:.38),Math.sin(I)*N)),Z=u[Math.floor(r()*u.length)];if(d){let z=new Ke().setFromUnitVectors(W(0,1,0),W(Math.cos(I)*.7,.45+r()*.5,Math.sin(I)*.7).normalize());for(let q=0;q<(Re?3:5);q++){let B=I+q*2.4,ie=W(Math.cos(B),.22+r()*.72,Math.sin(B)).normalize(),j=F.clone().addScaledVector(ie,i.visual.leafLength*(.8+r()*.65));Xe(e,F,j,l==="pine"?.045:.038,Z)}}else{let z=new Ke().setFromUnitVectors(W(0,0,1),W(Math.cos(I)*.62,.32+r()*.68,Math.sin(I)*.62).normalize()).multiply(new Ke().setFromAxisAngle(W(0,0,1),r()*6.28)),q=i.visual.leafLength*(l==="maple"?.6:.51)*(.8+r()*.43);e.add(h,Z,gt(F,z,W(q*(l==="olive"?.4:.7),q,q*.9)))}}if((l==="apple"||l==="citrus")&&p%3===0){let b=C.clone().add(W(0,.8,0));Tn(p%2?n:s,b,i.visual.bloomRadius,{...i,color:"#fff5e7",light:"#ffffff",dark:l==="apple"?"#d6a2a4":"#e0c765"},r,.4)}}}var Xc=new Map;function Hv(i,e=!1){let t=i+(e?"-tiny":"");if(Xc.has(t))return Xc.get(t);let n={round:[.52,.68,.12,0],wide:[.65,.54,.1,.018],ray:[.24,.5,.07,0],notched:[.34,.43,.1,.096],fringe:[.51,.47,.13,.15],ruffled:[.51,.54,.32,.13],quill:[.34,.56,.31,.055],star:[.24,.45,.12,0],lip:[.68,.62,.21,.015],reflex:[.27,.55,-.4,.02],narrow:[.16,.56,.13,0]}[i]||[.5,.62,.12,0],[s,r,a,o]=n,l=[],c=[],u=e?3:Re?4:7,h=e?3:Re?4:7;for(let f=0;f<=u;f++){let g=f/u;for(let y=0;y<=h;y++){let p=y/h*2-1,m=s*Math.pow(Math.sin(Math.PI*g*.96),r),x=.04+o*Math.sin(p*5*Math.PI+g*2)*Math.pow(g,4),v=.1+.9*g+x*(.6+.4*Math.abs(p)),w=a*g*g+.14*Math.sin(g*Math.PI)-.115*p*p*Math.sin(g*Math.PI)+o*.31*g*Math.cos(p*Math.PI*3),R=p*m;l.push(v,w,R)}}for(let f=0;f<u;f++)for(let g=0;g<h;g++){let y=f*(h+1)+g,p=y+1,m=y+h+1,x=m+1;c.push(y,m,p,p,m,x)}let d=new mt;return d.setAttribute("position",new ot(l,3)),d.setIndex(c),d.computeVertexNormals(),Xc.set(t,d),d}function xn(i,e,t,n,s,r,a,o=1,l=0,c=0){let u=new Ke().setFromAxisAngle(W(0,1,0),-s),h=t.clone().multiply(u);c&&h.multiply(new Ke().setFromAxisAngle(W(0,0,1),c));let d=e.clone().add(W(0,l,0).applyQuaternion(t));i.add(Hv(r,n<.55),a,gt(d,h,W(n,n,n*o)))}function at(i,e,t,n,s){return i.clone().add(W(t,n,s).applyQuaternion(e))}function Yn(i,e,t,n,s,r,a,o,l=0,c=1,u=0){for(let h=0;h<a;h++)xn(i,e,t,n,h*6.283185/a+l*.47,o,h%5===2?r:s,c,l*n*.11,u)}function Li(i,e,t,n,s,r,a=.16,o=!0){let l=at(e,t,0,n*a,0);if(_t(i,l,W(n*.28,n*a,n*.28),s,t),o){let c=Re?5:11;for(let u=0;u<c;u++){let h=u*2.39996,d=n*.24*Math.sqrt((u+.35)/c);_t(i,at(e,t,Math.cos(h)*d,n*(a+.045)+n*.025*Math.cos(u),Math.sin(h)*d),W(n*.047,n*.052,n*.047),u%3?s:r,t)}}}var qc=new Map;function Yc(i,e,t="full"){let n=i+(e?"L":"H")+t;if(qc.has(n))return qc.get(n);let s=e?6:10,r=e?5:8,a=[],o=[];for(let c=0;c<=s;c++){let u=c/s,h=Math.pow(Math.max(0,Math.sin(Math.PI*(u*.88+.065))),i==="zinnia"?.39:.62);i==="zinnia"&&(h*=.77+.3*u),i==="dahlia"&&(h*=1-.36*Math.pow(u,3)),(i==="marigold"||i==="begonia")&&(h=Math.pow(Math.max(0,Math.sin(Math.PI*(u*.79+.045))),.47)*(.68+.33*u));for(let d=0;d<=r;d++){let f=d/r*2-1,g=Math.abs(f),y=Math.pow(u,3),p=(i==="marigold"?.045:i==="begonia"?.021:i==="notched"?.028:.009)*Math.cos(f*2.5*Math.PI+u*5),m=u-(i==="begonia"?.27:i==="marigold"?.2:i==="dahlia"?.13:i==="zinnia"?.06:.09)*g*g*Math.pow(u,4)+p*y;i==="notched"&&(m-=.028*Math.cos(f*3*Math.PI)*y);let x=(i==="dahlia"?.21:i==="marigold"?.26:i==="begonia"?.19:.1)*Math.sin(u*Math.PI*.9);x+=(i==="dahlia"?.3:i==="marigold"?.26:i==="begonia"?.37:.055)*u*u,x+=(i==="marigold"?.1:i==="begonia"?.06:.035)*g*g*h+p*y,i==="zinnia"&&(x-=.06*u*u*u);let v=f*.5*h;a.push(m,x,v)}}for(let c=0;c<s;c++)if(!(t==="inner"&&c>=s*.6||t==="outer"&&c<s*.6))for(let u=0;u<r;u++){let h=c*(r+1)+u,d=h+1,f=h+r+1,g=f+1;o.push(h,f,d,d,f,g)}let l=new mt;return l.setAttribute("position",new ot(a,3)),l.setIndex(o),l.computeVertexNormals(),qc.set(n,l),l}var Zc=new Map;function Vv(i){if(Zc.has(i.id))return Zc.get(i.id);let e=new Te(i.color),t=new Te(i.light),n=[e.clone().multiplyScalar(.83),e.clone().multiplyScalar(.94),e.clone(),e.clone().lerp(t,.32),e.clone().lerp(t,.6)].map(s=>ve("#"+s.getHexString()));return Zc.set(i.id,n),n}function Kc(i,e,t,n,s,r,a,o,l,c=0){let[u,h,d,f,g,y]=o,p=Vv(s);Re&&(u=Math.max(7,Math.round(u*.88)));let m=Re||n<.5,x=Yc(a,m);for(let v=0;v<u;v++){let w=l+v*2*Math.PI/u+(r()-.5)*.085,R=h*n*(.94+r()*.12),T=(d-h)*n*(.9+r()*.19),M=n*y*2*Math.PI*(h+(d-h)*.73)/u*(.89+r()*.2),C=at(e,t,Math.cos(w)*R,n*f+(r()-.5)*n*.042,Math.sin(w)*R),U=t.clone().multiply(new Ke().setFromAxisAngle(W(0,1,0),-w)).multiply(new Ke().setFromAxisAngle(W(0,0,1),g+(r()-.5)*.18)),_=Math.min(4,Math.max(0,c+Math.floor(r()*3))),b=gt(C,U,W(T,T,M));if((s.visual.bloom==="gaillardia"||s.visual.bloom==="coreopsis")&&s.colorGroups?.includes("multi")){let I=s.visual.bloom==="gaillardia"?s.color:s.dark,N=s.light;i.add(Yc(a,m,"inner"),ve(I),b),i.add(Yc(a,m,"outer"),ve(N),b)}else i.add(x,p[_],b)}}function Wv(i,e,t,n,s,r,a){let o=r()*6.283,l=[ve("#557047"),ve("#78945d")];if(a!=="begonia"){_t(i,at(e,t,0,-n*.06,0),W(n*.31,n*.16,n*.31),l[0],t);for(let u=0;u<8;u++){let h=o+u*Math.PI/4,d=at(e,t,Math.cos(h)*n*.06,-n*.07,Math.sin(h)*n*.06);xn(i,d,t,n*.37,h,"ray",l[u%2],.78,0,-.22)}}if({zinnia:[[16,.22,1.04,.01,-.07,.99],[15,.15,.86,.14,.03,.97],[13,.09,.67,.26,.13,.95],[10,.06,.47,.36,.22,.95],[8,.03,.28,.42,.34,.93]],marigold:[[17,.2,.99,.04,-.08,1.22],[16,.19,.91,.2,.08,1.18],[15,.15,.78,.36,.18,1.21],[13,.1,.64,.49,.24,1.24],[11,.06,.46,.62,.31,1.24],[9,.02,.27,.7,.42,1.25]],dahlia:[[16,.14,1.06,.01,-.16,.84],[15,.11,.9,.13,.02,.84],[13,.08,.74,.25,.18,.86],[11,.05,.55,.38,.25,.89],[9,.02,.34,.47,.42,.9],[7,.01,.19,.54,.55,.92]],begonia:[[9,.12,1.04,0,-.13,1.3],[9,.1,.85,.12,.08,1.27],[8,.09,.66,.21,.23,1.27],[7,.06,.46,.31,.37,1.25],[6,.025,.28,.42,.5,1.2]]}[a].forEach((u,h)=>Kc(i,e,t,n,s,r,a,u,o+h*.4,h%2===0?1:0)),a==="zinnia"){let u=ve("#d7b444"),h=ve("#f2d875"),d=ve("#a68831");_t(i,at(e,t,0,n*.47,0),W(n*.11,n*.055,n*.11),d,t);let f=Re?7:12;for(let g=0;g<f;g++){let y=o+g*2.39996,p=n*.092*Math.sqrt((g+.4)/f),m=at(e,t,Math.cos(y)*p,n*(.49+.015*r()),Math.sin(y)*p);_t(i,m,W(n*.028,n*.043,n*.028),g%3?u:h,t);for(let x=0;x<5;x++){let v=y+x*2*Math.PI/5,w=at(m,t,Math.cos(v)*n*.022,n*.028,Math.sin(v)*n*.022);_t(i,w,W(n*.012,n*.012,n*.012),h,t)}}}}function Xv(i,e,t,n,s,r,a){let o=r()*6.283,l={osteospermum:17,cosmos:8,gaillardia:13,coreopsis:8,rudbeckia:13,gerbera:24}[a],c=["cosmos","gaillardia","coreopsis"].includes(a)?"notched":"zinnia",u=a==="rudbeckia"?.25:a==="gerbera"?.24:.19;Kc(i,e,t,n,s,r,c,[l,u,1.03,.015,a==="rudbeckia"?-.23:-.045,a==="cosmos"?1.1:a==="coreopsis"?1.05:.82],o,1),a==="gerbera"&&Kc(i,e,t,n,s,r,"zinnia",[22,.18,.78,.12,.04,.86],o+.18,0);let d=a==="osteospermum"?"#49486d":a==="rudbeckia"?"#493124":a==="gerbera"||a==="gaillardia"?s.dark:"#d89a2b",f=ve(d),g=new Te(d).lerp(new Te(a==="rudbeckia"?"#916b42":"#ffdf77"),.44),y=ve("#"+g.getHexString()),p=n*u*.99,m=a==="rudbeckia"?n*.36:a==="gerbera"?n*.13:n*.105;_t(i,at(e,t,0,m*.48,0),W(p,m*.6,p),f,t);let x=Re?16:28;for(let v=0;v<x;v++){let w=o+v*2.39996,R=Math.sqrt((v+.4)/x),T=at(e,t,Math.cos(w)*p*R,m*(.34+.74*Math.sqrt(Math.max(0,1-R*R))),Math.sin(w)*p*R);_t(i,T,W(n*.031,n*.04,n*.031),v%5===0?y:f,t)}}function Tn(i,e,t,n,s,r=.25,a=null){let o=n.visual?.bloom||n.form;if(o==="none")return;let l=s()*6.283,c=.13+s()*Math.min(.96,r*.85),u=a?a.clone().normalize():W(Math.cos(l)*c,.88,Math.sin(l)*c).normalize(),h=new Ke().setFromUnitVectors(W(0,1,0),u).multiply(new Ke().setFromAxisAngle(W(0,1,0),s()*6.28)),d=e.clone().addScaledVector(u,.06),f=t,g=ve(n.color),y=ve(n.light),p=ve(n.dark),m=ve("#e7bd47"),x=ve("#d89a2b"),v=ve("#493124");if(o==="moonflower"){let M=s()*6.283,C=[[0,.19,ve("#779e48")],[.19,.4,ve("#d7e4ae")],[.4,.67,ve("#fcfdec")],[.67,1,g]];for(let[U,_,b]of C){let I=gd(f,U,_,5,M);i.add(I,b,gt(d,h,W(1,.9,1))),I.dispose()}for(let U=0;U<5;U++){let _=M/5+U*2*Math.PI/5,b=at(d,h,0,f*.17,0),I=at(d,h,Math.cos(_)*f*.19,f*.27,Math.sin(_)*f*.19);Xe(i,b,I,f*.016,ve("#e0d59e")),_t(i,I,W(f*.025,f*.038,f*.025),ve("#e8dca3"),h)}return}if(o==="trumpet"||o==="bell"){let M=s()*6.28,C=o==="bell",U=n.colorGroups?.includes("multi")||/picotee|star/.test(n.id),_=[[0,.34,C?x:p],[.34,.63,g],[.63,1,U?y:g]];for(let[b,I,N]of _){let F=gd(f,b,I,5,M);i.add(F,N,gt(d,h,W(1,C?.63:.85,1))),F.dispose()}_t(i,at(d,h,0,f*.11,0),W(f*.045,f*.08,f*.045),m,h);return}if(o==="fuchsia"){let M=W(.15,-1,.07).normalize(),C=new Ke().setFromUnitVectors(W(0,1,0),M).multiply(new Ke().setFromAxisAngle(W(0,1,0),l));Xe(i,e,at(e,C,0,f*.25,0),.035,ve("#a55765")),_t(i,at(e,C,0,f*.28,0),W(f*.21,f*.43,f*.21),g,C);let U=at(e,C,0,f*.53,0);Yn(i,U,C,f*.96,g,y,4,"reflex",0,.72,-.27),Yn(i,U,C,f*.69,p,p,5,"wide",0,1,.55);for(let _=0;_<5;_++){let b=_*1.26,I=at(U,C,Math.cos(b)*f*.14,f*(.98+s()*.26),Math.sin(b)*f*.14);Xe(i,U,I,f*.022,ve("#ce8191")),_t(i,I,W(f*.045,f*.065,f*.045),x,C)}return}if(o==="marigold"||o==="zinnia"||o==="dahlia"||o==="doublebegonia"){Wv(i,d,h,f,n,s,o==="doublebegonia"?"begonia":o);return}if(["osteospermum","cosmos","gaillardia","coreopsis","rudbeckia","gerbera"].includes(o)){Xv(i,d,h,f,n,s,o);return}if(o==="pansy"){for(let M=0;M<5;M++){let C=[.87,2.28,3.59,4.71,5.76][M],U=M===3&&/purple\/yellow|yellow & purple/.test(n.name)?m:M<2?y:g;xn(i,d,h,f*(M===3?1.2:1),C,"wide",U,1.15,0,.06),M>=2&&xn(i,at(d,h,0,f*.045,0),h,f*.46,C,"round",p,.86,0,0)}Li(i,d,h,f*.4,m,y,.12,!1);return}if(o==="lobelia"||o==="torenia"||o==="snapdragon"||o==="angelonia"||o==="nemesia"||o==="diascia"||o==="salvia"){let M=o==="lobelia"?f*.47:o==="salvia"?f*.64:f*.72,C=o==="lobelia"?f:f*.92;xn(i,d,h,M,Math.PI*.23,"lip",g,.78,0,.22),xn(i,d,h,M,Math.PI*.77,"lip",g,.78,0,.22);let U=o==="torenia"?y:g;for(let _=0;_<3;_++)xn(i,d,h,C,Math.PI*(1.16+_*.34),"lip",U,.76,0,-.06);(o==="salvia"||o==="snapdragon")&&_t(i,at(d,h,0,f*.23,0),W(f*.26,f*.33,f*.28),p,h),Li(i,d,h,f*.38,o==="torenia"||o==="nemesia"||o==="diascia"?m:y,p,.05,!1);return}if(o==="fuzzy"){for(let M=0;M<(Re?8:16);M++){let C=M*2.4,U=f*.72*Math.sqrt((M+.35)/16),_=at(d,h,Math.cos(C)*U,f*(.2+s()*.3),Math.sin(C)*U);_t(i,_,W(f*.18,f*.29,f*.18),M%4?g:y,h)}return}if(o==="heather"){_t(i,at(d,h,0,f*.11,0),W(f*.62,f*.83,f*.62),g,h),Yn(i,at(d,h,0,f*.57,0),h,f*.55,y,g,4,"round",0,.85);return}if(o==="canna"){for(let M=0;M<4;M++)xn(i,d,h,f*(.86+s()*.34),M*1.44,"wide",M%2?g:y,.78,0,.34+M%2*.32);xn(i,d,h,f*.64,4.7,"lip",p,.67,0,.02);return}if(o==="nasturtium"){for(let M=0;M<5;M++)xn(i,d,h,f,M*1.26,"wide",M<2?y:g,1.04,0,M<2?.19:-.06);Yn(i,d,h,f*.37,p,g,3,"narrow",0,.66);return}if(o==="wax"){Yn(i,d,h,f,g,y,4,"wide",0,1.1),Li(i,d,h,f*.86,m,x,.17);return}if(o==="geranium"){Yn(i,d,h,f,g,y,5,"wide",0,.98),Li(i,d,h,f*.4,p,y,.1,!1);return}if(o==="fan"){for(let M=0;M<5;M++)xn(i,d,h,f,-1.3+M*.65,"narrow",M%2?y:g,1.55);Li(i,d,h,f*.31,x,y,.07,!1);return}if(o==="dianthus"){Yn(i,d,h,f,g,y,5,"fringe",0,1.24),Li(i,d,h,f*.4,p,y,.05,!1);return}let w=o==="alyssum"||o==="stock"||o==="hydrangea"?4:5,R=o==="pentas"?"star":o==="vinca"||o==="impatiens"||o==="stock"?"wide":(["apple","citrus","spirea","potentilla"].includes(o),"round");Yn(i,d,h,f,g,y,w,R,0,o==="vinca"?1.14:1),o==="stock"&&Yn(i,at(d,h,0,f*.09,0),h,f*.73,g,y,4,"round",1);let T=o==="bacopa"||o==="potentilla"||o==="apple"||o==="citrus"?m:o==="vinca"||o==="impatiens"?p:y;Li(i,d,h,f*.62,T,m,.08,!1)}function pi(i,e,t,n,s,r,a,o=.33){let l=e.visual,c=l?.leaf||"oval",u=s,h=l?.leafWidth||.45,d=r,f=W(Math.cos(n),0,Math.sin(n)),g=t.clone().addScaledVector(f,u*.22).add(W(0,u*.06,0)),y=f.clone().multiplyScalar(o+a()*.6).add(W(0,.62+a()*.6,0)).normalize(),p=new Ke().setFromUnitVectors(W(0,0,1),y).multiply(new Ke().setFromAxisAngle(W(0,0,1),a()*1.3-.65));if(["pinnate","threadleaf","dissected"].includes(c)){let x=g.clone().addScaledVector(f,u*.9).add(W(0,u*.22,0));Xe(i,t,x,.027,d);let v=c==="threadleaf"?6:5;for(let w=0;w<v;w++){let R=(w+.7)/(v+.5),T=t.clone().lerp(x,R),M=u*(c==="threadleaf"?.29:.3)*Math.sin(Math.PI*R*.91);for(let C of[-1,1])vs(i,T,n+C*(.9+R*.34),M,Math.max(.034,M*(c==="threadleaf"?.055:c==="dissected"?.4:.24)),M*.2,M*.2,d,.13)}return}if(c==="narrow"||c==="strap"||c==="needle"){vs(i,t,n,u,u*h*.42,u*(.14+a()*.32),u*.22,d,(a()-.5)*.25);return}let m=gt(g,p,W(u*h*.65,u*.5,u*.52));if(Xe(i,t,g,.036,Ht),i.add(fi(c),d,m),e.id==="cherrydrop"||e.id==="sweettricolor"){let x=fi(c),v=g.clone();if(e.id==="sweettricolor"){let w=v.clone().addScaledVector(y,.028).addScaledVector(f,(a()<.5?-1:1)*u*.14);i.add(x,ve(e.light),gt(w,p,W(u*h*.26,u*.35,u*.53))),i.add(x,ve(e.dark),gt(w.clone().addScaledVector(y,.03),p,W(u*h*.13,u*.19,u*.53)))}else{i.add(x,ve(e.light),gt(v.clone().addScaledVector(y,.035),p,W(u*h*.43,u*.36,u*.53))),i.add(x,ve("#e6bb56"),gt(v.clone().addScaledVector(y,.055),p,W(u*h*.15,u*.17,u*.5)));let w=at(v,p,0,-u*.37,.12*u),R=at(v,p,0,u*.36,.12*u);Xe(i,w,R,.02*u,ve(e.light));for(let T of[-1,1])for(let M=0;M<3;M++){let C=at(v,p,0,-u*.18+M*.16*u,.13*u),U=at(v,p,T*u*.2,-u*.09+M*.16*u,.09*u);Xe(i,C,U,.012*u,ve(e.light))}}return}if(["geranium","coleus","arrow","heuchera","heart","begonia","maple"].includes(c)&&u>1.8){let x=new Te(d.color).lerp(new Te("#c8d18d"),.27),v=at(g,p,0,-u*.3,.1*u),w=at(g,p,0,u*.37,.1*u);Xe(i,v,w,.018*u,ve("#"+x.getHexString()))}c==="geranium"?(i.add(fi(c),ve("#3a5a32"),gt(g.clone().addScaledVector(y,.029),p,W(u*h*.43,u*.34,u*.55))),i.add(fi(c),d,gt(g.clone().addScaledVector(y,.046),p,W(u*h*.27,u*.22,u*.54)))):(e.colorGroups?.includes("multi")||/variegated|tricolour|silverleaf/.test(e.name.toLowerCase()))&&["coleus","heart","arrow","heuchera","scalloped"].includes(c)&&i.add(fi(c),ve(e.light),gt(g.clone().addScaledVector(y,.035),p,W(u*h*.39,u*.35,u*.52)))}function Qc(i,e,t,n,s,r){let a=t.visual,o=a.bloomRadius,l={umbel:Re?9:15,cluster:Re?10:16,clustertrail:Re?8:12,mat:Re?9:15}[r]||8;for(let c=0;c<l;c++){let u=c*2.3999,h=s*Math.sqrt((c+.5)/l),d=r==="umbel"?1.35*Math.sqrt(Math.max(0,1-(h/s)**2)):.16+n()*.34,f=e.clone().add(W(Math.cos(u)*h,d,Math.sin(u)*h));Xe(i,e.clone().add(W(0,-.43,0)),f,.035,Ht),Tn(i,f,o*(.79+n()*.33),t,n,r==="umbel"?.45:.2)}}function qv(i,e,t,n,s,r){let a=i.visual,o=i.height,l=i.radius,c=a.habit,u=()=>bs[Math.floor(r()*bs.length)];["lavender","dianthus","stock"].includes(a.key)&&(u=()=>ve(["#6e8670","#829481","#536a5e"][Math.floor(r()*3)]));let h=Math.max(4,Math.round((a.stemCount||10)*(Re?.78:1))),d=["spike","smallspike","lavender","heather","plume"].includes(c),f=["umbel","cluster","clustertrail","mat"].includes(c),g=c==="rosetteflower",y=c==="airy",p=["spreading","clustertrail","mat","low"].includes(c);if(g)for(let m=0;m<(Re?15:24);m++){let x=m*2.399+r()*.35,v=W(Math.cos(x)*l*.13,.4+r()*2,Math.sin(x)*l*.13);pi(e,i,v,x,a.leafLength*(.8+r()*.36),u(),r,.2)}for(let m=0;m<h;m++){let x=m*2.399+r()*.35,v=Math.sqrt((m+.5)/h),w=l*(d?.18+.48*v:p?.25+.65*v:c==="umbel"?.25+.52*v:.23+.67*v)*(.8+r()*.28),R=d?o*(.76+r()*.24):p?o*(.48+.38*(1-v))*(.86+r()*.3):o*(.63+r()*.3);c==="mat"&&(R=o*(.52+r()*.28));let T=W((r()-.5)*1.1,.05,(r()-.5)*1.1),M=W(Math.cos(x)*w*.42,R*(p?.44:.54),Math.sin(x)*w*.42),C=W(Math.cos(x)*w,R,Math.sin(x)*w),U=c==="umbel"?.1:.067;if(a.key==="canna"&&(U=.13),Xe(e,T,M,U,Ht),Xe(e,M,C,U*.7,Ht),!g){let b=d?6:c==="umbel"?4:y?5:6;for(let I=0;I<b;I++){let N=.12+I*(d?.54:c==="umbel"?.48:.72)/b,F=T.clone().lerp(M,Math.min(1,N*2));N>.5&&(F=M.clone().lerp(C,(N-.5)*2));let Z=a.leafLength*(.78+r()*.43)*(1-N*.24),z=x+(I%2?1.17:-1.17)+(r()-.5)*.45;pi(e,i,F,z,Z,u(),r,.24)}}let _=m%5===0?t:m%3===0?n:s;if(c==="plume"){let b=o*.35,I=C.clone().add(W(0,-b*.83,0)),N=Re?8:13;for(let F=0;F<N;F++){let Z=F/N,z=I.clone().add(W(0,Z*b,0)),q=a.bloomRadius*(1-Z*.88)*(1+.15*Math.sin(Z*8)),B=Re?4:6;for(let ie=0;ie<B;ie++){let j=ie*6.283/B+Z*6.2,te=z.clone().add(W(Math.cos(j)*q*(.75+r()*.42),0,Math.sin(j)*q*(.75+r()*.42)));_t(_,te,W(q*.32,.45+q*.45,q*.38),ve(ie%3?i.color:i.light),new Ke().setFromAxisAngle(W(Math.cos(j),0,-Math.sin(j)),.45))}}continue}if(d){let b=o*(c==="lavender"?.28:c==="heather"?.61:.42),I=C.clone().add(W(0,-b,0)),N=Re?6:9;Xe(e,I,C,.045,Ht);for(let F=0;F<N;F++){let Z=F/(N-1),z=F*2.4+m,q=a.bloomRadius*(c==="lavender"?.85:1.1)*(1-Z*.53),B=I.clone().lerp(C,Z),ie=c==="lavender"||c==="heather"?2:F%2?1:2;for(let j=0;j<ie;j++){let te=z+j*Math.PI,be=W(Math.cos(te),.22+Z*.3,Math.sin(te)),De=B.clone().addScaledVector(be,q);Xe(_,B,De,.025),Tn(_,De,a.bloomRadius*(.95-Z*.4),i,r,.3,be)}}continue}if(f){let b=c==="umbel"?1.85:c==="mat"?1:c==="clustertrail"?1.2:a.key==="pentas"?1.85:a.key==="heliotrope"?1.55:1.28;Qc(_,C,i,r,b,c);continue}if(Tn(_,C,a.bloomRadius*(.8+r()*.36),i,r,p?.56:.25),p&&m%2===0){let b=M.clone().lerp(C,.78).add(W(Math.cos(x+.9)*1.2,1.1,Math.sin(x+.9)*1.2));Xe(_,M,b,.047,Ht),Tn(_,b,a.bloomRadius*(.72+r()*.22),i,r,.6)}}if(!g&&!y){let m=c==="umbel"?Re?24:33:p?Re?19:27:Re?15:22;for(let x=0;x<m;x++){let v=x*2.4+r()*.25,w=l*(.22+r()*.53),R=(c==="umbel"?o*.36:o*.3)*(1-w/l*.28)*(.57+r()*.43),T=W(Math.cos(v)*w,R,Math.sin(v)*w);Xe(e,W(0,.25,0),T,.042,Ht),pi(e,i,T,v,a.leafLength*(.85+r()*.35),u(),r,.18)}}}function Yv(i,e,t,n,s,r){let a=i.visual,o=i.height,l=i.radius,c=a.habit,u=()=>ve(["cherrydrop","sweettricolor"].includes(i.id)?i.color:[i.color,i.color,i.light,i.dark][Math.floor(r()*4)]),h=Math.max(8,Math.round((a.stemCount||20)*(Re?.72:1)));if(c==="fountainrubrum"){for(let g=0;g<h;g++){let y=g*2.399+r()*.46,p=l*(.48+r()*.92),m=o*(.18+r()*.4),x=o*(.32+r()*.32);vs(e,W((r()-.5)*1.3,0,(r()-.5)*1.3),y,p,.14+r()*.11,m,x,u(),(r()-.5)*1.9)}for(let g=0;g<(Re?8:13);g++){let y=g*2.399+r()*.35,p=W(Math.cos(y),0,Math.sin(y)),m=W(-Math.sin(y),0,Math.cos(y)),x=o*(.8+r()*.2),v=l*(.75+r()*.83),w=ve("#8b5265"),R=ve("#aa7583"),T=ve("#d1a4a4"),M=ve("#875164"),C=I=>p.clone().multiplyScalar(v*I*I).add(W(0,x*(1-Math.pow(1-I,2))-.21*x*Math.pow(I,5),0)),U=C(0);for(let I=1;I<=11;I++){let N=C(I/11);Xe(e,U,N,.052,w),U=N}let _=g%3===0?n:s,b=Re?11:18;for(let I=0;I<b;I++){let N=.59+.41*I/(b-1),F=C(N),Z=C(Math.min(1,N+.025)),z=C(Math.max(0,N-.025)),q=Z.clone().sub(z).normalize(),B=m.clone().cross(q).normalize(),ie=(.14+.42*Math.pow(Math.sin(Math.PI*(I+.7)/(b+.3)),.7))*(.95+r()*.15),j=new Ke().setFromUnitVectors(W(0,1,0),q);_t(_,F,W(ie,.25,ie),R,j);for(let te=0;te<(Re?5:8);te++){let be=te*6.283/(Re?5:8)+I*2.4,De=m.clone().multiplyScalar(Math.cos(be)).addScaledVector(B,Math.sin(be)),X=F.clone().addScaledVector(De,ie*(1.15+r()*.65)).addScaledVector(q,.12+r()*.27);Xe(_,F,X,.018,te%3?T:M),_t(_,X,W(.035,.1,.035),R,j)}}}return}if(["forestgrass","millet","grass","sedge","fescue","oatgrass","spikegrass"].includes(c)){for(let g=0;g<h;g++){let y=g*2.399+r()*.47,p=l*(.46+r()*.78),m=o*(.48+r()*.49),x=a.leafWidth*a.leafLength*.5;(c==="forestgrass"||c==="sedge")&&(p*=1.2,m*=.76),c==="spikegrass"&&(m*=1.08);let v=m*(c==="forestgrass"?-.05:c==="sedge"?.27:c==="fescue"?.92:.78),w=m*(c==="forestgrass"?1:c==="sedge"?.78:c==="spikegrass"?.15:.32),R=W((r()-.5)*1.2,c==="spikegrass"?o*.16:0,(r()-.5)*1.2);vs(e,R,y,p,Math.max(.055,x),v,w,u(),(r()-.5)*1.3)}if(c==="millet"||c==="oatgrass")for(let g=0;g<5;g++){let y=g*2.4,p=W(Math.cos(y)*l*.27,o*(.94+r()*.14),Math.sin(y)*l*.27),m=p.clone().add(W(0,-o*.24,0));if(Xe(e,W(0,0,0),p,.075,Ht),c==="millet"){_t(s,p,W(.46,o*.15,.46),ve(i.dark));for(let x=0;x<(Re?10:21);x++){let v=x*2.4,w=.38,R=W(p.x+Math.cos(v)*w,p.y-o*.115+x*o*.23/(Re?10:21),p.z+Math.sin(v)*w);_t(s,R,W(.15,.3,.15),ve(i.light))}}else for(let x=0;x<7;x++){let v=x*2.4,w=p.clone().add(W(Math.cos(v)*(.3+r()*1.1),-.35*x,Math.sin(v)*(.3+r()*1.1)));Xe(s,p,w,.021,Ht),_t(s,w,W(.12,.22,.12),ve("#beae78"))}}return}if(c==="fern"){for(let g=0;g<h;g++){let y=g*2.399+r()*.5,p=W(Math.cos(y),0,Math.sin(y)),m=W(-Math.sin(y),0,Math.cos(y)),x=l*(.72+r()*.49),v=o*(.61+r()*.36),w=W(0,0,0);for(let R=1;R<=12;R++){let T=R/12,M=p.clone().multiplyScalar(T*x);M.y=v*Math.sin(T*Math.PI*.72);let C=a.key==="painted fern"?ve("#82576c"):ve("#7a9360");Xe(e,w,M,.041,C);for(let U of[-1,1]){let _=(.4+l*.33*Math.sin(T*Math.PI))*Math.sin(T*Math.PI*.93);vs(e,M,y+U*(1.35-T*.62),_,_*.17,-_*.12,_*.13,u(),.15)}w=M}}return}if(c==="canna"){for(let g=0;g<5;g++){let y=g*2.4,p=o*(.68+r()*.24),m=W(Math.cos(y)*l*.24,p,Math.sin(y)*l*.24);Xe(e,W(0,0,0),m,.17,Ht);for(let x=0;x<5;x++){let v=m.clone().multiplyScalar(.15+x*.14),w=a.leafLength*(.83+r()*.23);vs(e,v,y+(x%2?1.42:-1.42),w,w*.24,w*.57,w*.2,bs[x%bs.length],.65)}for(let x=0;x<4;x++){let v=m.clone().add(W(Math.cos(x*2.4)*.75,x*.38,Math.sin(x*2.4)*.75));Tn(x%2?n:s,v,1.12+r()*.34,i,r,.45)}}return}let d=["basal","broadleaf","kale"].includes(c),f=c==="foliagetrail";for(let g=0;g<h;g++){let y=g*2.399+r()*.4,p=Math.sqrt((g+.4)/h),m=l*(.22+.72*p),x=o*(.88-.56*p)*(.78+r()*.27);c==="kale"&&(x=o*(.14+.6*(1-p)));let v=W(Math.cos(y)*m,x,Math.sin(y)*m),w=W(0,.04,0),R=u();if(d){let T=R;c==="kale"?T=ve(p<.6?i.color:p<.78?i.light:i.dark):a.key==="hosta"&&i.colorGroups?.includes("multi")&&(T=ve(i.light));let M=v.clone().multiplyScalar(.67);Xe(e,w,M,.075,Ht),pi(e,i,M,y,a.leafLength*(.82+r()*.32),T,r,.2);continue}if(Xe(e,w,v,.075,Ht),f&&a.key==="dichondra"){let T=a.leafLength;for(let M=0;M<8;M++){let C=w.clone().lerp(v,.12+M*.11);pi(e,i,C,y+(M%2?1.4:-1.4),T*(.76+r()*.38),u(),r,.44)}}else for(let T=0;T<6;T++){let M=w.clone().lerp(v,.18+T*.14),C=y+(T%2?1.34:-1.34)+(r()-.5)*.38;pi(e,i,M,C,a.leafLength*(.8+r()*.38)*(1-T*.052),u(),r,.35)}}}function Zv(i,e,t,n,s,r){let a=i.height,o=ve("#615b42"),l=ve("#4e7838"),c=["#285c35","#397342","#4b8348"].map(ve),u=3,h=2.25,d=.6,f=(g,y)=>{let p=g*2*Math.PI/u,m=cd(h,d,y);return W(Math.cos(p)*m,a*y,Math.sin(p)*m)};for(let g=0;g<u;g++){Xe(e,f(g,0),f(g,1),.092,o);for(let y=1;y<=5;y++)Xe(e,f(g,y/6),f((g+1)%u,y/6),.057,o)}for(let g=0;g<3;g++){let y=W((g-1)*.3,.08,(g-1)*.3),p=Re?36:60,m=2.65+g*.13,x=g*2.094;for(let v=1;v<=p;v++){let w=v/p,R=x+w*Math.PI*2*m,T=cd(2.42,.95,w)+.47*Math.sin(w*10+g),M=W(Math.cos(R)*T,a*w*(.94+g*.02),Math.sin(R)*T);if(Xe(e,y,M,.056*(1-w*.43),l),y=M,v%(Re?3:5)===0){let C=R+(v%2?-.85:.85),U=i.visual.leafLength*(.78+r()*.4)*(1-w*.28),_=M.clone().add(W(Math.cos(C)*.7,.12,Math.sin(C)*.7));Xe(e,M,_,.035,l),pi(e,i,_,C,U,c[(g+v)%3],r,.85)}if(v%(Re?6:10)===0&&w>.2){let C=R+.22*(g-1),U=M.clone().add(W(Math.cos(C)*2.1,.45,Math.sin(C)*2.1)),_=v/p<.5?t:(v+g)%3===0?n:s;Xe(e,M,U,.042,l),Tn(_,U,i.visual.bloomRadius*(.87+r()*.2),i,r,.6,W(Math.cos(C),.5+r()*.35,Math.sin(C)))}}}}function Kv(i,e){let t=ws[i],n=$c(8741+e*743+En.indexOf(t)*3553),s=new zt;s.userData.bloomGroups=[];let r=new Ui,a=new Ui,o=new Ui,l=new Ui,c=()=>["foliage","grass","millet","vine"].includes(t.form)?ve([t.color,t.light,t.dark][Math.floor(n()*3)]):bs[Math.floor(n()*bs.length)];return t.id==="moonfloweralba"?Zv(t,r,a,o,l,n):t.tree?Gv(t,r,a,o,l,n):t.specimen&&t.visual.habit!=="heather"?zv(t,r,a,o,l,n):t.visual.bloom==="none"||["fern","canna","millet"].includes(t.visual.habit)?Yv(t,r,a,o,l,n):qv(t,r,a,o,l,n),s.add(r.make()),Bv(s,t,e,n),[[a,-.5],[o,.14],[l,.43]].forEach(([u,h])=>{let d=u.make();d.children.forEach(f=>{f.material=f.material.clone()}),d.userData.start=h,s.userData.bloomGroups.push(d),h<0&&(d.userData.start=-.6),s.add(d)}),s}function Jv(){let i=document.createElement("canvas");i.width=1024,i.height=448;let e=i.getContext("2d");e.fillStyle="#4a3426",e.fillRect(0,0,i.width,i.height);let t=$c(131);for(let y=0;y<27e3;y++){let p=t()*i.width,m=t()*i.height,x=.4+t()*3.1,v=Math.floor(25+t()*46);e.fillStyle=`rgba(${v+28},${v+10},${v-3},${.28+t()*.65})`,e.beginPath(),e.ellipse(p,m,x*(.4+t()),x*.6,t()*Math.PI,0,Math.PI*2),e.fill()}for(let y=0;y<1900;y++){let p=t()*i.width,m=t()*i.height;e.fillStyle=`rgba(${100+t()*38|0},${69+t()*27|0},${40+t()*20|0},.55)`,e.fillRect(p,m,1+t()*4,.5+t()*1.9)}let n=new $s(i);n.colorSpace=vt,n.anisotropy=6;let s=new ps,r=tn,a=r.innerW/2,o=r.innerD/2,l=r.corner||.6,c=r.centerX||0,u=r.centerZ||0;if(r.id!=="rect54"&&md[r.id]){let y=md[r.id],p=y.reduce((x,v)=>x+v[0],0)/y.length,m=y.reduce((x,v)=>x+v[1],0)/y.length;y.forEach(([x,v],w)=>{let R=p+(x-p)*.984,T=-(m+(v-m)*.984+(r.contourOffsetZ||0));w?s.lineTo(R,T):s.moveTo(R,T)}),s.closePath()}else s.moveTo(-a+l,-o),s.lineTo(a-l,-o),s.quadraticCurveTo(a,-o,a,-o+l),s.lineTo(a,o-l),s.quadraticCurveTo(a,o,a-l,o),s.lineTo(-a+l,o),s.quadraticCurveTo(-a,o,-a,o-l),s.lineTo(-a,-o+l),s.quadraticCurveTo(-a,-o,-a+l,-o);let h=new Ta(s,8),d=h.attributes.position,f=h.attributes.uv;for(let y=0;y<d.count;y++)f.setXY(y,(d.getX(y)-c+a)/(2*a),(d.getY(y)+u+o)/(2*o));f.needsUpdate=!0,h.rotateX(-Math.PI/2);let g=new Mt(h,new vn({map:n,roughness:.98,metalness:0,side:kt}));g.material.userData.soil=!0,g.position.y=ur,g.receiveShadow=!0,_n.add(g)}function $v(i){let e=i.getContext("2d",{alpha:!0});if(!e)throw new Error("Canvas is unavailable");let t=1,n=1,s=1,r=new Pe,a=new Pe,o=new Ge,l=new WeakMap,c=W(-.45,.85,.3).normalize(),u=new P,h=new P,d=new Map;function f(y,p){let m=y.color||new Te(10199955),x=Math.round(p*25)/25,v=m.getHexString()+"-"+x,w=d.get(v);return w||(w=m.clone().multiplyScalar(x).getStyle(vt),d.set(v,w)),w}function g(y,p,m,x){let v=x.elements,w=y*v[0]+p*v[4]+m*v[8]+v[12],R=y*v[1]+p*v[5]+m*v[9]+v[13],T=y*v[2]+p*v[6]+m*v[10]+v[14],M=y*v[3]+p*v[7]+m*v[11]+v[15];return M<=0?null:[(w/M*.5+.5)*t,(-R/M*.5+.5)*n,T/M]}return{setSize(y,p){t=y,n=p,s=Math.min(devicePixelRatio||1,1.35),i.width=Math.round(t*s),i.height=Math.round(n*s),e.setTransform(s,0,0,s,0,0)},render(y,p){y.updateMatrixWorld(!0),p.updateMatrixWorld(!0),a.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse),e.clearRect(0,0,t,n);let m=[],x=g(0,0,0,a),v=g(-tn.w*.55,0,0,a),w=g(tn.w*.55,0,0,a),R=g(0,0,tn.d*.62,a);if(!tn.basket&&tn.id!=="sconce"&&x&&v&&w&&R){let U=Math.max(22,Math.hypot(w[0]-v[0],w[1]-v[1])*.58),_=Math.max(10,Math.hypot(R[0]-x[0],R[1]-x[1])*.81);e.save(),e.translate(x[0],x[1]),e.scale(U,_);let b=e.createRadialGradient(0,0,.12,0,0,1);b.addColorStop(0,"rgba(33,47,30,.24)"),b.addColorStop(.66,"rgba(33,47,30,.12)"),b.addColorStop(1,"rgba(33,47,30,0)"),e.fillStyle=b,e.beginPath(),e.arc(0,0,1,0,Math.PI*2),e.fill(),e.restore()}y.traverseVisible(U=>{if(!U.isMesh||!U.geometry||!U.material)return;let _=Array.isArray(U.material)?U.material[0]:U.material;if(_.opacity<.01)return;let b=U.geometry,I=b.attributes.position,N=b.attributes.normal,F=b.index?.array;if(!I)return;r.multiplyMatrices(a,U.matrixWorld),o.getNormalMatrix(U.matrixWorld);let Z=new Array(I.count);for(let j=0;j<I.count;j++)Z[j]=g(I.getX(j),I.getY(j),I.getZ(j),r);let z=_.userData.soil===!0,q=!!tn.barrier&&/concrete|barrier/i.test((_.name||"")+" "+(U.name||"")),B=z?null:_,ie=F?F.length:I.count;for(let j=0;j<ie;j+=3){let te=F?F[j]:j,be=F?F[j+1]:j+1,De=F?F[j+2]:j+2,X=Z[te],Q=Z[be],re=Z[De];if(!X||!Q||!re)continue;let le=(Q[0]-X[0])*(re[1]-X[1])-(Q[1]-X[1])*(re[0]-X[0]);if(Math.abs(le)<.06||_.side===on&&le>0)continue;let Ie=1;N&&(h.set(N.getX(te)+N.getX(be)+N.getX(De),N.getY(te)+N.getY(be)+N.getY(De),N.getZ(te)+N.getZ(be)+N.getZ(De)),h.applyMatrix3(o).normalize(),_.side===kt&&le>0&&h.negate(),Ie=.3+.75*Math.max(0,h.dot(c))+.17*Math.max(0,h.y));let xe;if(z){if(!l.has(_)){let Be=e.createPattern(_.map.image,"repeat");Be?.setTransform&&Be.setTransform(new DOMMatrix().scale(.28)),l.set(_,Be||"#5b432f")}xe=l.get(_)}else xe=f(B,Ie);m.push({A:X,B:Q,C:re,z:(X[2]+Q[2]+re[2])/3,fill:xe,opacity:_.opacity??1,soil:z,concrete:q})}});let T=tn.barrier&&(p.position.z>0||p.position.y>Math.hypot(p.position.x,p.position.z)*1.5);m.sort((U,_)=>T&&U.concrete!==_.concrete?U.concrete?-1:1:_.z-U.z);let M="",C=-1;for(let U of m)U.fill!==M&&(e.fillStyle=U.fill,e.strokeStyle=U.fill,M=U.fill),U.opacity!==C&&(e.globalAlpha=U.opacity,C=U.opacity),e.beginPath(),e.moveTo(U.A[0],U.A[1]),e.lineTo(U.B[0],U.B[1]),e.lineTo(U.C[0],U.C[1]),e.closePath(),e.fill(),U.opacity>.98&&(e.lineWidth=.45,e.stroke());e.globalAlpha=1}}}function jv(i){let e=document.createElement("canvas");e.width=e.height=512;let t=e.getContext("2d"),n=$c(987654321);t.fillStyle=i?"#e9e9e9":"#f2f2f2",t.fillRect(0,0,512,512);let s=i?16e3:14e3;for(let a=0;a<s;a++){let o=i?100+Math.floor(n()*130):207+Math.floor(n()*45);t.fillStyle=`rgba(${o},${o},${o},${i?.42:.2})`,t.fillRect(n()*512,n()*512,.5+n()*1.7,.5+n()*1.6)}if(i)for(let a=0;a<2800;a++){let o=20+Math.floor(n()*156);t.fillStyle=`rgba(${o},${o},${o},.38)`,t.beginPath(),t.arc(n()*512,n()*512,.3+n()*1.25,0,Math.PI*2),t.fill()}let r=new $s(e);return r.wrapS=r.wrapT=Bn,r.colorSpace=vt,r.anisotropy=8,r.flipY=!1,r}function Qv(){e_=!0;for(let i of cr){i.scale.set(.89,1,.89),i.userData.spillGroup&&i.userData.spillGroup.scale.set(1/.89,1,1/.89);for(let e of[...i.userData.bloomGroups,...i.userData.spillGroups||[]]){e.visible=!0;for(let t of e.children)t.material.opacity=1,t.material.transparent=!1,t.material.depthWrite=!0,t.material.needsUpdate=!0}}}var tn=Ms.rect54,Ga=Va(tn),ur=tn.soil,cr=[],_n=null,e_=!1,t_=[],eu=["rect54","flat48","round48","round30","round36","round42","square20","square34","conical33","bowl36","divider48","sconce","basket20","basket24"],yd=new Map,vd=new Map,Jc=[{name:"Tropical pink & lime",ids:["vistajazzberry","sweetmargarita","vistabubblegum","canna3"]},{name:"Blue & white blooms",ids:["petuniawhite","trailpetpurple","bacopa","lavender1"]},{name:"Summer colour",ids:["marigold","petunia","calibrayellow","trailpetpink"]},{name:"Foliage & grasses",ids:["fountainrubrum","coleus","sweetmargarita","dichondra"]},{name:"Unplanted",ids:[]}];function n_(i){let e=Jc[i]||Jc[0],t=e.ids.filter(n=>ws[n]);return e.ids.length&&!t.length&&(t=["trailpetpurple","trailpetpink"]),t}function _d(i,e){let t=Ms[i],n=Va(t),s=n_(e);return s.length?n.map(([r,a],o)=>s[o%s.length]):n.map(()=>null)}function i_(i){let e=i.trim().includes("#")?i.trim().split("#").at(-1):i.trim();if(!e.startsWith("v1."))throw Error("Paste a Full Bloom AR design link from Design Your Planter.");let[t,n,s,r,a]=e.split(".");if(!eu.includes(n))throw Error("Choose one of the 14 current Millennium planter models.");let o=Va(Ms[n]).length,l=a.split(",").map(c=>c||null);if(l.length!==o||l.some(c=>c&&!ws[c]))throw Error("This design does not match the supported planter layout.");if(!Ha[Number(s)])throw Error("Invalid planter finish.");return{id:n,finish:Number(s),plants:l}}var _s=document.createElement("canvas"),Zn;try{Zn=new ca({canvas:_s,alpha:!0,antialias:!0,preserveDrawingBuffer:!0,powerPreference:"low-power"}),Zn.setPixelRatio(1),Zn.outputColorSpace=vt,Zn.toneMapping=jl,Zn.toneMappingExposure=1.15,Zn.setClearColor(0,0)}catch{_s=document.createElement("canvas"),Zn=$v(_s)}var xs=new ua;xs.add(new Pa(16250865,8949365,1.8));var xd=new Ci(16774366,2.65);xd.position.set(-45,90,55);xs.add(xd);var wd=new Ci(14215167,.7);wd.position.set(55,25,-45);xs.add(wd);async function s_({id:i="rect54",finish:e=0,recipe:t=0,custom:n=null,yaw:s=25,elevation:r=12}){let a=Ms[i];if(!a||!eu.includes(i))throw Error("Unsupported planter");let o=Ha[e],l=Va(a),c=n?.length===l.length?n:_d(i,t),u=JSON.stringify([i,e,c]),h=yd.get(u);if(tn=a,Ga=l,ur=a.soil,t_=c,!h){let q=vd.get(i);if(!q){let te=window.STREET_MODELS?.[i]||a.url;q=await new lr().loadAsync(te),vd.set(i,q)}let B=q.scene.clone(!0);a.rotation&&(B.rotation.y=a.rotation),a.hardwareFrom&&await Dv(B,a),B.updateMatrixWorld(!0);let ie=new Gt().setFromObject(B),j=jv(!!o.stone);B.traverse(te=>{if(!te.isMesh)return;let be=te.material.clone();te.material=be,!(a.barrier&&/concrete|barrier/i.test((be.name||"")+" "+(te.name||""))||a.basket&&/chain|metal|hook|hardware/i.test((be.name||"")+" "+(te.name||"")))&&(be.map=j,be.color.setHex(o.value),be.roughness=.74,be.metalness=0,be.needsUpdate=!0)}),_n=new zt,_n.add(B),cr=[],Jv(),c.forEach((te,be)=>{if(!te||!ws[te])return;let De=Kv(te,be);De.position.set(Ga[be][0],ur+.03,Ga[be][1]),De.rotation.y=ws[te]?.spill?0:be%3*.17,_n.add(De),cr.push(De)}),Qv(),_n.updateMatrixWorld(!0),h={group:_n,roots:cr,shellBox:ie},yd.set(u,h)}_n=h.group,cr=h.roots,xs.add(_n),_n.updateMatrixWorld(!0);let d=new Gt().setFromObject(_n),f=d.getCenter(new P),g=Math.max(d.max.x-d.min.x,d.max.y-d.min.y,d.max.z-d.min.z)*1.8,y=new oi(-g/2,g/2,g/2,-g/2,.1,800),p=Pi.degToRad(s),m=Pi.degToRad(r);y.position.copy(f).add(new P(Math.sin(p)*Math.cos(m),Math.sin(m),Math.cos(p)*Math.cos(m)).multiplyScalar(250)),y.lookAt(f),y.updateProjectionMatrix(),y.updateMatrixWorld(),Zn.setSize(640,640,!1),Zn.render(xs,y),xs.remove(_n);let x=document.createElement("canvas");x.width=_s.width,x.height=_s.height;let v=x.getContext("2d",{willReadFrequently:!0});v.drawImage(_s,0,0);let w=v.getImageData(0,0,x.width,x.height).data,R=x.width,T=x.height,M=0,C=0;for(let q=0;q<x.height;q++)for(let B=0;B<x.width;B++)w[(q*x.width+B)*4+3]>18&&(R=Math.min(B,R),T=Math.min(q,T),M=Math.max(B,M),C=Math.max(q,C));if(M<=R||C<=T)throw Error("Planter render returned empty.");let U=document.createElement("canvas");U.width=M-R+5,U.height=C-T+5,U.getContext("2d").drawImage(x,R-2,T-2,U.width,U.height,0,0,U.width,U.height);let _=q=>q.clone().project(y),b=h.shellBox,I=a.basket?new P((b.min.x+b.max.x)/2,b.max.y,(b.min.z+b.max.z)/2):a.id==="sconce"?new P((b.min.x+b.max.x)/2,b.max.y,b.min.z):new P(a.centerX||0,b.min.y,a.centerZ||0),N=_(I),F=(N.x*.5+.5)*x.width-R+2,Z=(-N.y*.5+.5)*x.height-T+2,z=a.w/g*x.width;return{canvas:U,anchorX:F,anchorY:Z,potPixels:z,plants:c,width:a.w,depth:a.d,name:a.name,finish:o.name}}window.PlanterStreetEngine={models:eu.map(i=>Ms[i]),finishes:Ha,recipes:Jc.map(i=>i.name),parseDesign:i_,renderSprite:s_,applyRecipe:_d};window.dispatchEvent(new Event("planter-engine-ready"));})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
