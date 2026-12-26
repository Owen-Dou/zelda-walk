/*
The MIT License

Copyright © 2010-2024 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/
(()=>{var _a="170";var oc=0,Na=1,cc=2;var Fo=1,lc=2,$e=3,xn=0,_e=1,Ue=2,gn=0,ti=1,Fa=2,Oa=3,Ba=4,hc=5,Rn=100,uc=101,dc=102,fc=103,pc=104,mc=200,gc=201,_c=202,xc=203,ir=204,sr=205,vc=206,yc=207,Mc=208,Sc=209,bc=210,Ec=211,Tc=212,wc=213,Ac=214,rr=0,ar=1,or=2,si=3,cr=4,lr=5,hr=6,ur=7,Oo=0,Cc=1,Rc=2,_n=0,Ic=1,Pc=2,Lc=3,Dc=4,Uc=5,Nc=6,Fc=7;var Bo=300,ri=301,ai=302,dr=303,fr=304,bs=306,pr=1e3,Ln=1001,mr=1002,Fe=1003,Oc=1004;var Di=1005;var He=1006,As=1007;var Dn=1008;var en=1009,zo=1010,ko=1011,Ti=1012,xa=1013,Un=1014,Qe=1015,Ri=1016,va=1017,ya=1018,oi=1020,Vo=35902,Ho=1021,Go=1022,Ne=1023,Wo=1024,Xo=1025,ei=1026,ci=1027,qo=1028,Ma=1029,Yo=1030,Sa=1031;var ba=1033,es=33776,ns=33777,is=33778,ss=33779,gr=35840,_r=35841,xr=35842,vr=35843,yr=36196,Mr=37492,Sr=37496,br=37808,Er=37809,Tr=37810,wr=37811,Ar=37812,Cr=37813,Rr=37814,Ir=37815,Pr=37816,Lr=37817,Dr=37818,Ur=37819,Nr=37820,Fr=37821,rs=36492,Or=36494,Br=36495,Zo=36283,zr=36284,kr=36285,Vr=36286;var as=2300,Hr=2301,Cs=2302,za=2400,ka=2401,Va=2402;var Bc=3200,zc=3201;var kc=0,Vc=1,pn="",me="srgb",fi="srgb-linear",Es="linear",Xt="srgb";var zn=7680;var Ha=519,Hc=512,Gc=513,Wc=514,Jo=515,Xc=516,qc=517,Yc=518,Zc=519,Ga=35044;var Wa="300 es",je=2e3,os=2001,vn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},he=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Rs=Math.PI/180,Gr=180/Math.PI;function Ii(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(he[i&255]+he[i>>8&255]+he[i>>16&255]+he[i>>24&255]+"-"+he[t&255]+he[t>>8&255]+"-"+he[t>>16&15|64]+he[t>>24&255]+"-"+he[e&63|128]+he[e>>8&255]+"-"+he[e>>16&255]+he[e>>24&255]+he[n&255]+he[n>>8&255]+he[n>>16&255]+he[n>>24&255]).toLowerCase()}function ge(i,t,e){return Math.max(t,Math.min(e,i))}function Jc(i,t){return(i%t+t)%t}function Is(i,t,e){return(1-e)*i+e*t}function _i(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function pe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Yt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Rt=class i{constructor(t,e,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],f=n[7],d=n[2],m=n[5],x=n[8],y=s[0],p=s[3],h=s[6],T=s[1],E=s[4],S=s[7],B=s[2],R=s[5],C=s[8];return r[0]=a*y+o*T+c*B,r[3]=a*p+o*E+c*R,r[6]=a*h+o*S+c*C,r[1]=l*y+u*T+f*B,r[4]=l*p+u*E+f*R,r[7]=l*h+u*S+f*C,r[2]=d*y+m*T+x*B,r[5]=d*p+m*E+x*R,r[8]=d*h+m*S+x*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8];return e*a*u-e*o*l-n*r*u+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],f=u*a-o*l,d=o*c-u*r,m=l*r-a*c,x=e*f+n*d+s*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/x;return t[0]=f*y,t[1]=(s*l-u*n)*y,t[2]=(o*n-s*a)*y,t[3]=d*y,t[4]=(u*e-s*c)*y,t[5]=(s*r-o*e)*y,t[6]=m*y,t[7]=(n*c-l*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Ps.makeScale(t,e)),this}rotate(t){return this.premultiply(Ps.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ps.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ps=new Rt;function $o(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function cs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function $c(){let i=cs("canvas");return i.style.display="block",i}var Xa={};function Si(i){i in Xa||(Xa[i]=!0,console.warn(i))}function Kc(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Qc(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function jc(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var zt={enabled:!0,workingColorSpace:fi,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Xt&&(i.r=tn(i.r),i.g=tn(i.g),i.b=tn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Xt&&(i.r=ni(i.r),i.g=ni(i.g),i.b=ni(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===pn?Es:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function tn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ni(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var qa=[.64,.33,.3,.6,.15,.06],Ya=[.2126,.7152,.0722],Za=[.3127,.329],Ja=new Rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$a=new Rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);zt.define({[fi]:{primaries:qa,whitePoint:Za,transfer:Es,toXYZ:Ja,fromXYZ:$a,luminanceCoefficients:Ya,workingColorSpaceConfig:{unpackColorSpace:me},outputColorSpaceConfig:{drawingBufferColorSpace:me}},[me]:{primaries:qa,whitePoint:Za,transfer:Xt,toXYZ:Ja,fromXYZ:$a,luminanceCoefficients:Ya,outputColorSpaceConfig:{drawingBufferColorSpace:me}}});var kn,Wr=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{kn===void 0&&(kn=cs("canvas")),kn.width=t.width,kn.height=t.height;let n=kn.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=kn}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=cs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=tn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(tn(e[n]/255)*255):e[n]=tn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},tl=0,ls=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:tl++}),this.uuid=Ii(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ls(s[a].image)):r.push(Ls(s[a]))}else r=Ls(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ls(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Wr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var el=0,xe=class i extends vn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ln,s=Ln,r=He,a=Dn,o=Ne,c=en,l=i.DEFAULT_ANISOTROPY,u=pn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:el++}),this.uuid=Ii(),this.name="",this.source=new ls(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Yt(0,0),this.repeat=new Yt(1,1),this.center=new Yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Bo)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case pr:t.x=t.x-Math.floor(t.x);break;case Ln:t.x=t.x<0?0:1;break;case mr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case pr:t.y=t.y-Math.floor(t.y);break;case Ln:t.y=t.y<0?0:1;break;case mr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};xe.DEFAULT_IMAGE=null;xe.DEFAULT_MAPPING=Bo;xe.DEFAULT_ANISOTROPY=1;var ie=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],u=c[4],f=c[8],d=c[1],m=c[5],x=c[9],y=c[2],p=c[6],h=c[10];if(Math.abs(u-d)<.01&&Math.abs(f-y)<.01&&Math.abs(x-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+y)<.1&&Math.abs(x+p)<.1&&Math.abs(l+m+h-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(l+1)/2,S=(m+1)/2,B=(h+1)/2,R=(u+d)/4,C=(f+y)/4,D=(x+p)/4;return E>S&&E>B?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=R/n,r=C/n):S>B?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=R/s,r=D/s):B<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(B),n=C/r,s=D/r),this.set(n,s,r,e),this}let T=Math.sqrt((p-x)*(p-x)+(f-y)*(f-y)+(d-u)*(d-u));return Math.abs(T)<.001&&(T=1),this.x=(p-x)/T,this.y=(f-y)/T,this.z=(d-u)/T,this.w=Math.acos((l+m+h-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xr=class extends vn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ie(0,0,t,e),this.scissorTest=!1,this.viewport=new ie(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:He,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new xe(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ls(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},nn=class extends Xr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},hs=class extends xe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=Ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var qr=class extends xe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=Ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],u=n[s+2],f=n[s+3],d=r[a+0],m=r[a+1],x=r[a+2],y=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f;return}if(o===1){t[e+0]=d,t[e+1]=m,t[e+2]=x,t[e+3]=y;return}if(f!==y||c!==d||l!==m||u!==x){let p=1-o,h=c*d+l*m+u*x+f*y,T=h>=0?1:-1,E=1-h*h;if(E>Number.EPSILON){let B=Math.sqrt(E),R=Math.atan2(B,h*T);p=Math.sin(p*R)/B,o=Math.sin(o*R)/B}let S=o*T;if(c=c*p+d*S,l=l*p+m*S,u=u*p+x*S,f=f*p+y*S,p===1-o){let B=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=B,l*=B,u*=B,f*=B}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],u=n[s+3],f=r[a],d=r[a+1],m=r[a+2],x=r[a+3];return t[e]=o*x+u*f+c*m-l*d,t[e+1]=c*x+u*d+l*f-o*m,t[e+2]=l*x+u*m+o*d-c*f,t[e+3]=u*x-o*f-c*d-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(s/2),f=o(r/2),d=c(n/2),m=c(s/2),x=c(r/2);switch(a){case"XYZ":this._x=d*u*f+l*m*x,this._y=l*m*f-d*u*x,this._z=l*u*x+d*m*f,this._w=l*u*f-d*m*x;break;case"YXZ":this._x=d*u*f+l*m*x,this._y=l*m*f-d*u*x,this._z=l*u*x-d*m*f,this._w=l*u*f+d*m*x;break;case"ZXY":this._x=d*u*f-l*m*x,this._y=l*m*f+d*u*x,this._z=l*u*x+d*m*f,this._w=l*u*f-d*m*x;break;case"ZYX":this._x=d*u*f-l*m*x,this._y=l*m*f+d*u*x,this._z=l*u*x-d*m*f,this._w=l*u*f+d*m*x;break;case"YZX":this._x=d*u*f+l*m*x,this._y=l*m*f+d*u*x,this._z=l*u*x-d*m*f,this._w=l*u*f-d*m*x;break;case"XZY":this._x=d*u*f-l*m*x,this._y=l*m*f-d*u*x,this._z=l*u*x+d*m*f,this._w=l*u*f+d*m*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],u=e[6],f=e[10],d=n+o+f;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(u-c)*m,this._y=(r-l)*m,this._z=(a-s)*m}else if(n>o&&n>f){let m=2*Math.sqrt(1+n-o-f);this._w=(u-c)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+l)/m}else if(o>f){let m=2*Math.sqrt(1+o-n-f);this._w=(r-l)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(c+u)/m}else{let m=2*Math.sqrt(1+f-n-o);this._w=(a-s)/m,this._x=(r+l)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ge(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-s*o,this._w=a*u-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let m=1-e;return this._w=m*a+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,o),f=Math.sin((1-e)*u)/l,d=Math.sin(e*u)/l;return this._w=a*f+this._w*d,this._x=n*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ka.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ka.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),u=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+c*l+a*f-o*u,this.y=n+c*u+o*l-r*f,this.z=s+c*f+r*u-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ds.copy(this).projectOnVector(t),this.sub(Ds)}reflect(t){return this.sub(Ds.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ds=new O,Ka=new yn,Nn=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Pe.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Pe.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Pe.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Pe):Pe.fromBufferAttribute(r,a),Pe.applyMatrix4(t.matrixWorld),this.expandByPoint(Pe);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ui.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ui.copy(n.boundingBox)),Ui.applyMatrix4(t.matrixWorld),this.union(Ui)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Pe),Pe.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(xi),Ni.subVectors(this.max,xi),Vn.subVectors(t.a,xi),Hn.subVectors(t.b,xi),Gn.subVectors(t.c,xi),cn.subVectors(Hn,Vn),ln.subVectors(Gn,Hn),Sn.subVectors(Vn,Gn);let e=[0,-cn.z,cn.y,0,-ln.z,ln.y,0,-Sn.z,Sn.y,cn.z,0,-cn.x,ln.z,0,-ln.x,Sn.z,0,-Sn.x,-cn.y,cn.x,0,-ln.y,ln.x,0,-Sn.y,Sn.x,0];return!Us(e,Vn,Hn,Gn,Ni)||(e=[1,0,0,0,1,0,0,0,1],!Us(e,Vn,Hn,Gn,Ni))?!1:(Fi.crossVectors(cn,ln),e=[Fi.x,Fi.y,Fi.z],Us(e,Vn,Hn,Gn,Ni))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pe).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Pe).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xe[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xe[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xe[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xe[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xe[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xe[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xe[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xe[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xe),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Xe=[new O,new O,new O,new O,new O,new O,new O,new O],Pe=new O,Ui=new Nn,Vn=new O,Hn=new O,Gn=new O,cn=new O,ln=new O,Sn=new O,xi=new O,Ni=new O,Fi=new O,bn=new O;function Us(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){bn.fromArray(i,r);let o=s.x*Math.abs(bn.x)+s.y*Math.abs(bn.y)+s.z*Math.abs(bn.z),c=t.dot(bn),l=e.dot(bn),u=n.dot(bn);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var nl=new Nn,vi=new O,Ns=new O,wi=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):nl.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;vi.subVectors(t,this.center);let e=vi.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(vi,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ns.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(vi.copy(t.center).add(Ns)),this.expandByPoint(vi.copy(t.center).sub(Ns))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},qe=new O,Fs=new O,Oi=new O,hn=new O,Os=new O,Bi=new O,Bs=new O,Yr=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,qe)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=qe.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(qe.copy(this.origin).addScaledVector(this.direction,e),qe.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Fs.copy(t).add(e).multiplyScalar(.5),Oi.copy(e).sub(t).normalize(),hn.copy(this.origin).sub(Fs);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Oi),o=hn.dot(this.direction),c=-hn.dot(Oi),l=hn.lengthSq(),u=Math.abs(1-a*a),f,d,m,x;if(u>0)if(f=a*c-o,d=a*o-c,x=r*u,f>=0)if(d>=-x)if(d<=x){let y=1/u;f*=y,d*=y,m=f*(f+a*d+2*o)+d*(a*f+d+2*c)+l}else d=r,f=Math.max(0,-(a*d+o)),m=-f*f+d*(d+2*c)+l;else d=-r,f=Math.max(0,-(a*d+o)),m=-f*f+d*(d+2*c)+l;else d<=-x?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-c),r),m=-f*f+d*(d+2*c)+l):d<=x?(f=0,d=Math.min(Math.max(-r,-c),r),m=d*(d+2*c)+l):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-c),r),m=-f*f+d*(d+2*c)+l);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),m=-f*f+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Fs).addScaledVector(Oi,d),m}intersectSphere(t,e){qe.subVectors(t.center,this.origin);let n=qe.dot(this.direction),s=qe.dot(qe)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),u>=0?(r=(t.min.y-d.y)*u,a=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,a=(t.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-d.z)*f,c=(t.max.z-d.z)*f):(o=(t.max.z-d.z)*f,c=(t.min.z-d.z)*f),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,qe)!==null}intersectTriangle(t,e,n,s,r){Os.subVectors(e,t),Bi.subVectors(n,t),Bs.crossVectors(Os,Bi);let a=this.direction.dot(Bs),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;hn.subVectors(this.origin,t);let c=o*this.direction.dot(Bi.crossVectors(hn,Bi));if(c<0)return null;let l=o*this.direction.dot(Os.cross(hn));if(l<0||c+l>a)return null;let u=-o*hn.dot(Bs);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},re=class i{constructor(t,e,n,s,r,a,o,c,l,u,f,d,m,x,y,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,u,f,d,m,x,y,p)}set(t,e,n,s,r,a,o,c,l,u,f,d,m,x,y,p){let h=this.elements;return h[0]=t,h[4]=e,h[8]=n,h[12]=s,h[1]=r,h[5]=a,h[9]=o,h[13]=c,h[2]=l,h[6]=u,h[10]=f,h[14]=d,h[3]=m,h[7]=x,h[11]=y,h[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Wn.setFromMatrixColumn(t,0).length(),r=1/Wn.setFromMatrixColumn(t,1).length(),a=1/Wn.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=a*u,m=a*f,x=o*u,y=o*f;e[0]=c*u,e[4]=-c*f,e[8]=l,e[1]=m+x*l,e[5]=d-y*l,e[9]=-o*c,e[2]=y-d*l,e[6]=x+m*l,e[10]=a*c}else if(t.order==="YXZ"){let d=c*u,m=c*f,x=l*u,y=l*f;e[0]=d+y*o,e[4]=x*o-m,e[8]=a*l,e[1]=a*f,e[5]=a*u,e[9]=-o,e[2]=m*o-x,e[6]=y+d*o,e[10]=a*c}else if(t.order==="ZXY"){let d=c*u,m=c*f,x=l*u,y=l*f;e[0]=d-y*o,e[4]=-a*f,e[8]=x+m*o,e[1]=m+x*o,e[5]=a*u,e[9]=y-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let d=a*u,m=a*f,x=o*u,y=o*f;e[0]=c*u,e[4]=x*l-m,e[8]=d*l+y,e[1]=c*f,e[5]=y*l+d,e[9]=m*l-x,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let d=a*c,m=a*l,x=o*c,y=o*l;e[0]=c*u,e[4]=y-d*f,e[8]=x*f+m,e[1]=f,e[5]=a*u,e[9]=-o*u,e[2]=-l*u,e[6]=m*f+x,e[10]=d-y*f}else if(t.order==="XZY"){let d=a*c,m=a*l,x=o*c,y=o*l;e[0]=c*u,e[4]=-f,e[8]=l*u,e[1]=d*f+y,e[5]=a*u,e[9]=m*f-x,e[2]=x*f-m,e[6]=o*u,e[10]=y*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(il,t,sl)}lookAt(t,e,n){let s=this.elements;return ye.subVectors(t,e),ye.lengthSq()===0&&(ye.z=1),ye.normalize(),un.crossVectors(n,ye),un.lengthSq()===0&&(Math.abs(n.z)===1?ye.x+=1e-4:ye.z+=1e-4,ye.normalize(),un.crossVectors(n,ye)),un.normalize(),zi.crossVectors(ye,un),s[0]=un.x,s[4]=zi.x,s[8]=ye.x,s[1]=un.y,s[5]=zi.y,s[9]=ye.y,s[2]=un.z,s[6]=zi.z,s[10]=ye.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],f=n[5],d=n[9],m=n[13],x=n[2],y=n[6],p=n[10],h=n[14],T=n[3],E=n[7],S=n[11],B=n[15],R=s[0],C=s[4],D=s[8],M=s[12],v=s[1],w=s[5],q=s[9],z=s[13],W=s[2],$=s[6],H=s[10],j=s[14],V=s[3],it=s[7],lt=s[11],vt=s[15];return r[0]=a*R+o*v+c*W+l*V,r[4]=a*C+o*w+c*$+l*it,r[8]=a*D+o*q+c*H+l*lt,r[12]=a*M+o*z+c*j+l*vt,r[1]=u*R+f*v+d*W+m*V,r[5]=u*C+f*w+d*$+m*it,r[9]=u*D+f*q+d*H+m*lt,r[13]=u*M+f*z+d*j+m*vt,r[2]=x*R+y*v+p*W+h*V,r[6]=x*C+y*w+p*$+h*it,r[10]=x*D+y*q+p*H+h*lt,r[14]=x*M+y*z+p*j+h*vt,r[3]=T*R+E*v+S*W+B*V,r[7]=T*C+E*w+S*$+B*it,r[11]=T*D+E*q+S*H+B*lt,r[15]=T*M+E*z+S*j+B*vt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],u=t[2],f=t[6],d=t[10],m=t[14],x=t[3],y=t[7],p=t[11],h=t[15];return x*(+r*c*f-s*l*f-r*o*d+n*l*d+s*o*m-n*c*m)+y*(+e*c*m-e*l*d+r*a*d-s*a*m+s*l*u-r*c*u)+p*(+e*l*f-e*o*m-r*a*f+n*a*m+r*o*u-n*l*u)+h*(-s*o*u-e*c*f+e*o*d+s*a*f-n*a*d+n*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],f=t[9],d=t[10],m=t[11],x=t[12],y=t[13],p=t[14],h=t[15],T=f*p*l-y*d*l+y*c*m-o*p*m-f*c*h+o*d*h,E=x*d*l-u*p*l-x*c*m+a*p*m+u*c*h-a*d*h,S=u*y*l-x*f*l+x*o*m-a*y*m-u*o*h+a*f*h,B=x*f*c-u*y*c-x*o*d+a*y*d+u*o*p-a*f*p,R=e*T+n*E+s*S+r*B;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/R;return t[0]=T*C,t[1]=(y*d*r-f*p*r-y*s*m+n*p*m+f*s*h-n*d*h)*C,t[2]=(o*p*r-y*c*r+y*s*l-n*p*l-o*s*h+n*c*h)*C,t[3]=(f*c*r-o*d*r-f*s*l+n*d*l+o*s*m-n*c*m)*C,t[4]=E*C,t[5]=(u*p*r-x*d*r+x*s*m-e*p*m-u*s*h+e*d*h)*C,t[6]=(x*c*r-a*p*r-x*s*l+e*p*l+a*s*h-e*c*h)*C,t[7]=(a*d*r-u*c*r+u*s*l-e*d*l-a*s*m+e*c*m)*C,t[8]=S*C,t[9]=(x*f*r-u*y*r-x*n*m+e*y*m+u*n*h-e*f*h)*C,t[10]=(a*y*r-x*o*r+x*n*l-e*y*l-a*n*h+e*o*h)*C,t[11]=(u*o*r-a*f*r-u*n*l+e*f*l+a*n*m-e*o*m)*C,t[12]=B*C,t[13]=(u*y*s-x*f*s+x*n*d-e*y*d-u*n*p+e*f*p)*C,t[14]=(x*o*s-a*y*s-x*n*c+e*y*c+a*n*p-e*o*p)*C,t[15]=(a*f*s-u*o*s+u*n*c-e*f*c-a*n*d+e*o*d)*C,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+n,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,u=a+a,f=o+o,d=r*l,m=r*u,x=r*f,y=a*u,p=a*f,h=o*f,T=c*l,E=c*u,S=c*f,B=n.x,R=n.y,C=n.z;return s[0]=(1-(y+h))*B,s[1]=(m+S)*B,s[2]=(x-E)*B,s[3]=0,s[4]=(m-S)*R,s[5]=(1-(d+h))*R,s[6]=(p+T)*R,s[7]=0,s[8]=(x+E)*C,s[9]=(p-T)*C,s[10]=(1-(d+y))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Wn.set(s[0],s[1],s[2]).length(),a=Wn.set(s[4],s[5],s[6]).length(),o=Wn.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Le.copy(this);let l=1/r,u=1/a,f=1/o;return Le.elements[0]*=l,Le.elements[1]*=l,Le.elements[2]*=l,Le.elements[4]*=u,Le.elements[5]*=u,Le.elements[6]*=u,Le.elements[8]*=f,Le.elements[9]*=f,Le.elements[10]*=f,e.setFromRotationMatrix(Le),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=je){let c=this.elements,l=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),m,x;if(o===je)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===os)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=je){let c=this.elements,l=1/(e-t),u=1/(n-s),f=1/(a-r),d=(e+t)*l,m=(n+s)*u,x,y;if(o===je)x=(a+r)*f,y=-2*f;else if(o===os)x=r*f,y=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=y,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Wn=new O,Le=new re,il=new O(0,0,0),sl=new O(1,1,1),un=new O,zi=new O,ye=new O,Qa=new re,ja=new yn,sn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],f=s[2],d=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ge(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ge(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ge(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ge(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Qa.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Qa,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ja.setFromEuler(this),this.setFromQuaternion(ja,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};sn.DEFAULT_ORDER="XYZ";var us=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},rl=0,to=new O,Xn=new yn,Ye=new re,ki=new O,yi=new O,al=new O,ol=new yn,eo=new O(1,0,0),no=new O(0,1,0),io=new O(0,0,1),so={type:"added"},cl={type:"removed"},qn={type:"childadded",child:null},zs={type:"childremoved",child:null},Be=class i extends vn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rl++}),this.uuid=Ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new O,e=new sn,n=new yn,s=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new Rt}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new us,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Xn.setFromAxisAngle(t,e),this.quaternion.multiply(Xn),this}rotateOnWorldAxis(t,e){return Xn.setFromAxisAngle(t,e),this.quaternion.premultiply(Xn),this}rotateX(t){return this.rotateOnAxis(eo,t)}rotateY(t){return this.rotateOnAxis(no,t)}rotateZ(t){return this.rotateOnAxis(io,t)}translateOnAxis(t,e){return to.copy(t).applyQuaternion(this.quaternion),this.position.add(to.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(eo,t)}translateY(t){return this.translateOnAxis(no,t)}translateZ(t){return this.translateOnAxis(io,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ye.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ki.copy(t):ki.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),yi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ye.lookAt(yi,ki,this.up):Ye.lookAt(ki,yi,this.up),this.quaternion.setFromRotationMatrix(Ye),s&&(Ye.extractRotation(s.matrixWorld),Xn.setFromRotationMatrix(Ye),this.quaternion.premultiply(Xn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(so),qn.child=t,this.dispatchEvent(qn),qn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(cl),zs.child=t,this.dispatchEvent(zs),zs.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ye.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ye.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ye),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(so),qn.child=t,this.dispatchEvent(qn),qn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yi,t,al),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yi,ol,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),u=a(t.images),f=a(t.shapes),d=a(t.skeletons),m=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Be.DEFAULT_UP=new O(0,1,0);Be.DEFAULT_MATRIX_AUTO_UPDATE=!0;Be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var De=new O,Ze=new O,ks=new O,Je=new O,Yn=new O,Zn=new O,ro=new O,Vs=new O,Hs=new O,Gs=new O,Ws=new ie,Xs=new ie,qs=new ie,In=class i{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),De.subVectors(t,e),s.cross(De);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){De.subVectors(s,e),Ze.subVectors(n,e),ks.subVectors(t,e);let a=De.dot(De),o=De.dot(Ze),c=De.dot(ks),l=Ze.dot(Ze),u=Ze.dot(ks),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,m=(l*c-o*u)*d,x=(a*u-o*c)*d;return r.set(1-m-x,x,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Je)===null?!1:Je.x>=0&&Je.y>=0&&Je.x+Je.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Je)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Je.x),c.addScaledVector(a,Je.y),c.addScaledVector(o,Je.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ws.setScalar(0),Xs.setScalar(0),qs.setScalar(0),Ws.fromBufferAttribute(t,e),Xs.fromBufferAttribute(t,n),qs.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ws,r.x),a.addScaledVector(Xs,r.y),a.addScaledVector(qs,r.z),a}static isFrontFacing(t,e,n,s){return De.subVectors(n,e),Ze.subVectors(t,e),De.cross(Ze).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return De.subVectors(this.c,this.b),Ze.subVectors(this.a,this.b),De.cross(Ze).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Yn.subVectors(s,n),Zn.subVectors(r,n),Vs.subVectors(t,n);let c=Yn.dot(Vs),l=Zn.dot(Vs);if(c<=0&&l<=0)return e.copy(n);Hs.subVectors(t,s);let u=Yn.dot(Hs),f=Zn.dot(Hs);if(u>=0&&f<=u)return e.copy(s);let d=c*f-u*l;if(d<=0&&c>=0&&u<=0)return a=c/(c-u),e.copy(n).addScaledVector(Yn,a);Gs.subVectors(t,r);let m=Yn.dot(Gs),x=Zn.dot(Gs);if(x>=0&&m<=x)return e.copy(r);let y=m*l-c*x;if(y<=0&&l>=0&&x<=0)return o=l/(l-x),e.copy(n).addScaledVector(Zn,o);let p=u*x-m*f;if(p<=0&&f-u>=0&&m-x>=0)return ro.subVectors(r,s),o=(f-u)/(f-u+(m-x)),e.copy(s).addScaledVector(ro,o);let h=1/(p+y+d);return a=y*h,o=d*h,e.copy(n).addScaledVector(Yn,a).addScaledVector(Zn,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ko={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},dn={h:0,s:0,l:0},Vi={h:0,s:0,l:0};function Ys(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Gt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=me){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,zt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=zt.workingColorSpace){return this.r=t,this.g=e,this.b=n,zt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=zt.workingColorSpace){if(t=Jc(t,1),e=ge(e,0,1),n=ge(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ys(a,r,t+1/3),this.g=Ys(a,r,t),this.b=Ys(a,r,t-1/3)}return zt.toWorkingColorSpace(this,s),this}setStyle(t,e=me){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=me){let n=Ko[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=tn(t.r),this.g=tn(t.g),this.b=tn(t.b),this}copyLinearToSRGB(t){return this.r=ni(t.r),this.g=ni(t.g),this.b=ni(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=me){return zt.fromWorkingColorSpace(ue.copy(this),t),Math.round(ge(ue.r*255,0,255))*65536+Math.round(ge(ue.g*255,0,255))*256+Math.round(ge(ue.b*255,0,255))}getHexString(t=me){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=zt.workingColorSpace){zt.fromWorkingColorSpace(ue.copy(this),e);let n=ue.r,s=ue.g,r=ue.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=u<=.5?f/(a+o):f/(2-a-o),a){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=zt.workingColorSpace){return zt.fromWorkingColorSpace(ue.copy(this),e),t.r=ue.r,t.g=ue.g,t.b=ue.b,t}getStyle(t=me){zt.fromWorkingColorSpace(ue.copy(this),t);let e=ue.r,n=ue.g,s=ue.b;return t!==me?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(dn),this.setHSL(dn.h+t,dn.s+e,dn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(dn),t.getHSL(Vi);let n=Is(dn.h,Vi.h,e),s=Is(dn.s,Vi.s,e),r=Is(dn.l,Vi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ue=new Gt;Gt.NAMES=Ko;var ll=0,li=class extends vn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ll++}),this.uuid=Ii(),this.name="",this.blending=ti,this.side=xn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ir,this.blendDst=sr,this.blendEquation=Rn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=si,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ha,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zn,this.stencilZFail=zn,this.stencilZPass=zn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ti&&(n.blending=this.blending),this.side!==xn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ir&&(n.blendSrc=this.blendSrc),this.blendDst!==sr&&(n.blendDst=this.blendDst),this.blendEquation!==Rn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==si&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ha&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==zn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==zn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},hi=class extends li{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=Oo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var se=new O,Hi=new Yt,Ae=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ga,this.updateRanges=[],this.gpuType=Qe,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Hi.fromBufferAttribute(this,e),Hi.applyMatrix3(t),this.setXY(e,Hi.x,Hi.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)se.fromBufferAttribute(this,e),se.applyMatrix3(t),this.setXYZ(e,se.x,se.y,se.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)se.fromBufferAttribute(this,e),se.applyMatrix4(t),this.setXYZ(e,se.x,se.y,se.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)se.fromBufferAttribute(this,e),se.applyNormalMatrix(t),this.setXYZ(e,se.x,se.y,se.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)se.fromBufferAttribute(this,e),se.transformDirection(t),this.setXYZ(e,se.x,se.y,se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=_i(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=pe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=_i(e,this.array)),e}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=_i(e,this.array)),e}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=_i(e,this.array)),e}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=_i(e,this.array)),e}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),s=pe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),s=pe(s,this.array),r=pe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ga&&(t.usage=this.usage),t}};var ds=class extends Ae{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var fs=class extends Ae{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Oe=class extends Ae{constructor(t,e,n){super(new Float32Array(t),e,n)}},hl=0,we=new re,Zs=new Be,Jn=new O,Me=new Nn,Mi=new Nn,ce=new O,rn=class i extends vn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hl++}),this.uuid=Ii(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new($o(t)?fs:ds)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Rt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return we.makeRotationFromQuaternion(t),this.applyMatrix4(we),this}rotateX(t){return we.makeRotationX(t),this.applyMatrix4(we),this}rotateY(t){return we.makeRotationY(t),this.applyMatrix4(we),this}rotateZ(t){return we.makeRotationZ(t),this.applyMatrix4(we),this}translate(t,e,n){return we.makeTranslation(t,e,n),this.applyMatrix4(we),this}scale(t,e,n){return we.makeScale(t,e,n),this.applyMatrix4(we),this}lookAt(t){return Zs.lookAt(t),Zs.updateMatrix(),this.applyMatrix4(Zs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Jn).negate(),this.translate(Jn.x,Jn.y,Jn.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Oe(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Me.setFromBufferAttribute(r),this.morphTargetsRelative?(ce.addVectors(this.boundingBox.min,Me.min),this.boundingBox.expandByPoint(ce),ce.addVectors(this.boundingBox.max,Me.max),this.boundingBox.expandByPoint(ce)):(this.boundingBox.expandByPoint(Me.min),this.boundingBox.expandByPoint(Me.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(Me.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Mi.setFromBufferAttribute(o),this.morphTargetsRelative?(ce.addVectors(Me.min,Mi.min),Me.expandByPoint(ce),ce.addVectors(Me.max,Mi.max),Me.expandByPoint(ce)):(Me.expandByPoint(Mi.min),Me.expandByPoint(Mi.max))}Me.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ce.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ce));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)ce.fromBufferAttribute(o,l),c&&(Jn.fromBufferAttribute(t,l),ce.add(Jn)),s=Math.max(s,n.distanceToSquared(ce))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ae(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let D=0;D<n.count;D++)o[D]=new O,c[D]=new O;let l=new O,u=new O,f=new O,d=new Yt,m=new Yt,x=new Yt,y=new O,p=new O;function h(D,M,v){l.fromBufferAttribute(n,D),u.fromBufferAttribute(n,M),f.fromBufferAttribute(n,v),d.fromBufferAttribute(r,D),m.fromBufferAttribute(r,M),x.fromBufferAttribute(r,v),u.sub(l),f.sub(l),m.sub(d),x.sub(d);let w=1/(m.x*x.y-x.x*m.y);isFinite(w)&&(y.copy(u).multiplyScalar(x.y).addScaledVector(f,-m.y).multiplyScalar(w),p.copy(f).multiplyScalar(m.x).addScaledVector(u,-x.x).multiplyScalar(w),o[D].add(y),o[M].add(y),o[v].add(y),c[D].add(p),c[M].add(p),c[v].add(p))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let D=0,M=T.length;D<M;++D){let v=T[D],w=v.start,q=v.count;for(let z=w,W=w+q;z<W;z+=3)h(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let E=new O,S=new O,B=new O,R=new O;function C(D){B.fromBufferAttribute(s,D),R.copy(B);let M=o[D];E.copy(M),E.sub(B.multiplyScalar(B.dot(M))).normalize(),S.crossVectors(R,M);let w=S.dot(c[D])<0?-1:1;a.setXYZW(D,E.x,E.y,E.z,w)}for(let D=0,M=T.length;D<M;++D){let v=T[D],w=v.start,q=v.count;for(let z=w,W=w+q;z<W;z+=3)C(t.getX(z+0)),C(t.getX(z+1)),C(t.getX(z+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ae(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let s=new O,r=new O,a=new O,o=new O,c=new O,l=new O,u=new O,f=new O;if(t)for(let d=0,m=t.count;d<m;d+=3){let x=t.getX(d+0),y=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,p),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(n,x),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,p),o.add(u),c.add(u),l.add(u),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,m=e.count;d<m;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ce.fromBufferAttribute(t,e),ce.normalize(),t.setXYZ(e,ce.x,ce.y,ce.z)}toNonIndexed(){function t(o,c){let l=o.array,u=o.itemSize,f=o.normalized,d=new l.constructor(c.length*u),m=0,x=0;for(let y=0,p=c.length;y<p;y++){o.isInterleavedBufferAttribute?m=c[y]*o.data.stride+o.offset:m=c[y]*u;for(let h=0;h<u;h++)d[x++]=l[m++]}return new Ae(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,f=l.length;u<f;u++){let d=l[u],m=t(d,n);c.push(m)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let f=0,d=l.length;f<d;f++){let m=l[f];u.push(m.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],f=r[l];for(let d=0,m=f.length;d<m;d++)u.push(f[d].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,u=a.length;l<u;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ao=new re,En=new Yr,Gi=new wi,oo=new O,Wi=new O,Xi=new O,qi=new O,Js=new O,Yi=new O,co=new O,Zi=new O,be=class extends Be{constructor(t=new rn,e=new hi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Yi.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=o[c],f=r[c];u!==0&&(Js.fromBufferAttribute(f,t),a?Yi.addScaledVector(Js,u):Yi.addScaledVector(Js.sub(e),u))}e.add(Yi)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Gi.copy(n.boundingSphere),Gi.applyMatrix4(r),En.copy(t.ray).recast(t.near),!(Gi.containsPoint(En.origin)===!1&&(En.intersectSphere(Gi,oo)===null||En.origin.distanceToSquared(oo)>(t.far-t.near)**2))&&(ao.copy(r).invert(),En.copy(t.ray).applyMatrix4(ao),!(n.boundingBox!==null&&En.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,En)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,d=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,y=d.length;x<y;x++){let p=d[x],h=a[p.materialIndex],T=Math.max(p.start,m.start),E=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let S=T,B=E;S<B;S+=3){let R=o.getX(S),C=o.getX(S+1),D=o.getX(S+2);s=Ji(this,h,t,n,l,u,f,R,C,D),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,m.start),y=Math.min(o.count,m.start+m.count);for(let p=x,h=y;p<h;p+=3){let T=o.getX(p),E=o.getX(p+1),S=o.getX(p+2);s=Ji(this,a,t,n,l,u,f,T,E,S),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,y=d.length;x<y;x++){let p=d[x],h=a[p.materialIndex],T=Math.max(p.start,m.start),E=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let S=T,B=E;S<B;S+=3){let R=S,C=S+1,D=S+2;s=Ji(this,h,t,n,l,u,f,R,C,D),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,m.start),y=Math.min(c.count,m.start+m.count);for(let p=x,h=y;p<h;p+=3){let T=p,E=p+1,S=p+2;s=Ji(this,a,t,n,l,u,f,T,E,S),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function ul(i,t,e,n,s,r,a,o){let c;if(t.side===_e?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===xn,o),c===null)return null;Zi.copy(o),Zi.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Zi);return l<e.near||l>e.far?null:{distance:l,point:Zi.clone(),object:i}}function Ji(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,Wi),i.getVertexPosition(c,Xi),i.getVertexPosition(l,qi);let u=ul(i,t,e,n,Wi,Xi,qi,co);if(u){let f=new O;In.getBarycoord(co,Wi,Xi,qi,f),s&&(u.uv=In.getInterpolatedAttribute(s,o,c,l,f,new Yt)),r&&(u.uv1=In.getInterpolatedAttribute(r,o,c,l,f,new Yt)),a&&(u.normal=In.getInterpolatedAttribute(a,o,c,l,f,new O),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new O,materialIndex:0};In.getNormal(Wi,Xi,qi,d.normal),u.face=d,u.barycoord=f}return u}var Ai=class i extends rn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],f=[],d=0,m=0;x("z","y","x",-1,-1,n,e,t,a,r,0),x("z","y","x",1,-1,n,e,-t,a,r,1),x("x","z","y",1,1,t,n,e,s,a,2),x("x","z","y",1,-1,t,n,-e,s,a,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Oe(l,3)),this.setAttribute("normal",new Oe(u,3)),this.setAttribute("uv",new Oe(f,2));function x(y,p,h,T,E,S,B,R,C,D,M){let v=S/C,w=B/D,q=S/2,z=B/2,W=R/2,$=C+1,H=D+1,j=0,V=0,it=new O;for(let lt=0;lt<H;lt++){let vt=lt*w-z;for(let Lt=0;Lt<$;Lt++){let qt=Lt*v-q;it[y]=qt*T,it[p]=vt*E,it[h]=W,l.push(it.x,it.y,it.z),it[y]=0,it[p]=0,it[h]=R>0?1:-1,u.push(it.x,it.y,it.z),f.push(Lt/C),f.push(1-lt/D),j+=1}}for(let lt=0;lt<D;lt++)for(let vt=0;vt<C;vt++){let Lt=d+vt+$*lt,qt=d+vt+$*(lt+1),X=d+(vt+1)+$*(lt+1),tt=d+(vt+1)+$*lt;c.push(Lt,qt,tt),c.push(qt,X,tt),V+=6}o.addGroup(m,V,M),m+=V,d+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ui(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function de(i){let t={};for(let e=0;e<i.length;e++){let n=ui(i[e]);for(let s in n)t[s]=n[s]}return t}function dl(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Qo(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:zt.workingColorSpace}var fl={clone:ui,merge:de},pl=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ml=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ce=class extends li{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pl,this.fragmentShader=ml,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ui(t.uniforms),this.uniformsGroups=dl(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ps=class extends Be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=je}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},fn=new O,lo=new Yt,ho=new Yt,Se=class extends ps{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Gr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Rs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Gr*2*Math.atan(Math.tan(Rs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){fn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(fn.x,fn.y).multiplyScalar(-t/fn.z),fn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fn.x,fn.y).multiplyScalar(-t/fn.z)}getViewSize(t,e){return this.getViewBounds(t,lo,ho),e.subVectors(ho,lo)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Rs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},$n=-90,Kn=1,Zr=class extends Be{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Se($n,Kn,t,e);s.layers=this.layers,this.add(s);let r=new Se($n,Kn,t,e);r.layers=this.layers,this.add(r);let a=new Se($n,Kn,t,e);a.layers=this.layers,this.add(a);let o=new Se($n,Kn,t,e);o.layers=this.layers,this.add(o);let c=new Se($n,Kn,t,e);c.layers=this.layers,this.add(c);let l=new Se($n,Kn,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===je)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===os)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(f,d,m),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},ms=class extends xe{constructor(t,e,n,s,r,a,o,c,l,u){t=t!==void 0?t:[],e=e!==void 0?e:ri,super(t,e,n,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Jr=class extends nn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ms(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:He}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ai(5,5,5),r=new Ce({name:"CubemapFromEquirect",uniforms:ui(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:_e,blending:gn});r.uniforms.tEquirect.value=e;let a=new be(s,r),o=e.minFilter;return e.minFilter===Dn&&(e.minFilter=He),new Zr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},$s=new O,gl=new O,_l=new Rt,Ke=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=$s.subVectors(n,e).cross(gl.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta($s),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||_l.getNormalMatrix(t),s=this.coplanarPoint($s).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Tn=new wi,$i=new O,gs=class{constructor(t=new Ke,e=new Ke,n=new Ke,s=new Ke,r=new Ke,a=new Ke){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=je){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],u=s[5],f=s[6],d=s[7],m=s[8],x=s[9],y=s[10],p=s[11],h=s[12],T=s[13],E=s[14],S=s[15];if(n[0].setComponents(c-r,d-l,p-m,S-h).normalize(),n[1].setComponents(c+r,d+l,p+m,S+h).normalize(),n[2].setComponents(c+a,d+u,p+x,S+T).normalize(),n[3].setComponents(c-a,d-u,p-x,S-T).normalize(),n[4].setComponents(c-o,d-f,p-y,S-E).normalize(),e===je)n[5].setComponents(c+o,d+f,p+y,S+E).normalize();else if(e===os)n[5].setComponents(o,f,y,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Tn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Tn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Tn)}intersectsSprite(t){return Tn.center.set(0,0,0),Tn.radius=.7071067811865476,Tn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Tn)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if($i.x=s.normal.x>0?t.max.x:t.min.x,$i.y=s.normal.y>0?t.max.y:t.min.y,$i.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint($i)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function jo(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function xl(i){let t=new WeakMap;function e(o,c){let l=o.array,u=o.usage,f=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,u),o.onUploadCallback();let m;if(l instanceof Float32Array)m=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=i.SHORT;else if(l instanceof Uint32Array)m=i.UNSIGNED_INT;else if(l instanceof Int32Array)m=i.INT;else if(l instanceof Int8Array)m=i.BYTE;else if(l instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,c,l){let u=c.array,f=c.updateRanges;if(i.bindBuffer(l,o),f.length===0)i.bufferSubData(l,0,u);else{f.sort((m,x)=>m.start-x.start);let d=0;for(let m=1;m<f.length;m++){let x=f[d],y=f[m];y.start<=x.start+x.count+1?x.count=Math.max(x.count,y.start+y.count-x.start):(++d,f[d]=y)}f.length=d+1;for(let m=0,x=f.length;m<x;m++){let y=f[m];i.bufferSubData(l,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var _s=class i extends rn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,u=c+1,f=t/o,d=e/c,m=[],x=[],y=[],p=[];for(let h=0;h<u;h++){let T=h*d-a;for(let E=0;E<l;E++){let S=E*f-r;x.push(S,-T,0),y.push(0,0,1),p.push(E/o),p.push(1-h/c)}}for(let h=0;h<c;h++)for(let T=0;T<o;T++){let E=T+l*h,S=T+l*(h+1),B=T+1+l*(h+1),R=T+1+l*h;m.push(E,S,R),m.push(S,B,R)}this.setIndex(m),this.setAttribute("position",new Oe(x,3)),this.setAttribute("normal",new Oe(y,3)),this.setAttribute("uv",new Oe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},vl=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yl=`#ifdef USE_ALPHAHASH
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
#endif`,Ml=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sl=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bl=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,El=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tl=`#ifdef USE_AOMAP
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
#endif`,wl=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Al=`#ifdef USE_BATCHING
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
#endif`,Cl=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rl=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Il=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pl=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ll=`#ifdef USE_IRIDESCENCE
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
#endif`,Dl=`#ifdef USE_BUMPMAP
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
#endif`,Ul=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Nl=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fl=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ol=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bl=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,zl=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,kl=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Vl=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Hl=`#define PI 3.141592653589793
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
} // validated`,Gl=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Wl=`vec3 transformedNormal = objectNormal;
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
#endif`,Xl=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ql=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yl=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zl=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jl="gl_FragColor = linearToOutputTexel( gl_FragColor );",$l=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Kl=`#ifdef USE_ENVMAP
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
#endif`,Ql=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,jl=`#ifdef USE_ENVMAP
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
#endif`,th=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,eh=`#ifdef USE_ENVMAP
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
#endif`,nh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ih=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ah=`#ifdef USE_GRADIENTMAP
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
}`,oh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ch=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hh=`uniform bool receiveShadow;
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
#endif`,uh=`#ifdef USE_ENVMAP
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
#endif`,dh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ph=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gh=`PhysicalMaterial material;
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
#endif`,_h=`struct PhysicalMaterial {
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
}`,xh=`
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
#endif`,vh=`#if defined( RE_IndirectDiffuse )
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
#endif`,yh=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mh=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sh=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bh=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Eh=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Th=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wh=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ah=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ch=`#if defined( USE_POINTS_UV )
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
#endif`,Rh=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ih=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ph=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Lh=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Dh=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Uh=`#ifdef USE_MORPHTARGETS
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
#endif`,Nh=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fh=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Oh=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Bh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kh=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Vh=`#ifdef USE_NORMALMAP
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
#endif`,Hh=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gh=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wh=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xh=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qh=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yh=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Zh=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jh=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$h=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Kh=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qh=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jh=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,eu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,iu=`float getShadowMask() {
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
}`,su=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ru=`#ifdef USE_SKINNING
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
#endif`,au=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ou=`#ifdef USE_SKINNING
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
#endif`,cu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,uu=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,du=`#ifdef USE_TRANSMISSION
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
#endif`,fu=`#ifdef USE_TRANSMISSION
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
#endif`,pu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_u=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vu=`uniform sampler2D t2D;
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
}`,yu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mu=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Su=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bu=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Eu=`#include <common>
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
}`,Tu=`#if DEPTH_PACKING == 3200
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
}`,wu=`#define DISTANCE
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
}`,Au=`#define DISTANCE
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
}`,Cu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ru=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Iu=`uniform float scale;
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
}`,Pu=`uniform vec3 diffuse;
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
}`,Lu=`#include <common>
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
}`,Du=`uniform vec3 diffuse;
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
}`,Uu=`#define LAMBERT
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
}`,Nu=`#define LAMBERT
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
}`,Fu=`#define MATCAP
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
}`,Ou=`#define MATCAP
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
}`,Bu=`#define NORMAL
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
}`,zu=`#define NORMAL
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
}`,ku=`#define PHONG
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
}`,Vu=`#define PHONG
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
}`,Hu=`#define STANDARD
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
}`,Gu=`#define STANDARD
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
}`,Wu=`#define TOON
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
}`,Xu=`#define TOON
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
}`,qu=`uniform float size;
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
}`,Yu=`uniform vec3 diffuse;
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
}`,Zu=`#include <common>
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
}`,Ju=`uniform vec3 color;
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
}`,$u=`uniform float rotation;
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
}`,Ku=`uniform vec3 diffuse;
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
}`,Pt={alphahash_fragment:vl,alphahash_pars_fragment:yl,alphamap_fragment:Ml,alphamap_pars_fragment:Sl,alphatest_fragment:bl,alphatest_pars_fragment:El,aomap_fragment:Tl,aomap_pars_fragment:wl,batching_pars_vertex:Al,batching_vertex:Cl,begin_vertex:Rl,beginnormal_vertex:Il,bsdfs:Pl,iridescence_fragment:Ll,bumpmap_pars_fragment:Dl,clipping_planes_fragment:Ul,clipping_planes_pars_fragment:Nl,clipping_planes_pars_vertex:Fl,clipping_planes_vertex:Ol,color_fragment:Bl,color_pars_fragment:zl,color_pars_vertex:kl,color_vertex:Vl,common:Hl,cube_uv_reflection_fragment:Gl,defaultnormal_vertex:Wl,displacementmap_pars_vertex:Xl,displacementmap_vertex:ql,emissivemap_fragment:Yl,emissivemap_pars_fragment:Zl,colorspace_fragment:Jl,colorspace_pars_fragment:$l,envmap_fragment:Kl,envmap_common_pars_fragment:Ql,envmap_pars_fragment:jl,envmap_pars_vertex:th,envmap_physical_pars_fragment:uh,envmap_vertex:eh,fog_vertex:nh,fog_pars_vertex:ih,fog_fragment:sh,fog_pars_fragment:rh,gradientmap_pars_fragment:ah,lightmap_pars_fragment:oh,lights_lambert_fragment:ch,lights_lambert_pars_fragment:lh,lights_pars_begin:hh,lights_toon_fragment:dh,lights_toon_pars_fragment:fh,lights_phong_fragment:ph,lights_phong_pars_fragment:mh,lights_physical_fragment:gh,lights_physical_pars_fragment:_h,lights_fragment_begin:xh,lights_fragment_maps:vh,lights_fragment_end:yh,logdepthbuf_fragment:Mh,logdepthbuf_pars_fragment:Sh,logdepthbuf_pars_vertex:bh,logdepthbuf_vertex:Eh,map_fragment:Th,map_pars_fragment:wh,map_particle_fragment:Ah,map_particle_pars_fragment:Ch,metalnessmap_fragment:Rh,metalnessmap_pars_fragment:Ih,morphinstance_vertex:Ph,morphcolor_vertex:Lh,morphnormal_vertex:Dh,morphtarget_pars_vertex:Uh,morphtarget_vertex:Nh,normal_fragment_begin:Fh,normal_fragment_maps:Oh,normal_pars_fragment:Bh,normal_pars_vertex:zh,normal_vertex:kh,normalmap_pars_fragment:Vh,clearcoat_normal_fragment_begin:Hh,clearcoat_normal_fragment_maps:Gh,clearcoat_pars_fragment:Wh,iridescence_pars_fragment:Xh,opaque_fragment:qh,packing:Yh,premultiplied_alpha_fragment:Zh,project_vertex:Jh,dithering_fragment:$h,dithering_pars_fragment:Kh,roughnessmap_fragment:Qh,roughnessmap_pars_fragment:jh,shadowmap_pars_fragment:tu,shadowmap_pars_vertex:eu,shadowmap_vertex:nu,shadowmask_pars_fragment:iu,skinbase_vertex:su,skinning_pars_vertex:ru,skinning_vertex:au,skinnormal_vertex:ou,specularmap_fragment:cu,specularmap_pars_fragment:lu,tonemapping_fragment:hu,tonemapping_pars_fragment:uu,transmission_fragment:du,transmission_pars_fragment:fu,uv_pars_fragment:pu,uv_pars_vertex:mu,uv_vertex:gu,worldpos_vertex:_u,background_vert:xu,background_frag:vu,backgroundCube_vert:yu,backgroundCube_frag:Mu,cube_vert:Su,cube_frag:bu,depth_vert:Eu,depth_frag:Tu,distanceRGBA_vert:wu,distanceRGBA_frag:Au,equirect_vert:Cu,equirect_frag:Ru,linedashed_vert:Iu,linedashed_frag:Pu,meshbasic_vert:Lu,meshbasic_frag:Du,meshlambert_vert:Uu,meshlambert_frag:Nu,meshmatcap_vert:Fu,meshmatcap_frag:Ou,meshnormal_vert:Bu,meshnormal_frag:zu,meshphong_vert:ku,meshphong_frag:Vu,meshphysical_vert:Hu,meshphysical_frag:Gu,meshtoon_vert:Wu,meshtoon_frag:Xu,points_vert:qu,points_frag:Yu,shadow_vert:Zu,shadow_frag:Ju,sprite_vert:$u,sprite_frag:Ku},et={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Rt},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Rt}},envmap:{envMap:{value:null},envMapRotation:{value:new Rt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Rt},normalScale:{value:new Yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0},uvTransform:{value:new Rt}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new Yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Rt},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0}}},Ve={basic:{uniforms:de([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.fog]),vertexShader:Pt.meshbasic_vert,fragmentShader:Pt.meshbasic_frag},lambert:{uniforms:de([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.fog,et.lights,{emissive:{value:new Gt(0)}}]),vertexShader:Pt.meshlambert_vert,fragmentShader:Pt.meshlambert_frag},phong:{uniforms:de([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.fog,et.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30}}]),vertexShader:Pt.meshphong_vert,fragmentShader:Pt.meshphong_frag},standard:{uniforms:de([et.common,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.roughnessmap,et.metalnessmap,et.fog,et.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Pt.meshphysical_vert,fragmentShader:Pt.meshphysical_frag},toon:{uniforms:de([et.common,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.gradientmap,et.fog,et.lights,{emissive:{value:new Gt(0)}}]),vertexShader:Pt.meshtoon_vert,fragmentShader:Pt.meshtoon_frag},matcap:{uniforms:de([et.common,et.bumpmap,et.normalmap,et.displacementmap,et.fog,{matcap:{value:null}}]),vertexShader:Pt.meshmatcap_vert,fragmentShader:Pt.meshmatcap_frag},points:{uniforms:de([et.points,et.fog]),vertexShader:Pt.points_vert,fragmentShader:Pt.points_frag},dashed:{uniforms:de([et.common,et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Pt.linedashed_vert,fragmentShader:Pt.linedashed_frag},depth:{uniforms:de([et.common,et.displacementmap]),vertexShader:Pt.depth_vert,fragmentShader:Pt.depth_frag},normal:{uniforms:de([et.common,et.bumpmap,et.normalmap,et.displacementmap,{opacity:{value:1}}]),vertexShader:Pt.meshnormal_vert,fragmentShader:Pt.meshnormal_frag},sprite:{uniforms:de([et.sprite,et.fog]),vertexShader:Pt.sprite_vert,fragmentShader:Pt.sprite_frag},background:{uniforms:{uvTransform:{value:new Rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Pt.background_vert,fragmentShader:Pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Rt}},vertexShader:Pt.backgroundCube_vert,fragmentShader:Pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Pt.cube_vert,fragmentShader:Pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Pt.equirect_vert,fragmentShader:Pt.equirect_frag},distanceRGBA:{uniforms:de([et.common,et.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Pt.distanceRGBA_vert,fragmentShader:Pt.distanceRGBA_frag},shadow:{uniforms:de([et.lights,et.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:Pt.shadow_vert,fragmentShader:Pt.shadow_frag}};Ve.physical={uniforms:de([Ve.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Rt},clearcoatNormalScale:{value:new Yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Rt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Rt},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Rt},transmissionSamplerSize:{value:new Yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Rt},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Rt},anisotropyVector:{value:new Yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Rt}}]),vertexShader:Pt.meshphysical_vert,fragmentShader:Pt.meshphysical_frag};var Ki={r:0,b:0,g:0},wn=new sn,Qu=new re;function ju(i,t,e,n,s,r,a){let o=new Gt(0),c=r===!0?0:1,l,u,f=null,d=0,m=null;function x(T){let E=T.isScene===!0?T.background:null;return E&&E.isTexture&&(E=(T.backgroundBlurriness>0?e:t).get(E)),E}function y(T){let E=!1,S=x(T);S===null?h(o,c):S&&S.isColor&&(h(S,1),E=!0);let B=i.xr.getEnvironmentBlendMode();B==="additive"?n.buffers.color.setClear(0,0,0,1,a):B==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||E)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(T,E){let S=x(E);S&&(S.isCubeTexture||S.mapping===bs)?(u===void 0&&(u=new be(new Ai(1,1,1),new Ce({name:"BackgroundCubeMaterial",uniforms:ui(Ve.backgroundCube.uniforms),vertexShader:Ve.backgroundCube.vertexShader,fragmentShader:Ve.backgroundCube.fragmentShader,side:_e,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(B,R,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),wn.copy(E.backgroundRotation),wn.x*=-1,wn.y*=-1,wn.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(wn.y*=-1,wn.z*=-1),u.material.uniforms.envMap.value=S,u.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Qu.makeRotationFromEuler(wn)),u.material.toneMapped=zt.getTransfer(S.colorSpace)!==Xt,(f!==S||d!==S.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,f=S,d=S.version,m=i.toneMapping),u.layers.enableAll(),T.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new be(new _s(2,2),new Ce({name:"BackgroundMaterial",uniforms:ui(Ve.background.uniforms),vertexShader:Ve.background.vertexShader,fragmentShader:Ve.background.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=zt.getTransfer(S.colorSpace)!==Xt,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(f!==S||d!==S.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,f=S,d=S.version,m=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function h(T,E){T.getRGB(Ki,Qo(i)),n.buffers.color.setClear(Ki.r,Ki.g,Ki.b,E,a)}return{getClearColor:function(){return o},setClearColor:function(T,E=1){o.set(T),c=E,h(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(T){c=T,h(o,c)},render:y,addToRenderList:p}}function td(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(v,w,q,z,W){let $=!1,H=f(z,q,w);r!==H&&(r=H,l(r.object)),$=m(v,z,q,W),$&&x(v,z,q,W),W!==null&&t.update(W,i.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,S(v,w,q,z),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function c(){return i.createVertexArray()}function l(v){return i.bindVertexArray(v)}function u(v){return i.deleteVertexArray(v)}function f(v,w,q){let z=q.wireframe===!0,W=n[v.id];W===void 0&&(W={},n[v.id]=W);let $=W[w.id];$===void 0&&($={},W[w.id]=$);let H=$[z];return H===void 0&&(H=d(c()),$[z]=H),H}function d(v){let w=[],q=[],z=[];for(let W=0;W<e;W++)w[W]=0,q[W]=0,z[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:q,attributeDivisors:z,object:v,attributes:{},index:null}}function m(v,w,q,z){let W=r.attributes,$=w.attributes,H=0,j=q.getAttributes();for(let V in j)if(j[V].location>=0){let lt=W[V],vt=$[V];if(vt===void 0&&(V==="instanceMatrix"&&v.instanceMatrix&&(vt=v.instanceMatrix),V==="instanceColor"&&v.instanceColor&&(vt=v.instanceColor)),lt===void 0||lt.attribute!==vt||vt&&lt.data!==vt.data)return!0;H++}return r.attributesNum!==H||r.index!==z}function x(v,w,q,z){let W={},$=w.attributes,H=0,j=q.getAttributes();for(let V in j)if(j[V].location>=0){let lt=$[V];lt===void 0&&(V==="instanceMatrix"&&v.instanceMatrix&&(lt=v.instanceMatrix),V==="instanceColor"&&v.instanceColor&&(lt=v.instanceColor));let vt={};vt.attribute=lt,lt&&lt.data&&(vt.data=lt.data),W[V]=vt,H++}r.attributes=W,r.attributesNum=H,r.index=z}function y(){let v=r.newAttributes;for(let w=0,q=v.length;w<q;w++)v[w]=0}function p(v){h(v,0)}function h(v,w){let q=r.newAttributes,z=r.enabledAttributes,W=r.attributeDivisors;q[v]=1,z[v]===0&&(i.enableVertexAttribArray(v),z[v]=1),W[v]!==w&&(i.vertexAttribDivisor(v,w),W[v]=w)}function T(){let v=r.newAttributes,w=r.enabledAttributes;for(let q=0,z=w.length;q<z;q++)w[q]!==v[q]&&(i.disableVertexAttribArray(q),w[q]=0)}function E(v,w,q,z,W,$,H){H===!0?i.vertexAttribIPointer(v,w,q,W,$):i.vertexAttribPointer(v,w,q,z,W,$)}function S(v,w,q,z){y();let W=z.attributes,$=q.getAttributes(),H=w.defaultAttributeValues;for(let j in $){let V=$[j];if(V.location>=0){let it=W[j];if(it===void 0&&(j==="instanceMatrix"&&v.instanceMatrix&&(it=v.instanceMatrix),j==="instanceColor"&&v.instanceColor&&(it=v.instanceColor)),it!==void 0){let lt=it.normalized,vt=it.itemSize,Lt=t.get(it);if(Lt===void 0)continue;let qt=Lt.buffer,X=Lt.type,tt=Lt.bytesPerElement,gt=X===i.INT||X===i.UNSIGNED_INT||it.gpuType===xa;if(it.isInterleavedBufferAttribute){let st=it.data,bt=st.stride,wt=it.offset;if(st.isInstancedInterleavedBuffer){for(let Dt=0;Dt<V.locationSize;Dt++)h(V.location+Dt,st.meshPerAttribute);v.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Dt=0;Dt<V.locationSize;Dt++)p(V.location+Dt);i.bindBuffer(i.ARRAY_BUFFER,qt);for(let Dt=0;Dt<V.locationSize;Dt++)E(V.location+Dt,vt/V.locationSize,X,lt,bt*tt,(wt+vt/V.locationSize*Dt)*tt,gt)}else{if(it.isInstancedBufferAttribute){for(let st=0;st<V.locationSize;st++)h(V.location+st,it.meshPerAttribute);v.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let st=0;st<V.locationSize;st++)p(V.location+st);i.bindBuffer(i.ARRAY_BUFFER,qt);for(let st=0;st<V.locationSize;st++)E(V.location+st,vt/V.locationSize,X,lt,vt*tt,vt/V.locationSize*st*tt,gt)}}else if(H!==void 0){let lt=H[j];if(lt!==void 0)switch(lt.length){case 2:i.vertexAttrib2fv(V.location,lt);break;case 3:i.vertexAttrib3fv(V.location,lt);break;case 4:i.vertexAttrib4fv(V.location,lt);break;default:i.vertexAttrib1fv(V.location,lt)}}}}T()}function B(){D();for(let v in n){let w=n[v];for(let q in w){let z=w[q];for(let W in z)u(z[W].object),delete z[W];delete w[q]}delete n[v]}}function R(v){if(n[v.id]===void 0)return;let w=n[v.id];for(let q in w){let z=w[q];for(let W in z)u(z[W].object),delete z[W];delete w[q]}delete n[v.id]}function C(v){for(let w in n){let q=n[w];if(q[v.id]===void 0)continue;let z=q[v.id];for(let W in z)u(z[W].object),delete z[W];delete q[v.id]}}function D(){M(),a=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:M,dispose:B,releaseStatesOfGeometry:R,releaseStatesOfProgram:C,initAttributes:y,enableAttribute:p,disableUnusedAttributes:T}}function ed(i,t,e){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function a(l,u,f){f!==0&&(i.drawArraysInstanced(n,l,u,f),e.update(u,n,f))}function o(l,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,f);let m=0;for(let x=0;x<f;x++)m+=u[x];e.update(m,n,1)}function c(l,u,f,d){if(f===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let x=0;x<l.length;x++)a(l[x],u[x],d[x]);else{m.multiDrawArraysInstancedWEBGL(n,l,0,u,0,d,0,f);let x=0;for(let y=0;y<f;y++)x+=u[y]*d[y];e.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function nd(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==Ne&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let D=C===Ri&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==en&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Qe&&!D)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),B=x>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:m,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:p,maxAttributes:h,maxVertexUniforms:T,maxVaryings:E,maxFragmentUniforms:S,vertexTextures:B,maxSamples:R}}function id(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Ke,o=new Rt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let m=f.length!==0||d||n!==0||s;return s=d,n=f.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=u(f,d,0)},this.setState=function(f,d,m){let x=f.clippingPlanes,y=f.clipIntersection,p=f.clipShadows,h=i.get(f);if(!s||x===null||x.length===0||r&&!p)r?u(null):l();else{let T=r?0:n,E=T*4,S=h.clippingState||null;c.value=S,S=u(x,d,E,m);for(let B=0;B!==E;++B)S[B]=e[B];h.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=T}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,d,m,x){let y=f!==null?f.length:0,p=null;if(y!==0){if(p=c.value,x!==!0||p===null){let h=m+y*4,T=d.matrixWorldInverse;o.getNormalMatrix(T),(p===null||p.length<h)&&(p=new Float32Array(h));for(let E=0,S=m;E!==y;++E,S+=4)a.copy(f[E]).applyMatrix4(T,o),a.normal.toArray(p,S),p[S+3]=a.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,p}}function sd(i){let t=new WeakMap;function e(a,o){return o===dr?a.mapping=ri:o===fr&&(a.mapping=ai),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===dr||o===fr)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Jr(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ci=class extends ps{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},jn=4,uo=[.125,.215,.35,.446,.526,.582],Pn=20,Ks=new Ci,fo=new Gt,Qs=null,js=0,tr=0,er=!1,Cn=(1+Math.sqrt(5))/2,Qn=1/Cn,po=[new O(-Cn,Qn,0),new O(Cn,Qn,0),new O(-Qn,0,Cn),new O(Qn,0,Cn),new O(0,Cn,-Qn),new O(0,Cn,Qn),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],xs=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Qs=this._renderer.getRenderTarget(),js=this._renderer.getActiveCubeFace(),tr=this._renderer.getActiveMipmapLevel(),er=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_o(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=go(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Qs,js,tr),this._renderer.xr.enabled=er,t.scissorTest=!1,Qi(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ri||t.mapping===ai?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Qs=this._renderer.getRenderTarget(),js=this._renderer.getActiveCubeFace(),tr=this._renderer.getActiveMipmapLevel(),er=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:He,minFilter:He,generateMipmaps:!1,type:Ri,format:Ne,colorSpace:fi,depthBuffer:!1},s=mo(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=mo(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=rd(r)),this._blurMaterial=ad(r,t,e)}return s}_compileMaterial(t){let e=new be(this._lodPlanes[0],t);this._renderer.compile(e,Ks)}_sceneToCubeUV(t,e,n,s){let o=new Se(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(fo),u.toneMapping=_n,u.autoClear=!1;let m=new hi({name:"PMREM.Background",side:_e,depthWrite:!1,depthTest:!1}),x=new be(new Ai,m),y=!1,p=t.background;p?p.isColor&&(m.color.copy(p),t.background=null,y=!0):(m.color.copy(fo),y=!0);for(let h=0;h<6;h++){let T=h%3;T===0?(o.up.set(0,c[h],0),o.lookAt(l[h],0,0)):T===1?(o.up.set(0,0,c[h]),o.lookAt(0,l[h],0)):(o.up.set(0,c[h],0),o.lookAt(0,0,l[h]));let E=this._cubeSize;Qi(s,T*E,h>2?E:0,E,E),u.setRenderTarget(s),y&&u.render(x,o),u.render(t,o)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=p}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===ri||t.mapping===ai;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=_o()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=go());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new be(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;Qi(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,Ks)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=po[(s-r-1)%po.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new be(this._lodPlanes[s],l),d=l.uniforms,m=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Pn-1),y=r/x,p=isFinite(r)?1+Math.floor(u*y):Pn;p>Pn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Pn}`);let h=[],T=0;for(let C=0;C<Pn;++C){let D=C/y,M=Math.exp(-D*D/2);h.push(M),C===0?T+=M:C<p&&(T+=2*M)}for(let C=0;C<h.length;C++)h[C]=h[C]/T;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=h,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:E}=this;d.dTheta.value=x,d.mipInt.value=E-n;let S=this._sizeLods[s],B=3*S*(s>E-jn?s-E+jn:0),R=4*(this._cubeSize-S);Qi(e,B,R,3*S,2*S),c.setRenderTarget(e),c.render(f,Ks)}};function rd(i){let t=[],e=[],n=[],s=i,r=i-jn+1+uo.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-jn?c=uo[a-i+jn-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),u=-l,f=1+l,d=[u,u,f,u,f,f,u,u,f,f,u,f],m=6,x=6,y=3,p=2,h=1,T=new Float32Array(y*x*m),E=new Float32Array(p*x*m),S=new Float32Array(h*x*m);for(let R=0;R<m;R++){let C=R%3*2/3-1,D=R>2?0:-1,M=[C,D,0,C+2/3,D,0,C+2/3,D+1,0,C,D,0,C+2/3,D+1,0,C,D+1,0];T.set(M,y*x*R),E.set(d,p*x*R);let v=[R,R,R,R,R,R];S.set(v,h*x*R)}let B=new rn;B.setAttribute("position",new Ae(T,y)),B.setAttribute("uv",new Ae(E,p)),B.setAttribute("faceIndex",new Ae(S,h)),t.push(B),s>jn&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function mo(i,t,e){let n=new nn(i,t,e);return n.texture.mapping=bs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Qi(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function ad(i,t,e){let n=new Float32Array(Pn),s=new O(0,1,0);return new Ce({name:"SphericalGaussianBlur",defines:{n:Pn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ea(),fragmentShader:`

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
		`,blending:gn,depthTest:!1,depthWrite:!1})}function go(){return new Ce({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ea(),fragmentShader:`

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
		`,blending:gn,depthTest:!1,depthWrite:!1})}function _o(){return new Ce({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ea(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gn,depthTest:!1,depthWrite:!1})}function Ea(){return`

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
	`}function od(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===dr||c===fr,u=c===ri||c===ai;if(l||u){let f=t.get(o),d=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new xs(i)),f=l?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{let m=o.image;return l&&m&&m.height>0||u&&m&&s(m)?(e===null&&(e=new xs(i)),f=l?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let c=0,l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function cd(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Si("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function ld(i,t,e,n){let s={},r=new WeakMap;function a(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let x in d.attributes)t.remove(d.attributes[x]);for(let x in d.morphAttributes){let y=d.morphAttributes[x];for(let p=0,h=y.length;p<h;p++)t.remove(y[p])}d.removeEventListener("dispose",a),delete s[d.id];let m=r.get(d);m&&(t.remove(m),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(f,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function c(f){let d=f.attributes;for(let x in d)t.update(d[x],i.ARRAY_BUFFER);let m=f.morphAttributes;for(let x in m){let y=m[x];for(let p=0,h=y.length;p<h;p++)t.update(y[p],i.ARRAY_BUFFER)}}function l(f){let d=[],m=f.index,x=f.attributes.position,y=0;if(m!==null){let T=m.array;y=m.version;for(let E=0,S=T.length;E<S;E+=3){let B=T[E+0],R=T[E+1],C=T[E+2];d.push(B,R,R,C,C,B)}}else if(x!==void 0){let T=x.array;y=x.version;for(let E=0,S=T.length/3-1;E<S;E+=3){let B=E+0,R=E+1,C=E+2;d.push(B,R,R,C,C,B)}}else return;let p=new($o(d)?fs:ds)(d,1);p.version=y;let h=r.get(f);h&&t.remove(h),r.set(f,p)}function u(f){let d=r.get(f);if(d){let m=f.index;m!==null&&d.version<m.version&&l(f)}else l(f);return r.get(f)}return{get:o,update:c,getWireframeAttribute:u}}function hd(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,m){i.drawElements(n,m,r,d*a),e.update(m,n,1)}function l(d,m,x){x!==0&&(i.drawElementsInstanced(n,m,r,d*a,x),e.update(m,n,x))}function u(d,m,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,d,0,x);let p=0;for(let h=0;h<x;h++)p+=m[h];e.update(p,n,1)}function f(d,m,x,y){if(x===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let h=0;h<d.length;h++)l(d[h]/a,m[h],y[h]);else{p.multiDrawElementsInstancedWEBGL(n,m,0,r,d,0,y,0,x);let h=0;for(let T=0;T<x;T++)h+=m[T]*y[T];e.update(h,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function ud(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function dd(i,t,e){let n=new WeakMap,s=new ie;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==f){let M=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let m=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],T=o.morphAttributes.color||[],E=0;m===!0&&(E=1),x===!0&&(E=2),y===!0&&(E=3);let S=o.attributes.position.count*E,B=1;S>t.maxTextureSize&&(B=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let R=new Float32Array(S*B*4*f),C=new hs(R,S,B,f);C.type=Qe,C.needsUpdate=!0;let D=E*4;for(let v=0;v<f;v++){let w=p[v],q=h[v],z=T[v],W=S*B*4*v;for(let $=0;$<w.count;$++){let H=$*D;m===!0&&(s.fromBufferAttribute(w,$),R[W+H+0]=s.x,R[W+H+1]=s.y,R[W+H+2]=s.z,R[W+H+3]=0),x===!0&&(s.fromBufferAttribute(q,$),R[W+H+4]=s.x,R[W+H+5]=s.y,R[W+H+6]=s.z,R[W+H+7]=0),y===!0&&(s.fromBufferAttribute(z,$),R[W+H+8]=s.x,R[W+H+9]=s.y,R[W+H+10]=s.z,R[W+H+11]=z.itemSize===4?s.w:1)}}d={count:f,texture:C,size:new Yt(S,B)},n.set(o,d),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let y=0;y<l.length;y++)m+=l[y];let x=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function fd(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,f=t.get(c,u);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return f}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var vs=class extends xe{constructor(t,e,n,s,r,a,o,c,l,u=ei){if(u!==ei&&u!==ci)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===ei&&(n=Un),n===void 0&&u===ci&&(n=oi),super(null,s,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Fe,this.minFilter=c!==void 0?c:Fe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},tc=new xe,xo=new vs(1,1),ec=new hs,nc=new qr,ic=new ms,vo=[],yo=[],Mo=new Float32Array(16),So=new Float32Array(9),bo=new Float32Array(4);function pi(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=vo[s];if(r===void 0&&(r=new Float32Array(s),vo[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function ae(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function oe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ts(i,t){let e=yo[t];e===void 0&&(e=new Int32Array(t),yo[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function pd(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function md(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ae(e,t))return;i.uniform2fv(this.addr,t),oe(e,t)}}function gd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ae(e,t))return;i.uniform3fv(this.addr,t),oe(e,t)}}function _d(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ae(e,t))return;i.uniform4fv(this.addr,t),oe(e,t)}}function xd(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ae(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),oe(e,t)}else{if(ae(e,n))return;bo.set(n),i.uniformMatrix2fv(this.addr,!1,bo),oe(e,n)}}function vd(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ae(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),oe(e,t)}else{if(ae(e,n))return;So.set(n),i.uniformMatrix3fv(this.addr,!1,So),oe(e,n)}}function yd(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ae(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),oe(e,t)}else{if(ae(e,n))return;Mo.set(n),i.uniformMatrix4fv(this.addr,!1,Mo),oe(e,n)}}function Md(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Sd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ae(e,t))return;i.uniform2iv(this.addr,t),oe(e,t)}}function bd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ae(e,t))return;i.uniform3iv(this.addr,t),oe(e,t)}}function Ed(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ae(e,t))return;i.uniform4iv(this.addr,t),oe(e,t)}}function Td(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function wd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ae(e,t))return;i.uniform2uiv(this.addr,t),oe(e,t)}}function Ad(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ae(e,t))return;i.uniform3uiv(this.addr,t),oe(e,t)}}function Cd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ae(e,t))return;i.uniform4uiv(this.addr,t),oe(e,t)}}function Rd(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(xo.compareFunction=Jo,r=xo):r=tc,e.setTexture2D(t||r,s)}function Id(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||nc,s)}function Pd(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||ic,s)}function Ld(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ec,s)}function Dd(i){switch(i){case 5126:return pd;case 35664:return md;case 35665:return gd;case 35666:return _d;case 35674:return xd;case 35675:return vd;case 35676:return yd;case 5124:case 35670:return Md;case 35667:case 35671:return Sd;case 35668:case 35672:return bd;case 35669:case 35673:return Ed;case 5125:return Td;case 36294:return wd;case 36295:return Ad;case 36296:return Cd;case 35678:case 36198:case 36298:case 36306:case 35682:return Rd;case 35679:case 36299:case 36307:return Id;case 35680:case 36300:case 36308:case 36293:return Pd;case 36289:case 36303:case 36311:case 36292:return Ld}}function Ud(i,t){i.uniform1fv(this.addr,t)}function Nd(i,t){let e=pi(t,this.size,2);i.uniform2fv(this.addr,e)}function Fd(i,t){let e=pi(t,this.size,3);i.uniform3fv(this.addr,e)}function Od(i,t){let e=pi(t,this.size,4);i.uniform4fv(this.addr,e)}function Bd(i,t){let e=pi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function zd(i,t){let e=pi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function kd(i,t){let e=pi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Vd(i,t){i.uniform1iv(this.addr,t)}function Hd(i,t){i.uniform2iv(this.addr,t)}function Gd(i,t){i.uniform3iv(this.addr,t)}function Wd(i,t){i.uniform4iv(this.addr,t)}function Xd(i,t){i.uniform1uiv(this.addr,t)}function qd(i,t){i.uniform2uiv(this.addr,t)}function Yd(i,t){i.uniform3uiv(this.addr,t)}function Zd(i,t){i.uniform4uiv(this.addr,t)}function Jd(i,t,e){let n=this.cache,s=t.length,r=Ts(e,s);ae(n,r)||(i.uniform1iv(this.addr,r),oe(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||tc,r[a])}function $d(i,t,e){let n=this.cache,s=t.length,r=Ts(e,s);ae(n,r)||(i.uniform1iv(this.addr,r),oe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||nc,r[a])}function Kd(i,t,e){let n=this.cache,s=t.length,r=Ts(e,s);ae(n,r)||(i.uniform1iv(this.addr,r),oe(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||ic,r[a])}function Qd(i,t,e){let n=this.cache,s=t.length,r=Ts(e,s);ae(n,r)||(i.uniform1iv(this.addr,r),oe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||ec,r[a])}function jd(i){switch(i){case 5126:return Ud;case 35664:return Nd;case 35665:return Fd;case 35666:return Od;case 35674:return Bd;case 35675:return zd;case 35676:return kd;case 5124:case 35670:return Vd;case 35667:case 35671:return Hd;case 35668:case 35672:return Gd;case 35669:case 35673:return Wd;case 5125:return Xd;case 36294:return qd;case 36295:return Yd;case 36296:return Zd;case 35678:case 36198:case 36298:case 36306:case 35682:return Jd;case 35679:case 36299:case 36307:return $d;case 35680:case 36300:case 36308:case 36293:return Kd;case 36289:case 36303:case 36311:case 36292:return Qd}}var $r=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Dd(e.type)}},Kr=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=jd(e.type)}},Qr=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},nr=/(\w+)(\])?(\[|\.)?/g;function Eo(i,t){i.seq.push(t),i.map[t.id]=t}function tf(i,t,e){let n=i.name,s=n.length;for(nr.lastIndex=0;;){let r=nr.exec(n),a=nr.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Eo(e,l===void 0?new $r(o,i,t):new Kr(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Qr(o),Eo(e,f)),e=f}}}var ii=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);tf(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function To(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var ef=37297,nf=0;function sf(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var wo=new Rt;function rf(i){zt._getMatrix(wo,zt.workingColorSpace,i);let t=`mat3( ${wo.elements.map(e=>e.toFixed(4))} )`;switch(zt.getTransfer(i)){case Es:return[t,"LinearTransferOETF"];case Xt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ao(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+sf(i.getShaderSource(t),a)}else return s}function af(i,t){let e=rf(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function of(i,t){let e;switch(t){case Ic:e="Linear";break;case Pc:e="Reinhard";break;case Lc:e="Cineon";break;case Dc:e="ACESFilmic";break;case Nc:e="AgX";break;case Fc:e="Neutral";break;case Uc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ji=new O;function cf(){zt.getLuminanceCoefficients(ji);let i=ji.x.toFixed(4),t=ji.y.toFixed(4),e=ji.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lf(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bi).join(`
`)}function hf(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function uf(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function bi(i){return i!==""}function Co(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ro(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var df=/^[ \t]*#include +<([\w\d./]+)>/gm;function jr(i){return i.replace(df,pf)}var ff=new Map;function pf(i,t){let e=Pt[t];if(e===void 0){let n=ff.get(t);if(n!==void 0)e=Pt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return jr(e)}var mf=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Io(i){return i.replace(mf,gf)}function gf(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Po(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function _f(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Fo?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===lc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===$e&&(t="SHADOWMAP_TYPE_VSM"),t}function xf(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ri:case ai:t="ENVMAP_TYPE_CUBE";break;case bs:t="ENVMAP_TYPE_CUBE_UV";break}return t}function vf(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ai:t="ENVMAP_MODE_REFRACTION";break}return t}function yf(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Oo:t="ENVMAP_BLENDING_MULTIPLY";break;case Cc:t="ENVMAP_BLENDING_MIX";break;case Rc:t="ENVMAP_BLENDING_ADD";break}return t}function Mf(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Sf(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=_f(e),l=xf(e),u=vf(e),f=yf(e),d=Mf(e),m=lf(e),x=hf(r),y=s.createProgram(),p,h,T=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(bi).join(`
`),p.length>0&&(p+=`
`),h=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(bi).join(`
`),h.length>0&&(h+=`
`)):(p=[Po(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bi).join(`
`),h=[Po(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_n?"#define TONE_MAPPING":"",e.toneMapping!==_n?Pt.tonemapping_pars_fragment:"",e.toneMapping!==_n?of("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Pt.colorspace_pars_fragment,af("linearToOutputTexel",e.outputColorSpace),cf(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(bi).join(`
`)),a=jr(a),a=Co(a,e),a=Ro(a,e),o=jr(o),o=Co(o,e),o=Ro(o,e),a=Io(a),o=Io(o),e.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,h=["#define varying in",e.glslVersion===Wa?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Wa?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let E=T+p+a,S=T+h+o,B=To(s,s.VERTEX_SHADER,E),R=To(s,s.FRAGMENT_SHADER,S);s.attachShader(y,B),s.attachShader(y,R),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function C(w){if(i.debug.checkShaderErrors){let q=s.getProgramInfoLog(y).trim(),z=s.getShaderInfoLog(B).trim(),W=s.getShaderInfoLog(R).trim(),$=!0,H=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,B,R);else{let j=Ao(s,B,"vertex"),V=Ao(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+q+`
`+j+`
`+V)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(z===""||W==="")&&(H=!1);H&&(w.diagnostics={runnable:$,programLog:q,vertexShader:{log:z,prefix:p},fragmentShader:{log:W,prefix:h}})}s.deleteShader(B),s.deleteShader(R),D=new ii(s,y),M=uf(s,y)}let D;this.getUniforms=function(){return D===void 0&&C(this),D};let M;this.getAttributes=function(){return M===void 0&&C(this),M};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(y,ef)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=nf++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=B,this.fragmentShader=R,this}var bf=0,ta=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ea(t),e.set(t,n)),n}},ea=class{constructor(t){this.id=bf++,this.code=t,this.usedTimes=0}};function Ef(i,t,e,n,s,r,a){let o=new us,c=new ta,l=new Set,u=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures,m=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(M){return l.add(M),M===0?"uv":`uv${M}`}function p(M,v,w,q,z){let W=q.fog,$=z.geometry,H=M.isMeshStandardMaterial?q.environment:null,j=(M.isMeshStandardMaterial?e:t).get(M.envMap||H),V=j&&j.mapping===bs?j.image.height:null,it=x[M.type];M.precision!==null&&(m=s.getMaxPrecision(M.precision),m!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",m,"instead."));let lt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,vt=lt!==void 0?lt.length:0,Lt=0;$.morphAttributes.position!==void 0&&(Lt=1),$.morphAttributes.normal!==void 0&&(Lt=2),$.morphAttributes.color!==void 0&&(Lt=3);let qt,X,tt,gt;if(it){let Wt=Ve[it];qt=Wt.vertexShader,X=Wt.fragmentShader}else qt=M.vertexShader,X=M.fragmentShader,c.update(M),tt=c.getVertexShaderID(M),gt=c.getFragmentShaderID(M);let st=i.getRenderTarget(),bt=i.state.buffers.depth.getReversed(),wt=z.isInstancedMesh===!0,Dt=z.isBatchedMesh===!0,te=!!M.map,Ot=!!M.matcap,ne=!!j,L=!!M.aoMap,Ee=!!M.lightMap,Ut=!!M.bumpMap,Nt=!!M.normalMap,Mt=!!M.displacementMap,$t=!!M.emissiveMap,yt=!!M.metalnessMap,b=!!M.roughnessMap,g=M.anisotropy>0,U=M.clearcoat>0,Y=M.dispersion>0,J=M.iridescence>0,G=M.sheen>0,_t=M.transmission>0,rt=g&&!!M.anisotropyMap,ht=U&&!!M.clearcoatMap,Bt=U&&!!M.clearcoatNormalMap,K=U&&!!M.clearcoatRoughnessMap,ut=J&&!!M.iridescenceMap,St=J&&!!M.iridescenceThicknessMap,Et=G&&!!M.sheenColorMap,dt=G&&!!M.sheenRoughnessMap,Ft=!!M.specularMap,It=!!M.specularColorMap,Zt=!!M.specularIntensityMap,A=_t&&!!M.transmissionMap,nt=_t&&!!M.thicknessMap,k=!!M.gradientMap,Z=!!M.alphaMap,ct=M.alphaTest>0,at=!!M.alphaHash,At=!!M.extensions,ee=_n;M.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(ee=i.toneMapping);let le={shaderID:it,shaderType:M.type,shaderName:M.name,vertexShader:qt,fragmentShader:X,defines:M.defines,customVertexShaderID:tt,customFragmentShaderID:gt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:m,batching:Dt,batchingColor:Dt&&z._colorsTexture!==null,instancing:wt,instancingColor:wt&&z.instanceColor!==null,instancingMorph:wt&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:st===null?i.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:fi,alphaToCoverage:!!M.alphaToCoverage,map:te,matcap:Ot,envMap:ne,envMapMode:ne&&j.mapping,envMapCubeUVHeight:V,aoMap:L,lightMap:Ee,bumpMap:Ut,normalMap:Nt,displacementMap:d&&Mt,emissiveMap:$t,normalMapObjectSpace:Nt&&M.normalMapType===Vc,normalMapTangentSpace:Nt&&M.normalMapType===kc,metalnessMap:yt,roughnessMap:b,anisotropy:g,anisotropyMap:rt,clearcoat:U,clearcoatMap:ht,clearcoatNormalMap:Bt,clearcoatRoughnessMap:K,dispersion:Y,iridescence:J,iridescenceMap:ut,iridescenceThicknessMap:St,sheen:G,sheenColorMap:Et,sheenRoughnessMap:dt,specularMap:Ft,specularColorMap:It,specularIntensityMap:Zt,transmission:_t,transmissionMap:A,thicknessMap:nt,gradientMap:k,opaque:M.transparent===!1&&M.blending===ti&&M.alphaToCoverage===!1,alphaMap:Z,alphaTest:ct,alphaHash:at,combine:M.combine,mapUv:te&&y(M.map.channel),aoMapUv:L&&y(M.aoMap.channel),lightMapUv:Ee&&y(M.lightMap.channel),bumpMapUv:Ut&&y(M.bumpMap.channel),normalMapUv:Nt&&y(M.normalMap.channel),displacementMapUv:Mt&&y(M.displacementMap.channel),emissiveMapUv:$t&&y(M.emissiveMap.channel),metalnessMapUv:yt&&y(M.metalnessMap.channel),roughnessMapUv:b&&y(M.roughnessMap.channel),anisotropyMapUv:rt&&y(M.anisotropyMap.channel),clearcoatMapUv:ht&&y(M.clearcoatMap.channel),clearcoatNormalMapUv:Bt&&y(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&y(M.clearcoatRoughnessMap.channel),iridescenceMapUv:ut&&y(M.iridescenceMap.channel),iridescenceThicknessMapUv:St&&y(M.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&y(M.sheenColorMap.channel),sheenRoughnessMapUv:dt&&y(M.sheenRoughnessMap.channel),specularMapUv:Ft&&y(M.specularMap.channel),specularColorMapUv:It&&y(M.specularColorMap.channel),specularIntensityMapUv:Zt&&y(M.specularIntensityMap.channel),transmissionMapUv:A&&y(M.transmissionMap.channel),thicknessMapUv:nt&&y(M.thicknessMap.channel),alphaMapUv:Z&&y(M.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(Nt||g),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!$.attributes.uv&&(te||Z),fog:!!W,useFog:M.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:bt,skinning:z.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:Lt,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&w.length>0,shadowMapType:i.shadowMap.type,toneMapping:ee,decodeVideoTexture:te&&M.map.isVideoTexture===!0&&zt.getTransfer(M.map.colorSpace)===Xt,decodeVideoTextureEmissive:$t&&M.emissiveMap.isVideoTexture===!0&&zt.getTransfer(M.emissiveMap.colorSpace)===Xt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ue,flipSided:M.side===_e,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:At&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(At&&M.extensions.multiDraw===!0||Dt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return le.vertexUv1s=l.has(1),le.vertexUv2s=l.has(2),le.vertexUv3s=l.has(3),l.clear(),le}function h(M){let v=[];if(M.shaderID?v.push(M.shaderID):(v.push(M.customVertexShaderID),v.push(M.customFragmentShaderID)),M.defines!==void 0)for(let w in M.defines)v.push(w),v.push(M.defines[w]);return M.isRawShaderMaterial===!1&&(T(v,M),E(v,M),v.push(i.outputColorSpace)),v.push(M.customProgramCacheKey),v.join()}function T(M,v){M.push(v.precision),M.push(v.outputColorSpace),M.push(v.envMapMode),M.push(v.envMapCubeUVHeight),M.push(v.mapUv),M.push(v.alphaMapUv),M.push(v.lightMapUv),M.push(v.aoMapUv),M.push(v.bumpMapUv),M.push(v.normalMapUv),M.push(v.displacementMapUv),M.push(v.emissiveMapUv),M.push(v.metalnessMapUv),M.push(v.roughnessMapUv),M.push(v.anisotropyMapUv),M.push(v.clearcoatMapUv),M.push(v.clearcoatNormalMapUv),M.push(v.clearcoatRoughnessMapUv),M.push(v.iridescenceMapUv),M.push(v.iridescenceThicknessMapUv),M.push(v.sheenColorMapUv),M.push(v.sheenRoughnessMapUv),M.push(v.specularMapUv),M.push(v.specularColorMapUv),M.push(v.specularIntensityMapUv),M.push(v.transmissionMapUv),M.push(v.thicknessMapUv),M.push(v.combine),M.push(v.fogExp2),M.push(v.sizeAttenuation),M.push(v.morphTargetsCount),M.push(v.morphAttributeCount),M.push(v.numDirLights),M.push(v.numPointLights),M.push(v.numSpotLights),M.push(v.numSpotLightMaps),M.push(v.numHemiLights),M.push(v.numRectAreaLights),M.push(v.numDirLightShadows),M.push(v.numPointLightShadows),M.push(v.numSpotLightShadows),M.push(v.numSpotLightShadowsWithMaps),M.push(v.numLightProbes),M.push(v.shadowMapType),M.push(v.toneMapping),M.push(v.numClippingPlanes),M.push(v.numClipIntersection),M.push(v.depthPacking)}function E(M,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reverseDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),M.push(o.mask)}function S(M){let v=x[M.type],w;if(v){let q=Ve[v];w=fl.clone(q.uniforms)}else w=M.uniforms;return w}function B(M,v){let w;for(let q=0,z=u.length;q<z;q++){let W=u[q];if(W.cacheKey===v){w=W,++w.usedTimes;break}}return w===void 0&&(w=new Sf(i,v,M,r),u.push(w)),w}function R(M){if(--M.usedTimes===0){let v=u.indexOf(M);u[v]=u[u.length-1],u.pop(),M.destroy()}}function C(M){c.remove(M)}function D(){c.dispose()}return{getParameters:p,getProgramCacheKey:h,getUniforms:S,acquireProgram:B,releaseProgram:R,releaseShaderCache:C,programs:u,dispose:D}}function Tf(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function wf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Lo(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Do(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f,d,m,x,y,p){let h=i[t];return h===void 0?(h={id:f.id,object:f,geometry:d,material:m,groupOrder:x,renderOrder:f.renderOrder,z:y,group:p},i[t]=h):(h.id=f.id,h.object=f,h.geometry=d,h.material=m,h.groupOrder=x,h.renderOrder=f.renderOrder,h.z=y,h.group=p),t++,h}function o(f,d,m,x,y,p){let h=a(f,d,m,x,y,p);m.transmission>0?n.push(h):m.transparent===!0?s.push(h):e.push(h)}function c(f,d,m,x,y,p){let h=a(f,d,m,x,y,p);m.transmission>0?n.unshift(h):m.transparent===!0?s.unshift(h):e.unshift(h)}function l(f,d){e.length>1&&e.sort(f||wf),n.length>1&&n.sort(d||Lo),s.length>1&&s.sort(d||Lo)}function u(){for(let f=t,d=i.length;f<d;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:u,sort:l}}function Af(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Do,i.set(n,[a])):s>=r.length?(a=new Do,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Cf(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new Gt};break;case"SpotLight":e={position:new O,direction:new O,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function Rf(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var If=0;function Pf(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Lf(i){let t=new Cf,e=Rf(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new O);let s=new O,r=new re,a=new re;function o(l){let u=0,f=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let m=0,x=0,y=0,p=0,h=0,T=0,E=0,S=0,B=0,R=0,C=0;l.sort(Pf);for(let M=0,v=l.length;M<v;M++){let w=l[M],q=w.color,z=w.intensity,W=w.distance,$=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)u+=q.r*z,f+=q.g*z,d+=q.b*z;else if(w.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(w.sh.coefficients[H],z);C++}else if(w.isDirectionalLight){let H=t.get(w);if(H.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let j=w.shadow,V=e.get(w);V.shadowIntensity=j.intensity,V.shadowBias=j.bias,V.shadowNormalBias=j.normalBias,V.shadowRadius=j.radius,V.shadowMapSize=j.mapSize,n.directionalShadow[m]=V,n.directionalShadowMap[m]=$,n.directionalShadowMatrix[m]=w.shadow.matrix,T++}n.directional[m]=H,m++}else if(w.isSpotLight){let H=t.get(w);H.position.setFromMatrixPosition(w.matrixWorld),H.color.copy(q).multiplyScalar(z),H.distance=W,H.coneCos=Math.cos(w.angle),H.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),H.decay=w.decay,n.spot[y]=H;let j=w.shadow;if(w.map&&(n.spotLightMap[B]=w.map,B++,j.updateMatrices(w),w.castShadow&&R++),n.spotLightMatrix[y]=j.matrix,w.castShadow){let V=e.get(w);V.shadowIntensity=j.intensity,V.shadowBias=j.bias,V.shadowNormalBias=j.normalBias,V.shadowRadius=j.radius,V.shadowMapSize=j.mapSize,n.spotShadow[y]=V,n.spotShadowMap[y]=$,S++}y++}else if(w.isRectAreaLight){let H=t.get(w);H.color.copy(q).multiplyScalar(z),H.halfWidth.set(w.width*.5,0,0),H.halfHeight.set(0,w.height*.5,0),n.rectArea[p]=H,p++}else if(w.isPointLight){let H=t.get(w);if(H.color.copy(w.color).multiplyScalar(w.intensity),H.distance=w.distance,H.decay=w.decay,w.castShadow){let j=w.shadow,V=e.get(w);V.shadowIntensity=j.intensity,V.shadowBias=j.bias,V.shadowNormalBias=j.normalBias,V.shadowRadius=j.radius,V.shadowMapSize=j.mapSize,V.shadowCameraNear=j.camera.near,V.shadowCameraFar=j.camera.far,n.pointShadow[x]=V,n.pointShadowMap[x]=$,n.pointShadowMatrix[x]=w.shadow.matrix,E++}n.point[x]=H,x++}else if(w.isHemisphereLight){let H=t.get(w);H.skyColor.copy(w.color).multiplyScalar(z),H.groundColor.copy(w.groundColor).multiplyScalar(z),n.hemi[h]=H,h++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=et.LTC_FLOAT_1,n.rectAreaLTC2=et.LTC_FLOAT_2):(n.rectAreaLTC1=et.LTC_HALF_1,n.rectAreaLTC2=et.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=d;let D=n.hash;(D.directionalLength!==m||D.pointLength!==x||D.spotLength!==y||D.rectAreaLength!==p||D.hemiLength!==h||D.numDirectionalShadows!==T||D.numPointShadows!==E||D.numSpotShadows!==S||D.numSpotMaps!==B||D.numLightProbes!==C)&&(n.directional.length=m,n.spot.length=y,n.rectArea.length=p,n.point.length=x,n.hemi.length=h,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=S+B-R,n.spotLightMap.length=B,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=C,D.directionalLength=m,D.pointLength=x,D.spotLength=y,D.rectAreaLength=p,D.hemiLength=h,D.numDirectionalShadows=T,D.numPointShadows=E,D.numSpotShadows=S,D.numSpotMaps=B,D.numLightProbes=C,n.version=If++)}function c(l,u){let f=0,d=0,m=0,x=0,y=0,p=u.matrixWorldInverse;for(let h=0,T=l.length;h<T;h++){let E=l[h];if(E.isDirectionalLight){let S=n.directional[f];S.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),f++}else if(E.isSpotLight){let S=n.spot[m];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(p),S.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),m++}else if(E.isRectAreaLight){let S=n.rectArea[x];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(p),a.identity(),r.copy(E.matrixWorld),r.premultiply(p),a.extractRotation(r),S.halfWidth.set(E.width*.5,0,0),S.halfHeight.set(0,E.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),x++}else if(E.isPointLight){let S=n.point[d];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(p),d++}else if(E.isHemisphereLight){let S=n.hemi[y];S.direction.setFromMatrixPosition(E.matrixWorld),S.direction.transformDirection(p),y++}}}return{setup:o,setupView:c,state:n}}function Uo(i){let t=new Lf(i),e=[],n=[];function s(u){l.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function a(u){n.push(u)}function o(){t.setup(e)}function c(u){t.setupView(e,u)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Df(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Uo(i),t.set(s,[o])):r>=a.length?(o=new Uo(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var na=class extends li{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Bc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ia=class extends li{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Uf=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Nf=`uniform sampler2D shadow_pass;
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
}`;function Ff(i,t,e){let n=new gs,s=new Yt,r=new Yt,a=new ie,o=new na({depthPacking:zc}),c=new ia,l={},u=e.maxTextureSize,f={[xn]:_e,[_e]:xn,[Ue]:Ue},d=new Ce({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Yt},radius:{value:4}},vertexShader:Uf,fragmentShader:Nf}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let x=new rn;x.setAttribute("position",new Ae(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new be(x,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fo;let h=this.type;this.render=function(R,C,D){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||R.length===0)return;let M=i.getRenderTarget(),v=i.getActiveCubeFace(),w=i.getActiveMipmapLevel(),q=i.state;q.setBlending(gn),q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let z=h!==$e&&this.type===$e,W=h===$e&&this.type!==$e;for(let $=0,H=R.length;$<H;$++){let j=R[$],V=j.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let it=V.getFrameExtents();if(s.multiply(it),r.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/it.x),s.x=r.x*it.x,V.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/it.y),s.y=r.y*it.y,V.mapSize.y=r.y)),V.map===null||z===!0||W===!0){let vt=this.type!==$e?{minFilter:Fe,magFilter:Fe}:{};V.map!==null&&V.map.dispose(),V.map=new nn(s.x,s.y,vt),V.map.texture.name=j.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let lt=V.getViewportCount();for(let vt=0;vt<lt;vt++){let Lt=V.getViewport(vt);a.set(r.x*Lt.x,r.y*Lt.y,r.x*Lt.z,r.y*Lt.w),q.viewport(a),V.updateMatrices(j,vt),n=V.getFrustum(),S(C,D,V.camera,j,this.type)}V.isPointLightShadow!==!0&&this.type===$e&&T(V,D),V.needsUpdate=!1}h=this.type,p.needsUpdate=!1,i.setRenderTarget(M,v,w)};function T(R,C){let D=t.update(y);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,m.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new nn(s.x,s.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(C,null,D,d,y,null),m.uniforms.shadow_pass.value=R.mapPass.texture,m.uniforms.resolution.value=R.mapSize,m.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(C,null,D,m,y,null)}function E(R,C,D,M){let v=null,w=D.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(w!==void 0)v=w;else if(v=D.isPointLight===!0?c:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let q=v.uuid,z=C.uuid,W=l[q];W===void 0&&(W={},l[q]=W);let $=W[z];$===void 0&&($=v.clone(),W[z]=$,C.addEventListener("dispose",B)),v=$}if(v.visible=C.visible,v.wireframe=C.wireframe,M===$e?v.side=C.shadowSide!==null?C.shadowSide:C.side:v.side=C.shadowSide!==null?C.shadowSide:f[C.side],v.alphaMap=C.alphaMap,v.alphaTest=C.alphaTest,v.map=C.map,v.clipShadows=C.clipShadows,v.clippingPlanes=C.clippingPlanes,v.clipIntersection=C.clipIntersection,v.displacementMap=C.displacementMap,v.displacementScale=C.displacementScale,v.displacementBias=C.displacementBias,v.wireframeLinewidth=C.wireframeLinewidth,v.linewidth=C.linewidth,D.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let q=i.properties.get(v);q.light=D}return v}function S(R,C,D,M,v){if(R.visible===!1)return;if(R.layers.test(C.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&v===$e)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,R.matrixWorld);let z=t.update(R),W=R.material;if(Array.isArray(W)){let $=z.groups;for(let H=0,j=$.length;H<j;H++){let V=$[H],it=W[V.materialIndex];if(it&&it.visible){let lt=E(R,it,M,v);R.onBeforeShadow(i,R,C,D,z,lt,V),i.renderBufferDirect(D,null,z,lt,R,V),R.onAfterShadow(i,R,C,D,z,lt,V)}}}else if(W.visible){let $=E(R,W,M,v);R.onBeforeShadow(i,R,C,D,z,$,null),i.renderBufferDirect(D,null,z,$,R,null),R.onAfterShadow(i,R,C,D,z,$,null)}}let q=R.children;for(let z=0,W=q.length;z<W;z++)S(q[z],C,D,M,v)}function B(R){R.target.removeEventListener("dispose",B);for(let D in l){let M=l[D],v=R.target.uuid;v in M&&(M[v].dispose(),delete M[v])}}}var Of={[rr]:ar,[or]:hr,[cr]:ur,[si]:lr,[ar]:rr,[hr]:or,[ur]:cr,[lr]:si};function Bf(i,t){function e(){let A=!1,nt=new ie,k=null,Z=new ie(0,0,0,0);return{setMask:function(ct){k!==ct&&!A&&(i.colorMask(ct,ct,ct,ct),k=ct)},setLocked:function(ct){A=ct},setClear:function(ct,at,At,ee,le){le===!0&&(ct*=ee,at*=ee,At*=ee),nt.set(ct,at,At,ee),Z.equals(nt)===!1&&(i.clearColor(ct,at,At,ee),Z.copy(nt))},reset:function(){A=!1,k=null,Z.set(-1,0,0,0)}}}function n(){let A=!1,nt=!1,k=null,Z=null,ct=null;return{setReversed:function(at){if(nt!==at){let At=t.get("EXT_clip_control");nt?At.clipControlEXT(At.LOWER_LEFT_EXT,At.ZERO_TO_ONE_EXT):At.clipControlEXT(At.LOWER_LEFT_EXT,At.NEGATIVE_ONE_TO_ONE_EXT);let ee=ct;ct=null,this.setClear(ee)}nt=at},getReversed:function(){return nt},setTest:function(at){at?st(i.DEPTH_TEST):bt(i.DEPTH_TEST)},setMask:function(at){k!==at&&!A&&(i.depthMask(at),k=at)},setFunc:function(at){if(nt&&(at=Of[at]),Z!==at){switch(at){case rr:i.depthFunc(i.NEVER);break;case ar:i.depthFunc(i.ALWAYS);break;case or:i.depthFunc(i.LESS);break;case si:i.depthFunc(i.LEQUAL);break;case cr:i.depthFunc(i.EQUAL);break;case lr:i.depthFunc(i.GEQUAL);break;case hr:i.depthFunc(i.GREATER);break;case ur:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Z=at}},setLocked:function(at){A=at},setClear:function(at){ct!==at&&(nt&&(at=1-at),i.clearDepth(at),ct=at)},reset:function(){A=!1,k=null,Z=null,ct=null,nt=!1}}}function s(){let A=!1,nt=null,k=null,Z=null,ct=null,at=null,At=null,ee=null,le=null;return{setTest:function(Wt){A||(Wt?st(i.STENCIL_TEST):bt(i.STENCIL_TEST))},setMask:function(Wt){nt!==Wt&&!A&&(i.stencilMask(Wt),nt=Wt)},setFunc:function(Wt,Re,Ge){(k!==Wt||Z!==Re||ct!==Ge)&&(i.stencilFunc(Wt,Re,Ge),k=Wt,Z=Re,ct=Ge)},setOp:function(Wt,Re,Ge){(at!==Wt||At!==Re||ee!==Ge)&&(i.stencilOp(Wt,Re,Ge),at=Wt,At=Re,ee=Ge)},setLocked:function(Wt){A=Wt},setClear:function(Wt){le!==Wt&&(i.clearStencil(Wt),le=Wt)},reset:function(){A=!1,nt=null,k=null,Z=null,ct=null,at=null,At=null,ee=null,le=null}}}let r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap,u={},f={},d=new WeakMap,m=[],x=null,y=!1,p=null,h=null,T=null,E=null,S=null,B=null,R=null,C=new Gt(0,0,0),D=0,M=!1,v=null,w=null,q=null,z=null,W=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,j=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(V)[1]),H=j>=1):V.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),H=j>=2);let it=null,lt={},vt=i.getParameter(i.SCISSOR_BOX),Lt=i.getParameter(i.VIEWPORT),qt=new ie().fromArray(vt),X=new ie().fromArray(Lt);function tt(A,nt,k,Z){let ct=new Uint8Array(4),at=i.createTexture();i.bindTexture(A,at),i.texParameteri(A,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(A,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let At=0;At<k;At++)A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY?i.texImage3D(nt,0,i.RGBA,1,1,Z,0,i.RGBA,i.UNSIGNED_BYTE,ct):i.texImage2D(nt+At,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ct);return at}let gt={};gt[i.TEXTURE_2D]=tt(i.TEXTURE_2D,i.TEXTURE_2D,1),gt[i.TEXTURE_CUBE_MAP]=tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),gt[i.TEXTURE_2D_ARRAY]=tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),gt[i.TEXTURE_3D]=tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),st(i.DEPTH_TEST),a.setFunc(si),Ut(!1),Nt(Na),st(i.CULL_FACE),L(gn);function st(A){u[A]!==!0&&(i.enable(A),u[A]=!0)}function bt(A){u[A]!==!1&&(i.disable(A),u[A]=!1)}function wt(A,nt){return f[A]!==nt?(i.bindFramebuffer(A,nt),f[A]=nt,A===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=nt),A===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=nt),!0):!1}function Dt(A,nt){let k=m,Z=!1;if(A){k=d.get(nt),k===void 0&&(k=[],d.set(nt,k));let ct=A.textures;if(k.length!==ct.length||k[0]!==i.COLOR_ATTACHMENT0){for(let at=0,At=ct.length;at<At;at++)k[at]=i.COLOR_ATTACHMENT0+at;k.length=ct.length,Z=!0}}else k[0]!==i.BACK&&(k[0]=i.BACK,Z=!0);Z&&i.drawBuffers(k)}function te(A){return x!==A?(i.useProgram(A),x=A,!0):!1}let Ot={[Rn]:i.FUNC_ADD,[uc]:i.FUNC_SUBTRACT,[dc]:i.FUNC_REVERSE_SUBTRACT};Ot[fc]=i.MIN,Ot[pc]=i.MAX;let ne={[mc]:i.ZERO,[gc]:i.ONE,[_c]:i.SRC_COLOR,[ir]:i.SRC_ALPHA,[bc]:i.SRC_ALPHA_SATURATE,[Mc]:i.DST_COLOR,[vc]:i.DST_ALPHA,[xc]:i.ONE_MINUS_SRC_COLOR,[sr]:i.ONE_MINUS_SRC_ALPHA,[Sc]:i.ONE_MINUS_DST_COLOR,[yc]:i.ONE_MINUS_DST_ALPHA,[Ec]:i.CONSTANT_COLOR,[Tc]:i.ONE_MINUS_CONSTANT_COLOR,[wc]:i.CONSTANT_ALPHA,[Ac]:i.ONE_MINUS_CONSTANT_ALPHA};function L(A,nt,k,Z,ct,at,At,ee,le,Wt){if(A===gn){y===!0&&(bt(i.BLEND),y=!1);return}if(y===!1&&(st(i.BLEND),y=!0),A!==hc){if(A!==p||Wt!==M){if((h!==Rn||S!==Rn)&&(i.blendEquation(i.FUNC_ADD),h=Rn,S=Rn),Wt)switch(A){case ti:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fa:i.blendFunc(i.ONE,i.ONE);break;case Oa:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ba:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",A);break}else switch(A){case ti:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fa:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Oa:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ba:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",A);break}T=null,E=null,B=null,R=null,C.set(0,0,0),D=0,p=A,M=Wt}return}ct=ct||nt,at=at||k,At=At||Z,(nt!==h||ct!==S)&&(i.blendEquationSeparate(Ot[nt],Ot[ct]),h=nt,S=ct),(k!==T||Z!==E||at!==B||At!==R)&&(i.blendFuncSeparate(ne[k],ne[Z],ne[at],ne[At]),T=k,E=Z,B=at,R=At),(ee.equals(C)===!1||le!==D)&&(i.blendColor(ee.r,ee.g,ee.b,le),C.copy(ee),D=le),p=A,M=!1}function Ee(A,nt){A.side===Ue?bt(i.CULL_FACE):st(i.CULL_FACE);let k=A.side===_e;nt&&(k=!k),Ut(k),A.blending===ti&&A.transparent===!1?L(gn):L(A.blending,A.blendEquation,A.blendSrc,A.blendDst,A.blendEquationAlpha,A.blendSrcAlpha,A.blendDstAlpha,A.blendColor,A.blendAlpha,A.premultipliedAlpha),a.setFunc(A.depthFunc),a.setTest(A.depthTest),a.setMask(A.depthWrite),r.setMask(A.colorWrite);let Z=A.stencilWrite;o.setTest(Z),Z&&(o.setMask(A.stencilWriteMask),o.setFunc(A.stencilFunc,A.stencilRef,A.stencilFuncMask),o.setOp(A.stencilFail,A.stencilZFail,A.stencilZPass)),$t(A.polygonOffset,A.polygonOffsetFactor,A.polygonOffsetUnits),A.alphaToCoverage===!0?st(i.SAMPLE_ALPHA_TO_COVERAGE):bt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ut(A){v!==A&&(A?i.frontFace(i.CW):i.frontFace(i.CCW),v=A)}function Nt(A){A!==oc?(st(i.CULL_FACE),A!==w&&(A===Na?i.cullFace(i.BACK):A===cc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):bt(i.CULL_FACE),w=A}function Mt(A){A!==q&&(H&&i.lineWidth(A),q=A)}function $t(A,nt,k){A?(st(i.POLYGON_OFFSET_FILL),(z!==nt||W!==k)&&(i.polygonOffset(nt,k),z=nt,W=k)):bt(i.POLYGON_OFFSET_FILL)}function yt(A){A?st(i.SCISSOR_TEST):bt(i.SCISSOR_TEST)}function b(A){A===void 0&&(A=i.TEXTURE0+$-1),it!==A&&(i.activeTexture(A),it=A)}function g(A,nt,k){k===void 0&&(it===null?k=i.TEXTURE0+$-1:k=it);let Z=lt[k];Z===void 0&&(Z={type:void 0,texture:void 0},lt[k]=Z),(Z.type!==A||Z.texture!==nt)&&(it!==k&&(i.activeTexture(k),it=k),i.bindTexture(A,nt||gt[A]),Z.type=A,Z.texture=nt)}function U(){let A=lt[it];A!==void 0&&A.type!==void 0&&(i.bindTexture(A.type,null),A.type=void 0,A.texture=void 0)}function Y(){try{i.compressedTexImage2D.apply(i,arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function J(){try{i.compressedTexImage3D.apply(i,arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function G(){try{i.texSubImage2D.apply(i,arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function _t(){try{i.texSubImage3D.apply(i,arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function rt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function ht(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function Bt(){try{i.texStorage2D.apply(i,arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function K(){try{i.texStorage3D.apply(i,arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function ut(){try{i.texImage2D.apply(i,arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function St(){try{i.texImage3D.apply(i,arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function Et(A){qt.equals(A)===!1&&(i.scissor(A.x,A.y,A.z,A.w),qt.copy(A))}function dt(A){X.equals(A)===!1&&(i.viewport(A.x,A.y,A.z,A.w),X.copy(A))}function Ft(A,nt){let k=l.get(nt);k===void 0&&(k=new WeakMap,l.set(nt,k));let Z=k.get(A);Z===void 0&&(Z=i.getUniformBlockIndex(nt,A.name),k.set(A,Z))}function It(A,nt){let Z=l.get(nt).get(A);c.get(nt)!==Z&&(i.uniformBlockBinding(nt,Z,A.__bindingPointIndex),c.set(nt,Z))}function Zt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},it=null,lt={},f={},d=new WeakMap,m=[],x=null,y=!1,p=null,h=null,T=null,E=null,S=null,B=null,R=null,C=new Gt(0,0,0),D=0,M=!1,v=null,w=null,q=null,z=null,W=null,qt.set(0,0,i.canvas.width,i.canvas.height),X.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:st,disable:bt,bindFramebuffer:wt,drawBuffers:Dt,useProgram:te,setBlending:L,setMaterial:Ee,setFlipSided:Ut,setCullFace:Nt,setLineWidth:Mt,setPolygonOffset:$t,setScissorTest:yt,activeTexture:b,bindTexture:g,unbindTexture:U,compressedTexImage2D:Y,compressedTexImage3D:J,texImage2D:ut,texImage3D:St,updateUBOMapping:Ft,uniformBlockBinding:It,texStorage2D:Bt,texStorage3D:K,texSubImage2D:G,texSubImage3D:_t,compressedTexSubImage2D:rt,compressedTexSubImage3D:ht,scissor:Et,viewport:dt,reset:Zt}}function No(i,t,e,n){let s=zf(n);switch(e){case Ho:return i*t;case Wo:return i*t;case Xo:return i*t*2;case qo:return i*t/s.components*s.byteLength;case Ma:return i*t/s.components*s.byteLength;case Yo:return i*t*2/s.components*s.byteLength;case Sa:return i*t*2/s.components*s.byteLength;case Go:return i*t*3/s.components*s.byteLength;case Ne:return i*t*4/s.components*s.byteLength;case ba:return i*t*4/s.components*s.byteLength;case es:case ns:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case is:case ss:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _r:case vr:return Math.max(i,16)*Math.max(t,8)/4;case gr:case xr:return Math.max(i,8)*Math.max(t,8)/2;case yr:case Mr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Sr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case br:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Er:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Tr:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case wr:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ar:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Cr:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Rr:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ir:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Pr:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Lr:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Dr:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ur:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Nr:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Fr:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case rs:case Or:case Br:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Zo:case zr:return Math.ceil(i/4)*Math.ceil(t/4)*8;case kr:case Vr:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function zf(i){switch(i){case en:case zo:return{byteLength:1,components:1};case Ti:case ko:case Ri:return{byteLength:2,components:1};case va:case ya:return{byteLength:2,components:4};case Un:case xa:case Qe:return{byteLength:4,components:1};case Vo:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function kf(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Yt,u=new WeakMap,f,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(b,g){return m?new OffscreenCanvas(b,g):cs("canvas")}function y(b,g,U){let Y=1,J=yt(b);if((J.width>U||J.height>U)&&(Y=U/Math.max(J.width,J.height)),Y<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let G=Math.floor(Y*J.width),_t=Math.floor(Y*J.height);f===void 0&&(f=x(G,_t));let rt=g?x(G,_t):f;return rt.width=G,rt.height=_t,rt.getContext("2d").drawImage(b,0,0,G,_t),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+G+"x"+_t+")."),rt}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),b;return b}function p(b){return b.generateMipmaps}function h(b){i.generateMipmap(b)}function T(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(b,g,U,Y,J=!1){if(b!==null){if(i[b]!==void 0)return i[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let G=g;if(g===i.RED&&(U===i.FLOAT&&(G=i.R32F),U===i.HALF_FLOAT&&(G=i.R16F),U===i.UNSIGNED_BYTE&&(G=i.R8)),g===i.RED_INTEGER&&(U===i.UNSIGNED_BYTE&&(G=i.R8UI),U===i.UNSIGNED_SHORT&&(G=i.R16UI),U===i.UNSIGNED_INT&&(G=i.R32UI),U===i.BYTE&&(G=i.R8I),U===i.SHORT&&(G=i.R16I),U===i.INT&&(G=i.R32I)),g===i.RG&&(U===i.FLOAT&&(G=i.RG32F),U===i.HALF_FLOAT&&(G=i.RG16F),U===i.UNSIGNED_BYTE&&(G=i.RG8)),g===i.RG_INTEGER&&(U===i.UNSIGNED_BYTE&&(G=i.RG8UI),U===i.UNSIGNED_SHORT&&(G=i.RG16UI),U===i.UNSIGNED_INT&&(G=i.RG32UI),U===i.BYTE&&(G=i.RG8I),U===i.SHORT&&(G=i.RG16I),U===i.INT&&(G=i.RG32I)),g===i.RGB_INTEGER&&(U===i.UNSIGNED_BYTE&&(G=i.RGB8UI),U===i.UNSIGNED_SHORT&&(G=i.RGB16UI),U===i.UNSIGNED_INT&&(G=i.RGB32UI),U===i.BYTE&&(G=i.RGB8I),U===i.SHORT&&(G=i.RGB16I),U===i.INT&&(G=i.RGB32I)),g===i.RGBA_INTEGER&&(U===i.UNSIGNED_BYTE&&(G=i.RGBA8UI),U===i.UNSIGNED_SHORT&&(G=i.RGBA16UI),U===i.UNSIGNED_INT&&(G=i.RGBA32UI),U===i.BYTE&&(G=i.RGBA8I),U===i.SHORT&&(G=i.RGBA16I),U===i.INT&&(G=i.RGBA32I)),g===i.RGB&&U===i.UNSIGNED_INT_5_9_9_9_REV&&(G=i.RGB9_E5),g===i.RGBA){let _t=J?Es:zt.getTransfer(Y);U===i.FLOAT&&(G=i.RGBA32F),U===i.HALF_FLOAT&&(G=i.RGBA16F),U===i.UNSIGNED_BYTE&&(G=_t===Xt?i.SRGB8_ALPHA8:i.RGBA8),U===i.UNSIGNED_SHORT_4_4_4_4&&(G=i.RGBA4),U===i.UNSIGNED_SHORT_5_5_5_1&&(G=i.RGB5_A1)}return(G===i.R16F||G===i.R32F||G===i.RG16F||G===i.RG32F||G===i.RGBA16F||G===i.RGBA32F)&&t.get("EXT_color_buffer_float"),G}function S(b,g){let U;return b?g===null||g===Un||g===oi?U=i.DEPTH24_STENCIL8:g===Qe?U=i.DEPTH32F_STENCIL8:g===Ti&&(U=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===Un||g===oi?U=i.DEPTH_COMPONENT24:g===Qe?U=i.DEPTH_COMPONENT32F:g===Ti&&(U=i.DEPTH_COMPONENT16),U}function B(b,g){return p(b)===!0||b.isFramebufferTexture&&b.minFilter!==Fe&&b.minFilter!==He?Math.log2(Math.max(g.width,g.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?g.mipmaps.length:1}function R(b){let g=b.target;g.removeEventListener("dispose",R),D(g),g.isVideoTexture&&u.delete(g)}function C(b){let g=b.target;g.removeEventListener("dispose",C),v(g)}function D(b){let g=n.get(b);if(g.__webglInit===void 0)return;let U=b.source,Y=d.get(U);if(Y){let J=Y[g.__cacheKey];J.usedTimes--,J.usedTimes===0&&M(b),Object.keys(Y).length===0&&d.delete(U)}n.remove(b)}function M(b){let g=n.get(b);i.deleteTexture(g.__webglTexture);let U=b.source,Y=d.get(U);delete Y[g.__cacheKey],a.memory.textures--}function v(b){let g=n.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),n.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(g.__webglFramebuffer[Y]))for(let J=0;J<g.__webglFramebuffer[Y].length;J++)i.deleteFramebuffer(g.__webglFramebuffer[Y][J]);else i.deleteFramebuffer(g.__webglFramebuffer[Y]);g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer[Y])}else{if(Array.isArray(g.__webglFramebuffer))for(let Y=0;Y<g.__webglFramebuffer.length;Y++)i.deleteFramebuffer(g.__webglFramebuffer[Y]);else i.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&i.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let Y=0;Y<g.__webglColorRenderbuffer.length;Y++)g.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(g.__webglColorRenderbuffer[Y]);g.__webglDepthRenderbuffer&&i.deleteRenderbuffer(g.__webglDepthRenderbuffer)}let U=b.textures;for(let Y=0,J=U.length;Y<J;Y++){let G=n.get(U[Y]);G.__webglTexture&&(i.deleteTexture(G.__webglTexture),a.memory.textures--),n.remove(U[Y])}n.remove(b)}let w=0;function q(){w=0}function z(){let b=w;return b>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+s.maxTextures),w+=1,b}function W(b){let g=[];return g.push(b.wrapS),g.push(b.wrapT),g.push(b.wrapR||0),g.push(b.magFilter),g.push(b.minFilter),g.push(b.anisotropy),g.push(b.internalFormat),g.push(b.format),g.push(b.type),g.push(b.generateMipmaps),g.push(b.premultiplyAlpha),g.push(b.flipY),g.push(b.unpackAlignment),g.push(b.colorSpace),g.join()}function $(b,g){let U=n.get(b);if(b.isVideoTexture&&Mt(b),b.isRenderTargetTexture===!1&&b.version>0&&U.__version!==b.version){let Y=b.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(U,b,g);return}}e.bindTexture(i.TEXTURE_2D,U.__webglTexture,i.TEXTURE0+g)}function H(b,g){let U=n.get(b);if(b.version>0&&U.__version!==b.version){X(U,b,g);return}e.bindTexture(i.TEXTURE_2D_ARRAY,U.__webglTexture,i.TEXTURE0+g)}function j(b,g){let U=n.get(b);if(b.version>0&&U.__version!==b.version){X(U,b,g);return}e.bindTexture(i.TEXTURE_3D,U.__webglTexture,i.TEXTURE0+g)}function V(b,g){let U=n.get(b);if(b.version>0&&U.__version!==b.version){tt(U,b,g);return}e.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+g)}let it={[pr]:i.REPEAT,[Ln]:i.CLAMP_TO_EDGE,[mr]:i.MIRRORED_REPEAT},lt={[Fe]:i.NEAREST,[Oc]:i.NEAREST_MIPMAP_NEAREST,[Di]:i.NEAREST_MIPMAP_LINEAR,[He]:i.LINEAR,[As]:i.LINEAR_MIPMAP_NEAREST,[Dn]:i.LINEAR_MIPMAP_LINEAR},vt={[Hc]:i.NEVER,[Zc]:i.ALWAYS,[Gc]:i.LESS,[Jo]:i.LEQUAL,[Wc]:i.EQUAL,[Yc]:i.GEQUAL,[Xc]:i.GREATER,[qc]:i.NOTEQUAL};function Lt(b,g){if(g.type===Qe&&t.has("OES_texture_float_linear")===!1&&(g.magFilter===He||g.magFilter===As||g.magFilter===Di||g.magFilter===Dn||g.minFilter===He||g.minFilter===As||g.minFilter===Di||g.minFilter===Dn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(b,i.TEXTURE_WRAP_S,it[g.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,it[g.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,it[g.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,lt[g.magFilter]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,lt[g.minFilter]),g.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,vt[g.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===Fe||g.minFilter!==Di&&g.minFilter!==Dn||g.type===Qe&&t.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||n.get(g).__currentAnisotropy){let U=t.get("EXT_texture_filter_anisotropic");i.texParameterf(b,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,s.getMaxAnisotropy())),n.get(g).__currentAnisotropy=g.anisotropy}}}function qt(b,g){let U=!1;b.__webglInit===void 0&&(b.__webglInit=!0,g.addEventListener("dispose",R));let Y=g.source,J=d.get(Y);J===void 0&&(J={},d.set(Y,J));let G=W(g);if(G!==b.__cacheKey){J[G]===void 0&&(J[G]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,U=!0),J[G].usedTimes++;let _t=J[b.__cacheKey];_t!==void 0&&(J[b.__cacheKey].usedTimes--,_t.usedTimes===0&&M(g)),b.__cacheKey=G,b.__webglTexture=J[G].texture}return U}function X(b,g,U){let Y=i.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),g.isData3DTexture&&(Y=i.TEXTURE_3D);let J=qt(b,g),G=g.source;e.bindTexture(Y,b.__webglTexture,i.TEXTURE0+U);let _t=n.get(G);if(G.version!==_t.__version||J===!0){e.activeTexture(i.TEXTURE0+U);let rt=zt.getPrimaries(zt.workingColorSpace),ht=g.colorSpace===pn?null:zt.getPrimaries(g.colorSpace),Bt=g.colorSpace===pn||rt===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt);let K=y(g.image,!1,s.maxTextureSize);K=$t(g,K);let ut=r.convert(g.format,g.colorSpace),St=r.convert(g.type),Et=E(g.internalFormat,ut,St,g.colorSpace,g.isVideoTexture);Lt(Y,g);let dt,Ft=g.mipmaps,It=g.isVideoTexture!==!0,Zt=_t.__version===void 0||J===!0,A=G.dataReady,nt=B(g,K);if(g.isDepthTexture)Et=S(g.format===ci,g.type),Zt&&(It?e.texStorage2D(i.TEXTURE_2D,1,Et,K.width,K.height):e.texImage2D(i.TEXTURE_2D,0,Et,K.width,K.height,0,ut,St,null));else if(g.isDataTexture)if(Ft.length>0){It&&Zt&&e.texStorage2D(i.TEXTURE_2D,nt,Et,Ft[0].width,Ft[0].height);for(let k=0,Z=Ft.length;k<Z;k++)dt=Ft[k],It?A&&e.texSubImage2D(i.TEXTURE_2D,k,0,0,dt.width,dt.height,ut,St,dt.data):e.texImage2D(i.TEXTURE_2D,k,Et,dt.width,dt.height,0,ut,St,dt.data);g.generateMipmaps=!1}else It?(Zt&&e.texStorage2D(i.TEXTURE_2D,nt,Et,K.width,K.height),A&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,K.width,K.height,ut,St,K.data)):e.texImage2D(i.TEXTURE_2D,0,Et,K.width,K.height,0,ut,St,K.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){It&&Zt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,nt,Et,Ft[0].width,Ft[0].height,K.depth);for(let k=0,Z=Ft.length;k<Z;k++)if(dt=Ft[k],g.format!==Ne)if(ut!==null)if(It){if(A)if(g.layerUpdates.size>0){let ct=No(dt.width,dt.height,g.format,g.type);for(let at of g.layerUpdates){let At=dt.data.subarray(at*ct/dt.data.BYTES_PER_ELEMENT,(at+1)*ct/dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,k,0,0,at,dt.width,dt.height,1,ut,At)}g.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,k,0,0,0,dt.width,dt.height,K.depth,ut,dt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,k,Et,dt.width,dt.height,K.depth,0,dt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else It?A&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,k,0,0,0,dt.width,dt.height,K.depth,ut,St,dt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,k,Et,dt.width,dt.height,K.depth,0,ut,St,dt.data)}else{It&&Zt&&e.texStorage2D(i.TEXTURE_2D,nt,Et,Ft[0].width,Ft[0].height);for(let k=0,Z=Ft.length;k<Z;k++)dt=Ft[k],g.format!==Ne?ut!==null?It?A&&e.compressedTexSubImage2D(i.TEXTURE_2D,k,0,0,dt.width,dt.height,ut,dt.data):e.compressedTexImage2D(i.TEXTURE_2D,k,Et,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):It?A&&e.texSubImage2D(i.TEXTURE_2D,k,0,0,dt.width,dt.height,ut,St,dt.data):e.texImage2D(i.TEXTURE_2D,k,Et,dt.width,dt.height,0,ut,St,dt.data)}else if(g.isDataArrayTexture)if(It){if(Zt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,nt,Et,K.width,K.height,K.depth),A)if(g.layerUpdates.size>0){let k=No(K.width,K.height,g.format,g.type);for(let Z of g.layerUpdates){let ct=K.data.subarray(Z*k/K.data.BYTES_PER_ELEMENT,(Z+1)*k/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Z,K.width,K.height,1,ut,St,ct)}g.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ut,St,K.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Et,K.width,K.height,K.depth,0,ut,St,K.data);else if(g.isData3DTexture)It?(Zt&&e.texStorage3D(i.TEXTURE_3D,nt,Et,K.width,K.height,K.depth),A&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ut,St,K.data)):e.texImage3D(i.TEXTURE_3D,0,Et,K.width,K.height,K.depth,0,ut,St,K.data);else if(g.isFramebufferTexture){if(Zt)if(It)e.texStorage2D(i.TEXTURE_2D,nt,Et,K.width,K.height);else{let k=K.width,Z=K.height;for(let ct=0;ct<nt;ct++)e.texImage2D(i.TEXTURE_2D,ct,Et,k,Z,0,ut,St,null),k>>=1,Z>>=1}}else if(Ft.length>0){if(It&&Zt){let k=yt(Ft[0]);e.texStorage2D(i.TEXTURE_2D,nt,Et,k.width,k.height)}for(let k=0,Z=Ft.length;k<Z;k++)dt=Ft[k],It?A&&e.texSubImage2D(i.TEXTURE_2D,k,0,0,ut,St,dt):e.texImage2D(i.TEXTURE_2D,k,Et,ut,St,dt);g.generateMipmaps=!1}else if(It){if(Zt){let k=yt(K);e.texStorage2D(i.TEXTURE_2D,nt,Et,k.width,k.height)}A&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ut,St,K)}else e.texImage2D(i.TEXTURE_2D,0,Et,ut,St,K);p(g)&&h(Y),_t.__version=G.version,g.onUpdate&&g.onUpdate(g)}b.__version=g.version}function tt(b,g,U){if(g.image.length!==6)return;let Y=qt(b,g),J=g.source;e.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+U);let G=n.get(J);if(J.version!==G.__version||Y===!0){e.activeTexture(i.TEXTURE0+U);let _t=zt.getPrimaries(zt.workingColorSpace),rt=g.colorSpace===pn?null:zt.getPrimaries(g.colorSpace),ht=g.colorSpace===pn||_t===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let Bt=g.isCompressedTexture||g.image[0].isCompressedTexture,K=g.image[0]&&g.image[0].isDataTexture,ut=[];for(let Z=0;Z<6;Z++)!Bt&&!K?ut[Z]=y(g.image[Z],!0,s.maxCubemapSize):ut[Z]=K?g.image[Z].image:g.image[Z],ut[Z]=$t(g,ut[Z]);let St=ut[0],Et=r.convert(g.format,g.colorSpace),dt=r.convert(g.type),Ft=E(g.internalFormat,Et,dt,g.colorSpace),It=g.isVideoTexture!==!0,Zt=G.__version===void 0||Y===!0,A=J.dataReady,nt=B(g,St);Lt(i.TEXTURE_CUBE_MAP,g);let k;if(Bt){It&&Zt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,nt,Ft,St.width,St.height);for(let Z=0;Z<6;Z++){k=ut[Z].mipmaps;for(let ct=0;ct<k.length;ct++){let at=k[ct];g.format!==Ne?Et!==null?It?A&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ct,0,0,at.width,at.height,Et,at.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ct,Ft,at.width,at.height,0,at.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):It?A&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ct,0,0,at.width,at.height,Et,dt,at.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ct,Ft,at.width,at.height,0,Et,dt,at.data)}}}else{if(k=g.mipmaps,It&&Zt){k.length>0&&nt++;let Z=yt(ut[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,nt,Ft,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(K){It?A&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,ut[Z].width,ut[Z].height,Et,dt,ut[Z].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Ft,ut[Z].width,ut[Z].height,0,Et,dt,ut[Z].data);for(let ct=0;ct<k.length;ct++){let At=k[ct].image[Z].image;It?A&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ct+1,0,0,At.width,At.height,Et,dt,At.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ct+1,Ft,At.width,At.height,0,Et,dt,At.data)}}else{It?A&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Et,dt,ut[Z]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Ft,Et,dt,ut[Z]);for(let ct=0;ct<k.length;ct++){let at=k[ct];It?A&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ct+1,0,0,Et,dt,at.image[Z]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ct+1,Ft,Et,dt,at.image[Z])}}}p(g)&&h(i.TEXTURE_CUBE_MAP),G.__version=J.version,g.onUpdate&&g.onUpdate(g)}b.__version=g.version}function gt(b,g,U,Y,J,G){let _t=r.convert(U.format,U.colorSpace),rt=r.convert(U.type),ht=E(U.internalFormat,_t,rt,U.colorSpace),Bt=n.get(g),K=n.get(U);if(K.__renderTarget=g,!Bt.__hasExternalTextures){let ut=Math.max(1,g.width>>G),St=Math.max(1,g.height>>G);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?e.texImage3D(J,G,ht,ut,St,g.depth,0,_t,rt,null):e.texImage2D(J,G,ht,ut,St,0,_t,rt,null)}e.bindFramebuffer(i.FRAMEBUFFER,b),Nt(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,J,K.__webglTexture,0,Ut(g)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,J,K.__webglTexture,G),e.bindFramebuffer(i.FRAMEBUFFER,null)}function st(b,g,U){if(i.bindRenderbuffer(i.RENDERBUFFER,b),g.depthBuffer){let Y=g.depthTexture,J=Y&&Y.isDepthTexture?Y.type:null,G=S(g.stencilBuffer,J),_t=g.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=Ut(g);Nt(g)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,rt,G,g.width,g.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,G,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,G,g.width,g.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,b)}else{let Y=g.textures;for(let J=0;J<Y.length;J++){let G=Y[J],_t=r.convert(G.format,G.colorSpace),rt=r.convert(G.type),ht=E(G.internalFormat,_t,rt,G.colorSpace),Bt=Ut(g);U&&Nt(g)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt,ht,g.width,g.height):Nt(g)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Bt,ht,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,ht,g.width,g.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function bt(b,g){if(g&&g.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,b),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=n.get(g.depthTexture);Y.__renderTarget=g,(!Y.__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)&&(g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0),$(g.depthTexture,0);let J=Y.__webglTexture,G=Ut(g);if(g.depthTexture.format===ei)Nt(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0,G):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0);else if(g.depthTexture.format===ci)Nt(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0,G):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function wt(b){let g=n.get(b),U=b.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==b.depthTexture){let Y=b.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),Y){let J=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,Y.removeEventListener("dispose",J)};Y.addEventListener("dispose",J),g.__depthDisposeCallback=J}g.__boundDepthTexture=Y}if(b.depthTexture&&!g.__autoAllocateDepthBuffer){if(U)throw new Error("target.depthTexture not supported in Cube render targets");bt(g.__webglFramebuffer,b)}else if(U){g.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[Y]),g.__webglDepthbuffer[Y]===void 0)g.__webglDepthbuffer[Y]=i.createRenderbuffer(),st(g.__webglDepthbuffer[Y],b,!1);else{let J=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,G=g.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,G),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,G)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=i.createRenderbuffer(),st(g.__webglDepthbuffer,b,!1);else{let Y=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=g.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,J)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Dt(b,g,U){let Y=n.get(b);g!==void 0&&gt(Y.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),U!==void 0&&wt(b)}function te(b){let g=b.texture,U=n.get(b),Y=n.get(g);b.addEventListener("dispose",C);let J=b.textures,G=b.isWebGLCubeRenderTarget===!0,_t=J.length>1;if(_t||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=g.version,a.memory.textures++),G){U.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(g.mipmaps&&g.mipmaps.length>0){U.__webglFramebuffer[rt]=[];for(let ht=0;ht<g.mipmaps.length;ht++)U.__webglFramebuffer[rt][ht]=i.createFramebuffer()}else U.__webglFramebuffer[rt]=i.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){U.__webglFramebuffer=[];for(let rt=0;rt<g.mipmaps.length;rt++)U.__webglFramebuffer[rt]=i.createFramebuffer()}else U.__webglFramebuffer=i.createFramebuffer();if(_t)for(let rt=0,ht=J.length;rt<ht;rt++){let Bt=n.get(J[rt]);Bt.__webglTexture===void 0&&(Bt.__webglTexture=i.createTexture(),a.memory.textures++)}if(b.samples>0&&Nt(b)===!1){U.__webglMultisampledFramebuffer=i.createFramebuffer(),U.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let rt=0;rt<J.length;rt++){let ht=J[rt];U.__webglColorRenderbuffer[rt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,U.__webglColorRenderbuffer[rt]);let Bt=r.convert(ht.format,ht.colorSpace),K=r.convert(ht.type),ut=E(ht.internalFormat,Bt,K,ht.colorSpace,b.isXRRenderTarget===!0),St=Ut(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,St,ut,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,U.__webglColorRenderbuffer[rt])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(U.__webglDepthRenderbuffer=i.createRenderbuffer(),st(U.__webglDepthRenderbuffer,b,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(G){e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),Lt(i.TEXTURE_CUBE_MAP,g);for(let rt=0;rt<6;rt++)if(g.mipmaps&&g.mipmaps.length>0)for(let ht=0;ht<g.mipmaps.length;ht++)gt(U.__webglFramebuffer[rt][ht],b,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,ht);else gt(U.__webglFramebuffer[rt],b,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);p(g)&&h(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(_t){for(let rt=0,ht=J.length;rt<ht;rt++){let Bt=J[rt],K=n.get(Bt);e.bindTexture(i.TEXTURE_2D,K.__webglTexture),Lt(i.TEXTURE_2D,Bt),gt(U.__webglFramebuffer,b,Bt,i.COLOR_ATTACHMENT0+rt,i.TEXTURE_2D,0),p(Bt)&&h(i.TEXTURE_2D)}e.unbindTexture()}else{let rt=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(rt=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(rt,Y.__webglTexture),Lt(rt,g),g.mipmaps&&g.mipmaps.length>0)for(let ht=0;ht<g.mipmaps.length;ht++)gt(U.__webglFramebuffer[ht],b,g,i.COLOR_ATTACHMENT0,rt,ht);else gt(U.__webglFramebuffer,b,g,i.COLOR_ATTACHMENT0,rt,0);p(g)&&h(rt),e.unbindTexture()}b.depthBuffer&&wt(b)}function Ot(b){let g=b.textures;for(let U=0,Y=g.length;U<Y;U++){let J=g[U];if(p(J)){let G=T(b),_t=n.get(J).__webglTexture;e.bindTexture(G,_t),h(G),e.unbindTexture()}}}let ne=[],L=[];function Ee(b){if(b.samples>0){if(Nt(b)===!1){let g=b.textures,U=b.width,Y=b.height,J=i.COLOR_BUFFER_BIT,G=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=n.get(b),rt=g.length>1;if(rt)for(let ht=0;ht<g.length;ht++)e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let ht=0;ht<g.length;ht++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),rt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_t.__webglColorRenderbuffer[ht]);let Bt=n.get(g[ht]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Bt,0)}i.blitFramebuffer(0,0,U,Y,0,0,U,Y,J,i.NEAREST),c===!0&&(ne.length=0,L.length=0,ne.push(i.COLOR_ATTACHMENT0+ht),b.depthBuffer&&b.resolveDepthBuffer===!1&&(ne.push(G),L.push(G),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ne))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),rt)for(let ht=0;ht<g.length;ht++){e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,_t.__webglColorRenderbuffer[ht]);let Bt=n.get(g[ht]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,Bt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&c){let g=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[g])}}}function Ut(b){return Math.min(s.maxSamples,b.samples)}function Nt(b){let g=n.get(b);return b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function Mt(b){let g=a.render.frame;u.get(b)!==g&&(u.set(b,g),b.update())}function $t(b,g){let U=b.colorSpace,Y=b.format,J=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||U!==fi&&U!==pn&&(zt.getTransfer(U)===Xt?(Y!==Ne||J!==en)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",U)),g}function yt(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(l.width=b.naturalWidth||b.width,l.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(l.width=b.displayWidth,l.height=b.displayHeight):(l.width=b.width,l.height=b.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=q,this.setTexture2D=$,this.setTexture2DArray=H,this.setTexture3D=j,this.setTextureCube=V,this.rebindTextures=Dt,this.setupRenderTarget=te,this.updateRenderTargetMipmap=Ot,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=wt,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=Nt}function Vf(i,t){function e(n,s=pn){let r,a=zt.getTransfer(s);if(n===en)return i.UNSIGNED_BYTE;if(n===va)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ya)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Vo)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===zo)return i.BYTE;if(n===ko)return i.SHORT;if(n===Ti)return i.UNSIGNED_SHORT;if(n===xa)return i.INT;if(n===Un)return i.UNSIGNED_INT;if(n===Qe)return i.FLOAT;if(n===Ri)return i.HALF_FLOAT;if(n===Ho)return i.ALPHA;if(n===Go)return i.RGB;if(n===Ne)return i.RGBA;if(n===Wo)return i.LUMINANCE;if(n===Xo)return i.LUMINANCE_ALPHA;if(n===ei)return i.DEPTH_COMPONENT;if(n===ci)return i.DEPTH_STENCIL;if(n===qo)return i.RED;if(n===Ma)return i.RED_INTEGER;if(n===Yo)return i.RG;if(n===Sa)return i.RG_INTEGER;if(n===ba)return i.RGBA_INTEGER;if(n===es||n===ns||n===is||n===ss)if(a===Xt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===es)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ns)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===is)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ss)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===es)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ns)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===is)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ss)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===gr||n===_r||n===xr||n===vr)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===gr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_r)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===xr)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===vr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===yr||n===Mr||n===Sr)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===yr||n===Mr)return a===Xt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Sr)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===br||n===Er||n===Tr||n===wr||n===Ar||n===Cr||n===Rr||n===Ir||n===Pr||n===Lr||n===Dr||n===Ur||n===Nr||n===Fr)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===br)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Er)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Tr)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wr)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ar)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Cr)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Rr)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ir)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Pr)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Lr)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Dr)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ur)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Nr)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fr)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===rs||n===Or||n===Br)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===rs)return a===Xt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Or)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Br)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Zo||n===zr||n===kr||n===Vr)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===rs)return r.COMPRESSED_RED_RGTC1_EXT;if(n===zr)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===kr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Vr)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===oi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var sa=class extends Se{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},mn=class extends Be{constructor(){super(),this.isGroup=!0,this.type="Group"}},Hf={type:"move"},Ei=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let y of t.hand.values()){let p=e.getJointPose(y,n),h=this._getHandJoint(l,y);p!==null&&(h.matrix.fromArray(p.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=p.radius),h.visible=p!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=u.position.distanceTo(f.position),m=.02,x=.005;l.inputState.pinching&&d>m+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=m-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Hf)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new mn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Gf=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Wf=`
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

}`,ra=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new xe,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ce({vertexShader:Gf,fragmentShader:Wf,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new be(new _s(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},aa=class extends vn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,f=null,d=null,m=null,x=null,y=new ra,p=e.getContextAttributes(),h=null,T=null,E=[],S=[],B=new Yt,R=null,C=new Se;C.viewport=new ie;let D=new Se;D.viewport=new ie;let M=[C,D],v=new sa,w=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let tt=E[X];return tt===void 0&&(tt=new Ei,E[X]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(X){let tt=E[X];return tt===void 0&&(tt=new Ei,E[X]=tt),tt.getGripSpace()},this.getHand=function(X){let tt=E[X];return tt===void 0&&(tt=new Ei,E[X]=tt),tt.getHandSpace()};function z(X){let tt=S.indexOf(X.inputSource);if(tt===-1)return;let gt=E[tt];gt!==void 0&&(gt.update(X.inputSource,X.frame,l||a),gt.dispatchEvent({type:X.type,data:X.inputSource}))}function W(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",$);for(let X=0;X<E.length;X++){let tt=S[X];tt!==null&&(S[X]=null,E[X].disconnect(tt))}w=null,q=null,y.reset(),t.setRenderTarget(h),m=null,d=null,f=null,s=null,T=null,qt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(B.width,B.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(h=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",W),s.addEventListener("inputsourceschange",$),p.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(B),s.renderState.layers===void 0){let tt={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,tt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),T=new nn(m.framebufferWidth,m.framebufferHeight,{format:Ne,type:en,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let tt=null,gt=null,st=null;p.depth&&(st=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=p.stencil?ci:ei,gt=p.stencil?oi:Un);let bt={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:r};f=new XRWebGLBinding(s,e),d=f.createProjectionLayer(bt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),T=new nn(d.textureWidth,d.textureHeight,{format:Ne,type:en,depthTexture:new vs(d.textureWidth,d.textureHeight,gt,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),qt.setContext(s),qt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function $(X){for(let tt=0;tt<X.removed.length;tt++){let gt=X.removed[tt],st=S.indexOf(gt);st>=0&&(S[st]=null,E[st].disconnect(gt))}for(let tt=0;tt<X.added.length;tt++){let gt=X.added[tt],st=S.indexOf(gt);if(st===-1){for(let wt=0;wt<E.length;wt++)if(wt>=S.length){S.push(gt),st=wt;break}else if(S[wt]===null){S[wt]=gt,st=wt;break}if(st===-1)break}let bt=E[st];bt&&bt.connect(gt)}}let H=new O,j=new O;function V(X,tt,gt){H.setFromMatrixPosition(tt.matrixWorld),j.setFromMatrixPosition(gt.matrixWorld);let st=H.distanceTo(j),bt=tt.projectionMatrix.elements,wt=gt.projectionMatrix.elements,Dt=bt[14]/(bt[10]-1),te=bt[14]/(bt[10]+1),Ot=(bt[9]+1)/bt[5],ne=(bt[9]-1)/bt[5],L=(bt[8]-1)/bt[0],Ee=(wt[8]+1)/wt[0],Ut=Dt*L,Nt=Dt*Ee,Mt=st/(-L+Ee),$t=Mt*-L;if(tt.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX($t),X.translateZ(Mt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),bt[10]===-1)X.projectionMatrix.copy(tt.projectionMatrix),X.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{let yt=Dt+Mt,b=te+Mt,g=Ut-$t,U=Nt+(st-$t),Y=Ot*te/b*yt,J=ne*te/b*yt;X.projectionMatrix.makePerspective(g,U,Y,J,yt,b),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function it(X,tt){tt===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(tt.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let tt=X.near,gt=X.far;y.texture!==null&&(y.depthNear>0&&(tt=y.depthNear),y.depthFar>0&&(gt=y.depthFar)),v.near=D.near=C.near=tt,v.far=D.far=C.far=gt,(w!==v.near||q!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),w=v.near,q=v.far),C.layers.mask=X.layers.mask|2,D.layers.mask=X.layers.mask|4,v.layers.mask=C.layers.mask|D.layers.mask;let st=X.parent,bt=v.cameras;it(v,st);for(let wt=0;wt<bt.length;wt++)it(bt[wt],st);bt.length===2?V(v,C,D):v.projectionMatrix.copy(C.projectionMatrix),lt(X,v,st)};function lt(X,tt,gt){gt===null?X.matrix.copy(tt.matrixWorld):(X.matrix.copy(gt.matrixWorld),X.matrix.invert(),X.matrix.multiply(tt.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(tt.projectionMatrix),X.projectionMatrixInverse.copy(tt.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Gr*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&m===null))return c},this.setFoveation=function(X){c=X,d!==null&&(d.fixedFoveation=X),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=X)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(v)};let vt=null;function Lt(X,tt){if(u=tt.getViewerPose(l||a),x=tt,u!==null){let gt=u.views;m!==null&&(t.setRenderTargetFramebuffer(T,m.framebuffer),t.setRenderTarget(T));let st=!1;gt.length!==v.cameras.length&&(v.cameras.length=0,st=!0);for(let wt=0;wt<gt.length;wt++){let Dt=gt[wt],te=null;if(m!==null)te=m.getViewport(Dt);else{let ne=f.getViewSubImage(d,Dt);te=ne.viewport,wt===0&&(t.setRenderTargetTextures(T,ne.colorTexture,d.ignoreDepthValues?void 0:ne.depthStencilTexture),t.setRenderTarget(T))}let Ot=M[wt];Ot===void 0&&(Ot=new Se,Ot.layers.enable(wt),Ot.viewport=new ie,M[wt]=Ot),Ot.matrix.fromArray(Dt.transform.matrix),Ot.matrix.decompose(Ot.position,Ot.quaternion,Ot.scale),Ot.projectionMatrix.fromArray(Dt.projectionMatrix),Ot.projectionMatrixInverse.copy(Ot.projectionMatrix).invert(),Ot.viewport.set(te.x,te.y,te.width,te.height),wt===0&&(v.matrix.copy(Ot.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),st===!0&&v.cameras.push(Ot)}let bt=s.enabledFeatures;if(bt&&bt.includes("depth-sensing")){let wt=f.getDepthInformation(gt[0]);wt&&wt.isValid&&wt.texture&&y.init(t,wt,s.renderState)}}for(let gt=0;gt<E.length;gt++){let st=S[gt],bt=E[gt];st!==null&&bt!==void 0&&bt.update(st,tt,l||a)}vt&&vt(X,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),x=null}let qt=new jo;qt.setAnimationLoop(Lt),this.setAnimationLoop=function(X){vt=X},this.dispose=function(){}}},An=new sn,Xf=new re;function qf(i,t){function e(p,h){p.matrixAutoUpdate===!0&&p.updateMatrix(),h.value.copy(p.matrix)}function n(p,h){h.color.getRGB(p.fogColor.value,Qo(i)),h.isFog?(p.fogNear.value=h.near,p.fogFar.value=h.far):h.isFogExp2&&(p.fogDensity.value=h.density)}function s(p,h,T,E,S){h.isMeshBasicMaterial||h.isMeshLambertMaterial?r(p,h):h.isMeshToonMaterial?(r(p,h),f(p,h)):h.isMeshPhongMaterial?(r(p,h),u(p,h)):h.isMeshStandardMaterial?(r(p,h),d(p,h),h.isMeshPhysicalMaterial&&m(p,h,S)):h.isMeshMatcapMaterial?(r(p,h),x(p,h)):h.isMeshDepthMaterial?r(p,h):h.isMeshDistanceMaterial?(r(p,h),y(p,h)):h.isMeshNormalMaterial?r(p,h):h.isLineBasicMaterial?(a(p,h),h.isLineDashedMaterial&&o(p,h)):h.isPointsMaterial?c(p,h,T,E):h.isSpriteMaterial?l(p,h):h.isShadowMaterial?(p.color.value.copy(h.color),p.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(p,h){p.opacity.value=h.opacity,h.color&&p.diffuse.value.copy(h.color),h.emissive&&p.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(p.map.value=h.map,e(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,e(h.alphaMap,p.alphaMapTransform)),h.bumpMap&&(p.bumpMap.value=h.bumpMap,e(h.bumpMap,p.bumpMapTransform),p.bumpScale.value=h.bumpScale,h.side===_e&&(p.bumpScale.value*=-1)),h.normalMap&&(p.normalMap.value=h.normalMap,e(h.normalMap,p.normalMapTransform),p.normalScale.value.copy(h.normalScale),h.side===_e&&p.normalScale.value.negate()),h.displacementMap&&(p.displacementMap.value=h.displacementMap,e(h.displacementMap,p.displacementMapTransform),p.displacementScale.value=h.displacementScale,p.displacementBias.value=h.displacementBias),h.emissiveMap&&(p.emissiveMap.value=h.emissiveMap,e(h.emissiveMap,p.emissiveMapTransform)),h.specularMap&&(p.specularMap.value=h.specularMap,e(h.specularMap,p.specularMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest);let T=t.get(h),E=T.envMap,S=T.envMapRotation;E&&(p.envMap.value=E,An.copy(S),An.x*=-1,An.y*=-1,An.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(An.y*=-1,An.z*=-1),p.envMapRotation.value.setFromMatrix4(Xf.makeRotationFromEuler(An)),p.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=h.reflectivity,p.ior.value=h.ior,p.refractionRatio.value=h.refractionRatio),h.lightMap&&(p.lightMap.value=h.lightMap,p.lightMapIntensity.value=h.lightMapIntensity,e(h.lightMap,p.lightMapTransform)),h.aoMap&&(p.aoMap.value=h.aoMap,p.aoMapIntensity.value=h.aoMapIntensity,e(h.aoMap,p.aoMapTransform))}function a(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,h.map&&(p.map.value=h.map,e(h.map,p.mapTransform))}function o(p,h){p.dashSize.value=h.dashSize,p.totalSize.value=h.dashSize+h.gapSize,p.scale.value=h.scale}function c(p,h,T,E){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.size.value=h.size*T,p.scale.value=E*.5,h.map&&(p.map.value=h.map,e(h.map,p.uvTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,e(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function l(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.rotation.value=h.rotation,h.map&&(p.map.value=h.map,e(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,e(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function u(p,h){p.specular.value.copy(h.specular),p.shininess.value=Math.max(h.shininess,1e-4)}function f(p,h){h.gradientMap&&(p.gradientMap.value=h.gradientMap)}function d(p,h){p.metalness.value=h.metalness,h.metalnessMap&&(p.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,p.metalnessMapTransform)),p.roughness.value=h.roughness,h.roughnessMap&&(p.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,p.roughnessMapTransform)),h.envMap&&(p.envMapIntensity.value=h.envMapIntensity)}function m(p,h,T){p.ior.value=h.ior,h.sheen>0&&(p.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),p.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(p.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,p.sheenColorMapTransform)),h.sheenRoughnessMap&&(p.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,p.sheenRoughnessMapTransform))),h.clearcoat>0&&(p.clearcoat.value=h.clearcoat,p.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(p.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,p.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(p.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===_e&&p.clearcoatNormalScale.value.negate())),h.dispersion>0&&(p.dispersion.value=h.dispersion),h.iridescence>0&&(p.iridescence.value=h.iridescence,p.iridescenceIOR.value=h.iridescenceIOR,p.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(p.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,p.iridescenceMapTransform)),h.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),h.transmission>0&&(p.transmission.value=h.transmission,p.transmissionSamplerMap.value=T.texture,p.transmissionSamplerSize.value.set(T.width,T.height),h.transmissionMap&&(p.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,p.transmissionMapTransform)),p.thickness.value=h.thickness,h.thicknessMap&&(p.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=h.attenuationDistance,p.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(p.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(p.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=h.specularIntensity,p.specularColor.value.copy(h.specularColor),h.specularColorMap&&(p.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,p.specularColorMapTransform)),h.specularIntensityMap&&(p.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,h){h.matcap&&(p.matcap.value=h.matcap)}function y(p,h){let T=t.get(h).light;p.referencePosition.value.setFromMatrixPosition(T.matrixWorld),p.nearDistance.value=T.shadow.camera.near,p.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Yf(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(T,E){let S=E.program;n.uniformBlockBinding(T,S)}function l(T,E){let S=s[T.id];S===void 0&&(x(T),S=u(T),s[T.id]=S,T.addEventListener("dispose",p));let B=E.program;n.updateUBOMapping(T,B);let R=t.render.frame;r[T.id]!==R&&(d(T),r[T.id]=R)}function u(T){let E=f();T.__bindingPointIndex=E;let S=i.createBuffer(),B=T.__size,R=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,B,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,S),S}function f(){for(let T=0;T<o;T++)if(a.indexOf(T)===-1)return a.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(T){let E=s[T.id],S=T.uniforms,B=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let R=0,C=S.length;R<C;R++){let D=Array.isArray(S[R])?S[R]:[S[R]];for(let M=0,v=D.length;M<v;M++){let w=D[M];if(m(w,R,M,B)===!0){let q=w.__offset,z=Array.isArray(w.value)?w.value:[w.value],W=0;for(let $=0;$<z.length;$++){let H=z[$],j=y(H);typeof H=="number"||typeof H=="boolean"?(w.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,q+W,w.__data)):H.isMatrix3?(w.__data[0]=H.elements[0],w.__data[1]=H.elements[1],w.__data[2]=H.elements[2],w.__data[3]=0,w.__data[4]=H.elements[3],w.__data[5]=H.elements[4],w.__data[6]=H.elements[5],w.__data[7]=0,w.__data[8]=H.elements[6],w.__data[9]=H.elements[7],w.__data[10]=H.elements[8],w.__data[11]=0):(H.toArray(w.__data,W),W+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,q,w.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(T,E,S,B){let R=T.value,C=E+"_"+S;if(B[C]===void 0)return typeof R=="number"||typeof R=="boolean"?B[C]=R:B[C]=R.clone(),!0;{let D=B[C];if(typeof R=="number"||typeof R=="boolean"){if(D!==R)return B[C]=R,!0}else if(D.equals(R)===!1)return D.copy(R),!0}return!1}function x(T){let E=T.uniforms,S=0,B=16;for(let C=0,D=E.length;C<D;C++){let M=Array.isArray(E[C])?E[C]:[E[C]];for(let v=0,w=M.length;v<w;v++){let q=M[v],z=Array.isArray(q.value)?q.value:[q.value];for(let W=0,$=z.length;W<$;W++){let H=z[W],j=y(H),V=S%B,it=V%j.boundary,lt=V+it;S+=it,lt!==0&&B-lt<j.storage&&(S+=B-lt),q.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),q.__offset=S,S+=j.storage}}}let R=S%B;return R>0&&(S+=B-R),T.__size=S,T.__cache={},this}function y(T){let E={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(E.boundary=4,E.storage=4):T.isVector2?(E.boundary=8,E.storage=8):T.isVector3||T.isColor?(E.boundary=16,E.storage=12):T.isVector4?(E.boundary=16,E.storage=16):T.isMatrix3?(E.boundary=48,E.storage=48):T.isMatrix4?(E.boundary=64,E.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),E}function p(T){let E=T.target;E.removeEventListener("dispose",p);let S=a.indexOf(E.__bindingPointIndex);a.splice(S,1),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function h(){for(let T in s)i.deleteBuffer(s[T]);a=[],s={},r={}}return{bind:c,update:l,dispose:h}}var ys=class{constructor(t={}){let{canvas:e=$c(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let x=new Uint32Array(4),y=new Int32Array(4),p=null,h=null,T=[],E=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=me,this.toneMapping=_n,this.toneMappingExposure=1;let S=this,B=!1,R=0,C=0,D=null,M=-1,v=null,w=new ie,q=new ie,z=null,W=new Gt(0),$=0,H=e.width,j=e.height,V=1,it=null,lt=null,vt=new ie(0,0,H,j),Lt=new ie(0,0,H,j),qt=!1,X=new gs,tt=!1,gt=!1,st=new re,bt=new re,wt=new O,Dt=new ie,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ot=!1;function ne(){return D===null?V:1}let L=n;function Ee(_,I){return e.getContext(_,I)}try{let _={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${_a}`),e.addEventListener("webglcontextlost",Z,!1),e.addEventListener("webglcontextrestored",ct,!1),e.addEventListener("webglcontextcreationerror",at,!1),L===null){let I="webgl2";if(L=Ee(I,_),L===null)throw Ee(I)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(_){throw console.error("THREE.WebGLRenderer: "+_.message),_}let Ut,Nt,Mt,$t,yt,b,g,U,Y,J,G,_t,rt,ht,Bt,K,ut,St,Et,dt,Ft,It,Zt,A;function nt(){Ut=new cd(L),Ut.init(),It=new Vf(L,Ut),Nt=new nd(L,Ut,t,It),Mt=new Bf(L,Ut),Nt.reverseDepthBuffer&&d&&Mt.buffers.depth.setReversed(!0),$t=new ud(L),yt=new Tf,b=new kf(L,Ut,Mt,yt,Nt,It,$t),g=new sd(S),U=new od(S),Y=new xl(L),Zt=new td(L,Y),J=new ld(L,Y,$t,Zt),G=new fd(L,J,Y,$t),Et=new dd(L,Nt,b),K=new id(yt),_t=new Ef(S,g,U,Ut,Nt,Zt,K),rt=new qf(S,yt),ht=new Af,Bt=new Df(Ut),St=new ju(S,g,U,Mt,G,m,c),ut=new Ff(S,G,Nt),A=new Yf(L,$t,Nt,Mt),dt=new ed(L,Ut,$t),Ft=new hd(L,Ut,$t),$t.programs=_t.programs,S.capabilities=Nt,S.extensions=Ut,S.properties=yt,S.renderLists=ht,S.shadowMap=ut,S.state=Mt,S.info=$t}nt();let k=new aa(S,L);this.xr=k,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let _=Ut.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=Ut.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(_){_!==void 0&&(V=_,this.setSize(H,j,!1))},this.getSize=function(_){return _.set(H,j)},this.setSize=function(_,I,N=!0){if(k.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=_,j=I,e.width=Math.floor(_*V),e.height=Math.floor(I*V),N===!0&&(e.style.width=_+"px",e.style.height=I+"px"),this.setViewport(0,0,_,I)},this.getDrawingBufferSize=function(_){return _.set(H*V,j*V).floor()},this.setDrawingBufferSize=function(_,I,N){H=_,j=I,V=N,e.width=Math.floor(_*N),e.height=Math.floor(I*N),this.setViewport(0,0,_,I)},this.getCurrentViewport=function(_){return _.copy(w)},this.getViewport=function(_){return _.copy(vt)},this.setViewport=function(_,I,N,F){_.isVector4?vt.set(_.x,_.y,_.z,_.w):vt.set(_,I,N,F),Mt.viewport(w.copy(vt).multiplyScalar(V).round())},this.getScissor=function(_){return _.copy(Lt)},this.setScissor=function(_,I,N,F){_.isVector4?Lt.set(_.x,_.y,_.z,_.w):Lt.set(_,I,N,F),Mt.scissor(q.copy(Lt).multiplyScalar(V).round())},this.getScissorTest=function(){return qt},this.setScissorTest=function(_){Mt.setScissorTest(qt=_)},this.setOpaqueSort=function(_){it=_},this.setTransparentSort=function(_){lt=_},this.getClearColor=function(_){return _.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor.apply(St,arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha.apply(St,arguments)},this.clear=function(_=!0,I=!0,N=!0){let F=0;if(_){let P=!1;if(D!==null){let Q=D.texture.format;P=Q===ba||Q===Sa||Q===Ma}if(P){let Q=D.texture.type,ot=Q===en||Q===Un||Q===Ti||Q===oi||Q===va||Q===ya,ft=St.getClearColor(),pt=St.getClearAlpha(),Tt=ft.r,Ct=ft.g,mt=ft.b;ot?(x[0]=Tt,x[1]=Ct,x[2]=mt,x[3]=pt,L.clearBufferuiv(L.COLOR,0,x)):(y[0]=Tt,y[1]=Ct,y[2]=mt,y[3]=pt,L.clearBufferiv(L.COLOR,0,y))}else F|=L.COLOR_BUFFER_BIT}I&&(F|=L.DEPTH_BUFFER_BIT),N&&(F|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Z,!1),e.removeEventListener("webglcontextrestored",ct,!1),e.removeEventListener("webglcontextcreationerror",at,!1),ht.dispose(),Bt.dispose(),yt.dispose(),g.dispose(),U.dispose(),G.dispose(),Zt.dispose(),A.dispose(),_t.dispose(),k.dispose(),k.removeEventListener("sessionstart",Aa),k.removeEventListener("sessionend",Ca),Mn.stop()};function Z(_){_.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),B=!0}function ct(){console.log("THREE.WebGLRenderer: Context Restored."),B=!1;let _=$t.autoReset,I=ut.enabled,N=ut.autoUpdate,F=ut.needsUpdate,P=ut.type;nt(),$t.autoReset=_,ut.enabled=I,ut.autoUpdate=N,ut.needsUpdate=F,ut.type=P}function at(_){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function At(_){let I=_.target;I.removeEventListener("dispose",At),ee(I)}function ee(_){le(_),yt.remove(_)}function le(_){let I=yt.get(_).programs;I!==void 0&&(I.forEach(function(N){_t.releaseProgram(N)}),_.isShaderMaterial&&_t.releaseShaderCache(_))}this.renderBufferDirect=function(_,I,N,F,P,Q){I===null&&(I=te);let ot=P.isMesh&&P.matrixWorld.determinant()<0,ft=sc(_,I,N,F,P);Mt.setMaterial(F,ot);let pt=N.index,Tt=1;if(F.wireframe===!0){if(pt=J.getWireframeAttribute(N),pt===void 0)return;Tt=2}let Ct=N.drawRange,mt=N.attributes.position,kt=Ct.start*Tt,Jt=(Ct.start+Ct.count)*Tt;Q!==null&&(kt=Math.max(kt,Q.start*Tt),Jt=Math.min(Jt,(Q.start+Q.count)*Tt)),pt!==null?(kt=Math.max(kt,0),Jt=Math.min(Jt,pt.count)):mt!=null&&(kt=Math.max(kt,0),Jt=Math.min(Jt,mt.count));let Kt=Jt-kt;if(Kt<0||Kt===1/0)return;Zt.setup(P,F,ft,N,pt);let fe,Vt=dt;if(pt!==null&&(fe=Y.get(pt),Vt=Ft,Vt.setIndex(fe)),P.isMesh)F.wireframe===!0?(Mt.setLineWidth(F.wireframeLinewidth*ne()),Vt.setMode(L.LINES)):Vt.setMode(L.TRIANGLES);else if(P.isLine){let xt=F.linewidth;xt===void 0&&(xt=1),Mt.setLineWidth(xt*ne()),P.isLineSegments?Vt.setMode(L.LINES):P.isLineLoop?Vt.setMode(L.LINE_LOOP):Vt.setMode(L.LINE_STRIP)}else P.isPoints?Vt.setMode(L.POINTS):P.isSprite&&Vt.setMode(L.TRIANGLES);if(P.isBatchedMesh)if(P._multiDrawInstances!==null)Vt.renderMultiDrawInstances(P._multiDrawStarts,P._multiDrawCounts,P._multiDrawCount,P._multiDrawInstances);else if(Ut.get("WEBGL_multi_draw"))Vt.renderMultiDraw(P._multiDrawStarts,P._multiDrawCounts,P._multiDrawCount);else{let xt=P._multiDrawStarts,We=P._multiDrawCounts,Ht=P._multiDrawCount,Ie=pt?Y.get(pt).bytesPerElement:1,Bn=yt.get(F).currentProgram.getUniforms();for(let ve=0;ve<Ht;ve++)Bn.setValue(L,"_gl_DrawID",ve),Vt.render(xt[ve]/Ie,We[ve])}else if(P.isInstancedMesh)Vt.renderInstances(kt,Kt,P.count);else if(N.isInstancedBufferGeometry){let xt=N._maxInstanceCount!==void 0?N._maxInstanceCount:1/0,We=Math.min(N.instanceCount,xt);Vt.renderInstances(kt,Kt,We)}else Vt.render(kt,Kt)};function Wt(_,I,N){_.transparent===!0&&_.side===Ue&&_.forceSinglePass===!1?(_.side=_e,_.needsUpdate=!0,Li(_,I,N),_.side=xn,_.needsUpdate=!0,Li(_,I,N),_.side=Ue):Li(_,I,N)}this.compile=function(_,I,N=null){N===null&&(N=_),h=Bt.get(N),h.init(I),E.push(h),N.traverseVisible(function(P){P.isLight&&P.layers.test(I.layers)&&(h.pushLight(P),P.castShadow&&h.pushShadow(P))}),_!==N&&_.traverseVisible(function(P){P.isLight&&P.layers.test(I.layers)&&(h.pushLight(P),P.castShadow&&h.pushShadow(P))}),h.setupLights();let F=new Set;return _.traverse(function(P){if(!(P.isMesh||P.isPoints||P.isLine||P.isSprite))return;let Q=P.material;if(Q)if(Array.isArray(Q))for(let ot=0;ot<Q.length;ot++){let ft=Q[ot];Wt(ft,N,P),F.add(ft)}else Wt(Q,N,P),F.add(Q)}),E.pop(),h=null,F},this.compileAsync=function(_,I,N=null){let F=this.compile(_,I,N);return new Promise(P=>{function Q(){if(F.forEach(function(ot){yt.get(ot).currentProgram.isReady()&&F.delete(ot)}),F.size===0){P(_);return}setTimeout(Q,10)}Ut.get("KHR_parallel_shader_compile")!==null?Q():setTimeout(Q,10)})};let Re=null;function Ge(_){Re&&Re(_)}function Aa(){Mn.stop()}function Ca(){Mn.start()}let Mn=new jo;Mn.setAnimationLoop(Ge),typeof self<"u"&&Mn.setContext(self),this.setAnimationLoop=function(_){Re=_,k.setAnimationLoop(_),_===null?Mn.stop():Mn.start()},k.addEventListener("sessionstart",Aa),k.addEventListener("sessionend",Ca),this.render=function(_,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),k.enabled===!0&&k.isPresenting===!0&&(k.cameraAutoUpdate===!0&&k.updateCamera(I),I=k.getCamera()),_.isScene===!0&&_.onBeforeRender(S,_,I,D),h=Bt.get(_,E.length),h.init(I),E.push(h),bt.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),X.setFromProjectionMatrix(bt),gt=this.localClippingEnabled,tt=K.init(this.clippingPlanes,gt),p=ht.get(_,T.length),p.init(),T.push(p),k.enabled===!0&&k.isPresenting===!0){let Q=S.xr.getDepthSensingMesh();Q!==null&&ws(Q,I,-1/0,S.sortObjects)}ws(_,I,0,S.sortObjects),p.finish(),S.sortObjects===!0&&p.sort(it,lt),Ot=k.enabled===!1||k.isPresenting===!1||k.hasDepthSensing()===!1,Ot&&St.addToRenderList(p,_),this.info.render.frame++,tt===!0&&K.beginShadows();let N=h.state.shadowsArray;ut.render(N,_,I),tt===!0&&K.endShadows(),this.info.autoReset===!0&&this.info.reset();let F=p.opaque,P=p.transmissive;if(h.setupLights(),I.isArrayCamera){let Q=I.cameras;if(P.length>0)for(let ot=0,ft=Q.length;ot<ft;ot++){let pt=Q[ot];Ia(F,P,_,pt)}Ot&&St.render(_);for(let ot=0,ft=Q.length;ot<ft;ot++){let pt=Q[ot];Ra(p,_,pt,pt.viewport)}}else P.length>0&&Ia(F,P,_,I),Ot&&St.render(_),Ra(p,_,I);D!==null&&(b.updateMultisampleRenderTarget(D),b.updateRenderTargetMipmap(D)),_.isScene===!0&&_.onAfterRender(S,_,I),Zt.resetDefaultState(),M=-1,v=null,E.pop(),E.length>0?(h=E[E.length-1],tt===!0&&K.setGlobalState(S.clippingPlanes,h.state.camera)):h=null,T.pop(),T.length>0?p=T[T.length-1]:p=null};function ws(_,I,N,F){if(_.visible===!1)return;if(_.layers.test(I.layers)){if(_.isGroup)N=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(I);else if(_.isLight)h.pushLight(_),_.castShadow&&h.pushShadow(_);else if(_.isSprite){if(!_.frustumCulled||X.intersectsSprite(_)){F&&Dt.setFromMatrixPosition(_.matrixWorld).applyMatrix4(bt);let ot=G.update(_),ft=_.material;ft.visible&&p.push(_,ot,ft,N,Dt.z,null)}}else if((_.isMesh||_.isLine||_.isPoints)&&(!_.frustumCulled||X.intersectsObject(_))){let ot=G.update(_),ft=_.material;if(F&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),Dt.copy(_.boundingSphere.center)):(ot.boundingSphere===null&&ot.computeBoundingSphere(),Dt.copy(ot.boundingSphere.center)),Dt.applyMatrix4(_.matrixWorld).applyMatrix4(bt)),Array.isArray(ft)){let pt=ot.groups;for(let Tt=0,Ct=pt.length;Tt<Ct;Tt++){let mt=pt[Tt],kt=ft[mt.materialIndex];kt&&kt.visible&&p.push(_,ot,kt,N,Dt.z,mt)}}else ft.visible&&p.push(_,ot,ft,N,Dt.z,null)}}let Q=_.children;for(let ot=0,ft=Q.length;ot<ft;ot++)ws(Q[ot],I,N,F)}function Ra(_,I,N,F){let P=_.opaque,Q=_.transmissive,ot=_.transparent;h.setupLightsView(N),tt===!0&&K.setGlobalState(S.clippingPlanes,N),F&&Mt.viewport(w.copy(F)),P.length>0&&Pi(P,I,N),Q.length>0&&Pi(Q,I,N),ot.length>0&&Pi(ot,I,N),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function Ia(_,I,N,F){if((N.isScene===!0?N.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[F.id]===void 0&&(h.state.transmissionRenderTarget[F.id]=new nn(1,1,{generateMipmaps:!0,type:Ut.has("EXT_color_buffer_half_float")||Ut.has("EXT_color_buffer_float")?Ri:en,minFilter:Dn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:zt.workingColorSpace}));let Q=h.state.transmissionRenderTarget[F.id],ot=F.viewport||w;Q.setSize(ot.z,ot.w);let ft=S.getRenderTarget();S.setRenderTarget(Q),S.getClearColor(W),$=S.getClearAlpha(),$<1&&S.setClearColor(16777215,.5),S.clear(),Ot&&St.render(N);let pt=S.toneMapping;S.toneMapping=_n;let Tt=F.viewport;if(F.viewport!==void 0&&(F.viewport=void 0),h.setupLightsView(F),tt===!0&&K.setGlobalState(S.clippingPlanes,F),Pi(_,N,F),b.updateMultisampleRenderTarget(Q),b.updateRenderTargetMipmap(Q),Ut.has("WEBGL_multisampled_render_to_texture")===!1){let Ct=!1;for(let mt=0,kt=I.length;mt<kt;mt++){let Jt=I[mt],Kt=Jt.object,fe=Jt.geometry,Vt=Jt.material,xt=Jt.group;if(Vt.side===Ue&&Kt.layers.test(F.layers)){let We=Vt.side;Vt.side=_e,Vt.needsUpdate=!0,Pa(Kt,N,F,fe,Vt,xt),Vt.side=We,Vt.needsUpdate=!0,Ct=!0}}Ct===!0&&(b.updateMultisampleRenderTarget(Q),b.updateRenderTargetMipmap(Q))}S.setRenderTarget(ft),S.setClearColor(W,$),Tt!==void 0&&(F.viewport=Tt),S.toneMapping=pt}function Pi(_,I,N){let F=I.isScene===!0?I.overrideMaterial:null;for(let P=0,Q=_.length;P<Q;P++){let ot=_[P],ft=ot.object,pt=ot.geometry,Tt=F===null?ot.material:F,Ct=ot.group;ft.layers.test(N.layers)&&Pa(ft,I,N,pt,Tt,Ct)}}function Pa(_,I,N,F,P,Q){_.onBeforeRender(S,I,N,F,P,Q),_.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),P.onBeforeRender(S,I,N,F,_,Q),P.transparent===!0&&P.side===Ue&&P.forceSinglePass===!1?(P.side=_e,P.needsUpdate=!0,S.renderBufferDirect(N,I,F,P,_,Q),P.side=xn,P.needsUpdate=!0,S.renderBufferDirect(N,I,F,P,_,Q),P.side=Ue):S.renderBufferDirect(N,I,F,P,_,Q),_.onAfterRender(S,I,N,F,P,Q)}function Li(_,I,N){I.isScene!==!0&&(I=te);let F=yt.get(_),P=h.state.lights,Q=h.state.shadowsArray,ot=P.state.version,ft=_t.getParameters(_,P.state,Q,I,N),pt=_t.getProgramCacheKey(ft),Tt=F.programs;F.environment=_.isMeshStandardMaterial?I.environment:null,F.fog=I.fog,F.envMap=(_.isMeshStandardMaterial?U:g).get(_.envMap||F.environment),F.envMapRotation=F.environment!==null&&_.envMap===null?I.environmentRotation:_.envMapRotation,Tt===void 0&&(_.addEventListener("dispose",At),Tt=new Map,F.programs=Tt);let Ct=Tt.get(pt);if(Ct!==void 0){if(F.currentProgram===Ct&&F.lightsStateVersion===ot)return Da(_,ft),Ct}else ft.uniforms=_t.getUniforms(_),_.onBeforeCompile(ft,S),Ct=_t.acquireProgram(ft,pt),Tt.set(pt,Ct),F.uniforms=ft.uniforms;let mt=F.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(mt.clippingPlanes=K.uniform),Da(_,ft),F.needsLights=ac(_),F.lightsStateVersion=ot,F.needsLights&&(mt.ambientLightColor.value=P.state.ambient,mt.lightProbe.value=P.state.probe,mt.directionalLights.value=P.state.directional,mt.directionalLightShadows.value=P.state.directionalShadow,mt.spotLights.value=P.state.spot,mt.spotLightShadows.value=P.state.spotShadow,mt.rectAreaLights.value=P.state.rectArea,mt.ltc_1.value=P.state.rectAreaLTC1,mt.ltc_2.value=P.state.rectAreaLTC2,mt.pointLights.value=P.state.point,mt.pointLightShadows.value=P.state.pointShadow,mt.hemisphereLights.value=P.state.hemi,mt.directionalShadowMap.value=P.state.directionalShadowMap,mt.directionalShadowMatrix.value=P.state.directionalShadowMatrix,mt.spotShadowMap.value=P.state.spotShadowMap,mt.spotLightMatrix.value=P.state.spotLightMatrix,mt.spotLightMap.value=P.state.spotLightMap,mt.pointShadowMap.value=P.state.pointShadowMap,mt.pointShadowMatrix.value=P.state.pointShadowMatrix),F.currentProgram=Ct,F.uniformsList=null,Ct}function La(_){if(_.uniformsList===null){let I=_.currentProgram.getUniforms();_.uniformsList=ii.seqWithValue(I.seq,_.uniforms)}return _.uniformsList}function Da(_,I){let N=yt.get(_);N.outputColorSpace=I.outputColorSpace,N.batching=I.batching,N.batchingColor=I.batchingColor,N.instancing=I.instancing,N.instancingColor=I.instancingColor,N.instancingMorph=I.instancingMorph,N.skinning=I.skinning,N.morphTargets=I.morphTargets,N.morphNormals=I.morphNormals,N.morphColors=I.morphColors,N.morphTargetsCount=I.morphTargetsCount,N.numClippingPlanes=I.numClippingPlanes,N.numIntersection=I.numClipIntersection,N.vertexAlphas=I.vertexAlphas,N.vertexTangents=I.vertexTangents,N.toneMapping=I.toneMapping}function sc(_,I,N,F,P){I.isScene!==!0&&(I=te),b.resetTextureUnits();let Q=I.fog,ot=F.isMeshStandardMaterial?I.environment:null,ft=D===null?S.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:fi,pt=(F.isMeshStandardMaterial?U:g).get(F.envMap||ot),Tt=F.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,Ct=!!N.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),mt=!!N.morphAttributes.position,kt=!!N.morphAttributes.normal,Jt=!!N.morphAttributes.color,Kt=_n;F.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Kt=S.toneMapping);let fe=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,Vt=fe!==void 0?fe.length:0,xt=yt.get(F),We=h.state.lights;if(tt===!0&&(gt===!0||_!==v)){let Te=_===v&&F.id===M;K.setState(F,_,Te)}let Ht=!1;F.version===xt.__version?(xt.needsLights&&xt.lightsStateVersion!==We.state.version||xt.outputColorSpace!==ft||P.isBatchedMesh&&xt.batching===!1||!P.isBatchedMesh&&xt.batching===!0||P.isBatchedMesh&&xt.batchingColor===!0&&P.colorTexture===null||P.isBatchedMesh&&xt.batchingColor===!1&&P.colorTexture!==null||P.isInstancedMesh&&xt.instancing===!1||!P.isInstancedMesh&&xt.instancing===!0||P.isSkinnedMesh&&xt.skinning===!1||!P.isSkinnedMesh&&xt.skinning===!0||P.isInstancedMesh&&xt.instancingColor===!0&&P.instanceColor===null||P.isInstancedMesh&&xt.instancingColor===!1&&P.instanceColor!==null||P.isInstancedMesh&&xt.instancingMorph===!0&&P.morphTexture===null||P.isInstancedMesh&&xt.instancingMorph===!1&&P.morphTexture!==null||xt.envMap!==pt||F.fog===!0&&xt.fog!==Q||xt.numClippingPlanes!==void 0&&(xt.numClippingPlanes!==K.numPlanes||xt.numIntersection!==K.numIntersection)||xt.vertexAlphas!==Tt||xt.vertexTangents!==Ct||xt.morphTargets!==mt||xt.morphNormals!==kt||xt.morphColors!==Jt||xt.toneMapping!==Kt||xt.morphTargetsCount!==Vt)&&(Ht=!0):(Ht=!0,xt.__version=F.version);let Ie=xt.currentProgram;Ht===!0&&(Ie=Li(F,I,P));let Bn=!1,ve=!1,mi=!1,Qt=Ie.getUniforms(),ke=xt.uniforms;if(Mt.useProgram(Ie.program)&&(Bn=!0,ve=!0,mi=!0),F.id!==M&&(M=F.id,ve=!0),Bn||v!==_){Mt.buffers.depth.getReversed()?(st.copy(_.projectionMatrix),Qc(st),jc(st),Qt.setValue(L,"projectionMatrix",st)):Qt.setValue(L,"projectionMatrix",_.projectionMatrix),Qt.setValue(L,"viewMatrix",_.matrixWorldInverse);let an=Qt.map.cameraPosition;an!==void 0&&an.setValue(L,wt.setFromMatrixPosition(_.matrixWorld)),Nt.logarithmicDepthBuffer&&Qt.setValue(L,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&Qt.setValue(L,"isOrthographic",_.isOrthographicCamera===!0),v!==_&&(v=_,ve=!0,mi=!0)}if(P.isSkinnedMesh){Qt.setOptional(L,P,"bindMatrix"),Qt.setOptional(L,P,"bindMatrixInverse");let Te=P.skeleton;Te&&(Te.boneTexture===null&&Te.computeBoneTexture(),Qt.setValue(L,"boneTexture",Te.boneTexture,b))}P.isBatchedMesh&&(Qt.setOptional(L,P,"batchingTexture"),Qt.setValue(L,"batchingTexture",P._matricesTexture,b),Qt.setOptional(L,P,"batchingIdTexture"),Qt.setValue(L,"batchingIdTexture",P._indirectTexture,b),Qt.setOptional(L,P,"batchingColorTexture"),P._colorsTexture!==null&&Qt.setValue(L,"batchingColorTexture",P._colorsTexture,b));let gi=N.morphAttributes;if((gi.position!==void 0||gi.normal!==void 0||gi.color!==void 0)&&Et.update(P,N,Ie),(ve||xt.receiveShadow!==P.receiveShadow)&&(xt.receiveShadow=P.receiveShadow,Qt.setValue(L,"receiveShadow",P.receiveShadow)),F.isMeshGouraudMaterial&&F.envMap!==null&&(ke.envMap.value=pt,ke.flipEnvMap.value=pt.isCubeTexture&&pt.isRenderTargetTexture===!1?-1:1),F.isMeshStandardMaterial&&F.envMap===null&&I.environment!==null&&(ke.envMapIntensity.value=I.environmentIntensity),ve&&(Qt.setValue(L,"toneMappingExposure",S.toneMappingExposure),xt.needsLights&&rc(ke,mi),Q&&F.fog===!0&&rt.refreshFogUniforms(ke,Q),rt.refreshMaterialUniforms(ke,F,V,j,h.state.transmissionRenderTarget[_.id]),ii.upload(L,La(xt),ke,b)),F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(ii.upload(L,La(xt),ke,b),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&Qt.setValue(L,"center",P.center),Qt.setValue(L,"modelViewMatrix",P.modelViewMatrix),Qt.setValue(L,"normalMatrix",P.normalMatrix),Qt.setValue(L,"modelMatrix",P.matrixWorld),F.isShaderMaterial||F.isRawShaderMaterial){let Te=F.uniformsGroups;for(let an=0,on=Te.length;an<on;an++){let Ua=Te[an];A.update(Ua,Ie),A.bind(Ua,Ie)}}return Ie}function rc(_,I){_.ambientLightColor.needsUpdate=I,_.lightProbe.needsUpdate=I,_.directionalLights.needsUpdate=I,_.directionalLightShadows.needsUpdate=I,_.pointLights.needsUpdate=I,_.pointLightShadows.needsUpdate=I,_.spotLights.needsUpdate=I,_.spotLightShadows.needsUpdate=I,_.rectAreaLights.needsUpdate=I,_.hemisphereLights.needsUpdate=I}function ac(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(_,I,N){yt.get(_.texture).__webglTexture=I,yt.get(_.depthTexture).__webglTexture=N;let F=yt.get(_);F.__hasExternalTextures=!0,F.__autoAllocateDepthBuffer=N===void 0,F.__autoAllocateDepthBuffer||Ut.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),F.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(_,I){let N=yt.get(_);N.__webglFramebuffer=I,N.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(_,I=0,N=0){D=_,R=I,C=N;let F=!0,P=null,Q=!1,ot=!1;if(_){let pt=yt.get(_);if(pt.__useDefaultFramebuffer!==void 0)Mt.bindFramebuffer(L.FRAMEBUFFER,null),F=!1;else if(pt.__webglFramebuffer===void 0)b.setupRenderTarget(_);else if(pt.__hasExternalTextures)b.rebindTextures(_,yt.get(_.texture).__webglTexture,yt.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let mt=_.depthTexture;if(pt.__boundDepthTexture!==mt){if(mt!==null&&yt.has(mt)&&(_.width!==mt.image.width||_.height!==mt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");b.setupDepthRenderbuffer(_)}}let Tt=_.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(ot=!0);let Ct=yt.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(Ct[I])?P=Ct[I][N]:P=Ct[I],Q=!0):_.samples>0&&b.useMultisampledRTT(_)===!1?P=yt.get(_).__webglMultisampledFramebuffer:Array.isArray(Ct)?P=Ct[N]:P=Ct,w.copy(_.viewport),q.copy(_.scissor),z=_.scissorTest}else w.copy(vt).multiplyScalar(V).floor(),q.copy(Lt).multiplyScalar(V).floor(),z=qt;if(Mt.bindFramebuffer(L.FRAMEBUFFER,P)&&F&&Mt.drawBuffers(_,P),Mt.viewport(w),Mt.scissor(q),Mt.setScissorTest(z),Q){let pt=yt.get(_.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+I,pt.__webglTexture,N)}else if(ot){let pt=yt.get(_.texture),Tt=I||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,pt.__webglTexture,N||0,Tt)}M=-1},this.readRenderTargetPixels=function(_,I,N,F,P,Q,ot){if(!(_&&_.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ft=yt.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&ot!==void 0&&(ft=ft[ot]),ft){Mt.bindFramebuffer(L.FRAMEBUFFER,ft);try{let pt=_.texture,Tt=pt.format,Ct=pt.type;if(!Nt.textureFormatReadable(Tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Nt.textureTypeReadable(Ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=_.width-F&&N>=0&&N<=_.height-P&&L.readPixels(I,N,F,P,It.convert(Tt),It.convert(Ct),Q)}finally{let pt=D!==null?yt.get(D).__webglFramebuffer:null;Mt.bindFramebuffer(L.FRAMEBUFFER,pt)}}},this.readRenderTargetPixelsAsync=async function(_,I,N,F,P,Q,ot){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ft=yt.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&ot!==void 0&&(ft=ft[ot]),ft){let pt=_.texture,Tt=pt.format,Ct=pt.type;if(!Nt.textureFormatReadable(Tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Nt.textureTypeReadable(Ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(I>=0&&I<=_.width-F&&N>=0&&N<=_.height-P){Mt.bindFramebuffer(L.FRAMEBUFFER,ft);let mt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,mt),L.bufferData(L.PIXEL_PACK_BUFFER,Q.byteLength,L.STREAM_READ),L.readPixels(I,N,F,P,It.convert(Tt),It.convert(Ct),0);let kt=D!==null?yt.get(D).__webglFramebuffer:null;Mt.bindFramebuffer(L.FRAMEBUFFER,kt);let Jt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Kc(L,Jt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,mt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Q),L.deleteBuffer(mt),L.deleteSync(Jt),Q}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(_,I=null,N=0){_.isTexture!==!0&&(Si("WebGLRenderer: copyFramebufferToTexture function signature has changed."),I=arguments[0]||null,_=arguments[1]);let F=Math.pow(2,-N),P=Math.floor(_.image.width*F),Q=Math.floor(_.image.height*F),ot=I!==null?I.x:0,ft=I!==null?I.y:0;b.setTexture2D(_,0),L.copyTexSubImage2D(L.TEXTURE_2D,N,0,0,ot,ft,P,Q),Mt.unbindTexture()},this.copyTextureToTexture=function(_,I,N=null,F=null,P=0){_.isTexture!==!0&&(Si("WebGLRenderer: copyTextureToTexture function signature has changed."),F=arguments[0]||null,_=arguments[1],I=arguments[2],P=arguments[3]||0,N=null);let Q,ot,ft,pt,Tt,Ct,mt,kt,Jt,Kt=_.isCompressedTexture?_.mipmaps[P]:_.image;N!==null?(Q=N.max.x-N.min.x,ot=N.max.y-N.min.y,ft=N.isBox3?N.max.z-N.min.z:1,pt=N.min.x,Tt=N.min.y,Ct=N.isBox3?N.min.z:0):(Q=Kt.width,ot=Kt.height,ft=Kt.depth||1,pt=0,Tt=0,Ct=0),F!==null?(mt=F.x,kt=F.y,Jt=F.z):(mt=0,kt=0,Jt=0);let fe=It.convert(I.format),Vt=It.convert(I.type),xt;I.isData3DTexture?(b.setTexture3D(I,0),xt=L.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(b.setTexture2DArray(I,0),xt=L.TEXTURE_2D_ARRAY):(b.setTexture2D(I,0),xt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,I.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,I.unpackAlignment);let We=L.getParameter(L.UNPACK_ROW_LENGTH),Ht=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Ie=L.getParameter(L.UNPACK_SKIP_PIXELS),Bn=L.getParameter(L.UNPACK_SKIP_ROWS),ve=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Kt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Kt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,pt),L.pixelStorei(L.UNPACK_SKIP_ROWS,Tt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ct);let mi=_.isDataArrayTexture||_.isData3DTexture,Qt=I.isDataArrayTexture||I.isData3DTexture;if(_.isRenderTargetTexture||_.isDepthTexture){let ke=yt.get(_),gi=yt.get(I),Te=yt.get(ke.__renderTarget),an=yt.get(gi.__renderTarget);Mt.bindFramebuffer(L.READ_FRAMEBUFFER,Te.__webglFramebuffer),Mt.bindFramebuffer(L.DRAW_FRAMEBUFFER,an.__webglFramebuffer);for(let on=0;on<ft;on++)mi&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,yt.get(_).__webglTexture,P,Ct+on),_.isDepthTexture?(Qt&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,yt.get(I).__webglTexture,P,Jt+on),L.blitFramebuffer(pt,Tt,Q,ot,mt,kt,Q,ot,L.DEPTH_BUFFER_BIT,L.NEAREST)):Qt?L.copyTexSubImage3D(xt,P,mt,kt,Jt+on,pt,Tt,Q,ot):L.copyTexSubImage2D(xt,P,mt,kt,Jt+on,pt,Tt,Q,ot);Mt.bindFramebuffer(L.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Qt?_.isDataTexture||_.isData3DTexture?L.texSubImage3D(xt,P,mt,kt,Jt,Q,ot,ft,fe,Vt,Kt.data):I.isCompressedArrayTexture?L.compressedTexSubImage3D(xt,P,mt,kt,Jt,Q,ot,ft,fe,Kt.data):L.texSubImage3D(xt,P,mt,kt,Jt,Q,ot,ft,fe,Vt,Kt):_.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,P,mt,kt,Q,ot,fe,Vt,Kt.data):_.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,P,mt,kt,Kt.width,Kt.height,fe,Kt.data):L.texSubImage2D(L.TEXTURE_2D,P,mt,kt,Q,ot,fe,Vt,Kt);L.pixelStorei(L.UNPACK_ROW_LENGTH,We),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ht),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ie),L.pixelStorei(L.UNPACK_SKIP_ROWS,Bn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,ve),P===0&&I.generateMipmaps&&L.generateMipmap(xt),Mt.unbindTexture()},this.copyTextureToTexture3D=function(_,I,N=null,F=null,P=0){return _.isTexture!==!0&&(Si("WebGLRenderer: copyTextureToTexture3D function signature has changed."),N=arguments[0]||null,F=arguments[1]||null,_=arguments[2],I=arguments[3],P=arguments[4]||0),Si('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(_,I,N,F,P)},this.initRenderTarget=function(_){yt.get(_).__webglFramebuffer===void 0&&b.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?b.setTextureCube(_,0):_.isData3DTexture?b.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?b.setTexture2DArray(_,0):b.setTexture2D(_,0),Mt.unbindTexture()},this.resetState=function(){R=0,C=0,D=null,Mt.reset(),Zt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return je}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=zt._getDrawingBufferColorSpace(t),e.unpackColorSpace=zt._getUnpackColorSpace()}};var Ms=class extends Be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new sn,this.environmentIntensity=1,this.environmentRotation=new sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};function ts(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Zf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var di=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},oa=class extends di{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:za,endingEnd:za}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ka:r=t,o=2*e-n;break;case Va:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ka:a=t,c=2*n-e;break;case Va:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,m=this._weightNext,x=(n-e)/(s-e),y=x*x,p=y*x,h=-d*p+2*d*y-d*x,T=(1+d)*p+(-1.5-2*d)*y+(-.5+d)*x+1,E=(-1-m)*p+(1.5+m)*y+.5*x,S=m*p-m*y;for(let B=0;B!==o;++B)r[B]=h*a[u+B]+T*a[l+B]+E*a[c+B]+S*a[f+B];return r}},ca=class extends di{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=(n-e)/(s-e),f=1-u;for(let d=0;d!==o;++d)r[d]=a[l+d]*f+a[c+d]*u;return r}},la=class extends di{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ze=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ts(e,this.TimeBufferType),this.values=ts(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ts(t.times,Array),values:ts(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new la(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ca(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new oa(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case as:e=this.InterpolantFactoryMethodDiscrete;break;case Hr:e=this.InterpolantFactoryMethodLinear;break;case Cs:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return as;case this.InterpolantFactoryMethodLinear:return Hr;case this.InterpolantFactoryMethodSmooth:return Cs}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Zf(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Cs,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],u=t[o+1];if(l!==u&&(o!==1||l!==t[0]))if(s)c=!0;else{let f=o*n,d=f-n,m=f+n;for(let x=0;x!==n;++x){let y=e[f+x];if(y!==e[d+x]||y!==e[m+x]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let f=o*n,d=a*n;for(let m=0;m!==n;++m)e[d+m]=e[f+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ze.prototype.TimeBufferType=Float32Array;ze.prototype.ValueBufferType=Float32Array;ze.prototype.DefaultInterpolation=Hr;var Fn=class extends ze{constructor(t,e,n){super(t,e,n)}};Fn.prototype.ValueTypeName="bool";Fn.prototype.ValueBufferType=Array;Fn.prototype.DefaultInterpolation=as;Fn.prototype.InterpolantFactoryMethodLinear=void 0;Fn.prototype.InterpolantFactoryMethodSmooth=void 0;var ha=class extends ze{};ha.prototype.ValueTypeName="color";var ua=class extends ze{};ua.prototype.ValueTypeName="number";var da=class extends di{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let u=l+o;l!==u;l+=4)yn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Ss=class extends ze{InterpolantFactoryMethodLinear(t){return new da(this.times,this.values,this.getValueSize(),t)}};Ss.prototype.ValueTypeName="quaternion";Ss.prototype.InterpolantFactoryMethodSmooth=void 0;var On=class extends ze{constructor(t,e,n){super(t,e,n)}};On.prototype.ValueTypeName="string";On.prototype.ValueBufferType=Array;On.prototype.DefaultInterpolation=as;On.prototype.InterpolantFactoryMethodLinear=void 0;On.prototype.InterpolantFactoryMethodSmooth=void 0;var fa=class extends ze{};fa.prototype.ValueTypeName="vector";var pa=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=l.length;f<d;f+=2){let m=l[f],x=l[f+1];if(m.global&&(m.lastIndex=0),m.test(u))return x}return null}}},Jf=new pa,ma=class{constructor(t){this.manager=t!==void 0?t:Jf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};ma.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ta="\\[\\]\\.:\\/",$f=new RegExp("["+Ta+"]","g"),wa="[^"+Ta+"]",Kf="[^"+Ta.replace("\\.","")+"]",Qf=/((?:WC+[\/:])*)/.source.replace("WC",wa),jf=/(WCOD+)?/.source.replace("WCOD",Kf),tp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wa),ep=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wa),np=new RegExp("^"+Qf+jf+tp+ep+"$"),ip=["material","materials","bones","map"],ga=class{constructor(t,e,n){let s=n||jt.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},jt=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace($f,"")}static parseTrackName(t){let e=np.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ip.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};jt.Composite=ga;jt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};jt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};jt.prototype.GetterByBindingType=[jt.prototype._getValue_direct,jt.prototype._getValue_array,jt.prototype._getValue_arrayElement,jt.prototype._getValue_toArray];jt.prototype.SetterByBindingTypeAndVersioning=[[jt.prototype._setValue_direct,jt.prototype._setValue_direct_setNeedsUpdate,jt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_array,jt.prototype._setValue_array_setNeedsUpdate,jt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_arrayElement,jt.prototype._setValue_arrayElement_setNeedsUpdate,jt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_fromArray,jt.prototype._setValue_fromArray_setNeedsUpdate,jt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var sp=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:_a}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=_a);window.THREE={Group:mn,Vector3:O,Mesh:be,BufferGeometry:rn,Float32BufferAttribute:Oe,ShaderMaterial:Ce,Texture:xe,SRGBColorSpace:me,DoubleSide:Ue,MeshBasicMaterial:hi,WebGLRenderer:ys,Scene:Ms,OrthographicCamera:Ci};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

;(()=>{function buildZelda(T,portrait){const{Group,Vector3:V,Mesh,BufferGeometry,Float32BufferAttribute:Attr}=T;const PI=Math.PI,TAU=2*PI,sin=Math.sin,cos=Math.cos,abs=Math.abs;let seed=3710;const rand=()=>(seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296;const noise=()=>rand()*2-1,unit=x=>Math.min(1,Math.max(0,x));const mix=(a,b,t)=>a.map((n,i)=>n+(b[i]-n)*unit(t));const shade=(a,t)=>a.map(n=>n*t);const black=[.106,.1,.113],ivory=[1,.985,.948];const mat=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{time:{value:0},wind:{value:0}},vertexShader:"\n      attribute vec3 pigment;\n      attribute float tuft;\n      varying vec3 c;\n      uniform float time,wind;\n      void main(){\n        vec3 p=position;\n        p.x+=tuft*(0.005+0.007*wind)*sin(9.*p.z+6.*p.y+time*(3.7+wind*10.));\n        p.y+=tuft*wind*.012*sin(time*14.+7.*p.z);\n        vec3 n=normalize(normalMatrix*normal);\n        vec3 viewDir=normalize(-(modelViewMatrix*vec4(p,1.)).xyz);\n        float d=dot(n,normalize(vec3(-.49,.78,.41)));\n        float b=dot(n,normalize(vec3(.53,.55,-.66)));\n        float rim=pow(1.-clamp(abs(dot(n,viewDir)),0.,1.),3.);\n        vec3 daylight=vec3(.823,.798,.77)+vec3(.22,.239,.245)*d+vec3(.02,.032,.057)*max(0.,-d);\n        float sheen=pow(max(0.,dot(n,normalize(vec3(-.33,.68,.67)))),18.);\n        vec4 world=modelMatrix*vec4(p,1.);\n        float low=smoothstep(.005,.18,world.y);\n        float silk=pow(max(0.,1.-abs(n.y-.47)),3.)*(1.-smoothstep(.19,.62,pigment.r));\n        c=pigment*daylight+vec3(1.,.92,.78)*(.121*max(0.,b)*(.32+rim)+rim*.028)+\n          vec3(.9,.94,1.)*(.024*sheen+.027*max(0.,n.y)+.052*silk);\n        c*=.77+.23*low;\n        world.y=max(.002,world.y);\n        gl_Position=projectionMatrix*viewMatrix*world;\n      }",fragmentShader:"varying vec3 c; void main(){gl_FragColor=vec4(c,1.0);}"});function joint(parent,name,x=0,y=0,z=0){const g=new Group;g.name=name;g.position.set(x,y,z);if(parent)parent.add(g);return g}function loft(parent,name,axis,rings,pattern,count=0,groom=null,steps=38,sides=48){const pos=[],nor=[],pig=[],tip=[],idx=[],last=rings.length-1;function point(t,a){const u=unit(t)*last,i=Math.min(last-1,Math.floor(u)),f=u-i;const A=rings[Math.max(0,i-1)],B=rings[i],C=rings[i+1],D=rings[Math.min(last,i+2)];function at(k){const a2=A[k]||0,b=B[k]||0,c=C[k]||0,d=D[k]||0;return b+.5*f*(c-a2+f*(2*a2-5*b+4*c-d+f*(3*(b-c)+d-a2)))}const x=at(4)+cos(a)*at(2),v=at(1)+sin(a)*at(3);return axis==="y"?new V(x,at(0),v):new V(x,v,at(0))}function surface(t,a){const p=point(t,a);const n=point(t,a+.004).sub(point(t,a-.004)).cross(point(t+.001,a).sub(point(t-.001,a))).normalize();if(axis==="y")n.negate();return{p,n}}function vertex(p,n,c,k=0){pos.push(p.x,p.y,p.z);nor.push(n.x,n.y,n.z);pig.push(...c);tip.push(k)}for(let i=0;i<=steps;i++)for(let j=0;j<sides;j++){const{p,n}=surface(i/steps,j*TAU/sides);vertex(p,n,shade(pattern(p,n),count?.9:1));if(i===steps)continue;const k=i*sides+j,l=i*sides+(j+1)%sides;idx.push(k,l,l+sides,k,l+sides,k+sides)}for(let h=0;h<count;h++){const t=.018+.966*rand(),a=rand()*TAU,{p,n}=surface(t,a);const[x,y,z,len,width]=groom(p,n,t);if(len<=0)continue;const fine=h>count*.49;const d=new V(x,y,z).normalize().addScaledVector(n,.045+.155*rand()).normalize();const curl=sin(p.z*42+p.x*31+p.y*9);const L=len*(fine?.78+.33*rand():.58+.29*rand())*(1+.091*curl);d.x+=.049*noise()+.062*curl;d.y+=.05*noise();d.z+=.057*noise()+.044*curl;const b=new V().crossVectors(d,n).normalize();if(b.lengthSq()<.01)continue;const w=width*(fine?.085+.17*rand():.66+.57*rand());const root2=p.clone().addScaledVector(n,-.003);const mid=p.clone().addScaledVector(d,L*.49).addScaledVector(n,L*.125).addScaledVector(b,.025*curl*L);const end=p.clone().addScaledVector(d,L).addScaledVector(n,L*.071).addScaledVector(b,curl*.08*L);const normal=n.clone().addScaledVector(b,noise()*.21).normalize();const color=pattern(p,n),dark=color[0]<.3;const c=shade(color,(dark?1.19:1.053)+noise()*(dark?.27:.063)+curl*(dark?.09:.018));const k=tip.length,flex=unit(L*4);vertex(root2.clone().addScaledVector(b,-w),n,shade(c,.871));vertex(root2.addScaledVector(b,w),n,shade(c,.945));vertex(mid.clone().addScaledVector(b,-w*.54),normal,c,flex*.23);vertex(mid.addScaledVector(b,w*.54),normal,c,flex*.23);vertex(end,normal,shade(c,dark?1.18:1.02),flex);idx.push(k,k+1,k+2,k+1,k+3,k+2,k+2,k+3,k+4)}const geo=new BufferGeometry;for(const[key,data,n]of[["position",pos,3],["normal",nor,3],["pigment",pig,3],["tuft",tip,1]])geo.setAttribute(key,new Attr(data,n));geo.setIndex(idx);const shell=steps*sides*6;geo.userData.mapIndices=shell+9*Math.floor((idx.length-shell)*.58/9);const mesh=new Mesh(geo,mat);mesh.name=name;parent.add(mesh);return mesh}const root=joint(null,"Zelda"),body=joint(root,"Spine",0,.74,0);const neck=joint(body,"Neck",0,.07,.341);const head=joint(neck,"Head",0,.448,.216);head.scale.set(.94,.94,.94);const ears=[],legs=[];function markings(p,n){const{x,y,z}=p;const ripple=.01*sin(41*x+13*y)+.007*sin(69*x+21*y)+.005*sin(37*y-15*z);const a=z+.178+.13*x-.31*y+ripple;const patch=Math.min(.102-.013*sin(16*x)-.08*x-a,a+.124+.04*sin(14*x+.65)+.152*x,y+.022+.032*sin(19*x+7*z)-.21*Math.max(0,-x));const streak=.018-abs(z+.008+y*.5+.1*x+.014*sin(16*y));const shoulder=z-.242+.12*y-.53*x*x+.021*sin(x*14+y*9)+ripple;const belly=-.106-y-.11*abs(x)-.6*Math.max(0,-.27-z)+.01*sin(31*z);const white=unit(.5+Math.max(shoulder,patch,belly,Math.min(streak,x-.114,y+.19))/.038);return mix(black,ivory,white)}loft(body,"Saddle","z",[[-.708,.007,.028,.04],[-.669,.009,.127,.135],[-.591,.018,.198,.206],[-.48,.018,.225,.234],[-.34,.032,.215,.225],[-.203,.035,.194,.204],[-.046,.021,.201,.215],[.094,-.004,.219,.245],[.228,-.011,.232,.269],[.344,-.004,.22,.276],[.452,.012,.188,.24],[.533,.034,.131,.164],[.58,.038,.045,.071]],markings,13500,(p,n)=>{const hip=unit((-p.z-.29)*4),ridge=unit((n.y-.1)*1.23),side=abs(n.x);const hipWave=sin(25*p.z+7*p.y+n.x*2);const l=.106+.107*side+.056*hip*side+.028*hipWave*side;return[n.x*(.17+.32*ridge),-.98+ridge*.87,-.3-ridge*1.08-hip*.13+.12*hipWave,l*(1-.33*ridge),.0105]},64,52);loft(neck,"White collar","y",[[-.342,.059,.042,.09],[-.267,.086,.155,.181],[-.18,.087,.247,.256],[-.043,.05,.272,.311],[.1,.032,.258,.313],[.21,.068,.241,.284],[.338,.111,.22,.244],[.421,.164,.182,.186],[.49,.187,.114,.13]],(p,n)=>{const saddle=unit((-p.z-.066)*10)*unit((.18-p.y)*9);const nape=unit((p.y-.315-.14*p.x+.018*sin(24*p.x))*15)*unit((.12-p.z)*7);const tint=unit(Math.max(saddle,nape)-.015);return mix(ivory,black,tint)},11900,(p,n)=>{const r=unit(n.z),shoulder=unit(-n.z),edge=abs(n.x);const locks=sin(22*p.x+7*p.y+14*p.z);const l=(.158+.131*r+.062*edge+.055*locks)*(.55+.45*unit((p.y+.342)*6));return[n.x*(.27+.095*locks),-1,n.z*.175-.085-shoulder*.59-unit(-p.y*4)*.3,l*(1-.17*unit(-p.y*6)),.01]},42,44);const atlas=new T.Texture(portrait);atlas.colorSpace=T.SRGBColorSpace;atlas.needsUpdate=true;atlas.anisotropy=4;const silk=new T.MeshBasicMaterial({map:atlas,side:T.DoubleSide,vertexColors:true,alphaTest:.15,alphaToCoverage:true});function surfacePatch(g,name,control,mirror=0){const verts=[],uv=[],index=[],rgba=[],subdiv=4;function sample(values,i){const k=Math.min(values.length-2,Math.floor(i)),t=i-k;const a=values[Math.max(0,k-1)],b=values[k],c=values[k+1],d=values[Math.min(values.length-1,k+2)];return b.map((v,j)=>v+.5*t*(c[j]-a[j]+t*(2*a[j]-5*v+4*c[j]-d[j]+t*(3*(v-c[j])+d[j]-a[j]))))}const width=(control[0].length-1)*subdiv+1,height=(control.length-1)*subdiv+1;const pivot=g.position;for(let i=0;i<height;i++)for(let j=0;j<width;j++){const[px,py,depth]=sample(control.map(r=>sample(r,j/subdiv)),i/subdiv);const u=mirror===1?2*(496+.115*depth)-px:px;let x=(px-496-.115*depth)/550;let inset=0;if(name==="Pinna"){const base=unit((py-564)/83);x=x*(1-.7*base)+pivot.x*.7*base;inset=.125*base}if(name==="Side mane")inset=.09*unit((py-862)/85);verts.push((mirror===1?-x:x)-pivot.x,(713-py)/550-pivot.y,depth/550-pivot.z-inset);const atLip=name==="Lower jaw"&&i<7;const lipShift=atLip?unit((depth-105)/40)*unit((185-depth)/38)*unit(1-i/7):0;const pxUV=mirror===1?u+unit((py-799)/126)*19-8:u;uv.push((pxUV-lipShift*Math.sign(x)*4)/1080,1-(py+lipShift*8)/1620);const U=j/(width-1),V2=i/(height-1),edge=Math.min(U,1-U);let fade=1;if(name==="Side mane")fade=Math.min(edge*6,V2*4,(1-V2)*3);if(name==="Pinna")fade=Math.min((1-V2)*5,edge*18,V2*10);if(name.startsWith("Brow"))fade=Math.min(edge*14,V2*32);if(name==="Lower jaw")fade=Math.min(edge*10,(1-V2)*7);const intensity=1-.055*unit((70-depth)/60);rgba.push(intensity,intensity,intensity,unit(fade+noise()*.16));const k=i*width+j;if(i<height-1&&j<width-1)index.push(k,k+width,k+1,k+1,k+width,k+width+1)}if(name==="Side mane"||name==="Pinna"||name.startsWith("Brow")){const pinna=name==="Pinna",mane=name==="Side mane";for(let h=0;h<(pinna?820:mane?1800:1850);h++){const u=rand(),v=rand();if(!pinna&&!mane&&abs(u-.5)<.329)continue;if(pinna&&v>.8)continue;const i=1+Math.floor(v*(height-3)),j=1+Math.floor(u*(width-3));const k=i*width+j;const x=verts[k*3],y=verts[k*3+1],z=verts[k*3+2];const side=Math.sign(x+pivot.x),l=(pinna?.047:mane?.12:.075)*(.45+.73*rand());const w=.001+.003*rand(),n=verts.length/3;const dx=(side*(pinna?.75:.23)+noise()*.25)*l;const dy=pinna?l*.56:-l;const dz=-.22*l;verts.push(x-w,y,z+.003,x+w,y,z+.004,x+dx,y+dy,z+dz);const a=uv[k*2],b=uv[k*2+1];uv.push(a,b,a+.001,b,a+dx*.1,b+dy*.04);const value=.72+rand()*.28;for(let p=0;p<3;p++)rgba.push(value,value,value,1);index.push(n,n+1,n+2)}}for(let i=0;i<uv.length;i+=2){uv[i]=(1080*uv[i]-248)/512;uv[i+1]=1-(1620*(1-uv[i+1])-415)/600}const geom=new BufferGeometry;geom.setAttribute("position",new Attr(verts,3));geom.setAttribute("uv",new Attr(uv,2));geom.setAttribute("color",new Attr(rgba,4));geom.setIndex(index);geom.computeVertexNormals();const m=new Mesh(geom,silk);m.name=name;g.add(m)}const bridge=joint(head,"Facial planes");const rows=[[568,496,19,3,0,-7,-20,-36,-56],[579,499,63,39,36,26,16,-4,-52],[608,502,115,77,72,66,51,29,-38],[647,506,149,106,104,102,89,59,-40],[681,508,161,124,121,119,93,54,-54],[705,511,170,146,131,113,96,59,-60],[728,515,176,188,158,130,104,61,-72],[753,520,180,222,200,161,117,55,-77],[777,522,185,244,233,189,133,48,-84],[794,524,191,277,272,203,129,45,-89],[809,525,195,287,278,207,126,43,-97],[825,525,198,276,267,211,121,40,-101],[841,524,202,249,238,186,108,36,-104],[850,522,204,226,209,144,95,32,-108]];const planes=rows.map(([y,c,w,...depths])=>{const stops=[0,Math.min(27,w*.205),Math.min(49,w*.337),Math.min(71,w*.55),w*.695,w];return[-5,-4,-3,-2,-1,0,1,2,3,4,5].map(i=>{const n=abs(i),z=depths[n],ax=stops[n]*Math.sign(i);const py=y+(n===5?Math.max(0,646-y)*.24:0)-(n===3?unit((y-796)/54)*27:0);return[496+.115*z+ax+unit((y-654)/60)*unit((775-y)/40)*1.5,py,z]})});surfacePatch(bridge,"Brow, cheeks and nose",planes);loft(head,"Nose","z",[[.433,-.174,.046,.037],[.452,-.174,.05,.042],[.485,-.17,.053,.041],[.498,-.168,.043,.036],[.502,-.166,.022,.017],[.505,-.165,.001,.001]],(p,n)=>[.108,.089,.106],0,null,16,24);const jaw=joint(head,"Jaw",0,-.189,.176);surfacePatch(jaw,"Lower jaw",[[[423,794,89],[451,808,129],[480,839,173],[524,843,193],[559,837,170],[580,807,128],[592,796,87]],[[428,834,74],[459,843,132],[481,860,178],[524,858,206],[556,860,176],[578,833,122],[591,830,87]],[[431,858,71],[465,868,117],[480,884,181],[521,884,221],[556,883,183],[574,868,122],[586,850,85]],[[438,871,60],[466,892,110],[489,909,175],[521,915,208],[551,904,172],[569,884,110],[578,865,64]],[[449,866,41],[471,892,78],[492,911,128],[518,916,154],[546,908,134],[561,887,82],[572,861,45]],[[451,849,20],[472,860,42],[490,869,72],[512,884,79],[541,870,72],[564,853,44],[580,836,26]]]);for(const s of[-1,1]){const ear=joint(head,"Ear"+s,s*.166,.183,0);ears.push(ear);const control=s<0?[[[374,475,-30],[376,474,-25],[379,474,-25],[384,478,-29]],[[351,514,-25],[375,492,4],[400,492,0],[416,505,-18]],[[336,558,-23],[376,535,8],[417,536,1],[443,544,-16]],[[342,606,-26],[369,588,9],[411,578,22],[454,577,16]],[[340,652,-30],[374,635,48],[423,622,63],[476,612,62]]]:[[[623,486,-29],[631,481,-25],[636,482,-24],[640,488,-29]],[[586,522,-20],[607,504,0],[635,501,9],[651,513,-25]],[[554,553,-13],[589,536,11],[631,540,13],[664,546,-25]],[[546,581,11],[580,582,28],[630,582,10],[657,591,-30]],[[523,615,58],[570,621,66],[624,629,44],[665,649,-54]]];surfacePatch(ear,"Pinna",control);loft(ear,"Ear fringe","y",[[-.08,-.076,.103,.061,.007*s],[.025,-.061,.128,.061,.016*s],[.109,-.063,.086,.051,.036*s],[.192,-.072,.049,.036,.053*s],[.246,-.057,.003,.003,.062*s]],()=>black,1450,(p,n)=>[s*.32+n.x*.68,.8,-.61,p.y>.13?.021:.044,.004],25,24);loft(head,"Side locks","y",[[-.33,-.077,.039,.038,s*.244],[-.227,-.044,.081,.128,s*.231],[-.086,-.076,.102,.138,s*.225],[.056,-.067,.093,.11,s*.204],[.149,-.06,.066,.097,s*.192],[.179,-.044,.025,.033,s*.185]],p=>mix(black,[.225,.19,.179],unit(-p.y*1.65)*(.64+.29*sin(p.z*36))),3240,(p,n)=>[s*(.19+.1*sin(p.z*38)),-1,-.304+.116*sin(29*p.z+12*p.y),.14+.061*unit(-p.y*4)+.03*sin(31*p.z+5*p.y),.006],24,28);surfacePatch(bridge,"Side mane",[[[372,723,52],[401,724,66],[425,724,81],[442,743,85]],[[335,770,-21],[360,777,48],[410,777,78],[445,784,109]],[[330,831,-33],[351,830,48],[406,838,93],[450,817,120]],[[336,887,-51],[355,887,28],[396,887,90],[447,866,111]],[[330,943,-75],[361,952,16],[395,937,66],[444,898,65]],[[353,963,-30],[361,982,10],[385,975,28],[409,928,14]]],s)}loft(head,"Occiput","z",[[-.245,-.071,.066,.056],[-.206,-.042,.195,.178],[-.126,-.018,.25,.235],[-.044,-.023,.278,.254],[.011,-.027,.262,.243],[.077,-.036,.211,.218],[.152,-.027,.134,.128],[.183,-.043,.045,.076]],(p,n)=>mix(black,ivory,unit((-p.z-.178)*17)*unit((p.x-.033)*11)*unit((.022-p.y)*8)),7600,(p,n)=>[p.x*.54,-.96,-.44,.028+.315*unit((.136-p.y)*6)*unit((.168-p.z)*7.3)*(p.z<-.125?.8:1),.008],42,50);for(const s of[-1,1])for(const front of[true,false]){const hz=front?.386:-.475,hy=front?.048:.037;const ay=front?.315:.309,az=front?-.109:.157;const by=front?.338:.201,bz=front?.046:-.25;const py=front?.092:.172,pz=front?.016:.038;const hip=joint(body,(front?"Front":"Hind")+s,s*(front?.133:.141),hy,hz);const knee=joint(hip,front?"Elbow":"Stifle",0,-ay,az);const ankle=joint(knee,front?"Carpus":"Hock",0,-by,bz);const foot=joint(ankle,"Paw",0,-py,pz);const a=Math.hypot(ay,az),b=Math.hypot(by,bz);legs.push({s,front,hip,knee,ankle,foot,hy,hz,py,pz,a,b,upper:Math.atan2(-az,ay),lower:Math.atan2(-bz,by)});loft(hip,front?"Shoulder":"Haunch","y",front?[[-.386,-.104,.012,.018],[-.349,-.108,.06,.063],[-.288,-.1,.084,.091],[-.177,-.061,.101,.117],[-.083,-.01,.114,.132],[.026,.004,.107,.134],[.092,-.017,.075,.108],[.142,-.028,.016,.035]]:[[-.392,.143,.018,.029],[-.35,.138,.069,.092],[-.291,.115,.095,.146],[-.208,.074,.109,.175],[-.124,.008,.121,.186],[-.037,-.025,.132,.188],[.052,-.036,.117,.149],[.145,-.049,.066,.095],[.177,-.042,.02,.033]],(p,n)=>front?ivory:mix(black,ivory,.6*unit((-p.y-.362)*17)),front?1330:2110,(p,n)=>{const back=unit(.43-.85*n.z);const length=front?.04+.078*back:.098+.14*back;return[.2*n.x,-1,-.21-.44*back,length*unit((p.y+(front?.405:.454))*11),.009]},24,24);loft(knee,front?"Forearm":"Calf","y",front?[[-.398,.057,.018,.023],[-.368,.052,.043,.046],[-.32,.045,.047,.052],[-.26,.036,.046,.05],[-.168,.023,.053,.06],[-.074,.016,.063,.077],[-.008,.001,.073,.08],[.048,-.007,.057,.064],[.074,-.006,.021,.024]]:[[-.252,-.246,.019,.022],[-.22,-.247,.045,.051],[-.189,-.243,.054,.066],[-.149,-.196,.055,.078],[-.099,-.126,.065,.096],[-.041,-.057,.078,.109],[.016,-.002,.077,.097],[.06,.02,.047,.058],[.083,.019,.016,.021]],p=>front?ivory:mix(black,ivory,unit((-p.y+.019)*10)),1180,(p,n)=>[n.x*.17,-1,-.58-.51*unit(-n.z),(.028+.083*unit(-n.z))*unit((p.y+by+.1)*9),.006],21,20);loft(ankle,"Pastern","y",[[-py-.021,pz+.005,.03,.036],[-py+.006,pz+.011,.055,.062],[-py*.7,pz*.68,.05,.053],[-py*.4,pz*.3,.044,.048],[-.008,0,.043,.047],[.026,-.002,.037,.041],[.052,-.003,.018,.018]],()=>ivory,310,(p,n)=>[.17*n.x,-1,.24+.42*n.z,.021+.025*unit(-n.z),.005],14,17);loft(foot,"Foot","z",[[-.051,.014,.001,.001],[-.036,.01,.039,.043],[-.014,.006,.055,.051],[.019,.003,.065,.052],[.058,-.006,.068,.044],[.089,-.012,.061,.036],[.108,-.017,.047,.027],[.12,-.018,.024,.017],[.123,-.018,.001,.001]],(p,n)=>{const groove=unit((p.z-.036)*17)*Math.pow(.5+.5*cos(p.x*180),4);return shade(ivory,.98-.148*groove-.115*unit((-p.y-.017)*35))},265,(p,n)=>[n.x*.34,-.26,.8,.018*unit(1+n.y*1.8),.004],16,22)}const plume=loft(body,"Tail brush","z",[[-.858,.004,.002,.002],[-.805,.002,.017,.021],[-.735,-.006,.042,.055],[-.662,-.012,.066,.081],[-.575,-.014,.09,.111],[-.44,-.012,.094,.117],[-.303,-.008,.094,.11],[-.196,-.002,.087,.104],[-.074,.001,.083,.088],[.022,.003,.057,.061]],(p,n)=>{const wav=.013*sin(41*p.x+21*p.y)+.02*n.y-.018*n.x;return mix(black,ivory,unit((-p.z-.453+wav)/.098))},6500,(p,n)=>{const f=unit(-p.z/.84);const len=(.121+.062*(1-f)+.052*unit(-n.y))*(.43+.57*unit((1-f)*4.2));return[.16*n.x-.39*p.x,-.17+n.y*.15,-1,len,.008]},44,32);plume.frustumCulled=false;const frames=Array.from({length:17},()=>new V),widths=frames.map(()=>new V),heights=frames.map(()=>new V);const tm=new T.ShaderMaterial({uniforms:{...mat.uniforms,center:{value:frames},axisX:{value:widths},axisY:{value:heights}},side:T.DoubleSide,vertexShader:"uniform vec3 center[17],axisX[17],axisY[17];\n"+mat.vertexShader.replace("vec3 n=normalize(normalMatrix*normal);","float u=clamp(-p.z*16.0/.935,0.,15.9999);\n      int k=int(u);\n      float s=fract(u);\n      vec3 ax=normalize(mix(axisX[k],axisX[k+1],s));\n      vec3 ay=normalize(mix(axisY[k],axisY[k+1],s));\n      vec3 az=normalize(cross(ax,ay));\n      p=mix(center[k],center[k+1],s)+ax*p.x+ay*p.y;\n      vec3 n=normalize(normalMatrix*(normal.x*ax+normal.y*ay+normal.z*az));"),fragmentShader:mat.fragmentShader});plume.material=tm;const smooth=a=>unit(a)**2*(3-2*unit(a));function tailPose(t,speed,joy,rest,bend,step){const excitement=unit(joy+.18*speed),low=1-rest;let x=0,y=.084,z=-.642;for(let j=0;j<=16;j++){const u=j/16,lag=t-.32*u;const sway=sin(lag*4.95+.37*sin(1.66*lag));const side=.045+.13*sin(1.65*lag)+(.29+.65*excitement)*sway+.27*speed*sin(2*PI*step-1.74*u);const across=smooth((u-.464)/.54);const down=.51+.69*smooth(u/.3)-1.28*across;const lift=.14*speed+.54*excitement+.04*bend;const angle=(down-lift+.036*sin(2.8*lag)+speed*.065*sin(4*PI*step-3*u))*low+rest*(.86-.84*smooth((u-.09)/.4));const yaw=side*low+rest*(-.34-.54*smooth(u/.81)+.37*across)-.23*across*low;const sa=sin(angle),ca=cos(angle),sy=sin(yaw),cy=cos(yaw);if(j){x+=.05844*sy*ca;z-=.05844*cy*ca;y-=.05844*sa}const floor=-body.position.y+(.11-.036*across)+body.rotation.x*z;if(y<floor)y=floor-(floor-y)*.23;frames[j].set(x,y,z);widths[j].set(cy,0,sy);heights[j].set(sy*sa,ca,-cy*sa)}}function animate(t,{speed=0,step=0,bend=0,pet=0,perk=0,leap=0,look=0,rest=0,turn=0,call=0}={}){mat.uniforms.time.value=t;mat.uniforms.wind.value=speed;const trot=step*TAU,bounce=-cos(2*trot-.8*PI),breath=sin(2.52*t),pant=sin(6.1*t);const bob=.017*speed*bounce+.004*breath;body.position.y=.74+bob-.052*bend-.42*rest+.31*leap;body.rotation.x=.019*speed*sin(2*trot-.52)+.099*bend-.171*leap;body.rotation.y=.027*speed*cos(trot)+.012*turn;body.rotation.z=.011*speed*sin(trot-.1);neck.rotation.x=1.055*bend+.21*speed+.075*pet-.094*perk+.132*rest-.04*leap-.018*speed*bounce+.009*breath;neck.rotation.y=look*.3+turn*.78;head.rotation.order="YXZ";head.rotation.x=-.102+.29*bend-.126*speed-.095*perk-.079*pet+.014*sin(3*t)-.054*call;head.rotation.y=look*.72+turn*.88+.032*sin(1.57*t);head.rotation.z=.025*sin(2.2*t)+.18*perk+.12*pet+.09*turn;jaw.rotation.x=.015*pant+.01*speed+.012*pet-.036*bend+.147*call;ears.forEach((e,i)=>{const twitch=.158*Math.pow(Math.max(0,sin(2.4*t+i*1.2)),32);e.rotation.x=-.075-.32*speed+.095*speed*sin(2*trot-.73)-.46*pet+twitch;e.rotation.z=(i?1:-1)*(-.089-.51*pet-.127*speed+twitch-.068*perk)});tailPose(t,speed,pet+perk*.68+leap,rest,bend,step);const pitch=body.rotation.x,cp=cos(pitch),sp=sin(pitch);for(const{s,front,hip,knee,ankle,foot,hy,hz,py,pz,a,b,upper,lower}of legs){const phase=(step+(s>0===front?.5:0)+(front?0:.028))%1;const swing=unit((phase-.43)/.57);const lift=sin(PI*swing)**2*speed;const stride=1.27*(.215-phase+swing*swing*(3-2*swing))*speed;const trail=sin(2*PI*swing)*lift;const reach=front?.33:.14;const scapula=hz+reach*stride;const angle=(front?-1.24:-1.01)*rest+(front?.44:.29)*lift+.3*trail+.24*leap;const padY=.051+(front?.14:.119)*lift+.021*trail+leap*(front?.443:.36);const padZ=(front?.391:-.555)+s*(front?.028:-.033)*(1-speed)+stride+(front?.432:.123)*rest+(front?.105:.031)*leap;const wristY=padY+py*cos(angle)+pz*sin(angle);const wristZ=padZ+py*sin(angle)-pz*cos(angle);const dx=wristZ-(scapula*cp+hy*sp);let dy=body.position.y+hy*cp-scapula*sp-wristY;const reachLimit=Math.sqrt(Math.max(.001,(a+b-.001)**2-dx*dx));const drop=Math.min(.078,Math.max(0,dy-reachLimit));hip.position.y=hy-drop*cp;hip.position.z=scapula+drop*sp;dy-=drop;const dist=Math.min(a+b-1e-4,Math.max(Math.abs(a-b)+1e-4,Math.hypot(dy,dx)));const axis=Math.atan2(-dx,dy),sign=front?1:-1;const h=axis+sign*Math.acos((a*a+dist*dist-b*b)/(2*a*dist))-upper;const k=axis-sign*Math.acos((b*b+dist*dist-a*a)/(2*b*dist))-lower;hip.rotation.x=h-pitch;knee.rotation.x=k-h;ankle.rotation.x=angle-k;foot.rotation.x=.41*lift+.52*trail+.18*leap-angle}}return{root,animate}}function make(photo,lost){const canvas=document.createElement("canvas");const context=canvas.getContext("webgl2",{alpha:true,antialias:true,premultipliedAlpha:true});if(!context)return null;canvas.addEventListener("webglcontextlost",lost);const T=window.THREE,renderer=new T.WebGLRenderer({canvas,context,alpha:true,antialias:true});const dog=buildZelda(T,photo);const scene=new T.Scene,camera=new T.OrthographicCamera(-1.8,1.8,2.16,-.54,.1,50);scene.add(dog.root);const fur=[],paws=[],contact=new T.Vector3;dog.root.traverse(m=>{if(m.name==="Paw")paws.push(m)});dog.root.traverse(m=>{var _a;if((_a=m.geometry)==null?void 0:_a.userData.mapIndices)fur.push(m.geometry)});let previous=0,previousDetail=null;return{live:true,draw(c,x,y,units,angle,pitch,pose,t,detail=false){const pixels=detail?Math.min(1536,64*Math.ceil(units*3.6*Math.min(2,devicePixelRatio)/64)):448;if(detail!==previousDetail){for(const g of fur)g.setDrawRange(0,detail?Infinity:g.userData.mapIndices);previousDetail=detail}if(previous!==pixels){renderer.setSize(pixels,pixels*.75,false);previous=pixels}camera.position.set(0,7*Math.sin(pitch),7*Math.cos(pitch));camera.lookAt(0,0,0);dog.root.rotation.y=angle;dog.animate(t,pose);renderer.render(scene,camera);if(context.isContextLost())throw new Error("Context lost");for(const paw of paws){contact.set(0,-.045,.031).applyMatrix4(paw.matrixWorld);const footY=contact.y;contact.y=.003;contact.project(camera);const opacity=.37*Math.max(0,1-Math.max(0,footY)*7.2);if(opacity<.01)continue;c.save();c.translate(x+contact.x*1.8*units,y-(.81+contact.y*1.35)*units);c.scale(units*.147,units*(.034+.068*Math.abs(Math.sin(pitch))));const grad=c.createRadialGradient(0,0,0,0,0,1);grad.addColorStop(0,"rgba(47,34,22,"+opacity+")");grad.addColorStop(1,"rgba(70,50,30,0)");c.fillStyle=grad;c.fillRect(-1,-1,2,2);c.restore()}c.drawImage(canvas,x-units*1.8,y-units*2.16,units*3.6,units*2.7)}}}window.ZeldaDetail={make,photo:"data:image/webp;base64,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"};})();
