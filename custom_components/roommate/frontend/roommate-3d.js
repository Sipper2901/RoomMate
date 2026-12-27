/* RoomMate, MIT. Bundled libraries: THIRD_PARTY_LICENSES.txt */
var s0={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},M0={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},pe=0,w6=1,ue=2;var E0=1,he=2,A3=3,U5=0,z2=1,n5=2,w5=0,z5=1,m3=2,T6=3,O6=4,Ae=5;var H0=100,me=101,fe=102,xe=103,ve=104,Se=200,ge=201,Ze=202,ye=203,o4=204,a4=205,_e=206,be=207,we=208,Te=209,Oe=210,Ee=211,Re=212,Pe=213,Be=214,L4=0,s4=1,M4=2,b0=3,l4=4,d4=5,c4=6,p4=7,E6=0,Ie=1,ke=2,f5=0,R6=1,P6=2,B6=3,M7=4,I6=5,k6=6,F6=7;var D6=300,l0=301,R0=302,D4=303,N4=304,l7=306,r3=1e3,y5=1001,u4=1002,T2=1003,Fe=1004;var d7=1005;var v2=1006,U4=1007;var d0=1008;var W2=1009,N6=1010,U6=1011,f3=1012,z4=1013,x5=1014,o5=1015,T5=1016,G4=1017,W4=1018,x3=1020,z6=35902,G6=35899,W6=1021,X6=1022,a5=1023,_5=1026,c0=1027,X4=1028,q4=1029,p0=1030,$4=1031;var Y4=1033,c7=33776,p7=33777,u7=33778,h7=33779,K4=35840,Q4=35841,J4=35842,j4=35843,e9=36196,t9=37492,C9=37496,i9=37488,r9=37489,A7=37490,H9=37491,V9=37808,n9=37809,o9=37810,a9=37811,L9=37812,s9=37813,M9=37814,l9=37815,d9=37816,c9=37817,p9=37818,u9=37819,h9=37820,A9=37821,m9=36492,f9=36494,x9=36495,v9=36283,S9=36284,m7=36285,g9=36286;var N3=2300,h4=2301,n4=2302,A6=2303,m6=2400,f6=2401,x6=2402;var De=3200;var Z9=0,Ne=1,q5="",N2="srgb",U3="srgb-linear",z3="linear",K1="srgb";var y0=7680;var v6=519,Ue=512,ze=513,Ge=514,y9=515,We=516,Xe=517,_9=518,qe=519,A4=35044;var q6="300 es",h5=2e3,H3=2001;function GC(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function WC(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function G3(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function $e(){let i=G3("canvas");return i.style.display="block",i}var N8={},V3=null;function W3(...i){let e="THREE."+i.shift();V3?V3("log",e,...i):console.log(e,...i)}function Ye(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function _1(...i){i=Ye(i);let e="THREE."+i.shift();if(V3)V3("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function b1(...i){i=Ye(i);let e="THREE."+i.shift();if(V3)V3("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function _0(...i){let e=i.join(" ");e in N8||(N8[e]=!0,_1(...i))}function Ke(i,e,t){return new Promise(function(C,r){function H(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(H,t);break;default:C()}}setTimeout(H,t)})}var Qe={[L4]:s4,[M4]:c4,[l4]:p4,[b0]:d4,[s4]:L4,[c4]:M4,[p4]:l4,[d4]:b0},A5=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let C=this._listeners;C[e]===void 0&&(C[e]=[]),C[e].indexOf(t)===-1&&C[e].push(t)}hasEventListener(e,t){let C=this._listeners;return C===void 0?!1:C[e]!==void 0&&C[e].indexOf(t)!==-1}removeEventListener(e,t){let C=this._listeners;if(C===void 0)return;let r=C[e];if(r!==void 0){let H=r.indexOf(t);H!==-1&&r.splice(H,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let C=t[e.type];if(C!==void 0){e.target=this;let r=C.slice(0);for(let H=0,V=r.length;H<V;H++)r[H].call(this,e);e.target=null}}},P2=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],U8=1234567,F3=Math.PI/180,n3=180/Math.PI;function D5(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,C=Math.random()*4294967295|0;return(P2[i&255]+P2[i>>8&255]+P2[i>>16&255]+P2[i>>24&255]+"-"+P2[e&255]+P2[e>>8&255]+"-"+P2[e>>16&15|64]+P2[e>>24&255]+"-"+P2[t&63|128]+P2[t>>8&255]+"-"+P2[t>>16&255]+P2[t>>24&255]+P2[C&255]+P2[C>>8&255]+P2[C>>16&255]+P2[C>>24&255]).toLowerCase()}function D1(i,e,t){return Math.max(e,Math.min(t,i))}function $6(i,e){return(i%e+e)%e}function XC(i,e,t,C,r){return C+(i-e)*(r-C)/(t-e)}function qC(i,e,t){return i!==e?(t-i)/(e-i):0}function D3(i,e,t){return(1-t)*i+t*e}function $C(i,e,t,C){return D3(i,e,1-Math.exp(-t*C))}function YC(i,e=1){return e-Math.abs($6(i,e*2)-e)}function KC(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function QC(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function JC(i,e){return i+Math.floor(Math.random()*(e-i+1))}function jC(i,e){return i+Math.random()*(e-i)}function ei(i){return i*(.5-Math.random())}function ti(i){i!==void 0&&(U8=i);let e=U8+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ci(i){return i*F3}function ii(i){return i*n3}function ri(i){return(i&i-1)===0&&i!==0}function Hi(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Vi(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ni(i,e,t,C,r){let H=Math.cos,V=Math.sin,n=H(t/2),o=V(t/2),a=H((e+C)/2),M=V((e+C)/2),l=H((e-C)/2),s=V((e-C)/2),L=H((C-e)/2),d=V((C-e)/2);switch(r){case"XYX":i.set(n*M,o*l,o*s,n*a);break;case"YZY":i.set(o*s,n*M,o*l,n*a);break;case"ZXZ":i.set(o*l,o*s,n*M,n*a);break;case"XZX":i.set(n*M,o*d,o*L,n*a);break;case"YXY":i.set(o*L,n*M,o*d,n*a);break;case"ZYZ":i.set(o*d,o*L,n*M,n*a);break;default:_1("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function u5(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function J1(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Y6={DEG2RAD:F3,RAD2DEG:n3,generateUUID:D5,clamp:D1,euclideanModulo:$6,mapLinear:XC,inverseLerp:qC,lerp:D3,damp:$C,pingpong:YC,smoothstep:KC,smootherstep:QC,randInt:JC,randFloat:jC,randFloatSpread:ei,seededRandom:ti,degToRad:Ci,radToDeg:ii,isPowerOfTwo:ri,ceilPowerOfTwo:Hi,floorPowerOfTwo:Vi,setQuaternionFromProperEuler:ni,normalize:J1,denormalize:u5},x1=class i{static{i.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,C=this.y,r=e.elements;return this.x=r[0]*t+r[3]*C+r[6],this.y=r[1]*t+r[4]*C+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=D1(this.x,e.x,t.x),this.y=D1(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=D1(this.x,e,t),this.y=D1(this.y,e,t),this}clampLength(e,t){let C=this.length();return this.divideScalar(C||1).multiplyScalar(D1(C,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let C=this.dot(e)/t;return Math.acos(D1(C,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,C=this.y-e.y;return t*t+C*C}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,C){return this.x=e.x+(t.x-e.x)*C,this.y=e.y+(t.y-e.y)*C,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let C=Math.cos(t),r=Math.sin(t),H=this.x-e.x,V=this.y-e.y;return this.x=H*C-V*r+e.x,this.y=H*r+V*C+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Q2=class{constructor(e=0,t=0,C=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=C,this._w=r}static slerpFlat(e,t,C,r,H,V,n){let o=C[r+0],a=C[r+1],M=C[r+2],l=C[r+3],s=H[V+0],L=H[V+1],d=H[V+2],A=H[V+3];if(l!==A||o!==s||a!==L||M!==d){let p=o*s+a*L+M*d+l*A;p<0&&(s=-s,L=-L,d=-d,A=-A,p=-p);let c=1-n;if(p<.9995){let x=Math.acos(p),g=Math.sin(x);c=Math.sin(c*x)/g,n=Math.sin(n*x)/g,o=o*c+s*n,a=a*c+L*n,M=M*c+d*n,l=l*c+A*n}else{o=o*c+s*n,a=a*c+L*n,M=M*c+d*n,l=l*c+A*n;let x=1/Math.sqrt(o*o+a*a+M*M+l*l);o*=x,a*=x,M*=x,l*=x}}e[t]=o,e[t+1]=a,e[t+2]=M,e[t+3]=l}static multiplyQuaternionsFlat(e,t,C,r,H,V){let n=C[r],o=C[r+1],a=C[r+2],M=C[r+3],l=H[V],s=H[V+1],L=H[V+2],d=H[V+3];return e[t]=n*d+M*l+o*L-a*s,e[t+1]=o*d+M*s+a*l-n*L,e[t+2]=a*d+M*L+n*s-o*l,e[t+3]=M*d-n*l-o*s-a*L,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,C,r){return this._x=e,this._y=t,this._z=C,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let C=e._x,r=e._y,H=e._z,V=e._order,n=Math.cos,o=Math.sin,a=n(C/2),M=n(r/2),l=n(H/2),s=o(C/2),L=o(r/2),d=o(H/2);switch(V){case"XYZ":this._x=s*M*l+a*L*d,this._y=a*L*l-s*M*d,this._z=a*M*d+s*L*l,this._w=a*M*l-s*L*d;break;case"YXZ":this._x=s*M*l+a*L*d,this._y=a*L*l-s*M*d,this._z=a*M*d-s*L*l,this._w=a*M*l+s*L*d;break;case"ZXY":this._x=s*M*l-a*L*d,this._y=a*L*l+s*M*d,this._z=a*M*d+s*L*l,this._w=a*M*l-s*L*d;break;case"ZYX":this._x=s*M*l-a*L*d,this._y=a*L*l+s*M*d,this._z=a*M*d-s*L*l,this._w=a*M*l+s*L*d;break;case"YZX":this._x=s*M*l+a*L*d,this._y=a*L*l+s*M*d,this._z=a*M*d-s*L*l,this._w=a*M*l-s*L*d;break;case"XZY":this._x=s*M*l-a*L*d,this._y=a*L*l-s*M*d,this._z=a*M*d+s*L*l,this._w=a*M*l+s*L*d;break;default:_1("Quaternion: .setFromEuler() encountered an unknown order: "+V)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let C=t/2,r=Math.sin(C);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(C),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,C=t[0],r=t[4],H=t[8],V=t[1],n=t[5],o=t[9],a=t[2],M=t[6],l=t[10],s=C+n+l;if(s>0){let L=.5/Math.sqrt(s+1);this._w=.25/L,this._x=(M-o)*L,this._y=(H-a)*L,this._z=(V-r)*L}else if(C>n&&C>l){let L=2*Math.sqrt(1+C-n-l);this._w=(M-o)/L,this._x=.25*L,this._y=(r+V)/L,this._z=(H+a)/L}else if(n>l){let L=2*Math.sqrt(1+n-C-l);this._w=(H-a)/L,this._x=(r+V)/L,this._y=.25*L,this._z=(o+M)/L}else{let L=2*Math.sqrt(1+l-C-n);this._w=(V-r)/L,this._x=(H+a)/L,this._y=(o+M)/L,this._z=.25*L}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let C=e.dot(t)+1;return C<1e-8?(C=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=C):(this._x=0,this._y=-e.z,this._z=e.y,this._w=C)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=C),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(D1(this.dot(e),-1,1)))}rotateTowards(e,t){let C=this.angleTo(e);if(C===0)return this;let r=Math.min(1,t/C);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let C=e._x,r=e._y,H=e._z,V=e._w,n=t._x,o=t._y,a=t._z,M=t._w;return this._x=C*M+V*n+r*a-H*o,this._y=r*M+V*o+H*n-C*a,this._z=H*M+V*a+C*o-r*n,this._w=V*M-C*n-r*o-H*a,this._onChangeCallback(),this}slerp(e,t){let C=e._x,r=e._y,H=e._z,V=e._w,n=this.dot(e);n<0&&(C=-C,r=-r,H=-H,V=-V,n=-n);let o=1-t;if(n<.9995){let a=Math.acos(n),M=Math.sin(a);o=Math.sin(o*a)/M,t=Math.sin(t*a)/M,this._x=this._x*o+C*t,this._y=this._y*o+r*t,this._z=this._z*o+H*t,this._w=this._w*o+V*t,this._onChangeCallback()}else this._x=this._x*o+C*t,this._y=this._y*o+r*t,this._z=this._z*o+H*t,this._w=this._w*o+V*t,this.normalize();return this}slerpQuaternions(e,t,C){return this.copy(e).slerp(t,C)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),C=Math.random(),r=Math.sqrt(1-C),H=Math.sqrt(C);return this.set(r*Math.sin(e),r*Math.cos(e),H*Math.sin(t),H*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},w=class i{static{i.prototype.isVector3=!0}constructor(e=0,t=0,C=0){this.x=e,this.y=t,this.z=C}set(e,t,C){return C===void 0&&(C=this.z),this.x=e,this.y=t,this.z=C,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(z8.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(z8.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,C=this.y,r=this.z,H=e.elements;return this.x=H[0]*t+H[3]*C+H[6]*r,this.y=H[1]*t+H[4]*C+H[7]*r,this.z=H[2]*t+H[5]*C+H[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,C=this.y,r=this.z,H=e.elements,V=1/(H[3]*t+H[7]*C+H[11]*r+H[15]);return this.x=(H[0]*t+H[4]*C+H[8]*r+H[12])*V,this.y=(H[1]*t+H[5]*C+H[9]*r+H[13])*V,this.z=(H[2]*t+H[6]*C+H[10]*r+H[14])*V,this}applyQuaternion(e){let t=this.x,C=this.y,r=this.z,H=e.x,V=e.y,n=e.z,o=e.w,a=2*(V*r-n*C),M=2*(n*t-H*r),l=2*(H*C-V*t);return this.x=t+o*a+V*l-n*M,this.y=C+o*M+n*a-H*l,this.z=r+o*l+H*M-V*a,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,C=this.y,r=this.z,H=e.elements;return this.x=H[0]*t+H[4]*C+H[8]*r,this.y=H[1]*t+H[5]*C+H[9]*r,this.z=H[2]*t+H[6]*C+H[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=D1(this.x,e.x,t.x),this.y=D1(this.y,e.y,t.y),this.z=D1(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=D1(this.x,e,t),this.y=D1(this.y,e,t),this.z=D1(this.z,e,t),this}clampLength(e,t){let C=this.length();return this.divideScalar(C||1).multiplyScalar(D1(C,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,C){return this.x=e.x+(t.x-e.x)*C,this.y=e.y+(t.y-e.y)*C,this.z=e.z+(t.z-e.z)*C,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let C=e.x,r=e.y,H=e.z,V=t.x,n=t.y,o=t.z;return this.x=r*o-H*n,this.y=H*V-C*o,this.z=C*n-r*V,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let C=e.dot(this)/t;return this.copy(e).multiplyScalar(C)}projectOnPlane(e){return K9.copy(this).projectOnVector(e),this.sub(K9)}reflect(e){return this.sub(K9.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let C=this.dot(e)/t;return Math.acos(D1(C,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,C=this.y-e.y,r=this.z-e.z;return t*t+C*C+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,C){let r=Math.sin(t)*e;return this.x=r*Math.sin(C),this.y=Math.cos(t)*e,this.z=r*Math.cos(C),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,C){return this.x=e*Math.sin(t),this.y=C,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),C=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=C,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,C=Math.sqrt(1-t*t);return this.x=C*Math.cos(e),this.y=t,this.z=C*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},K9=new w,z8=new Q2,R1=class i{static{i.prototype.isMatrix3=!0}constructor(e,t,C,r,H,V,n,o,a){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,C,r,H,V,n,o,a)}set(e,t,C,r,H,V,n,o,a){let M=this.elements;return M[0]=e,M[1]=r,M[2]=n,M[3]=t,M[4]=H,M[5]=o,M[6]=C,M[7]=V,M[8]=a,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,C=e.elements;return t[0]=C[0],t[1]=C[1],t[2]=C[2],t[3]=C[3],t[4]=C[4],t[5]=C[5],t[6]=C[6],t[7]=C[7],t[8]=C[8],this}extractBasis(e,t,C){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),C.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let C=e.elements,r=t.elements,H=this.elements,V=C[0],n=C[3],o=C[6],a=C[1],M=C[4],l=C[7],s=C[2],L=C[5],d=C[8],A=r[0],p=r[3],c=r[6],x=r[1],g=r[4],m=r[7],Z=r[2],v=r[5],_=r[8];return H[0]=V*A+n*x+o*Z,H[3]=V*p+n*g+o*v,H[6]=V*c+n*m+o*_,H[1]=a*A+M*x+l*Z,H[4]=a*p+M*g+l*v,H[7]=a*c+M*m+l*_,H[2]=s*A+L*x+d*Z,H[5]=s*p+L*g+d*v,H[8]=s*c+L*m+d*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],C=e[1],r=e[2],H=e[3],V=e[4],n=e[5],o=e[6],a=e[7],M=e[8];return t*V*M-t*n*a-C*H*M+C*n*o+r*H*a-r*V*o}invert(){let e=this.elements,t=e[0],C=e[1],r=e[2],H=e[3],V=e[4],n=e[5],o=e[6],a=e[7],M=e[8],l=M*V-n*a,s=n*o-M*H,L=a*H-V*o,d=t*l+C*s+r*L;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let A=1/d;return e[0]=l*A,e[1]=(r*a-M*C)*A,e[2]=(n*C-r*V)*A,e[3]=s*A,e[4]=(M*t-r*o)*A,e[5]=(r*H-n*t)*A,e[6]=L*A,e[7]=(C*o-a*t)*A,e[8]=(V*t-C*H)*A,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,C,r,H,V,n){let o=Math.cos(H),a=Math.sin(H);return this.set(C*o,C*a,-C*(o*V+a*n)+V+e,-r*a,r*o,-r*(-a*V+o*n)+n+t,0,0,1),this}scale(e,t){return _0("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Q9.makeScale(e,t)),this}rotate(e){return _0("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Q9.makeRotation(-e)),this}translate(e,t){return _0("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Q9.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),C=Math.sin(e);return this.set(t,-C,0,C,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,C=e.elements;for(let r=0;r<9;r++)if(t[r]!==C[r])return!1;return!0}fromArray(e,t=0){for(let C=0;C<9;C++)this.elements[C]=e[C+t];return this}toArray(e=[],t=0){let C=this.elements;return e[t]=C[0],e[t+1]=C[1],e[t+2]=C[2],e[t+3]=C[3],e[t+4]=C[4],e[t+5]=C[5],e[t+6]=C[6],e[t+7]=C[7],e[t+8]=C[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Q9=new R1,G8=new R1().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),W8=new R1().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function oi(){let i={enabled:!0,workingColorSpace:U3,spaces:{},convert:function(r,H,V){return this.enabled===!1||H===V||!H||!V||(this.spaces[H].transfer===K1&&(r.r=N5(r.r),r.g=N5(r.g),r.b=N5(r.b)),this.spaces[H].primaries!==this.spaces[V].primaries&&(r.applyMatrix3(this.spaces[H].toXYZ),r.applyMatrix3(this.spaces[V].fromXYZ)),this.spaces[V].transfer===K1&&(r.r=i3(r.r),r.g=i3(r.g),r.b=i3(r.b))),r},workingToColorSpace:function(r,H){return this.convert(r,this.workingColorSpace,H)},colorSpaceToWorking:function(r,H){return this.convert(r,H,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===q5?z3:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,H=this.workingColorSpace){return r.fromArray(this.spaces[H].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,H,V){return r.copy(this.spaces[H].toXYZ).multiply(this.spaces[V].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,H){return _0("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,H)},toWorkingColorSpace:function(r,H){return _0("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,H)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],C=[.3127,.329];return i.define({[U3]:{primaries:e,whitePoint:C,transfer:z3,toXYZ:G8,fromXYZ:W8,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:N2},outputColorSpaceConfig:{drawingBufferColorSpace:N2}},[N2]:{primaries:e,whitePoint:C,transfer:K1,toXYZ:G8,fromXYZ:W8,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:N2}}}),i}var U1=oi();function N5(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function i3(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var D0,m4=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let C;if(e instanceof HTMLCanvasElement)C=e;else{D0===void 0&&(D0=G3("canvas")),D0.width=e.width,D0.height=e.height;let r=D0.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),C=D0}return C.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=G3("canvas");t.width=e.width,t.height=e.height;let C=t.getContext("2d");C.drawImage(e,0,0,e.width,e.height);let r=C.getImageData(0,0,e.width,e.height),H=r.data;for(let V=0;V<H.length;V++)H[V]=N5(H[V]/255)*255;return C.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let C=0;C<t.length;C++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[C]=Math.floor(N5(t[C]/255)*255):t[C]=N5(t[C]);return{data:t,width:e.width,height:e.height}}else return _1("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ai=0,o3=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ai++}),this.uuid=D5(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let C={uuid:this.uuid,url:""},r=this.data;if(r!==null){let H;if(Array.isArray(r)){H=[];for(let V=0,n=r.length;V<n;V++)r[V].isDataTexture?H.push(J9(r[V].image)):H.push(J9(r[V]))}else H=J9(r);C.url=H}return t||(e.images[this.uuid]=C),C}};function J9(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?m4.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(_1("Texture: Unable to serialize Texture."),{})}var Li=0,j9=new w,U2=class i extends A5{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,C=y5,r=y5,H=v2,V=d0,n=a5,o=W2,a=i.DEFAULT_ANISOTROPY,M=q5){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Li++}),this.uuid=D5(),this.name="",this.source=new o3(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=C,this.wrapT=r,this.magFilter=H,this.minFilter=V,this.anisotropy=a,this.format=n,this.internalFormat=null,this.type=o,this.offset=new x1(0,0),this.repeat=new x1(1,1),this.center=new x1(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new R1,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=M,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(j9).x}get height(){return this.source.getSize(j9).y}get depth(){return this.source.getSize(j9).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let C=e[t];if(C===void 0){_1(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){_1(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&C&&r.isVector2&&C.isVector2||r&&C&&r.isVector3&&C.isVector3||r&&C&&r.isMatrix3&&C.isMatrix3?r.copy(C):this[t]=C}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let C={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(C.userData=this.userData),t||(e.textures[this.uuid]=C),C}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==D6)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case r3:e.x=e.x-Math.floor(e.x);break;case y5:e.x=e.x<0?0:1;break;case u4:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case r3:e.y=e.y-Math.floor(e.y);break;case y5:e.y=e.y<0?0:1;break;case u4:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};U2.DEFAULT_IMAGE=null;U2.DEFAULT_MAPPING=D6;U2.DEFAULT_ANISOTROPY=1;var V2=class i{static{i.prototype.isVector4=!0}constructor(e=0,t=0,C=0,r=1){this.x=e,this.y=t,this.z=C,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,C,r){return this.x=e,this.y=t,this.z=C,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,C=this.y,r=this.z,H=this.w,V=e.elements;return this.x=V[0]*t+V[4]*C+V[8]*r+V[12]*H,this.y=V[1]*t+V[5]*C+V[9]*r+V[13]*H,this.z=V[2]*t+V[6]*C+V[10]*r+V[14]*H,this.w=V[3]*t+V[7]*C+V[11]*r+V[15]*H,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,C,r,H,o=e.elements,a=o[0],M=o[4],l=o[8],s=o[1],L=o[5],d=o[9],A=o[2],p=o[6],c=o[10];if(Math.abs(M-s)<.01&&Math.abs(l-A)<.01&&Math.abs(d-p)<.01){if(Math.abs(M+s)<.1&&Math.abs(l+A)<.1&&Math.abs(d+p)<.1&&Math.abs(a+L+c-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let g=(a+1)/2,m=(L+1)/2,Z=(c+1)/2,v=(M+s)/4,_=(l+A)/4,h=(d+p)/4;return g>m&&g>Z?g<.01?(C=0,r=.707106781,H=.707106781):(C=Math.sqrt(g),r=v/C,H=_/C):m>Z?m<.01?(C=.707106781,r=0,H=.707106781):(r=Math.sqrt(m),C=v/r,H=h/r):Z<.01?(C=.707106781,r=.707106781,H=0):(H=Math.sqrt(Z),C=_/H,r=h/H),this.set(C,r,H,t),this}let x=Math.sqrt((p-d)*(p-d)+(l-A)*(l-A)+(s-M)*(s-M));return Math.abs(x)<.001&&(x=1),this.x=(p-d)/x,this.y=(l-A)/x,this.z=(s-M)/x,this.w=Math.acos((a+L+c-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=D1(this.x,e.x,t.x),this.y=D1(this.y,e.y,t.y),this.z=D1(this.z,e.z,t.z),this.w=D1(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=D1(this.x,e,t),this.y=D1(this.y,e,t),this.z=D1(this.z,e,t),this.w=D1(this.w,e,t),this}clampLength(e,t){let C=this.length();return this.divideScalar(C||1).multiplyScalar(D1(C,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,C){return this.x=e.x+(t.x-e.x)*C,this.y=e.y+(t.y-e.y)*C,this.z=e.z+(t.z-e.z)*C,this.w=e.w+(t.w-e.w)*C,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},f4=class extends A5{constructor(e=1,t=1,C={}){super(),C=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:v2,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},C),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=C.depth,this.scissor=new V2(0,0,e,t),this.scissorTest=!1,this.viewport=new V2(0,0,e,t),this.textures=[];let r={width:e,height:t,depth:C.depth},H=new U2(r),V=C.count;for(let n=0;n<V;n++)this.textures[n]=H.clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;this._setTextureOptions(C),this.depthBuffer=C.depthBuffer,this.stencilBuffer=C.stencilBuffer,this.resolveDepthBuffer=C.resolveDepthBuffer,this.resolveStencilBuffer=C.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=C.depthTexture,this.samples=C.samples,this.multiview=C.multiview,this.useArrayDepthTexture=C.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:v2,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let C=0;C<this.textures.length;C++)this.textures[C].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,C=1){if(this.width!==e||this.height!==t||this.depth!==C){this.width=e,this.height=t,this.depth=C;for(let r=0,H=this.textures.length;r<H;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=C,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,C=e.textures.length;t<C;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new o3(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},J2=class extends f4{constructor(e=1,t=1,C={}){super(e,t,C),this.isWebGLRenderTarget=!0}},X3=class extends U2{constructor(e=null,t=1,C=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:C,depth:r},this.magFilter=T2,this.minFilter=T2,this.wrapR=y5,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var x4=class extends U2{constructor(e=null,t=1,C=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:C,depth:r},this.magFilter=T2,this.minFilter=T2,this.wrapR=y5,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var W1=class i{static{i.prototype.isMatrix4=!0}constructor(e,t,C,r,H,V,n,o,a,M,l,s,L,d,A,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,C,r,H,V,n,o,a,M,l,s,L,d,A,p)}set(e,t,C,r,H,V,n,o,a,M,l,s,L,d,A,p){let c=this.elements;return c[0]=e,c[4]=t,c[8]=C,c[12]=r,c[1]=H,c[5]=V,c[9]=n,c[13]=o,c[2]=a,c[6]=M,c[10]=l,c[14]=s,c[3]=L,c[7]=d,c[11]=A,c[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,C=e.elements;return t[0]=C[0],t[1]=C[1],t[2]=C[2],t[3]=C[3],t[4]=C[4],t[5]=C[5],t[6]=C[6],t[7]=C[7],t[8]=C[8],t[9]=C[9],t[10]=C[10],t[11]=C[11],t[12]=C[12],t[13]=C[13],t[14]=C[14],t[15]=C[15],this}copyPosition(e){let t=this.elements,C=e.elements;return t[12]=C[12],t[13]=C[13],t[14]=C[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,C){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),C.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),C.setFromMatrixColumn(this,2),this)}makeBasis(e,t,C){return this.set(e.x,t.x,C.x,0,e.y,t.y,C.y,0,e.z,t.z,C.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,C=e.elements,r=1/N0.setFromMatrixColumn(e,0).length(),H=1/N0.setFromMatrixColumn(e,1).length(),V=1/N0.setFromMatrixColumn(e,2).length();return t[0]=C[0]*r,t[1]=C[1]*r,t[2]=C[2]*r,t[3]=0,t[4]=C[4]*H,t[5]=C[5]*H,t[6]=C[6]*H,t[7]=0,t[8]=C[8]*V,t[9]=C[9]*V,t[10]=C[10]*V,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,C=e.x,r=e.y,H=e.z,V=Math.cos(C),n=Math.sin(C),o=Math.cos(r),a=Math.sin(r),M=Math.cos(H),l=Math.sin(H);if(e.order==="XYZ"){let s=V*M,L=V*l,d=n*M,A=n*l;t[0]=o*M,t[4]=-o*l,t[8]=a,t[1]=L+d*a,t[5]=s-A*a,t[9]=-n*o,t[2]=A-s*a,t[6]=d+L*a,t[10]=V*o}else if(e.order==="YXZ"){let s=o*M,L=o*l,d=a*M,A=a*l;t[0]=s+A*n,t[4]=d*n-L,t[8]=V*a,t[1]=V*l,t[5]=V*M,t[9]=-n,t[2]=L*n-d,t[6]=A+s*n,t[10]=V*o}else if(e.order==="ZXY"){let s=o*M,L=o*l,d=a*M,A=a*l;t[0]=s-A*n,t[4]=-V*l,t[8]=d+L*n,t[1]=L+d*n,t[5]=V*M,t[9]=A-s*n,t[2]=-V*a,t[6]=n,t[10]=V*o}else if(e.order==="ZYX"){let s=V*M,L=V*l,d=n*M,A=n*l;t[0]=o*M,t[4]=d*a-L,t[8]=s*a+A,t[1]=o*l,t[5]=A*a+s,t[9]=L*a-d,t[2]=-a,t[6]=n*o,t[10]=V*o}else if(e.order==="YZX"){let s=V*o,L=V*a,d=n*o,A=n*a;t[0]=o*M,t[4]=A-s*l,t[8]=d*l+L,t[1]=l,t[5]=V*M,t[9]=-n*M,t[2]=-a*M,t[6]=L*l+d,t[10]=s-A*l}else if(e.order==="XZY"){let s=V*o,L=V*a,d=n*o,A=n*a;t[0]=o*M,t[4]=-l,t[8]=a*M,t[1]=s*l+A,t[5]=V*M,t[9]=L*l-d,t[2]=d*l-L,t[6]=n*M,t[10]=A*l+s}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(si,e,Mi)}lookAt(e,t,C){let r=this.elements;return Y2.subVectors(e,t),Y2.lengthSq()===0&&(Y2.z=1),Y2.normalize(),j5.crossVectors(C,Y2),j5.lengthSq()===0&&(Math.abs(C.z)===1?Y2.x+=1e-4:Y2.z+=1e-4,Y2.normalize(),j5.crossVectors(C,Y2)),j5.normalize(),P7.crossVectors(Y2,j5),r[0]=j5.x,r[4]=P7.x,r[8]=Y2.x,r[1]=j5.y,r[5]=P7.y,r[9]=Y2.y,r[2]=j5.z,r[6]=P7.z,r[10]=Y2.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let C=e.elements,r=t.elements,H=this.elements,V=C[0],n=C[4],o=C[8],a=C[12],M=C[1],l=C[5],s=C[9],L=C[13],d=C[2],A=C[6],p=C[10],c=C[14],x=C[3],g=C[7],m=C[11],Z=C[15],v=r[0],_=r[4],h=r[8],S=r[12],b=r[1],T=r[5],R=r[9],G=r[13],X=r[2],I=r[6],z=r[10],U=r[14],j=r[3],t1=r[7],M1=r[11],p1=r[15];return H[0]=V*v+n*b+o*X+a*j,H[4]=V*_+n*T+o*I+a*t1,H[8]=V*h+n*R+o*z+a*M1,H[12]=V*S+n*G+o*U+a*p1,H[1]=M*v+l*b+s*X+L*j,H[5]=M*_+l*T+s*I+L*t1,H[9]=M*h+l*R+s*z+L*M1,H[13]=M*S+l*G+s*U+L*p1,H[2]=d*v+A*b+p*X+c*j,H[6]=d*_+A*T+p*I+c*t1,H[10]=d*h+A*R+p*z+c*M1,H[14]=d*S+A*G+p*U+c*p1,H[3]=x*v+g*b+m*X+Z*j,H[7]=x*_+g*T+m*I+Z*t1,H[11]=x*h+g*R+m*z+Z*M1,H[15]=x*S+g*G+m*U+Z*p1,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],C=e[4],r=e[8],H=e[12],V=e[1],n=e[5],o=e[9],a=e[13],M=e[2],l=e[6],s=e[10],L=e[14],d=e[3],A=e[7],p=e[11],c=e[15],x=o*L-a*s,g=n*L-a*l,m=n*s-o*l,Z=V*L-a*M,v=V*s-o*M,_=V*l-n*M;return t*(A*x-p*g+c*m)-C*(d*x-p*Z+c*v)+r*(d*g-A*Z+c*_)-H*(d*m-A*v+p*_)}determinantAffine(){let e=this.elements,t=e[0],C=e[4],r=e[8],H=e[1],V=e[5],n=e[9],o=e[2],a=e[6],M=e[10];return t*(V*M-n*a)-C*(H*M-n*o)+r*(H*a-V*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,C){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=C),this}invert(){let e=this.elements,t=e[0],C=e[1],r=e[2],H=e[3],V=e[4],n=e[5],o=e[6],a=e[7],M=e[8],l=e[9],s=e[10],L=e[11],d=e[12],A=e[13],p=e[14],c=e[15],x=t*n-C*V,g=t*o-r*V,m=t*a-H*V,Z=C*o-r*n,v=C*a-H*n,_=r*a-H*o,h=M*A-l*d,S=M*p-s*d,b=M*c-L*d,T=l*p-s*A,R=l*c-L*A,G=s*c-L*p,X=x*G-g*R+m*T+Z*b-v*S+_*h;if(X===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/X;return e[0]=(n*G-o*R+a*T)*I,e[1]=(r*R-C*G-H*T)*I,e[2]=(A*_-p*v+c*Z)*I,e[3]=(s*v-l*_-L*Z)*I,e[4]=(o*b-V*G-a*S)*I,e[5]=(t*G-r*b+H*S)*I,e[6]=(p*m-d*_-c*g)*I,e[7]=(M*_-s*m+L*g)*I,e[8]=(V*R-n*b+a*h)*I,e[9]=(C*b-t*R-H*h)*I,e[10]=(d*v-A*m+c*x)*I,e[11]=(l*m-M*v-L*x)*I,e[12]=(n*S-V*T-o*h)*I,e[13]=(t*T-C*S+r*h)*I,e[14]=(A*g-d*Z-p*x)*I,e[15]=(M*Z-l*g+s*x)*I,this}scale(e){let t=this.elements,C=e.x,r=e.y,H=e.z;return t[0]*=C,t[4]*=r,t[8]*=H,t[1]*=C,t[5]*=r,t[9]*=H,t[2]*=C,t[6]*=r,t[10]*=H,t[3]*=C,t[7]*=r,t[11]*=H,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],C=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,C,r))}makeTranslation(e,t,C){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,C,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),C=Math.sin(e);return this.set(1,0,0,0,0,t,-C,0,0,C,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),C=Math.sin(e);return this.set(t,0,C,0,0,1,0,0,-C,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),C=Math.sin(e);return this.set(t,-C,0,0,C,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let C=Math.cos(t),r=Math.sin(t),H=1-C,V=e.x,n=e.y,o=e.z,a=H*V,M=H*n;return this.set(a*V+C,a*n-r*o,a*o+r*n,0,a*n+r*o,M*n+C,M*o-r*V,0,a*o-r*n,M*o+r*V,H*o*o+C,0,0,0,0,1),this}makeScale(e,t,C){return this.set(e,0,0,0,0,t,0,0,0,0,C,0,0,0,0,1),this}makeShear(e,t,C,r,H,V){return this.set(1,C,H,0,e,1,V,0,t,r,1,0,0,0,0,1),this}compose(e,t,C){let r=this.elements,H=t._x,V=t._y,n=t._z,o=t._w,a=H+H,M=V+V,l=n+n,s=H*a,L=H*M,d=H*l,A=V*M,p=V*l,c=n*l,x=o*a,g=o*M,m=o*l,Z=C.x,v=C.y,_=C.z;return r[0]=(1-(A+c))*Z,r[1]=(L+m)*Z,r[2]=(d-g)*Z,r[3]=0,r[4]=(L-m)*v,r[5]=(1-(s+c))*v,r[6]=(p+x)*v,r[7]=0,r[8]=(d+g)*_,r[9]=(p-x)*_,r[10]=(1-(s+A))*_,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,C){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let H=this.determinantAffine();if(H===0)return C.set(1,1,1),t.identity(),this;let V=N0.set(r[0],r[1],r[2]).length(),n=N0.set(r[4],r[5],r[6]).length(),o=N0.set(r[8],r[9],r[10]).length();H<0&&(V=-V),d5.copy(this);let a=1/V,M=1/n,l=1/o;return d5.elements[0]*=a,d5.elements[1]*=a,d5.elements[2]*=a,d5.elements[4]*=M,d5.elements[5]*=M,d5.elements[6]*=M,d5.elements[8]*=l,d5.elements[9]*=l,d5.elements[10]*=l,t.setFromRotationMatrix(d5),C.x=V,C.y=n,C.z=o,this}makePerspective(e,t,C,r,H,V,n=h5,o=!1){let a=this.elements,M=2*H/(t-e),l=2*H/(C-r),s=(t+e)/(t-e),L=(C+r)/(C-r),d,A;if(o)d=H/(V-H),A=V*H/(V-H);else if(n===h5)d=-(V+H)/(V-H),A=-2*V*H/(V-H);else if(n===H3)d=-V/(V-H),A=-V*H/(V-H);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+n);return a[0]=M,a[4]=0,a[8]=s,a[12]=0,a[1]=0,a[5]=l,a[9]=L,a[13]=0,a[2]=0,a[6]=0,a[10]=d,a[14]=A,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(e,t,C,r,H,V,n=h5,o=!1){let a=this.elements,M=2/(t-e),l=2/(C-r),s=-(t+e)/(t-e),L=-(C+r)/(C-r),d,A;if(o)d=1/(V-H),A=V/(V-H);else if(n===h5)d=-2/(V-H),A=-(V+H)/(V-H);else if(n===H3)d=-1/(V-H),A=-H/(V-H);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+n);return a[0]=M,a[4]=0,a[8]=0,a[12]=s,a[1]=0,a[5]=l,a[9]=0,a[13]=L,a[2]=0,a[6]=0,a[10]=d,a[14]=A,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(e){let t=this.elements,C=e.elements;for(let r=0;r<16;r++)if(t[r]!==C[r])return!1;return!0}fromArray(e,t=0){for(let C=0;C<16;C++)this.elements[C]=e[C+t];return this}toArray(e=[],t=0){let C=this.elements;return e[t]=C[0],e[t+1]=C[1],e[t+2]=C[2],e[t+3]=C[3],e[t+4]=C[4],e[t+5]=C[5],e[t+6]=C[6],e[t+7]=C[7],e[t+8]=C[8],e[t+9]=C[9],e[t+10]=C[10],e[t+11]=C[11],e[t+12]=C[12],e[t+13]=C[13],e[t+14]=C[14],e[t+15]=C[15],e}},N0=new w,d5=new W1,si=new w(0,0,0),Mi=new w(1,1,1),j5=new w,P7=new w,Y2=new w,X8=new W1,q8=new Q2,G5=class i{constructor(e=0,t=0,C=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=C,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,C,r=this._order){return this._x=e,this._y=t,this._z=C,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,C=!0){let r=e.elements,H=r[0],V=r[4],n=r[8],o=r[1],a=r[5],M=r[9],l=r[2],s=r[6],L=r[10];switch(t){case"XYZ":this._y=Math.asin(D1(n,-1,1)),Math.abs(n)<.9999999?(this._x=Math.atan2(-M,L),this._z=Math.atan2(-V,H)):(this._x=Math.atan2(s,a),this._z=0);break;case"YXZ":this._x=Math.asin(-D1(M,-1,1)),Math.abs(M)<.9999999?(this._y=Math.atan2(n,L),this._z=Math.atan2(o,a)):(this._y=Math.atan2(-l,H),this._z=0);break;case"ZXY":this._x=Math.asin(D1(s,-1,1)),Math.abs(s)<.9999999?(this._y=Math.atan2(-l,L),this._z=Math.atan2(-V,a)):(this._y=0,this._z=Math.atan2(o,H));break;case"ZYX":this._y=Math.asin(-D1(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(s,L),this._z=Math.atan2(o,H)):(this._x=0,this._z=Math.atan2(-V,a));break;case"YZX":this._z=Math.asin(D1(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-M,a),this._y=Math.atan2(-l,H)):(this._x=0,this._y=Math.atan2(n,L));break;case"XZY":this._z=Math.asin(-D1(V,-1,1)),Math.abs(V)<.9999999?(this._x=Math.atan2(s,a),this._y=Math.atan2(n,H)):(this._x=Math.atan2(-M,L),this._y=0);break;default:_1("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,C===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,C){return X8.makeRotationFromQuaternion(e),this.setFromRotationMatrix(X8,t,C)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return q8.setFromEuler(this),this.setFromQuaternion(q8,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};G5.DEFAULT_ORDER="XYZ";var a3=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},li=0,$8=new w,U0=new Q2,R5=new W1,B7=new w,w3=new w,di=new w,ci=new Q2,Y8=new w(1,0,0),K8=new w(0,1,0),Q8=new w(0,0,1),J8={type:"added"},pi={type:"removed"},z0={type:"childadded",child:null},e6={type:"childremoved",child:null},O2=class i extends A5{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:li++}),this.uuid=D5(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new w,t=new G5,C=new Q2,r=new w(1,1,1);function H(){C.setFromEuler(t,!1)}function V(){t.setFromQuaternion(C,void 0,!1)}t._onChange(H),C._onChange(V),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:C},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new W1},normalMatrix:{value:new R1}}),this.matrix=new W1,this.matrixWorld=new W1,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new a3,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return U0.setFromAxisAngle(e,t),this.quaternion.multiply(U0),this}rotateOnWorldAxis(e,t){return U0.setFromAxisAngle(e,t),this.quaternion.premultiply(U0),this}rotateX(e){return this.rotateOnAxis(Y8,e)}rotateY(e){return this.rotateOnAxis(K8,e)}rotateZ(e){return this.rotateOnAxis(Q8,e)}translateOnAxis(e,t){return $8.copy(e).applyQuaternion(this.quaternion),this.position.add($8.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Y8,e)}translateY(e){return this.translateOnAxis(K8,e)}translateZ(e){return this.translateOnAxis(Q8,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(R5.copy(this.matrixWorld).invert())}lookAt(e,t,C){e.isVector3?B7.copy(e):B7.set(e,t,C);let r=this.parent;this.updateWorldMatrix(!0,!1),w3.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?R5.lookAt(w3,B7,this.up):R5.lookAt(B7,w3,this.up),this.quaternion.setFromRotationMatrix(R5),r&&(R5.extractRotation(r.matrixWorld),U0.setFromRotationMatrix(R5),this.quaternion.premultiply(U0.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(b1("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(J8),z0.child=e,this.dispatchEvent(z0),z0.child=null):b1("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let C=0;C<arguments.length;C++)this.remove(arguments[C]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(pi),e6.child=e,this.dispatchEvent(e6),e6.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),R5.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),R5.multiply(e.parent.matrixWorld)),e.applyMatrix4(R5),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(J8),z0.child=e,this.dispatchEvent(z0),z0.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let C=0,r=this.children.length;C<r;C++){let V=this.children[C].getObjectByProperty(e,t);if(V!==void 0)return V}}getObjectsByProperty(e,t,C=[]){this[e]===t&&C.push(this);let r=this.children;for(let H=0,V=r.length;H<V;H++)r[H].getObjectsByProperty(e,t,C);return C}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(w3,e,di),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(w3,ci,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let C=0,r=t.length;C<r;C++)t[C].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let C=0,r=t.length;C<r;C++)t[C].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,C=e.y,r=e.z,H=this.matrix.elements;H[12]+=t-H[0]*t-H[4]*C-H[8]*r,H[13]+=C-H[1]*t-H[5]*C-H[9]*r,H[14]+=r-H[2]*t-H[6]*C-H[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let C=0,r=t.length;C<r;C++)t[C].updateMatrixWorld(e)}updateWorldMatrix(e,t,C=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||C)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,C=!0),t===!0){let H=this.children;for(let V=0,n=H.length;V<n;V++)H[V].updateWorldMatrix(!1,!0,C)}}toJSON(e){let t=e===void 0||typeof e=="string",C={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},C.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),this.static!==!1&&(r.static=this.static),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(n=>({...n,boundingBox:n.boundingBox?n.boundingBox.toJSON():void 0,boundingSphere:n.boundingSphere?n.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(n=>({...n})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function H(n,o){return n[o.uuid]===void 0&&(n[o.uuid]=o.toJSON(e)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=H(e.geometries,this.geometry);let n=this.geometry.parameters;if(n!==void 0&&n.shapes!==void 0){let o=n.shapes;if(Array.isArray(o))for(let a=0,M=o.length;a<M;a++){let l=o[a];H(e.shapes,l)}else H(e.shapes,o)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(H(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let n=[];for(let o=0,a=this.material.length;o<a;o++)n.push(H(e.materials,this.material[o]));r.material=n}else r.material=H(e.materials,this.material);if(this.children.length>0){r.children=[];for(let n=0;n<this.children.length;n++)r.children.push(this.children[n].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let n=0;n<this.animations.length;n++){let o=this.animations[n];r.animations.push(H(e.animations,o))}}if(t){let n=V(e.geometries),o=V(e.materials),a=V(e.textures),M=V(e.images),l=V(e.shapes),s=V(e.skeletons),L=V(e.animations),d=V(e.nodes);n.length>0&&(C.geometries=n),o.length>0&&(C.materials=o),a.length>0&&(C.textures=a),M.length>0&&(C.images=M),l.length>0&&(C.shapes=l),s.length>0&&(C.skeletons=s),L.length>0&&(C.animations=L),d.length>0&&(C.nodes=d)}return C.object=r,C;function V(n){let o=[];for(let a in n){let M=n[a];delete M.metadata,o.push(M)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let C=0;C<e.children.length;C++){let r=e.children[C];this.add(r.clone())}return this}};O2.DEFAULT_UP=new w(0,1,0);O2.DEFAULT_MATRIX_AUTO_UPDATE=!0;O2.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var H5=class extends O2{constructor(){super(),this.isGroup=!0,this.type="Group"}},ui={type:"move"},L3=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new H5,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new H5,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new H5,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let C of e.hand.values())this._getHandJoint(t,C)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,C){let r=null,H=null,V=null,n=this._targetRay,o=this._grip,a=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(a&&e.hand){V=!0;for(let A of e.hand.values()){let p=t.getJointPose(A,C),c=this._getHandJoint(a,A);p!==null&&(c.matrix.fromArray(p.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,c.jointRadius=p.radius),c.visible=p!==null}let M=a.joints["index-finger-tip"],l=a.joints["thumb-tip"],s=M.position.distanceTo(l.position),L=.02,d=.005;a.inputState.pinching&&s>L+d?(a.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!a.inputState.pinching&&s<=L-d&&(a.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(H=t.getPose(e.gripSpace,C),H!==null&&(o.matrix.fromArray(H.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,H.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(H.linearVelocity)):o.hasLinearVelocity=!1,H.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(H.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));n!==null&&(r=t.getPose(e.targetRaySpace,C),r===null&&H!==null&&(r=H),r!==null&&(n.matrix.fromArray(r.transform.matrix),n.matrix.decompose(n.position,n.rotation,n.scale),n.matrixWorldNeedsUpdate=!0,r.linearVelocity?(n.hasLinearVelocity=!0,n.linearVelocity.copy(r.linearVelocity)):n.hasLinearVelocity=!1,r.angularVelocity?(n.hasAngularVelocity=!0,n.angularVelocity.copy(r.angularVelocity)):n.hasAngularVelocity=!1,this.dispatchEvent(ui)))}return n!==null&&(n.visible=r!==null),o!==null&&(o.visible=H!==null),a!==null&&(a.visible=V!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let C=new H5;C.matrixAutoUpdate=!1,C.visible=!1,e.joints[t.jointName]=C,e.add(C)}return e.joints[t.jointName]}},Je={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},e0={h:0,s:0,l:0},I7={h:0,s:0,l:0};function t6(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var O1=class{constructor(e,t,C){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,C)}set(e,t,C){if(t===void 0&&C===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,C);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=N2){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,U1.colorSpaceToWorking(this,t),this}setRGB(e,t,C,r=U1.workingColorSpace){return this.r=e,this.g=t,this.b=C,U1.colorSpaceToWorking(this,r),this}setHSL(e,t,C,r=U1.workingColorSpace){if(e=$6(e,1),t=D1(t,0,1),C=D1(C,0,1),t===0)this.r=this.g=this.b=C;else{let H=C<=.5?C*(1+t):C+t-C*t,V=2*C-H;this.r=t6(V,H,e+1/3),this.g=t6(V,H,e),this.b=t6(V,H,e-1/3)}return U1.colorSpaceToWorking(this,r),this}setStyle(e,t=N2){function C(H){H!==void 0&&parseFloat(H)<1&&_1("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let H,V=r[1],n=r[2];switch(V){case"rgb":case"rgba":if(H=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(n))return C(H[4]),this.setRGB(Math.min(255,parseInt(H[1],10))/255,Math.min(255,parseInt(H[2],10))/255,Math.min(255,parseInt(H[3],10))/255,t);if(H=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(n))return C(H[4]),this.setRGB(Math.min(100,parseInt(H[1],10))/100,Math.min(100,parseInt(H[2],10))/100,Math.min(100,parseInt(H[3],10))/100,t);break;case"hsl":case"hsla":if(H=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(n))return C(H[4]),this.setHSL(parseFloat(H[1])/360,parseFloat(H[2])/100,parseFloat(H[3])/100,t);break;default:_1("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let H=r[1],V=H.length;if(V===3)return this.setRGB(parseInt(H.charAt(0),16)/15,parseInt(H.charAt(1),16)/15,parseInt(H.charAt(2),16)/15,t);if(V===6)return this.setHex(parseInt(H,16),t);_1("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=N2){let C=Je[e.toLowerCase()];return C!==void 0?this.setHex(C,t):_1("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=N5(e.r),this.g=N5(e.g),this.b=N5(e.b),this}copyLinearToSRGB(e){return this.r=i3(e.r),this.g=i3(e.g),this.b=i3(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=N2){return U1.workingToColorSpace(B2.copy(this),e),Math.round(D1(B2.r*255,0,255))*65536+Math.round(D1(B2.g*255,0,255))*256+Math.round(D1(B2.b*255,0,255))}getHexString(e=N2){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=U1.workingColorSpace){U1.workingToColorSpace(B2.copy(this),t);let C=B2.r,r=B2.g,H=B2.b,V=Math.max(C,r,H),n=Math.min(C,r,H),o,a,M=(n+V)/2;if(n===V)o=0,a=0;else{let l=V-n;switch(a=M<=.5?l/(V+n):l/(2-V-n),V){case C:o=(r-H)/l+(r<H?6:0);break;case r:o=(H-C)/l+2;break;case H:o=(C-r)/l+4;break}o/=6}return e.h=o,e.s=a,e.l=M,e}getRGB(e,t=U1.workingColorSpace){return U1.workingToColorSpace(B2.copy(this),t),e.r=B2.r,e.g=B2.g,e.b=B2.b,e}getStyle(e=N2){U1.workingToColorSpace(B2.copy(this),e);let t=B2.r,C=B2.g,r=B2.b;return e!==N2?`color(${e} ${t.toFixed(3)} ${C.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(C*255)},${Math.round(r*255)})`}offsetHSL(e,t,C){return this.getHSL(e0),this.setHSL(e0.h+e,e0.s+t,e0.l+C)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,C){return this.r=e.r+(t.r-e.r)*C,this.g=e.g+(t.g-e.g)*C,this.b=e.b+(t.b-e.b)*C,this}lerpHSL(e,t){this.getHSL(e0),e.getHSL(I7);let C=D3(e0.h,I7.h,t),r=D3(e0.s,I7.s,t),H=D3(e0.l,I7.l,t);return this.setHSL(C,r,H),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,C=this.g,r=this.b,H=e.elements;return this.r=H[0]*t+H[3]*C+H[6]*r,this.g=H[1]*t+H[4]*C+H[7]*r,this.b=H[2]*t+H[5]*C+H[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},B2=new O1;O1.NAMES=Je;var q3=class extends O2{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new G5,this.environmentIntensity=1,this.environmentRotation=new G5,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},c5=new w,P5=new w,C6=new w,B5=new w,G0=new w,W0=new w,j8=new w,i6=new w,r6=new w,H6=new w,V6=new V2,n6=new V2,o6=new V2,F5=class i{constructor(e=new w,t=new w,C=new w){this.a=e,this.b=t,this.c=C}static getNormal(e,t,C,r){r.subVectors(C,t),c5.subVectors(e,t),r.cross(c5);let H=r.lengthSq();return H>0?r.multiplyScalar(1/Math.sqrt(H)):r.set(0,0,0)}static getBarycoord(e,t,C,r,H){c5.subVectors(r,t),P5.subVectors(C,t),C6.subVectors(e,t);let V=c5.dot(c5),n=c5.dot(P5),o=c5.dot(C6),a=P5.dot(P5),M=P5.dot(C6),l=V*a-n*n;if(l===0)return H.set(0,0,0),null;let s=1/l,L=(a*o-n*M)*s,d=(V*M-n*o)*s;return H.set(1-L-d,d,L)}static containsPoint(e,t,C,r){return this.getBarycoord(e,t,C,r,B5)===null?!1:B5.x>=0&&B5.y>=0&&B5.x+B5.y<=1}static getInterpolation(e,t,C,r,H,V,n,o){return this.getBarycoord(e,t,C,r,B5)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(H,B5.x),o.addScaledVector(V,B5.y),o.addScaledVector(n,B5.z),o)}static getInterpolatedAttribute(e,t,C,r,H,V){return V6.setScalar(0),n6.setScalar(0),o6.setScalar(0),V6.fromBufferAttribute(e,t),n6.fromBufferAttribute(e,C),o6.fromBufferAttribute(e,r),V.setScalar(0),V.addScaledVector(V6,H.x),V.addScaledVector(n6,H.y),V.addScaledVector(o6,H.z),V}static isFrontFacing(e,t,C,r){return c5.subVectors(C,t),P5.subVectors(e,t),c5.cross(P5).dot(r)<0}set(e,t,C){return this.a.copy(e),this.b.copy(t),this.c.copy(C),this}setFromPointsAndIndices(e,t,C,r){return this.a.copy(e[t]),this.b.copy(e[C]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,C,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,C),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return c5.subVectors(this.c,this.b),P5.subVectors(this.a,this.b),c5.cross(P5).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,C,r,H){return i.getInterpolation(e,this.a,this.b,this.c,t,C,r,H)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let C=this.a,r=this.b,H=this.c,V,n;G0.subVectors(r,C),W0.subVectors(H,C),i6.subVectors(e,C);let o=G0.dot(i6),a=W0.dot(i6);if(o<=0&&a<=0)return t.copy(C);r6.subVectors(e,r);let M=G0.dot(r6),l=W0.dot(r6);if(M>=0&&l<=M)return t.copy(r);let s=o*l-M*a;if(s<=0&&o>=0&&M<=0)return V=o/(o-M),t.copy(C).addScaledVector(G0,V);H6.subVectors(e,H);let L=G0.dot(H6),d=W0.dot(H6);if(d>=0&&L<=d)return t.copy(H);let A=L*a-o*d;if(A<=0&&a>=0&&d<=0)return n=a/(a-d),t.copy(C).addScaledVector(W0,n);let p=M*d-L*l;if(p<=0&&l-M>=0&&L-d>=0)return j8.subVectors(H,r),n=(l-M)/(l-M+(L-d)),t.copy(r).addScaledVector(j8,n);let c=1/(p+A+s);return V=A*c,n=s*c,t.copy(C).addScaledVector(G0,V).addScaledVector(W0,n)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},j2=class{constructor(e=new w(1/0,1/0,1/0),t=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,C=e.length;t<C;t+=3)this.expandByPoint(p5.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,C=e.count;t<C;t++)this.expandByPoint(p5.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,C=e.length;t<C;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let C=p5.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(C),this.max.copy(e).add(C),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let C=e.geometry;if(C!==void 0){let H=C.getAttribute("position");if(t===!0&&H!==void 0&&e.isInstancedMesh!==!0)for(let V=0,n=H.count;V<n;V++)e.isMesh===!0?e.getVertexPosition(V,p5):p5.fromBufferAttribute(H,V),p5.applyMatrix4(e.matrixWorld),this.expandByPoint(p5);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),k7.copy(e.boundingBox)):(C.boundingBox===null&&C.computeBoundingBox(),k7.copy(C.boundingBox)),k7.applyMatrix4(e.matrixWorld),this.union(k7)}let r=e.children;for(let H=0,V=r.length;H<V;H++)this.expandByObject(r[H],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,p5),p5.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,C;return e.normal.x>0?(t=e.normal.x*this.min.x,C=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,C=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,C+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,C+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,C+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,C+=e.normal.z*this.min.z),t<=-e.constant&&C>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(T3),F7.subVectors(this.max,T3),X0.subVectors(e.a,T3),q0.subVectors(e.b,T3),$0.subVectors(e.c,T3),t0.subVectors(q0,X0),C0.subVectors($0,q0),v0.subVectors(X0,$0);let t=[0,-t0.z,t0.y,0,-C0.z,C0.y,0,-v0.z,v0.y,t0.z,0,-t0.x,C0.z,0,-C0.x,v0.z,0,-v0.x,-t0.y,t0.x,0,-C0.y,C0.x,0,-v0.y,v0.x,0];return!a6(t,X0,q0,$0,F7)||(t=[1,0,0,0,1,0,0,0,1],!a6(t,X0,q0,$0,F7))?!1:(D7.crossVectors(t0,C0),t=[D7.x,D7.y,D7.z],a6(t,X0,q0,$0,F7))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,p5).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(p5).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(I5[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),I5[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),I5[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),I5[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),I5[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),I5[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),I5[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),I5[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(I5),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},I5=[new w,new w,new w,new w,new w,new w,new w,new w],p5=new w,k7=new j2,X0=new w,q0=new w,$0=new w,t0=new w,C0=new w,v0=new w,T3=new w,F7=new w,D7=new w,S0=new w;function a6(i,e,t,C,r){for(let H=0,V=i.length-3;H<=V;H+=3){S0.fromArray(i,H);let n=r.x*Math.abs(S0.x)+r.y*Math.abs(S0.y)+r.z*Math.abs(S0.z),o=e.dot(S0),a=t.dot(S0),M=C.dot(S0);if(Math.max(-Math.max(o,a,M),Math.min(o,a,M))>n)return!1}return!0}var m2=new w,N7=new x1,hi=0,d2=class extends A5{constructor(e,t,C=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hi++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=C,this.usage=A4,this.updateRanges=[],this.gpuType=o5,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,C){e*=this.itemSize,C*=t.itemSize;for(let r=0,H=this.itemSize;r<H;r++)this.array[e+r]=t.array[C+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,C=this.count;t<C;t++)N7.fromBufferAttribute(this,t),N7.applyMatrix3(e),this.setXY(t,N7.x,N7.y);else if(this.itemSize===3)for(let t=0,C=this.count;t<C;t++)m2.fromBufferAttribute(this,t),m2.applyMatrix3(e),this.setXYZ(t,m2.x,m2.y,m2.z);return this}applyMatrix4(e){for(let t=0,C=this.count;t<C;t++)m2.fromBufferAttribute(this,t),m2.applyMatrix4(e),this.setXYZ(t,m2.x,m2.y,m2.z);return this}applyNormalMatrix(e){for(let t=0,C=this.count;t<C;t++)m2.fromBufferAttribute(this,t),m2.applyNormalMatrix(e),this.setXYZ(t,m2.x,m2.y,m2.z);return this}transformDirection(e){for(let t=0,C=this.count;t<C;t++)m2.fromBufferAttribute(this,t),m2.transformDirection(e),this.setXYZ(t,m2.x,m2.y,m2.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let C=this.array[e*this.itemSize+t];return this.normalized&&(C=u5(C,this.array)),C}setComponent(e,t,C){return this.normalized&&(C=J1(C,this.array)),this.array[e*this.itemSize+t]=C,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=u5(t,this.array)),t}setX(e,t){return this.normalized&&(t=J1(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=u5(t,this.array)),t}setY(e,t){return this.normalized&&(t=J1(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=u5(t,this.array)),t}setZ(e,t){return this.normalized&&(t=J1(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=u5(t,this.array)),t}setW(e,t){return this.normalized&&(t=J1(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,C){return e*=this.itemSize,this.normalized&&(t=J1(t,this.array),C=J1(C,this.array)),this.array[e+0]=t,this.array[e+1]=C,this}setXYZ(e,t,C,r){return e*=this.itemSize,this.normalized&&(t=J1(t,this.array),C=J1(C,this.array),r=J1(r,this.array)),this.array[e+0]=t,this.array[e+1]=C,this.array[e+2]=r,this}setXYZW(e,t,C,r,H){return e*=this.itemSize,this.normalized&&(t=J1(t,this.array),C=J1(C,this.array),r=J1(r,this.array),H=J1(H,this.array)),this.array[e+0]=t,this.array[e+1]=C,this.array[e+2]=r,this.array[e+3]=H,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==A4&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}};var $3=class extends d2{constructor(e,t,C){super(new Uint16Array(e),t,C)}};var Y3=class extends d2{constructor(e,t,C){super(new Uint32Array(e),t,C)}};var o2=class extends d2{constructor(e,t,C){super(new Float32Array(e),t,C)}},Ai=new j2,O3=new w,L6=new w,W5=class{constructor(e=new w,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let C=this.center;t!==void 0?C.copy(t):Ai.setFromPoints(e).getCenter(C);let r=0;for(let H=0,V=e.length;H<V;H++)r=Math.max(r,C.distanceToSquared(e[H]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let C=this.center.distanceToSquared(e);return t.copy(e),C>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;O3.subVectors(e,this.center);let t=O3.lengthSq();if(t>this.radius*this.radius){let C=Math.sqrt(t),r=(C-this.radius)*.5;this.center.addScaledVector(O3,r/C),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(L6.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(O3.copy(e.center).add(L6)),this.expandByPoint(O3.copy(e.center).sub(L6))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},mi=0,i5=new W1,s6=new O2,Y0=new w,K2=new j2,E3=new j2,w2=new w,f2=class i extends A5{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mi++}),this.uuid=D5(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(GC(e)?Y3:$3)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,C=0){this.groups.push({start:e,count:t,materialIndex:C})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let C=this.attributes.normal;if(C!==void 0){let H=new R1().getNormalMatrix(e);C.applyNormalMatrix(H),C.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return i5.makeRotationFromQuaternion(e),this.applyMatrix4(i5),this}rotateX(e){return i5.makeRotationX(e),this.applyMatrix4(i5),this}rotateY(e){return i5.makeRotationY(e),this.applyMatrix4(i5),this}rotateZ(e){return i5.makeRotationZ(e),this.applyMatrix4(i5),this}translate(e,t,C){return i5.makeTranslation(e,t,C),this.applyMatrix4(i5),this}scale(e,t,C){return i5.makeScale(e,t,C),this.applyMatrix4(i5),this}lookAt(e){return s6.lookAt(e),s6.updateMatrix(),this.applyMatrix4(s6.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Y0).negate(),this.translate(Y0.x,Y0.y,Y0.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let C=[];for(let r=0,H=e.length;r<H;r++){let V=e[r];C.push(V.x,V.y,V.z||0)}this.setAttribute("position",new o2(C,3))}else{let C=Math.min(e.length,t.count);for(let r=0;r<C;r++){let H=e[r];t.setXYZ(r,H.x,H.y,H.z||0)}e.length>t.count&&_1("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new j2);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){b1("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let C=0,r=t.length;C<r;C++){let H=t[C];K2.setFromBufferAttribute(H),this.morphTargetsRelative?(w2.addVectors(this.boundingBox.min,K2.min),this.boundingBox.expandByPoint(w2),w2.addVectors(this.boundingBox.max,K2.max),this.boundingBox.expandByPoint(w2)):(this.boundingBox.expandByPoint(K2.min),this.boundingBox.expandByPoint(K2.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&b1('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new W5);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){b1("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new w,1/0);return}if(e){let C=this.boundingSphere.center;if(K2.setFromBufferAttribute(e),t)for(let H=0,V=t.length;H<V;H++){let n=t[H];E3.setFromBufferAttribute(n),this.morphTargetsRelative?(w2.addVectors(K2.min,E3.min),K2.expandByPoint(w2),w2.addVectors(K2.max,E3.max),K2.expandByPoint(w2)):(K2.expandByPoint(E3.min),K2.expandByPoint(E3.max))}K2.getCenter(C);let r=0;for(let H=0,V=e.count;H<V;H++)w2.fromBufferAttribute(e,H),r=Math.max(r,C.distanceToSquared(w2));if(t)for(let H=0,V=t.length;H<V;H++){let n=t[H],o=this.morphTargetsRelative;for(let a=0,M=n.count;a<M;a++)w2.fromBufferAttribute(n,a),o&&(Y0.fromBufferAttribute(e,a),w2.add(Y0)),r=Math.max(r,C.distanceToSquared(w2))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&b1('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){b1("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let C=t.position,r=t.normal,H=t.uv,V=this.getAttribute("tangent");(V===void 0||V.count!==C.count)&&(V=new d2(new Float32Array(4*C.count),4),this.setAttribute("tangent",V));let n=[],o=[];for(let h=0;h<C.count;h++)n[h]=new w,o[h]=new w;let a=new w,M=new w,l=new w,s=new x1,L=new x1,d=new x1,A=new w,p=new w;function c(h,S,b){a.fromBufferAttribute(C,h),M.fromBufferAttribute(C,S),l.fromBufferAttribute(C,b),s.fromBufferAttribute(H,h),L.fromBufferAttribute(H,S),d.fromBufferAttribute(H,b),M.sub(a),l.sub(a),L.sub(s),d.sub(s);let T=1/(L.x*d.y-d.x*L.y);isFinite(T)&&(A.copy(M).multiplyScalar(d.y).addScaledVector(l,-L.y).multiplyScalar(T),p.copy(l).multiplyScalar(L.x).addScaledVector(M,-d.x).multiplyScalar(T),n[h].add(A),n[S].add(A),n[b].add(A),o[h].add(p),o[S].add(p),o[b].add(p))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let h=0,S=x.length;h<S;++h){let b=x[h],T=b.start,R=b.count;for(let G=T,X=T+R;G<X;G+=3)c(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let g=new w,m=new w,Z=new w,v=new w;function _(h){Z.fromBufferAttribute(r,h),v.copy(Z);let S=n[h];g.copy(S),g.sub(Z.multiplyScalar(Z.dot(S))).normalize(),m.crossVectors(v,S);let T=m.dot(o[h])<0?-1:1;V.setXYZW(h,g.x,g.y,g.z,T)}for(let h=0,S=x.length;h<S;++h){let b=x[h],T=b.start,R=b.count;for(let G=T,X=T+R;G<X;G+=3)_(e.getX(G+0)),_(e.getX(G+1)),_(e.getX(G+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let C=this.getAttribute("normal");if(C===void 0||C.count!==t.count)C=new d2(new Float32Array(t.count*3),3),this.setAttribute("normal",C);else for(let s=0,L=C.count;s<L;s++)C.setXYZ(s,0,0,0);let r=new w,H=new w,V=new w,n=new w,o=new w,a=new w,M=new w,l=new w;if(e)for(let s=0,L=e.count;s<L;s+=3){let d=e.getX(s+0),A=e.getX(s+1),p=e.getX(s+2);r.fromBufferAttribute(t,d),H.fromBufferAttribute(t,A),V.fromBufferAttribute(t,p),M.subVectors(V,H),l.subVectors(r,H),M.cross(l),n.fromBufferAttribute(C,d),o.fromBufferAttribute(C,A),a.fromBufferAttribute(C,p),n.add(M),o.add(M),a.add(M),C.setXYZ(d,n.x,n.y,n.z),C.setXYZ(A,o.x,o.y,o.z),C.setXYZ(p,a.x,a.y,a.z)}else for(let s=0,L=t.count;s<L;s+=3)r.fromBufferAttribute(t,s+0),H.fromBufferAttribute(t,s+1),V.fromBufferAttribute(t,s+2),M.subVectors(V,H),l.subVectors(r,H),M.cross(l),C.setXYZ(s+0,M.x,M.y,M.z),C.setXYZ(s+1,M.x,M.y,M.z),C.setXYZ(s+2,M.x,M.y,M.z);this.normalizeNormals(),C.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,C=e.count;t<C;t++)w2.fromBufferAttribute(e,t),w2.normalize(),e.setXYZ(t,w2.x,w2.y,w2.z)}toNonIndexed(){function e(n,o){let a=n.array,M=n.itemSize,l=n.normalized,s=new a.constructor(o.length*M),L=0,d=0;for(let A=0,p=o.length;A<p;A++){n.isInterleavedBufferAttribute?L=o[A]*n.data.stride+n.offset:L=o[A]*M;for(let c=0;c<M;c++)s[d++]=a[L++]}return new d2(s,M,l)}if(this.index===null)return _1("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,C=this.index.array,r=this.attributes;for(let n in r){let o=r[n],a=e(o,C);t.setAttribute(n,a)}let H=this.morphAttributes;for(let n in H){let o=[],a=H[n];for(let M=0,l=a.length;M<l;M++){let s=a[M],L=e(s,C);o.push(L)}t.morphAttributes[n]=o}t.morphTargetsRelative=this.morphTargetsRelative;let V=this.groups;for(let n=0,o=V.length;n<o;n++){let a=V[n];t.addGroup(a.start,a.count,a.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let a in o)o[a]!==void 0&&(e[a]=o[a]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let C=this.attributes;for(let o in C){let a=C[o];e.data.attributes[o]=a.toJSON(e.data)}let r={},H=!1;for(let o in this.morphAttributes){let a=this.morphAttributes[o],M=[];for(let l=0,s=a.length;l<s;l++){let L=a[l];M.push(L.toJSON(e.data))}M.length>0&&(r[o]=M,H=!0)}H&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let V=this.groups;V.length>0&&(e.data.groups=JSON.parse(JSON.stringify(V)));let n=this.boundingSphere;return n!==null&&(e.data.boundingSphere=n.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let C=e.index;C!==null&&this.setIndex(C.clone());let r=e.attributes;for(let a in r){let M=r[a];this.setAttribute(a,M.clone(t))}let H=e.morphAttributes;for(let a in H){let M=[],l=H[a];for(let s=0,L=l.length;s<L;s++)M.push(l[s].clone(t));this.morphAttributes[a]=M}this.morphTargetsRelative=e.morphTargetsRelative;let V=e.groups;for(let a=0,M=V.length;a<M;a++){let l=V[a];this.addGroup(l.start,l.count,l.materialIndex)}let n=e.boundingBox;n!==null&&(this.boundingBox=n.clone());let o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},K3=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=A4,this.updateRanges=[],this.version=0,this.uuid=D5()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,C){e*=this.stride,C*=t.stride;for(let r=0,H=this.stride;r<H;r++)this.array[e+r]=t.array[C+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=D5()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),C=new this.constructor(t,this.stride);return C.setUsage(this.usage),C}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=D5()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},D2=new w,s3=class i{constructor(e,t,C,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=C,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,C=this.data.count;t<C;t++)D2.fromBufferAttribute(this,t),D2.applyMatrix4(e),this.setXYZ(t,D2.x,D2.y,D2.z);return this}applyNormalMatrix(e){for(let t=0,C=this.count;t<C;t++)D2.fromBufferAttribute(this,t),D2.applyNormalMatrix(e),this.setXYZ(t,D2.x,D2.y,D2.z);return this}transformDirection(e){for(let t=0,C=this.count;t<C;t++)D2.fromBufferAttribute(this,t),D2.transformDirection(e),this.setXYZ(t,D2.x,D2.y,D2.z);return this}getComponent(e,t){let C=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(C=u5(C,this.array)),C}setComponent(e,t,C){return this.normalized&&(C=J1(C,this.array)),this.data.array[e*this.data.stride+this.offset+t]=C,this}setX(e,t){return this.normalized&&(t=J1(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=J1(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=J1(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=J1(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=u5(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=u5(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=u5(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=u5(t,this.array)),t}setXY(e,t,C){return e=e*this.data.stride+this.offset,this.normalized&&(t=J1(t,this.array),C=J1(C,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=C,this}setXYZ(e,t,C,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=J1(t,this.array),C=J1(C,this.array),r=J1(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=C,this.data.array[e+2]=r,this}setXYZW(e,t,C,r,H){return e=e*this.data.stride+this.offset,this.normalized&&(t=J1(t,this.array),C=J1(C,this.array),r=J1(r,this.array),H=J1(H,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=C,this.data.array[e+2]=r,this.data.array[e+3]=H,this}clone(e){if(e===void 0){W3("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let C=0;C<this.count;C++){let r=C*this.data.stride+this.offset;for(let H=0;H<this.itemSize;H++)t.push(this.data.array[r+H])}return new d2(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){W3("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let C=0;C<this.count;C++){let r=C*this.data.stride+this.offset;for(let H=0;H<this.itemSize;H++)t.push(this.data.array[r+H])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},fi=0,b5=class extends A5{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fi++}),this.uuid=D5(),this.name="",this.type="Material",this.blending=z5,this.side=U5,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=o4,this.blendDst=a4,this.blendEquation=H0,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new O1(0,0,0),this.blendAlpha=0,this.depthFunc=b0,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=v6,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=y0,this.stencilZFail=y0,this.stencilZPass=y0,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let C=e[t];if(C===void 0){_1(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){_1(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(C):r&&r.isVector2&&C&&C.isVector2||r&&r.isEuler&&C&&C.isEuler||r&&r.isVector3&&C&&C.isVector3?r.copy(C):this[t]=C}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let C={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};C.uuid=this.uuid,C.type=this.type,this.name!==""&&(C.name=this.name),this.color&&this.color.isColor&&(C.color=this.color.getHex()),this.roughness!==void 0&&(C.roughness=this.roughness),this.metalness!==void 0&&(C.metalness=this.metalness),this.sheen!==void 0&&(C.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(C.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(C.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(C.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(C.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(C.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(C.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(C.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(C.shininess=this.shininess),this.clearcoat!==void 0&&(C.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(C.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(C.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(C.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(C.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,C.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(C.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(C.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(C.dispersion=this.dispersion),this.iridescence!==void 0&&(C.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(C.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(C.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(C.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(C.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(C.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(C.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(C.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(C.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(C.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(C.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(C.lightMap=this.lightMap.toJSON(e).uuid,C.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(C.aoMap=this.aoMap.toJSON(e).uuid,C.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(C.bumpMap=this.bumpMap.toJSON(e).uuid,C.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(C.normalMap=this.normalMap.toJSON(e).uuid,C.normalMapType=this.normalMapType,C.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(C.displacementMap=this.displacementMap.toJSON(e).uuid,C.displacementScale=this.displacementScale,C.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(C.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(C.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(C.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(C.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(C.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(C.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(C.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(C.combine=this.combine)),this.envMapRotation!==void 0&&(C.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(C.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(C.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(C.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(C.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(C.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(C.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(C.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(C.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(C.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(C.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(C.size=this.size),this.shadowSide!==null&&(C.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(C.sizeAttenuation=this.sizeAttenuation),this.blending!==z5&&(C.blending=this.blending),this.side!==U5&&(C.side=this.side),this.vertexColors===!0&&(C.vertexColors=!0),this.opacity<1&&(C.opacity=this.opacity),this.transparent===!0&&(C.transparent=!0),this.blendSrc!==o4&&(C.blendSrc=this.blendSrc),this.blendDst!==a4&&(C.blendDst=this.blendDst),this.blendEquation!==H0&&(C.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(C.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(C.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(C.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(C.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(C.blendAlpha=this.blendAlpha),this.depthFunc!==b0&&(C.depthFunc=this.depthFunc),this.depthTest===!1&&(C.depthTest=this.depthTest),this.depthWrite===!1&&(C.depthWrite=this.depthWrite),this.colorWrite===!1&&(C.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(C.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==v6&&(C.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(C.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(C.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==y0&&(C.stencilFail=this.stencilFail),this.stencilZFail!==y0&&(C.stencilZFail=this.stencilZFail),this.stencilZPass!==y0&&(C.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(C.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(C.rotation=this.rotation),this.polygonOffset===!0&&(C.polygonOffset=!0),this.polygonOffsetFactor!==0&&(C.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(C.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(C.linewidth=this.linewidth),this.dashSize!==void 0&&(C.dashSize=this.dashSize),this.gapSize!==void 0&&(C.gapSize=this.gapSize),this.scale!==void 0&&(C.scale=this.scale),this.dithering===!0&&(C.dithering=!0),this.alphaTest>0&&(C.alphaTest=this.alphaTest),this.alphaHash===!0&&(C.alphaHash=!0),this.alphaToCoverage===!0&&(C.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(C.premultipliedAlpha=!0),this.forceSinglePass===!0&&(C.forceSinglePass=!0),this.allowOverride===!1&&(C.allowOverride=!1),this.wireframe===!0&&(C.wireframe=!0),this.wireframeLinewidth>1&&(C.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(C.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(C.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(C.flatShading=!0),this.visible===!1&&(C.visible=!1),this.toneMapped===!1&&(C.toneMapped=!1),this.fog===!1&&(C.fog=!1),Object.keys(this.userData).length>0&&(C.userData=this.userData);function r(H){let V=[];for(let n in H){let o=H[n];delete o.metadata,V.push(o)}return V}if(t){let H=r(e.textures),V=r(e.images);H.length>0&&(C.textures=H),V.length>0&&(C.images=V)}return C}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new O1().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let C=e.normalScale;Array.isArray(C)===!1&&(C=[C,C]),this.normalScale=new x1().fromArray(C)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new x1().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,C=null;if(t!==null){let r=t.length;C=new Array(r);for(let H=0;H!==r;++H)C[H]=t[H].clone()}return this.clippingPlanes=C,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},M3=class extends b5{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new O1(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},K0,R3=new w,Q0=new w,J0=new w,j0=new x1,P3=new x1,je=new W1,U7=new w,B3=new w,z7=new w,ee=new x1,M6=new x1,te=new x1,Q3=class extends O2{constructor(e=new M3){if(super(),this.isSprite=!0,this.type="Sprite",K0===void 0){K0=new f2;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),C=new K3(t,5);K0.setIndex([0,1,2,0,2,3]),K0.setAttribute("position",new s3(C,3,0,!1)),K0.setAttribute("uv",new s3(C,2,3,!1))}this.geometry=K0,this.material=e,this.center=new x1(.5,.5),this.count=1}raycast(e,t){e.camera===null&&b1('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Q0.setFromMatrixScale(this.matrixWorld),je.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),J0.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Q0.multiplyScalar(-J0.z);let C=this.material.rotation,r,H;C!==0&&(H=Math.cos(C),r=Math.sin(C));let V=this.center;G7(U7.set(-.5,-.5,0),J0,V,Q0,r,H),G7(B3.set(.5,-.5,0),J0,V,Q0,r,H),G7(z7.set(.5,.5,0),J0,V,Q0,r,H),ee.set(0,0),M6.set(1,0),te.set(1,1);let n=e.ray.intersectTriangle(U7,B3,z7,!1,R3);if(n===null&&(G7(B3.set(-.5,.5,0),J0,V,Q0,r,H),M6.set(0,1),n=e.ray.intersectTriangle(U7,z7,B3,!1,R3),n===null))return;let o=e.ray.origin.distanceTo(R3);o<e.near||o>e.far||t.push({distance:o,point:R3.clone(),uv:F5.getInterpolation(R3,U7,B3,z7,ee,M6,te,new x1),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function G7(i,e,t,C,r,H){j0.subVectors(i,t).addScalar(.5).multiply(C),r!==void 0?(P3.x=H*j0.x-r*j0.y,P3.y=r*j0.x+H*j0.y):P3.copy(j0),i.copy(e),i.x+=P3.x,i.y+=P3.y,i.applyMatrix4(je)}var k5=new w,l6=new w,W7=new w,i0=new w,d6=new w,X7=new w,c6=new w,V0=class{constructor(e=new w,t=new w(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,k5)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let C=t.dot(this.direction);return C<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,C)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=k5.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(k5.copy(this.origin).addScaledVector(this.direction,t),k5.distanceToSquared(e))}distanceSqToSegment(e,t,C,r){l6.copy(e).add(t).multiplyScalar(.5),W7.copy(t).sub(e).normalize(),i0.copy(this.origin).sub(l6);let H=e.distanceTo(t)*.5,V=-this.direction.dot(W7),n=i0.dot(this.direction),o=-i0.dot(W7),a=i0.lengthSq(),M=Math.abs(1-V*V),l,s,L,d;if(M>0)if(l=V*o-n,s=V*n-o,d=H*M,l>=0)if(s>=-d)if(s<=d){let A=1/M;l*=A,s*=A,L=l*(l+V*s+2*n)+s*(V*l+s+2*o)+a}else s=H,l=Math.max(0,-(V*s+n)),L=-l*l+s*(s+2*o)+a;else s=-H,l=Math.max(0,-(V*s+n)),L=-l*l+s*(s+2*o)+a;else s<=-d?(l=Math.max(0,-(-V*H+n)),s=l>0?-H:Math.min(Math.max(-H,-o),H),L=-l*l+s*(s+2*o)+a):s<=d?(l=0,s=Math.min(Math.max(-H,-o),H),L=s*(s+2*o)+a):(l=Math.max(0,-(V*H+n)),s=l>0?H:Math.min(Math.max(-H,-o),H),L=-l*l+s*(s+2*o)+a);else s=V>0?-H:H,l=Math.max(0,-(V*s+n)),L=-l*l+s*(s+2*o)+a;return C&&C.copy(this.origin).addScaledVector(this.direction,l),r&&r.copy(l6).addScaledVector(W7,s),L}intersectSphere(e,t){k5.subVectors(e.center,this.origin);let C=k5.dot(this.direction),r=k5.dot(k5)-C*C,H=e.radius*e.radius;if(r>H)return null;let V=Math.sqrt(H-r),n=C-V,o=C+V;return o<0?null:n<0?this.at(o,t):this.at(n,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let C=-(this.origin.dot(e.normal)+e.constant)/t;return C>=0?C:null}intersectPlane(e,t){let C=this.distanceToPlane(e);return C===null?null:this.at(C,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let C,r,H,V,n,o,a=1/this.direction.x,M=1/this.direction.y,l=1/this.direction.z,s=this.origin;return a>=0?(C=(e.min.x-s.x)*a,r=(e.max.x-s.x)*a):(C=(e.max.x-s.x)*a,r=(e.min.x-s.x)*a),M>=0?(H=(e.min.y-s.y)*M,V=(e.max.y-s.y)*M):(H=(e.max.y-s.y)*M,V=(e.min.y-s.y)*M),C>V||H>r||((H>C||isNaN(C))&&(C=H),(V<r||isNaN(r))&&(r=V),l>=0?(n=(e.min.z-s.z)*l,o=(e.max.z-s.z)*l):(n=(e.max.z-s.z)*l,o=(e.min.z-s.z)*l),C>o||n>r)||((n>C||C!==C)&&(C=n),(o<r||r!==r)&&(r=o),r<0)?null:this.at(C>=0?C:r,t)}intersectsBox(e){return this.intersectBox(e,k5)!==null}intersectTriangle(e,t,C,r,H){d6.subVectors(t,e),X7.subVectors(C,e),c6.crossVectors(d6,X7);let V=this.direction.dot(c6),n;if(V>0){if(r)return null;n=1}else if(V<0)n=-1,V=-V;else return null;i0.subVectors(this.origin,e);let o=n*this.direction.dot(X7.crossVectors(i0,X7));if(o<0)return null;let a=n*this.direction.dot(d6.cross(i0));if(a<0||o+a>V)return null;let M=-n*i0.dot(c6);return M<0?null:this.at(M/V,H)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},n0=class extends b5{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new O1(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new G5,this.combine=E6,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ce=new W1,g0=new V0,q7=new W5,ie=new w,$7=new w,Y7=new w,K7=new w,p6=new w,Q7=new w,re=new w,J7=new w,S2=class extends O2{constructor(e=new f2,t=new n0){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,C=Object.keys(t);if(C.length>0){let r=t[C[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let H=0,V=r.length;H<V;H++){let n=r[H].name||String(H);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=H}}}}getVertexPosition(e,t){let C=this.geometry,r=C.attributes.position,H=C.morphAttributes.position,V=C.morphTargetsRelative;t.fromBufferAttribute(r,e);let n=this.morphTargetInfluences;if(H&&n){Q7.set(0,0,0);for(let o=0,a=H.length;o<a;o++){let M=n[o],l=H[o];M!==0&&(p6.fromBufferAttribute(l,e),V?Q7.addScaledVector(p6,M):Q7.addScaledVector(p6.sub(t),M))}t.add(Q7)}return t}raycast(e,t){let C=this.geometry,r=this.material,H=this.matrixWorld;r!==void 0&&(C.boundingSphere===null&&C.computeBoundingSphere(),q7.copy(C.boundingSphere),q7.applyMatrix4(H),g0.copy(e.ray).recast(e.near),!(q7.containsPoint(g0.origin)===!1&&(g0.intersectSphere(q7,ie)===null||g0.origin.distanceToSquared(ie)>(e.far-e.near)**2))&&(Ce.copy(H).invert(),g0.copy(e.ray).applyMatrix4(Ce),!(C.boundingBox!==null&&g0.intersectsBox(C.boundingBox)===!1)&&this._computeIntersections(e,t,g0)))}_computeIntersections(e,t,C){let r,H=this.geometry,V=this.material,n=H.index,o=H.attributes.position,a=H.attributes.uv,M=H.attributes.uv1,l=H.attributes.normal,s=H.groups,L=H.drawRange;if(n!==null)if(Array.isArray(V))for(let d=0,A=s.length;d<A;d++){let p=s[d],c=V[p.materialIndex],x=Math.max(p.start,L.start),g=Math.min(n.count,Math.min(p.start+p.count,L.start+L.count));for(let m=x,Z=g;m<Z;m+=3){let v=n.getX(m),_=n.getX(m+1),h=n.getX(m+2);r=j7(this,c,e,C,a,M,l,v,_,h),r&&(r.faceIndex=Math.floor(m/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let d=Math.max(0,L.start),A=Math.min(n.count,L.start+L.count);for(let p=d,c=A;p<c;p+=3){let x=n.getX(p),g=n.getX(p+1),m=n.getX(p+2);r=j7(this,V,e,C,a,M,l,x,g,m),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(o!==void 0)if(Array.isArray(V))for(let d=0,A=s.length;d<A;d++){let p=s[d],c=V[p.materialIndex],x=Math.max(p.start,L.start),g=Math.min(o.count,Math.min(p.start+p.count,L.start+L.count));for(let m=x,Z=g;m<Z;m+=3){let v=m,_=m+1,h=m+2;r=j7(this,c,e,C,a,M,l,v,_,h),r&&(r.faceIndex=Math.floor(m/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let d=Math.max(0,L.start),A=Math.min(o.count,L.start+L.count);for(let p=d,c=A;p<c;p+=3){let x=p,g=p+1,m=p+2;r=j7(this,V,e,C,a,M,l,x,g,m),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}};function xi(i,e,t,C,r,H,V,n){let o;if(e.side===z2?o=C.intersectTriangle(V,H,r,!0,n):o=C.intersectTriangle(r,H,V,e.side===U5,n),o===null)return null;J7.copy(n),J7.applyMatrix4(i.matrixWorld);let a=t.ray.origin.distanceTo(J7);return a<t.near||a>t.far?null:{distance:a,point:J7.clone(),object:i}}function j7(i,e,t,C,r,H,V,n,o,a){i.getVertexPosition(n,$7),i.getVertexPosition(o,Y7),i.getVertexPosition(a,K7);let M=xi(i,e,t,C,$7,Y7,K7,re);if(M){let l=new w;F5.getBarycoord(re,$7,Y7,K7,l),r&&(M.uv=F5.getInterpolatedAttribute(r,n,o,a,l,new x1)),H&&(M.uv1=F5.getInterpolatedAttribute(H,n,o,a,l,new x1)),V&&(M.normal=F5.getInterpolatedAttribute(V,n,o,a,l,new w),M.normal.dot(C.direction)>0&&M.normal.multiplyScalar(-1));let s={a:n,b:o,c:a,normal:new w,materialIndex:0};F5.getNormal($7,Y7,K7,s.normal),M.face=s,M.barycoord=l}return M}var J3=class extends U2{constructor(e=null,t=1,C=1,r,H,V,n,o,a=T2,M=T2,l,s){super(null,V,n,o,a,M,r,H,l,s),this.isDataTexture=!0,this.image={data:e,width:t,height:C},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var l3=class extends d2{constructor(e,t,C,r=1){super(e,t,C),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},e3=new W1,He=new W1,e4=[],Ve=new j2,vi=new W1,I3=new S2,k3=new W5,j3=class extends S2{constructor(e,t,C){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new l3(new Float32Array(C*16),16),this.instanceColor=null,this.morphTexture=null,this.count=C,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<C;r++)this.setMatrixAt(r,vi)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new j2),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let C=0;C<t;C++)this.getMatrixAt(C,e3),Ve.copy(e.boundingBox).applyMatrix4(e3),this.boundingBox.union(Ve)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new W5),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let C=0;C<t;C++)this.getMatrixAt(C,e3),k3.copy(e.boundingSphere).applyMatrix4(e3),this.boundingSphere.union(k3)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let C=t.morphTargetInfluences,r=this.morphTexture.source.data.data,H=C.length+1,V=e*H+1;for(let n=0;n<C.length;n++)C[n]=r[V+n]}raycast(e,t){let C=this.matrixWorld,r=this.count;if(I3.geometry=this.geometry,I3.material=this.material,I3.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),k3.copy(this.boundingSphere),k3.applyMatrix4(C),e.ray.intersectsSphere(k3)!==!1))for(let H=0;H<r;H++){this.getMatrixAt(H,e3),He.multiplyMatrices(C,e3),I3.matrixWorld=He,I3.raycast(e,e4);for(let V=0,n=e4.length;V<n;V++){let o=e4[V];o.instanceId=H,o.object=this,t.push(o)}e4.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new l3(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let C=t.morphTargetInfluences,r=C.length+1;this.morphTexture===null&&(this.morphTexture=new J3(new Float32Array(r*this.count),r,this.count,X4,o5));let H=this.morphTexture.source.data.data,V=0;for(let a=0;a<C.length;a++)V+=C[a];let n=this.geometry.morphTargetsRelative?1:1-V,o=r*e;return H[o]=n,H.set(C,o+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},u6=new w,Si=new w,gi=new R1,r5=class{constructor(e=new w(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,C,r){return this.normal.set(e,t,C),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,C){let r=u6.subVectors(C,t).cross(Si.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,C=!0){let r=e.delta(u6),H=this.normal.dot(r);if(H===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let V=-(e.start.dot(this.normal)+this.constant)/H;return C===!0&&(V<0||V>1)?null:t.copy(e.start).addScaledVector(r,V)}intersectsLine(e){let t=this.distanceToPoint(e.start),C=this.distanceToPoint(e.end);return t<0&&C>0||C<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let C=t||gi.getNormalMatrix(e),r=this.coplanarPoint(u6).applyMatrix4(e),H=this.normal.applyMatrix3(C).normalize();return this.constant=-r.dot(H),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Z0=new W5,Zi=new x1(.5,.5),t4=new w,d3=class{constructor(e=new r5,t=new r5,C=new r5,r=new r5,H=new r5,V=new r5){this.planes=[e,t,C,r,H,V]}set(e,t,C,r,H,V){let n=this.planes;return n[0].copy(e),n[1].copy(t),n[2].copy(C),n[3].copy(r),n[4].copy(H),n[5].copy(V),this}copy(e){let t=this.planes;for(let C=0;C<6;C++)t[C].copy(e.planes[C]);return this}setFromProjectionMatrix(e,t=h5,C=!1){let r=this.planes,H=e.elements,V=H[0],n=H[1],o=H[2],a=H[3],M=H[4],l=H[5],s=H[6],L=H[7],d=H[8],A=H[9],p=H[10],c=H[11],x=H[12],g=H[13],m=H[14],Z=H[15];if(r[0].setComponents(a-V,L-M,c-d,Z-x).normalize(),r[1].setComponents(a+V,L+M,c+d,Z+x).normalize(),r[2].setComponents(a+n,L+l,c+A,Z+g).normalize(),r[3].setComponents(a-n,L-l,c-A,Z-g).normalize(),C)r[4].setComponents(o,s,p,m).normalize(),r[5].setComponents(a-o,L-s,c-p,Z-m).normalize();else if(r[4].setComponents(a-o,L-s,c-p,Z-m).normalize(),t===h5)r[5].setComponents(a+o,L+s,c+p,Z+m).normalize();else if(t===H3)r[5].setComponents(o,s,p,m).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Z0.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Z0.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Z0)}intersectsSprite(e){Z0.center.set(0,0,0);let t=Zi.distanceTo(e.center);return Z0.radius=.7071067811865476+t,Z0.applyMatrix4(e.matrixWorld),this.intersectsSphere(Z0)}intersectsSphere(e){let t=this.planes,C=e.center,r=-e.radius;for(let H=0;H<6;H++)if(t[H].distanceToPoint(C)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let C=0;C<6;C++){let r=t[C];if(t4.x=r.normal.x>0?e.max.x:e.min.x,t4.y=r.normal.y>0?e.max.y:e.min.y,t4.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(t4)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let C=0;C<6;C++)if(t[C].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var c3=class extends b5{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new O1(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ne=new W1,S6=new V0,C4=new W5,i4=new w,e7=class extends O2{constructor(e=new f2,t=new c3){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let C=this.geometry,r=this.matrixWorld,H=e.params.Points.threshold,V=C.drawRange;if(C.boundingSphere===null&&C.computeBoundingSphere(),C4.copy(C.boundingSphere),C4.applyMatrix4(r),C4.radius+=H,e.ray.intersectsSphere(C4)===!1)return;ne.copy(r).invert(),S6.copy(e.ray).applyMatrix4(ne);let n=H/((this.scale.x+this.scale.y+this.scale.z)/3),o=n*n,a=C.index,l=C.attributes.position;if(a!==null){let s=Math.max(0,V.start),L=Math.min(a.count,V.start+V.count);for(let d=s,A=L;d<A;d++){let p=a.getX(d);i4.fromBufferAttribute(l,p),oe(i4,p,o,r,e,t,this)}}else{let s=Math.max(0,V.start),L=Math.min(l.count,V.start+V.count);for(let d=s,A=L;d<A;d++)i4.fromBufferAttribute(l,d),oe(i4,d,o,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,C=Object.keys(t);if(C.length>0){let r=t[C[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let H=0,V=r.length;H<V;H++){let n=r[H].name||String(H);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=H}}}}};function oe(i,e,t,C,r,H,V){let n=S6.distanceSqToPoint(i);if(n<t){let o=new w;S6.closestPointToPoint(i,o),o.applyMatrix4(C);let a=r.ray.origin.distanceTo(o);if(a<r.near||a>r.far)return;H.push({distance:a,distanceToRay:Math.sqrt(n),point:o,index:e,face:null,faceIndex:null,barycoord:null,object:V})}}var t7=class extends U2{constructor(e=[],t=l0,C,r,H,V,n,o,a,M){super(e,t,C,r,H,V,n,o,a,M),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},w0=class extends U2{constructor(e,t,C,r,H,V,n,o,a){super(e,t,C,r,H,V,n,o,a),this.isCanvasTexture=!0,this.needsUpdate=!0}};var X5=class extends U2{constructor(e,t,C=x5,r,H,V,n=T2,o=T2,a,M=_5,l=1){if(M!==_5&&M!==c0)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let s={width:e,height:t,depth:l};super(s,r,H,V,n,o,M,C,a),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new o3(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},v4=class extends X5{constructor(e,t=x5,C=l0,r,H,V=T2,n=T2,o,a=_5){let M={width:e,height:e,depth:1},l=[M,M,M,M,M,M];super(e,e,t,C,r,H,V,n,o,a),this.image=l,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},C7=class extends U2{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},V5=class i extends f2{constructor(e=1,t=1,C=1,r=1,H=1,V=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:C,widthSegments:r,heightSegments:H,depthSegments:V};let n=this;r=Math.floor(r),H=Math.floor(H),V=Math.floor(V);let o=[],a=[],M=[],l=[],s=0,L=0;d("z","y","x",-1,-1,C,t,e,V,H,0),d("z","y","x",1,-1,C,t,-e,V,H,1),d("x","z","y",1,1,e,C,t,r,V,2),d("x","z","y",1,-1,e,C,-t,r,V,3),d("x","y","z",1,-1,e,t,C,r,H,4),d("x","y","z",-1,-1,e,t,-C,r,H,5),this.setIndex(o),this.setAttribute("position",new o2(a,3)),this.setAttribute("normal",new o2(M,3)),this.setAttribute("uv",new o2(l,2));function d(A,p,c,x,g,m,Z,v,_,h,S){let b=m/_,T=Z/h,R=m/2,G=Z/2,X=v/2,I=_+1,z=h+1,U=0,j=0,t1=new w;for(let M1=0;M1<z;M1++){let p1=M1*T-G;for(let A1=0;A1<I;A1++){let X1=A1*b-R;t1[A]=X1*x,t1[p]=p1*g,t1[c]=X,a.push(t1.x,t1.y,t1.z),t1[A]=0,t1[p]=0,t1[c]=v>0?1:-1,M.push(t1.x,t1.y,t1.z),l.push(A1/_),l.push(1-M1/h),U+=1}}for(let M1=0;M1<h;M1++)for(let p1=0;p1<_;p1++){let A1=s+p1+I*M1,X1=s+p1+I*(M1+1),L2=s+(p1+1)+I*(M1+1),q1=s+(p1+1)+I*M1;o.push(A1,X1,q1),o.push(X1,L2,q1),j+=6}n.addGroup(L,j,S),L+=j,s+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var m5=class i extends f2{constructor(e=1,t=1,C=1,r=32,H=1,V=!1,n=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:C,radialSegments:r,heightSegments:H,openEnded:V,thetaStart:n,thetaLength:o};let a=this;r=Math.floor(r),H=Math.floor(H);let M=[],l=[],s=[],L=[],d=0,A=[],p=C/2,c=0;x(),V===!1&&(e>0&&g(!0),t>0&&g(!1)),this.setIndex(M),this.setAttribute("position",new o2(l,3)),this.setAttribute("normal",new o2(s,3)),this.setAttribute("uv",new o2(L,2));function x(){let m=new w,Z=new w,v=0,_=(t-e)/C;for(let h=0;h<=H;h++){let S=[],b=h/H,T=b*(t-e)+e;for(let R=0;R<=r;R++){let G=R/r,X=G*o+n,I=Math.sin(X),z=Math.cos(X);Z.x=T*I,Z.y=-b*C+p,Z.z=T*z,l.push(Z.x,Z.y,Z.z),m.set(I,_,z).normalize(),s.push(m.x,m.y,m.z),L.push(G,1-b),S.push(d++)}A.push(S)}for(let h=0;h<r;h++)for(let S=0;S<H;S++){let b=A[S][h],T=A[S+1][h],R=A[S+1][h+1],G=A[S][h+1];(e>0||S!==0)&&(M.push(b,T,G),v+=3),(t>0||S!==H-1)&&(M.push(T,R,G),v+=3)}a.addGroup(c,v,0),c+=v}function g(m){let Z=d,v=new x1,_=new w,h=0,S=m===!0?e:t,b=m===!0?1:-1;for(let R=1;R<=r;R++)l.push(0,p*b,0),s.push(0,b,0),L.push(.5,.5),d++;let T=d;for(let R=0;R<=r;R++){let X=R/r*o+n,I=Math.cos(X),z=Math.sin(X);_.x=S*z,_.y=p*b,_.z=S*I,l.push(_.x,_.y,_.z),s.push(0,b,0),v.x=I*.5+.5,v.y=z*.5*b+.5,L.push(v.x,v.y),d++}for(let R=0;R<r;R++){let G=Z+R,X=T+R;m===!0?M.push(X,X+1,G):M.push(X+1,X,G),h+=3}a.addGroup(c,h,m===!0?1:2),c+=h}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var S4=class i extends f2{constructor(e=[],t=[],C=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:C,detail:r};let H=[],V=[];n(r),a(C),M(),this.setAttribute("position",new o2(H,3)),this.setAttribute("normal",new o2(H.slice(),3)),this.setAttribute("uv",new o2(V,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function n(x){let g=new w,m=new w,Z=new w;for(let v=0;v<t.length;v+=3)L(t[v+0],g),L(t[v+1],m),L(t[v+2],Z),o(g,m,Z,x)}function o(x,g,m,Z){let v=Z+1,_=[];for(let h=0;h<=v;h++){_[h]=[];let S=x.clone().lerp(m,h/v),b=g.clone().lerp(m,h/v),T=v-h;for(let R=0;R<=T;R++)R===0&&h===v?_[h][R]=S:_[h][R]=S.clone().lerp(b,R/T)}for(let h=0;h<v;h++)for(let S=0;S<2*(v-h)-1;S++){let b=Math.floor(S/2);S%2===0?(s(_[h][b+1]),s(_[h+1][b]),s(_[h][b])):(s(_[h][b+1]),s(_[h+1][b+1]),s(_[h+1][b]))}}function a(x){let g=new w;for(let m=0;m<H.length;m+=3)g.x=H[m+0],g.y=H[m+1],g.z=H[m+2],g.normalize().multiplyScalar(x),H[m+0]=g.x,H[m+1]=g.y,H[m+2]=g.z}function M(){let x=new w;for(let g=0;g<H.length;g+=3){x.x=H[g+0],x.y=H[g+1],x.z=H[g+2];let m=p(x)/2/Math.PI+.5,Z=c(x)/Math.PI+.5;V.push(m,1-Z)}d(),l()}function l(){for(let x=0;x<V.length;x+=6){let g=V[x+0],m=V[x+2],Z=V[x+4],v=Math.max(g,m,Z),_=Math.min(g,m,Z);v>.9&&_<.1&&(g<.2&&(V[x+0]+=1),m<.2&&(V[x+2]+=1),Z<.2&&(V[x+4]+=1))}}function s(x){H.push(x.x,x.y,x.z)}function L(x,g){let m=x*3;g.x=e[m+0],g.y=e[m+1],g.z=e[m+2]}function d(){let x=new w,g=new w,m=new w,Z=new w,v=new x1,_=new x1,h=new x1;for(let S=0,b=0;S<H.length;S+=9,b+=6){x.set(H[S+0],H[S+1],H[S+2]),g.set(H[S+3],H[S+4],H[S+5]),m.set(H[S+6],H[S+7],H[S+8]),v.set(V[b+0],V[b+1]),_.set(V[b+2],V[b+3]),h.set(V[b+4],V[b+5]),Z.copy(x).add(g).add(m).divideScalar(3);let T=p(Z);A(v,b+0,x,T),A(_,b+2,g,T),A(h,b+4,m,T)}}function A(x,g,m,Z){Z<0&&x.x===1&&(V[g]=x.x-1),m.x===0&&m.z===0&&(V[g]=Z/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function c(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var i7=class i extends S4{constructor(e=1,t=0){let C=(1+Math.sqrt(5))/2,r=[-1,C,0,1,C,0,-1,-C,0,1,-C,0,0,-1,C,0,1,C,0,-1,-C,0,1,-C,C,0,-1,C,0,1,-C,0,-1,-C,0,1],H=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,H,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var T0=class i extends f2{constructor(e=1,t=1,C=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:C,heightSegments:r};let H=e/2,V=t/2,n=Math.floor(C),o=Math.floor(r),a=n+1,M=o+1,l=e/n,s=t/o,L=[],d=[],A=[],p=[];for(let c=0;c<M;c++){let x=c*s-V;for(let g=0;g<a;g++){let m=g*l-H;d.push(m,-x,0),A.push(0,0,1),p.push(g/n),p.push(1-c/o)}}for(let c=0;c<o;c++)for(let x=0;x<n;x++){let g=x+a*c,m=x+a*(c+1),Z=x+1+a*(c+1),v=x+1+a*c;L.push(g,m,v),L.push(m,Z,v)}this.setIndex(L),this.setAttribute("position",new o2(d,3)),this.setAttribute("normal",new o2(A,3)),this.setAttribute("uv",new o2(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var p3=class i extends f2{constructor(e=1,t=32,C=16,r=0,H=Math.PI*2,V=0,n=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:C,phiStart:r,phiLength:H,thetaStart:V,thetaLength:n},t=Math.max(3,Math.floor(t)),C=Math.max(2,Math.floor(C));let o=Math.min(V+n,Math.PI),a=0,M=[],l=new w,s=new w,L=[],d=[],A=[],p=[];for(let c=0;c<=C;c++){let x=[],g=c/C,m=V+g*n,Z=e*Math.cos(m),v=Math.sqrt(e*e-Z*Z),_=0;c===0&&V===0?_=.5/t:c===C&&o===Math.PI&&(_=-.5/t);for(let h=0;h<=t;h++){let S=h/t,b=r+S*H;l.x=-v*Math.cos(b),l.y=Z,l.z=v*Math.sin(b),d.push(l.x,l.y,l.z),s.copy(l).normalize(),A.push(s.x,s.y,s.z),p.push(S+_,1-g),x.push(a++)}M.push(x)}for(let c=0;c<C;c++)for(let x=0;x<t;x++){let g=M[c][x+1],m=M[c][x],Z=M[c+1][x],v=M[c+1][x+1];(c!==0||V>0)&&L.push(g,m,v),(c!==C-1||o<Math.PI)&&L.push(m,Z,v)}this.setIndex(L),this.setAttribute("position",new o2(d,3)),this.setAttribute("normal",new o2(A,3)),this.setAttribute("uv",new o2(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var r7=class i extends f2{constructor(e=1,t=.4,C=12,r=48,H=Math.PI*2,V=0,n=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:C,tubularSegments:r,arc:H,thetaStart:V,thetaLength:n},C=Math.floor(C),r=Math.floor(r);let o=[],a=[],M=[],l=[],s=new w,L=new w,d=new w;for(let A=0;A<=C;A++){let p=V+A/C*n;for(let c=0;c<=r;c++){let x=c/r*H;L.x=(e+t*Math.cos(p))*Math.cos(x),L.y=(e+t*Math.cos(p))*Math.sin(x),L.z=t*Math.sin(p),a.push(L.x,L.y,L.z),s.x=e*Math.cos(x),s.y=e*Math.sin(x),d.subVectors(L,s).normalize(),M.push(d.x,d.y,d.z),l.push(c/r),l.push(A/C)}}for(let A=1;A<=C;A++)for(let p=1;p<=r;p++){let c=(r+1)*A+p-1,x=(r+1)*(A-1)+p-1,g=(r+1)*(A-1)+p,m=(r+1)*A+p;o.push(c,x,m),o.push(x,g,m)}this.setIndex(o),this.setAttribute("position",new o2(a,3)),this.setAttribute("normal",new o2(M,3)),this.setAttribute("uv",new o2(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};function P0(i){let e={};for(let t in i){e[t]={};for(let C in i[t]){let r=i[t][C];if(ae(r))r.isRenderTargetTexture?(_1("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][C]=null):e[t][C]=r.clone();else if(Array.isArray(r))if(ae(r[0])){let H=[];for(let V=0,n=r.length;V<n;V++)H[V]=r[V].clone();e[t][C]=H}else e[t][C]=r.slice();else e[t][C]=r}}return e}function k2(i){let e={};for(let t=0;t<i.length;t++){let C=P0(i[t]);for(let r in C)e[r]=C[r]}return e}function ae(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function yi(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function K6(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:U1.workingColorSpace}var et={clone:P0,merge:k2},_i=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bi=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,e5=class extends b5{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_i,this.fragmentShader=bi,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=P0(e.uniforms),this.uniformsGroups=yi(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let V=this.uniforms[r].value;V&&V.isTexture?t.uniforms[r]={type:"t",value:V.toJSON(e).uuid}:V&&V.isColor?t.uniforms[r]={type:"c",value:V.getHex()}:V&&V.isVector2?t.uniforms[r]={type:"v2",value:V.toArray()}:V&&V.isVector3?t.uniforms[r]={type:"v3",value:V.toArray()}:V&&V.isVector4?t.uniforms[r]={type:"v4",value:V.toArray()}:V&&V.isMatrix3?t.uniforms[r]={type:"m3",value:V.toArray()}:V&&V.isMatrix4?t.uniforms[r]={type:"m4",value:V.toArray()}:t.uniforms[r]={value:V}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let C={};for(let r in this.extensions)this.extensions[r]===!0&&(C[r]=!0);return Object.keys(C).length>0&&(t.extensions=C),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let C in e.uniforms){let r=e.uniforms[C];switch(this.uniforms[C]={},r.type){case"t":this.uniforms[C].value=t[r.value]||null;break;case"c":this.uniforms[C].value=new O1().setHex(r.value);break;case"v2":this.uniforms[C].value=new x1().fromArray(r.value);break;case"v3":this.uniforms[C].value=new w().fromArray(r.value);break;case"v4":this.uniforms[C].value=new V2().fromArray(r.value);break;case"m3":this.uniforms[C].value=new R1().fromArray(r.value);break;case"m4":this.uniforms[C].value=new W1().fromArray(r.value);break;default:this.uniforms[C].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let C in e.extensions)this.extensions[C]=e.extensions[C];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},g4=class extends e5{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},O0=class extends b5{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new O1(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new O1(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Z9,this.normalScale=new x1(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new G5,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Z4=class extends b5{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=De,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},y4=class extends b5{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function r4(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}var o0=class{constructor(e,t,C,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(C),this.sampleValues=t,this.valueSize=C,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,C=this._cachedIndex,r=t[C],H=t[C-1];C:{e:{let V;t:{i:if(!(e<r)){for(let n=C+2;;){if(r===void 0){if(e<H)break i;return C=t.length,this._cachedIndex=C,this.copySampleValue_(C-1)}if(C===n)break;if(H=r,r=t[++C],e<r)break e}V=t.length;break t}if(!(e>=H)){let n=t[1];e<n&&(C=2,H=n);for(let o=C-2;;){if(H===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(C===o)break;if(r=H,H=t[--C-1],e>=H)break e}V=C,C=0;break t}break C}for(;C<V;){let n=C+V>>>1;e<t[n]?V=n:C=n+1}if(r=t[C],H=t[C-1],H===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return C=t.length,this._cachedIndex=C,this.copySampleValue_(C-1)}this._cachedIndex=C,this.intervalChanged_(C,H,r)}return this.interpolate_(C,H,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,C=this.sampleValues,r=this.valueSize,H=e*r;for(let V=0;V!==r;++V)t[V]=C[H+V];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},_4=class extends o0{constructor(e,t,C,r){super(e,t,C,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:m6,endingEnd:m6}}intervalChanged_(e,t,C){let r=this.parameterPositions,H=e-2,V=e+1,n=r[H],o=r[V];if(n===void 0)switch(this.getSettings_().endingStart){case f6:H=e,n=2*t-C;break;case x6:H=r.length-2,n=t+r[H]-r[H+1];break;default:H=e,n=C}if(o===void 0)switch(this.getSettings_().endingEnd){case f6:V=e,o=2*C-t;break;case x6:V=1,o=C+r[1]-r[0];break;default:V=e-1,o=t}let a=(C-t)*.5,M=this.valueSize;this._weightPrev=a/(t-n),this._weightNext=a/(o-C),this._offsetPrev=H*M,this._offsetNext=V*M}interpolate_(e,t,C,r){let H=this.resultBuffer,V=this.sampleValues,n=this.valueSize,o=e*n,a=o-n,M=this._offsetPrev,l=this._offsetNext,s=this._weightPrev,L=this._weightNext,d=(C-t)/(r-t),A=d*d,p=A*d,c=-s*p+2*s*A-s*d,x=(1+s)*p+(-1.5-2*s)*A+(-.5+s)*d+1,g=(-1-L)*p+(1.5+L)*A+.5*d,m=L*p-L*A;for(let Z=0;Z!==n;++Z)H[Z]=c*V[M+Z]+x*V[a+Z]+g*V[o+Z]+m*V[l+Z];return H}},b4=class extends o0{constructor(e,t,C,r){super(e,t,C,r)}interpolate_(e,t,C,r){let H=this.resultBuffer,V=this.sampleValues,n=this.valueSize,o=e*n,a=o-n,M=(C-t)/(r-t),l=1-M;for(let s=0;s!==n;++s)H[s]=V[a+s]*l+V[o+s]*M;return H}},w4=class extends o0{constructor(e,t,C,r){super(e,t,C,r)}interpolate_(e){return this.copySampleValue_(e-1)}},T4=class extends o0{interpolate_(e,t,C,r){let H=this.resultBuffer,V=this.sampleValues,n=this.valueSize,o=e*n,a=o-n,M=this.inTangents,l=this.outTangents;if(!M||!l){let d=(C-t)/(r-t),A=1-d;for(let p=0;p!==n;++p)H[p]=V[a+p]*A+V[o+p]*d;return H}let s=n*2,L=e-1;for(let d=0;d!==n;++d){let A=V[a+d],p=V[o+d],c=L*s+d*2,x=l[c],g=l[c+1],m=e*s+d*2,Z=M[m],v=M[m+1],_=(C-t)/(r-t),h,S,b,T,R;for(let G=0;G<8;G++){h=_*_,S=h*_,b=1-_,T=b*b,R=T*b;let I=R*t+3*T*_*x+3*b*h*Z+S*r-C;if(Math.abs(I)<1e-10)break;let z=3*T*(x-t)+6*b*_*(Z-x)+3*h*(r-Z);if(Math.abs(z)<1e-10)break;_=_-I/z,_=Math.max(0,Math.min(1,_))}H[d]=R*A+3*T*_*g+3*b*h*v+S*p}return H}},t5=class{constructor(e,t,C,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=r4(t,this.TimeBufferType),this.values=r4(C,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,C;if(t.toJSON!==this.toJSON)C=t.toJSON(e);else{C={name:e.name,times:r4(e.times,Array),values:r4(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(C.interpolation=r)}return C.type=e.ValueTypeName,C}InterpolantFactoryMethodDiscrete(e){return new w4(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new b4(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _4(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new T4(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case N3:t=this.InterpolantFactoryMethodDiscrete;break;case h4:t=this.InterpolantFactoryMethodLinear;break;case n4:t=this.InterpolantFactoryMethodSmooth;break;case A6:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let C="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(C);return _1("KeyframeTrack:",C),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return N3;case this.InterpolantFactoryMethodLinear:return h4;case this.InterpolantFactoryMethodSmooth:return n4;case this.InterpolantFactoryMethodBezier:return A6}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let C=0,r=t.length;C!==r;++C)t[C]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let C=0,r=t.length;C!==r;++C)t[C]*=e}return this}trim(e,t){let C=this.times,r=C.length,H=0,V=r-1;for(;H!==r&&C[H]<e;)++H;for(;V!==-1&&C[V]>t;)--V;if(++V,H!==0||V!==r){H>=V&&(V=Math.max(V,1),H=V-1);let n=this.getValueSize();this.times=C.slice(H,V),this.values=this.values.slice(H*n,V*n)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(b1("KeyframeTrack: Invalid value size in track.",this),e=!1);let C=this.times,r=this.values,H=C.length;H===0&&(b1("KeyframeTrack: Track is empty.",this),e=!1);let V=null;for(let n=0;n!==H;n++){let o=C[n];if(typeof o=="number"&&isNaN(o)){b1("KeyframeTrack: Time is not a valid number.",this,n,o),e=!1;break}if(V!==null&&V>o){b1("KeyframeTrack: Out of order keys.",this,n,o,V),e=!1;break}V=o}if(r!==void 0&&WC(r))for(let n=0,o=r.length;n!==o;++n){let a=r[n];if(isNaN(a)){b1("KeyframeTrack: Value is not a valid number.",this,n,a),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),C=this.getValueSize(),r=this.getInterpolation()===n4,H=e.length-1,V=1;for(let n=1;n<H;++n){let o=!1,a=e[n],M=e[n+1];if(a!==M&&(n!==1||a!==e[0]))if(r)o=!0;else{let l=n*C,s=l-C,L=l+C;for(let d=0;d!==C;++d){let A=t[l+d];if(A!==t[s+d]||A!==t[L+d]){o=!0;break}}}if(o){if(n!==V){e[V]=e[n];let l=n*C,s=V*C;for(let L=0;L!==C;++L)t[s+L]=t[l+L]}++V}}if(H>0){e[V]=e[H];for(let n=H*C,o=V*C,a=0;a!==C;++a)t[o+a]=t[n+a];++V}return V!==e.length?(this.times=e.slice(0,V),this.values=t.slice(0,V*C)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),C=this.constructor,r=new C(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};t5.prototype.ValueTypeName="";t5.prototype.TimeBufferType=Float32Array;t5.prototype.ValueBufferType=Float32Array;t5.prototype.DefaultInterpolation=h4;var a0=class extends t5{constructor(e,t,C){super(e,t,C)}};a0.prototype.ValueTypeName="bool";a0.prototype.ValueBufferType=Array;a0.prototype.DefaultInterpolation=N3;a0.prototype.InterpolantFactoryMethodLinear=void 0;a0.prototype.InterpolantFactoryMethodSmooth=void 0;var O4=class extends t5{constructor(e,t,C,r){super(e,t,C,r)}};O4.prototype.ValueTypeName="color";var E4=class extends t5{constructor(e,t,C,r){super(e,t,C,r)}};E4.prototype.ValueTypeName="number";var R4=class extends o0{constructor(e,t,C,r){super(e,t,C,r)}interpolate_(e,t,C,r){let H=this.resultBuffer,V=this.sampleValues,n=this.valueSize,o=(C-t)/(r-t),a=e*n;for(let M=a+n;a!==M;a+=4)Q2.slerpFlat(H,0,V,a-n,V,a,o);return H}},H7=class extends t5{constructor(e,t,C,r){super(e,t,C,r)}InterpolantFactoryMethodLinear(e){return new R4(this.times,this.values,this.getValueSize(),e)}};H7.prototype.ValueTypeName="quaternion";H7.prototype.InterpolantFactoryMethodSmooth=void 0;var L0=class extends t5{constructor(e,t,C){super(e,t,C)}};L0.prototype.ValueTypeName="string";L0.prototype.ValueBufferType=Array;L0.prototype.DefaultInterpolation=N3;L0.prototype.InterpolantFactoryMethodLinear=void 0;L0.prototype.InterpolantFactoryMethodSmooth=void 0;var P4=class extends t5{constructor(e,t,C,r){super(e,t,C,r)}};P4.prototype.ValueTypeName="vector";var B4=class{constructor(e,t,C){let r=this,H=!1,V=0,n=0,o,a=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=C,this._abortController=null,this.itemStart=function(M){n++,H===!1&&r.onStart!==void 0&&r.onStart(M,V,n),H=!0},this.itemEnd=function(M){V++,r.onProgress!==void 0&&r.onProgress(M,V,n),V===n&&(H=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(M){r.onError!==void 0&&r.onError(M)},this.resolveURL=function(M){return M=M.normalize("NFC"),o?o(M):M},this.setURLModifier=function(M){return o=M,this},this.addHandler=function(M,l){return a.push(M,l),this},this.removeHandler=function(M){let l=a.indexOf(M);return l!==-1&&a.splice(l,2),this},this.getHandler=function(M){for(let l=0,s=a.length;l<s;l+=2){let L=a[l],d=a[l+1];if(L.global&&(L.lastIndex=0),L.test(M))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},tt=new B4,I4=class{constructor(e){this.manager=e!==void 0?e:tt,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let C=this;return new Promise(function(r,H){C.load(e,r,t,H)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};I4.DEFAULT_MATERIAL_NAME="__DEFAULT";var V7=class extends O2{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new O1(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},n7=class extends V7{constructor(e,t,C){super(e,C),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(O2.DEFAULT_UP),this.updateMatrix(),this.groundColor=new O1(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},h6=new W1,Le=new w,se=new w,g6=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new x1(512,512),this.mapType=W2,this.map=null,this.mapPass=null,this.matrix=new W1,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new d3,this._frameExtents=new x1(1,1),this._viewportCount=1,this._viewports=[new V2(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,C=this.matrix;Le.setFromMatrixPosition(e.matrixWorld),t.position.copy(Le),se.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(se),t.updateMatrixWorld(),h6.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(h6,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===H3||t.reversedDepth?C.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):C.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),C.multiply(h6)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},H4=new w,V4=new Q2,Z5=new w,o7=class extends O2{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new W1,this.projectionMatrix=new W1,this.projectionMatrixInverse=new W1,this.coordinateSystem=h5,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(H4,V4,Z5),Z5.x===1&&Z5.y===1&&Z5.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(H4,V4,Z5.set(1,1,1)).invert()}updateWorldMatrix(e,t,C=!1){super.updateWorldMatrix(e,t,C),this.matrixWorld.decompose(H4,V4,Z5),Z5.x===1&&Z5.y===1&&Z5.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(H4,V4,Z5.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},r0=new w,Me=new x1,le=new x1,I2=class extends o7{constructor(e=50,t=1,C=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=C,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=n3*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(F3*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return n3*2*Math.atan(Math.tan(F3*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,C){r0.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(r0.x,r0.y).multiplyScalar(-e/r0.z),r0.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),C.set(r0.x,r0.y).multiplyScalar(-e/r0.z)}getViewSize(e,t){return this.getViewBounds(e,Me,le),t.subVectors(le,Me)}setViewOffset(e,t,C,r,H,V){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=C,this.view.offsetY=r,this.view.width=H,this.view.height=V,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(F3*.5*this.fov)/this.zoom,C=2*t,r=this.aspect*C,H=-.5*r,V=this.view;if(this.view!==null&&this.view.enabled){let o=V.fullWidth,a=V.fullHeight;H+=V.offsetX*r/o,t-=V.offsetY*C/a,r*=V.width/o,C*=V.height/a}let n=this.filmOffset;n!==0&&(H+=e*n/this.getFilmWidth()),this.projectionMatrix.makePerspective(H,H+r,t,t-C,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var u3=class extends o7{constructor(e=-1,t=1,C=1,r=-1,H=.1,V=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=C,this.bottom=r,this.near=H,this.far=V,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,C,r,H,V){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=C,this.view.offsetY=r,this.view.width=H,this.view.height=V,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),C=(this.right+this.left)/2,r=(this.top+this.bottom)/2,H=C-e,V=C+e,n=r+t,o=r-t;if(this.view!==null&&this.view.enabled){let a=(this.right-this.left)/this.view.fullWidth/this.zoom,M=(this.top-this.bottom)/this.view.fullHeight/this.zoom;H+=a*this.view.offsetX,V=H+a*this.view.width,n-=M*this.view.offsetY,o=n-M*this.view.height}this.projectionMatrix.makeOrthographic(H,V,n,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Z6=class extends g6{constructor(){super(new u3(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},a7=class extends V7{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(O2.DEFAULT_UP),this.updateMatrix(),this.target=new O2,this.shadow=new Z6}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var t3=-90,C3=1,k4=class extends O2{constructor(e,t,C){super(),this.type="CubeCamera",this.renderTarget=C,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new I2(t3,C3,e,t);r.layers=this.layers,this.add(r);let H=new I2(t3,C3,e,t);H.layers=this.layers,this.add(H);let V=new I2(t3,C3,e,t);V.layers=this.layers,this.add(V);let n=new I2(t3,C3,e,t);n.layers=this.layers,this.add(n);let o=new I2(t3,C3,e,t);o.layers=this.layers,this.add(o);let a=new I2(t3,C3,e,t);a.layers=this.layers,this.add(a)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[C,r,H,V,n,o]=t;for(let a of t)this.remove(a);if(e===h5)C.up.set(0,1,0),C.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),H.up.set(0,0,-1),H.lookAt(0,1,0),V.up.set(0,0,1),V.lookAt(0,-1,0),n.up.set(0,1,0),n.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===H3)C.up.set(0,-1,0),C.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),H.up.set(0,0,1),H.lookAt(0,1,0),V.up.set(0,0,-1),V.lookAt(0,-1,0),n.up.set(0,-1,0),n.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let a of t)this.add(a),a.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:C,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[H,V,n,o,a,M]=this.children,l=e.getRenderTarget(),s=e.getActiveCubeFace(),L=e.getActiveMipmapLevel(),d=e.xr.enabled;e.xr.enabled=!1;let A=C.texture.generateMipmaps;C.texture.generateMipmaps=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(C,0,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,H),e.setRenderTarget(C,1,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,V),e.setRenderTarget(C,2,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,n),e.setRenderTarget(C,3,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(C,4,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),C.texture.generateMipmaps=A,e.setRenderTarget(C,5,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,M),e.setRenderTarget(l,s,L),e.xr.enabled=d,C.texture.needsPMREMUpdate=!0}},F4=class extends I2{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Q6="\\[\\]\\.:\\/",wi=new RegExp("["+Q6+"]","g"),J6="[^"+Q6+"]",Ti="[^"+Q6.replace("\\.","")+"]",Oi=/((?:WC+[\/:])*)/.source.replace("WC",J6),Ei=/(WCOD+)?/.source.replace("WCOD",Ti),Ri=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",J6),Pi=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",J6),Bi=new RegExp("^"+Oi+Ei+Ri+Pi+"$"),Ii=["material","materials","bones","map"],y6=class{constructor(e,t,C){let r=C||n2.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let C=this._targetGroup.nCachedObjects_,r=this._bindings[C];r!==void 0&&r.getValue(e,t)}setValue(e,t){let C=this._bindings;for(let r=this._targetGroup.nCachedObjects_,H=C.length;r!==H;++r)C[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,C=e.length;t!==C;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,C=e.length;t!==C;++t)e[t].unbind()}},n2=class i{constructor(e,t,C){this.path=t,this.parsedPath=C||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,C){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,C):new i(e,t,C)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(wi,"")}static parseTrackName(e){let t=Bi.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let C={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=C.nodeName&&C.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let H=C.nodeName.substring(r+1);Ii.indexOf(H)!==-1&&(C.nodeName=C.nodeName.substring(0,r),C.objectName=H)}if(C.propertyName===null||C.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return C}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let C=e.skeleton.getBoneByName(t);if(C!==void 0)return C}if(e.children){let C=function(H){for(let V=0;V<H.length;V++){let n=H[V];if(n.name===t||n.uuid===t)return n;let o=C(n.children);if(o)return o}return null},r=C(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let C=this.resolvedProperty;for(let r=0,H=C.length;r!==H;++r)e[t++]=C[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let C=this.resolvedProperty;for(let r=0,H=C.length;r!==H;++r)C[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let C=this.resolvedProperty;for(let r=0,H=C.length;r!==H;++r)C[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let C=this.resolvedProperty;for(let r=0,H=C.length;r!==H;++r)C[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,C=t.objectName,r=t.propertyName,H=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){_1("PropertyBinding: No target node found for track: "+this.path+".");return}if(C){let a=t.objectIndex;switch(C){case"materials":if(!e.material){b1("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){b1("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){b1("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let M=0;M<e.length;M++)if(e[M].name===a){a=M;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){b1("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){b1("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[C]===void 0){b1("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[C]}if(a!==void 0){if(e[a]===void 0){b1("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[a]}}let V=e[r];if(V===void 0){let a=t.nodeName;b1("PropertyBinding: Trying to update property for track: "+a+"."+r+" but it wasn't found.",e);return}let n=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?n=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(n=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(H!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){b1("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){b1("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[H]!==void 0&&(H=e.morphTargetDictionary[H])}o=this.BindingType.ArrayElement,this.resolvedProperty=V,this.propertyIndex=H}else V.fromArray!==void 0&&V.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=V):Array.isArray(V)?(o=this.BindingType.EntireArray,this.resolvedProperty=V):this.propertyName=r;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][n]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};n2.Composite=y6;n2.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};n2.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};n2.prototype.GetterByBindingType=[n2.prototype._getValue_direct,n2.prototype._getValue_array,n2.prototype._getValue_arrayElement,n2.prototype._getValue_toArray];n2.prototype.SetterByBindingTypeAndVersioning=[[n2.prototype._setValue_direct,n2.prototype._setValue_direct_setNeedsUpdate,n2.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[n2.prototype._setValue_array,n2.prototype._setValue_array_setNeedsUpdate,n2.prototype._setValue_array_setMatrixWorldNeedsUpdate],[n2.prototype._setValue_arrayElement,n2.prototype._setValue_arrayElement_setNeedsUpdate,n2.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[n2.prototype._setValue_fromArray,n2.prototype._setValue_fromArray_setNeedsUpdate,n2.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var na=new Float32Array(1);var de=new W1,L7=class{constructor(e,t,C=0,r=1/0){this.ray=new V0(e,t),this.near=C,this.far=r,this.camera=null,this.layers=new a3,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):b1("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return de.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(de),this}intersectObject(e,t=!0,C=[]){return _6(e,this,C,t),C.sort(ce),C}intersectObjects(e,t=!0,C=[]){for(let r=0,H=e.length;r<H;r++)_6(e[r],this,C,t);return C.sort(ce),C}};function ce(i,e){return i.distance-e.distance}function _6(i,e,t,C){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&C===!0){let H=i.children;for(let V=0,n=H.length;V<n;V++)_6(H[V],e,t,!0)}}var h3=class{constructor(e=1,t=0,C=0){this.radius=e,this.phi=t,this.theta=C}set(e,t,C){return this.radius=e,this.phi=t,this.theta=C,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=D1(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,C){return this.radius=Math.sqrt(e*e+t*t+C*C),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,C),this.phi=Math.acos(D1(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var b6=class i{static{i.prototype.isMatrix2=!0}constructor(e,t,C,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,C,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let C=0;C<4;C++)this.elements[C]=e[C+t];return this}set(e,t,C,r){let H=this.elements;return H[0]=e,H[2]=t,H[1]=C,H[3]=r,this}};var s7=class extends A5{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){_1("Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function j6(i,e,t,C){let r=ki(C);switch(t){case W6:return i*e;case X4:return i*e/r.components*r.byteLength;case q4:return i*e/r.components*r.byteLength;case p0:return i*e*2/r.components*r.byteLength;case $4:return i*e*2/r.components*r.byteLength;case X6:return i*e*3/r.components*r.byteLength;case a5:return i*e*4/r.components*r.byteLength;case Y4:return i*e*4/r.components*r.byteLength;case c7:case p7:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case u7:case h7:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Q4:case j4:return Math.max(i,16)*Math.max(e,8)/4;case K4:case J4:return Math.max(i,8)*Math.max(e,8)/2;case e9:case t9:case i9:case r9:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case C9:case A7:case H9:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case V9:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case n9:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case o9:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case a9:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case L9:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case s9:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case M9:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case l9:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case d9:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case c9:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case p9:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case u9:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case h9:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case A9:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case m9:case f9:case x9:return Math.ceil(i/4)*Math.ceil(e/4)*16;case v9:case S9:return Math.ceil(i/4)*Math.ceil(e/4)*8;case m7:case g9:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ki(i){switch(i){case W2:case N6:return{byteLength:1,components:1};case f3:case U6:case T5:return{byteLength:2,components:1};case G4:case W4:return{byteLength:2,components:4};case x5:case z4:case o5:return{byteLength:4,components:1};case z6:case G6:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"185"}}));typeof window<"u"&&(window.__THREE__?_1("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="185");function St(){let i=null,e=!1,t=null,C=null;function r(H,V){t(H,V),C=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&i!==null&&(C=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(C),e=!1},setAnimationLoop:function(H){t=H},setContext:function(H){i=H}}}function zi(i){let e=new WeakMap;function t(n,o){let a=n.array,M=n.usage,l=a.byteLength,s=i.createBuffer();i.bindBuffer(o,s),i.bufferData(o,a,M),n.onUploadCallback();let L;if(a instanceof Float32Array)L=i.FLOAT;else if(typeof Float16Array<"u"&&a instanceof Float16Array)L=i.HALF_FLOAT;else if(a instanceof Uint16Array)n.isFloat16BufferAttribute?L=i.HALF_FLOAT:L=i.UNSIGNED_SHORT;else if(a instanceof Int16Array)L=i.SHORT;else if(a instanceof Uint32Array)L=i.UNSIGNED_INT;else if(a instanceof Int32Array)L=i.INT;else if(a instanceof Int8Array)L=i.BYTE;else if(a instanceof Uint8Array)L=i.UNSIGNED_BYTE;else if(a instanceof Uint8ClampedArray)L=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+a);return{buffer:s,type:L,bytesPerElement:a.BYTES_PER_ELEMENT,version:n.version,size:l}}function C(n,o,a){let M=o.array,l=o.updateRanges;if(i.bindBuffer(a,n),l.length===0)i.bufferSubData(a,0,M);else{l.sort((L,d)=>L.start-d.start);let s=0;for(let L=1;L<l.length;L++){let d=l[s],A=l[L];A.start<=d.start+d.count+1?d.count=Math.max(d.count,A.start+A.count-d.start):(++s,l[s]=A)}l.length=s+1;for(let L=0,d=l.length;L<d;L++){let A=l[L];i.bufferSubData(a,A.start*M.BYTES_PER_ELEMENT,M,A.start,A.count)}o.clearUpdateRanges()}o.onUploadCallback()}function r(n){return n.isInterleavedBufferAttribute&&(n=n.data),e.get(n)}function H(n){n.isInterleavedBufferAttribute&&(n=n.data);let o=e.get(n);o&&(i.deleteBuffer(o.buffer),e.delete(n))}function V(n,o){if(n.isInterleavedBufferAttribute&&(n=n.data),n.isGLBufferAttribute){let M=e.get(n);(!M||M.version<n.version)&&e.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version});return}let a=e.get(n);if(a===void 0)e.set(n,t(n,o));else if(a.version<n.version){if(a.size!==n.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");C(a.buffer,n,o),a.version=n.version}}return{get:r,remove:H,update:V}}var Gi=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wi=`#ifdef USE_ALPHAHASH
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
#endif`,Xi=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qi=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$i=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yi=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ki=`#ifdef USE_AOMAP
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
#endif`,Qi=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ji=`#ifdef USE_BATCHING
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
#endif`,ji=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,er=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tr=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cr=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ir=`#ifdef USE_IRIDESCENCE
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
#endif`,rr=`#ifdef USE_BUMPMAP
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
#endif`,Hr=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vr=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,nr=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,or=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ar=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Lr=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,sr=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Mr=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,lr=`#define PI 3.141592653589793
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
} // validated`,dr=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,cr=`vec3 transformedNormal = objectNormal;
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
#endif`,pr=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ur=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hr=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ar=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mr="gl_FragColor = linearToOutputTexel( gl_FragColor );",fr=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xr=`#ifdef USE_ENVMAP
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
#endif`,vr=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Sr=`#ifdef USE_ENVMAP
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
#endif`,gr=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zr=`#ifdef USE_ENVMAP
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
#endif`,yr=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_r=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,br=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wr=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Tr=`#ifdef USE_GRADIENTMAP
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
}`,Or=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Er=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rr=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Pr=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,Br=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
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
#endif`,Ir=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kr=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fr=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dr=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Nr=`PhysicalMaterial material;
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
#endif`,Ur=`uniform sampler2D dfgLUT;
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
}`,zr=`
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Gr=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wr=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xr=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,qr=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$r=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yr=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kr=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qr=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jr=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jr=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,eH=`#if defined( USE_POINTS_UV )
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
#endif`,tH=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,CH=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,iH=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rH=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,HH=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,VH=`#ifdef USE_MORPHTARGETS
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
#endif`,nH=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,oH=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,aH=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,LH=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sH=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,MH=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,lH=`#ifdef USE_NORMALMAP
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
#endif`,dH=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cH=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pH=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,uH=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hH=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,AH=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mH=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fH=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xH=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vH=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,SH=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gH=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ZH=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yH=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_H=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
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
#endif`,bH=`float getShadowMask() {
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
}`,wH=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,TH=`#ifdef USE_SKINNING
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
#endif`,OH=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,EH=`#ifdef USE_SKINNING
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
#endif`,RH=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,PH=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,BH=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,IH=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,kH=`#ifdef USE_TRANSMISSION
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
#endif`,FH=`#ifdef USE_TRANSMISSION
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
#endif`,DH=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,NH=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,UH=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zH=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,GH=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,WH=`uniform sampler2D t2D;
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
}`,XH=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qH=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$H=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,YH=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,KH=`#include <common>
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
}`,QH=`#if DEPTH_PACKING == 3200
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
}`,JH=`#define DISTANCE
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
}`,jH=`#define DISTANCE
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
}`,eV=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tV=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,CV=`uniform float scale;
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
}`,iV=`uniform vec3 diffuse;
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
}`,rV=`#include <common>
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
}`,HV=`uniform vec3 diffuse;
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
}`,VV=`#define LAMBERT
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
}`,nV=`#define LAMBERT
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
}`,oV=`#define MATCAP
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
}`,aV=`#define MATCAP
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
}`,LV=`#define NORMAL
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
}`,sV=`#define NORMAL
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
}`,MV=`#define PHONG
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
}`,lV=`#define PHONG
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
}`,dV=`#define STANDARD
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
}`,cV=`#define STANDARD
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
}`,pV=`#define TOON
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
}`,uV=`#define TOON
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
}`,hV=`uniform float size;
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
}`,AV=`uniform vec3 diffuse;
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
}`,mV=`#include <common>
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
}`,fV=`uniform vec3 color;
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
}`,xV=`uniform float rotation;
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
}`,vV=`uniform vec3 diffuse;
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
}`,k1={alphahash_fragment:Gi,alphahash_pars_fragment:Wi,alphamap_fragment:Xi,alphamap_pars_fragment:qi,alphatest_fragment:$i,alphatest_pars_fragment:Yi,aomap_fragment:Ki,aomap_pars_fragment:Qi,batching_pars_vertex:Ji,batching_vertex:ji,begin_vertex:er,beginnormal_vertex:tr,bsdfs:Cr,iridescence_fragment:ir,bumpmap_pars_fragment:rr,clipping_planes_fragment:Hr,clipping_planes_pars_fragment:Vr,clipping_planes_pars_vertex:nr,clipping_planes_vertex:or,color_fragment:ar,color_pars_fragment:Lr,color_pars_vertex:sr,color_vertex:Mr,common:lr,cube_uv_reflection_fragment:dr,defaultnormal_vertex:cr,displacementmap_pars_vertex:pr,displacementmap_vertex:ur,emissivemap_fragment:hr,emissivemap_pars_fragment:Ar,colorspace_fragment:mr,colorspace_pars_fragment:fr,envmap_fragment:xr,envmap_common_pars_fragment:vr,envmap_pars_fragment:Sr,envmap_pars_vertex:gr,envmap_physical_pars_fragment:Br,envmap_vertex:Zr,fog_vertex:yr,fog_pars_vertex:_r,fog_fragment:br,fog_pars_fragment:wr,gradientmap_pars_fragment:Tr,lightmap_pars_fragment:Or,lights_lambert_fragment:Er,lights_lambert_pars_fragment:Rr,lights_pars_begin:Pr,lights_toon_fragment:Ir,lights_toon_pars_fragment:kr,lights_phong_fragment:Fr,lights_phong_pars_fragment:Dr,lights_physical_fragment:Nr,lights_physical_pars_fragment:Ur,lights_fragment_begin:zr,lights_fragment_maps:Gr,lights_fragment_end:Wr,lightprobes_pars_fragment:Xr,logdepthbuf_fragment:qr,logdepthbuf_pars_fragment:$r,logdepthbuf_pars_vertex:Yr,logdepthbuf_vertex:Kr,map_fragment:Qr,map_pars_fragment:Jr,map_particle_fragment:jr,map_particle_pars_fragment:eH,metalnessmap_fragment:tH,metalnessmap_pars_fragment:CH,morphinstance_vertex:iH,morphcolor_vertex:rH,morphnormal_vertex:HH,morphtarget_pars_vertex:VH,morphtarget_vertex:nH,normal_fragment_begin:oH,normal_fragment_maps:aH,normal_pars_fragment:LH,normal_pars_vertex:sH,normal_vertex:MH,normalmap_pars_fragment:lH,clearcoat_normal_fragment_begin:dH,clearcoat_normal_fragment_maps:cH,clearcoat_pars_fragment:pH,iridescence_pars_fragment:uH,opaque_fragment:hH,packing:AH,premultiplied_alpha_fragment:mH,project_vertex:fH,dithering_fragment:xH,dithering_pars_fragment:vH,roughnessmap_fragment:SH,roughnessmap_pars_fragment:gH,shadowmap_pars_fragment:ZH,shadowmap_pars_vertex:yH,shadowmap_vertex:_H,shadowmask_pars_fragment:bH,skinbase_vertex:wH,skinning_pars_vertex:TH,skinning_vertex:OH,skinnormal_vertex:EH,specularmap_fragment:RH,specularmap_pars_fragment:PH,tonemapping_fragment:BH,tonemapping_pars_fragment:IH,transmission_fragment:kH,transmission_pars_fragment:FH,uv_pars_fragment:DH,uv_pars_vertex:NH,uv_vertex:UH,worldpos_vertex:zH,background_vert:GH,background_frag:WH,backgroundCube_vert:XH,backgroundCube_frag:qH,cube_vert:$H,cube_frag:YH,depth_vert:KH,depth_frag:QH,distance_vert:JH,distance_frag:jH,equirect_vert:eV,equirect_frag:tV,linedashed_vert:CV,linedashed_frag:iV,meshbasic_vert:rV,meshbasic_frag:HV,meshlambert_vert:VV,meshlambert_frag:nV,meshmatcap_vert:oV,meshmatcap_frag:aV,meshnormal_vert:LV,meshnormal_frag:sV,meshphong_vert:MV,meshphong_frag:lV,meshphysical_vert:dV,meshphysical_frag:cV,meshtoon_vert:pV,meshtoon_frag:uV,points_vert:hV,points_frag:AV,shadow_vert:mV,shadow_frag:fV,sprite_vert:xV,sprite_frag:vV},s1={common:{diffuse:{value:new O1(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new R1},alphaMap:{value:null},alphaMapTransform:{value:new R1},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new R1}},envmap:{envMap:{value:null},envMapRotation:{value:new R1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new R1}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new R1}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new R1},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new R1},normalScale:{value:new x1(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new R1},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new R1}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new R1}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new R1}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new O1(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new w},probesMax:{value:new w},probesResolution:{value:new w}},points:{diffuse:{value:new O1(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new R1},alphaTest:{value:0},uvTransform:{value:new R1}},sprite:{diffuse:{value:new O1(16777215)},opacity:{value:1},center:{value:new x1(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new R1},alphaMap:{value:null},alphaMapTransform:{value:new R1},alphaTest:{value:0}}},E5={basic:{uniforms:k2([s1.common,s1.specularmap,s1.envmap,s1.aomap,s1.lightmap,s1.fog]),vertexShader:k1.meshbasic_vert,fragmentShader:k1.meshbasic_frag},lambert:{uniforms:k2([s1.common,s1.specularmap,s1.envmap,s1.aomap,s1.lightmap,s1.emissivemap,s1.bumpmap,s1.normalmap,s1.displacementmap,s1.fog,s1.lights,{emissive:{value:new O1(0)},envMapIntensity:{value:1}}]),vertexShader:k1.meshlambert_vert,fragmentShader:k1.meshlambert_frag},phong:{uniforms:k2([s1.common,s1.specularmap,s1.envmap,s1.aomap,s1.lightmap,s1.emissivemap,s1.bumpmap,s1.normalmap,s1.displacementmap,s1.fog,s1.lights,{emissive:{value:new O1(0)},specular:{value:new O1(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:k1.meshphong_vert,fragmentShader:k1.meshphong_frag},standard:{uniforms:k2([s1.common,s1.envmap,s1.aomap,s1.lightmap,s1.emissivemap,s1.bumpmap,s1.normalmap,s1.displacementmap,s1.roughnessmap,s1.metalnessmap,s1.fog,s1.lights,{emissive:{value:new O1(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:k1.meshphysical_vert,fragmentShader:k1.meshphysical_frag},toon:{uniforms:k2([s1.common,s1.aomap,s1.lightmap,s1.emissivemap,s1.bumpmap,s1.normalmap,s1.displacementmap,s1.gradientmap,s1.fog,s1.lights,{emissive:{value:new O1(0)}}]),vertexShader:k1.meshtoon_vert,fragmentShader:k1.meshtoon_frag},matcap:{uniforms:k2([s1.common,s1.bumpmap,s1.normalmap,s1.displacementmap,s1.fog,{matcap:{value:null}}]),vertexShader:k1.meshmatcap_vert,fragmentShader:k1.meshmatcap_frag},points:{uniforms:k2([s1.points,s1.fog]),vertexShader:k1.points_vert,fragmentShader:k1.points_frag},dashed:{uniforms:k2([s1.common,s1.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:k1.linedashed_vert,fragmentShader:k1.linedashed_frag},depth:{uniforms:k2([s1.common,s1.displacementmap]),vertexShader:k1.depth_vert,fragmentShader:k1.depth_frag},normal:{uniforms:k2([s1.common,s1.bumpmap,s1.normalmap,s1.displacementmap,{opacity:{value:1}}]),vertexShader:k1.meshnormal_vert,fragmentShader:k1.meshnormal_frag},sprite:{uniforms:k2([s1.sprite,s1.fog]),vertexShader:k1.sprite_vert,fragmentShader:k1.sprite_frag},background:{uniforms:{uvTransform:{value:new R1},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:k1.background_vert,fragmentShader:k1.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new R1}},vertexShader:k1.backgroundCube_vert,fragmentShader:k1.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:k1.cube_vert,fragmentShader:k1.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:k1.equirect_vert,fragmentShader:k1.equirect_frag},distance:{uniforms:k2([s1.common,s1.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:k1.distance_vert,fragmentShader:k1.distance_frag},shadow:{uniforms:k2([s1.lights,s1.fog,{color:{value:new O1(0)},opacity:{value:1}}]),vertexShader:k1.shadow_vert,fragmentShader:k1.shadow_frag}};E5.physical={uniforms:k2([E5.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new R1},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new R1},clearcoatNormalScale:{value:new x1(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new R1},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new R1},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new R1},sheen:{value:0},sheenColor:{value:new O1(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new R1},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new R1},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new R1},transmissionSamplerSize:{value:new x1},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new R1},attenuationDistance:{value:0},attenuationColor:{value:new O1(0)},specularColor:{value:new O1(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new R1},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new R1},anisotropyVector:{value:new x1},anisotropyMap:{value:null},anisotropyMapTransform:{value:new R1}}]),vertexShader:k1.meshphysical_vert,fragmentShader:k1.meshphysical_frag};var b9={r:0,b:0,g:0},SV=new W1,gt=new R1;gt.set(-1,0,0,0,1,0,0,0,1);function gV(i,e,t,C,r,H){let V=new O1(0),n=r===!0?0:1,o,a,M=null,l=0,s=null;function L(x){let g=x.isScene===!0?x.background:null;if(g&&g.isTexture){let m=x.backgroundBlurriness>0;g=e.get(g,m)}return g}function d(x){let g=!1,m=L(x);m===null?p(V,n):m&&m.isColor&&(p(m,1),g=!0);let Z=i.xr.getEnvironmentBlendMode();Z==="additive"?t.buffers.color.setClear(0,0,0,1,H):Z==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,H),(i.autoClear||g)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function A(x,g){let m=L(g);m&&(m.isCubeTexture||m.mapping===l7)?(a===void 0&&(a=new S2(new V5(1,1,1),new e5({name:"BackgroundCubeMaterial",uniforms:P0(E5.backgroundCube.uniforms),vertexShader:E5.backgroundCube.vertexShader,fragmentShader:E5.backgroundCube.fragmentShader,side:z2,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),a.geometry.deleteAttribute("uv"),a.onBeforeRender=function(Z,v,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(a.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),C.update(a)),a.material.uniforms.envMap.value=m,a.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,a.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,a.material.uniforms.backgroundRotation.value.setFromMatrix4(SV.makeRotationFromEuler(g.backgroundRotation)).transpose(),m.isCubeTexture&&m.isRenderTargetTexture===!1&&a.material.uniforms.backgroundRotation.value.premultiply(gt),a.material.toneMapped=U1.getTransfer(m.colorSpace)!==K1,(M!==m||l!==m.version||s!==i.toneMapping)&&(a.material.needsUpdate=!0,M=m,l=m.version,s=i.toneMapping),a.layers.enableAll(),x.unshift(a,a.geometry,a.material,0,0,null)):m&&m.isTexture&&(o===void 0&&(o=new S2(new T0(2,2),new e5({name:"BackgroundMaterial",uniforms:P0(E5.background.uniforms),vertexShader:E5.background.vertexShader,fragmentShader:E5.background.fragmentShader,side:U5,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),C.update(o)),o.material.uniforms.t2D.value=m,o.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,o.material.toneMapped=U1.getTransfer(m.colorSpace)!==K1,m.matrixAutoUpdate===!0&&m.updateMatrix(),o.material.uniforms.uvTransform.value.copy(m.matrix),(M!==m||l!==m.version||s!==i.toneMapping)&&(o.material.needsUpdate=!0,M=m,l=m.version,s=i.toneMapping),o.layers.enableAll(),x.unshift(o,o.geometry,o.material,0,0,null))}function p(x,g){x.getRGB(b9,K6(i)),t.buffers.color.setClear(b9.r,b9.g,b9.b,g,H)}function c(){a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0)}return{getClearColor:function(){return V},setClearColor:function(x,g=1){V.set(x),n=g,p(V,n)},getClearAlpha:function(){return n},setClearAlpha:function(x){n=x,p(V,n)},render:d,addToRenderList:A,dispose:c}}function ZV(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),C={},r=s(null),H=r,V=!1;function n(T,R,G,X,I){let z=!1,U=l(T,X,G,R);H!==U&&(H=U,a(H.object)),z=L(T,X,G,I),z&&d(T,X,G,I),I!==null&&e.update(I,i.ELEMENT_ARRAY_BUFFER),(z||V)&&(V=!1,m(T,R,G,X),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function o(){return i.createVertexArray()}function a(T){return i.bindVertexArray(T)}function M(T){return i.deleteVertexArray(T)}function l(T,R,G,X){let I=X.wireframe===!0,z=C[R.id];z===void 0&&(z={},C[R.id]=z);let U=T.isInstancedMesh===!0?T.id:0,j=z[U];j===void 0&&(j={},z[U]=j);let t1=j[G.id];t1===void 0&&(t1={},j[G.id]=t1);let M1=t1[I];return M1===void 0&&(M1=s(o()),t1[I]=M1),M1}function s(T){let R=[],G=[],X=[];for(let I=0;I<t;I++)R[I]=0,G[I]=0,X[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:G,attributeDivisors:X,object:T,attributes:{},index:null}}function L(T,R,G,X){let I=H.attributes,z=R.attributes,U=0,j=G.getAttributes();for(let t1 in j)if(j[t1].location>=0){let p1=I[t1],A1=z[t1];if(A1===void 0&&(t1==="instanceMatrix"&&T.instanceMatrix&&(A1=T.instanceMatrix),t1==="instanceColor"&&T.instanceColor&&(A1=T.instanceColor)),p1===void 0||p1.attribute!==A1||A1&&p1.data!==A1.data)return!0;U++}return H.attributesNum!==U||H.index!==X}function d(T,R,G,X){let I={},z=R.attributes,U=0,j=G.getAttributes();for(let t1 in j)if(j[t1].location>=0){let p1=z[t1];p1===void 0&&(t1==="instanceMatrix"&&T.instanceMatrix&&(p1=T.instanceMatrix),t1==="instanceColor"&&T.instanceColor&&(p1=T.instanceColor));let A1={};A1.attribute=p1,p1&&p1.data&&(A1.data=p1.data),I[t1]=A1,U++}H.attributes=I,H.attributesNum=U,H.index=X}function A(){let T=H.newAttributes;for(let R=0,G=T.length;R<G;R++)T[R]=0}function p(T){c(T,0)}function c(T,R){let G=H.newAttributes,X=H.enabledAttributes,I=H.attributeDivisors;G[T]=1,X[T]===0&&(i.enableVertexAttribArray(T),X[T]=1),I[T]!==R&&(i.vertexAttribDivisor(T,R),I[T]=R)}function x(){let T=H.newAttributes,R=H.enabledAttributes;for(let G=0,X=R.length;G<X;G++)R[G]!==T[G]&&(i.disableVertexAttribArray(G),R[G]=0)}function g(T,R,G,X,I,z,U){U===!0?i.vertexAttribIPointer(T,R,G,I,z):i.vertexAttribPointer(T,R,G,X,I,z)}function m(T,R,G,X){A();let I=X.attributes,z=G.getAttributes(),U=R.defaultAttributeValues;for(let j in z){let t1=z[j];if(t1.location>=0){let M1=I[j];if(M1===void 0&&(j==="instanceMatrix"&&T.instanceMatrix&&(M1=T.instanceMatrix),j==="instanceColor"&&T.instanceColor&&(M1=T.instanceColor)),M1!==void 0){let p1=M1.normalized,A1=M1.itemSize,X1=e.get(M1);if(X1===void 0)continue;let L2=X1.buffer,q1=X1.type,Q=X1.bytesPerElement,H1=q1===i.INT||q1===i.UNSIGNED_INT||M1.gpuType===z4;if(M1.isInterleavedBufferAttribute){let C1=M1.data,E1=C1.stride,P1=M1.offset;if(C1.isInstancedInterleavedBuffer){for(let w1=0;w1<t1.locationSize;w1++)c(t1.location+w1,C1.meshPerAttribute);T.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=C1.meshPerAttribute*C1.count)}else for(let w1=0;w1<t1.locationSize;w1++)p(t1.location+w1);i.bindBuffer(i.ARRAY_BUFFER,L2);for(let w1=0;w1<t1.locationSize;w1++)g(t1.location+w1,A1/t1.locationSize,q1,p1,E1*Q,(P1+A1/t1.locationSize*w1)*Q,H1)}else{if(M1.isInstancedBufferAttribute){for(let C1=0;C1<t1.locationSize;C1++)c(t1.location+C1,M1.meshPerAttribute);T.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=M1.meshPerAttribute*M1.count)}else for(let C1=0;C1<t1.locationSize;C1++)p(t1.location+C1);i.bindBuffer(i.ARRAY_BUFFER,L2);for(let C1=0;C1<t1.locationSize;C1++)g(t1.location+C1,A1/t1.locationSize,q1,p1,A1*Q,A1/t1.locationSize*C1*Q,H1)}}else if(U!==void 0){let p1=U[j];if(p1!==void 0)switch(p1.length){case 2:i.vertexAttrib2fv(t1.location,p1);break;case 3:i.vertexAttrib3fv(t1.location,p1);break;case 4:i.vertexAttrib4fv(t1.location,p1);break;default:i.vertexAttrib1fv(t1.location,p1)}}}}x()}function Z(){S();for(let T in C){let R=C[T];for(let G in R){let X=R[G];for(let I in X){let z=X[I];for(let U in z)M(z[U].object),delete z[U];delete X[I]}}delete C[T]}}function v(T){if(C[T.id]===void 0)return;let R=C[T.id];for(let G in R){let X=R[G];for(let I in X){let z=X[I];for(let U in z)M(z[U].object),delete z[U];delete X[I]}}delete C[T.id]}function _(T){for(let R in C){let G=C[R];for(let X in G){let I=G[X];if(I[T.id]===void 0)continue;let z=I[T.id];for(let U in z)M(z[U].object),delete z[U];delete I[T.id]}}}function h(T){for(let R in C){let G=C[R],X=T.isInstancedMesh===!0?T.id:0,I=G[X];if(I!==void 0){for(let z in I){let U=I[z];for(let j in U)M(U[j].object),delete U[j];delete I[z]}delete G[X],Object.keys(G).length===0&&delete C[R]}}}function S(){b(),V=!0,H!==r&&(H=r,a(H.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:n,reset:S,resetDefaultState:b,dispose:Z,releaseStatesOfGeometry:v,releaseStatesOfObject:h,releaseStatesOfProgram:_,initAttributes:A,enableAttribute:p,disableUnusedAttributes:x}}function yV(i,e,t){let C;function r(o){C=o}function H(o,a){i.drawArrays(C,o,a),t.update(a,C,1)}function V(o,a,M){M!==0&&(i.drawArraysInstanced(C,o,a,M),t.update(a,C,M))}function n(o,a,M){if(M===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(C,o,0,a,0,M);let s=0;for(let L=0;L<M;L++)s+=a[L];t.update(s,C,1)}this.setMode=r,this.render=H,this.renderInstances=V,this.renderMultiDraw=n}function _V(i,e,t,C){let r;function H(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function V(_){return!(_!==a5&&C.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function n(_){let h=_===T5&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==W2&&C.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&_!==o5&&!h)}function o(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",M=o(a);M!==a&&(_1("WebGLRenderer:",a,"not supported, using",M,"instead."),a=M);let l=t.logarithmicDepthBuffer===!0,s=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&s===!1&&_1("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let L=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),c=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),g=i.getParameter(i.MAX_VARYING_VECTORS),m=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),Z=i.getParameter(i.MAX_SAMPLES),v=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:H,getMaxPrecision:o,textureFormatReadable:V,textureTypeReadable:n,precision:a,logarithmicDepthBuffer:l,reversedDepthBuffer:s,maxTextures:L,maxVertexTextures:d,maxTextureSize:A,maxCubemapSize:p,maxAttributes:c,maxVertexUniforms:x,maxVaryings:g,maxFragmentUniforms:m,maxSamples:Z,samples:v}}function bV(i){let e=this,t=null,C=0,r=!1,H=!1,V=new r5,n=new R1,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(l,s){let L=l.length!==0||s||C!==0||r;return r=s,C=l.length,L},this.beginShadows=function(){H=!0,M(null)},this.endShadows=function(){H=!1},this.setGlobalState=function(l,s){t=M(l,s,0)},this.setState=function(l,s,L){let d=l.clippingPlanes,A=l.clipIntersection,p=l.clipShadows,c=i.get(l);if(!r||d===null||d.length===0||H&&!p)H?M(null):a();else{let x=H?0:C,g=x*4,m=c.clippingState||null;o.value=m,m=M(d,s,g,L);for(let Z=0;Z!==g;++Z)m[Z]=t[Z];c.clippingState=m,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=x}};function a(){o.value!==t&&(o.value=t,o.needsUpdate=C>0),e.numPlanes=C,e.numIntersection=0}function M(l,s,L,d){let A=l!==null?l.length:0,p=null;if(A!==0){if(p=o.value,d!==!0||p===null){let c=L+A*4,x=s.matrixWorldInverse;n.getNormalMatrix(x),(p===null||p.length<c)&&(p=new Float32Array(c));for(let g=0,m=L;g!==A;++g,m+=4)V.copy(l[g]).applyMatrix4(x,n),V.normal.toArray(p,m),p[m+3]=V.constant}o.value=p,o.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,p}}var u0=4,Ct=[.125,.215,.35,.446,.526,.582],B0=20,wV=256,f7=new u3,it=new O1,e8=null,t8=0,C8=0,i8=!1,TV=new w,T9=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,C=.1,r=100,H={}){let{size:V=256,position:n=TV}=H;e8=this._renderer.getRenderTarget(),t8=this._renderer.getActiveCubeFace(),C8=this._renderer.getActiveMipmapLevel(),i8=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(V);let o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(e,C,r,o,n),t>0&&this._blur(o,0,0,t),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vt(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ht(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(e8,t8,C8),this._renderer.xr.enabled=i8,e.scissorTest=!1,v3(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===l0||e.mapping===R0?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),e8=this._renderer.getRenderTarget(),t8=this._renderer.getActiveCubeFace(),C8=this._renderer.getActiveMipmapLevel(),i8=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let C=t||this._allocateTargets();return this._textureToCubeUV(e,C),this._applyPMREM(C),this._cleanup(C),C}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,C={magFilter:v2,minFilter:v2,generateMipmaps:!1,type:T5,format:a5,colorSpace:U3,depthBuffer:!1},r=rt(e,t,C);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=rt(e,t,C);let{_lodMax:H}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=OV(H)),this._blurMaterial=RV(H,e,t),this._ggxMaterial=EV(H,e,t)}return r}_compileMaterial(e){let t=new S2(new f2,e);this._renderer.compile(t,f7)}_sceneToCubeUV(e,t,C,r,H){let o=new I2(90,1,t,C),a=[1,-1,1,1,1,1],M=[1,1,1,-1,-1,-1],l=this._renderer,s=l.autoClear,L=l.toneMapping;l.getClearColor(it),l.toneMapping=f5,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(r),l.clearDepth(),l.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new S2(new V5,new n0({name:"PMREM.Background",side:z2,depthWrite:!1,depthTest:!1})));let A=this._backgroundBox,p=A.material,c=!1,x=e.background;x?x.isColor&&(p.color.copy(x),e.background=null,c=!0):(p.color.copy(it),c=!0);for(let g=0;g<6;g++){let m=g%3;m===0?(o.up.set(0,a[g],0),o.position.set(H.x,H.y,H.z),o.lookAt(H.x+M[g],H.y,H.z)):m===1?(o.up.set(0,0,a[g]),o.position.set(H.x,H.y,H.z),o.lookAt(H.x,H.y+M[g],H.z)):(o.up.set(0,a[g],0),o.position.set(H.x,H.y,H.z),o.lookAt(H.x,H.y,H.z+M[g]));let Z=this._cubeSize;v3(r,m*Z,g>2?Z:0,Z,Z),l.setRenderTarget(r),c&&l.render(A,o),l.render(e,o)}l.toneMapping=L,l.autoClear=s,e.background=x}_textureToCubeUV(e,t){let C=this._renderer,r=e.mapping===l0||e.mapping===R0;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vt()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ht());let H=r?this._cubemapMaterial:this._equirectMaterial,V=this._lodMeshes[0];V.material=H;let n=H.uniforms;n.envMap.value=e;let o=this._cubeSize;v3(t,0,0,3*o,2*o),C.setRenderTarget(t),C.render(V,f7)}_applyPMREM(e){let t=this._renderer,C=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let H=1;H<r;H++)this._applyGGXFilter(e,H-1,H);t.autoClear=C}_applyGGXFilter(e,t,C){let r=this._renderer,H=this._pingPongRenderTarget,V=this._ggxMaterial,n=this._lodMeshes[C];n.material=V;let o=V.uniforms,a=C/(this._lodMeshes.length-1),M=t/(this._lodMeshes.length-1),l=Math.sqrt(a*a-M*M),s=0+a*1.25,L=l*s,{_lodMax:d}=this,A=this._sizeLods[C],p=3*A*(C>d-u0?C-d+u0:0),c=4*(this._cubeSize-A);o.envMap.value=e.texture,o.roughness.value=L,o.mipInt.value=d-t,v3(H,p,c,3*A,2*A),r.setRenderTarget(H),r.render(n,f7),o.envMap.value=H.texture,o.roughness.value=0,o.mipInt.value=d-C,v3(e,p,c,3*A,2*A),r.setRenderTarget(e),r.render(n,f7)}_blur(e,t,C,r,H){let V=this._pingPongRenderTarget;this._halfBlur(e,V,t,C,r,"latitudinal",H),this._halfBlur(V,e,C,C,r,"longitudinal",H)}_halfBlur(e,t,C,r,H,V,n){let o=this._renderer,a=this._blurMaterial;V!=="latitudinal"&&V!=="longitudinal"&&b1("blur direction must be either latitudinal or longitudinal!");let M=3,l=this._lodMeshes[r];l.material=a;let s=a.uniforms,L=this._sizeLods[C]-1,d=isFinite(H)?Math.PI/(2*L):2*Math.PI/(2*B0-1),A=H/d,p=isFinite(H)?1+Math.floor(M*A):B0;p>B0&&_1(`sigmaRadians, ${H}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${B0}`);let c=[],x=0;for(let _=0;_<B0;++_){let h=_/A,S=Math.exp(-h*h/2);c.push(S),_===0?x+=S:_<p&&(x+=2*S)}for(let _=0;_<c.length;_++)c[_]=c[_]/x;s.envMap.value=e.texture,s.samples.value=p,s.weights.value=c,s.latitudinal.value=V==="latitudinal",n&&(s.poleAxis.value=n);let{_lodMax:g}=this;s.dTheta.value=d,s.mipInt.value=g-C;let m=this._sizeLods[r],Z=3*m*(r>g-u0?r-g+u0:0),v=4*(this._cubeSize-m);v3(t,Z,v,3*m,2*m),o.setRenderTarget(t),o.render(l,f7)}};function OV(i){let e=[],t=[],C=[],r=i,H=i-u0+1+Ct.length;for(let V=0;V<H;V++){let n=Math.pow(2,r);e.push(n);let o=1/n;V>i-u0?o=Ct[V-i+u0-1]:V===0&&(o=0),t.push(o);let a=1/(n-2),M=-a,l=1+a,s=[M,M,l,M,l,l,M,M,l,l,M,l],L=6,d=6,A=3,p=2,c=1,x=new Float32Array(A*d*L),g=new Float32Array(p*d*L),m=new Float32Array(c*d*L);for(let v=0;v<L;v++){let _=v%3*2/3-1,h=v>2?0:-1,S=[_,h,0,_+2/3,h,0,_+2/3,h+1,0,_,h,0,_+2/3,h+1,0,_,h+1,0];x.set(S,A*d*v),g.set(s,p*d*v);let b=[v,v,v,v,v,v];m.set(b,c*d*v)}let Z=new f2;Z.setAttribute("position",new d2(x,A)),Z.setAttribute("uv",new d2(g,p)),Z.setAttribute("faceIndex",new d2(m,c)),C.push(new S2(Z,null)),r>u0&&r--}return{lodMeshes:C,sizeLods:e,sigmas:t}}function rt(i,e,t){let C=new J2(i,e,t);return C.texture.mapping=l7,C.texture.name="PMREM.cubeUv",C.scissorTest=!0,C}function v3(i,e,t,C,r){i.viewport.set(e,t,C,r),i.scissor.set(e,t,C,r)}function EV(i,e,t){return new e5({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:wV,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:R9(),fragmentShader:`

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
		`,blending:w5,depthTest:!1,depthWrite:!1})}function RV(i,e,t){let C=new Float32Array(B0),r=new w(0,1,0);return new e5({name:"SphericalGaussianBlur",defines:{n:B0,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:C},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:R9(),fragmentShader:`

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
		`,blending:w5,depthTest:!1,depthWrite:!1})}function Ht(){return new e5({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:R9(),fragmentShader:`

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
		`,blending:w5,depthTest:!1,depthWrite:!1})}function Vt(){return new e5({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:R9(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:w5,depthTest:!1,depthWrite:!1})}function R9(){return`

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
	`}var O9=class extends J2{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let C={width:e,height:e,depth:1},r=[C,C,C,C,C,C];this.texture=new t7(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let C={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new V5(5,5,5),H=new e5({name:"CubemapFromEquirect",uniforms:P0(C.uniforms),vertexShader:C.vertexShader,fragmentShader:C.fragmentShader,side:z2,blending:w5});H.uniforms.tEquirect.value=t;let V=new S2(r,H),n=t.minFilter;return t.minFilter===d0&&(t.minFilter=v2),new k4(1,10,this).update(e,V),t.minFilter=n,V.geometry.dispose(),V.material.dispose(),this}clear(e,t=!0,C=!0,r=!0){let H=e.getRenderTarget();for(let V=0;V<6;V++)e.setRenderTarget(this,V),e.clear(t,C,r);e.setRenderTarget(H)}};function PV(i){let e=new WeakMap,t=new WeakMap,C=null;function r(s,L=!1){return s==null?null:L?V(s):H(s)}function H(s){if(s&&s.isTexture){let L=s.mapping;if(L===D4||L===N4)if(e.has(s)){let d=e.get(s).texture;return n(d,s.mapping)}else{let d=s.image;if(d&&d.height>0){let A=new O9(d.height);return A.fromEquirectangularTexture(i,s),e.set(s,A),s.addEventListener("dispose",a),n(A.texture,s.mapping)}else return null}}return s}function V(s){if(s&&s.isTexture){let L=s.mapping,d=L===D4||L===N4,A=L===l0||L===R0;if(d||A){let p=t.get(s),c=p!==void 0?p.texture.pmremVersion:0;if(s.isRenderTargetTexture&&s.pmremVersion!==c)return C===null&&(C=new T9(i)),p=d?C.fromEquirectangular(s,p):C.fromCubemap(s,p),p.texture.pmremVersion=s.pmremVersion,t.set(s,p),p.texture;if(p!==void 0)return p.texture;{let x=s.image;return d&&x&&x.height>0||A&&x&&o(x)?(C===null&&(C=new T9(i)),p=d?C.fromEquirectangular(s):C.fromCubemap(s),p.texture.pmremVersion=s.pmremVersion,t.set(s,p),s.addEventListener("dispose",M),p.texture):null}}}return s}function n(s,L){return L===D4?s.mapping=l0:L===N4&&(s.mapping=R0),s}function o(s){let L=0,d=6;for(let A=0;A<d;A++)s[A]!==void 0&&L++;return L===d}function a(s){let L=s.target;L.removeEventListener("dispose",a);let d=e.get(L);d!==void 0&&(e.delete(L),d.dispose())}function M(s){let L=s.target;L.removeEventListener("dispose",M);let d=t.get(L);d!==void 0&&(t.delete(L),d.dispose())}function l(){e=new WeakMap,t=new WeakMap,C!==null&&(C.dispose(),C=null)}return{get:r,dispose:l}}function BV(i){let e={};function t(C){if(e[C]!==void 0)return e[C];let r=i.getExtension(C);return e[C]=r,r}return{has:function(C){return t(C)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(C){let r=t(C);return r===null&&_0("WebGLRenderer: "+C+" extension not supported."),r}}}function IV(i,e,t,C){let r={},H=new WeakMap;function V(l){let s=l.target;s.index!==null&&e.remove(s.index);for(let d in s.attributes)e.remove(s.attributes[d]);s.removeEventListener("dispose",V),delete r[s.id];let L=H.get(s);L&&(e.remove(L),H.delete(s)),C.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,t.memory.geometries--}function n(l,s){return r[s.id]===!0||(s.addEventListener("dispose",V),r[s.id]=!0,t.memory.geometries++),s}function o(l){let s=l.attributes;for(let L in s)e.update(s[L],i.ARRAY_BUFFER)}function a(l){let s=[],L=l.index,d=l.attributes.position,A=0;if(d===void 0)return;if(L!==null){let x=L.array;A=L.version;for(let g=0,m=x.length;g<m;g+=3){let Z=x[g+0],v=x[g+1],_=x[g+2];s.push(Z,v,v,_,_,Z)}}else{let x=d.array;A=d.version;for(let g=0,m=x.length/3-1;g<m;g+=3){let Z=g+0,v=g+1,_=g+2;s.push(Z,v,v,_,_,Z)}}let p=new(d.count>=65535?Y3:$3)(s,1);p.version=A;let c=H.get(l);c&&e.remove(c),H.set(l,p)}function M(l){let s=H.get(l);if(s){let L=l.index;L!==null&&s.version<L.version&&a(l)}else a(l);return H.get(l)}return{get:n,update:o,getWireframeAttribute:M}}function kV(i,e,t){let C;function r(l){C=l}let H,V;function n(l){H=l.type,V=l.bytesPerElement}function o(l,s){i.drawElements(C,s,H,l*V),t.update(s,C,1)}function a(l,s,L){L!==0&&(i.drawElementsInstanced(C,s,H,l*V,L),t.update(s,C,L))}function M(l,s,L){if(L===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(C,s,0,H,l,0,L);let A=0;for(let p=0;p<L;p++)A+=s[p];t.update(A,C,1)}this.setMode=r,this.setIndex=n,this.render=o,this.renderInstances=a,this.renderMultiDraw=M}function FV(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function C(H,V,n){switch(t.calls++,V){case i.TRIANGLES:t.triangles+=n*(H/3);break;case i.LINES:t.lines+=n*(H/2);break;case i.LINE_STRIP:t.lines+=n*(H-1);break;case i.LINE_LOOP:t.lines+=n*H;break;case i.POINTS:t.points+=n*H;break;default:b1("WebGLInfo: Unknown draw mode:",V);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:C}}function DV(i,e,t){let C=new WeakMap,r=new V2;function H(V,n,o){let a=V.morphTargetInfluences,M=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,l=M!==void 0?M.length:0,s=C.get(n);if(s===void 0||s.count!==l){let S=function(){_.dispose(),C.delete(n),n.removeEventListener("dispose",S)};s!==void 0&&s.texture.dispose();let L=n.morphAttributes.position!==void 0,d=n.morphAttributes.normal!==void 0,A=n.morphAttributes.color!==void 0,p=n.morphAttributes.position||[],c=n.morphAttributes.normal||[],x=n.morphAttributes.color||[],g=0;L===!0&&(g=1),d===!0&&(g=2),A===!0&&(g=3);let m=n.attributes.position.count*g,Z=1;m>e.maxTextureSize&&(Z=Math.ceil(m/e.maxTextureSize),m=e.maxTextureSize);let v=new Float32Array(m*Z*4*l),_=new X3(v,m,Z,l);_.type=o5,_.needsUpdate=!0;let h=g*4;for(let b=0;b<l;b++){let T=p[b],R=c[b],G=x[b],X=m*Z*4*b;for(let I=0;I<T.count;I++){let z=I*h;L===!0&&(r.fromBufferAttribute(T,I),v[X+z+0]=r.x,v[X+z+1]=r.y,v[X+z+2]=r.z,v[X+z+3]=0),d===!0&&(r.fromBufferAttribute(R,I),v[X+z+4]=r.x,v[X+z+5]=r.y,v[X+z+6]=r.z,v[X+z+7]=0),A===!0&&(r.fromBufferAttribute(G,I),v[X+z+8]=r.x,v[X+z+9]=r.y,v[X+z+10]=r.z,v[X+z+11]=G.itemSize===4?r.w:1)}}s={count:l,texture:_,size:new x1(m,Z)},C.set(n,s),n.addEventListener("dispose",S)}if(V.isInstancedMesh===!0&&V.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",V.morphTexture,t);else{let L=0;for(let A=0;A<a.length;A++)L+=a[A];let d=n.morphTargetsRelative?1:1-L;o.getUniforms().setValue(i,"morphTargetBaseInfluence",d),o.getUniforms().setValue(i,"morphTargetInfluences",a)}o.getUniforms().setValue(i,"morphTargetsTexture",s.texture,t),o.getUniforms().setValue(i,"morphTargetsTextureSize",s.size)}return{update:H}}function NV(i,e,t,C,r){let H=new WeakMap;function V(a){let M=r.render.frame,l=a.geometry,s=e.get(a,l);if(H.get(s)!==M&&(e.update(s),H.set(s,M)),a.isInstancedMesh&&(a.hasEventListener("dispose",o)===!1&&a.addEventListener("dispose",o),H.get(a)!==M&&(t.update(a.instanceMatrix,i.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,i.ARRAY_BUFFER),H.set(a,M))),a.isSkinnedMesh){let L=a.skeleton;H.get(L)!==M&&(L.update(),H.set(L,M))}return s}function n(){H=new WeakMap}function o(a){let M=a.target;M.removeEventListener("dispose",o),C.releaseStatesOfObject(M),t.remove(M.instanceMatrix),M.instanceColor!==null&&t.remove(M.instanceColor)}return{update:V,dispose:n}}var UV={[R6]:"LINEAR_TONE_MAPPING",[P6]:"REINHARD_TONE_MAPPING",[B6]:"CINEON_TONE_MAPPING",[M7]:"ACES_FILMIC_TONE_MAPPING",[k6]:"AGX_TONE_MAPPING",[F6]:"NEUTRAL_TONE_MAPPING",[I6]:"CUSTOM_TONE_MAPPING"};function zV(i,e,t,C,r,H){let V=new J2(e,t,{type:i,depthBuffer:r,stencilBuffer:H,samples:C?4:0,depthTexture:r?new X5(e,t):void 0}),n=new J2(e,t,{type:T5,depthBuffer:!1,stencilBuffer:!1}),o=new f2;o.setAttribute("position",new o2([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new o2([0,2,0,0,2,0],2));let a=new g4({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),M=new S2(o,a),l=new u3(-1,1,1,-1,0,1),s=null,L=null,d=!1,A,p=null,c=[],x=!1;this.setSize=function(g,m){V.setSize(g,m),n.setSize(g,m);for(let Z=0;Z<c.length;Z++){let v=c[Z];v.setSize&&v.setSize(g,m)}},this.setEffects=function(g){c=g,x=c.length>0&&c[0].isRenderPass===!0;let m=V.width,Z=V.height;for(let v=0;v<c.length;v++){let _=c[v];_.setSize&&_.setSize(m,Z)}},this.begin=function(g,m){if(d||g.toneMapping===f5&&c.length===0)return!1;if(p=m,m!==null){let Z=m.width,v=m.height;(V.width!==Z||V.height!==v)&&this.setSize(Z,v)}return x===!1&&g.setRenderTarget(V),A=g.toneMapping,g.toneMapping=f5,!0},this.hasRenderPass=function(){return x},this.end=function(g,m){g.toneMapping=A,d=!0;let Z=V,v=n;for(let _=0;_<c.length;_++){let h=c[_];if(h.enabled!==!1&&(h.render(g,v,Z,m),h.needsSwap!==!1)){let S=Z;Z=v,v=S}}if(s!==g.outputColorSpace||L!==g.toneMapping){s=g.outputColorSpace,L=g.toneMapping,a.defines={},U1.getTransfer(s)===K1&&(a.defines.SRGB_TRANSFER="");let _=UV[L];_&&(a.defines[_]=""),a.needsUpdate=!0}a.uniforms.tDiffuse.value=Z.texture,g.setRenderTarget(p),g.render(M,l),p=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){V.depthTexture&&V.depthTexture.dispose(),V.dispose(),n.dispose(),o.dispose(),a.dispose()}}var Zt=new U2,V8=new X5(1,1),yt=new X3,_t=new x4,bt=new t7,nt=[],ot=[],at=new Float32Array(16),Lt=new Float32Array(9),st=new Float32Array(4);function g3(i,e,t){let C=i[0];if(C<=0||C>0)return i;let r=e*t,H=nt[r];if(H===void 0&&(H=new Float32Array(r),nt[r]=H),e!==0){C.toArray(H,0);for(let V=1,n=0;V!==e;++V)n+=t,i[V].toArray(H,n)}return H}function g2(i,e){if(i.length!==e.length)return!1;for(let t=0,C=i.length;t<C;t++)if(i[t]!==e[t])return!1;return!0}function Z2(i,e){for(let t=0,C=e.length;t<C;t++)i[t]=e[t]}function P9(i,e){let t=ot[e];t===void 0&&(t=new Int32Array(e),ot[e]=t);for(let C=0;C!==e;++C)t[C]=i.allocateTextureUnit();return t}function GV(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function WV(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(g2(t,e))return;i.uniform2fv(this.addr,e),Z2(t,e)}}function XV(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(g2(t,e))return;i.uniform3fv(this.addr,e),Z2(t,e)}}function qV(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(g2(t,e))return;i.uniform4fv(this.addr,e),Z2(t,e)}}function $V(i,e){let t=this.cache,C=e.elements;if(C===void 0){if(g2(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Z2(t,e)}else{if(g2(t,C))return;st.set(C),i.uniformMatrix2fv(this.addr,!1,st),Z2(t,C)}}function YV(i,e){let t=this.cache,C=e.elements;if(C===void 0){if(g2(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Z2(t,e)}else{if(g2(t,C))return;Lt.set(C),i.uniformMatrix3fv(this.addr,!1,Lt),Z2(t,C)}}function KV(i,e){let t=this.cache,C=e.elements;if(C===void 0){if(g2(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Z2(t,e)}else{if(g2(t,C))return;at.set(C),i.uniformMatrix4fv(this.addr,!1,at),Z2(t,C)}}function QV(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function JV(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(g2(t,e))return;i.uniform2iv(this.addr,e),Z2(t,e)}}function jV(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(g2(t,e))return;i.uniform3iv(this.addr,e),Z2(t,e)}}function en(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(g2(t,e))return;i.uniform4iv(this.addr,e),Z2(t,e)}}function tn(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Cn(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(g2(t,e))return;i.uniform2uiv(this.addr,e),Z2(t,e)}}function rn(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(g2(t,e))return;i.uniform3uiv(this.addr,e),Z2(t,e)}}function Hn(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(g2(t,e))return;i.uniform4uiv(this.addr,e),Z2(t,e)}}function Vn(i,e,t){let C=this.cache,r=t.allocateTextureUnit();C[0]!==r&&(i.uniform1i(this.addr,r),C[0]=r);let H;this.type===i.SAMPLER_2D_SHADOW?(V8.compareFunction=t.isReversedDepthBuffer()?_9:y9,H=V8):H=Zt,t.setTexture2D(e||H,r)}function nn(i,e,t){let C=this.cache,r=t.allocateTextureUnit();C[0]!==r&&(i.uniform1i(this.addr,r),C[0]=r),t.setTexture3D(e||_t,r)}function on(i,e,t){let C=this.cache,r=t.allocateTextureUnit();C[0]!==r&&(i.uniform1i(this.addr,r),C[0]=r),t.setTextureCube(e||bt,r)}function an(i,e,t){let C=this.cache,r=t.allocateTextureUnit();C[0]!==r&&(i.uniform1i(this.addr,r),C[0]=r),t.setTexture2DArray(e||yt,r)}function Ln(i){switch(i){case 5126:return GV;case 35664:return WV;case 35665:return XV;case 35666:return qV;case 35674:return $V;case 35675:return YV;case 35676:return KV;case 5124:case 35670:return QV;case 35667:case 35671:return JV;case 35668:case 35672:return jV;case 35669:case 35673:return en;case 5125:return tn;case 36294:return Cn;case 36295:return rn;case 36296:return Hn;case 35678:case 36198:case 36298:case 36306:case 35682:return Vn;case 35679:case 36299:case 36307:return nn;case 35680:case 36300:case 36308:case 36293:return on;case 36289:case 36303:case 36311:case 36292:return an}}function sn(i,e){i.uniform1fv(this.addr,e)}function Mn(i,e){let t=g3(e,this.size,2);i.uniform2fv(this.addr,t)}function ln(i,e){let t=g3(e,this.size,3);i.uniform3fv(this.addr,t)}function dn(i,e){let t=g3(e,this.size,4);i.uniform4fv(this.addr,t)}function cn(i,e){let t=g3(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function pn(i,e){let t=g3(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function un(i,e){let t=g3(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function hn(i,e){i.uniform1iv(this.addr,e)}function An(i,e){i.uniform2iv(this.addr,e)}function mn(i,e){i.uniform3iv(this.addr,e)}function fn(i,e){i.uniform4iv(this.addr,e)}function xn(i,e){i.uniform1uiv(this.addr,e)}function vn(i,e){i.uniform2uiv(this.addr,e)}function Sn(i,e){i.uniform3uiv(this.addr,e)}function gn(i,e){i.uniform4uiv(this.addr,e)}function Zn(i,e,t){let C=this.cache,r=e.length,H=P9(t,r);g2(C,H)||(i.uniform1iv(this.addr,H),Z2(C,H));let V;this.type===i.SAMPLER_2D_SHADOW?V=V8:V=Zt;for(let n=0;n!==r;++n)t.setTexture2D(e[n]||V,H[n])}function yn(i,e,t){let C=this.cache,r=e.length,H=P9(t,r);g2(C,H)||(i.uniform1iv(this.addr,H),Z2(C,H));for(let V=0;V!==r;++V)t.setTexture3D(e[V]||_t,H[V])}function _n(i,e,t){let C=this.cache,r=e.length,H=P9(t,r);g2(C,H)||(i.uniform1iv(this.addr,H),Z2(C,H));for(let V=0;V!==r;++V)t.setTextureCube(e[V]||bt,H[V])}function bn(i,e,t){let C=this.cache,r=e.length,H=P9(t,r);g2(C,H)||(i.uniform1iv(this.addr,H),Z2(C,H));for(let V=0;V!==r;++V)t.setTexture2DArray(e[V]||yt,H[V])}function wn(i){switch(i){case 5126:return sn;case 35664:return Mn;case 35665:return ln;case 35666:return dn;case 35674:return cn;case 35675:return pn;case 35676:return un;case 5124:case 35670:return hn;case 35667:case 35671:return An;case 35668:case 35672:return mn;case 35669:case 35673:return fn;case 5125:return xn;case 36294:return vn;case 36295:return Sn;case 36296:return gn;case 35678:case 36198:case 36298:case 36306:case 35682:return Zn;case 35679:case 36299:case 36307:return yn;case 35680:case 36300:case 36308:case 36293:return _n;case 36289:case 36303:case 36311:case 36292:return bn}}var n8=class{constructor(e,t,C){this.id=e,this.addr=C,this.cache=[],this.type=t.type,this.setValue=Ln(t.type)}},o8=class{constructor(e,t,C){this.id=e,this.addr=C,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=wn(t.type)}},a8=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,C){let r=this.seq;for(let H=0,V=r.length;H!==V;++H){let n=r[H];n.setValue(e,t[n.id],C)}}},r8=/(\w+)(\])?(\[|\.)?/g;function Mt(i,e){i.seq.push(e),i.map[e.id]=e}function Tn(i,e,t){let C=i.name,r=C.length;for(r8.lastIndex=0;;){let H=r8.exec(C),V=r8.lastIndex,n=H[1],o=H[2]==="]",a=H[3];if(o&&(n=n|0),a===void 0||a==="["&&V+2===r){Mt(t,a===void 0?new n8(n,i,e):new o8(n,i,e));break}else{let l=t.map[n];l===void 0&&(l=new a8(n),Mt(t,l)),t=l}}}var S3=class{constructor(e,t){this.seq=[],this.map={};let C=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let V=0;V<C;++V){let n=e.getActiveUniform(t,V),o=e.getUniformLocation(t,n.name);Tn(n,o,this)}let r=[],H=[];for(let V of this.seq)V.type===e.SAMPLER_2D_SHADOW||V.type===e.SAMPLER_CUBE_SHADOW||V.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(V):H.push(V);r.length>0&&(this.seq=r.concat(H))}setValue(e,t,C,r){let H=this.map[t];H!==void 0&&H.setValue(e,C,r)}setOptional(e,t,C){let r=t[C];r!==void 0&&this.setValue(e,C,r)}static upload(e,t,C,r){for(let H=0,V=t.length;H!==V;++H){let n=t[H],o=C[n.id];o.needsUpdate!==!1&&n.setValue(e,o.value,r)}}static seqWithValue(e,t){let C=[];for(let r=0,H=e.length;r!==H;++r){let V=e[r];V.id in t&&C.push(V)}return C}};function lt(i,e,t){let C=i.createShader(e);return i.shaderSource(C,t),i.compileShader(C),C}var On=37297,En=0;function Rn(i,e){let t=i.split(`
`),C=[],r=Math.max(e-6,0),H=Math.min(e+6,t.length);for(let V=r;V<H;V++){let n=V+1;C.push(`${n===e?">":" "} ${n}: ${t[V]}`)}return C.join(`
`)}var dt=new R1;function Pn(i){U1._getMatrix(dt,U1.workingColorSpace,i);let e=`mat3( ${dt.elements.map(t=>t.toFixed(4))} )`;switch(U1.getTransfer(i)){case z3:return[e,"LinearTransferOETF"];case K1:return[e,"sRGBTransferOETF"];default:return _1("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ct(i,e,t){let C=i.getShaderParameter(e,i.COMPILE_STATUS),H=(i.getShaderInfoLog(e)||"").trim();if(C&&H==="")return"";let V=/ERROR: 0:(\d+)/.exec(H);if(V){let n=parseInt(V[1]);return t.toUpperCase()+`

`+H+`

`+Rn(i.getShaderSource(e),n)}else return H}function Bn(i,e){let t=Pn(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var In={[R6]:"Linear",[P6]:"Reinhard",[B6]:"Cineon",[M7]:"ACESFilmic",[k6]:"AgX",[F6]:"Neutral",[I6]:"Custom"};function kn(i,e){let t=In[e];return t===void 0?(_1("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var w9=new w;function Fn(){U1.getLuminanceCoefficients(w9);let i=w9.x.toFixed(4),e=w9.y.toFixed(4),t=w9.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Dn(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(v7).join(`
`)}function Nn(i){let e=[];for(let t in i){let C=i[t];C!==!1&&e.push("#define "+t+" "+C)}return e.join(`
`)}function Un(i,e){let t={},C=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<C;r++){let H=i.getActiveAttrib(e,r),V=H.name,n=1;H.type===i.FLOAT_MAT2&&(n=2),H.type===i.FLOAT_MAT3&&(n=3),H.type===i.FLOAT_MAT4&&(n=4),t[V]={type:H.type,location:i.getAttribLocation(e,V),locationSize:n}}return t}function v7(i){return i!==""}function pt(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ut(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var zn=/^[ \t]*#include +<([\w\d./]+)>/gm;function L8(i){return i.replace(zn,Wn)}var Gn=new Map;function Wn(i,e){let t=k1[e];if(t===void 0){let C=Gn.get(e);if(C!==void 0)t=k1[C],_1('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,C);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return L8(t)}var Xn=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ht(i){return i.replace(Xn,qn)}function qn(i,e,t,C){let r="";for(let H=parseInt(e);H<parseInt(t);H++)r+=C.replace(/\[\s*i\s*\]/g,"[ "+H+" ]").replace(/UNROLLED_LOOP_INDEX/g,H);return r}function At(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var $n={[E0]:"SHADOWMAP_TYPE_PCF",[A3]:"SHADOWMAP_TYPE_VSM"};function Yn(i){return $n[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Kn={[l0]:"ENVMAP_TYPE_CUBE",[R0]:"ENVMAP_TYPE_CUBE",[l7]:"ENVMAP_TYPE_CUBE_UV"};function Qn(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":Kn[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var Jn={[R0]:"ENVMAP_MODE_REFRACTION"};function jn(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Jn[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var eo={[E6]:"ENVMAP_BLENDING_MULTIPLY",[Ie]:"ENVMAP_BLENDING_MIX",[ke]:"ENVMAP_BLENDING_ADD"};function to(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":eo[i.combine]||"ENVMAP_BLENDING_NONE"}function Co(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,C=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:C,maxMip:t}}function io(i,e,t,C){let r=i.getContext(),H=t.defines,V=t.vertexShader,n=t.fragmentShader,o=Yn(t),a=Qn(t),M=jn(t),l=to(t),s=Co(t),L=Dn(t),d=Nn(H),A=r.createProgram(),p,c,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(v7).join(`
`),p.length>0&&(p+=`
`),c=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(v7).join(`
`),c.length>0&&(c+=`
`)):(p=[At(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+M:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(v7).join(`
`),c=[At(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+a:"",t.envMap?"#define "+M:"",t.envMap?"#define "+l:"",s?"#define CUBEUV_TEXEL_WIDTH "+s.texelWidth:"",s?"#define CUBEUV_TEXEL_HEIGHT "+s.texelHeight:"",s?"#define CUBEUV_MAX_MIP "+s.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==f5?"#define TONE_MAPPING":"",t.toneMapping!==f5?k1.tonemapping_pars_fragment:"",t.toneMapping!==f5?kn("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",k1.colorspace_pars_fragment,Bn("linearToOutputTexel",t.outputColorSpace),Fn(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(v7).join(`
`)),V=L8(V),V=pt(V,t),V=ut(V,t),n=L8(n),n=pt(n,t),n=ut(n,t),V=ht(V),n=ht(n),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[L,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,c=["#define varying in",t.glslVersion===q6?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===q6?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+c);let g=x+p+V,m=x+c+n,Z=lt(r,r.VERTEX_SHADER,g),v=lt(r,r.FRAGMENT_SHADER,m);r.attachShader(A,Z),r.attachShader(A,v),t.index0AttributeName!==void 0?r.bindAttribLocation(A,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(A,0,"position"),r.linkProgram(A);function _(T){if(i.debug.checkShaderErrors){let R=r.getProgramInfoLog(A)||"",G=r.getShaderInfoLog(Z)||"",X=r.getShaderInfoLog(v)||"",I=R.trim(),z=G.trim(),U=X.trim(),j=!0,t1=!0;if(r.getProgramParameter(A,r.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,A,Z,v);else{let M1=ct(r,Z,"vertex"),p1=ct(r,v,"fragment");b1("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(A,r.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+I+`
`+M1+`
`+p1)}else I!==""?_1("WebGLProgram: Program Info Log:",I):(z===""||U==="")&&(t1=!1);t1&&(T.diagnostics={runnable:j,programLog:I,vertexShader:{log:z,prefix:p},fragmentShader:{log:U,prefix:c}})}r.deleteShader(Z),r.deleteShader(v),h=new S3(r,A),S=Un(r,A)}let h;this.getUniforms=function(){return h===void 0&&_(this),h};let S;this.getAttributes=function(){return S===void 0&&_(this),S};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(A,On)),b},this.destroy=function(){C.releaseStatesOfProgram(this),r.deleteProgram(A),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=En++,this.cacheKey=e,this.usedTimes=1,this.program=A,this.vertexShader=Z,this.fragmentShader=v,this}var ro=0,s8=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,C){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(C)===!1&&(r.add(C),C.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let C of t)C.usedTimes--,C.usedTimes===0&&this.shaderCache.delete(C.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,C=t.get(e);return C===void 0&&(C=new Set,t.set(e,C)),C}_getShaderStage(e){let t=this.shaderCache,C=t.get(e);return C===void 0&&(C=new M8(e),t.set(e,C)),C}},M8=class{constructor(e){this.id=ro++,this.code=e,this.usedTimes=0}};function Ho(i){return i===p0||i===A7||i===m7}function Vo(i,e,t,C,r,H){let V=new a3,n=new s8,o=new Set,a=[],M=new Map,l=C.logarithmicDepthBuffer,s=C.precision,L={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(h){return o.add(h),h===0?"uv":`uv${h}`}function A(h,S,b,T,R,G){let X=T.fog,I=R.geometry,z=h.isMeshStandardMaterial||h.isMeshLambertMaterial||h.isMeshPhongMaterial?T.environment:null,U=h.isMeshStandardMaterial||h.isMeshLambertMaterial&&!h.envMap||h.isMeshPhongMaterial&&!h.envMap,j=e.get(h.envMap||z,U),t1=j&&j.mapping===l7?j.image.height:null,M1=L[h.type];h.precision!==null&&(s=C.getMaxPrecision(h.precision),s!==h.precision&&_1("WebGLProgram.getParameters:",h.precision,"not supported, using",s,"instead."));let p1=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,A1=p1!==void 0?p1.length:0,X1=0;I.morphAttributes.position!==void 0&&(X1=1),I.morphAttributes.normal!==void 0&&(X1=2),I.morphAttributes.color!==void 0&&(X1=3);let L2,q1,Q,H1;if(M1){let m1=E5[M1];L2=m1.vertexShader,q1=m1.fragmentShader}else{L2=h.vertexShader,q1=h.fragmentShader;let m1=n.getVertexShaderStage(h),M2=n.getFragmentShaderStage(h);n.update(h,m1,M2),Q=m1.id,H1=M2.id}let C1=i.getRenderTarget(),E1=i.state.buffers.depth.getReversed(),P1=R.isInstancedMesh===!0,w1=R.isBatchedMesh===!0,c2=!!h.map,N1=!!h.matcap,t2=!!j,$1=!!h.aoMap,z1=!!h.lightMap,h2=!!h.bumpMap&&h.wireframe===!1,x2=!!h.normalMap,b2=!!h.displacementMap,E2=!!h.emissiveMap,s2=!!h.metalnessMap,A2=!!h.roughnessMap,E=h.anisotropy>0,G2=h.clearcoat>0,Q1=h.dispersion>0,y=h.iridescence>0,u=h.sheen>0,B=h.transmission>0,D=E&&!!h.anisotropyMap,W=G2&&!!h.clearcoatMap,i1=G2&&!!h.clearcoatNormalMap,V1=G2&&!!h.clearcoatRoughnessMap,q=y&&!!h.iridescenceMap,K=y&&!!h.iridescenceThicknessMap,n1=u&&!!h.sheenColorMap,S1=u&&!!h.sheenRoughnessMap,L1=!!h.specularMap,o1=!!h.specularColorMap,y1=!!h.specularIntensityMap,T1=B&&!!h.transmissionMap,B1=B&&!!h.thicknessMap,O=!!h.gradientMap,r1=!!h.alphaMap,Y=h.alphaTest>0,a1=!!h.alphaHash,c1=!!h.extensions,e1=f5;h.toneMapped&&(C1===null||C1.isXRRenderTarget===!0)&&(e1=i.toneMapping);let v1={shaderID:M1,shaderType:h.type,shaderName:h.name,vertexShader:L2,fragmentShader:q1,defines:h.defines,customVertexShaderID:Q,customFragmentShaderID:H1,isRawShaderMaterial:h.isRawShaderMaterial===!0,glslVersion:h.glslVersion,precision:s,batching:w1,batchingColor:w1&&R._colorsTexture!==null,instancing:P1,instancingColor:P1&&R.instanceColor!==null,instancingMorph:P1&&R.morphTexture!==null,outputColorSpace:C1===null?i.outputColorSpace:C1.isXRRenderTarget===!0?C1.texture.colorSpace:U1.workingColorSpace,alphaToCoverage:!!h.alphaToCoverage,map:c2,matcap:N1,envMap:t2,envMapMode:t2&&j.mapping,envMapCubeUVHeight:t1,aoMap:$1,lightMap:z1,bumpMap:h2,normalMap:x2,displacementMap:b2,emissiveMap:E2,normalMapObjectSpace:x2&&h.normalMapType===Ne,normalMapTangentSpace:x2&&h.normalMapType===Z9,packedNormalMap:x2&&h.normalMapType===Z9&&Ho(h.normalMap.format),metalnessMap:s2,roughnessMap:A2,anisotropy:E,anisotropyMap:D,clearcoat:G2,clearcoatMap:W,clearcoatNormalMap:i1,clearcoatRoughnessMap:V1,dispersion:Q1,iridescence:y,iridescenceMap:q,iridescenceThicknessMap:K,sheen:u,sheenColorMap:n1,sheenRoughnessMap:S1,specularMap:L1,specularColorMap:o1,specularIntensityMap:y1,transmission:B,transmissionMap:T1,thicknessMap:B1,gradientMap:O,opaque:h.transparent===!1&&h.blending===z5&&h.alphaToCoverage===!1,alphaMap:r1,alphaTest:Y,alphaHash:a1,combine:h.combine,mapUv:c2&&d(h.map.channel),aoMapUv:$1&&d(h.aoMap.channel),lightMapUv:z1&&d(h.lightMap.channel),bumpMapUv:h2&&d(h.bumpMap.channel),normalMapUv:x2&&d(h.normalMap.channel),displacementMapUv:b2&&d(h.displacementMap.channel),emissiveMapUv:E2&&d(h.emissiveMap.channel),metalnessMapUv:s2&&d(h.metalnessMap.channel),roughnessMapUv:A2&&d(h.roughnessMap.channel),anisotropyMapUv:D&&d(h.anisotropyMap.channel),clearcoatMapUv:W&&d(h.clearcoatMap.channel),clearcoatNormalMapUv:i1&&d(h.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V1&&d(h.clearcoatRoughnessMap.channel),iridescenceMapUv:q&&d(h.iridescenceMap.channel),iridescenceThicknessMapUv:K&&d(h.iridescenceThicknessMap.channel),sheenColorMapUv:n1&&d(h.sheenColorMap.channel),sheenRoughnessMapUv:S1&&d(h.sheenRoughnessMap.channel),specularMapUv:L1&&d(h.specularMap.channel),specularColorMapUv:o1&&d(h.specularColorMap.channel),specularIntensityMapUv:y1&&d(h.specularIntensityMap.channel),transmissionMapUv:T1&&d(h.transmissionMap.channel),thicknessMapUv:B1&&d(h.thicknessMap.channel),alphaMapUv:r1&&d(h.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(x2||E),vertexNormals:!!I.attributes.normal,vertexColors:h.vertexColors,vertexAlphas:h.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!I.attributes.uv&&(c2||r1),fog:!!X,useFog:h.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:h.wireframe===!1&&(h.flatShading===!0||I.attributes.normal===void 0&&x2===!1&&(h.isMeshLambertMaterial||h.isMeshPhongMaterial||h.isMeshStandardMaterial||h.isMeshPhysicalMaterial)),sizeAttenuation:h.sizeAttenuation===!0,logarithmicDepthBuffer:l,reversedDepthBuffer:E1,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:A1,morphTextureStride:X1,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:G.length,numClippingPlanes:H.numPlanes,numClipIntersection:H.numIntersection,dithering:h.dithering,shadowMapEnabled:i.shadowMap.enabled&&b.length>0,shadowMapType:i.shadowMap.type,toneMapping:e1,decodeVideoTexture:c2&&h.map.isVideoTexture===!0&&U1.getTransfer(h.map.colorSpace)===K1,decodeVideoTextureEmissive:E2&&h.emissiveMap.isVideoTexture===!0&&U1.getTransfer(h.emissiveMap.colorSpace)===K1,premultipliedAlpha:h.premultipliedAlpha,doubleSided:h.side===n5,flipSided:h.side===z2,useDepthPacking:h.depthPacking>=0,depthPacking:h.depthPacking||0,index0AttributeName:h.index0AttributeName,extensionClipCullDistance:c1&&h.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(c1&&h.extensions.multiDraw===!0||w1)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:h.customProgramCacheKey()};return v1.vertexUv1s=o.has(1),v1.vertexUv2s=o.has(2),v1.vertexUv3s=o.has(3),o.clear(),v1}function p(h){let S=[];if(h.shaderID?S.push(h.shaderID):(S.push(h.customVertexShaderID),S.push(h.customFragmentShaderID)),h.defines!==void 0)for(let b in h.defines)S.push(b),S.push(h.defines[b]);return h.isRawShaderMaterial===!1&&(c(S,h),x(S,h),S.push(i.outputColorSpace)),S.push(h.customProgramCacheKey),S.join()}function c(h,S){h.push(S.precision),h.push(S.outputColorSpace),h.push(S.envMapMode),h.push(S.envMapCubeUVHeight),h.push(S.mapUv),h.push(S.alphaMapUv),h.push(S.lightMapUv),h.push(S.aoMapUv),h.push(S.bumpMapUv),h.push(S.normalMapUv),h.push(S.displacementMapUv),h.push(S.emissiveMapUv),h.push(S.metalnessMapUv),h.push(S.roughnessMapUv),h.push(S.anisotropyMapUv),h.push(S.clearcoatMapUv),h.push(S.clearcoatNormalMapUv),h.push(S.clearcoatRoughnessMapUv),h.push(S.iridescenceMapUv),h.push(S.iridescenceThicknessMapUv),h.push(S.sheenColorMapUv),h.push(S.sheenRoughnessMapUv),h.push(S.specularMapUv),h.push(S.specularColorMapUv),h.push(S.specularIntensityMapUv),h.push(S.transmissionMapUv),h.push(S.thicknessMapUv),h.push(S.combine),h.push(S.fogExp2),h.push(S.sizeAttenuation),h.push(S.morphTargetsCount),h.push(S.morphAttributeCount),h.push(S.numDirLights),h.push(S.numPointLights),h.push(S.numSpotLights),h.push(S.numSpotLightMaps),h.push(S.numHemiLights),h.push(S.numRectAreaLights),h.push(S.numDirLightShadows),h.push(S.numPointLightShadows),h.push(S.numSpotLightShadows),h.push(S.numSpotLightShadowsWithMaps),h.push(S.numLightProbes),h.push(S.shadowMapType),h.push(S.toneMapping),h.push(S.numClippingPlanes),h.push(S.numClipIntersection),h.push(S.depthPacking)}function x(h,S){V.disableAll(),S.instancing&&V.enable(0),S.instancingColor&&V.enable(1),S.instancingMorph&&V.enable(2),S.matcap&&V.enable(3),S.envMap&&V.enable(4),S.normalMapObjectSpace&&V.enable(5),S.normalMapTangentSpace&&V.enable(6),S.clearcoat&&V.enable(7),S.iridescence&&V.enable(8),S.alphaTest&&V.enable(9),S.vertexColors&&V.enable(10),S.vertexAlphas&&V.enable(11),S.vertexUv1s&&V.enable(12),S.vertexUv2s&&V.enable(13),S.vertexUv3s&&V.enable(14),S.vertexTangents&&V.enable(15),S.anisotropy&&V.enable(16),S.alphaHash&&V.enable(17),S.batching&&V.enable(18),S.dispersion&&V.enable(19),S.batchingColor&&V.enable(20),S.gradientMap&&V.enable(21),S.packedNormalMap&&V.enable(22),S.vertexNormals&&V.enable(23),h.push(V.mask),V.disableAll(),S.fog&&V.enable(0),S.useFog&&V.enable(1),S.flatShading&&V.enable(2),S.logarithmicDepthBuffer&&V.enable(3),S.reversedDepthBuffer&&V.enable(4),S.skinning&&V.enable(5),S.morphTargets&&V.enable(6),S.morphNormals&&V.enable(7),S.morphColors&&V.enable(8),S.premultipliedAlpha&&V.enable(9),S.shadowMapEnabled&&V.enable(10),S.doubleSided&&V.enable(11),S.flipSided&&V.enable(12),S.useDepthPacking&&V.enable(13),S.dithering&&V.enable(14),S.transmission&&V.enable(15),S.sheen&&V.enable(16),S.opaque&&V.enable(17),S.pointsUvs&&V.enable(18),S.decodeVideoTexture&&V.enable(19),S.decodeVideoTextureEmissive&&V.enable(20),S.alphaToCoverage&&V.enable(21),S.numLightProbeGrids>0&&V.enable(22),S.hasPositionAttribute&&V.enable(23),h.push(V.mask)}function g(h){let S=L[h.type],b;if(S){let T=E5[S];b=et.clone(T.uniforms)}else b=h.uniforms;return b}function m(h,S){let b=M.get(S);return b!==void 0?++b.usedTimes:(b=new io(i,S,h,r),a.push(b),M.set(S,b)),b}function Z(h){if(--h.usedTimes===0){let S=a.indexOf(h);a[S]=a[a.length-1],a.pop(),M.delete(h.cacheKey),h.destroy()}}function v(h){n.remove(h)}function _(){n.dispose()}return{getParameters:A,getProgramCacheKey:p,getUniforms:g,acquireProgram:m,releaseProgram:Z,releaseShaderCache:v,programs:a,dispose:_}}function no(){let i=new WeakMap;function e(V){return i.has(V)}function t(V){let n=i.get(V);return n===void 0&&(n={},i.set(V,n)),n}function C(V){i.delete(V)}function r(V,n,o){i.get(V)[n]=o}function H(){i=new WeakMap}return{has:e,get:t,remove:C,update:r,dispose:H}}function oo(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function mt(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ft(){let i=[],e=0,t=[],C=[],r=[];function H(){e=0,t.length=0,C.length=0,r.length=0}function V(s){let L=0;return s.isInstancedMesh&&(L+=2),s.isSkinnedMesh&&(L+=1),L}function n(s,L,d,A,p,c){let x=i[e];return x===void 0?(x={id:s.id,object:s,geometry:L,material:d,materialVariant:V(s),groupOrder:A,renderOrder:s.renderOrder,z:p,group:c},i[e]=x):(x.id=s.id,x.object=s,x.geometry=L,x.material=d,x.materialVariant=V(s),x.groupOrder=A,x.renderOrder=s.renderOrder,x.z=p,x.group=c),e++,x}function o(s,L,d,A,p,c){let x=n(s,L,d,A,p,c);d.transmission>0?C.push(x):d.transparent===!0?r.push(x):t.push(x)}function a(s,L,d,A,p,c){let x=n(s,L,d,A,p,c);d.transmission>0?C.unshift(x):d.transparent===!0?r.unshift(x):t.unshift(x)}function M(s,L,d){t.length>1&&t.sort(s||oo),C.length>1&&C.sort(L||mt),r.length>1&&r.sort(L||mt),d&&(t.reverse(),C.reverse(),r.reverse())}function l(){for(let s=e,L=i.length;s<L;s++){let d=i[s];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:C,transparent:r,init:H,push:o,unshift:a,finish:l,sort:M}}function ao(){let i=new WeakMap;function e(C,r){let H=i.get(C),V;return H===void 0?(V=new ft,i.set(C,[V])):r>=H.length?(V=new ft,H.push(V)):V=H[r],V}function t(){i=new WeakMap}return{get:e,dispose:t}}function Lo(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new w,color:new O1};break;case"SpotLight":t={position:new w,direction:new w,color:new O1,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new w,color:new O1,distance:0,decay:0};break;case"HemisphereLight":t={direction:new w,skyColor:new O1,groundColor:new O1};break;case"RectAreaLight":t={color:new O1,position:new w,halfWidth:new w,halfHeight:new w};break}return i[e.id]=t,t}}}function so(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new x1};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new x1};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new x1,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Mo=0;function lo(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function co(i){let e=new Lo,t=so(),C={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let a=0;a<9;a++)C.probe.push(new w);let r=new w,H=new W1,V=new W1;function n(a){let M=0,l=0,s=0;for(let S=0;S<9;S++)C.probe[S].set(0,0,0);let L=0,d=0,A=0,p=0,c=0,x=0,g=0,m=0,Z=0,v=0,_=0;a.sort(lo);for(let S=0,b=a.length;S<b;S++){let T=a[S],R=T.color,G=T.intensity,X=T.distance,I=null;if(T.shadow&&T.shadow.map&&(T.shadow.map.texture.format===p0?I=T.shadow.map.texture:I=T.shadow.map.depthTexture||T.shadow.map.texture),T.isAmbientLight)M+=R.r*G,l+=R.g*G,s+=R.b*G;else if(T.isLightProbe){for(let z=0;z<9;z++)C.probe[z].addScaledVector(T.sh.coefficients[z],G);_++}else if(T.isDirectionalLight){let z=e.get(T);if(z.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let U=T.shadow,j=t.get(T);j.shadowIntensity=U.intensity,j.shadowBias=U.bias,j.shadowNormalBias=U.normalBias,j.shadowRadius=U.radius,j.shadowMapSize=U.mapSize,C.directionalShadow[L]=j,C.directionalShadowMap[L]=I,C.directionalShadowMatrix[L]=T.shadow.matrix,x++}C.directional[L]=z,L++}else if(T.isSpotLight){let z=e.get(T);z.position.setFromMatrixPosition(T.matrixWorld),z.color.copy(R).multiplyScalar(G),z.distance=X,z.coneCos=Math.cos(T.angle),z.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),z.decay=T.decay,C.spot[A]=z;let U=T.shadow;if(T.map&&(C.spotLightMap[Z]=T.map,Z++,U.updateMatrices(T),T.castShadow&&v++),C.spotLightMatrix[A]=U.matrix,T.castShadow){let j=t.get(T);j.shadowIntensity=U.intensity,j.shadowBias=U.bias,j.shadowNormalBias=U.normalBias,j.shadowRadius=U.radius,j.shadowMapSize=U.mapSize,C.spotShadow[A]=j,C.spotShadowMap[A]=I,m++}A++}else if(T.isRectAreaLight){let z=e.get(T);z.color.copy(R).multiplyScalar(G),z.halfWidth.set(T.width*.5,0,0),z.halfHeight.set(0,T.height*.5,0),C.rectArea[p]=z,p++}else if(T.isPointLight){let z=e.get(T);if(z.color.copy(T.color).multiplyScalar(T.intensity),z.distance=T.distance,z.decay=T.decay,T.castShadow){let U=T.shadow,j=t.get(T);j.shadowIntensity=U.intensity,j.shadowBias=U.bias,j.shadowNormalBias=U.normalBias,j.shadowRadius=U.radius,j.shadowMapSize=U.mapSize,j.shadowCameraNear=U.camera.near,j.shadowCameraFar=U.camera.far,C.pointShadow[d]=j,C.pointShadowMap[d]=I,C.pointShadowMatrix[d]=T.shadow.matrix,g++}C.point[d]=z,d++}else if(T.isHemisphereLight){let z=e.get(T);z.skyColor.copy(T.color).multiplyScalar(G),z.groundColor.copy(T.groundColor).multiplyScalar(G),C.hemi[c]=z,c++}}p>0&&(i.has("OES_texture_float_linear")===!0?(C.rectAreaLTC1=s1.LTC_FLOAT_1,C.rectAreaLTC2=s1.LTC_FLOAT_2):(C.rectAreaLTC1=s1.LTC_HALF_1,C.rectAreaLTC2=s1.LTC_HALF_2)),C.ambient[0]=M,C.ambient[1]=l,C.ambient[2]=s;let h=C.hash;(h.directionalLength!==L||h.pointLength!==d||h.spotLength!==A||h.rectAreaLength!==p||h.hemiLength!==c||h.numDirectionalShadows!==x||h.numPointShadows!==g||h.numSpotShadows!==m||h.numSpotMaps!==Z||h.numLightProbes!==_)&&(C.directional.length=L,C.spot.length=A,C.rectArea.length=p,C.point.length=d,C.hemi.length=c,C.directionalShadow.length=x,C.directionalShadowMap.length=x,C.pointShadow.length=g,C.pointShadowMap.length=g,C.spotShadow.length=m,C.spotShadowMap.length=m,C.directionalShadowMatrix.length=x,C.pointShadowMatrix.length=g,C.spotLightMatrix.length=m+Z-v,C.spotLightMap.length=Z,C.numSpotLightShadowsWithMaps=v,C.numLightProbes=_,h.directionalLength=L,h.pointLength=d,h.spotLength=A,h.rectAreaLength=p,h.hemiLength=c,h.numDirectionalShadows=x,h.numPointShadows=g,h.numSpotShadows=m,h.numSpotMaps=Z,h.numLightProbes=_,C.version=Mo++)}function o(a,M){let l=0,s=0,L=0,d=0,A=0,p=M.matrixWorldInverse;for(let c=0,x=a.length;c<x;c++){let g=a[c];if(g.isDirectionalLight){let m=C.directional[l];m.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),m.direction.sub(r),m.direction.transformDirection(p),l++}else if(g.isSpotLight){let m=C.spot[L];m.position.setFromMatrixPosition(g.matrixWorld),m.position.applyMatrix4(p),m.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),m.direction.sub(r),m.direction.transformDirection(p),L++}else if(g.isRectAreaLight){let m=C.rectArea[d];m.position.setFromMatrixPosition(g.matrixWorld),m.position.applyMatrix4(p),V.identity(),H.copy(g.matrixWorld),H.premultiply(p),V.extractRotation(H),m.halfWidth.set(g.width*.5,0,0),m.halfHeight.set(0,g.height*.5,0),m.halfWidth.applyMatrix4(V),m.halfHeight.applyMatrix4(V),d++}else if(g.isPointLight){let m=C.point[s];m.position.setFromMatrixPosition(g.matrixWorld),m.position.applyMatrix4(p),s++}else if(g.isHemisphereLight){let m=C.hemi[A];m.direction.setFromMatrixPosition(g.matrixWorld),m.direction.transformDirection(p),A++}}}return{setup:n,setupView:o,state:C}}function xt(i){let e=new co(i),t=[],C=[],r=[];function H(s){l.camera=s,t.length=0,C.length=0,r.length=0}function V(s){t.push(s)}function n(s){C.push(s)}function o(s){r.push(s)}function a(){e.setup(t)}function M(s){e.setupView(t,s)}let l={lightsArray:t,shadowsArray:C,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:H,state:l,setupLights:a,setupLightsView:M,pushLight:V,pushShadow:n,pushLightProbeGrid:o}}function po(i){let e=new WeakMap;function t(r,H=0){let V=e.get(r),n;return V===void 0?(n=new xt(i),e.set(r,[n])):H>=V.length?(n=new xt(i),V.push(n)):n=V[H],n}function C(){e=new WeakMap}return{get:t,dispose:C}}var uo=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ho=`uniform sampler2D shadow_pass;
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
}`,Ao=[new w(1,0,0),new w(-1,0,0),new w(0,1,0),new w(0,-1,0),new w(0,0,1),new w(0,0,-1)],mo=[new w(0,-1,0),new w(0,-1,0),new w(0,0,1),new w(0,0,-1),new w(0,-1,0),new w(0,-1,0)],vt=new W1,x7=new w,H8=new w;function fo(i,e,t){let C=new d3,r=new x1,H=new x1,V=new V2,n=new Z4,o=new y4,a={},M=t.maxTextureSize,l={[U5]:z2,[z2]:U5,[n5]:n5},s=new e5({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new x1},radius:{value:4}},vertexShader:uo,fragmentShader:ho}),L=s.clone();L.defines.HORIZONTAL_PASS=1;let d=new f2;d.setAttribute("position",new d2(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let A=new S2(d,s),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=E0;let c=this.type;this.render=function(v,_,h){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||v.length===0)return;this.type===he&&(_1("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=E0);let S=i.getRenderTarget(),b=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),R=i.state;R.setBlending(w5),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let G=c!==this.type;G&&_.traverse(function(X){X.material&&(Array.isArray(X.material)?X.material.forEach(I=>I.needsUpdate=!0):X.material.needsUpdate=!0)});for(let X=0,I=v.length;X<I;X++){let z=v[X],U=z.shadow;if(U===void 0){_1("WebGLShadowMap:",z,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;r.copy(U.mapSize);let j=U.getFrameExtents();r.multiply(j),H.copy(U.mapSize),(r.x>M||r.y>M)&&(r.x>M&&(H.x=Math.floor(M/j.x),r.x=H.x*j.x,U.mapSize.x=H.x),r.y>M&&(H.y=Math.floor(M/j.y),r.y=H.y*j.y,U.mapSize.y=H.y));let t1=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=t1,U.map===null||G===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===A3){if(z.isPointLight){_1("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new J2(r.x,r.y,{format:p0,type:T5,minFilter:v2,magFilter:v2,generateMipmaps:!1}),U.map.texture.name=z.name+".shadowMap",U.map.depthTexture=new X5(r.x,r.y,o5),U.map.depthTexture.name=z.name+".shadowMapDepth",U.map.depthTexture.format=_5,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=T2,U.map.depthTexture.magFilter=T2}else z.isPointLight?(U.map=new O9(r.x),U.map.depthTexture=new v4(r.x,x5)):(U.map=new J2(r.x,r.y),U.map.depthTexture=new X5(r.x,r.y,x5)),U.map.depthTexture.name=z.name+".shadowMap",U.map.depthTexture.format=_5,this.type===E0?(U.map.depthTexture.compareFunction=t1?_9:y9,U.map.depthTexture.minFilter=v2,U.map.depthTexture.magFilter=v2):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=T2,U.map.depthTexture.magFilter=T2);U.camera.updateProjectionMatrix()}let M1=U.map.isWebGLCubeRenderTarget?6:1;for(let p1=0;p1<M1;p1++){if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,p1),i.clear();else{p1===0&&(i.setRenderTarget(U.map),i.clear());let A1=U.getViewport(p1);V.set(H.x*A1.x,H.y*A1.y,H.x*A1.z,H.y*A1.w),R.viewport(V)}if(z.isPointLight){let A1=U.camera,X1=U.matrix,L2=z.distance||A1.far;L2!==A1.far&&(A1.far=L2,A1.updateProjectionMatrix()),x7.setFromMatrixPosition(z.matrixWorld),A1.position.copy(x7),H8.copy(A1.position),H8.add(Ao[p1]),A1.up.copy(mo[p1]),A1.lookAt(H8),A1.updateMatrixWorld(),X1.makeTranslation(-x7.x,-x7.y,-x7.z),vt.multiplyMatrices(A1.projectionMatrix,A1.matrixWorldInverse),U._frustum.setFromProjectionMatrix(vt,A1.coordinateSystem,A1.reversedDepth)}else U.updateMatrices(z);C=U.getFrustum(),m(_,h,U.camera,z,this.type)}U.isPointLightShadow!==!0&&this.type===A3&&x(U,h),U.needsUpdate=!1}c=this.type,p.needsUpdate=!1,i.setRenderTarget(S,b,T)};function x(v,_){let h=e.update(A);s.defines.VSM_SAMPLES!==v.blurSamples&&(s.defines.VSM_SAMPLES=v.blurSamples,L.defines.VSM_SAMPLES=v.blurSamples,s.needsUpdate=!0,L.needsUpdate=!0),v.mapPass===null&&(v.mapPass=new J2(r.x,r.y,{format:p0,type:T5})),s.uniforms.shadow_pass.value=v.map.depthTexture,s.uniforms.resolution.value=v.mapSize,s.uniforms.radius.value=v.radius,i.setRenderTarget(v.mapPass),i.clear(),i.renderBufferDirect(_,null,h,s,A,null),L.uniforms.shadow_pass.value=v.mapPass.texture,L.uniforms.resolution.value=v.mapSize,L.uniforms.radius.value=v.radius,i.setRenderTarget(v.map),i.clear(),i.renderBufferDirect(_,null,h,L,A,null)}function g(v,_,h,S){let b=null,T=h.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(T!==void 0)b=T;else if(b=h.isPointLight===!0?o:n,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let R=b.uuid,G=_.uuid,X=a[R];X===void 0&&(X={},a[R]=X);let I=X[G];I===void 0&&(I=b.clone(),X[G]=I,_.addEventListener("dispose",Z)),b=I}if(b.visible=_.visible,b.wireframe=_.wireframe,S===A3?b.side=_.shadowSide!==null?_.shadowSide:_.side:b.side=_.shadowSide!==null?_.shadowSide:l[_.side],b.alphaMap=_.alphaMap,b.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,b.map=_.map,b.clipShadows=_.clipShadows,b.clippingPlanes=_.clippingPlanes,b.clipIntersection=_.clipIntersection,b.displacementMap=_.displacementMap,b.displacementScale=_.displacementScale,b.displacementBias=_.displacementBias,b.wireframeLinewidth=_.wireframeLinewidth,b.linewidth=_.linewidth,h.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let R=i.properties.get(b);R.light=h}return b}function m(v,_,h,S,b){if(v.visible===!1)return;if(v.layers.test(_.layers)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&b===A3)&&(!v.frustumCulled||C.intersectsObject(v))){v.modelViewMatrix.multiplyMatrices(h.matrixWorldInverse,v.matrixWorld);let G=e.update(v),X=v.material;if(Array.isArray(X)){let I=G.groups;for(let z=0,U=I.length;z<U;z++){let j=I[z],t1=X[j.materialIndex];if(t1&&t1.visible){let M1=g(v,t1,S,b);v.onBeforeShadow(i,v,_,h,G,M1,j),i.renderBufferDirect(h,null,G,M1,v,j),v.onAfterShadow(i,v,_,h,G,M1,j)}}}else if(X.visible){let I=g(v,X,S,b);v.onBeforeShadow(i,v,_,h,G,I,null),i.renderBufferDirect(h,null,G,I,v,null),v.onAfterShadow(i,v,_,h,G,I,null)}}let R=v.children;for(let G=0,X=R.length;G<X;G++)m(R[G],_,h,S,b)}function Z(v){v.target.removeEventListener("dispose",Z);for(let h in a){let S=a[h],b=v.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}function xo(i,e){function t(){let O=!1,r1=new V2,Y=null,a1=new V2(0,0,0,0);return{setMask:function(c1){Y!==c1&&!O&&(i.colorMask(c1,c1,c1,c1),Y=c1)},setLocked:function(c1){O=c1},setClear:function(c1,e1,v1,m1,M2){M2===!0&&(c1*=m1,e1*=m1,v1*=m1),r1.set(c1,e1,v1,m1),a1.equals(r1)===!1&&(i.clearColor(c1,e1,v1,m1),a1.copy(r1))},reset:function(){O=!1,Y=null,a1.set(-1,0,0,0)}}}function C(){let O=!1,r1=!1,Y=null,a1=null,c1=null;return{setReversed:function(e1){if(r1!==e1){let v1=e.get("EXT_clip_control");e1?v1.clipControlEXT(v1.LOWER_LEFT_EXT,v1.ZERO_TO_ONE_EXT):v1.clipControlEXT(v1.LOWER_LEFT_EXT,v1.NEGATIVE_ONE_TO_ONE_EXT),r1=e1;let m1=c1;c1=null,this.setClear(m1)}},getReversed:function(){return r1},setTest:function(e1){e1?C1(i.DEPTH_TEST):E1(i.DEPTH_TEST)},setMask:function(e1){Y!==e1&&!O&&(i.depthMask(e1),Y=e1)},setFunc:function(e1){if(r1&&(e1=Qe[e1]),a1!==e1){switch(e1){case L4:i.depthFunc(i.NEVER);break;case s4:i.depthFunc(i.ALWAYS);break;case M4:i.depthFunc(i.LESS);break;case b0:i.depthFunc(i.LEQUAL);break;case l4:i.depthFunc(i.EQUAL);break;case d4:i.depthFunc(i.GEQUAL);break;case c4:i.depthFunc(i.GREATER);break;case p4:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}a1=e1}},setLocked:function(e1){O=e1},setClear:function(e1){c1!==e1&&(c1=e1,r1&&(e1=1-e1),i.clearDepth(e1))},reset:function(){O=!1,Y=null,a1=null,c1=null,r1=!1}}}function r(){let O=!1,r1=null,Y=null,a1=null,c1=null,e1=null,v1=null,m1=null,M2=null;return{setTest:function(r2){O||(r2?C1(i.STENCIL_TEST):E1(i.STENCIL_TEST))},setMask:function(r2){r1!==r2&&!O&&(i.stencilMask(r2),r1=r2)},setFunc:function(r2,v5,S5){(Y!==r2||a1!==v5||c1!==S5)&&(i.stencilFunc(r2,v5,S5),Y=r2,a1=v5,c1=S5)},setOp:function(r2,v5,S5){(e1!==r2||v1!==v5||m1!==S5)&&(i.stencilOp(r2,v5,S5),e1=r2,v1=v5,m1=S5)},setLocked:function(r2){O=r2},setClear:function(r2){M2!==r2&&(i.clearStencil(r2),M2=r2)},reset:function(){O=!1,r1=null,Y=null,a1=null,c1=null,e1=null,v1=null,m1=null,M2=null}}}let H=new t,V=new C,n=new r,o=new WeakMap,a=new WeakMap,M={},l={},s={},L=new WeakMap,d=[],A=null,p=!1,c=null,x=null,g=null,m=null,Z=null,v=null,_=null,h=new O1(0,0,0),S=0,b=!1,T=null,R=null,G=null,X=null,I=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,j=0,t1=i.getParameter(i.VERSION);t1.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(t1)[1]),U=j>=1):t1.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(t1)[1]),U=j>=2);let M1=null,p1={},A1=i.getParameter(i.SCISSOR_BOX),X1=i.getParameter(i.VIEWPORT),L2=new V2().fromArray(A1),q1=new V2().fromArray(X1);function Q(O,r1,Y,a1){let c1=new Uint8Array(4),e1=i.createTexture();i.bindTexture(O,e1),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let v1=0;v1<Y;v1++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(r1,0,i.RGBA,1,1,a1,0,i.RGBA,i.UNSIGNED_BYTE,c1):i.texImage2D(r1+v1,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,c1);return e1}let H1={};H1[i.TEXTURE_2D]=Q(i.TEXTURE_2D,i.TEXTURE_2D,1),H1[i.TEXTURE_CUBE_MAP]=Q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),H1[i.TEXTURE_2D_ARRAY]=Q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),H1[i.TEXTURE_3D]=Q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),H.setClear(0,0,0,1),V.setClear(1),n.setClear(0),C1(i.DEPTH_TEST),V.setFunc(b0),h2(!1),x2(w6),C1(i.CULL_FACE),$1(w5);function C1(O){M[O]!==!0&&(i.enable(O),M[O]=!0)}function E1(O){M[O]!==!1&&(i.disable(O),M[O]=!1)}function P1(O,r1){return s[O]!==r1?(i.bindFramebuffer(O,r1),s[O]=r1,O===i.DRAW_FRAMEBUFFER&&(s[i.FRAMEBUFFER]=r1),O===i.FRAMEBUFFER&&(s[i.DRAW_FRAMEBUFFER]=r1),!0):!1}function w1(O,r1){let Y=d,a1=!1;if(O){Y=L.get(r1),Y===void 0&&(Y=[],L.set(r1,Y));let c1=O.textures;if(Y.length!==c1.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let e1=0,v1=c1.length;e1<v1;e1++)Y[e1]=i.COLOR_ATTACHMENT0+e1;Y.length=c1.length,a1=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,a1=!0);a1&&i.drawBuffers(Y)}function c2(O){return A!==O?(i.useProgram(O),A=O,!0):!1}let N1={[H0]:i.FUNC_ADD,[me]:i.FUNC_SUBTRACT,[fe]:i.FUNC_REVERSE_SUBTRACT};N1[xe]=i.MIN,N1[ve]=i.MAX;let t2={[Se]:i.ZERO,[ge]:i.ONE,[Ze]:i.SRC_COLOR,[o4]:i.SRC_ALPHA,[Oe]:i.SRC_ALPHA_SATURATE,[we]:i.DST_COLOR,[_e]:i.DST_ALPHA,[ye]:i.ONE_MINUS_SRC_COLOR,[a4]:i.ONE_MINUS_SRC_ALPHA,[Te]:i.ONE_MINUS_DST_COLOR,[be]:i.ONE_MINUS_DST_ALPHA,[Ee]:i.CONSTANT_COLOR,[Re]:i.ONE_MINUS_CONSTANT_COLOR,[Pe]:i.CONSTANT_ALPHA,[Be]:i.ONE_MINUS_CONSTANT_ALPHA};function $1(O,r1,Y,a1,c1,e1,v1,m1,M2,r2){if(O===w5){p===!0&&(E1(i.BLEND),p=!1);return}if(p===!1&&(C1(i.BLEND),p=!0),O!==Ae){if(O!==c||r2!==b){if((x!==H0||Z!==H0)&&(i.blendEquation(i.FUNC_ADD),x=H0,Z=H0),r2)switch(O){case z5:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case m3:i.blendFunc(i.ONE,i.ONE);break;case T6:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case O6:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:b1("WebGLState: Invalid blending: ",O);break}else switch(O){case z5:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case m3:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case T6:b1("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case O6:b1("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:b1("WebGLState: Invalid blending: ",O);break}g=null,m=null,v=null,_=null,h.set(0,0,0),S=0,c=O,b=r2}return}c1=c1||r1,e1=e1||Y,v1=v1||a1,(r1!==x||c1!==Z)&&(i.blendEquationSeparate(N1[r1],N1[c1]),x=r1,Z=c1),(Y!==g||a1!==m||e1!==v||v1!==_)&&(i.blendFuncSeparate(t2[Y],t2[a1],t2[e1],t2[v1]),g=Y,m=a1,v=e1,_=v1),(m1.equals(h)===!1||M2!==S)&&(i.blendColor(m1.r,m1.g,m1.b,M2),h.copy(m1),S=M2),c=O,b=!1}function z1(O,r1){O.side===n5?E1(i.CULL_FACE):C1(i.CULL_FACE);let Y=O.side===z2;r1&&(Y=!Y),h2(Y),O.blending===z5&&O.transparent===!1?$1(w5):$1(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),V.setFunc(O.depthFunc),V.setTest(O.depthTest),V.setMask(O.depthWrite),H.setMask(O.colorWrite);let a1=O.stencilWrite;n.setTest(a1),a1&&(n.setMask(O.stencilWriteMask),n.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),n.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),E2(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?C1(i.SAMPLE_ALPHA_TO_COVERAGE):E1(i.SAMPLE_ALPHA_TO_COVERAGE)}function h2(O){T!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),T=O)}function x2(O){O!==pe?(C1(i.CULL_FACE),O!==R&&(O===w6?i.cullFace(i.BACK):O===ue?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):E1(i.CULL_FACE),R=O}function b2(O){O!==G&&(U&&i.lineWidth(O),G=O)}function E2(O,r1,Y){O?(C1(i.POLYGON_OFFSET_FILL),(X!==r1||I!==Y)&&(X=r1,I=Y,V.getReversed()&&(r1=-r1),i.polygonOffset(r1,Y))):E1(i.POLYGON_OFFSET_FILL)}function s2(O){O?C1(i.SCISSOR_TEST):E1(i.SCISSOR_TEST)}function A2(O){O===void 0&&(O=i.TEXTURE0+z-1),M1!==O&&(i.activeTexture(O),M1=O)}function E(O,r1,Y){Y===void 0&&(M1===null?Y=i.TEXTURE0+z-1:Y=M1);let a1=p1[Y];a1===void 0&&(a1={type:void 0,texture:void 0},p1[Y]=a1),(a1.type!==O||a1.texture!==r1)&&(M1!==Y&&(i.activeTexture(Y),M1=Y),i.bindTexture(O,r1||H1[O]),a1.type=O,a1.texture=r1)}function G2(){let O=p1[M1];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Q1(){try{i.compressedTexImage2D(...arguments)}catch(O){b1("WebGLState:",O)}}function y(){try{i.compressedTexImage3D(...arguments)}catch(O){b1("WebGLState:",O)}}function u(){try{i.texSubImage2D(...arguments)}catch(O){b1("WebGLState:",O)}}function B(){try{i.texSubImage3D(...arguments)}catch(O){b1("WebGLState:",O)}}function D(){try{i.compressedTexSubImage2D(...arguments)}catch(O){b1("WebGLState:",O)}}function W(){try{i.compressedTexSubImage3D(...arguments)}catch(O){b1("WebGLState:",O)}}function i1(){try{i.texStorage2D(...arguments)}catch(O){b1("WebGLState:",O)}}function V1(){try{i.texStorage3D(...arguments)}catch(O){b1("WebGLState:",O)}}function q(){try{i.texImage2D(...arguments)}catch(O){b1("WebGLState:",O)}}function K(){try{i.texImage3D(...arguments)}catch(O){b1("WebGLState:",O)}}function n1(O){return l[O]!==void 0?l[O]:i.getParameter(O)}function S1(O,r1){l[O]!==r1&&(i.pixelStorei(O,r1),l[O]=r1)}function L1(O){L2.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),L2.copy(O))}function o1(O){q1.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),q1.copy(O))}function y1(O,r1){let Y=a.get(r1);Y===void 0&&(Y=new WeakMap,a.set(r1,Y));let a1=Y.get(O);a1===void 0&&(a1=i.getUniformBlockIndex(r1,O.name),Y.set(O,a1))}function T1(O,r1){let a1=a.get(r1).get(O);o.get(r1)!==a1&&(i.uniformBlockBinding(r1,a1,O.__bindingPointIndex),o.set(r1,a1))}function B1(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),V.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),M={},l={},M1=null,p1={},s={},L=new WeakMap,d=[],A=null,p=!1,c=null,x=null,g=null,m=null,Z=null,v=null,_=null,h=new O1(0,0,0),S=0,b=!1,T=null,R=null,G=null,X=null,I=null,L2.set(0,0,i.canvas.width,i.canvas.height),q1.set(0,0,i.canvas.width,i.canvas.height),H.reset(),V.reset(),n.reset()}return{buffers:{color:H,depth:V,stencil:n},enable:C1,disable:E1,bindFramebuffer:P1,drawBuffers:w1,useProgram:c2,setBlending:$1,setMaterial:z1,setFlipSided:h2,setCullFace:x2,setLineWidth:b2,setPolygonOffset:E2,setScissorTest:s2,activeTexture:A2,bindTexture:E,unbindTexture:G2,compressedTexImage2D:Q1,compressedTexImage3D:y,texImage2D:q,texImage3D:K,pixelStorei:S1,getParameter:n1,updateUBOMapping:y1,uniformBlockBinding:T1,texStorage2D:i1,texStorage3D:V1,texSubImage2D:u,texSubImage3D:B,compressedTexSubImage2D:D,compressedTexSubImage3D:W,scissor:L1,viewport:o1,reset:B1}}function vo(i,e,t,C,r,H,V){let n=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),a=new x1,M=new WeakMap,l=new Set,s,L=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function A(y,u){return d?new OffscreenCanvas(y,u):G3("canvas")}function p(y,u,B){let D=1,W=Q1(y);if((W.width>B||W.height>B)&&(D=B/Math.max(W.width,W.height)),D<1)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap||typeof VideoFrame<"u"&&y instanceof VideoFrame){let i1=Math.floor(D*W.width),V1=Math.floor(D*W.height);s===void 0&&(s=A(i1,V1));let q=u?A(i1,V1):s;return q.width=i1,q.height=V1,q.getContext("2d").drawImage(y,0,0,i1,V1),_1("WebGLRenderer: Texture has been resized from ("+W.width+"x"+W.height+") to ("+i1+"x"+V1+")."),q}else return"data"in y&&_1("WebGLRenderer: Image in DataTexture is too big ("+W.width+"x"+W.height+")."),y;return y}function c(y){return y.generateMipmaps}function x(y){i.generateMipmap(y)}function g(y){return y.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:y.isWebGL3DRenderTarget?i.TEXTURE_3D:y.isWebGLArrayRenderTarget||y.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function m(y,u,B,D,W,i1=!1){if(y!==null){if(i[y]!==void 0)return i[y];_1("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let V1;D&&(V1=e.get("EXT_texture_norm16"),V1||_1("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=u;if(u===i.RED&&(B===i.FLOAT&&(q=i.R32F),B===i.HALF_FLOAT&&(q=i.R16F),B===i.UNSIGNED_BYTE&&(q=i.R8),B===i.UNSIGNED_SHORT&&V1&&(q=V1.R16_EXT),B===i.SHORT&&V1&&(q=V1.R16_SNORM_EXT)),u===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(q=i.R8UI),B===i.UNSIGNED_SHORT&&(q=i.R16UI),B===i.UNSIGNED_INT&&(q=i.R32UI),B===i.BYTE&&(q=i.R8I),B===i.SHORT&&(q=i.R16I),B===i.INT&&(q=i.R32I)),u===i.RG&&(B===i.FLOAT&&(q=i.RG32F),B===i.HALF_FLOAT&&(q=i.RG16F),B===i.UNSIGNED_BYTE&&(q=i.RG8),B===i.UNSIGNED_SHORT&&V1&&(q=V1.RG16_EXT),B===i.SHORT&&V1&&(q=V1.RG16_SNORM_EXT)),u===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(q=i.RG8UI),B===i.UNSIGNED_SHORT&&(q=i.RG16UI),B===i.UNSIGNED_INT&&(q=i.RG32UI),B===i.BYTE&&(q=i.RG8I),B===i.SHORT&&(q=i.RG16I),B===i.INT&&(q=i.RG32I)),u===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(q=i.RGB8UI),B===i.UNSIGNED_SHORT&&(q=i.RGB16UI),B===i.UNSIGNED_INT&&(q=i.RGB32UI),B===i.BYTE&&(q=i.RGB8I),B===i.SHORT&&(q=i.RGB16I),B===i.INT&&(q=i.RGB32I)),u===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),B===i.UNSIGNED_INT&&(q=i.RGBA32UI),B===i.BYTE&&(q=i.RGBA8I),B===i.SHORT&&(q=i.RGBA16I),B===i.INT&&(q=i.RGBA32I)),u===i.RGB&&(B===i.UNSIGNED_SHORT&&V1&&(q=V1.RGB16_EXT),B===i.SHORT&&V1&&(q=V1.RGB16_SNORM_EXT),B===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),u===i.RGBA){let K=i1?z3:U1.getTransfer(W);B===i.FLOAT&&(q=i.RGBA32F),B===i.HALF_FLOAT&&(q=i.RGBA16F),B===i.UNSIGNED_BYTE&&(q=K===K1?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT&&V1&&(q=V1.RGBA16_EXT),B===i.SHORT&&V1&&(q=V1.RGBA16_SNORM_EXT),B===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function Z(y,u){let B;return y?u===null||u===x5||u===x3?B=i.DEPTH24_STENCIL8:u===o5?B=i.DEPTH32F_STENCIL8:u===f3&&(B=i.DEPTH24_STENCIL8,_1("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):u===null||u===x5||u===x3?B=i.DEPTH_COMPONENT24:u===o5?B=i.DEPTH_COMPONENT32F:u===f3&&(B=i.DEPTH_COMPONENT16),B}function v(y,u){return c(y)===!0||y.isFramebufferTexture&&y.minFilter!==T2&&y.minFilter!==v2?Math.log2(Math.max(u.width,u.height))+1:y.mipmaps!==void 0&&y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?u.mipmaps.length:1}function _(y){let u=y.target;u.removeEventListener("dispose",_),S(u),u.isVideoTexture&&M.delete(u),u.isHTMLTexture&&l.delete(u)}function h(y){let u=y.target;u.removeEventListener("dispose",h),T(u)}function S(y){let u=C.get(y);if(u.__webglInit===void 0)return;let B=y.source,D=L.get(B);if(D){let W=D[u.__cacheKey];W.usedTimes--,W.usedTimes===0&&b(y),Object.keys(D).length===0&&L.delete(B)}C.remove(y)}function b(y){let u=C.get(y);i.deleteTexture(u.__webglTexture);let B=y.source,D=L.get(B);delete D[u.__cacheKey],V.memory.textures--}function T(y){let u=C.get(y);if(y.depthTexture&&(y.depthTexture.dispose(),C.remove(y.depthTexture)),y.isWebGLCubeRenderTarget)for(let D=0;D<6;D++){if(Array.isArray(u.__webglFramebuffer[D]))for(let W=0;W<u.__webglFramebuffer[D].length;W++)i.deleteFramebuffer(u.__webglFramebuffer[D][W]);else i.deleteFramebuffer(u.__webglFramebuffer[D]);u.__webglDepthbuffer&&i.deleteRenderbuffer(u.__webglDepthbuffer[D])}else{if(Array.isArray(u.__webglFramebuffer))for(let D=0;D<u.__webglFramebuffer.length;D++)i.deleteFramebuffer(u.__webglFramebuffer[D]);else i.deleteFramebuffer(u.__webglFramebuffer);if(u.__webglDepthbuffer&&i.deleteRenderbuffer(u.__webglDepthbuffer),u.__webglMultisampledFramebuffer&&i.deleteFramebuffer(u.__webglMultisampledFramebuffer),u.__webglColorRenderbuffer)for(let D=0;D<u.__webglColorRenderbuffer.length;D++)u.__webglColorRenderbuffer[D]&&i.deleteRenderbuffer(u.__webglColorRenderbuffer[D]);u.__webglDepthRenderbuffer&&i.deleteRenderbuffer(u.__webglDepthRenderbuffer)}let B=y.textures;for(let D=0,W=B.length;D<W;D++){let i1=C.get(B[D]);i1.__webglTexture&&(i.deleteTexture(i1.__webglTexture),V.memory.textures--),C.remove(B[D])}C.remove(y)}let R=0;function G(){R=0}function X(){return R}function I(y){R=y}function z(){let y=R;return y>=r.maxTextures&&_1("WebGLTextures: Trying to use "+y+" texture units while this GPU supports only "+r.maxTextures),R+=1,y}function U(y){let u=[];return u.push(y.wrapS),u.push(y.wrapT),u.push(y.wrapR||0),u.push(y.magFilter),u.push(y.minFilter),u.push(y.anisotropy),u.push(y.internalFormat),u.push(y.format),u.push(y.type),u.push(y.generateMipmaps),u.push(y.premultiplyAlpha),u.push(y.flipY),u.push(y.unpackAlignment),u.push(y.colorSpace),u.join()}function j(y,u){let B=C.get(y);if(y.isVideoTexture&&E(y),y.isRenderTargetTexture===!1&&y.isExternalTexture!==!0&&y.version>0&&B.__version!==y.version){let D=y.image;if(D===null)_1("WebGLRenderer: Texture marked for update but no image data found.");else if(D.complete===!1)_1("WebGLRenderer: Texture marked for update but image is incomplete");else{E1(B,y,u);return}}else y.isExternalTexture&&(B.__webglTexture=y.sourceTexture?y.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+u)}function t1(y,u){let B=C.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&B.__version!==y.version){E1(B,y,u);return}else y.isExternalTexture&&(B.__webglTexture=y.sourceTexture?y.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+u)}function M1(y,u){let B=C.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&B.__version!==y.version){E1(B,y,u);return}t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+u)}function p1(y,u){let B=C.get(y);if(y.isCubeDepthTexture!==!0&&y.version>0&&B.__version!==y.version){P1(B,y,u);return}t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+u)}let A1={[r3]:i.REPEAT,[y5]:i.CLAMP_TO_EDGE,[u4]:i.MIRRORED_REPEAT},X1={[T2]:i.NEAREST,[Fe]:i.NEAREST_MIPMAP_NEAREST,[d7]:i.NEAREST_MIPMAP_LINEAR,[v2]:i.LINEAR,[U4]:i.LINEAR_MIPMAP_NEAREST,[d0]:i.LINEAR_MIPMAP_LINEAR},L2={[Ue]:i.NEVER,[qe]:i.ALWAYS,[ze]:i.LESS,[y9]:i.LEQUAL,[Ge]:i.EQUAL,[_9]:i.GEQUAL,[We]:i.GREATER,[Xe]:i.NOTEQUAL};function q1(y,u){if(u.type===o5&&e.has("OES_texture_float_linear")===!1&&(u.magFilter===v2||u.magFilter===U4||u.magFilter===d7||u.magFilter===d0||u.minFilter===v2||u.minFilter===U4||u.minFilter===d7||u.minFilter===d0)&&_1("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(y,i.TEXTURE_WRAP_S,A1[u.wrapS]),i.texParameteri(y,i.TEXTURE_WRAP_T,A1[u.wrapT]),(y===i.TEXTURE_3D||y===i.TEXTURE_2D_ARRAY)&&i.texParameteri(y,i.TEXTURE_WRAP_R,A1[u.wrapR]),i.texParameteri(y,i.TEXTURE_MAG_FILTER,X1[u.magFilter]),i.texParameteri(y,i.TEXTURE_MIN_FILTER,X1[u.minFilter]),u.compareFunction&&(i.texParameteri(y,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(y,i.TEXTURE_COMPARE_FUNC,L2[u.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(u.magFilter===T2||u.minFilter!==d7&&u.minFilter!==d0||u.type===o5&&e.has("OES_texture_float_linear")===!1)return;if(u.anisotropy>1||C.get(u).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");i.texParameterf(y,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(u.anisotropy,r.getMaxAnisotropy())),C.get(u).__currentAnisotropy=u.anisotropy}}}function Q(y,u){let B=!1;y.__webglInit===void 0&&(y.__webglInit=!0,u.addEventListener("dispose",_));let D=u.source,W=L.get(D);W===void 0&&(W={},L.set(D,W));let i1=U(u);if(i1!==y.__cacheKey){W[i1]===void 0&&(W[i1]={texture:i.createTexture(),usedTimes:0},V.memory.textures++,B=!0),W[i1].usedTimes++;let V1=W[y.__cacheKey];V1!==void 0&&(W[y.__cacheKey].usedTimes--,V1.usedTimes===0&&b(u)),y.__cacheKey=i1,y.__webglTexture=W[i1].texture}return B}function H1(y,u,B){return Math.floor(Math.floor(y/B)/u)}function C1(y,u,B,D){let i1=y.updateRanges;if(i1.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,u.width,u.height,B,D,u.data);else{i1.sort((S1,L1)=>S1.start-L1.start);let V1=0;for(let S1=1;S1<i1.length;S1++){let L1=i1[V1],o1=i1[S1],y1=L1.start+L1.count,T1=H1(o1.start,u.width,4),B1=H1(L1.start,u.width,4);o1.start<=y1+1&&T1===B1&&H1(o1.start+o1.count-1,u.width,4)===T1?L1.count=Math.max(L1.count,o1.start+o1.count-L1.start):(++V1,i1[V1]=o1)}i1.length=V1+1;let q=t.getParameter(i.UNPACK_ROW_LENGTH),K=t.getParameter(i.UNPACK_SKIP_PIXELS),n1=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,u.width);for(let S1=0,L1=i1.length;S1<L1;S1++){let o1=i1[S1],y1=Math.floor(o1.start/4),T1=Math.ceil(o1.count/4),B1=y1%u.width,O=Math.floor(y1/u.width),r1=T1,Y=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,B1),t.pixelStorei(i.UNPACK_SKIP_ROWS,O),t.texSubImage2D(i.TEXTURE_2D,0,B1,O,r1,Y,B,D,u.data)}y.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,q),t.pixelStorei(i.UNPACK_SKIP_PIXELS,K),t.pixelStorei(i.UNPACK_SKIP_ROWS,n1)}}function E1(y,u,B){let D=i.TEXTURE_2D;(u.isDataArrayTexture||u.isCompressedArrayTexture)&&(D=i.TEXTURE_2D_ARRAY),u.isData3DTexture&&(D=i.TEXTURE_3D);let W=Q(y,u),i1=u.source;t.bindTexture(D,y.__webglTexture,i.TEXTURE0+B);let V1=C.get(i1);if(i1.version!==V1.__version||W===!0){if(t.activeTexture(i.TEXTURE0+B),(typeof ImageBitmap<"u"&&u.image instanceof ImageBitmap)===!1){let Y=U1.getPrimaries(U1.workingColorSpace),a1=u.colorSpace===q5?null:U1.getPrimaries(u.colorSpace),c1=u.colorSpace===q5||Y===a1?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,u.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,u.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,c1)}t.pixelStorei(i.UNPACK_ALIGNMENT,u.unpackAlignment);let K=p(u.image,!1,r.maxTextureSize);K=G2(u,K);let n1=H.convert(u.format,u.colorSpace),S1=H.convert(u.type),L1=m(u.internalFormat,n1,S1,u.normalized,u.colorSpace,u.isVideoTexture);q1(D,u);let o1,y1=u.mipmaps,T1=u.isVideoTexture!==!0,B1=V1.__version===void 0||W===!0,O=i1.dataReady,r1=v(u,K);if(u.isDepthTexture)L1=Z(u.format===c0,u.type),B1&&(T1?t.texStorage2D(i.TEXTURE_2D,1,L1,K.width,K.height):t.texImage2D(i.TEXTURE_2D,0,L1,K.width,K.height,0,n1,S1,null));else if(u.isDataTexture)if(y1.length>0){T1&&B1&&t.texStorage2D(i.TEXTURE_2D,r1,L1,y1[0].width,y1[0].height);for(let Y=0,a1=y1.length;Y<a1;Y++)o1=y1[Y],T1?O&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,o1.width,o1.height,n1,S1,o1.data):t.texImage2D(i.TEXTURE_2D,Y,L1,o1.width,o1.height,0,n1,S1,o1.data);u.generateMipmaps=!1}else T1?(B1&&t.texStorage2D(i.TEXTURE_2D,r1,L1,K.width,K.height),O&&C1(u,K,n1,S1)):t.texImage2D(i.TEXTURE_2D,0,L1,K.width,K.height,0,n1,S1,K.data);else if(u.isCompressedTexture)if(u.isCompressedArrayTexture){T1&&B1&&t.texStorage3D(i.TEXTURE_2D_ARRAY,r1,L1,y1[0].width,y1[0].height,K.depth);for(let Y=0,a1=y1.length;Y<a1;Y++)if(o1=y1[Y],u.format!==a5)if(n1!==null)if(T1){if(O)if(u.layerUpdates.size>0){let c1=j6(o1.width,o1.height,u.format,u.type);for(let e1 of u.layerUpdates){let v1=o1.data.subarray(e1*c1/o1.data.BYTES_PER_ELEMENT,(e1+1)*c1/o1.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,e1,o1.width,o1.height,1,n1,v1)}u.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,o1.width,o1.height,K.depth,n1,o1.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,L1,o1.width,o1.height,K.depth,0,o1.data,0,0);else _1("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else T1?O&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,o1.width,o1.height,K.depth,n1,S1,o1.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Y,L1,o1.width,o1.height,K.depth,0,n1,S1,o1.data)}else{T1&&B1&&t.texStorage2D(i.TEXTURE_2D,r1,L1,y1[0].width,y1[0].height);for(let Y=0,a1=y1.length;Y<a1;Y++)o1=y1[Y],u.format!==a5?n1!==null?T1?O&&t.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,o1.width,o1.height,n1,o1.data):t.compressedTexImage2D(i.TEXTURE_2D,Y,L1,o1.width,o1.height,0,o1.data):_1("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):T1?O&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,o1.width,o1.height,n1,S1,o1.data):t.texImage2D(i.TEXTURE_2D,Y,L1,o1.width,o1.height,0,n1,S1,o1.data)}else if(u.isDataArrayTexture)if(T1){if(B1&&t.texStorage3D(i.TEXTURE_2D_ARRAY,r1,L1,K.width,K.height,K.depth),O)if(u.layerUpdates.size>0){let Y=j6(K.width,K.height,u.format,u.type);for(let a1 of u.layerUpdates){let c1=K.data.subarray(a1*Y/K.data.BYTES_PER_ELEMENT,(a1+1)*Y/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,a1,K.width,K.height,1,n1,S1,c1)}u.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,n1,S1,K.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,L1,K.width,K.height,K.depth,0,n1,S1,K.data);else if(u.isData3DTexture)T1?(B1&&t.texStorage3D(i.TEXTURE_3D,r1,L1,K.width,K.height,K.depth),O&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,n1,S1,K.data)):t.texImage3D(i.TEXTURE_3D,0,L1,K.width,K.height,K.depth,0,n1,S1,K.data);else if(u.isFramebufferTexture){if(B1)if(T1)t.texStorage2D(i.TEXTURE_2D,r1,L1,K.width,K.height);else{let Y=K.width,a1=K.height;for(let c1=0;c1<r1;c1++)t.texImage2D(i.TEXTURE_2D,c1,L1,Y,a1,0,n1,S1,null),Y>>=1,a1>>=1}}else if(u.isHTMLTexture){if("texElementImage2D"in i){let Y=i.canvas;if(Y.hasAttribute("layoutsubtree")||Y.setAttribute("layoutsubtree","true"),K.parentNode!==Y){Y.appendChild(K),l.add(u),Y.onpaint=a1=>{let c1=a1.changedElements;for(let e1 of l)c1.includes(e1.image)&&(e1.needsUpdate=!0)},Y.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,K);else{let c1=i.RGBA,e1=i.RGBA,v1=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,c1,e1,v1,K)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(y1.length>0){if(T1&&B1){let Y=Q1(y1[0]);t.texStorage2D(i.TEXTURE_2D,r1,L1,Y.width,Y.height)}for(let Y=0,a1=y1.length;Y<a1;Y++)o1=y1[Y],T1?O&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,n1,S1,o1):t.texImage2D(i.TEXTURE_2D,Y,L1,n1,S1,o1);u.generateMipmaps=!1}else if(T1){if(B1){let Y=Q1(K);t.texStorage2D(i.TEXTURE_2D,r1,L1,Y.width,Y.height)}O&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,n1,S1,K)}else t.texImage2D(i.TEXTURE_2D,0,L1,n1,S1,K);c(u)&&x(D),V1.__version=i1.version,u.onUpdate&&u.onUpdate(u)}y.__version=u.version}function P1(y,u,B){if(u.image.length!==6)return;let D=Q(y,u),W=u.source;t.bindTexture(i.TEXTURE_CUBE_MAP,y.__webglTexture,i.TEXTURE0+B);let i1=C.get(W);if(W.version!==i1.__version||D===!0){t.activeTexture(i.TEXTURE0+B);let V1=U1.getPrimaries(U1.workingColorSpace),q=u.colorSpace===q5?null:U1.getPrimaries(u.colorSpace),K=u.colorSpace===q5||V1===q?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,u.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,u.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,u.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let n1=u.isCompressedTexture||u.image[0].isCompressedTexture,S1=u.image[0]&&u.image[0].isDataTexture,L1=[];for(let e1=0;e1<6;e1++)!n1&&!S1?L1[e1]=p(u.image[e1],!0,r.maxCubemapSize):L1[e1]=S1?u.image[e1].image:u.image[e1],L1[e1]=G2(u,L1[e1]);let o1=L1[0],y1=H.convert(u.format,u.colorSpace),T1=H.convert(u.type),B1=m(u.internalFormat,y1,T1,u.normalized,u.colorSpace),O=u.isVideoTexture!==!0,r1=i1.__version===void 0||D===!0,Y=W.dataReady,a1=v(u,o1);q1(i.TEXTURE_CUBE_MAP,u);let c1;if(n1){O&&r1&&t.texStorage2D(i.TEXTURE_CUBE_MAP,a1,B1,o1.width,o1.height);for(let e1=0;e1<6;e1++){c1=L1[e1].mipmaps;for(let v1=0;v1<c1.length;v1++){let m1=c1[v1];u.format!==a5?y1!==null?O?Y&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+e1,v1,0,0,m1.width,m1.height,y1,m1.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+e1,v1,B1,m1.width,m1.height,0,m1.data):_1("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?Y&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+e1,v1,0,0,m1.width,m1.height,y1,T1,m1.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+e1,v1,B1,m1.width,m1.height,0,y1,T1,m1.data)}}}else{if(c1=u.mipmaps,O&&r1){c1.length>0&&a1++;let e1=Q1(L1[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,a1,B1,e1.width,e1.height)}for(let e1=0;e1<6;e1++)if(S1){O?Y&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+e1,0,0,0,L1[e1].width,L1[e1].height,y1,T1,L1[e1].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+e1,0,B1,L1[e1].width,L1[e1].height,0,y1,T1,L1[e1].data);for(let v1=0;v1<c1.length;v1++){let M2=c1[v1].image[e1].image;O?Y&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+e1,v1+1,0,0,M2.width,M2.height,y1,T1,M2.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+e1,v1+1,B1,M2.width,M2.height,0,y1,T1,M2.data)}}else{O?Y&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+e1,0,0,0,y1,T1,L1[e1]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+e1,0,B1,y1,T1,L1[e1]);for(let v1=0;v1<c1.length;v1++){let m1=c1[v1];O?Y&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+e1,v1+1,0,0,y1,T1,m1.image[e1]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+e1,v1+1,B1,y1,T1,m1.image[e1])}}}c(u)&&x(i.TEXTURE_CUBE_MAP),i1.__version=W.version,u.onUpdate&&u.onUpdate(u)}y.__version=u.version}function w1(y,u,B,D,W,i1){let V1=H.convert(B.format,B.colorSpace),q=H.convert(B.type),K=m(B.internalFormat,V1,q,B.normalized,B.colorSpace),n1=C.get(u),S1=C.get(B);if(S1.__renderTarget=u,!n1.__hasExternalTextures){let L1=Math.max(1,u.width>>i1),o1=Math.max(1,u.height>>i1);W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?t.texImage3D(W,i1,K,L1,o1,u.depth,0,V1,q,null):t.texImage2D(W,i1,K,L1,o1,0,V1,q,null)}t.bindFramebuffer(i.FRAMEBUFFER,y),A2(u)?n.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,D,W,S1.__webglTexture,0,s2(u)):(W===i.TEXTURE_2D||W>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&W<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,D,W,S1.__webglTexture,i1),t.bindFramebuffer(i.FRAMEBUFFER,null)}function c2(y,u,B){if(i.bindRenderbuffer(i.RENDERBUFFER,y),u.depthBuffer){let D=u.depthTexture,W=D&&D.isDepthTexture?D.type:null,i1=Z(u.stencilBuffer,W),V1=u.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;A2(u)?n.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,s2(u),i1,u.width,u.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,s2(u),i1,u.width,u.height):i.renderbufferStorage(i.RENDERBUFFER,i1,u.width,u.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,V1,i.RENDERBUFFER,y)}else{let D=u.textures;for(let W=0;W<D.length;W++){let i1=D[W],V1=H.convert(i1.format,i1.colorSpace),q=H.convert(i1.type),K=m(i1.internalFormat,V1,q,i1.normalized,i1.colorSpace);A2(u)?n.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,s2(u),K,u.width,u.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,s2(u),K,u.width,u.height):i.renderbufferStorage(i.RENDERBUFFER,K,u.width,u.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function N1(y,u,B){let D=u.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,y),!(u.depthTexture&&u.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let W=C.get(u.depthTexture);if(W.__renderTarget=u,(!W.__webglTexture||u.depthTexture.image.width!==u.width||u.depthTexture.image.height!==u.height)&&(u.depthTexture.image.width=u.width,u.depthTexture.image.height=u.height,u.depthTexture.needsUpdate=!0),D){if(W.__webglInit===void 0&&(W.__webglInit=!0,u.depthTexture.addEventListener("dispose",_)),W.__webglTexture===void 0){W.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture),q1(i.TEXTURE_CUBE_MAP,u.depthTexture);let n1=H.convert(u.depthTexture.format),S1=H.convert(u.depthTexture.type),L1;u.depthTexture.format===_5?L1=i.DEPTH_COMPONENT24:u.depthTexture.format===c0&&(L1=i.DEPTH24_STENCIL8);for(let o1=0;o1<6;o1++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+o1,0,L1,u.width,u.height,0,n1,S1,null)}}else j(u.depthTexture,0);let i1=W.__webglTexture,V1=s2(u),q=D?i.TEXTURE_CUBE_MAP_POSITIVE_X+B:i.TEXTURE_2D,K=u.depthTexture.format===c0?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(u.depthTexture.format===_5)A2(u)?n.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,q,i1,0,V1):i.framebufferTexture2D(i.FRAMEBUFFER,K,q,i1,0);else if(u.depthTexture.format===c0)A2(u)?n.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,q,i1,0,V1):i.framebufferTexture2D(i.FRAMEBUFFER,K,q,i1,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function t2(y){let u=C.get(y),B=y.isWebGLCubeRenderTarget===!0;if(u.__boundDepthTexture!==y.depthTexture){let D=y.depthTexture;if(u.__depthDisposeCallback&&u.__depthDisposeCallback(),D){let W=()=>{delete u.__boundDepthTexture,delete u.__depthDisposeCallback,D.removeEventListener("dispose",W)};D.addEventListener("dispose",W),u.__depthDisposeCallback=W}u.__boundDepthTexture=D}if(y.depthTexture&&!u.__autoAllocateDepthBuffer)if(B)for(let D=0;D<6;D++)N1(u.__webglFramebuffer[D],y,D);else{let D=y.texture.mipmaps;D&&D.length>0?N1(u.__webglFramebuffer[0],y,0):N1(u.__webglFramebuffer,y,0)}else if(B){u.__webglDepthbuffer=[];for(let D=0;D<6;D++)if(t.bindFramebuffer(i.FRAMEBUFFER,u.__webglFramebuffer[D]),u.__webglDepthbuffer[D]===void 0)u.__webglDepthbuffer[D]=i.createRenderbuffer(),c2(u.__webglDepthbuffer[D],y,!1);else{let W=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,i1=u.__webglDepthbuffer[D];i.bindRenderbuffer(i.RENDERBUFFER,i1),i.framebufferRenderbuffer(i.FRAMEBUFFER,W,i.RENDERBUFFER,i1)}}else{let D=y.texture.mipmaps;if(D&&D.length>0?t.bindFramebuffer(i.FRAMEBUFFER,u.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,u.__webglFramebuffer),u.__webglDepthbuffer===void 0)u.__webglDepthbuffer=i.createRenderbuffer(),c2(u.__webglDepthbuffer,y,!1);else{let W=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,i1=u.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,i1),i.framebufferRenderbuffer(i.FRAMEBUFFER,W,i.RENDERBUFFER,i1)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function $1(y,u,B){let D=C.get(y);u!==void 0&&w1(D.__webglFramebuffer,y,y.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&t2(y)}function z1(y){let u=y.texture,B=C.get(y),D=C.get(u);y.addEventListener("dispose",h);let W=y.textures,i1=y.isWebGLCubeRenderTarget===!0,V1=W.length>1;if(V1||(D.__webglTexture===void 0&&(D.__webglTexture=i.createTexture()),D.__version=u.version,V.memory.textures++),i1){B.__webglFramebuffer=[];for(let q=0;q<6;q++)if(u.mipmaps&&u.mipmaps.length>0){B.__webglFramebuffer[q]=[];for(let K=0;K<u.mipmaps.length;K++)B.__webglFramebuffer[q][K]=i.createFramebuffer()}else B.__webglFramebuffer[q]=i.createFramebuffer()}else{if(u.mipmaps&&u.mipmaps.length>0){B.__webglFramebuffer=[];for(let q=0;q<u.mipmaps.length;q++)B.__webglFramebuffer[q]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(V1)for(let q=0,K=W.length;q<K;q++){let n1=C.get(W[q]);n1.__webglTexture===void 0&&(n1.__webglTexture=i.createTexture(),V.memory.textures++)}if(y.samples>0&&A2(y)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let q=0;q<W.length;q++){let K=W[q];B.__webglColorRenderbuffer[q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[q]);let n1=H.convert(K.format,K.colorSpace),S1=H.convert(K.type),L1=m(K.internalFormat,n1,S1,K.normalized,K.colorSpace,y.isXRRenderTarget===!0),o1=s2(y);i.renderbufferStorageMultisample(i.RENDERBUFFER,o1,L1,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.RENDERBUFFER,B.__webglColorRenderbuffer[q])}i.bindRenderbuffer(i.RENDERBUFFER,null),y.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),c2(B.__webglDepthRenderbuffer,y,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(i1){t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture),q1(i.TEXTURE_CUBE_MAP,u);for(let q=0;q<6;q++)if(u.mipmaps&&u.mipmaps.length>0)for(let K=0;K<u.mipmaps.length;K++)w1(B.__webglFramebuffer[q][K],y,u,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,K);else w1(B.__webglFramebuffer[q],y,u,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);c(u)&&x(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(V1){for(let q=0,K=W.length;q<K;q++){let n1=W[q],S1=C.get(n1),L1=i.TEXTURE_2D;(y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(L1=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(L1,S1.__webglTexture),q1(L1,n1),w1(B.__webglFramebuffer,y,n1,i.COLOR_ATTACHMENT0+q,L1,0),c(n1)&&x(L1)}t.unbindTexture()}else{let q=i.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(q=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(q,D.__webglTexture),q1(q,u),u.mipmaps&&u.mipmaps.length>0)for(let K=0;K<u.mipmaps.length;K++)w1(B.__webglFramebuffer[K],y,u,i.COLOR_ATTACHMENT0,q,K);else w1(B.__webglFramebuffer,y,u,i.COLOR_ATTACHMENT0,q,0);c(u)&&x(q),t.unbindTexture()}y.depthBuffer&&t2(y)}function h2(y){let u=y.textures;for(let B=0,D=u.length;B<D;B++){let W=u[B];if(c(W)){let i1=g(y),V1=C.get(W).__webglTexture;t.bindTexture(i1,V1),x(i1),t.unbindTexture()}}}let x2=[],b2=[];function E2(y){if(y.samples>0){if(A2(y)===!1){let u=y.textures,B=y.width,D=y.height,W=i.COLOR_BUFFER_BIT,i1=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,V1=C.get(y),q=u.length>1;if(q)for(let n1=0;n1<u.length;n1++)t.bindFramebuffer(i.FRAMEBUFFER,V1.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+n1,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,V1.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+n1,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,V1.__webglMultisampledFramebuffer);let K=y.texture.mipmaps;K&&K.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,V1.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,V1.__webglFramebuffer);for(let n1=0;n1<u.length;n1++){if(y.resolveDepthBuffer&&(y.depthBuffer&&(W|=i.DEPTH_BUFFER_BIT),y.stencilBuffer&&y.resolveStencilBuffer&&(W|=i.STENCIL_BUFFER_BIT)),q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,V1.__webglColorRenderbuffer[n1]);let S1=C.get(u[n1]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,S1,0)}i.blitFramebuffer(0,0,B,D,0,0,B,D,W,i.NEAREST),o===!0&&(x2.length=0,b2.length=0,x2.push(i.COLOR_ATTACHMENT0+n1),y.depthBuffer&&y.resolveDepthBuffer===!1&&(x2.push(i1),b2.push(i1),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,b2)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,x2))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),q)for(let n1=0;n1<u.length;n1++){t.bindFramebuffer(i.FRAMEBUFFER,V1.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+n1,i.RENDERBUFFER,V1.__webglColorRenderbuffer[n1]);let S1=C.get(u[n1]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,V1.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+n1,i.TEXTURE_2D,S1,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,V1.__webglMultisampledFramebuffer)}else if(y.depthBuffer&&y.resolveDepthBuffer===!1&&o){let u=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[u])}}}function s2(y){return Math.min(r.maxSamples,y.samples)}function A2(y){let u=C.get(y);return y.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&u.__useRenderToTexture!==!1}function E(y){let u=V.render.frame;M.get(y)!==u&&(M.set(y,u),y.update())}function G2(y,u){let B=y.colorSpace,D=y.format,W=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||B!==U3&&B!==q5&&(U1.getTransfer(B)===K1?(D!==a5||W!==W2)&&_1("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):b1("WebGLTextures: Unsupported texture color space:",B)),u}function Q1(y){return typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement?(a.width=y.naturalWidth||y.width,a.height=y.naturalHeight||y.height):typeof VideoFrame<"u"&&y instanceof VideoFrame?(a.width=y.displayWidth,a.height=y.displayHeight):(a.width=y.width,a.height=y.height),a}this.allocateTextureUnit=z,this.resetTextureUnits=G,this.getTextureUnits=X,this.setTextureUnits=I,this.setTexture2D=j,this.setTexture2DArray=t1,this.setTexture3D=M1,this.setTextureCube=p1,this.rebindTextures=$1,this.setupRenderTarget=z1,this.updateRenderTargetMipmap=h2,this.updateMultisampleRenderTarget=E2,this.setupDepthRenderbuffer=t2,this.setupFrameBufferTexture=w1,this.useMultisampledRTT=A2,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function So(i,e){function t(C,r=q5){let H,V=U1.getTransfer(r);if(C===W2)return i.UNSIGNED_BYTE;if(C===G4)return i.UNSIGNED_SHORT_4_4_4_4;if(C===W4)return i.UNSIGNED_SHORT_5_5_5_1;if(C===z6)return i.UNSIGNED_INT_5_9_9_9_REV;if(C===G6)return i.UNSIGNED_INT_10F_11F_11F_REV;if(C===N6)return i.BYTE;if(C===U6)return i.SHORT;if(C===f3)return i.UNSIGNED_SHORT;if(C===z4)return i.INT;if(C===x5)return i.UNSIGNED_INT;if(C===o5)return i.FLOAT;if(C===T5)return i.HALF_FLOAT;if(C===W6)return i.ALPHA;if(C===X6)return i.RGB;if(C===a5)return i.RGBA;if(C===_5)return i.DEPTH_COMPONENT;if(C===c0)return i.DEPTH_STENCIL;if(C===X4)return i.RED;if(C===q4)return i.RED_INTEGER;if(C===p0)return i.RG;if(C===$4)return i.RG_INTEGER;if(C===Y4)return i.RGBA_INTEGER;if(C===c7||C===p7||C===u7||C===h7)if(V===K1)if(H=e.get("WEBGL_compressed_texture_s3tc_srgb"),H!==null){if(C===c7)return H.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(C===p7)return H.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(C===u7)return H.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(C===h7)return H.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(H=e.get("WEBGL_compressed_texture_s3tc"),H!==null){if(C===c7)return H.COMPRESSED_RGB_S3TC_DXT1_EXT;if(C===p7)return H.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(C===u7)return H.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(C===h7)return H.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(C===K4||C===Q4||C===J4||C===j4)if(H=e.get("WEBGL_compressed_texture_pvrtc"),H!==null){if(C===K4)return H.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(C===Q4)return H.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(C===J4)return H.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(C===j4)return H.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(C===e9||C===t9||C===C9||C===i9||C===r9||C===A7||C===H9)if(H=e.get("WEBGL_compressed_texture_etc"),H!==null){if(C===e9||C===t9)return V===K1?H.COMPRESSED_SRGB8_ETC2:H.COMPRESSED_RGB8_ETC2;if(C===C9)return V===K1?H.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:H.COMPRESSED_RGBA8_ETC2_EAC;if(C===i9)return H.COMPRESSED_R11_EAC;if(C===r9)return H.COMPRESSED_SIGNED_R11_EAC;if(C===A7)return H.COMPRESSED_RG11_EAC;if(C===H9)return H.COMPRESSED_SIGNED_RG11_EAC}else return null;if(C===V9||C===n9||C===o9||C===a9||C===L9||C===s9||C===M9||C===l9||C===d9||C===c9||C===p9||C===u9||C===h9||C===A9)if(H=e.get("WEBGL_compressed_texture_astc"),H!==null){if(C===V9)return V===K1?H.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:H.COMPRESSED_RGBA_ASTC_4x4_KHR;if(C===n9)return V===K1?H.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:H.COMPRESSED_RGBA_ASTC_5x4_KHR;if(C===o9)return V===K1?H.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:H.COMPRESSED_RGBA_ASTC_5x5_KHR;if(C===a9)return V===K1?H.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:H.COMPRESSED_RGBA_ASTC_6x5_KHR;if(C===L9)return V===K1?H.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:H.COMPRESSED_RGBA_ASTC_6x6_KHR;if(C===s9)return V===K1?H.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:H.COMPRESSED_RGBA_ASTC_8x5_KHR;if(C===M9)return V===K1?H.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:H.COMPRESSED_RGBA_ASTC_8x6_KHR;if(C===l9)return V===K1?H.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:H.COMPRESSED_RGBA_ASTC_8x8_KHR;if(C===d9)return V===K1?H.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:H.COMPRESSED_RGBA_ASTC_10x5_KHR;if(C===c9)return V===K1?H.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:H.COMPRESSED_RGBA_ASTC_10x6_KHR;if(C===p9)return V===K1?H.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:H.COMPRESSED_RGBA_ASTC_10x8_KHR;if(C===u9)return V===K1?H.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:H.COMPRESSED_RGBA_ASTC_10x10_KHR;if(C===h9)return V===K1?H.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:H.COMPRESSED_RGBA_ASTC_12x10_KHR;if(C===A9)return V===K1?H.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:H.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(C===m9||C===f9||C===x9)if(H=e.get("EXT_texture_compression_bptc"),H!==null){if(C===m9)return V===K1?H.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:H.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(C===f9)return H.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(C===x9)return H.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(C===v9||C===S9||C===m7||C===g9)if(H=e.get("EXT_texture_compression_rgtc"),H!==null){if(C===v9)return H.COMPRESSED_RED_RGTC1_EXT;if(C===S9)return H.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(C===m7)return H.COMPRESSED_RED_GREEN_RGTC2_EXT;if(C===g9)return H.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return C===x3?i.UNSIGNED_INT_24_8:i[C]!==void 0?i[C]:null}return{convert:t}}var go=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Zo=`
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

}`,l8=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let C=new C7(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=C}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,C=new e5({vertexShader:go,fragmentShader:Zo,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new S2(new T0(20,20),C)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},d8=class extends A5{constructor(e,t){super();let C=this,r=null,H=1,V=null,n="local-floor",o=1,a=null,M=null,l=null,s=null,L=null,d=null,A=typeof XRWebGLBinding<"u",p=new l8,c={},x=t.getContextAttributes(),g=null,m=null,Z=[],v=[],_=new x1,h=null,S=new I2;S.viewport=new V2;let b=new I2;b.viewport=new V2;let T=[S,b],R=new F4,G=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let H1=Z[Q];return H1===void 0&&(H1=new L3,Z[Q]=H1),H1.getTargetRaySpace()},this.getControllerGrip=function(Q){let H1=Z[Q];return H1===void 0&&(H1=new L3,Z[Q]=H1),H1.getGripSpace()},this.getHand=function(Q){let H1=Z[Q];return H1===void 0&&(H1=new L3,Z[Q]=H1),H1.getHandSpace()};function I(Q){let H1=v.indexOf(Q.inputSource);if(H1===-1)return;let C1=Z[H1];C1!==void 0&&(C1.update(Q.inputSource,Q.frame,a||V),C1.dispatchEvent({type:Q.type,data:Q.inputSource}))}function z(){r.removeEventListener("select",I),r.removeEventListener("selectstart",I),r.removeEventListener("selectend",I),r.removeEventListener("squeeze",I),r.removeEventListener("squeezestart",I),r.removeEventListener("squeezeend",I),r.removeEventListener("end",z),r.removeEventListener("inputsourceschange",U);for(let Q=0;Q<Z.length;Q++){let H1=v[Q];H1!==null&&(v[Q]=null,Z[Q].disconnect(H1))}G=null,X=null,p.reset();for(let Q in c)delete c[Q];e.setRenderTarget(g),L=null,s=null,l=null,r=null,m=null,q1.stop(),C.isPresenting=!1,e.setPixelRatio(h),e.setSize(_.width,_.height,!1),C.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){H=Q,C.isPresenting===!0&&_1("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){n=Q,C.isPresenting===!0&&_1("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return a||V},this.setReferenceSpace=function(Q){a=Q},this.getBaseLayer=function(){return s!==null?s:L},this.getBinding=function(){return l===null&&A&&(l=new XRWebGLBinding(r,t)),l},this.getFrame=function(){return d},this.getSession=function(){return r},this.setSession=async function(Q){if(r=Q,r!==null){if(g=e.getRenderTarget(),r.addEventListener("select",I),r.addEventListener("selectstart",I),r.addEventListener("selectend",I),r.addEventListener("squeeze",I),r.addEventListener("squeezestart",I),r.addEventListener("squeezeend",I),r.addEventListener("end",z),r.addEventListener("inputsourceschange",U),x.xrCompatible!==!0&&await t.makeXRCompatible(),h=e.getPixelRatio(),e.getSize(_),A&&"createProjectionLayer"in XRWebGLBinding.prototype){let C1=null,E1=null,P1=null;x.depth&&(P1=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,C1=x.stencil?c0:_5,E1=x.stencil?x3:x5);let w1={colorFormat:t.RGBA8,depthFormat:P1,scaleFactor:H};l=this.getBinding(),s=l.createProjectionLayer(w1),r.updateRenderState({layers:[s]}),e.setPixelRatio(1),e.setSize(s.textureWidth,s.textureHeight,!1),m=new J2(s.textureWidth,s.textureHeight,{format:a5,type:W2,depthTexture:new X5(s.textureWidth,s.textureHeight,E1,void 0,void 0,void 0,void 0,void 0,void 0,C1),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:s.ignoreDepthValues===!1,resolveStencilBuffer:s.ignoreDepthValues===!1})}else{let C1={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:H};L=new XRWebGLLayer(r,t,C1),r.updateRenderState({baseLayer:L}),e.setPixelRatio(1),e.setSize(L.framebufferWidth,L.framebufferHeight,!1),m=new J2(L.framebufferWidth,L.framebufferHeight,{format:a5,type:W2,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:L.ignoreDepthValues===!1,resolveStencilBuffer:L.ignoreDepthValues===!1})}m.isXRRenderTarget=!0,this.setFoveation(o),a=null,V=await r.requestReferenceSpace(n),q1.setContext(r),q1.start(),C.isPresenting=!0,C.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function U(Q){for(let H1=0;H1<Q.removed.length;H1++){let C1=Q.removed[H1],E1=v.indexOf(C1);E1>=0&&(v[E1]=null,Z[E1].disconnect(C1))}for(let H1=0;H1<Q.added.length;H1++){let C1=Q.added[H1],E1=v.indexOf(C1);if(E1===-1){for(let w1=0;w1<Z.length;w1++)if(w1>=v.length){v.push(C1),E1=w1;break}else if(v[w1]===null){v[w1]=C1,E1=w1;break}if(E1===-1)break}let P1=Z[E1];P1&&P1.connect(C1)}}let j=new w,t1=new w;function M1(Q,H1,C1){j.setFromMatrixPosition(H1.matrixWorld),t1.setFromMatrixPosition(C1.matrixWorld);let E1=j.distanceTo(t1),P1=H1.projectionMatrix.elements,w1=C1.projectionMatrix.elements,c2=P1[14]/(P1[10]-1),N1=P1[14]/(P1[10]+1),t2=(P1[9]+1)/P1[5],$1=(P1[9]-1)/P1[5],z1=(P1[8]-1)/P1[0],h2=(w1[8]+1)/w1[0],x2=c2*z1,b2=c2*h2,E2=E1/(-z1+h2),s2=E2*-z1;if(H1.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(s2),Q.translateZ(E2),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),P1[10]===-1)Q.projectionMatrix.copy(H1.projectionMatrix),Q.projectionMatrixInverse.copy(H1.projectionMatrixInverse);else{let A2=c2+E2,E=N1+E2,G2=x2-s2,Q1=b2+(E1-s2),y=t2*N1/E*A2,u=$1*N1/E*A2;Q.projectionMatrix.makePerspective(G2,Q1,y,u,A2,E),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function p1(Q,H1){H1===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(H1.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(r===null)return;let H1=Q.near,C1=Q.far;p.texture!==null&&(p.depthNear>0&&(H1=p.depthNear),p.depthFar>0&&(C1=p.depthFar)),R.near=b.near=S.near=H1,R.far=b.far=S.far=C1,(G!==R.near||X!==R.far)&&(r.updateRenderState({depthNear:R.near,depthFar:R.far}),G=R.near,X=R.far),R.layers.mask=Q.layers.mask|6,S.layers.mask=R.layers.mask&-5,b.layers.mask=R.layers.mask&-3;let E1=Q.parent,P1=R.cameras;p1(R,E1);for(let w1=0;w1<P1.length;w1++)p1(P1[w1],E1);P1.length===2?M1(R,S,b):R.projectionMatrix.copy(S.projectionMatrix),A1(Q,R,E1)};function A1(Q,H1,C1){C1===null?Q.matrix.copy(H1.matrixWorld):(Q.matrix.copy(C1.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(H1.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(H1.projectionMatrix),Q.projectionMatrixInverse.copy(H1.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=n3*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(s===null&&L===null))return o},this.setFoveation=function(Q){o=Q,s!==null&&(s.fixedFoveation=Q),L!==null&&L.fixedFoveation!==void 0&&(L.fixedFoveation=Q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(R)},this.getCameraTexture=function(Q){return c[Q]};let X1=null;function L2(Q,H1){if(M=H1.getViewerPose(a||V),d=H1,M!==null){let C1=M.views;L!==null&&(e.setRenderTargetFramebuffer(m,L.framebuffer),e.setRenderTarget(m));let E1=!1;C1.length!==R.cameras.length&&(R.cameras.length=0,E1=!0);for(let N1=0;N1<C1.length;N1++){let t2=C1[N1],$1=null;if(L!==null)$1=L.getViewport(t2);else{let h2=l.getViewSubImage(s,t2);$1=h2.viewport,N1===0&&(e.setRenderTargetTextures(m,h2.colorTexture,h2.depthStencilTexture),e.setRenderTarget(m))}let z1=T[N1];z1===void 0&&(z1=new I2,z1.layers.enable(N1),z1.viewport=new V2,T[N1]=z1),z1.matrix.fromArray(t2.transform.matrix),z1.matrix.decompose(z1.position,z1.quaternion,z1.scale),z1.projectionMatrix.fromArray(t2.projectionMatrix),z1.projectionMatrixInverse.copy(z1.projectionMatrix).invert(),z1.viewport.set($1.x,$1.y,$1.width,$1.height),N1===0&&(R.matrix.copy(z1.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),E1===!0&&R.cameras.push(z1)}let P1=r.enabledFeatures;if(P1&&P1.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&A){l=C.getBinding();let N1=l.getDepthInformation(C1[0]);N1&&N1.isValid&&N1.texture&&p.init(N1,r.renderState)}if(P1&&P1.includes("camera-access")&&A){e.state.unbindTexture(),l=C.getBinding();for(let N1=0;N1<C1.length;N1++){let t2=C1[N1].camera;if(t2){let $1=c[t2];$1||($1=new C7,c[t2]=$1);let z1=l.getCameraImage(t2);$1.sourceTexture=z1}}}}for(let C1=0;C1<Z.length;C1++){let E1=v[C1],P1=Z[C1];E1!==null&&P1!==void 0&&P1.update(E1,H1,a||V)}X1&&X1(Q,H1),H1.detectedPlanes&&C.dispatchEvent({type:"planesdetected",data:H1}),d=null}let q1=new St;q1.setAnimationLoop(L2),this.setAnimationLoop=function(Q){X1=Q},this.dispose=function(){}}},yo=new W1,wt=new R1;wt.set(-1,0,0,0,1,0,0,0,1);function _o(i,e){function t(p,c){p.matrixAutoUpdate===!0&&p.updateMatrix(),c.value.copy(p.matrix)}function C(p,c){c.color.getRGB(p.fogColor.value,K6(i)),c.isFog?(p.fogNear.value=c.near,p.fogFar.value=c.far):c.isFogExp2&&(p.fogDensity.value=c.density)}function r(p,c,x,g,m){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?H(p,c):c.isMeshLambertMaterial?(H(p,c),c.envMap&&(p.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(H(p,c),l(p,c)):c.isMeshPhongMaterial?(H(p,c),M(p,c),c.envMap&&(p.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(H(p,c),s(p,c),c.isMeshPhysicalMaterial&&L(p,c,m)):c.isMeshMatcapMaterial?(H(p,c),d(p,c)):c.isMeshDepthMaterial?H(p,c):c.isMeshDistanceMaterial?(H(p,c),A(p,c)):c.isMeshNormalMaterial?H(p,c):c.isLineBasicMaterial?(V(p,c),c.isLineDashedMaterial&&n(p,c)):c.isPointsMaterial?o(p,c,x,g):c.isSpriteMaterial?a(p,c):c.isShadowMaterial?(p.color.value.copy(c.color),p.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}function H(p,c){p.opacity.value=c.opacity,c.color&&p.diffuse.value.copy(c.color),c.emissive&&p.emissive.value.copy(c.emissive).multiplyScalar(c.emissiveIntensity),c.map&&(p.map.value=c.map,t(c.map,p.mapTransform)),c.alphaMap&&(p.alphaMap.value=c.alphaMap,t(c.alphaMap,p.alphaMapTransform)),c.bumpMap&&(p.bumpMap.value=c.bumpMap,t(c.bumpMap,p.bumpMapTransform),p.bumpScale.value=c.bumpScale,c.side===z2&&(p.bumpScale.value*=-1)),c.normalMap&&(p.normalMap.value=c.normalMap,t(c.normalMap,p.normalMapTransform),p.normalScale.value.copy(c.normalScale),c.side===z2&&p.normalScale.value.negate()),c.displacementMap&&(p.displacementMap.value=c.displacementMap,t(c.displacementMap,p.displacementMapTransform),p.displacementScale.value=c.displacementScale,p.displacementBias.value=c.displacementBias),c.emissiveMap&&(p.emissiveMap.value=c.emissiveMap,t(c.emissiveMap,p.emissiveMapTransform)),c.specularMap&&(p.specularMap.value=c.specularMap,t(c.specularMap,p.specularMapTransform)),c.alphaTest>0&&(p.alphaTest.value=c.alphaTest);let x=e.get(c),g=x.envMap,m=x.envMapRotation;g&&(p.envMap.value=g,p.envMapRotation.value.setFromMatrix4(yo.makeRotationFromEuler(m)).transpose(),g.isCubeTexture&&g.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(wt),p.reflectivity.value=c.reflectivity,p.ior.value=c.ior,p.refractionRatio.value=c.refractionRatio),c.lightMap&&(p.lightMap.value=c.lightMap,p.lightMapIntensity.value=c.lightMapIntensity,t(c.lightMap,p.lightMapTransform)),c.aoMap&&(p.aoMap.value=c.aoMap,p.aoMapIntensity.value=c.aoMapIntensity,t(c.aoMap,p.aoMapTransform))}function V(p,c){p.diffuse.value.copy(c.color),p.opacity.value=c.opacity,c.map&&(p.map.value=c.map,t(c.map,p.mapTransform))}function n(p,c){p.dashSize.value=c.dashSize,p.totalSize.value=c.dashSize+c.gapSize,p.scale.value=c.scale}function o(p,c,x,g){p.diffuse.value.copy(c.color),p.opacity.value=c.opacity,p.size.value=c.size*x,p.scale.value=g*.5,c.map&&(p.map.value=c.map,t(c.map,p.uvTransform)),c.alphaMap&&(p.alphaMap.value=c.alphaMap,t(c.alphaMap,p.alphaMapTransform)),c.alphaTest>0&&(p.alphaTest.value=c.alphaTest)}function a(p,c){p.diffuse.value.copy(c.color),p.opacity.value=c.opacity,p.rotation.value=c.rotation,c.map&&(p.map.value=c.map,t(c.map,p.mapTransform)),c.alphaMap&&(p.alphaMap.value=c.alphaMap,t(c.alphaMap,p.alphaMapTransform)),c.alphaTest>0&&(p.alphaTest.value=c.alphaTest)}function M(p,c){p.specular.value.copy(c.specular),p.shininess.value=Math.max(c.shininess,1e-4)}function l(p,c){c.gradientMap&&(p.gradientMap.value=c.gradientMap)}function s(p,c){p.metalness.value=c.metalness,c.metalnessMap&&(p.metalnessMap.value=c.metalnessMap,t(c.metalnessMap,p.metalnessMapTransform)),p.roughness.value=c.roughness,c.roughnessMap&&(p.roughnessMap.value=c.roughnessMap,t(c.roughnessMap,p.roughnessMapTransform)),c.envMap&&(p.envMapIntensity.value=c.envMapIntensity)}function L(p,c,x){p.ior.value=c.ior,c.sheen>0&&(p.sheenColor.value.copy(c.sheenColor).multiplyScalar(c.sheen),p.sheenRoughness.value=c.sheenRoughness,c.sheenColorMap&&(p.sheenColorMap.value=c.sheenColorMap,t(c.sheenColorMap,p.sheenColorMapTransform)),c.sheenRoughnessMap&&(p.sheenRoughnessMap.value=c.sheenRoughnessMap,t(c.sheenRoughnessMap,p.sheenRoughnessMapTransform))),c.clearcoat>0&&(p.clearcoat.value=c.clearcoat,p.clearcoatRoughness.value=c.clearcoatRoughness,c.clearcoatMap&&(p.clearcoatMap.value=c.clearcoatMap,t(c.clearcoatMap,p.clearcoatMapTransform)),c.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=c.clearcoatRoughnessMap,t(c.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),c.clearcoatNormalMap&&(p.clearcoatNormalMap.value=c.clearcoatNormalMap,t(c.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(c.clearcoatNormalScale),c.side===z2&&p.clearcoatNormalScale.value.negate())),c.dispersion>0&&(p.dispersion.value=c.dispersion),c.iridescence>0&&(p.iridescence.value=c.iridescence,p.iridescenceIOR.value=c.iridescenceIOR,p.iridescenceThicknessMinimum.value=c.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=c.iridescenceThicknessRange[1],c.iridescenceMap&&(p.iridescenceMap.value=c.iridescenceMap,t(c.iridescenceMap,p.iridescenceMapTransform)),c.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=c.iridescenceThicknessMap,t(c.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),c.transmission>0&&(p.transmission.value=c.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),c.transmissionMap&&(p.transmissionMap.value=c.transmissionMap,t(c.transmissionMap,p.transmissionMapTransform)),p.thickness.value=c.thickness,c.thicknessMap&&(p.thicknessMap.value=c.thicknessMap,t(c.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=c.attenuationDistance,p.attenuationColor.value.copy(c.attenuationColor)),c.anisotropy>0&&(p.anisotropyVector.value.set(c.anisotropy*Math.cos(c.anisotropyRotation),c.anisotropy*Math.sin(c.anisotropyRotation)),c.anisotropyMap&&(p.anisotropyMap.value=c.anisotropyMap,t(c.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=c.specularIntensity,p.specularColor.value.copy(c.specularColor),c.specularColorMap&&(p.specularColorMap.value=c.specularColorMap,t(c.specularColorMap,p.specularColorMapTransform)),c.specularIntensityMap&&(p.specularIntensityMap.value=c.specularIntensityMap,t(c.specularIntensityMap,p.specularIntensityMapTransform))}function d(p,c){c.matcap&&(p.matcap.value=c.matcap)}function A(p,c){let x=e.get(c).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:C,refreshMaterialUniforms:r}}function bo(i,e,t,C){let r={},H={},V=[],n=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function o(m,Z){let v=Z.program;C.uniformBlockBinding(m,v)}function a(m,Z){let v=r[m.id];v===void 0&&(p(m),v=M(m),r[m.id]=v,m.addEventListener("dispose",x));let _=Z.program;C.updateUBOMapping(m,_);let h=e.render.frame;H[m.id]!==h&&(s(m),H[m.id]=h)}function M(m){let Z=l();m.__bindingPointIndex=Z;let v=i.createBuffer(),_=m.__size,h=m.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,_,h),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,Z,v),v}function l(){for(let m=0;m<n;m++)if(V.indexOf(m)===-1)return V.push(m),m;return b1("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function s(m){let Z=r[m.id],v=m.uniforms,_=m.__cache;i.bindBuffer(i.UNIFORM_BUFFER,Z);for(let h=0,S=v.length;h<S;h++){let b=v[h];if(Array.isArray(b))for(let T=0,R=b.length;T<R;T++)L(b[T],h,T,_);else L(b,h,0,_)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function L(m,Z,v,_){if(A(m,Z,v,_)===!0){let h=m.__offset,S=m.value;if(Array.isArray(S)){let b=0;for(let T=0;T<S.length;T++){let R=S[T],G=c(R);d(R,m.__data,b),typeof R!="number"&&typeof R!="boolean"&&!R.isMatrix3&&!ArrayBuffer.isView(R)&&(b+=G.storage/Float32Array.BYTES_PER_ELEMENT)}}else d(S,m.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,h,m.__data)}}function d(m,Z,v){typeof m=="number"||typeof m=="boolean"?Z[0]=m:m.isMatrix3?(Z[0]=m.elements[0],Z[1]=m.elements[1],Z[2]=m.elements[2],Z[3]=0,Z[4]=m.elements[3],Z[5]=m.elements[4],Z[6]=m.elements[5],Z[7]=0,Z[8]=m.elements[6],Z[9]=m.elements[7],Z[10]=m.elements[8],Z[11]=0):ArrayBuffer.isView(m)?Z.set(new m.constructor(m.buffer,m.byteOffset,Z.length)):m.toArray(Z,v)}function A(m,Z,v,_){let h=m.value,S=Z+"_"+v;if(_[S]===void 0)return typeof h=="number"||typeof h=="boolean"?_[S]=h:ArrayBuffer.isView(h)?_[S]=h.slice():_[S]=h.clone(),!0;{let b=_[S];if(typeof h=="number"||typeof h=="boolean"){if(b!==h)return _[S]=h,!0}else{if(ArrayBuffer.isView(h))return!0;if(b.equals(h)===!1)return b.copy(h),!0}}return!1}function p(m){let Z=m.uniforms,v=0,_=16;for(let S=0,b=Z.length;S<b;S++){let T=Array.isArray(Z[S])?Z[S]:[Z[S]];for(let R=0,G=T.length;R<G;R++){let X=T[R],I=Array.isArray(X.value)?X.value:[X.value];for(let z=0,U=I.length;z<U;z++){let j=I[z],t1=c(j),M1=v%_,p1=M1%t1.boundary,A1=M1+p1;v+=p1,A1!==0&&_-A1<t1.storage&&(v+=_-A1),X.__data=new Float32Array(t1.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=v,v+=t1.storage}}}let h=v%_;return h>0&&(v+=_-h),m.__size=v,m.__cache={},this}function c(m){let Z={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(Z.boundary=4,Z.storage=4):m.isVector2?(Z.boundary=8,Z.storage=8):m.isVector3||m.isColor?(Z.boundary=16,Z.storage=12):m.isVector4?(Z.boundary=16,Z.storage=16):m.isMatrix3?(Z.boundary=48,Z.storage=48):m.isMatrix4?(Z.boundary=64,Z.storage=64):m.isTexture?_1("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(Z.boundary=16,Z.storage=m.byteLength):_1("WebGLRenderer: Unsupported uniform value type.",m),Z}function x(m){let Z=m.target;Z.removeEventListener("dispose",x);let v=V.indexOf(Z.__bindingPointIndex);V.splice(v,1),i.deleteBuffer(r[Z.id]),delete r[Z.id],delete H[Z.id]}function g(){for(let m in r)i.deleteBuffer(r[m]);V=[],r={},H={}}return{bind:o,update:a,dispose:g}}var wo=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),O5=null;function To(){return O5===null&&(O5=new J3(wo,16,16,p0,T5),O5.name="DFG_LUT",O5.minFilter=v2,O5.magFilter=v2,O5.wrapS=y5,O5.wrapT=y5,O5.generateMipmaps=!1,O5.needsUpdate=!0),O5}var E9=class{constructor(e={}){let{canvas:t=$e(),context:C=null,depth:r=!0,stencil:H=!1,alpha:V=!1,antialias:n=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:a=!1,powerPreference:M="default",failIfMajorPerformanceCaveat:l=!1,reversedDepthBuffer:s=!1,outputBufferType:L=W2}=e;this.isWebGLRenderer=!0;let d;if(C!==null){if(typeof WebGLRenderingContext<"u"&&C instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=C.getContextAttributes().alpha}else d=V;let A=L,p=new Set([Y4,$4,q4]),c=new Set([W2,x5,f3,x3,G4,W4]),x=new Uint32Array(4),g=new Int32Array(4),m=new w,Z=null,v=null,_=[],h=[],S=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=f5,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,T=!1,R=null,G=null,X=null,I=null;this._outputColorSpace=N2;let z=0,U=0,j=null,t1=-1,M1=null,p1=new V2,A1=new V2,X1=null,L2=new O1(0),q1=0,Q=t.width,H1=t.height,C1=1,E1=null,P1=null,w1=new V2(0,0,Q,H1),c2=new V2(0,0,Q,H1),N1=!1,t2=new d3,$1=!1,z1=!1,h2=new W1,x2=new w,b2=new V2,E2={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},s2=!1;function A2(){return j===null?C1:1}let E=C;function G2(f,P){return t.getContext(f,P)}try{let f={alpha:!0,depth:r,stencil:H,antialias:n,premultipliedAlpha:o,preserveDrawingBuffer:a,powerPreference:M,failIfMajorPerformanceCaveat:l};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"185"}`),t.addEventListener("webglcontextlost",M2,!1),t.addEventListener("webglcontextrestored",r2,!1),t.addEventListener("webglcontextcreationerror",v5,!1),E===null){let P="webgl2";if(E=G2(P,f),E===null)throw G2(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}}catch(f){throw b1("WebGLRenderer: "+f.message),f}let Q1,y,u,B,D,W,i1,V1,q,K,n1,S1,L1,o1,y1,T1,B1,O,r1,Y,a1,c1,e1;function v1(){Q1=new BV(E),Q1.init(),a1=new So(E,Q1),y=new _V(E,Q1,e,a1),u=new xo(E,Q1),y.reversedDepthBuffer&&s&&u.buffers.depth.setReversed(!0),G=E.createFramebuffer(),X=E.createFramebuffer(),I=E.createFramebuffer(),B=new FV(E),D=new no,W=new vo(E,Q1,u,D,y,a1,B),i1=new PV(b),V1=new zi(E),c1=new ZV(E,V1),q=new IV(E,V1,B,c1),K=new NV(E,q,V1,c1,B),O=new DV(E,y,W),y1=new bV(D),n1=new Vo(b,i1,Q1,y,c1,y1),S1=new _o(b,D),L1=new ao,o1=new po(Q1),B1=new gV(b,i1,u,K,d,o),T1=new fo(b,K,y),e1=new bo(E,B,y,u),r1=new yV(E,Q1,B),Y=new kV(E,Q1,B),B.programs=n1.programs,b.capabilities=y,b.extensions=Q1,b.properties=D,b.renderLists=L1,b.shadowMap=T1,b.state=u,b.info=B}v1(),A!==W2&&(S=new zV(A,t.width,t.height,n,r,H));let m1=new d8(b,E);this.xr=m1,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){let f=Q1.get("WEBGL_lose_context");f&&f.loseContext()},this.forceContextRestore=function(){let f=Q1.get("WEBGL_lose_context");f&&f.restoreContext()},this.getPixelRatio=function(){return C1},this.setPixelRatio=function(f){f!==void 0&&(C1=f,this.setSize(Q,H1,!1))},this.getSize=function(f){return f.set(Q,H1)},this.setSize=function(f,P,N=!0){if(m1.isPresenting){_1("WebGLRenderer: Can't change size while VR device is presenting.");return}Q=f,H1=P,t.width=Math.floor(f*C1),t.height=Math.floor(P*C1),N===!0&&(t.style.width=f+"px",t.style.height=P+"px"),S!==null&&S.setSize(t.width,t.height),this.setViewport(0,0,f,P)},this.getDrawingBufferSize=function(f){return f.set(Q*C1,H1*C1).floor()},this.setDrawingBufferSize=function(f,P,N){Q=f,H1=P,C1=N,t.width=Math.floor(f*N),t.height=Math.floor(P*N),this.setViewport(0,0,f,P)},this.setEffects=function(f){if(A===W2){b1("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(f){for(let P=0;P<f.length;P++)if(f[P].isOutputPass===!0){_1("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}S.setEffects(f||[])},this.getCurrentViewport=function(f){return f.copy(p1)},this.getViewport=function(f){return f.copy(w1)},this.setViewport=function(f,P,N,k){f.isVector4?w1.set(f.x,f.y,f.z,f.w):w1.set(f,P,N,k),u.viewport(p1.copy(w1).multiplyScalar(C1).round())},this.getScissor=function(f){return f.copy(c2)},this.setScissor=function(f,P,N,k){f.isVector4?c2.set(f.x,f.y,f.z,f.w):c2.set(f,P,N,k),u.scissor(A1.copy(c2).multiplyScalar(C1).round())},this.getScissorTest=function(){return N1},this.setScissorTest=function(f){u.setScissorTest(N1=f)},this.setOpaqueSort=function(f){E1=f},this.setTransparentSort=function(f){P1=f},this.getClearColor=function(f){return f.copy(B1.getClearColor())},this.setClearColor=function(){B1.setClearColor(...arguments)},this.getClearAlpha=function(){return B1.getClearAlpha()},this.setClearAlpha=function(){B1.setClearAlpha(...arguments)},this.clear=function(f=!0,P=!0,N=!0){let k=0;if(f){let F=!1;if(j!==null){let d1=j.texture.format;F=p.has(d1)}if(F){let d1=j.texture.type,h1=c.has(d1),l1=B1.getClearColor(),f1=B1.getClearAlpha(),g1=l1.r,I1=l1.g,F1=l1.b;h1?(x[0]=g1,x[1]=I1,x[2]=F1,x[3]=f1,E.clearBufferuiv(E.COLOR,0,x)):(g[0]=g1,g[1]=I1,g[2]=F1,g[3]=f1,E.clearBufferiv(E.COLOR,0,g))}else k|=E.COLOR_BUFFER_BIT}P&&(k|=E.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),N&&(k|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&E.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(f){f.setRenderer(this),R=f},this.dispose=function(){t.removeEventListener("webglcontextlost",M2,!1),t.removeEventListener("webglcontextrestored",r2,!1),t.removeEventListener("webglcontextcreationerror",v5,!1),B1.dispose(),L1.dispose(),o1.dispose(),D.dispose(),i1.dispose(),K.dispose(),c1.dispose(),e1.dispose(),n1.dispose(),m1.dispose(),m1.removeEventListener("sessionstart",E8),m1.removeEventListener("sessionend",R8),x0.stop()};function M2(f){f.preventDefault(),W3("WebGLRenderer: Context Lost."),T=!0}function r2(){W3("WebGLRenderer: Context Restored."),T=!1;let f=B.autoReset,P=T1.enabled,N=T1.autoUpdate,k=T1.needsUpdate,F=T1.type;v1(),B.autoReset=f,T1.enabled=P,T1.autoUpdate=N,T1.needsUpdate=k,T1.type=F}function v5(f){b1("WebGLRenderer: A WebGL context could not be created. Reason: ",f.statusMessage)}function S5(f){let P=f.target;P.removeEventListener("dispose",S5),IC(P)}function IC(f){kC(f),D.remove(f)}function kC(f){let P=D.get(f).programs;P!==void 0&&(P.forEach(function(N){n1.releaseProgram(N)}),f.isShaderMaterial&&n1.releaseShaderCache(f))}this.renderBufferDirect=function(f,P,N,k,F,d1){P===null&&(P=E2);let h1=F.isMesh&&F.matrixWorld.determinantAffine()<0,l1=NC(f,P,N,k,F);u.setMaterial(k,h1);let f1=N.index,g1=1;if(k.wireframe===!0){if(f1=q.getWireframeAttribute(N),f1===void 0)return;g1=2}let I1=N.drawRange,F1=N.attributes.position,Z1=I1.start*g1,j1=(I1.start+I1.count)*g1;d1!==null&&(Z1=Math.max(Z1,d1.start*g1),j1=Math.min(j1,(d1.start+d1.count)*g1)),f1!==null?(Z1=Math.max(Z1,0),j1=Math.min(j1,f1.count)):F1!=null&&(Z1=Math.max(Z1,0),j1=Math.min(j1,F1.count));let p2=j1-Z1;if(p2<0||p2===1/0)return;c1.setup(F,k,l1,N,f1);let l2,C2=r1;if(f1!==null&&(l2=V1.get(f1),C2=Y,C2.setIndex(l2)),F.isMesh)k.wireframe===!0?(u.setLineWidth(k.wireframeLinewidth*A2()),C2.setMode(E.LINES)):C2.setMode(E.TRIANGLES);else if(F.isLine){let R2=k.linewidth;R2===void 0&&(R2=1),u.setLineWidth(R2*A2()),F.isLineSegments?C2.setMode(E.LINES):F.isLineLoop?C2.setMode(E.LINE_LOOP):C2.setMode(E.LINE_STRIP)}else F.isPoints?C2.setMode(E.POINTS):F.isSprite&&C2.setMode(E.TRIANGLES);if(F.isBatchedMesh)if(Q1.get("WEBGL_multi_draw"))C2.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let R2=F._multiDrawStarts,u1=F._multiDrawCounts,$2=F._multiDrawCount,G1=f1?V1.get(f1).bytesPerElement:1,C5=D.get(k).currentProgram.getUniforms();for(let g5=0;g5<$2;g5++)C5.setValue(E,"_gl_DrawID",g5),C2.render(R2[g5]/G1,u1[g5])}else if(F.isInstancedMesh)C2.renderInstances(Z1,p2,F.count);else if(N.isInstancedBufferGeometry){let R2=N._maxInstanceCount!==void 0?N._maxInstanceCount:1/0,u1=Math.min(N.instanceCount,R2);C2.renderInstances(Z1,p2,u1)}else C2.render(Z1,p2)};function O8(f,P,N){f.transparent===!0&&f.side===n5&&f.forceSinglePass===!1?(f.side=z2,f.needsUpdate=!0,R7(f,P,N),f.side=U5,f.needsUpdate=!0,R7(f,P,N),f.side=n5):R7(f,P,N)}this.compile=function(f,P,N=null){N===null&&(N=f),v=o1.get(N),v.init(P),h.push(v),N.traverseVisible(function(F){F.isLight&&F.layers.test(P.layers)&&(v.pushLight(F),F.castShadow&&v.pushShadow(F))}),f!==N&&f.traverseVisible(function(F){F.isLight&&F.layers.test(P.layers)&&(v.pushLight(F),F.castShadow&&v.pushShadow(F))}),v.setupLights();let k=new Set;return f.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let d1=F.material;if(d1)if(Array.isArray(d1))for(let h1=0;h1<d1.length;h1++){let l1=d1[h1];O8(l1,N,F),k.add(l1)}else O8(d1,N,F),k.add(d1)}),v=h.pop(),k},this.compileAsync=function(f,P,N=null){let k=this.compile(f,P,N);return new Promise(F=>{function d1(){if(k.forEach(function(h1){D.get(h1).currentProgram.isReady()&&k.delete(h1)}),k.size===0){F(f);return}setTimeout(d1,10)}Q1.get("KHR_parallel_shader_compile")!==null?d1():setTimeout(d1,10)})};let $9=null;function FC(f){$9&&$9(f)}function E8(){x0.stop()}function R8(){x0.start()}let x0=new St;x0.setAnimationLoop(FC),typeof self<"u"&&x0.setContext(self),this.setAnimationLoop=function(f){$9=f,m1.setAnimationLoop(f),f===null?x0.stop():x0.start()},m1.addEventListener("sessionstart",E8),m1.addEventListener("sessionend",R8),this.render=function(f,P){if(P!==void 0&&P.isCamera!==!0){b1("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;R!==null&&R.renderStart(f,P);let N=m1.enabled===!0&&m1.isPresenting===!0,k=S!==null&&(j===null||N)&&S.begin(b,j);if(f.matrixWorldAutoUpdate===!0&&f.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),m1.enabled===!0&&m1.isPresenting===!0&&(S===null||S.isCompositing()===!1)&&(m1.cameraAutoUpdate===!0&&m1.updateCamera(P),P=m1.getCamera()),f.isScene===!0&&f.onBeforeRender(b,f,P,j),v=o1.get(f,h.length),v.init(P),v.state.textureUnits=W.getTextureUnits(),h.push(v),h2.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),t2.setFromProjectionMatrix(h2,h5,P.reversedDepth),z1=this.localClippingEnabled,$1=y1.init(this.clippingPlanes,z1),Z=L1.get(f,_.length),Z.init(),_.push(Z),m1.enabled===!0&&m1.isPresenting===!0){let h1=b.xr.getDepthSensingMesh();h1!==null&&Y9(h1,P,-1/0,b.sortObjects)}Y9(f,P,0,b.sortObjects),Z.finish(),b.sortObjects===!0&&Z.sort(E1,P1,P.reversedDepth),s2=m1.enabled===!1||m1.isPresenting===!1||m1.hasDepthSensing()===!1,s2&&B1.addToRenderList(Z,f),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),$1===!0&&y1.beginShadows();let F=v.state.shadowsArray;if(T1.render(F,f,P),$1===!0&&y1.endShadows(),(k&&S.hasRenderPass())===!1){let h1=Z.opaque,l1=Z.transmissive;if(v.setupLights(),P.isArrayCamera){let f1=P.cameras;if(l1.length>0)for(let g1=0,I1=f1.length;g1<I1;g1++){let F1=f1[g1];B8(h1,l1,f,F1)}s2&&B1.render(f);for(let g1=0,I1=f1.length;g1<I1;g1++){let F1=f1[g1];P8(Z,f,F1,F1.viewport)}}else l1.length>0&&B8(h1,l1,f,P),s2&&B1.render(f),P8(Z,f,P)}j!==null&&U===0&&(W.updateMultisampleRenderTarget(j),W.updateRenderTargetMipmap(j)),k&&S.end(b),f.isScene===!0&&f.onAfterRender(b,f,P),c1.resetDefaultState(),t1=-1,M1=null,h.pop(),h.length>0?(v=h[h.length-1],W.setTextureUnits(v.state.textureUnits),$1===!0&&y1.setGlobalState(b.clippingPlanes,v.state.camera)):v=null,_.pop(),_.length>0?Z=_[_.length-1]:Z=null,R!==null&&R.renderEnd()};function Y9(f,P,N,k){if(f.visible===!1)return;if(f.layers.test(P.layers)){if(f.isGroup)N=f.renderOrder;else if(f.isLOD)f.autoUpdate===!0&&f.update(P);else if(f.isLightProbeGrid)v.pushLightProbeGrid(f);else if(f.isLight)v.pushLight(f),f.castShadow&&v.pushShadow(f);else if(f.isSprite){if(!f.frustumCulled||t2.intersectsSprite(f)){k&&b2.setFromMatrixPosition(f.matrixWorld).applyMatrix4(h2);let h1=K.update(f),l1=f.material;l1.visible&&Z.push(f,h1,l1,N,b2.z,null)}}else if((f.isMesh||f.isLine||f.isPoints)&&(!f.frustumCulled||t2.intersectsObject(f))){let h1=K.update(f),l1=f.material;if(k&&(f.boundingSphere!==void 0?(f.boundingSphere===null&&f.computeBoundingSphere(),b2.copy(f.boundingSphere.center)):(h1.boundingSphere===null&&h1.computeBoundingSphere(),b2.copy(h1.boundingSphere.center)),b2.applyMatrix4(f.matrixWorld).applyMatrix4(h2)),Array.isArray(l1)){let f1=h1.groups;for(let g1=0,I1=f1.length;g1<I1;g1++){let F1=f1[g1],Z1=l1[F1.materialIndex];Z1&&Z1.visible&&Z.push(f,h1,Z1,N,b2.z,F1)}}else l1.visible&&Z.push(f,h1,l1,N,b2.z,null)}}let d1=f.children;for(let h1=0,l1=d1.length;h1<l1;h1++)Y9(d1[h1],P,N,k)}function P8(f,P,N,k){let{opaque:F,transmissive:d1,transparent:h1}=f;v.setupLightsView(N),$1===!0&&y1.setGlobalState(b.clippingPlanes,N),k&&u.viewport(p1.copy(k)),F.length>0&&E7(F,P,N),d1.length>0&&E7(d1,P,N),h1.length>0&&E7(h1,P,N),u.buffers.depth.setTest(!0),u.buffers.depth.setMask(!0),u.buffers.color.setMask(!0),u.setPolygonOffset(!1)}function B8(f,P,N,k){if((N.isScene===!0?N.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[k.id]===void 0){let Z1=Q1.has("EXT_color_buffer_half_float")||Q1.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[k.id]=new J2(1,1,{generateMipmaps:!0,type:Z1?T5:W2,minFilter:d0,samples:Math.max(4,y.samples),stencilBuffer:H,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:U1.workingColorSpace})}let d1=v.state.transmissionRenderTarget[k.id],h1=k.viewport||p1;d1.setSize(h1.z*b.transmissionResolutionScale,h1.w*b.transmissionResolutionScale);let l1=b.getRenderTarget(),f1=b.getActiveCubeFace(),g1=b.getActiveMipmapLevel();b.setRenderTarget(d1),b.getClearColor(L2),q1=b.getClearAlpha(),q1<1&&b.setClearColor(16777215,.5),b.clear(),s2&&B1.render(N);let I1=b.toneMapping;b.toneMapping=f5;let F1=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),v.setupLightsView(k),$1===!0&&y1.setGlobalState(b.clippingPlanes,k),E7(f,N,k),W.updateMultisampleRenderTarget(d1),W.updateRenderTargetMipmap(d1),Q1.has("WEBGL_multisampled_render_to_texture")===!1){let Z1=!1;for(let j1=0,p2=P.length;j1<p2;j1++){let l2=P[j1],{object:C2,geometry:R2,material:u1,group:$2}=l2;if(u1.side===n5&&C2.layers.test(k.layers)){let G1=u1.side;u1.side=z2,u1.needsUpdate=!0,I8(C2,N,k,R2,u1,$2),u1.side=G1,u1.needsUpdate=!0,Z1=!0}}Z1===!0&&(W.updateMultisampleRenderTarget(d1),W.updateRenderTargetMipmap(d1))}b.setRenderTarget(l1,f1,g1),b.setClearColor(L2,q1),F1!==void 0&&(k.viewport=F1),b.toneMapping=I1}function E7(f,P,N){let k=P.isScene===!0?P.overrideMaterial:null;for(let F=0,d1=f.length;F<d1;F++){let h1=f[F],{object:l1,geometry:f1,group:g1}=h1,I1=h1.material;I1.allowOverride===!0&&k!==null&&(I1=k),l1.layers.test(N.layers)&&I8(l1,P,N,f1,I1,g1)}}function I8(f,P,N,k,F,d1){f.onBeforeRender(b,P,N,k,F,d1),f.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,f.matrixWorld),f.normalMatrix.getNormalMatrix(f.modelViewMatrix),F.onBeforeRender(b,P,N,k,f,d1),F.transparent===!0&&F.side===n5&&F.forceSinglePass===!1?(F.side=z2,F.needsUpdate=!0,b.renderBufferDirect(N,P,k,F,f,d1),F.side=U5,F.needsUpdate=!0,b.renderBufferDirect(N,P,k,F,f,d1),F.side=n5):b.renderBufferDirect(N,P,k,F,f,d1),f.onAfterRender(b,P,N,k,F,d1)}function R7(f,P,N){P.isScene!==!0&&(P=E2);let k=D.get(f),F=v.state.lights,d1=v.state.shadowsArray,h1=F.state.version,l1=n1.getParameters(f,F.state,d1,P,N,v.state.lightProbeGridArray),f1=n1.getProgramCacheKey(l1),g1=k.programs;k.environment=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?P.environment:null,k.fog=P.fog;let I1=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap;k.envMap=i1.get(f.envMap||k.environment,I1),k.envMapRotation=k.environment!==null&&f.envMap===null?P.environmentRotation:f.envMapRotation,g1===void 0&&(f.addEventListener("dispose",S5),g1=new Map,k.programs=g1);let F1=g1.get(f1);if(F1!==void 0){if(k.currentProgram===F1&&k.lightsStateVersion===h1)return F8(f,l1),F1}else l1.uniforms=n1.getUniforms(f),R!==null&&f.isNodeMaterial&&R.build(f,N,l1),f.onBeforeCompile(l1,b),F1=n1.acquireProgram(l1,f1),g1.set(f1,F1),k.uniforms=l1.uniforms;let Z1=k.uniforms;return(!f.isShaderMaterial&&!f.isRawShaderMaterial||f.clipping===!0)&&(Z1.clippingPlanes=y1.uniform),F8(f,l1),k.needsLights=zC(f),k.lightsStateVersion=h1,k.needsLights&&(Z1.ambientLightColor.value=F.state.ambient,Z1.lightProbe.value=F.state.probe,Z1.directionalLights.value=F.state.directional,Z1.directionalLightShadows.value=F.state.directionalShadow,Z1.spotLights.value=F.state.spot,Z1.spotLightShadows.value=F.state.spotShadow,Z1.rectAreaLights.value=F.state.rectArea,Z1.ltc_1.value=F.state.rectAreaLTC1,Z1.ltc_2.value=F.state.rectAreaLTC2,Z1.pointLights.value=F.state.point,Z1.pointLightShadows.value=F.state.pointShadow,Z1.hemisphereLights.value=F.state.hemi,Z1.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Z1.spotLightMatrix.value=F.state.spotLightMatrix,Z1.spotLightMap.value=F.state.spotLightMap,Z1.pointShadowMatrix.value=F.state.pointShadowMatrix),k.lightProbeGrid=v.state.lightProbeGridArray.length>0,k.currentProgram=F1,k.uniformsList=null,F1}function k8(f){if(f.uniformsList===null){let P=f.currentProgram.getUniforms();f.uniformsList=S3.seqWithValue(P.seq,f.uniforms)}return f.uniformsList}function F8(f,P){let N=D.get(f);N.outputColorSpace=P.outputColorSpace,N.batching=P.batching,N.batchingColor=P.batchingColor,N.instancing=P.instancing,N.instancingColor=P.instancingColor,N.instancingMorph=P.instancingMorph,N.skinning=P.skinning,N.morphTargets=P.morphTargets,N.morphNormals=P.morphNormals,N.morphColors=P.morphColors,N.morphTargetsCount=P.morphTargetsCount,N.numClippingPlanes=P.numClippingPlanes,N.numIntersection=P.numClipIntersection,N.vertexAlphas=P.vertexAlphas,N.vertexTangents=P.vertexTangents,N.toneMapping=P.toneMapping}function DC(f,P){if(f.length===0)return null;if(f.length===1)return f[0].texture!==null?f[0]:null;m.setFromMatrixPosition(P.matrixWorld);for(let N=0,k=f.length;N<k;N++){let F=f[N];if(F.texture!==null&&F.boundingBox.containsPoint(m))return F}return null}function NC(f,P,N,k,F){P.isScene!==!0&&(P=E2),W.resetTextureUnits();let d1=P.fog,h1=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?P.environment:null,l1=j===null?b.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:U1.workingColorSpace,f1=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,g1=i1.get(k.envMap||h1,f1),I1=k.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,F1=!!N.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Z1=!!N.morphAttributes.position,j1=!!N.morphAttributes.normal,p2=!!N.morphAttributes.color,l2=f5;k.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(l2=b.toneMapping);let C2=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,R2=C2!==void 0?C2.length:0,u1=D.get(k),$2=v.state.lights;if($1===!0&&(z1===!0||f!==M1)){let H2=f===M1&&k.id===t1;y1.setState(k,f,H2)}let G1=!1;k.version===u1.__version?(u1.needsLights&&u1.lightsStateVersion!==$2.state.version||u1.outputColorSpace!==l1||F.isBatchedMesh&&u1.batching===!1||!F.isBatchedMesh&&u1.batching===!0||F.isBatchedMesh&&u1.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&u1.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&u1.instancing===!1||!F.isInstancedMesh&&u1.instancing===!0||F.isSkinnedMesh&&u1.skinning===!1||!F.isSkinnedMesh&&u1.skinning===!0||F.isInstancedMesh&&u1.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&u1.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&u1.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&u1.instancingMorph===!1&&F.morphTexture!==null||u1.envMap!==g1||k.fog===!0&&u1.fog!==d1||u1.numClippingPlanes!==void 0&&(u1.numClippingPlanes!==y1.numPlanes||u1.numIntersection!==y1.numIntersection)||u1.vertexAlphas!==I1||u1.vertexTangents!==F1||u1.morphTargets!==Z1||u1.morphNormals!==j1||u1.morphColors!==p2||u1.toneMapping!==l2||u1.morphTargetsCount!==R2||!!u1.lightProbeGrid!=v.state.lightProbeGridArray.length>0)&&(G1=!0):(G1=!0,u1.__version=k.version);let C5=u1.currentProgram;G1===!0&&(C5=R7(k,P,F),R&&k.isNodeMaterial&&R.onUpdateProgram(k,C5,u1));let g5=!1,K5=!1,k0=!1,i2=C5.getUniforms(),u2=u1.uniforms;if(u.useProgram(C5.program)&&(g5=!0,K5=!0,k0=!0),k.id!==t1&&(t1=k.id,K5=!0),u1.needsLights){let H2=DC(v.state.lightProbeGridArray,F);u1.lightProbeGrid!==H2&&(u1.lightProbeGrid=H2,K5=!0)}if(g5||M1!==f){u.buffers.depth.getReversed()&&f.reversedDepth!==!0&&(f._reversedDepth=!0,f.updateProjectionMatrix()),i2.setValue(E,"projectionMatrix",f.projectionMatrix),i2.setValue(E,"viewMatrix",f.matrixWorldInverse);let J5=i2.map.cameraPosition;J5!==void 0&&J5.setValue(E,x2.setFromMatrixPosition(f.matrixWorld)),y.logarithmicDepthBuffer&&i2.setValue(E,"logDepthBufFC",2/(Math.log(f.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&i2.setValue(E,"isOrthographic",f.isOrthographicCamera===!0),M1!==f&&(M1=f,K5=!0,k0=!0)}if(u1.needsLights&&($2.state.directionalShadowMap.length>0&&i2.setValue(E,"directionalShadowMap",$2.state.directionalShadowMap,W),$2.state.spotShadowMap.length>0&&i2.setValue(E,"spotShadowMap",$2.state.spotShadowMap,W),$2.state.pointShadowMap.length>0&&i2.setValue(E,"pointShadowMap",$2.state.pointShadowMap,W)),F.isSkinnedMesh){i2.setOptional(E,F,"bindMatrix"),i2.setOptional(E,F,"bindMatrixInverse");let H2=F.skeleton;H2&&(H2.boneTexture===null&&H2.computeBoneTexture(),i2.setValue(E,"boneTexture",H2.boneTexture,W))}F.isBatchedMesh&&(i2.setOptional(E,F,"batchingTexture"),i2.setValue(E,"batchingTexture",F._matricesTexture,W),i2.setOptional(E,F,"batchingIdTexture"),i2.setValue(E,"batchingIdTexture",F._indirectTexture,W),i2.setOptional(E,F,"batchingColorTexture"),F._colorsTexture!==null&&i2.setValue(E,"batchingColorTexture",F._colorsTexture,W));let Q5=N.morphAttributes;if((Q5.position!==void 0||Q5.normal!==void 0||Q5.color!==void 0)&&O.update(F,N,C5),(K5||u1.receiveShadow!==F.receiveShadow)&&(u1.receiveShadow=F.receiveShadow,i2.setValue(E,"receiveShadow",F.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&P.environment!==null&&(u2.envMapIntensity.value=P.environmentIntensity),u2.dfgLUT!==void 0&&(u2.dfgLUT.value=To()),K5){if(i2.setValue(E,"toneMappingExposure",b.toneMappingExposure),u1.needsLights&&UC(u2,k0),d1&&k.fog===!0&&S1.refreshFogUniforms(u2,d1),S1.refreshMaterialUniforms(u2,k,C1,H1,v.state.transmissionRenderTarget[f.id]),u1.needsLights&&u1.lightProbeGrid){let H2=u1.lightProbeGrid;u2.probesSH.value=H2.texture,u2.probesMin.value.copy(H2.boundingBox.min),u2.probesMax.value.copy(H2.boundingBox.max),u2.probesResolution.value.copy(H2.resolution)}S3.upload(E,k8(u1),u2,W)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(S3.upload(E,k8(u1),u2,W),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&i2.setValue(E,"center",F.center),i2.setValue(E,"modelViewMatrix",F.modelViewMatrix),i2.setValue(E,"normalMatrix",F.normalMatrix),i2.setValue(E,"modelMatrix",F.matrixWorld),k.uniformsGroups!==void 0){let H2=k.uniformsGroups;for(let J5=0,F0=H2.length;J5<F0;J5++){let D8=H2[J5];e1.update(D8,C5),e1.bind(D8,C5)}}return C5}function UC(f,P){f.ambientLightColor.needsUpdate=P,f.lightProbe.needsUpdate=P,f.directionalLights.needsUpdate=P,f.directionalLightShadows.needsUpdate=P,f.pointLights.needsUpdate=P,f.pointLightShadows.needsUpdate=P,f.spotLights.needsUpdate=P,f.spotLightShadows.needsUpdate=P,f.rectAreaLights.needsUpdate=P,f.hemisphereLights.needsUpdate=P}function zC(f){return f.isMeshLambertMaterial||f.isMeshToonMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isShadowMaterial||f.isShaderMaterial&&f.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(f,P,N){let k=D.get(f);k.__autoAllocateDepthBuffer=f.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),D.get(f.texture).__webglTexture=P,D.get(f.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:N,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(f,P){let N=D.get(f);N.__webglFramebuffer=P,N.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(f,P=0,N=0){j=f,z=P,U=N;let k=null,F=!1,d1=!1;if(f){let l1=D.get(f);if(l1.__useDefaultFramebuffer!==void 0){u.bindFramebuffer(E.FRAMEBUFFER,l1.__webglFramebuffer),p1.copy(f.viewport),A1.copy(f.scissor),X1=f.scissorTest,u.viewport(p1),u.scissor(A1),u.setScissorTest(X1),t1=-1;return}else if(l1.__webglFramebuffer===void 0)W.setupRenderTarget(f);else if(l1.__hasExternalTextures)W.rebindTextures(f,D.get(f.texture).__webglTexture,D.get(f.depthTexture).__webglTexture);else if(f.depthBuffer){let I1=f.depthTexture;if(l1.__boundDepthTexture!==I1){if(I1!==null&&D.has(I1)&&(f.width!==I1.image.width||f.height!==I1.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");W.setupDepthRenderbuffer(f)}}let f1=f.texture;(f1.isData3DTexture||f1.isDataArrayTexture||f1.isCompressedArrayTexture)&&(d1=!0);let g1=D.get(f).__webglFramebuffer;f.isWebGLCubeRenderTarget?(Array.isArray(g1[P])?k=g1[P][N]:k=g1[P],F=!0):f.samples>0&&W.useMultisampledRTT(f)===!1?k=D.get(f).__webglMultisampledFramebuffer:Array.isArray(g1)?k=g1[N]:k=g1,p1.copy(f.viewport),A1.copy(f.scissor),X1=f.scissorTest}else p1.copy(w1).multiplyScalar(C1).floor(),A1.copy(c2).multiplyScalar(C1).floor(),X1=N1;if(N!==0&&(k=G),u.bindFramebuffer(E.FRAMEBUFFER,k)&&u.drawBuffers(f,k),u.viewport(p1),u.scissor(A1),u.setScissorTest(X1),F){let l1=D.get(f.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+P,l1.__webglTexture,N)}else if(d1){let l1=P;for(let f1=0;f1<f.textures.length;f1++){let g1=D.get(f.textures[f1]);E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0+f1,g1.__webglTexture,N,l1)}}else if(f!==null&&N!==0){let l1=D.get(f.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,l1.__webglTexture,N)}t1=-1},this.readRenderTargetPixels=function(f,P,N,k,F,d1,h1,l1=0){if(!(f&&f.isWebGLRenderTarget)){b1("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let f1=D.get(f).__webglFramebuffer;if(f.isWebGLCubeRenderTarget&&h1!==void 0&&(f1=f1[h1]),f1){u.bindFramebuffer(E.FRAMEBUFFER,f1);try{let g1=f.textures[l1],I1=g1.format,F1=g1.type;if(f.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+l1),!y.textureFormatReadable(I1)){b1("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!y.textureTypeReadable(F1)){b1("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=f.width-k&&N>=0&&N<=f.height-F&&E.readPixels(P,N,k,F,a1.convert(I1),a1.convert(F1),d1)}finally{let g1=j!==null?D.get(j).__webglFramebuffer:null;u.bindFramebuffer(E.FRAMEBUFFER,g1)}}},this.readRenderTargetPixelsAsync=async function(f,P,N,k,F,d1,h1,l1=0){if(!(f&&f.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let f1=D.get(f).__webglFramebuffer;if(f.isWebGLCubeRenderTarget&&h1!==void 0&&(f1=f1[h1]),f1)if(P>=0&&P<=f.width-k&&N>=0&&N<=f.height-F){u.bindFramebuffer(E.FRAMEBUFFER,f1);let g1=f.textures[l1],I1=g1.format,F1=g1.type;if(f.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+l1),!y.textureFormatReadable(I1))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!y.textureTypeReadable(F1))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Z1=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,Z1),E.bufferData(E.PIXEL_PACK_BUFFER,d1.byteLength,E.STREAM_READ),E.readPixels(P,N,k,F,a1.convert(I1),a1.convert(F1),0);let j1=j!==null?D.get(j).__webglFramebuffer:null;u.bindFramebuffer(E.FRAMEBUFFER,j1);let p2=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await Ke(E,p2,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,Z1),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,d1),E.deleteBuffer(Z1),E.deleteSync(p2),d1}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(f,P=null,N=0){let k=Math.pow(2,-N),F=Math.floor(f.image.width*k),d1=Math.floor(f.image.height*k),h1=P!==null?P.x:0,l1=P!==null?P.y:0;W.setTexture2D(f,0),E.copyTexSubImage2D(E.TEXTURE_2D,N,0,0,h1,l1,F,d1),u.unbindTexture()},this.copyTextureToTexture=function(f,P,N=null,k=null,F=0,d1=0){let h1,l1,f1,g1,I1,F1,Z1,j1,p2,l2=f.isCompressedTexture?f.mipmaps[d1]:f.image;if(N!==null)h1=N.max.x-N.min.x,l1=N.max.y-N.min.y,f1=N.isBox3?N.max.z-N.min.z:1,g1=N.min.x,I1=N.min.y,F1=N.isBox3?N.min.z:0;else{let u2=Math.pow(2,-F);h1=Math.floor(l2.width*u2),l1=Math.floor(l2.height*u2),f.isDataArrayTexture?f1=l2.depth:f.isData3DTexture?f1=Math.floor(l2.depth*u2):f1=1,g1=0,I1=0,F1=0}k!==null?(Z1=k.x,j1=k.y,p2=k.z):(Z1=0,j1=0,p2=0);let C2=a1.convert(P.format),R2=a1.convert(P.type),u1;P.isData3DTexture?(W.setTexture3D(P,0),u1=E.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(W.setTexture2DArray(P,0),u1=E.TEXTURE_2D_ARRAY):(W.setTexture2D(P,0),u1=E.TEXTURE_2D),u.activeTexture(E.TEXTURE0),u.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,P.flipY),u.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),u.pixelStorei(E.UNPACK_ALIGNMENT,P.unpackAlignment);let $2=u.getParameter(E.UNPACK_ROW_LENGTH),G1=u.getParameter(E.UNPACK_IMAGE_HEIGHT),C5=u.getParameter(E.UNPACK_SKIP_PIXELS),g5=u.getParameter(E.UNPACK_SKIP_ROWS),K5=u.getParameter(E.UNPACK_SKIP_IMAGES);u.pixelStorei(E.UNPACK_ROW_LENGTH,l2.width),u.pixelStorei(E.UNPACK_IMAGE_HEIGHT,l2.height),u.pixelStorei(E.UNPACK_SKIP_PIXELS,g1),u.pixelStorei(E.UNPACK_SKIP_ROWS,I1),u.pixelStorei(E.UNPACK_SKIP_IMAGES,F1);let k0=f.isDataArrayTexture||f.isData3DTexture,i2=P.isDataArrayTexture||P.isData3DTexture;if(f.isDepthTexture){let u2=D.get(f),Q5=D.get(P),H2=D.get(u2.__renderTarget),J5=D.get(Q5.__renderTarget);u.bindFramebuffer(E.READ_FRAMEBUFFER,H2.__webglFramebuffer),u.bindFramebuffer(E.DRAW_FRAMEBUFFER,J5.__webglFramebuffer);for(let F0=0;F0<f1;F0++)k0&&(E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,D.get(f).__webglTexture,F,F1+F0),E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,D.get(P).__webglTexture,d1,p2+F0)),E.blitFramebuffer(g1,I1,h1,l1,Z1,j1,h1,l1,E.DEPTH_BUFFER_BIT,E.NEAREST);u.bindFramebuffer(E.READ_FRAMEBUFFER,null),u.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else if(F!==0||f.isRenderTargetTexture||D.has(f)){let u2=D.get(f),Q5=D.get(P);u.bindFramebuffer(E.READ_FRAMEBUFFER,X),u.bindFramebuffer(E.DRAW_FRAMEBUFFER,I);for(let H2=0;H2<f1;H2++)k0?E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,u2.__webglTexture,F,F1+H2):E.framebufferTexture2D(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,u2.__webglTexture,F),i2?E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,Q5.__webglTexture,d1,p2+H2):E.framebufferTexture2D(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Q5.__webglTexture,d1),F!==0?E.blitFramebuffer(g1,I1,h1,l1,Z1,j1,h1,l1,E.COLOR_BUFFER_BIT,E.NEAREST):i2?E.copyTexSubImage3D(u1,d1,Z1,j1,p2+H2,g1,I1,h1,l1):E.copyTexSubImage2D(u1,d1,Z1,j1,g1,I1,h1,l1);u.bindFramebuffer(E.READ_FRAMEBUFFER,null),u.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else i2?f.isDataTexture||f.isData3DTexture?E.texSubImage3D(u1,d1,Z1,j1,p2,h1,l1,f1,C2,R2,l2.data):P.isCompressedArrayTexture?E.compressedTexSubImage3D(u1,d1,Z1,j1,p2,h1,l1,f1,C2,l2.data):E.texSubImage3D(u1,d1,Z1,j1,p2,h1,l1,f1,C2,R2,l2):f.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,d1,Z1,j1,h1,l1,C2,R2,l2.data):f.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,d1,Z1,j1,l2.width,l2.height,C2,l2.data):E.texSubImage2D(E.TEXTURE_2D,d1,Z1,j1,h1,l1,C2,R2,l2);u.pixelStorei(E.UNPACK_ROW_LENGTH,$2),u.pixelStorei(E.UNPACK_IMAGE_HEIGHT,G1),u.pixelStorei(E.UNPACK_SKIP_PIXELS,C5),u.pixelStorei(E.UNPACK_SKIP_ROWS,g5),u.pixelStorei(E.UNPACK_SKIP_IMAGES,K5),d1===0&&P.generateMipmaps&&E.generateMipmap(u1),u.unbindTexture()},this.initRenderTarget=function(f){D.get(f).__webglFramebuffer===void 0&&W.setupRenderTarget(f)},this.initTexture=function(f){f.isCubeTexture?W.setTextureCube(f,0):f.isData3DTexture?W.setTexture3D(f,0):f.isDataArrayTexture||f.isCompressedArrayTexture?W.setTexture2DArray(f,0):W.setTexture2D(f,0),u.unbindTexture()},this.resetState=function(){z=0,U=0,j=null,u.reset(),c1.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return h5}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=U1._getDrawingBufferColorSpace(e),t.unpackColorSpace=U1._getUnpackColorSpace()}};var Ot={type:"change"},p8={type:"start"},Rt={type:"end"},B9=new V0,Et=new r5,Oo=Math.cos(70*Y6.DEG2RAD),y2=new w,X2=2*Math.PI,e2={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},c8=1e-6,I9=class extends s7{constructor(e,t=null){super(e,t),this.state=e2.NONE,this.target=new w,this.cursor=new w,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:s0.ROTATE,MIDDLE:s0.DOLLY,RIGHT:s0.PAN},this.touches={ONE:M0.ROTATE,TWO:M0.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new w,this._lastQuaternion=new Q2,this._lastTargetPosition=new w,this._quat=new Q2().setFromUnitVectors(e.up,new w(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new h3,this._sphericalDelta=new h3,this._scale=1,this._panOffset=new w,this._rotateStart=new x1,this._rotateEnd=new x1,this._rotateDelta=new x1,this._panStart=new x1,this._panEnd=new x1,this._panDelta=new x1,this._dollyStart=new x1,this._dollyEnd=new x1,this._dollyDelta=new x1,this._dollyDirection=new w,this._mouse=new x1,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Ro.bind(this),this._onPointerDown=Eo.bind(this),this._onPointerUp=Po.bind(this),this._onContextMenu=Uo.bind(this),this._onMouseWheel=ko.bind(this),this._onKeyDown=Fo.bind(this),this._onTouchStart=Do.bind(this),this._onTouchMove=No.bind(this),this._onMouseDown=Bo.bind(this),this._onMouseMove=Io.bind(this),this._interceptControlDown=zo.bind(this),this._interceptControlUp=Go.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction=""}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Ot),this.update(),this.state=e2.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;y2.copy(t).sub(this.target),y2.applyQuaternion(this._quat),this._spherical.setFromVector3(y2),this.autoRotate&&this.state===e2.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let C=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(C)&&isFinite(r)&&(C<-Math.PI?C+=X2:C>Math.PI&&(C-=X2),r<-Math.PI?r+=X2:r>Math.PI&&(r-=X2),C<=r?this._spherical.theta=Math.max(C,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(C+r)/2?Math.max(C,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let H=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let V=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),H=V!=this._spherical.radius}if(y2.setFromSpherical(this._spherical),y2.applyQuaternion(this._quatInverse),t.copy(this.target).add(y2),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let V=null;if(this.object.isPerspectiveCamera){let n=y2.length();V=this._clampDistance(n*this._scale);let o=n-V;this.object.position.addScaledVector(this._dollyDirection,o),this.object.updateMatrixWorld(),H=!!o}else if(this.object.isOrthographicCamera){let n=new w(this._mouse.x,this._mouse.y,0);n.unproject(this.object);let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),H=o!==this.object.zoom;let a=new w(this._mouse.x,this._mouse.y,0);a.unproject(this.object),this.object.position.sub(a).add(n),this.object.updateMatrixWorld(),V=y2.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;V!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(V).add(this.object.position):(B9.origin.copy(this.object.position),B9.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(B9.direction))<Oo?this.object.lookAt(this.target):(Et.setFromNormalAndCoplanarPoint(this.object.up,this.target),B9.intersectPlane(Et,this.target))))}else if(this.object.isOrthographicCamera){let V=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),V!==this.object.zoom&&(this.object.updateProjectionMatrix(),H=!0)}return this._scale=1,this._performCursorZoom=!1,H||this._lastPosition.distanceToSquared(this.object.position)>c8||8*(1-this._lastQuaternion.dot(this.object.quaternion))>c8||this._lastTargetPosition.distanceToSquared(this.target)>c8?(this.dispatchEvent(Ot),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?X2/60*this.autoRotateSpeed*e:X2/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){y2.setFromMatrixColumn(t,0),y2.multiplyScalar(-e),this._panOffset.add(y2)}_panUp(e,t){this.screenSpacePanning===!0?y2.setFromMatrixColumn(t,1):(y2.setFromMatrixColumn(t,0),y2.crossVectors(this.object.up,y2)),y2.multiplyScalar(e),this._panOffset.add(y2)}_pan(e,t){let C=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;y2.copy(r).sub(this.target);let H=y2.length();H*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*H/C.clientHeight,this.object.matrix),this._panUp(2*t*H/C.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/C.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/C.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let C=this.domElement.getBoundingClientRect(),r=e-C.left,H=t-C.top,V=C.width,n=C.height;this._mouse.x=r/V*2-1,this._mouse.y=-(H/n)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(X2*this._rotateDelta.x/t.clientHeight),this._rotateUp(X2*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(X2*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-X2*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(X2*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-X2*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),C=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(C,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),C=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(C,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),C=e.pageX-t.x,r=e.pageY-t.y,H=Math.sqrt(C*C+r*r);this._dollyStart.set(0,H)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let C=this._getSecondPointerPosition(e),r=.5*(e.pageX+C.x),H=.5*(e.pageY+C.y);this._rotateEnd.set(r,H)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(X2*this._rotateDelta.x/t.clientHeight),this._rotateUp(X2*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),C=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(C,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),C=e.pageX-t.x,r=e.pageY-t.y,H=Math.sqrt(C*C+r*r);this._dollyEnd.set(0,H),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let V=(e.pageX+t.x)*.5,n=(e.pageY+t.y)*.5;this._updateZoomParameters(V,n)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new x1,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,C={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:C.deltaY*=16;break;case 2:C.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(C.deltaY*=10),C}};function Eo(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Ro(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Po(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Rt),this.state=e2.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Bo(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case s0.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=e2.DOLLY;break;case s0.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=e2.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=e2.ROTATE}break;case s0.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=e2.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=e2.PAN}break;default:this.state=e2.NONE}this.state!==e2.NONE&&this.dispatchEvent(p8)}function Io(i){switch(this.state){case e2.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case e2.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case e2.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function ko(i){this.enabled===!1||this.enableZoom===!1||this.state!==e2.NONE||(i.preventDefault(),this.dispatchEvent(p8),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Rt))}function Fo(i){this.enabled!==!1&&this._handleKeyDown(i)}function Do(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case M0.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=e2.TOUCH_ROTATE;break;case M0.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=e2.TOUCH_PAN;break;default:this.state=e2.NONE}break;case 2:switch(this.touches.TWO){case M0.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=e2.TOUCH_DOLLY_PAN;break;case M0.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=e2.TOUCH_DOLLY_ROTATE;break;default:this.state=e2.NONE}break;default:this.state=e2.NONE}this.state!==e2.NONE&&this.dispatchEvent(p8)}function No(i){switch(this._trackPointer(i),this.state){case e2.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case e2.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case e2.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case e2.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=e2.NONE}}function Uo(i){this.enabled!==!1&&i.preventDefault()}function zo(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Go(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function h0(i,e=!1){let t=i[0].index!==null,C=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),H={},V={},n=i[0].morphTargetsRelative,o=new f2,a=0;for(let M=0;M<i.length;++M){let l=i[M],s=0;if(t!==(l.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+M+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let L in l.attributes){if(!C.has(L))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+M+'. All geometries must have compatible attributes; make sure "'+L+'" attribute exists among all geometries, or in none of them.'),null;H[L]===void 0&&(H[L]=[]),H[L].push(l.attributes[L]),s++}if(s!==C.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+M+". Make sure all geometries have the same number of attributes."),null;if(n!==l.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+M+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let L in l.morphAttributes){if(!r.has(L))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+M+".  .morphAttributes must be consistent throughout all geometries."),null;V[L]===void 0&&(V[L]=[]),V[L].push(l.morphAttributes[L])}if(e){let L;if(t)L=l.index.count;else if(l.attributes.position!==void 0)L=l.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+M+". The geometry must have either an index or a position attribute"),null;o.addGroup(a,L,M),a+=L}}if(t){let M=0,l=[];for(let s=0;s<i.length;++s){let L=i[s].index;for(let d=0;d<L.count;++d)l.push(L.getX(d)+M);M+=i[s].attributes.position.count}o.setIndex(l)}for(let M in H){let l=Pt(H[M]);if(!l)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+M+" attribute."),null;o.setAttribute(M,l)}for(let M in V){let l=V[M][0].length;if(l!==0){o.morphAttributes=o.morphAttributes||{},o.morphAttributes[M]=[];for(let s=0;s<l;++s){let L=[];for(let A=0;A<V[M].length;++A)L.push(V[M][A][s]);let d=Pt(L);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+M+" morphAttribute."),null;o.morphAttributes[M].push(d)}}}return o}function Pt(i){let e,t,C,r=-1,H=0;for(let a=0;a<i.length;++a){let M=i[a];if(e===void 0&&(e=M.array.constructor),e!==M.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=M.itemSize),t!==M.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(C===void 0&&(C=M.normalized),C!==M.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=M.gpuType),r!==M.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;H+=M.count*t}let V=new e(H),n=new d2(V,t,C),o=0;for(let a=0;a<i.length;++a){let M=i[a];if(M.isInterleavedBufferAttribute){let l=o/t;for(let s=0,L=M.count;s<L;s++)for(let d=0;d<t;d++){let A=M.getComponent(s,d);n.setComponent(s+l,d,A)}}else V.set(M.array,o);o+=M.count*t}return r!==void 0&&(n.gpuType=r),n}var S7=new w;function L5(i,e,t,C,r,H){let V=2*Math.PI*r/4,n=Math.max(H-2*r,0),o=Math.PI/4;S7.copy(e),S7[C]=0,S7.normalize();let a=.5*V/(V+n),M=1-S7.angleTo(i)/o;return Math.sign(S7[t])===1?M*a:n/(V+n)+a+a*(1-M)}var k9=class i extends V5{constructor(e=1,t=1,C=1,r=2,H=.1){let V=r*2+1;if(H=Math.min(e/2,t/2,C/2,H),super(1,1,1,V,V,V),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:C,segments:r,radius:H},V===1)return;let n=this.toNonIndexed();this.index=null,this.attributes.position=n.attributes.position,this.attributes.normal=n.attributes.normal,this.attributes.uv=n.attributes.uv;let o=new w,a=new w,M=new w(e,t,C).divideScalar(2).subScalar(H),l=this.attributes.position.array,s=this.attributes.normal.array,L=this.attributes.uv.array,d=l.length/6,A=new w,p=.5/V;for(let c=0,x=0;c<l.length;c+=3,x+=2)switch(o.fromArray(l,c),a.copy(o),a.x-=Math.sign(a.x)*p,a.y-=Math.sign(a.y)*p,a.z-=Math.sign(a.z)*p,a.normalize(),l[c+0]=M.x*Math.sign(o.x)+a.x*H,l[c+1]=M.y*Math.sign(o.y)+a.y*H,l[c+2]=M.z*Math.sign(o.z)+a.z*H,s[c+0]=a.x,s[c+1]=a.y,s[c+2]=a.z,Math.floor(c/d)){case 0:A.set(1,0,0),L[x+0]=L5(A,a,"z","y",H,C),L[x+1]=1-L5(A,a,"y","z",H,t);break;case 1:A.set(-1,0,0),L[x+0]=1-L5(A,a,"z","y",H,C),L[x+1]=1-L5(A,a,"y","z",H,t);break;case 2:A.set(0,1,0),L[x+0]=1-L5(A,a,"x","z",H,e),L[x+1]=L5(A,a,"z","x",H,C);break;case 3:A.set(0,-1,0),L[x+0]=1-L5(A,a,"x","z",H,e),L[x+1]=1-L5(A,a,"z","x",H,C);break;case 4:A.set(0,0,1),L[x+0]=1-L5(A,a,"x","y",H,e),L[x+1]=1-L5(A,a,"y","x",H,t);break;case 5:A.set(0,0,-1),L[x+0]=L5(A,a,"x","y",H,e),L[x+1]=1-L5(A,a,"y","x",H,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var q2=i=>Math.round(i*100)/100,Wo=0,s5=(i="i")=>i+Date.now().toString(36).slice(-5)+(Wo++).toString(36),y7=()=>({v:1,name:"",season:"auto",floors:[]});function y3(i){let e=i.rooms;return e.length?{x0:Math.min(...e.map(t=>t.x)),y0:Math.min(...e.map(t=>t.y)),x1:Math.max(...e.map(t=>t.x+t.w)),y1:Math.max(...e.map(t=>t.y+t.d))}:{x0:0,y0:0,x1:6,y1:6}}var $5=(i,e,t)=>i.rooms.filter(r=>e>=r.x&&e<=r.x+r.w&&t>=r.y&&t<=r.y+r.d).sort((r,H)=>r.w*r.d-H.w*H.d)[0];function A0(i){let e=new Map,t=(r,H,V,n,o)=>{let a=r+Math.round(H*20);e.has(a)||e.set(a,{o:r,c:q2(H),segs:[]}),e.get(a).segs.push({a:q2(V),b:q2(n),side:o})};for(let r of i.rooms)r.outdoor||(t("h",r.y,r.x,r.x+r.w,1),t("h",r.y+r.d,r.x,r.x+r.w,-1),t("v",r.x,r.y,r.y+r.d,1),t("v",r.x+r.w,r.y,r.y+r.d,-1));let C=[];for(let{o:r,c:H,segs:V}of e.values()){let n=[...new Set(V.flatMap(a=>[a.a,a.b]))].sort((a,M)=>a-M),o=null;for(let a=0;a<n.length-1;a++){let M=(n[a]+n[a+1])/2,l=V.filter(d=>d.a<M&&d.b>M),s=new Set(l.map(d=>d.side)),L=l.length?s.size===2?0:-[...s][0]:null;o&&L===o.ext?o.b=n[a+1]:(o&&C.push(o),o=L===null?null:{o:r,c:H,a:n[a],b:n[a+1],ext:L})}o&&C.push(o)}return C}var F9=(i,e)=>{let t=e.dir==="h"?e.y:e.x,C=e.dir==="h"?e.x:e.y;return i.o===e.dir&&Math.abs(i.c-t)<.15&&C>i.a&&C<i.b};function D9(i){let e=[];for(let t of A0(i)){let C=i.openings.filter(H=>F9(t,H)).map(H=>{let V=H.dir==="h"?H.x:H.y;return{op:H,a:Math.max(t.a,V-H.w/2),b:Math.min(t.b,V+H.w/2)}}).sort((H,V)=>H.a-V.a),r=t.a-.12/2;for(let{op:H,a:V,b:n}of C)V>r&&e.push({...t,a:r,b:V,h:1.3}),H.type==="window"&&e.push({...t,a:V,b:n,h:.82}),r=Math.max(r,n);t.b+.12/2>r&&e.push({...t,a:r,b:t.b+.12/2,h:1.3})}return e}function u8(i,e,t,C=.8){let r=null;for(let H of A0(i)){let V=H.o==="h"?e:t,n=Math.abs((H.o==="h"?t:e)-H.c);V<H.a-.2||V>H.b+.2||n>C||(!r||n<r.off)&&(r={w:H,off:n,along:V})}return r}function N9({w:i,along:e},t){let C=i.b-i.a,r=Math.min(t,Math.max(.4,C-.2)),H=q2(Math.min(i.b-r/2-.08,Math.max(i.a+r/2+.08,e)));return i.o==="h"?{dir:"h",x:H,y:i.c,w:r}:{dir:"v",x:i.c,y:H,w:r}}var Xo=[["outdoor",/terrasse|have\b|haven|altan|balkon|gård|forhave|baghave|garden|patio|balcony|terrace|yard|deck|outdoor|udenfor|ude\b/i,14],["bath",/bad|toilet|\bwc\b|bath|shower|gæstetoilet/i,5],["kitchen",/køkken|kokken|kitchen|alrum/i,13],["bed",/sove|bedroom|gæste|guest/i,13],["kid",/børne|barn|kid|nursery|child|teen/i,10],["office",/kontor|office|study|arbejds|værksted|workshop|hobby|3d/i,9],["hall",/entr|gang|hall|repos|corridor|landing|trappe|stair|bryggers|utility|laundry/i,7],["living",/stue|living|lounge|spise|dining|tv/i,22]];function U9(i){for(let[e,t,C]of Xo)if(t.test(i))return{kind:e,m2:C};return{kind:"room",m2:10}}function Z7(i,e,t,C,r,H){if(i.length===1){H.push({...i[0],x:q2(e),y:q2(t),w:q2(C),d:q2(r)});return}let V=i.reduce((s,L)=>s+L.m2,0),n=0,o=1,a=1/0;for(let s=1;s<i.length;s++){n+=i[s-1].m2;let L=Math.abs(n-V/2);L<a&&(a=L,o=s)}let M=i.slice(0,o).reduce((s,L)=>s+L.m2,0)/V,l=s=>Math.round(s*10)/10;if(C>=r){let s=l(C*M);Z7(i.slice(0,o),e,t,s,r,H),Z7(i.slice(o),e+s,t,C-s,r,H)}else{let s=l(r*M);Z7(i.slice(0,o),e,t,C,s,H),Z7(i.slice(o),e,t+s,C,r-s,H)}}function It(i,e=""){let t={...y7(),name:e};for(let C of i){if(!C.areas.length)continue;let r=C.areas.map(s=>({a:s,...U9(s.name)})),H=r.filter(s=>s.kind!=="outdoor").sort((s,L)=>s.m2-L.m2),V=H.reduce((s,L)=>s+L.m2,0),n=Math.round(Math.sqrt((V||16)*1.2)*10)/10,o=Math.round((V||16)/n*10)/10,a=[];H.length&&Z7(H,0,0,n,o,a);let M=r.filter(s=>s.kind==="outdoor");M.forEach((s,L)=>a.push({...s,x:q2(n/M.length*L),y:H.length?o:0,w:q2(n/M.length),d:2.6}));let l={id:s5("f"),name:C.name,rooms:[],openings:[],items:[]};for(let s of a)l.rooms.push({id:s5("r"),name:s.a.name,area:s.a.id,kind:s.kind,x:s.x,y:s.y,w:s.w,d:s.d,...s.kind==="outdoor"&&{outdoor:!0}});qo(l),l.rooms.forEach(s=>{let L=C.areas.find(d=>d.id===s.area);$o(l,s,L)}),l.rooms.forEach(s=>Yo(l,s,C.areas.find(L=>L.id===s.area))),t.floors.push(l)}return t}function qo(i){let e=i.rooms.filter(V=>!V.outdoor);if(!e.length)return;let t=[];for(let V=0;V<e.length;V++)for(let n=V+1;n<e.length;n++){let o=e[V],a=e[n],M=Math.min(o.x+o.w,a.x+a.w)-Math.max(o.x,a.x),l=Math.min(o.y+o.d,a.y+a.d)-Math.max(o.y,a.y),s=(L,d)=>Math.abs(L-d)<.06;M>1&&(s(o.y+o.d,a.y)||s(a.y+a.d,o.y))&&t.push({i:V,j:n,len:M,dir:"h",x:Math.max(o.x,a.x)+M/2,y:s(o.y+o.d,a.y)?a.y:o.y}),l>1&&(s(o.x+o.w,a.x)||s(a.x+a.w,o.x))&&t.push({i:V,j:n,len:l,dir:"v",y:Math.max(o.y,a.y)+l/2,x:s(o.x+o.w,a.x)?a.x:o.x})}let C=V=>V.kind==="hall"?3:V.kind==="living"?2:V.kind==="bath"?-2:0;t.sort((V,n)=>C(e[n.i])+C(e[n.j])-C(e[V.i])-C(e[V.j])||n.len-V.len);let r=e.map((V,n)=>n),H=V=>r[V]===V?V:H(r[V]);for(let V of t)H(V.i)!==H(V.j)&&(r[H(V.i)]=H(V.j),i.openings.push({id:s5("o"),type:"door",dir:V.dir,x:q2(V.x),y:q2(V.y),w:.85}))}function $o(i,e,t){if(e.outdoor)return;let C=o=>o.o==="h"?(Math.abs(o.c-e.y)<.06||Math.abs(o.c-e.y-e.d)<.06)&&o.a<e.x+e.w&&o.b>e.x:(Math.abs(o.c-e.x)<.06||Math.abs(o.c-e.x-e.w)<.06)&&o.a<e.y+e.d&&o.b>e.y,r=A0(i).filter(o=>o.ext&&C(o)).map(o=>{let[a,M]=o.o==="h"?[e.x,e.x+e.w]:[e.y,e.y+e.d];return{...o,a:Math.max(o.a,a),b:Math.min(o.b,M)}}).sort((o,a)=>a.b-a.a-(o.b-o.a));if(!r.length)return;let H=t.doors.map(o=>["door",o]),V=t.windows.map(o=>["window",o]);!V.length&&e.kind!=="hall"&&V.push(["window",null]);let n=[...H,...V].slice(0,6);n.forEach(([o,a],M)=>{let l=r[M%r.length],s=n.filter((p,c)=>c%r.length===M%r.length).length,L=Math.floor(M/r.length),d=l.a+(l.b-l.a)*(L+1)/(s+1),A=o==="door"?.95:Math.min(1.6,(l.b-l.a)*.45);l.b-l.a<.9||i.openings.push({id:s5("o"),type:o,...N9({w:l,along:d},A),...a&&{entity:a}})})}var h8={bed:[1.7,2.1],single:[.95,2.05],sofa:[2.1,.92],armchair:[.85,.85],table:[1.6,.9],roundtable:[1.1,1.1],coffee:[1,.6],chair:[.46,.48],desk:[1.4,.7],counter:[2.4,.62],island:[1.7,.8],fridge:[.62,.64],stove:[.6,.62],dishwasher:[.6,.62],washer:[.6,.62],wardrobe:[1.6,.6],shelf:[1,.34],dresser:[1.2,.45],toilet:[.4,.66],sink:[.8,.46],shower:[.9,.9],bathtub:[1.7,.75],tv:[1.5,.4],plant:[.45,.45],rug:[2.2,1.6],lamp:[.4,.4],floorlamp:[.35,.35],speaker:[.22,.22],vacuum:[.35,.35],printer3d:[.55,.55],radiator:[1,.12],fireplace:[1,.45],stairs:[.95,2.4],lounger:[.7,1.8],tree:[1.4,1.4],hedge:[2,.45],bbq:[.6,.6],car:[1.8,4.2],bike:[.5,1.7],sensor:[.12,.12],plug:[.12,.12]},Z3=i=>{let[e,t]=h8[i.kind]||[.4,.4],C=i.w||e,r=i.d||t;return(i.rot||0)%180?[r,C]:[C,r]};function Yo(i,e,t){let C=[],r=(L,d,A,p,c)=>{if(L-A/2<e.x||L+A/2>e.x+e.w||d-p/2<e.y||d+p/2>e.y+e.d)return!1;for(let x of i.openings){if(x.type==="window")continue;let g=x.dir==="h"?x.w/2:.75,m=x.dir==="h"?.75:x.w/2;if(Math.abs(x.x-L)<g+A/2&&Math.abs(x.y-d)<m+p/2)return!1}return c||!C.some(x=>Math.abs(x.x-L)<(x.w+A)/2&&Math.abs(x.y-d)<(x.d+p)/2)},H=(L,d,A,p=0,c={},x=!1)=>{let[g,m]=Z3({kind:L,rot:p,...c});if(!r(d,A,g,m,x))return null;let Z={id:s5("t"),kind:L,x:q2(d),y:q2(A),rot:p,...c};return i.items.push(Z),x||C.push({x:d,y:A,w:g,d:m}),Z},n=(L,d=[0,180,90,270],A={},p=[.5,.2,.8,0,1])=>{for(let c of d)for(let x of p){let[g,m]=Z3({kind:L,rot:c,...A}),Z=e.x+.1+g/2+(e.w-2*.1-g)*x,v=e.y+.1+m/2+(e.d-2*.1-m)*x,_={0:[Z,e.y+.1+m/2],180:[Z,e.y+e.d-.1-m/2],90:[e.x+.1+g/2,v],270:[e.x+e.w-.1-g/2,v]}[c],h=H(L,..._,c,A);if(h)return h}return null},o=e.x+e.w/2,a=e.y+e.d/2,M=t.things.filter(L=>L.kind==="tv"||L.kind==="speaker"),l=t.things.find(L=>L.kind==="tv");switch(e.kind){case"kitchen":n("counter",[0,90,270,180],{w:Math.min(3,Math.max(1.4,Math.max(e.w,e.d)*.6))},[0,1,.5]),n("fridge",[0,90,270,180],{},[1,0,.8]),e.w*e.d>11&&Bt(H,o,a+.4);break;case"living":{let L=e.w>=e.d,d=n("tv",L?[270,90]:[0,180],l?{entity:l.entity}:{});if(d){let[A,p]={0:[0,1],180:[0,-1],90:[1,0],270:[-1,0]}[d.rot],c=Math.min(3,(A?e.w:e.d)-1.1);H("rug",d.x+A*c*.6,d.y+p*c*.6,A?90:0,{},!0),H("sofa",d.x+A*c,d.y+p*c,(d.rot+180)%360),H("coffee",d.x+A*c*.62,d.y+p*c*.62,A?90:0)}e.w*e.d>20&&Bt(H,L?e.x+1.4:o,L?a:e.y+e.d-1.4),n("shelf"),g7(H,e,"plant");break}case"bed":n("bed"),n("wardrobe",[180,90,270,0]),g7(H,e,"plant");break;case"kid":n("single",[0,90,270,180],{},[0,1,.5]),n("desk",[180,270,90,0]),H("rug",o,a,0,{w:1.5,d:1.2},!0),n("shelf");break;case"office":{let L=n("desk");if(L){let d={0:[0,.65],180:[0,-.65],90:[.65,0],270:[-.65,0]}[L.rot];H("chair",L.x+d[0],L.y+d[1],(L.rot+180)%360)}n("shelf",[180,90,270,0]),g7(H,e,"plant");break}case"bath":n("toilet",void 0,{},[.15,.85,.5]),n("sink"),n("shower",void 0,{},[0,1]);break;case"hall":n("dresser",void 0,{w:.9,d:.35});break;case"outdoor":H("table",o,a),H("lounger",e.x+e.w-.9,a),g7(H,e,"plant");break;default:n("dresser"),g7(H,e,"plant")}let s=t.lights.length;t.lights.slice(0,6).forEach((L,d)=>{let A=(d+1)/(s+1);H("lamp",e.w>=e.d?e.x+e.w*A:o,e.w>=e.d?a:e.y+e.d*A,0,{entity:L},!0)});for(let L of t.things)L.kind==="tv"&&e.kind==="living"&&L===l||(M.includes(L)&&L.kind==="tv"?n("tv",void 0,{w:1,entity:L.entity}):n(L.kind,void 0,{entity:L.entity},[1,0,.7,.35]))}function Bt(i,e,t){if(i("table",e,t))for(let[C,r,H]of[[-.4,-.68,0],[.4,-.68,0],[-.4,.68,180],[.4,.68,180]])i("chair",e+C,t+r,H,{},!0)}function g7(i,e,t){for(let[C,r]of[[e.x+e.w-.4,e.y+e.d-.4],[e.x+.4,e.y+e.d-.4],[e.x+e.w-.4,e.y+.4],[e.x+.4,e.y+.4]])if(i(t,C,r))return}function Ko(i){let e=i%19,t=Math.floor(i/100),C=i%100,r=Math.floor(t/4),H=t%4,V=Math.floor((8*t+13)/25),n=(19*e+t-r-V+15)%30,o=Math.floor(C/4),a=C%4,M=(32+2*H+2*o-n-a)%7,l=Math.floor((e+11*n+22*M)/451),s=n+M-7*l+114;return new Date(i,Math.floor(s/31)-1,s%31+1)}function kt(i){let e=i.getMonth()+1,t=i.getDate();if(e===12&&t===31||e===1&&t===1)return"newyear";if(e===12)return"christmas";if(e===10&&t>=24)return"halloween";let C=Math.round((i-Ko(i.getFullYear()))/864e5);return C>=-7&&C<=1?"easter":"none"}var $={oak:"#c4925a",walnut:"#7a5136",white:"#eceae4",black:"#23242a",steel:"#a9aeb4",dark:"#3b3d45",linen:"#e8e0d2",sofa:"#5f7278",sofa2:"#6d8187",rust:"#c0673c",mustard:"#d9a441",leaf:"#4f7d4a",leaf2:"#67985a",pot:"#d8c7b0",glass:"#a9d3dd",cream:"#f4efe4",brick:"#9c5b45",rug:"#b9694a",blue:"#4b6b94"},m0=(i,e)=>{i=i.index?i.toNonIndexed():i,i.deleteAttribute("uv");let t=new O1(e),C=i.attributes.position.count,r=new Float32Array(C*3);for(let H=0;H<C;H++)r.set([t.r,t.g,t.b],H*3);return i.setAttribute("color",new d2(r,3)),i},J=(i,e,t,C,r,H,V,n=.02)=>{let o=Math.min(n,C/2.1,r/2.1,H/2.1),a=o>.012?new k9(C,r,H,2,o):new V5(C,r,H);return m0(a.translate(i,e+r/2,t),V)},a2=(i,e,t,C,r,H,V,n=18)=>m0(new m5(C,r,H,n).translate(i,e+H/2,t),V),M5=(i,e,t,C,r,H=1,V=1)=>m0(new i7(C,V).scale(1,H,1).translate(i,e,t),r),Y5=(i,e,t,C,r=.05,H=.06)=>[-1,1].flatMap(V=>[-1,1].map(n=>J(V*(i/2-H),0,n*(e/2-H),r,t,r,C,0))),Ft=(i,e,t)=>[J(0,.08,0,i,.22,e,$.oak),J(0,.05,-e/2+.04,i+.06,.95,.08,$.oak,.03),J(0,.28,.03,i-.06,.22,e-.12,$.cream,.07),J(0,.36,.3,i-.02,.18,e-.66,t===2?$.blue:$.mustard,.08),J(0,.5,-.24,i-.02,.07,.3,$.linen,.03),...(t===2?[-1,1]:[0]).map(C=>J(C*i/4,.48,-e/2+.36,.6,.13,.38,"#fffdf6",.06))],Qo=(i,e)=>[[0,0,0,.2],[.12,.12,.05,.15],[-.11,.1,-.06,.15],[.02,.24,-.02,.15]].map(([t,C,r,H],V)=>M5(t*e,i+C*e,r*e,H*e,V%2?$.leaf:$.leaf2,1.1)),A8=(i,e,t)=>[J(0,0,0,i,.86,e,$.white),J(0,.86,0,i,.04,e+.02,$.dark,0),...t],Dt={bed:(i,e)=>Ft(i,e,2),single:(i,e)=>Ft(i,e,1),sofa:(i,e)=>[J(0,.08,0,i,.3,e,$.sofa,.06),J(0,.3,-e/2+.12,i,.46,.24,$.sofa,.09),J(-i/2+.1,.2,0,.2,.42,e,$.sofa,.08),J(i/2-.1,.2,0,.2,.42,e,$.sofa,.08),J(-i/4+.05,.34,.09,i/2-.14,.15,e-.28,$.sofa2,.05),J(i/4-.05,.34,.09,i/2-.14,.15,e-.28,$.sofa2,.05),J(-i/2+.4,.48,-.08,.4,.34,.14,$.mustard,.06),J(i/2-.42,.48,-.08,.38,.32,.14,$.rust,.06)],armchair:(i,e)=>[J(0,.12,.03,i,.28,e-.06,$.rust,.08),J(0,.3,-e/2+.12,i,.5,.22,$.rust,.1),J(-i/2+.09,.25,0,.17,.32,e-.1,$.rust,.07),J(i/2-.09,.25,0,.17,.32,e-.1,$.rust,.07),...Y5(i,e,.12,$.walnut)],table:(i,e)=>[J(0,.7,0,i,.05,e,$.oak,.02),...Y5(i,e,.7,$.oak,.06,.09),a2(0,.75,0,.13,.08,.07,$.cream),M5(.03,.83,0,.05,$.rust),M5(-.05,.83,.03,.05,$.mustard)],roundtable:i=>[a2(0,.7,0,i/2,i/2,.05,$.oak,32),a2(0,0,0,.05,.05,.7,$.oak),a2(0,0,0,.3,.32,.03,$.oak,24)],coffee:(i,e)=>[J(0,.36,0,i,.05,e,$.walnut,.02),...Y5(i,e,.36,$.walnut,.04),J(-.2,.41,0,.26,.03,.2,$.blue,0),a2(.22,.41,.05,.04,.035,.09,$.cream)],chair:(i,e)=>[J(0,.42,0,i,.05,e,$.walnut,.02),J(0,.47,-e/2+.03,i,.38,.04,$.walnut,.02),...Y5(i,e,.42,$.walnut,.035,.04)],desk:(i,e)=>[J(0,.7,0,i,.04,e,$.oak,0),...Y5(i,e,.7,$.black,.04),J(0,.86,-e/2+.16,.66,.38,.03,$.black,0),J(0,.74,-e/2+.17,.05,.14,.05,$.black,0),J(0,.74,.08,.42,.02,.14,$.dark,0),J(i/2-.22,.12,-.04,.34,.56,e-.16,$.white)],counter:(i,e)=>{let t=Math.max(1,Math.round(i/.6)),C=i/t;return[J(0,0,-.02,i,.1,e-.06,$.dark,0),J(0,.1,0,i,.76,e,$.white,0),J(0,.86,.01,i+.02,.04,e+.03,$.oak,0),...Array.from({length:t},(r,H)=>J(-i/2+C*(H+.5),.76,e/2+.01,C*.5,.02,.02,$.steel,0)),...Array.from({length:t-1},(r,H)=>J(-i/2+C*(H+1),.12,e/2,.012,.73,.006,"#c9c6be",0)),J(-i/4,.9,0,.5,.012,.38,$.steel,0),a2(-i/4,.9,-e/2+.09,.015,.015,.26,$.steel,8),J(i/4,.9,0,.56,.012,.46,$.black,0)]},island:(i,e)=>[J(0,0,0,i-.1,.86,e-.14,$.blue),J(0,.86,0,i,.05,e,$.cream,.015),a2(i/4,.91,0,.15,.09,.08,$.oak)],fridge:(i,e)=>[J(0,0,0,i,1.85,e,"#c8ccd0",.03),J(0,.7,e/2+.003,i-.02,.012,.01,$.dark,0),J(-i/2+.07,.82,e/2+.025,.025,.6,.03,$.steel,0)],stove:(i,e)=>A8(i,e,[J(0,.16,e/2+.005,i-.1,.46,.012,$.black,0),J(0,.66,e/2+.03,i-.14,.02,.03,$.steel,0),J(0,.9,0,i-.06,.01,e-.08,$.black,0)]),dishwasher:(i,e)=>A8(i,e,[J(0,.1,e/2+.005,i-.04,.62,.012,$.steel,0),J(0,.74,e/2+.005,i-.04,.09,.012,$.black,0)]),washer:(i,e)=>A8(i,e,[m0(new m5(.2,.2,.03,28).rotateX(Math.PI/2).translate(0,.42,e/2+.01),$.steel),m0(new m5(.15,.15,.03,28).rotateX(Math.PI/2).translate(0,.42,e/2+.02),$.black),J(0,.74,e/2+.004,i-.08,.07,.01,"#d6d4ce",0)]),wardrobe:(i,e)=>{let t=Math.max(2,Math.round(i/.55)),C=i/t;return[J(0,0,0,i,1.75,e,$.cream),...Array.from({length:t-1},(r,H)=>J(-i/2+C*(H+1),.05,e/2+.002,.012,1.65,.006,"#c9c2b2",0)),...Array.from({length:t},(r,H)=>J(-i/2+C*(H+.5)+(H%2?-1:1)*C*.36,.8,e/2+.015,.018,.22,.02,$.oak,0))]},shelf:(i,e)=>[J(-i/2+.02,0,0,.04,1.5,e,$.oak,0),J(i/2-.02,0,0,.04,1.5,e,$.oak,0),J(0,0,-e/2+.01,i,1.5,.02,$.oak,0),...[.04,.4,.76,1.12,1.47].map(t=>J(0,t,0,i,.03,e,$.oak,0)),...[.07,.43,.79,1.15].flatMap((t,C)=>Array.from({length:Math.floor((i-.2)/.09)},(r,H)=>(H*7+C*5)%9<6?J(-i/2+.1+H*.09,t,0,.06,.2+(H*3+C)%4*.025,e-.12,[$.rust,$.blue,$.mustard,$.linen,$.leaf][(H+C*2)%5],0):null).filter(Boolean))],dresser:(i,e)=>[J(0,.12,0,i,.66,e,$.oak),...Y5(i,e,.12,$.walnut),J(0,.44,e/2,i-.04,.012,.006,$.walnut,0),J(0,.6,e/2+.01,.2,.02,.02,$.black,0),J(0,.28,e/2+.01,.2,.02,.02,$.black,0),a2(-i/3,.78,0,.05,.07,.18,$.rust)],toilet:(i,e)=>[J(0,.36,-e/2+.1,i,.42,.18,"#fbfaf7",.03),a2(0,0,.06,.15,.12,.36,"#fbfaf7"),m0(new m5(.19,.17,.08,26).scale(1,1,1.25).translate(0,.4,.08),"#ffffff")],sink:(i,e)=>[J(0,.35,0,i,.45,e,$.oak),J(0,.8,0,i+.02,.07,e+.02,"#fbfaf7",.02),a2(0,.865,.02,.16,.13,.01,"#cfd6d9",26),a2(0,.87,-e/2+.08,.014,.014,.17,$.steel,8)],shower:(i,e)=>[J(0,0,0,i,.05,e,"#dfe3e4",0),a2(-i/2+.1,.05,-e/2+.1,.015,.015,1.7,$.steel,8),a2(-i/2+.24,1.7,-e/2+.24,.12,.12,.02,$.steel)],bathtub:(i,e)=>[J(0,0,0,i,.55,e,"#fbfaf7",.1),J(0,.5,0,i-.16,.055,e-.16,"#bcdbe2",.02)],tv:(i,e)=>[J(0,.12,0,i,.32,e,$.walnut),...Y5(i,e,.12,$.black),J(0,.44,0,.3,.05,.16,$.black,0),J(0,.5,-.04,i*.86,i*.5,.05,$.black,.012)],plant:i=>[a2(0,0,0,i*.36,i*.27,.3,$.pot),a2(0,.3,0,.02,.02,.2,$.walnut,6),...Qo(.62,i*2.2)],rug:(i,e)=>[J(0,.006,0,i,.016,e,$.rug,0),J(0,.012,0,i-.24,.014,e-.24,"#d6a07a",0),J(0,.017,0,i-.36,.012,e-.36,$.rug,0)],lamp:()=>[],floorlamp:()=>[a2(0,0,0,.13,.14,.03,$.black),a2(0,.03,0,.012,.012,1.25,$.black,8)],speaker:(i,e)=>[J(0,0,0,i*.5,.5,e*.5,$.black),J(0,.5,0,i,.28,e,"#34363d",.05)],vacuum:()=>[],sensor:()=>[J(0,0,0,.09,.09,.09,$.white,.02)],plug:()=>[J(0,.02,0,.1,.1,.06,$.white,.02)],printer3d:(i,e)=>[J(0,0,0,i,.7,e,$.dark),J(0,.7,0,i,.08,e,$.black),...[-1,1].flatMap(t=>[-1,1].map(C=>J(t*(i/2-.03),.78,C*(e/2-.03),.05,.42,.05,$.black,0))),J(0,1.18,0,i,.06,e,$.black,0),J(0,.8,0,i-.14,.02,e-.14,$.steel,0),J(.02,.82,0,.14,.14,.14,"#e07a2f",.03)],radiator:(i,e)=>[J(0,.12,0,i,.5,e*.5,$.white,0),...Array.from({length:Math.floor(i/.1)},(t,C)=>J(-i/2+.05+C*.1,.1,0,.06,.54,e,"#f7f5ef",.015))],fireplace:(i,e)=>[J(0,0,0,i,.12,e,$.dark,0),J(0,.12,0,i*.6,.8,e*.85,$.black,.03),J(0,.35,e*.85/2,i*.42,.36,.02,"#e8792b",0),a2(0,.92,0,.07,.07,.9,$.black,12)],stairs:(i,e)=>Array.from({length:10},(t,C)=>J(0,0,-e/2+e/10*(C+.5),i,.13*(C+1),e/10,C%2?"#cfa06c":$.oak,0)),lounger:(i,e)=>[J(0,.25,.18,i,.08,e-.36,$.linen,.03),J(0,.3,-e/2+.22,i,.42,.1,$.linen,.04),...Y5(i,e,.25,$.walnut)],tree:i=>[a2(0,0,0,.09,.13,.9,$.walnut,10),M5(0,1.35,0,i*.42,$.leaf,1.05),M5(i*.24,1.1,.1,i*.28,$.leaf2),M5(-i*.22,1.15,-.1,i*.3,$.leaf2)],hedge:(i,e)=>[J(0,0,0,i,.8,e,$.leaf,.12)],bbq:()=>[...Y5(.5,.5,.6,$.black,.03),M5(0,.68,0,.27,$.black,.75,3),J(0,.86,0,.12,.03,.03,$.oak,0)],car:(i,e)=>[J(0,.3,0,i,.5,e,$.rust,.18),J(0,.75,-.1,i-.22,.45,e*.55,"#2f3640",.18),...[-1,1].flatMap(t=>[-1,1].map(C=>m0(new m5(.31,.31,.2,20).rotateZ(Math.PI/2).translate(t*(i/2-.08),.31,C*e*.31),$.black)))],bike:(i,e)=>[...[-1,1].map(t=>m0(new r7(.32,.02,8,28).rotateY(Math.PI/2).translate(0,.34,t*.52),$.black)),J(0,.6,0,.03,.04,.9,$.rust,0),J(0,.86,-.28,.12,.05,.24,$.black,.02),J(0,.92,.42,.5,.03,.03,$.black,0),J(0,.34,-.28,.03,.52,.03,$.rust,0),J(0,.34,.45,.03,.58,.03,$.rust,0)]};function Nt(i){let[e,t]=h8[i.kind]||[.4,.4],C=new W1().makeRotationY((i.rot||0)*Math.PI/180).setPosition(i.x,0,i.y);return(Dt[i.kind]||Dt.sensor)(i.w||e,i.d||t).map(r=>r.applyMatrix4(C))}var m8={wood:"#b98a58",dark:"#6e4d36",tile:"#cfd2d1",concrete:"#a5a49f",carpet:"#b3a897",grass:"#6d8c4e",paving:"#a39d93",deck:"#96745a"},Jo=i=>i.outdoor?"deck":{bath:"tile",kitchen:"tile",hall:"tile"}[i.kind]||"wood",f8={};function jo(i){if(f8[i])return f8[i];let e=512,t=document.createElement("canvas");t.width=t.height=e;let C=t.getContext("2d"),r=(n=>()=>(n=n*16807%2147483647)/2147483647)(i.length*991+7),H=n=>`rgba(${n>0?"255,255,255":"0,0,0"},${Math.abs(n)})`;if(C.fillStyle="#fff",C.fillRect(0,0,e,e),i==="wood"||i==="dark"||i==="deck"){let n=i==="deck"?14:12,o=e/n;for(let a=0;a<n;a++){let M=-r()*200;for(;M<e;){let l=i==="deck"?900:180+r()*190;C.fillStyle=H(-.03-r()*.17),C.fillRect(M,a*o,l,o),C.fillStyle="rgba(0,0,0,.28)",C.fillRect(M,a*o,1.5,o);for(let s=0;s<3;s++)C.fillStyle=H(-.05),C.fillRect(M,a*o+r()*o,l,1);M+=l}C.fillStyle=`rgba(0,0,0,${i==="deck"?.5:.22})`,C.fillRect(0,a*o,e,i==="deck"?3:1.5)}}else if(i==="tile"||i==="paving"){let n=i==="tile"?5:4,o=e/n;for(let a=0;a<n;a++)for(let M=0;M<n;M++)C.fillStyle=H(-r()*(i==="tile"?.05:.18)),C.fillRect(a*o,M*o,o,o);C.fillStyle=i==="tile"?"rgba(60,60,60,.28)":"rgba(30,30,20,.4)";for(let a=0;a<n;a++)C.fillRect(a*o,0,2.5,e),C.fillRect(0,a*o,e,2.5)}else{let n=i==="grass"?9e3:3500;for(let o=0;o<n;o++)C.fillStyle=H((r()-.6)*(i==="grass"?.4:.12)),C.fillRect(r()*e,r()*e,2,i==="grass"?6:2)}let V=new w0(t);return V.wrapS=V.wrapT=r3,V.colorSpace=N2,V.anisotropy=4,f8[i]=V}var ea=40,v8=class{constructor(e){this.b={x0:e.x0-1.5,y0:e.y0-1.5,x1:e.x1+1.5,y1:e.y1+1.5},this.w=this.b.x1-this.b.x0,this.h=this.b.y1-this.b.y0,this.k=Math.min(ea,1400/Math.max(this.w,this.h)),this.cv=document.createElement("canvas"),this.cv.width=Math.ceil(this.w*this.k),this.cv.height=Math.ceil(this.h*this.k),this.tex=new w0(this.cv),this.tex.flipY=!1,this.tex.generateMipmaps=!1,this.tex.minFilter=v2,this.uni={uLM:{value:this.tex},uO:{value:new w},uB:{value:new V2(this.b.x0,this.b.y0,this.w,this.h)},uK:{value:1}}}draw(e,t){let C=this.cv.getContext("2d"),r=this.k;C.setTransform(1,0,0,1,0,0),C.globalCompositeOperation="source-over",C.fillStyle="#000",C.fillRect(0,0,this.cv.width,this.cv.height),C.globalCompositeOperation="lighter";for(let H of t){let V=$5(e,H.x,H.y),[n,o,a]=H.rgb,M=(H.x-this.b.x0)*r,l=(H.y-this.b.y0)*r;C.save();let s=H.r||4;if(V){let d=(V.x-this.b.x0)*r,A=(V.y-this.b.y0)*r;C.beginPath(),C.rect(d,A,V.w*r,V.d*r),C.clip(),C.fillStyle=`rgba(${n},${o},${a},${.2*H.i})`,C.fillRect(d,A,V.w*r,V.d*r),s=Math.max(s,Math.hypot(V.w,V.d)*.7)}let L=C.createRadialGradient(M,l,0,M,l,s*r);for(let[d,A]of[[0,.72],[.12,.6],[.3,.34],[.6,.12],[1,0]])L.addColorStop(d,`rgba(${n},${o},${a},${A*H.i})`);C.fillStyle=L,C.fillRect(M-s*r,l-s*r,2*s*r,2*s*r),C.restore()}this.tex.needsUpdate=!0}apply(e){return e.onBeforeCompile=t=>{Object.assign(t.uniforms,this.uni),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vRP; varying vec3 vRN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRP=(modelMatrix*vec4(position,1.)).xyz; vRN=mat3(modelMatrix)*normal;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vRP; varying vec3 vRN; uniform sampler2D uLM; uniform vec3 uO; uniform vec4 uB; uniform float uK;`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
          { vec3 rp=vRP-uO; vec3 rn=normalize(vRN); vec2 q=(rp.xz+rn.xz*.13-uB.xy)/uB.zw;
            vec3 L=texture2D(uLM,q).rgb; L*=L; float up=rn.y>.5?1.:.62+.25*clamp(rp.y,0.,1.); if(rn.y<-.5) up=.2;
            reflectedLight.indirectDiffuse+=diffuseColor.rgb*L*uK*up; }`)},e.customProgramCacheKey=()=>"rm"+e.type,e}},_7=(i,e,t)=>new O1(i).lerp(new O1(e),Math.min(1,Math.max(0,t))),Gt=i=>{let e=[[15,"#3f7fd0"],[19,"#5fb7b0"],[21.5,"#e8c55a"],[24,"#e8793a"],[27,"#c93b2f"]];if(i<=e[0][0])return new O1(e[0][1]);for(let t=1;t<e.length;t++)if(i<=e[t][0])return _7(e[t-1][1],e[t][1],(i-e[t-1][0])/(e[t][0]-e[t-1][0]));return new O1(e.at(-1)[1])},z9=class{constructor(e,t){this.host=e,this.cb=t,this.gl=new E9({antialias:!0,alpha:!0,powerPreference:"low-power"}),this.gl.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),this.gl.shadowMap.enabled=!0,this.gl.shadowMap.type=E0,this.gl.shadowMap.autoUpdate=!1,this.gl.toneMapping=M7,e.appendChild(this.gl.domElement),this.scene=new q3,this.cam=new I2(30,1,.5,300),this.cam.position.set(6,14,14),this.hemi=new n7("#fff","#998",1),this.sun=new a7("#fff",2),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.03,this.scene.add(this.hemi,this.sun,this.sun.target),this.ctl=new I9(this.cam,this.gl.domElement),Object.assign(this.ctl,{enableDamping:!0,dampingFactor:.12,maxPolarAngle:1.3,minDistance:3,maxDistance:90,zoomToCursor:!0}),this.ctl.addEventListener("change",()=>this.touch()),this.ctl.addEventListener("start",()=>{this.anim=null}),this.floors=[],this.az=.5,this.el=.98,this.env={},this.clock=0,this.dirty=2,this.taps(),this.ro=new ResizeObserver(()=>this.resize()),this.ro.observe(e),this.loop=this.loop.bind(this)}start(){this.raf||(this.last=0,this.touch(),this.raf=requestAnimationFrame(this.loop))}stop(){cancelAnimationFrame(this.raf),this.raf=0}dispose(){this.stop(),this.ro.disconnect(),this.ctl.dispose(),this.clear(),this.gl.dispose(),this.gl.forceContextLoss?.(),this.gl.domElement.remove()}touch(){this.dirty=2}clear(){for(let e of this.floors)e.g.traverse(t=>{t.geometry?.dispose(),t.material&&[].concat(t.material).forEach(C=>C.dispose())}),e.lm.tex.dispose(),this.scene.remove(e.g);this.floors=[]}build(e){this.plan=e,this.clear();for(let t of e.floors)this.floors.push(this.buildFloor(t));this.layout(),this.decorate(),this.resize(),this.gl.shadowMap.needsUpdate=!0,this.touch()}buildFloor(e){let t=y3(e),C=new v8(t),r=new H5,H={fl:e,b:t,lm:C,g:r,rooms:new Map,doors:[],lamps:[],tvs:[],vacs:[],deco:null},V=L=>C.apply(new O0({roughness:.85,metalness:0,...L})),n=(L,d,A=!0,p=!0)=>{let c=new S2(L,d);return c.castShadow=A,c.receiveShadow=p,r.add(c),c},o=t.x1-t.x0,a=t.y1-t.y0;H.plinth=n(J(t.x0+o/2,-.42,t.y0+a/2,o+.9,.36,a+.9,"#ffffff",.08),V({vertexColors:!0,color:"#6f675d"}));for(let L of e.rooms){let d=L.floor&&m8[L.floor]?L.floor:Jo(L),A=new V5(L.w,.06,L.d).translate(L.x+L.w/2,-.03,L.y+L.d/2),p=A.attributes.position,c=A.attributes.uv;for(let g=0;g<p.count;g++)c.setXY(g,p.getX(g)/2,p.getZ(g)/2);let x=n(A,V({color:m8[d],map:jo(d),roughness:d==="tile"?.5:.8}),!1);x.userData.room=L,x.userData.base=m8[d],H.rooms.set(L.id,x)}let M=[],l=[];for(let L of D9(e)){let d=L.b-L.a,A=(L.a+L.b)/2,p=L.ext?"#efe6d8":"#f3ede2",c=(x,g,m,Z,v)=>v.push(L.o==="h"?J(A,x,L.c,d,g,m,Z,0):J(L.c,x,A,m,g,d,Z,0));c(-.06,L.h+.05,.12,p,M),c(L.h-.012,.022,.12+.004,"#ffffff",l)}M.length&&(n(h0(M),V({vertexColors:!0,roughness:.95})),H.caps=n(h0(l),V({vertexColors:!0,color:"#57504a"}),!1));for(let L of e.openings)this.opening(H,L,n,V);let s=[];for(let L of e.items)if(s.push(...Nt(L)),L.kind==="lamp"||L.kind==="floorlamp"){let d=new O0({color:"#e9e2d4",emissive:"#000",roughness:.5}),A=L.kind==="lamp"?1.55:1.36,p=n(L.kind==="lamp"?new p3(.16,24,16):new m5(.13,.2,.26,24,1,!0),d,!1,!1);d.side=n5,p.position.set(L.x,A,L.y);let c=new Q3(new M3({map:zt(),blending:m3,depthWrite:!1,transparent:!0,opacity:0}));c.scale.setScalar(1.5),c.position.copy(p.position),r.add(c),H.lamps.push({it:L,shade:p,halo:c})}else if(L.kind==="tv"){let d=(L.w||1.5)*.86,A=new n0({color:"#0c0d10"}),p=n(new T0(d-.05,d*.58-.06),A,!1,!1),c=(L.rot||0)*Math.PI/180;p.rotation.y=c,p.position.set(L.x-Math.sin(c)*.012,.5+d*.29,L.y-Math.cos(c)*.012),H.tvs.push({it:L,m:A})}else if(L.kind==="vacuum"){let d=new H5,A=new S2(h0([a2(0,.015,0,.17,.17,.08,"#2b2d33",32),a2(0,.095,0,.06,.06,.02,"#e07a2f",20)]),V({vertexColors:!0,roughness:.4}));A.castShadow=!0,d.add(A),d.position.set(L.x,0,L.y),r.add(d),H.vacs.push({it:L,v:d,on:!1})}return s.length&&n(h0(s),V({vertexColors:!0})),H.std=V,this.scene.add(r),H}opening(e,t,C,r){let H=t.dir==="h",V=t.w;if(t.type==="window"){let n=C(H?J(t.x,.82,t.y,V,1.3-.82,.03,"#ffffff",0):J(t.x,.82,t.y,.03,1.3-.82,V,"#ffffff",0),new O0({color:"#9fd0de",transparent:!0,opacity:.35,roughness:.1}),!1),o=[];for(let a of[-1,0,1])o.push(H?J(t.x+a*(V-.04)/2,.82,t.y,.04,1.3-.82,.07,"#ffffff",0):J(t.x,.82,t.y+a*(V-.04)/2,.07,1.3-.82,.04,"#ffffff",0));o.push(H?J(t.x,1.3-.03,t.y,V,.03,.08,"#ffffff",0):J(t.x,1.3-.03,t.y,.08,.03,V,"#ffffff",0)),C(h0(o),r({vertexColors:!0})),e.doors.push({op:t,glass:n})}else if(t.type==="door"){let n=new H5,o=new S2(h0([J(V/2,.01,0,V-.03,1.3-.05,.045,"#ffffff",0),J(V-.12,.95,0,.1,.025,.12,"#6b6e74",0)]),r({vertexColors:!0,color:t.entity?"#c98a4b":"#e9dfcf",roughness:.6}));o.castShadow=o.receiveShadow=!0,n.add(o),n.position.set(H?t.x-V/2:t.x,0,H?t.y:t.y+V/2);let a=H?0:Math.PI/2,M={op:t,p:n,base:a,a:t.entity?0:1.25,to:t.entity?0:1.25};n.rotation.y=a+M.a,e.g.add(n),e.doors.push(M)}}show(e){this.shown=e,this.layout(),this.frame()}layout(){let e=this.floors.filter(r=>!this.shown||r.fl.id===this.shown);this.floors.forEach(r=>{r.g.visible=e.includes(r)});let t=this.aspect()<1,C=0;for(let r of e){let H=r.b.x1-r.b.x0,V=r.b.y1-r.b.y0;t?r.g.position.set(-r.b.x0-H/2,0,-C-V-r.b.y0):r.g.position.set(C-r.b.x0,0,-r.b.y0-V/2),C+=(t?V:H)+1.9,r.g.updateMatrixWorld(!0),r.lm.uni.uO.value.copy(r.g.position)}this.gl.shadowMap.needsUpdate=!0,this.placeSun(),this.touch()}aspect(){return(this.host.clientWidth||1)/(this.host.clientHeight||1)}box3(e=.45){let t=new j2;for(let C of this.floors)C.g.visible&&(t.expandByPoint(new w(C.b.x0-e,-.3,C.b.y0-e).add(C.g.position)),t.expandByPoint(new w(C.b.x1+e,1.3,C.b.y1+e).add(C.g.position)));return t}floorOf(e){return this.floors.find(t=>t.rooms.has(e))}frame(e,t){let C;if(e){let A=this.floorOf(e);if(!A)return;let p=A.rooms.get(e).userData.room;C=new j2(new w(p.x,0,p.y).add(A.g.position),new w(p.x+p.w,1.3,p.y+p.d).add(A.g.position))}else C=this.box3();if(C.isEmpty())return;let r=this.cb.pads(),H=this.host.clientHeight||1,V=this.host.clientWidth||1,n={l:-1+2*r.l/V,r:1-2*r.r/V,b:-1+2*r.b/H,t:1-2*r.t/H},o=this.cam.clone(),a=C.getCenter(new w),M=this.aspect()<1?this.az*.42:this.az,l=new w(Math.sin(M)*Math.cos(this.el),Math.sin(this.el),Math.cos(M)*Math.cos(this.el));o.aspect=V/H,o.updateProjectionMatrix();let s=20,L=[0,1,2,3,4,5,6,7].map(A=>new w(A&1?C.max.x:C.min.x,A&2?C.max.y:C.min.y,A&4?C.max.z:C.min.z));for(let A=0;A<14;A++){o.position.copy(a).addScaledVector(l,s),o.lookAt(a),o.updateMatrixWorld();let p=L.map(T=>T.clone().project(o)),c=p.map(T=>T.x),x=p.map(T=>T.y),g=Math.min(...c),m=Math.max(...c),Z=Math.min(...x),v=Math.max(...x),_=Math.max((m-g)/(n.r-n.l),(v-Z)/(n.t-n.b)),h=Math.tan(o.fov*Math.PI/360)*s,S=new w().setFromMatrixColumn(o.matrixWorld,0),b=new w().setFromMatrixColumn(o.matrixWorld,1);a.addScaledVector(S,((g+m)/2-(n.l+n.r)/2)*h*o.aspect*.9).addScaledVector(b,((Z+v)/2-(n.b+n.t)/2)*h*.9),s=Math.min(85,Math.max(4,s*(.15+.85*_)))}let d={p:a.clone().addScaledVector(l,s),t:a};t||matchMedia("(prefers-reduced-motion: reduce)").matches?(this.cam.position.copy(d.p),this.ctl.target.copy(d.t),this.anim=null,this.ctl.update()):this.anim={p0:this.cam.position.clone(),t0:this.ctl.target.clone(),...d,k:0},this.framed=!0,this.touch()}resize(){let e=this.host.clientWidth,t=this.host.clientHeight;if(!e||!t)return;let C=this.cam.aspect;this.cam.aspect=e/t,this.cam.updateProjectionMatrix(),this.gl.setSize(e,t),this.floors.length&&(C<1!=e/t<1&&this.layout(),(!this.framed||Math.abs(C-e/t)>.02)&&this.frame(this.cb.room(),!0),this.touch())}setState(e){for(let t of this.floors){let C=[];for(let r of t.lamps){let H=e.light(r.it);r.shade.material.emissive.set(H?`rgb(${H.rgb.join()})`:"#000"),r.shade.material.emissiveIntensity=H?.7+H.i:0,r.halo.material.color.set(H?`rgb(${H.rgb.join()})`:"#fff"),r.st=H,H&&C.push({x:r.it.x,y:r.it.y,...H})}for(let r of t.rooms.values()){let H=e.roomLight(r.userData.room),V=r.userData.room;H&&C.push({x:V.x+V.w/2,y:V.y+V.d/2,...H})}for(let r of t.tvs){let H=e.active(r.it);if(r.m.color.set(H?"#7fb4ff":"#0c0d10"),H){let V=(r.it.rot||0)*Math.PI/180;C.push({x:r.it.x+Math.sin(V)*.7,y:r.it.y+Math.cos(V)*.7,rgb:[90,140,255],i:.4,r:2.2})}}for(let r of t.vacs)r.on=e.cleaning(r.it);for(let r of t.doors)r.op.entity&&(r.to=e.open(r.op)?1.35:0,r.glass&&(r.glass.material.color.set(r.to?"#ffb35c":"#9fd0de"),r.glass.material.opacity=r.to?.75:.35));for(let r of t.rooms.values()){let H=e.heat?e.temp(r.userData.room):null;r.material.color.copy(e.heat?H==null?new O1("#77736d"):Gt(H):new O1(r.userData.base))}t.lm.draw(t.fl,C)}this.heat=!!e.heat,this.applyEnv(),this.touch()}setEnv(e){let t=this.env.snow!==e.snow||this.env.season!==e.season;this.env=e,t&&this.decorate(),this.applyEnv(),this.particles(),this.touch()}applyEnv(){let e=this.env;if(e.elev===void 0)return;let t=Math.min(1,Math.max(0,(e.elev+4)/16)),C=Math.exp(-(((e.elev-3)/7)**2)),r=e.dull||0;this.day=t,this.hemi.color.copy(_7("#8d9cc9","#eef4ff",t)),this.hemi.groundColor.copy(_7("#4a4754","#c9b79f",t)),this.hemi.intensity=(1+.87*t)*(this.heat?1.25:1),this.sun.color.copy(_7("#8fa6dc",_7("#fff3df","#ff9a52",C),t>.05?1:0)),this.sun.intensity=(.85+1.95*t)*(1-.6*r);for(let H of this.floors){H.lm.uni.uK.value=(2.9-1.9*t)*(this.heat?.35:1),H.plinth.material.color.set(e.snow?"#dfe7f0":"#6f675d"),H.caps&&H.caps.material.color.set(e.snow?"#eef4fb":"#57504a");for(let V of H.lamps)V.halo.material.opacity=V.st?(.75-.5*t)*(.4+.6*V.st.i):0}this.placeSun()}placeSun(){let e=this.env,t=this.box3();if(t.isEmpty())return;let C=t.getCenter(new w),r=t.getSize(new w).length()/2+.5,H=((e.elev>-4?e.az??200:215)-(this.plan?.north||0))*Math.PI/180,V=Math.max(.5,(e.elev>-4?e.elev||0:50)*Math.PI/180);this.sun.target.position.copy(C),this.sun.position.copy(C).add(new w(Math.sin(H)*Math.cos(V),Math.sin(V),-Math.cos(H)*Math.cos(V)).multiplyScalar(r+12));let n=this.sun.shadow.camera;Object.assign(n,{left:-r,right:r,top:r,bottom:-r,near:1,far:r*2+26}),n.updateProjectionMatrix(),this.gl.shadowMap.needsUpdate=!0}decorate(){let{season:e,snow:t}=this.env;for(let C of this.floors){C.deco&&(C.g.remove(C.deco),C.deco.traverse(M=>{M.geometry?.dispose(),M.material?.dispose()}));let r=C.deco=new H5;C.bulbs=null,C.g.add(r);let H=M=>{if(!M.length)return;let l=new S2(h0(M),C.std({vertexColors:!0}));l.castShadow=!0,r.add(l)},V=A0(C.fl).filter(M=>M.ext),n=[];if(e==="christmas"||e==="newyear"){let M=[];for(let L of V)for(let d=L.a+.1;d<L.b;d+=.34)M.push(L.o==="h"?[d,L.c-L.ext*-.09]:[L.c+L.ext*.09,d]);let l=new j3(new p3(.035,8,6),new n0,M.length),s=new W1;M.forEach(([L,d],A)=>l.setMatrixAt(A,s.setPosition(L,1.3-.05-.07*Math.abs(Math.sin(A*.8)),d))),M.length&&(r.add(l),C.bulbs={m:l,cols:e==="christmas"?["#ffcf6b","#ff5a43","#6fe08a","#6fb3ff"]:["#ffd98a"]},this.twinkle(C,0))}let o=this.spot(C);if(e==="christmas"&&o){let[M,l]=o;n.push(a2(M,0,l,.05,.06,.2,"#6b4a32",8)),[[.48,.55,.15],[.38,.5,.5],[.27,.45,.85]].forEach(([s,L,d])=>n.push(a2(M,d,l,.02,s,L,"#2f6b41",14)));for(let s=0;s<16;s++){let L=s*2.4,d=s/16;n.push(M5(M+Math.cos(L)*(.44-d*.34),.24+d*.92,l+Math.sin(L)*(.44-d*.34),.04,["#e24b3b","#f2c14e","#e9e4da"][s%3]))}n.push(M5(M,1.34,l,.075,"#ffd45c",1,0)),[["#b53a32",.5,.1],["#e8b54a",.42,.42],["#4b6b94",-.5,.22]].forEach(([s,L,d])=>{$5(C.fl,M+L,l+d)===$5(C.fl,M,l)&&n.push(J(M+L,0,l+d,.24,.17,.2,s,.015),J(M+L,0,l+d,.04,.178,.205,"#f3e9d5",0))})}let a=C.fl.openings.filter(M=>M.type==="door"&&V.some(l=>l.o===M.dir&&Math.abs(l.c-(M.dir==="h"?M.y:M.x))<.1&&(M.dir==="h"?M.x:M.y)>l.a&&(M.dir==="h"?M.x:M.y)<l.b));for(let M of a){let l=V.find(L=>L.o===M.dir&&Math.abs(L.c-(M.dir==="h"?M.y:M.x))<.1),s=(L,d)=>M.dir==="h"?[M.x+L,M.y+l.ext*d]:[M.x+l.ext*d,M.y+L];if(e==="halloween")for(let L of[-.75,.75]){let[d,A]=s(L,.32);n.push(M5(d,.15,A,.17,"#e07a22",.82,2),a2(d,.27,A,.02,.03,.08,"#4b6b3a",6))}e==="easter"&&[-.8,-.62,.7,.88].forEach((L,d)=>{let[A,p]=s(L,.3);n.push(M5(A,.1,p,.08,["#f2d25c","#8fc1e3","#e79ab5","#a7cf8b"][d],1.35,2))})}if(t)for(let M of C.fl.rooms)M.outdoor&&n.push(J(M.x+M.w/2,.001,M.y+M.d/2,M.w,.03,M.d,"#eef4fb",0));H(n)}this.gl.shadowMap.needsUpdate=!0}spot(e){let t=e.fl.rooms.filter(H=>!H.outdoor&&H.w>2.4&&H.d>2.4).sort((H,V)=>(V.kind==="living")-(H.kind==="living")||V.w*V.d-H.w*H.d);if(this.floors[0]!==e||!t[0])return null;let C=t[0],r=null;for(let H=C.x+.65;H<=C.x+C.w-.6;H+=.3)for(let V=C.y+.65;V<=C.y+C.d-.6;V+=.3){let n=Math.min(...e.fl.items.filter(M=>M.kind!=="rug"&&M.kind!=="lamp").map(M=>Math.hypot(M.x-H,M.y-V)-Math.max(M.w||.5,.5)/2),...e.fl.openings.map(M=>Math.hypot(M.x-H,M.y-V)),1.4),o=Math.min(H-C.x,C.x+C.w-H)+Math.min(V-C.y,C.y+C.d-V),a=Math.min(n,1.1)*3-o*.6;(!r||a>r.s)&&(r={s:a,p:[H,V]})}return r?.p}twinkle(e,t){let{m:C,cols:r}=e.bulbs,H=new O1;for(let V=0;V<C.count;V++)C.setColorAt(V,H.set(r[V%r.length]).multiplyScalar(.55+.6*Math.abs(Math.sin(t*.9+V*1.7))));C.instanceColor.needsUpdate=!0}particles(){let e=this.env.season==="newyear"&&this.day<.3?"fire":this.env.fall||null;if(e===this.pkind||(this.pts&&(this.scene.remove(this.pts),this.pts.geometry.dispose(),this.pts.material.dispose(),this.pts=null),this.pkind=e,!e))return;let t=e==="fire"?560:700,C=new Float32Array(t*3),r=new Float32Array(t*3).fill(1);for(let V=0;V<t*3;V++)C[V]=Math.random();let H=new f2;H.setAttribute("position",new d2(new Float32Array(t*3),3)),H.setAttribute("color",new d2(r,3)),this.pts=new e7(H,new c3({size:e==="snow"?.16:e==="rain"?.05:.13,map:zt(),transparent:!0,depthWrite:!1,vertexColors:!0,opacity:e==="rain"?.6:.95,color:e==="rain"?"#a9c8ee":"#fff",blending:e==="fire"?m3:z5})),this.pts.frustumCulled=!1,this.seed=C,this.scene.add(this.pts)}moveParticles(e){let t=this.pts.geometry.attributes.position,C=this.seed,r=this.box3(1.5),H=r.getSize(new w),V=t.count;if(this.pkind==="fire"){let n=this.pts.geometry.attributes.color,o=new O1;for(let a=0;a<V;a++){let M=Math.floor(a/80),l=e*.45+M*.37,s=Math.floor(l),L=l-s,d=x=>{let g=Math.sin((s*13.7+M*7.3+x)*91.7)*4758.5;return g-Math.floor(g)},A=C[a*3]*6.283,p=Math.acos(2*C[a*3+1]-1),c=1.7*(1-(1-L)**3)*(.8+.2*C[a*3+2]);t.setXYZ(a,r.min.x+H.x*d(1)+c*Math.sin(p)*Math.cos(A),3.4+2*d(2)+c*Math.cos(p)-L*L*.9,r.min.z+H.z*d(3)+c*Math.sin(p)*Math.sin(A)),o.setHSL(d(4),.9,.6).multiplyScalar(Math.max(0,1-L*L)),n.setXYZ(a,o.r,o.g,o.b)}n.needsUpdate=!0}else{let n=this.pkind==="snow"?.11:1.3,o=6;for(let a=0;a<V;a++){let M=1-(C[a*3+1]+e*n*(.7+.6*C[a*3]))%1;t.setXYZ(a,r.min.x+H.x*C[a*3]+(this.pkind==="snow"?.25*Math.sin(e*.8+a):0),M*o-.1,r.min.z+H.z*C[a*3+2])}}t.needsUpdate=!0}loop(e){this.raf=requestAnimationFrame(this.loop);let t=this.pts||this.floors.some(r=>r.g.visible&&(r.vacs.some(H=>H.on)||r.bulbs));if(t&&!this.anim&&this.dirty<=0&&e-this.last<32)return;let C=Math.min(.1,(e-(this.last||e))/1e3);this.last=e,this.clock+=C,this.step(C),(this.dirty>0||t)&&(this.render(),this.dirty--)}step(e){if(this.anim){let t=this.anim;t.k=Math.min(1,t.k+e/.75);let C=1-(1-t.k)**3;this.cam.position.lerpVectors(t.p0,t.p,C),this.ctl.target.lerpVectors(t.t0,t.t,C),t.k>=1&&(this.anim=null),this.touch()}this.ctl.update();for(let t of this.floors){for(let C of t.doors)C.p&&Math.abs(C.a-C.to)>.004&&(C.a+=(C.to-C.a)*Math.min(1,e*5),C.p.rotation.y=C.base+C.a,this.gl.shadowMap.needsUpdate=!0,this.touch());t.bulbs&&t.g.visible&&this.twinkle(t,this.clock);for(let C of t.vacs)C.on&&this.drive(t,C,e)}this.pts&&this.moveParticles(this.clock)}drive(e,t,C){let r=$5(e.fl,t.it.x,t.it.y);if(!r)return;t.a??=.7;let H=t.v.position,V=H.x+Math.cos(t.a)*C*.45,n=H.z+Math.sin(t.a)*C*.45;V<r.x+.3||V>r.x+r.w-.3||n<r.y+.3||n>r.y+r.d-.3||e.fl.items.some(a=>!["rug","lamp","vacuum"].includes(a.kind)&&Math.hypot(a.x-V,a.y-n)<.55)?t.a+=1.9+Math.random():H.set(V,0,n),this.gl.shadowMap.needsUpdate=!0}render(){this.gl.render(this.scene,this.cam),this.cb.drawn()}project(e,t,C,r){let H=new w(t,C,r).add(e.g.position).project(this.cam);return{x:(H.x+1)/2*this.host.clientWidth,y:(1-H.y)/2*this.host.clientHeight,ok:H.z<1}}pick(e){let t=this.gl.domElement.getBoundingClientRect(),C=new L7;C.setFromCamera(new x1((e.clientX-t.left)/t.width*2-1,1-(e.clientY-t.top)/t.height*2),this.cam);let r=null;for(let V of this.floors)if(V.g.visible){for(let n of V.lamps)if(n.it.entity){let o=this.project(V,n.it.x,n.shade.position.y,n.it.y),a=Math.hypot(o.x-(e.clientX-t.left),o.y-(e.clientY-t.top));a<22&&(!r||a<r.d)&&(r={d:a,l:n})}}let H=C.intersectObjects(this.floors.filter(V=>V.g.visible).flatMap(V=>[...V.rooms.values()]))[0];return{lamp:r?.l.it,room:H?.object.userData.room}}taps(){let e=this.gl.domElement,t=null;e.addEventListener("pointerdown",r=>{if(t){t.multi=!0;return}t={x:r.clientX,y:r.clientY,id:r.pointerId,hold:setTimeout(()=>{t&&!t.moved&&!t.multi&&(t.held=!0,this.cb.hold(this.pick(r)))},550)}}),e.addEventListener("pointermove",r=>{t&&Math.hypot(r.clientX-t.x,r.clientY-t.y)>8&&(t.moved=!0,clearTimeout(t.hold))});let C=r=>{!t||r.pointerId!==t.id||(clearTimeout(t.hold),r.type==="pointerup"&&!t.moved&&!t.held&&!t.multi&&this.cb.tap(this.pick(r)),t=null)};e.addEventListener("pointerup",C),e.addEventListener("pointercancel",C)}},x8;function zt(){if(x8)return x8;let i=document.createElement("canvas");i.width=i.height=64;let e=i.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,.5)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),x8=new w0(i)}var Wt={all:["Hele huset","Whole home"],lights_on:["lys t\xE6ndt","lights on"],light_on:["lys t\xE6ndt","light on"],open:["\xE5ben","open"],nopen:["\xE5bne","open"],tonight:["I aften","Tonight"],edit:["Rediger","Edit"],done:["F\xE6rdig","Done"],save:["Gem","Save"],cancel:["Annuller","Cancel"],back:["Tilbage","Back"],heat:["Varme","Heat"],look:["Udseende","Look"],room_empty:["Ingen enheder i rummet endnu.","No devices in this room yet."],turn_off_all:["Sluk alt lys","Turn off all lights"],turn_off_room:["Sluk","Turn off"],turn_on_room:["T\xE6nd","Turn on"],welcome:["Lad os bygge dit hus","Let's build your home"],welcome_txt:["RoomMate kan lave et m\xF8bleret hus ud fra dine omr\xE5der i Home Assistant. Bagefter tr\xE6kker du rummene p\xE5 plads.","RoomMate can make a furnished home from your areas in Home Assistant. Then drag the rooms into place."],not_built:["Huset er ikke tegnet endnu. En administrator kan g\xF8re det.","The home isn't drawn yet. An administrator can do it."],build:["Byg fra mine omr\xE5der","Build from my areas"],scratch:["Tegn selv","Draw it myself"],pick_areas:["Hvilke omr\xE5der er rum i huset?","Which areas are rooms in your home?"],no_floor:["Uden etage","No floor"],room:["Rum","Room"],door:["D\xF8r","Door"],window:["Vindue","Window"],opening:["\xC5bning","Opening"],thing:["Ting","Thing"],floor:["Etage","Floor"],photo:["Foto","Photo"],more:["Mere","More"],name:["Navn","Name"],area:["Omr\xE5de","Area"],none:["Ingen","None"],width:["Bredde","Width"],depth:["Dybde","Depth"],outdoor:["Udend\xF8rs","Outdoor"],flooring:["Gulv","Flooring"],entity:["Enhed","Entity"],rotate:["Drej","Rotate"],del:["Slet","Delete"],copy:["Kopier","Copy"],undo:["Fortryd","Undo"],tap_wall:["Tryk p\xE5 en v\xE6g","Tap a wall"],choose_thing:["V\xE6lg en ting","Choose a thing"],photo_txt:["Brug et billede af plantegningen som underlag. Det bliver i din Home Assistant.","Use a picture of your floor plan as a guide. It stays in your Home Assistant."],photo_w:["Billedets bredde i meter","Picture width in metres"],photo_pick:["V\xE6lg billede","Choose picture"],photo_del:["Fjern billedet","Remove picture"],export:["Hent planen som fil","Download the plan"],import:["Indl\xE6s en plan","Load a plan"],rebuild:["Byg forfra fra omr\xE5der","Rebuild from areas"],home_name:["Husets navn","Home name"],north:["Nord er (grader fra op)","North is (degrees from up)"],season:["Pynt","Decorations"],auto:["F\xF8lger datoen","Follows the date"],off:["Ingen","None"],christmas:["Jul","Christmas"],newyear:["Nyt\xE5r","New Year"],halloween:["Halloween","Halloween"],easter:["P\xE5ske","Easter"],weather:["Vejr","Weather"],weather_ent:["Vejr-enhed","Weather entity"],saved:["Gemt","Saved"],save_fail:["Kunne ikke gemme","Couldn't save"],bad_file:["Filen er ikke en RoomMate-plan","That file isn't a RoomMate plan"],discard:["Vil du kassere \xE6ndringerne?","Discard your changes?"],replace:["Det erstatter huset, du har nu. Forts\xE6t?","This replaces your current home. Continue?"],discard_yes:["Kass\xE9r","Discard"],replace_yes:["Erstat","Replace"],on:["T\xE6ndt","On"],offs:["Slukket","Off"],closed:["Lukket","Closed"],opens:["\xC5ben","Open"],unavailable:["Ikke tilg\xE6ngelig","Unavailable"],playing:["Afspiller","Playing"],start:["Start","Start"],dock:["K\xF8r hjem","Dock"],pause:["Pause","Pause"],failed:["Det virkede ikke","That didn't work"],stop:["Stop","Stop"],open_it:["\xC5bn","Open"],close_it:["Luk","Close"],docked:["I ladestationen","Docked"],cleaning:["G\xF8r rent","Cleaning"],paused:["Pause","Paused"],wood:["Tr\xE6","Wood"],dark:["M\xF8rkt tr\xE6","Dark wood"],tile:["Fliser","Tiles"],concrete:["Beton","Concrete"],carpet:["T\xE6ppe","Carpet"],grass:["Gr\xE6s","Grass"],paving:["Bel\xE6gning","Paving"],deck:["Tr\xE6terrasse","Decking"],hint:["Tr\xE6k rummene p\xE5 plads. Tr\xE6k i kanten for at \xE6ndre st\xF8rrelse.","Drag rooms into place. Drag an edge to resize."],del_floor:["Slet etagen","Delete floor"],webgl:["Browseren kan ikke vise 3D (WebGL mangler).","This browser can't show 3D (no WebGL)."]},S8={lamp:["Loftslampe","Ceiling lamp"],floorlamp:["Gulvlampe","Floor lamp"],tv:["TV","TV"],speaker:["H\xF8jttaler","Speaker"],vacuum:["Robotst\xF8vsuger","Robot vacuum"],sensor:["Sensor","Sensor"],plug:["Stikkontakt","Smart plug"],radiator:["Radiator","Radiator"],printer3d:["3D-printer","3D printer"],sofa:["Sofa","Sofa"],armchair:["L\xE6nestol","Armchair"],coffee:["Sofabord","Coffee table"],table:["Spisebord","Dining table"],roundtable:["Rundt bord","Round table"],chair:["Stol","Chair"],desk:["Skrivebord","Desk"],shelf:["Reol","Bookshelf"],dresser:["Kommode","Dresser"],wardrobe:["Kl\xE6deskab","Wardrobe"],bed:["Dobbeltseng","Double bed"],single:["Enkeltseng","Single bed"],rug:["Gulvt\xE6ppe","Rug"],plant:["Plante","Plant"],fireplace:["Br\xE6ndeovn","Fireplace"],stairs:["Trappe","Stairs"],counter:["K\xF8kkenbord","Kitchen counter"],island:["K\xF8kken\xF8","Kitchen island"],fridge:["K\xF8leskab","Fridge"],stove:["Komfur","Stove"],dishwasher:["Opvaskemaskine","Dishwasher"],washer:["Vaskemaskine","Washing machine"],toilet:["Toilet","Toilet"],sink:["H\xE5ndvask","Sink"],shower:["Brus","Shower"],bathtub:["Badekar","Bathtub"],lounger:["Liggestol","Lounger"],tree:["Tr\xE6","Tree"],hedge:["H\xE6k","Hedge"],bbq:["Grill","Barbecue"],car:["Bil","Car"],bike:["Cykel","Bike"]},g8=i=>{let e=(i||"en").startsWith("da")?0:1,t=C=>(Wt[C]||S8[C]||[C,C])[e];return t.lang=e?"en":"da",t},IM={...Wt,...S8},Xt=Object.keys(S8);var F2=i=>(i||"").split(".")[0],G9=["unavailable","unknown"],qt=["light","switch","fan","cover","climate","media_player","vacuum","lock","humidifier","binary_sensor","sensor"],ta=["door","window","garage_door","opening","motion","occupancy","presence","smoke","moisture","gas","carbon_monoxide"],Ca=["temperature","humidity","carbon_dioxide","power","pm25","illuminance"],_3=["door","window","garage_door","opening"],b7={};function b3(i){if(b7.e===i.entities&&b7.d===i.devices&&b7.n===Object.keys(i.states).length)return b7.idx;let e={};for(let[C,r]of Object.entries(i.entities||{})){let H=r.area_id||i.devices?.[r.device_id]?.area_id,V=i.states[C],n=F2(C);if(!H||!V||r.hidden||r.entity_category||!qt.includes(n))continue;let o=V.attributes.device_class;n==="binary_sensor"&&!ta.includes(o)||n==="sensor"&&!Ca.includes(o)||(e[H]||=[]).push(C)}let t=C=>qt.indexOf(F2(C));for(let C of Object.values(e))C.sort((r,H)=>t(r)-t(H));return b7={e:i.entities,d:i.devices,n:Object.keys(i.states).length,idx:e},e}var I0=(i,e)=>(i.states[e]?.attributes.friendly_name||i.entities?.[e]?.name||e).trim();function W9(i,e){let t=b3(i)[e]||[],C=i.states,r=new Set,H={lights:[],windows:[],doors:[],things:[]};for(let V of t){let n=F2(V),o=C[V].attributes,a=`${I0(i,V)} ${V}`.toLowerCase(),M=i.entities[V]?.device_id||V;if(n==="light"){!o.is_hue_group&&!Array.isArray(o.entity_id)&&H.lights.push(V);continue}if(n==="binary_sensor"){o.device_class==="window"?H.windows.push(V):_3.includes(o.device_class)&&H.doors.push(V);continue}if(r.has(M))continue;let l=null;n==="media_player"?l=o.device_class==="tv"||/\btv\b|fjernsyn|projektor|projector/.test(a)?"tv":"speaker":n==="vacuum"?l="vacuum":n==="climate"?l="radiator":(n==="switch"||n==="sensor")&&(l=/opvaske|dishwasher/.test(a)?"dishwasher":/vaskemaskine|tørretumbler|washer|dryer/.test(a)?"washer":/3d.?print|prusa|bambu|printer/.test(a)?"printer3d":null),!(!l||H.things.some(s=>s.kind===l&&["tv","vacuum","dishwasher","washer","printer3d"].includes(l)))&&(r.add(M),H.things.push({kind:l,entity:V}))}if(!H.lights.length){let V=t.find(n=>F2(n)==="light");V&&H.lights.push(V)}return H}function Z8(i,e){let t=i.states[e];if(!t||t.state!=="on")return null;let C=t.attributes.brightness;return{rgb:t.attributes.rgb_color||[255,190,112],i:C==null?.9:.3+.7*C/255}}var w7=(i,e)=>{let t=i.states[e]?.state;return t==="on"||t==="open"||t==="opening"||t==="unlocked"},y8=(i,e)=>{let t=i.states[e]?.state;return!!t&&!["off","idle","standby","paused","docked","closed",...G9].includes(t)};function X9(i,e){if(!e.area)return null;let C=i.areas?.[e.area]?.temperature_entity_id||(b3(i)[e.area]||[]).find(H=>F2(H)==="sensor"&&i.states[H].attributes.device_class==="temperature"),r=parseFloat(i.states[C]?.state);return Number.isFinite(r)?{v:r,c:/F/.test(i.states[C].attributes.unit_of_measurement||"")?(r-32)*5/9:r}:null}function _8(i){let e=Object.keys(i.states).find(C=>C.startsWith("sensor.")&&/menumate_(dagens_ret|today|tonight)/.test(C)),t=e&&i.states[e].state;return t&&![...G9,"","none","None"].includes(t)?{e,s:t}:null}function $t(i,e,t=new Date){let C=i.states["sun.sun"],r=e.weather||Object.keys(i.states).find(a=>a.startsWith("weather.")),H=i.states[r],V=H?.state||"",n=t.getHours()+t.getMinutes()/60,o=parseFloat(H?.attributes.temperature)<=(/F/.test(H?.attributes.temperature_unit||"")?32:0);return{elev:C?.attributes.elevation??45*Math.sin((n-6)/12*Math.PI),az:C?.attributes.azimuth??n*15,fall:/snowy/.test(V)?"snow":/rain|pouring/.test(V)?"rain":null,snow:/snowy/.test(V)&&(o||!H?.attributes.temperature),dull:/cloudy|rain|pouring|fog|snowy|lightning/.test(V)&&!/partly/.test(V)?1:/partly/.test(V)?.4:0}}var T7=(i,e)=>`${e.toLocaleString(i.locale?.language||i.language||"en",{minimumFractionDigits:1,maximumFractionDigits:1})}\xB0`;var Yt="M11 9C8.79 9 7 10.79 7 13S8.79 17 11 17 15 15.21 15 13 13.21 9 11 9M11 15C9.9 15 9 14.11 9 13S9.9 11 11 11 13 11.9 13 13 12.11 15 11 15M7 4H14C16.21 4 18 5.79 18 8V9H16V8C16 6.9 15.11 6 14 6H7C5.9 6 5 6.9 5 8V20H16V18H18V22H3V8C3 5.79 4.79 4 7 4M19 10.5C19 10.5 21 12.67 21 14C21 15.1 20.1 16 19 16S17 15.1 17 14C17 12.67 19 10.5 19 10.5";var Kt="M11,4H13V16L18.5,10.5L19.92,11.92L12,19.84L4.08,11.92L5.5,10.5L11,16V4Z";var Qt="M9,11H15V8L19,12L15,16V13H9V16L5,12L9,8V11M2,20V4H4V20H2M20,20V4H22V20H20Z";var Jt="M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z";var jt="M13,20H11V8L5.5,13.5L4.08,12.08L12,4.16L19.92,12.08L18.5,13.5L13,8V20Z";var eC="M20 19V3H4V19H2V21H22V19H20M16 9H18V11H16V9M14 11H6V9H14V11M18 7H16V5H18V7M14 5V7H6V5H14M6 19V13H14V14.82C13.55 15.14 13.25 15.66 13.25 16.25C13.25 17.22 14.03 18 15 18S16.75 17.22 16.75 16.25C16.75 15.66 16.45 15.13 16 14.82V13H18V19H6Z";var tC="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z";var CC="M19,21H8V7H19M19,5H8A2,2 0 0,0 6,7V21A2,2 0 0,0 8,23H19A2,2 0 0,0 21,21V7A2,2 0 0,0 19,5M16,1H4A2,2 0 0,0 2,3V17H4V3H16V1Z";var iC="M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19M8,9H16V19H8V9M15.5,4L14.5,3H9.5L8.5,4H5V6H19V4H15.5Z";var rC="M8,3C6.89,3 6,3.89 6,5V21H18V5C18,3.89 17.11,3 16,3H8M8,5H16V19H8V5M13,11V13H15V11H13Z";var HC="M12,3C10.89,3 10,3.89 10,5H3V19H2V21H22V19H21V5C21,3.89 20.11,3 19,3H12M12,5H19V19H12V5M5,11H7V13H5V11Z";var VC="M16,12A2,2 0 0,1 18,10A2,2 0 0,1 20,12A2,2 0 0,1 18,14A2,2 0 0,1 16,12M10,12A2,2 0 0,1 12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12M4,12A2,2 0 0,1 6,10A2,2 0 0,1 8,12A2,2 0 0,1 6,14A2,2 0 0,1 4,12Z";var nC="M12,11A1,1 0 0,0 11,12A1,1 0 0,0 12,13A1,1 0 0,0 13,12A1,1 0 0,0 12,11M12.5,2C17,2 17.11,5.57 14.75,6.75C13.76,7.24 13.32,8.29 13.13,9.22C13.61,9.42 14.03,9.73 14.35,10.13C18.05,8.13 22.03,8.92 22.03,12.5C22.03,17 18.46,17.1 17.28,14.73C16.78,13.74 15.72,13.3 14.79,13.11C14.59,13.59 14.28,14 13.88,14.34C15.87,18.03 15.08,22 11.5,22C7,22 6.91,18.42 9.27,17.24C10.25,16.75 10.69,15.71 10.89,14.79C10.4,14.59 9.97,14.27 9.65,13.87C5.96,15.85 2,15.07 2,11.5C2,7 5.56,6.89 6.74,9.26C7.24,10.25 8.29,10.68 9.22,10.87C9.41,10.39 9.73,9.97 10.14,9.65C8.15,5.96 8.94,2 12.5,2Z";var oC="M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,4A8,8 0 0,1 20,12C20,14.4 19,16.5 17.3,18C15.9,16.7 14,16 12,16C10,16 8.2,16.7 6.7,18C5,16.5 4,14.4 4,12A8,8 0 0,1 12,4M14,5.89C13.62,5.9 13.26,6.15 13.1,6.54L11.81,9.77L11.71,10C11,10.13 10.41,10.6 10.14,11.26C9.73,12.29 10.23,13.45 11.26,13.86C12.29,14.27 13.45,13.77 13.86,12.74C14.12,12.08 14,11.32 13.57,10.76L13.67,10.5L14.96,7.29L14.97,7.26C15.17,6.75 14.92,6.17 14.41,5.96C14.28,5.91 14.15,5.89 14,5.89M10,6A1,1 0 0,0 9,7A1,1 0 0,0 10,8A1,1 0 0,0 11,7A1,1 0 0,0 10,6M7,9A1,1 0 0,0 6,10A1,1 0 0,0 7,11A1,1 0 0,0 8,10A1,1 0 0,0 7,9M17,9A1,1 0 0,0 16,10A1,1 0 0,0 17,11A1,1 0 0,0 18,10A1,1 0 0,0 17,9Z";var aC="M10,20V14H14V20H19V12H22L12,3L2,12H5V20H10Z";var LC="M19,19H5V5H19M19,3H5A2,2 0 0,0 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5A2,2 0 0,0 19,3M13.96,12.29L11.21,15.83L9.25,13.47L6.5,17H17.5L13.96,12.29Z";var b8="M12,2A7,7 0 0,0 5,9C5,11.38 6.19,13.47 8,14.74V17A1,1 0 0,0 9,18H15A1,1 0 0,0 16,17V14.74C17.81,13.47 19,11.38 19,9A7,7 0 0,0 12,2M9,21A1,1 0 0,0 10,22H14A1,1 0 0,0 15,21V20H9V21Z";var sC="M15 14V16A1 1 0 0 1 14 17H10A1 1 0 0 1 9 16V14A5 5 0 1 1 15 14M14 18H10V19A1 1 0 0 0 11 20H13A1 1 0 0 0 14 19M7 19V18H5V19A1 1 0 0 0 6 20H7.17A2.93 2.93 0 0 1 7 19M5 10A6.79 6.79 0 0 1 5.68 7A4 4 0 0 0 4 14.45V16A1 1 0 0 0 5 17H7V14.88A6.92 6.92 0 0 1 5 10M17 18V19A2.93 2.93 0 0 1 16.83 20H18A1 1 0 0 0 19 19V18M18.32 7A6.79 6.79 0 0 1 19 10A6.92 6.92 0 0 1 17 14.88V17H19A1 1 0 0 0 20 16V14.45A4 4 0 0 0 18.32 7Z";var MC="M12,17A2,2 0 0,0 14,15C14,13.89 13.1,13 12,13A2,2 0 0,0 10,15A2,2 0 0,0 12,17M18,8A2,2 0 0,1 20,10V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V10C4,8.89 4.9,8 6,8H7V6A5,5 0 0,1 12,1A5,5 0 0,1 17,6V8H18M12,3A3,3 0 0,0 9,6V8H15V6A3,3 0 0,0 12,3Z";var lC="M19,13H5V11H19V13Z";var dC="M10,0.2C9,0.2 8.2,1 8.2,2C8.2,3 9,3.8 10,3.8C11,3.8 11.8,3 11.8,2C11.8,1 11,0.2 10,0.2M15.67,1A7.33,7.33 0 0,0 23,8.33V7A6,6 0 0,1 17,1H15.67M18.33,1C18.33,3.58 20.42,5.67 23,5.67V4.33C21.16,4.33 19.67,2.84 19.67,1H18.33M21,1A2,2 0 0,0 23,3V1H21M7.92,4.03C7.75,4.03 7.58,4.06 7.42,4.11L2,5.8V11H3.8V7.33L5.91,6.67L2,22H3.8L6.67,13.89L9,17V22H10.8V15.59L8.31,11.05L9.04,8.18L10.12,10H15V8.2H11.38L9.38,4.87C9.08,4.37 8.54,4.03 7.92,4.03Z";var cC="M14,19H18V5H14M6,19H10V5H6V19Z";var pC="M20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18,2.9 17.35,2.9 16.96,3.29L15.12,5.12L18.87,8.87M3,17.25V21H6.75L17.81,9.93L14.06,6.18L3,17.25Z";var uC="M8,5.14V19.14L19,12.14L8,5.14Z";var hC="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z";var AC="M7.5,10.5A1.5,1.5 0 0,1 9,12A1.5,1.5 0 0,1 7.5,13.5C6.66,13.5 6,12.83 6,12A1.5,1.5 0 0,1 7.5,10.5M16.5,10.5A1.5,1.5 0 0,1 18,12A1.5,1.5 0 0,1 16.5,13.5A1.5,1.5 0 0,1 15,12A1.5,1.5 0 0,1 16.5,10.5M4.22,2H19.78C21,2 22,3 22,4.22V19.78A2.22,2.22 0 0,1 19.78,22H4.22C3,22 2,21 2,19.78V4.22A2.22,2.22 0 0,1 4.22,2M12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4Z";var mC="M12,2C14.65,2 17.19,3.06 19.07,4.93L17.65,6.35C16.15,4.85 14.12,4 12,4C9.88,4 7.84,4.84 6.35,6.35L4.93,4.93C6.81,3.06 9.35,2 12,2M3.66,6.5L5.11,7.94C4.39,9.17 4,10.57 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12C20,10.57 19.61,9.17 18.88,7.94L20.34,6.5C21.42,8.12 22,10.04 22,12A10,10 0 0,1 12,22A10,10 0 0,1 2,12C2,10.04 2.58,8.12 3.66,6.5M12,6A6,6 0 0,1 18,12C18,13.59 17.37,15.12 16.24,16.24L14.83,14.83C14.08,15.58 13.06,16 12,16C10.94,16 9.92,15.58 9.17,14.83L7.76,16.24C6.63,15.12 6,13.59 6,12A6,6 0 0,1 12,6M12,8A1,1 0 0,0 11,9A1,1 0 0,0 12,10A1,1 0 0,0 13,9A1,1 0 0,0 12,8Z";var fC="M16.89,15.5L18.31,16.89C19.21,15.73 19.76,14.39 19.93,13H17.91C17.77,13.87 17.43,14.72 16.89,15.5M13,17.9V19.92C14.39,19.75 15.74,19.21 16.9,18.31L15.46,16.87C14.71,17.41 13.87,17.76 13,17.9M19.93,11C19.76,9.61 19.21,8.27 18.31,7.11L16.89,8.53C17.43,9.28 17.77,10.13 17.91,11M15.55,5.55L11,1V4.07C7.06,4.56 4,7.92 4,12C4,16.08 7.05,19.44 11,19.93V17.91C8.16,17.43 6,14.97 6,12C6,9.03 8.16,6.57 11,6.09V10L15.55,5.55Z";var xC="M11,9H9V2H7V9H5V2H3V9C3,11.12 4.66,12.84 6.75,12.97V22H9.25V12.97C11.34,12.84 13,11.12 13,9V2H11V9M16,6V14H18.5V22H21V2C18.24,2 16,4.24 16,6Z";var vC="M12.5 7C12.5 5.89 13.39 5 14.5 5H18C19.1 5 20 5.9 20 7V9.16C18.84 9.57 18 10.67 18 11.97V14H12.5V7M6 11.96V14H11.5V7C11.5 5.89 10.61 5 9.5 5H6C4.9 5 4 5.9 4 7V9.15C5.16 9.56 6 10.67 6 11.96M20.66 10.03C19.68 10.19 19 11.12 19 12.12V15H5V12C5 10.9 4.11 10 3 10S1 10.9 1 12V17C1 18.1 1.9 19 3 19V21H5V19H19V21H21V19C22.1 19 23 18.1 23 17V12C23 10.79 21.91 9.82 20.66 10.03Z";var SC="M12,12A3,3 0 0,0 9,15A3,3 0 0,0 12,18A3,3 0 0,0 15,15A3,3 0 0,0 12,12M12,20A5,5 0 0,1 7,15A5,5 0 0,1 12,10A5,5 0 0,1 17,15A5,5 0 0,1 12,20M12,4A2,2 0 0,1 14,6A2,2 0 0,1 12,8C10.89,8 10,7.1 10,6C10,4.89 10.89,4 12,4M17,2H7C5.89,2 5,2.89 5,4V20A2,2 0 0,0 7,22H17A2,2 0 0,0 19,20V4C19,2.89 18.1,2 17,2Z";var gC="M18,18H6V6H18V18Z";var ZC="M15 13V5A3 3 0 0 0 9 5V13A5 5 0 1 0 15 13M12 4A1 1 0 0 1 13 5V8H11V5A1 1 0 0 1 12 4Z";var yC="M16.95,16.95L14.83,14.83C15.55,14.1 16,13.1 16,12C16,11.26 15.79,10.57 15.43,10L17.6,7.81C18.5,9 19,10.43 19,12C19,13.93 18.22,15.68 16.95,16.95M12,5C13.57,5 15,5.5 16.19,6.4L14,8.56C13.43,8.21 12.74,8 12,8A4,4 0 0,0 8,12C8,13.1 8.45,14.1 9.17,14.83L7.05,16.95C5.78,15.68 5,13.93 5,12A7,7 0 0,1 12,5M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12C22,6.47 17.5,2 12,2Z";var _C="M12.5,8C9.85,8 7.45,9 5.6,10.6L2,7V16H11L7.38,12.38C8.77,11.22 10.54,10.5 12.5,10.5C16.04,10.5 19.05,12.81 20.1,16L22.47,15.22C21.08,11.03 17.15,8 12.5,8Z";var bC="M2,2H8V4H16V2H22V8H20V16H22V22H16V20H8V22H2V16H4V8H2V2M16,8V6H8V8H6V16H8V18H16V16H18V8H16M4,4V6H6V4H4M18,4V6H20V4H18M4,18V20H6V18H4M18,18V20H20V18H18Z";var wC="M21 20V2H3V20H1V23H23V20M19 4V11H13V4M5 4H11V11H5M5 20V13H11V20M13 20V13H19V20Z";var TC="M21 20V2H3V20H1V23H23V20M19 4V11H17V4M5 4H7V11H5M5 20V13H7V20M9 20V4H15V20M17 20V13H19V20Z";var OC={edit:pC,bulb:b8,bulbs:sC,door:HC,window:TC,food:xC,heat:ZC,back:Jt,close:tC,undo:_C,room:bC,doorc:rC,winc:wC,open:Qt,sofa:vC,photo:LC,more:VC,rotate:fC,del:iC,copy:CC,plus:hC,light:b8,switch:AC,fan:nC,cover:eC,climate:yC,media_player:SC,vacuum:mC,lock:MC,humidifier:Yt,binary_sensor:dC,sensor:oC,play:uC,pause:cC,up:jt,down:Kt,stop:gC,home:aC,minus:lC},_2=i=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${OC[i]||OC.sensor}"/></svg>`,Y1=i=>String(i??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),EC=`
:host{display:block;--ink:#f6efe3;--dim:#b9ad9c;--sheet:#1b1816;--line:#3a332d;--amber:#ffb347;--ember:#f2742c;--r:14px;font:15px/1.35 var(--ha-font-family-body,ui-rounded,"SF Pro Rounded",system-ui,sans-serif);color:var(--ink)}
*{box-sizing:border-box}[hidden]{display:none!important}
.rm{position:relative;height:100%;overflow:hidden;background:#14161d;border-radius:inherit;isolation:isolate}
.sky{position:absolute;inset:0;transition:opacity .6s}.gl{position:absolute;inset:0}.gl canvas{display:block;touch-action:none;outline:0}
button,input,select{font:inherit;color:inherit}button{border:0;background:none;cursor:pointer;-webkit-tap-highlight-color:transparent}
:is(button,input,select):focus-visible{outline:2px solid var(--amber);outline-offset:2px}
.ic{width:20px;height:20px;fill:currentColor;flex:none;display:block}
.bar{position:absolute;left:12px;right:12px;display:flex;gap:8px;align-items:center;pointer-events:none}.bar>*{pointer-events:auto}
.top{top:12px}.bot{bottom:calc(12px + env(safe-area-inset-bottom,0px));justify-content:center}
.scroll{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;flex:1;min-width:0}.scroll::-webkit-scrollbar{display:none}
.chip{display:inline-flex;align-items:center;gap:7px;height:44px;padding:0 14px;border-radius:22px;background:rgba(27,24,22,.86);white-space:nowrap;flex:none;font-weight:600}
.chip.sq{width:44px;padding:0;justify-content:center}.chip .ic{color:var(--dim)}.chip.on .ic{color:var(--amber)}.chip.warn .ic{color:var(--ember)}
.chip span{max-width:46vw;overflow:hidden;text-overflow:ellipsis}
.seg{display:flex;background:rgba(27,24,22,.86);border-radius:24px;padding:4px;max-width:100%;overflow-x:auto;scrollbar-width:none}
.seg button{height:40px;padding:0 15px;border-radius:20px;color:var(--dim);font-weight:600;white-space:nowrap}.seg button[aria-pressed=true]{background:var(--amber);color:#241703}
.labels{position:absolute;inset:0;pointer-events:none;overflow:hidden}
.lb{position:absolute;left:0;top:0;will-change:transform;white-space:nowrap;text-align:center;font-weight:650;font-size:13px;padding:3px 9px;border-radius:11px;background:rgba(20,17,15,.68)}
.lb b{font-weight:500;color:#ffd9a3;margin-left:5px;font-variant-numeric:tabular-nums}
.pin{position:absolute;left:0;top:0;width:30px;height:30px;border-radius:50%;background:var(--ember);color:#fff;display:grid;place-items:center}.pin .ic{width:18px;height:18px}
.sheet{position:absolute;left:0;right:0;bottom:0;max-height:52%;background:var(--sheet);border-radius:20px 20px 0 0;display:flex;flex-direction:column;padding-bottom:env(safe-area-inset-bottom,0px);animation:up .28s cubic-bezier(.2,.8,.3,1)}
@keyframes up{from{transform:translateY(40%);opacity:0}}
.sheet header{display:flex;align-items:center;gap:6px;padding:8px 8px 4px}.sheet h2{font-size:19px;margin:0;font-weight:700;flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.sheet h2 small{font-size:14px;color:#ffd9a3;font-weight:500;margin-left:8px}
.ib{width:44px;height:44px;border-radius:50%;display:grid;place-items:center;flex:none}
.rows{overflow-y:auto;padding:0 12px 14px;overscroll-behavior:contain}
.row{display:flex;align-items:center;gap:10px;min-height:52px;border-top:1px solid var(--line)}.row:first-child{border:0}
.row>.ic{color:var(--dim)}.row.on>.ic{color:var(--amber)}.row .nm{flex:1;min-width:0;text-align:left;padding:6px 0}.row .nm div{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.row small{color:var(--dim);display:block}
.row.off{opacity:.55}
.sw{width:50px;height:30px;border-radius:15px;background:#4a423b;position:relative;flex:none;transition:background .15s}.sw:after{content:"";position:absolute;left:3px;top:3px;width:24px;height:24px;border-radius:50%;background:#fff;transition:transform .15s}.sw[aria-checked=true]{background:var(--ember)}.sw[aria-checked=true]:after{transform:translateX(20px)}
.val{font-weight:650;font-variant-numeric:tabular-nums}
input[type=range]{-webkit-appearance:none;appearance:none;height:30px;width:100%;background:none;margin:0;touch-action:pan-y}
input[type=range]::-webkit-slider-runnable-track{height:8px;border-radius:4px;background:linear-gradient(90deg,#4a3320,var(--amber))}input[type=range]::-moz-range-track{height:8px;border-radius:4px;background:linear-gradient(90deg,#4a3320,var(--amber))}
input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:24px;height:24px;border-radius:50%;background:#fff;margin-top:-8px}input[type=range]::-moz-range-thumb{width:24px;height:24px;border:0;border-radius:50%;background:#fff}
.btn{height:44px;padding:0 18px;border-radius:22px;font-weight:650;background:#37302a;display:inline-flex;align-items:center;justify-content:center;gap:8px;white-space:nowrap}.btn.p{background:var(--amber);color:#241703}.btn.r{color:#ff9b7d}.btn:disabled{opacity:.4}
.toast{position:absolute;left:50%;bottom:84px;transform:translateX(-50%);background:#f6efe3;color:#241a10;font-weight:650;padding:10px 16px;border-radius:20px;z-index:9;max-width:86%}
.hello{position:absolute;inset:0;display:grid;place-items:center;padding:20px;overflow:auto;background:#1b1816;z-index:4}.hello>div{max-width:440px;width:100%}.hello h2{font-size:27px;line-height:1.15;margin:0 0 10px}.hello p{color:var(--dim);margin:0 0 20px}.acts{display:flex;flex-wrap:wrap;gap:10px;margin-top:20px}
.ck{display:flex;align-items:center;gap:12px;min-height:44px}.ck input{width:22px;height:22px;accent-color:var(--amber)}.hello h3{font-size:14px;color:var(--dim);margin:16px 0 2px;font-weight:600}
.scale{position:absolute;right:12px;bottom:72px;display:flex;align-items:center;gap:7px;font-size:12px;font-weight:600;background:rgba(27,24,22,.86);padding:6px 11px;border-radius:14px}.scale i{width:84px;height:8px;border-radius:4px;background:linear-gradient(90deg,#3f7fd0,#5fb7b0,#e8c55a,#e8793a,#c93b2f)}
/* editor */
.ed{position:absolute;inset:0;z-index:5;background:#221e1b;display:flex;flex-direction:column}.ed .hd{display:flex;gap:6px;align-items:center;padding:8px}.ed .hd .scroll{gap:4px}
.tab{height:44px;padding:0 14px;border-radius:22px;color:var(--dim);font-weight:600;white-space:nowrap}.tab[aria-pressed=true]{background:#37302a;color:var(--ink)}
.cv{flex:1;min-height:0;position:relative;background:#f3ecdf}.cv svg{position:absolute;inset:0;width:100%;height:100%;touch-action:none;user-select:none;-webkit-user-select:none}
.hint{position:absolute;left:12px;right:12px;top:10px;text-align:center;color:#6d5f4e;font-weight:600;font-size:13px;pointer-events:none}
.tools{display:flex;justify-content:space-around;padding:6px 4px calc(6px + env(safe-area-inset-bottom,0px))}.tools button{flex:1;max-width:96px;min-height:52px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;font-size:12px;font-weight:600;color:var(--dim);border-radius:12px}.tools button[aria-pressed=true]{background:var(--amber);color:#241703}
.insp{padding:10px 12px calc(12px + env(safe-area-inset-bottom,0px));display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px}.insp .full{grid-column:1/-1}
.insp label{display:block;font-size:13px;color:var(--dim);font-weight:600}.insp :is(input:not([type=checkbox]),select){width:100%;height:44px;border-radius:10px;border:1px solid var(--line);background:#2a2521;padding:0 11px;margin-top:4px;font-size:16px}
.ft{flex:none;max-height:54%;overflow-y:auto;overscroll-behavior:contain}.ft>.hd{position:sticky;top:0;background:#221e1b;z-index:1}
.cat{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:8px;padding:6px 12px 14px}.cat button{min-height:48px;border-radius:12px;background:#2e2824;font-size:13.5px;font-weight:600;padding:6px}
@container (min-width:760px){.sheet{left:auto;right:14px;top:70px;bottom:14px;width:350px;max-height:none;border-radius:20px;height:fit-content;max-height:calc(100% - 84px)}.insp{grid-template-columns:repeat(4,1fr)}.tools{justify-content:center}}
.rm{container-type:size}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}`;var Ha={lamp:["light","switch"],floorlamp:["light","switch"],tv:["media_player"],speaker:["media_player"],vacuum:["vacuum"],radiator:["climate","switch","sensor"],fireplace:["climate","switch","binary_sensor"]},RC={bath:"#cfe0e2",kitchen:"#f0ddb4",living:"#f3d3b3",bed:"#dcd3e6",kid:"#d8e4c4",office:"#d3dcea",hall:"#e6ddcf",outdoor:"#c8d9ae",room:"#eadfce"},O7=i=>Math.round(i*10)/10,PC=i=>JSON.parse(JSON.stringify(i)),BC=(i,e,t,C)=>new Promise(r=>{let H=document.createElement("div");H.className="hello",H.style.zIndex=8,H.innerHTML=`<div role="alertdialog"><h2>${Y1(e)}</h2><div class="acts"><button class="btn p" data-y>${C}</button><button class="btn" data-n>${t("cancel")}</button></div></div>`,H.onclick=V=>{let n=V.target.closest("button");n&&(H.remove(),r("y"in n.dataset))},i.appendChild(H),H.querySelector("[data-n]").focus()});function w8(i,e,t,C,r){let H=Object.values(e.floors||{}).sort((l,s)=>(l.level??0)-(s.level??0)),V=Object.values(e.areas||{}),n=[...H.map(l=>({id:l.floor_id,name:l.name,areas:V.filter(s=>s.floor_id===l.floor_id)})),{id:null,name:t("no_floor"),areas:V.filter(l=>!l.floor_id||!e.floors?.[l.floor_id])}].filter(l=>l.areas.length),o=document.createElement("div");o.className="hello",o.innerHTML=`<div><h2>${t("pick_areas")}</h2>${n.map((l,s)=>`<h3>${Y1(l.name)}</h3>${l.areas.map(L=>`<label class="ck"><input type="checkbox" data-g="${s}" value="${Y1(L.area_id)}" ${(l.id||!H.length)&&!/server|netværk|network|system/i.test(L.name+l.name)?"checked":""}>${Y1(L.name)}</label>`).join("")}`).join("")}<div class="acts"><button class="btn p" data-ok>${t("build")}</button><button class="btn" data-no>${t("cancel")}</button></div></div>`;let a=o.querySelector("[data-ok]"),M=()=>{a.disabled=!o.querySelector("input:checked")};o.addEventListener("change",M),M(),o.querySelector("[data-no]").onclick=()=>{o.remove(),r?.()},a.onclick=()=>{let l=n.map((s,L)=>({name:s.id||H.length?s.name:t("floor")+" 1",areas:[...o.querySelectorAll(`input[data-g="${L}"]:checked`)].map(d=>({id:d.value,name:e.areas[d.value].name,...W9(e,d.value)}))}));o.remove(),C(It(l))},i.appendChild(o)}var q9=class{constructor(e,{plan:t,hass:C,t:r,floor:H,save:V,close:n,toast:o}){Object.assign(this,{host:e,hass:C,t:r,save:V,close:n,toast:o,plan:PC(t)}),this.plan.floors.length||this.plan.floors.push({id:s5("f"),name:r("floor")+" 1",rooms:[],openings:[],items:[]}),this.fi=Math.max(0,this.plan.floors.findIndex(a=>a.id===H)),this.hist=[],this.tool=null,this.sel=null,this.ptr=new Map,this.orig=JSON.stringify(this.plan),this.el=document.createElement("div"),this.el.className="ed",this.el.innerHTML='<div class="hd"></div><div class="cv"><svg></svg><div class="hint"></div></div><div class="ft"></div>',e.appendChild(this.el),this.svg=this.el.querySelector("svg"),this.ft=this.el.querySelector(".ft"),this.events(),requestAnimationFrame(()=>{this.fit(),this.all()}),this.ro=new ResizeObserver(()=>{this.fitted||this.fit(),this.draw()}),this.ro.observe(this.svg)}get f(){return this.plan.floors[this.fi]}remove(){this.ro.disconnect(),this.el.remove()}mark(){this.hist.push(JSON.stringify(this.plan)),this.hist.length>60&&this.hist.shift()}undo(){let e=this.hist.pop();e&&(this.plan=JSON.parse(e),this.fi=Math.min(this.fi,this.plan.floors.length-1),this.sel=null,this.all())}fit(){let e=this.svg.clientWidth,t=this.svg.clientHeight;if(!e||!t)return;let C=y3(this.f),r=C.x1-C.x0,H=C.y1-C.y0;this.s=Math.min((e-50)/r,(t-80)/H,110),this.ox=(e-r*this.s)/2-C.x0*this.s,this.oy=(t-H*this.s)/2+8-C.y0*this.s,this.fitted=!0}all(){this.head(),this.draw(),this.foot()}head(){let e=this.el.querySelector(".hd"),t=this.t;e.innerHTML=`<button class="ib" data-a="close" aria-label="${t("cancel")}">${_2("close")}</button><div class="scroll">${this.plan.floors.map((C,r)=>`<button class="tab" data-f="${r}" aria-pressed="${r===this.fi}">${Y1(C.name)}</button>`).join("")}<button class="ib" data-a="addf" aria-label="${t("floor")}">${_2("plus")}</button></div><button class="ib" data-a="undo" aria-label="${t("undo")}" ${this.hist.length?"":"disabled style='opacity:.35'"}>${_2("undo")}</button><button class="btn p" data-a="save">${t("save")}</button>`,e.onclick=async C=>{let r=C.target.closest("button");if(r){if(r.dataset.f)+r.dataset.f===this.fi?this.panel("floor"):(this.fi=+r.dataset.f,this.sel=null,this.tool=null,this.fit(),this.all());else if(r.dataset.a==="undo")this.undo();else if(r.dataset.a==="addf"){this.mark();let H=this.f;this.plan.floors.push({id:s5("f"),name:`${t("floor")} ${this.plan.floors.length+1}`,rooms:[],openings:[],items:[]}),this.fi=this.plan.floors.length-1,this.sel=null,this.all()}else if(r.dataset.a==="close")(JSON.stringify(this.plan)===this.orig||await BC(this.el,t("discard"),t,t("discard_yes")))&&this.close();else if(r.dataset.a==="save"){r.disabled=!0;let H=PC(this.plan);for(let V of H.floors){let n=A0(V);V.openings=V.openings.filter(o=>n.some(a=>F9(a,o)))}H.floors=H.floors.filter(V=>V.rooms.length||V.items.length||H.floors.length===1),await this.save(H)?this.close():r.disabled=!1}}}}X(e){return e*this.s+this.ox}Y(e){return e*this.s+this.oy}draw(){if(!this.s)return;let e=this.f,t=this.s,C=L=>this.X(L).toFixed(1),r=L=>this.Y(L).toFixed(1),H=[],V=this.sel,n=this.svg.clientWidth,o=this.svg.clientHeight;for(let L=Math.ceil(-this.ox/t);L*t+this.ox<n;L++)H.push(`<line x1="${C(L)}" y1="0" x2="${C(L)}" y2="${o}" stroke="#e0d6c4"/>`);for(let L=Math.ceil(-this.oy/t);L*t+this.oy<o;L++)H.push(`<line x1="0" y1="${r(L)}" x2="${n}" y2="${r(L)}" stroke="#e0d6c4"/>`);e.photo&&H.push(`<image href="${Y1(e.photo.src)}" x="${C(e.photo.x)}" y="${r(e.photo.y)}" width="${e.photo.w*t}" height="${e.photo.w*e.photo.ratio*t}" preserveAspectRatio="none" opacity=".6" ${this.tool==="photo"?'data-photo="1"':""}/>`);let a=L=>L.toLocaleString(this.t.lang,{minimumFractionDigits:1,maximumFractionDigits:1});for(let L of e.rooms)H.push(`<rect data-id="${L.id}" x="${C(L.x)}" y="${r(L.y)}" width="${L.w*t}" height="${L.d*t}" fill="${RC[L.outdoor?"outdoor":L.kind]||RC.room}" fill-opacity="${e.photo?.45:1}" ${L.outdoor?'stroke="#8fa56f" stroke-dasharray="6 5" stroke-width="2"':""}/>`);for(let L of D9(e)){let d=L.o==="h",A=Math.max(4,.12*t);H.push(d?`<rect pointer-events="none" x="${C(L.a)}" y="${this.Y(L.c)-A/2}" width="${(L.b-L.a)*t}" height="${A}" fill="${L.h<1?"#b8d3dc":"#4a4038"}"/>`:`<rect pointer-events="none" x="${this.X(L.c)-A/2}" y="${r(L.a)}" width="${A}" height="${(L.b-L.a)*t}" fill="${L.h<1?"#b8d3dc":"#4a4038"}"/>`)}let M=[...e.items].sort((L,d)=>(d.kind==="rug")-(L.kind==="rug"));for(let L of M){let[d,A]=Z3(L),p=V===L.id,c=["lamp","floorlamp"].includes(L.kind),x=p?"#f2742c":L.entity?"#a5601b":"#8d7d6a";if(c)H.push(`<circle data-id="${L.id}" cx="${C(L.x)}" cy="${r(L.y)}" r="${Math.max(9,.2*t)}" fill="${L.entity?"#ffc861":"#fff"}" stroke="${x}" stroke-width="2.5"/>`);else{let g=Math.max(d,A)<.3,m=g?.3:d,Z=g?.3:A;H.push(`<rect data-id="${L.id}" x="${C(L.x-m/2)}" y="${r(L.y-Z/2)}" width="${m*t}" height="${Z*t}" rx="${Math.min(6,.07*t)}" fill="${p?"#ffe3cc":L.kind==="rug"?"#e3b79e":"#fffaf0"}" fill-opacity="${L.kind==="rug"?.6:.95}" stroke="${x}" stroke-width="${p?2.5:1.4}"/>`);let v=(L.rot||0)*Math.PI/180,_=((L.rot||0)%180?d:A)/2-.07;if(!g&&L.kind!=="rug"){let h=L.x-Math.sin(v)*_,S=L.y-Math.cos(v)*_,b=((L.rot||0)%180?A:d)/2-.06;H.push(`<line pointer-events="none" x1="${C(h-Math.cos(v)*b)}" y1="${r(S-Math.sin(v)*b)}" x2="${C(h+Math.cos(v)*b)}" y2="${r(S+Math.sin(v)*b)}" stroke="${x}" stroke-width="2.5" stroke-linecap="round"/>`)}}}for(let L of e.rooms){let d=Math.max(11,Math.min(15,L.w*t/(L.name.length*.62+1)));H.push(`<text pointer-events="none" x="${C(L.x+L.w/2)}" y="${r(L.y+L.d/2)}" text-anchor="middle" font-size="${d}" font-weight="700" fill="#33291f" stroke="#f8f1e4" stroke-width="4" stroke-linejoin="round" paint-order="stroke">${Y1(L.name)}</text>`)}let l=A0(e);for(let L of e.openings){let d=L.dir==="h",A=V===L.id,p=!l.some(g=>F9(g,L)),c=p?"#c8321e":A?"#f2742c":L.entity?"#a5601b":"#7d8d92";H.push(`<line pointer-events="none" x1="${C(L.x-(d?L.w/2:0))}" y1="${r(L.y-(d?0:L.w/2))}" x2="${C(L.x+(d?L.w/2:0))}" y2="${r(L.y+(d?0:L.w/2))}" stroke="${c}" stroke-width="${L.type==="opening"?2:L.type==="window"?5:3}" ${L.type==="opening"?'stroke-dasharray="5 5"':""}/>`),L.type==="door"&&H.push(`<path pointer-events="none" d="${d?`M${C(L.x-L.w/2)} ${r(L.y)} V${r(L.y-L.w)} A${L.w*t} ${L.w*t} 0 0 1 ${C(L.x+L.w/2)} ${r(L.y)}`:`M${C(L.x)} ${r(L.y+L.w/2)} H${C(L.x-L.w)} A${L.w*t} ${L.w*t} 0 0 1 ${C(L.x)} ${r(L.y-L.w/2)}`}" fill="none" stroke="${c}" stroke-width="1.6"/>`);let x=26;H.push(d?`<rect data-id="${L.id}" x="${C(L.x-L.w/2)}" y="${this.Y(L.y)-x/2}" width="${L.w*t}" height="${x}" fill="transparent"/>`:`<rect data-id="${L.id}" x="${this.X(L.x)-x/2}" y="${r(L.y-L.w/2)}" width="${x}" height="${L.w*t}" fill="transparent"/>`)}let s=e.rooms.find(L=>L.id===V);if(s){H.push(`<rect pointer-events="none" x="${C(s.x)}" y="${r(s.y)}" width="${s.w*t}" height="${s.d*t}" fill="none" stroke="#f2742c" stroke-width="3"/>`);for(let[L,d,A]of[["n",s.x+s.w/2,s.y],["s",s.x+s.w/2,s.y+s.d],["w",s.x,s.y+s.d/2],["e",s.x+s.w,s.y+s.d/2]])H.push(`<circle data-h="${L}" cx="${C(d)}" cy="${r(A)}" r="22" fill="transparent"/><circle pointer-events="none" cx="${C(d)}" cy="${r(A)}" r="8.5" fill="#fff" stroke="#f2742c" stroke-width="3"/>`);H.push(`<text pointer-events="none" x="${C(s.x+s.w/2)}" y="${this.Y(s.y+s.d/2)+17}" text-anchor="middle" font-size="12" font-weight="600" fill="#6d5f4e" stroke="#f8f1e4" stroke-width="3" paint-order="stroke">${a(s.w)} \xD7 ${a(s.d)} m</text>`)}this.svg.innerHTML=H.join(""),this.el.querySelector(".hint").textContent=["door","window","opening"].includes(this.tool)?this.t("tap_wall"):!V&&e.rooms.length&&!this.tool?this.t("hint"):""}find(e){let t=this.f;for(let C of["rooms","openings","items"]){let r=t[C].find(H=>H.id===e);if(r)return{o:r,k:C}}return null}events(){let e=r=>{let H=this.svg.getBoundingClientRect();return{px:r.clientX-H.left,py:r.clientY-H.top}},t=r=>({x:(r.px-this.ox)/this.s,y:(r.py-this.oy)/this.s});this.svg.addEventListener("pointerdown",r=>{this.svg.setPointerCapture(r.pointerId);let H=e(r);if(this.ptr.set(r.pointerId,H),this.ptr.size===2){this.drag?.moved&&this.drag.snap&&(this.plan=JSON.parse(this.drag.snap),this.hist.pop());let[a,M]=[...this.ptr.values()];this.drag=null,this.pinch={d:Math.hypot(a.px-M.px,a.py-M.py),s:this.s,w:t({px:(a.px+M.px)/2,py:(a.py+M.py)/2})};return}let V=t(H),n=r.target;if(["door","window","opening"].includes(this.tool)){let a=u8(this.f,V.x,V.y);if(a){this.mark();let M={id:s5("o"),type:this.tool,...N9(a,this.tool==="door"?.85:1.3)};this.f.openings.push(M),this.sel=M.id,this.tool=null,this.all()}return}let o={p:H,q:V,snap:JSON.stringify(this.plan)};if(n.dataset.photo)o.type="photo",o.o={...this.f.photo};else if(n.dataset.h)o.type="edge",o.h=n.dataset.h,this.edge(o);else if(n.dataset.id){o.type="obj",o.id=n.dataset.id;let a=this.find(o.id);o.o={...a.o},o.k=a.k,a.k==="rooms"&&this.grab(o,a.o)}else o.type="pan",o.ox=this.ox,o.oy=this.oy;this.drag=o}),this.svg.addEventListener("pointermove",r=>{if(!this.ptr.has(r.pointerId))return;let H=e(r);if(this.ptr.set(r.pointerId,H),this.pinch&&this.ptr.size===2){let[M,l]=[...this.ptr.values()],s=this.pinch;return this.s=Math.min(260,Math.max(12,s.s*Math.hypot(M.px-l.px,M.py-l.py)/s.d)),this.ox=(M.px+l.px)/2-s.w.x*this.s,this.oy=(M.py+l.py)/2-s.w.y*this.s,this.draw()}let V=this.drag;if(!V)return;if(!V.moved){if(Math.hypot(H.px-V.p.px,H.py-V.p.py)<6)return;V.moved=!0,V.type!=="pan"&&this.hist.push(V.snap),V.id&&this.sel!==V.id&&(this.sel=V.id)}let n=t(H),o=n.x-V.q.x,a=n.y-V.q.y;if(V.type==="pan")this.ox=V.ox+H.px-V.p.px,this.oy=V.oy+H.py-V.p.py;else if(V.type==="photo")this.f.photo.x=V.o.x+o,this.f.photo.y=V.o.y+a;else if(V.type==="edge")this.moveEdge(V,V.h==="n"||V.h==="s"?a:o);else if(V.k==="rooms")this.moveRoom(V,o,a);else{let M=this.find(V.id).o;if(V.k==="openings"){let l=u8(this.f,V.o.x+o,V.o.y+a,1.2);l&&Object.assign(M,N9(l,V.o.w))}else this.moveItem(M,V.o.x+o,V.o.y+a)}this.draw()});let C=r=>{this.ptr.delete(r.pointerId),this.ptr.size<2&&(this.pinch=null);let H=this.drag;this.drag=null,H&&(!H.moved&&r.type==="pointerup"&&(H.type==="obj"?this.sel=H.id:H.type==="pan"&&(this.sel=null,this.pan=null)),this.all())};this.svg.addEventListener("pointerup",C),this.svg.addEventListener("pointercancel",C),this.svg.addEventListener("wheel",r=>{r.preventDefault();let H=e(r),V=t(H);this.s=Math.min(260,Math.max(12,this.s*(r.deltaY<0?1.12:.89))),this.ox=H.px-V.x*this.s,this.oy=H.py-V.y*this.s,this.draw()},{passive:!1})}onEdge(e,t){return t.dir==="h"?(Math.abs(t.y-e.y)<.12||Math.abs(t.y-e.y-e.d)<.12)&&t.x>e.x&&t.x<e.x+e.w:(Math.abs(t.x-e.x)<.12||Math.abs(t.x-e.x-e.w)<.12)&&t.y>e.y&&t.y<e.y+e.d}grab(e,t){let C=this.f,r=C.rooms.filter(H=>H.id!==t.id&&!H.outdoor);e.with=[...C.items.filter(H=>$5(C,H.x,H.y)?.id===t.id),...C.openings.filter(H=>this.onEdge(t,H)&&!r.some(V=>this.onEdge(V,H)))].map(H=>({id:H.id,x:H.x,y:H.y}))}moveRoom(e,t,C){let r=this.f,H=this.find(e.id).o,V=r.rooms.filter(o=>o.id!==e.id),n=(o,a,M)=>{let l=O7(o),s=.22;for(let L of M)for(let d of[L,L-a])Math.abs(d-o)<s&&(s=Math.abs(d-o),l=d);return l};H.x=n(e.o.x+t,H.w,V.flatMap(o=>[o.x,o.x+o.w])),H.y=n(e.o.y+C,H.d,V.flatMap(o=>[o.y,o.y+o.d]));for(let o of e.with){let a=this.find(o.id).o;a.x=o.x+H.x-e.o.x,a.y=o.y+H.y-e.o.y}}edge(e){let t=this.f,C=this.find(this.sel).o,r=e.h==="n"||e.h==="s",H={n:C.y,s:C.y+C.d,w:C.x,e:C.x+C.w}[e.h],V=n=>r?n.x<C.x+C.w-.05&&n.x+n.w>C.x+.05:n.y<C.y+C.d-.05&&n.y+n.d>C.y+.05;e.c=H,e.horiz=r,e.parts=[];for(let n of t.rooms){if(n!==C&&!V(n))continue;let o=r?n.y:n.x,a=r?n.d:n.w;Math.abs(o-H)<.06?e.parts.push({id:n.id,side:"lo",lo:o,len:a}):Math.abs(o+a-H)<.06&&e.parts.push({id:n.id,side:"hi",lo:o,len:a})}e.ops=t.openings.filter(n=>n.dir===(r?"h":"v")&&Math.abs((r?n.y:n.x)-H)<.12).map(n=>n.id),e.min=Math.max(...e.parts.filter(n=>n.side==="hi").map(n=>n.lo+.8),-1e3),e.max=Math.min(...e.parts.filter(n=>n.side==="lo").map(n=>n.lo+n.len-.8),1e3),e.lines=t.rooms.filter(n=>!e.parts.some(o=>o.id===n.id)).flatMap(n=>r?[n.y,n.y+n.d]:[n.x,n.x+n.w])}moveEdge(e,t){let C=O7(e.c+t);for(let r of e.lines)Math.abs(r-e.c-t)<.2&&(C=r);C=Math.min(e.max,Math.max(e.min,C));for(let r of e.parts){let H=this.find(r.id).o,V=r.side==="lo"?C:r.lo,n=r.side==="lo"?r.lo+r.len-C:C-r.lo;e.horiz?(H.y=V,H.d=n):(H.x=V,H.w=n)}for(let r of e.ops)this.find(r).o[e.horiz?"y":"x"]=C}moveItem(e,t,C){let r=$5(this.f,t,C),[H,V]=Z3(e);if(e.x=Math.round(t*20)/20,e.y=Math.round(C*20)/20,!r)return;let n=.22,o=.08;Math.abs(t-H/2-r.x)<n?e.x=r.x+H/2+o:Math.abs(r.x+r.w-t-H/2)<n&&(e.x=r.x+r.w-H/2-o),Math.abs(C-V/2-r.y)<n?e.y=r.y+V/2+o:Math.abs(r.y+r.d-C-V/2)<n&&(e.y=r.y+r.d-V/2-o)}foot(){let e=this.t,t=this.sel&&this.find(this.sel);if(!this.pan){if(t)return this.inspect(t);this.ft.innerHTML=`<div class="tools">${[["room","room"],["door","doorc"],["window","winc"],["opening","open"],["thing","sofa"],["photo","photo"],["more","more"]].map(([C,r])=>`<button data-t="${C}" aria-pressed="${this.tool===C}">${_2(r)}${e(C)}</button>`).join("")}</div>`,this.ft.onclick=C=>{let r=C.target.closest("[data-t]")?.dataset.t;if(r)if(r==="room"){this.mark();let H=y3(this.f),V=this.f.rooms.length,n={id:s5("r"),name:e("room"),kind:"room",x:V?H.x1:0,y:V?H.y0:0,w:3,d:3};this.f.rooms.push(n),this.sel=n.id,this.fit(),this.all()}else["thing","photo","more"].includes(r)?this.panel(r):(this.tool=this.tool===r?null:r,this.all())}}}entities(e,t){let C=this.hass.states;return Object.keys(C).filter(r=>(!e||e.includes(F2(r)))&&(!t||F2(r)!=="binary_sensor"||t.includes(C[r].attributes.device_class))).map(r=>[r,I0(this.hass,r)]).sort((r,H)=>r[1].localeCompare(H[1]))}entField(e,t,C){let r=e.entity||"",H=this.entities(t,C);return`<label class="full">${this.t("entity")}<select data-p="entity"><option value="">${this.t("none")}</option>${r&&!H.some(([V])=>V===r)?`<option value="${Y1(r)}" selected>${Y1(I0(this.hass,r))}</option>`:""}${H.map(([V,n])=>`<option value="${Y1(V)}" ${V===r?"selected":""}>${Y1(n)}${n===V?"":` (${Y1(V)})`}</option>`).join("")}</select></label>`}inspect({o:e,k:t}){let C=this.t,r=(V,n,o)=>`<label>${o}<input type="number" inputmode="decimal" step="0.1" min="0.2" max="40" data-p="${V}" value="${+n.toFixed(2)}"></label>`,H;if(t==="rooms"){let V=Object.values(this.hass.areas||{}).sort((n,o)=>n.name.localeCompare(o.name));H=`<label>${C("name")}<input data-p="name" value="${Y1(e.name)}"></label><label>${C("area")}<select data-p="area"><option value="">${C("none")}</option>${V.map(n=>`<option value="${Y1(n.area_id)}" ${n.area_id===e.area?"selected":""}>${Y1(n.name)}</option>`).join("")}</select></label>${r("w",e.w,C("width"))}${r("d",e.d,C("depth"))}<label>${C("flooring")}<select data-p="floor"><option value="">${C("auto")&&"\u2013"}</option>${["wood","dark","tile","concrete","carpet","grass","paving","deck"].map(n=>`<option value="${n}" ${n===e.floor?"selected":""}>${C(n)}</option>`).join("")}</select></label><label class="ck" style="margin-top:18px"><input type="checkbox" data-p="outdoor" ${e.outdoor?"checked":""}>${C("outdoor")}</label>`}else if(t==="openings")H=`${e.type==="opening"?"":this.entField(e,["binary_sensor","cover","lock"],_3)}${r("w",e.w,C("width"))}`;else{let[V,n]=Z3({...e,rot:0});H=`${this.entField(e,Ha[e.kind])}${r("w",V,C("width"))}${r("d",n,C("depth"))}`}this.ft.innerHTML=`<div class="hd"><b style="flex:1;padding-left:8px;font-size:17px">${Y1(t==="rooms"?e.name:C(t==="items"?e.kind:e.type))}</b>${t==="items"?`<button class="ib" data-a="rot" aria-label="${C("rotate")}">${_2("rotate")}</button><button class="ib" data-a="copy" aria-label="${C("copy")}">${_2("copy")}</button>`:""}<button class="ib" data-a="del" aria-label="${C("del")}" style="color:#ff9b7d">${_2("del")}</button><button class="btn" data-a="ok">${C("done")}</button></div><div class="insp" style="padding-top:0">${H}</div>`,this.ft.onclick=V=>{let n=V.target.closest("[data-a]")?.dataset.a;if(n){if(n!=="ok"&&this.mark(),n==="rot"){e.rot=((e.rot||0)+90)%360,this.draw(),this.head();return}if(n==="copy"){let o={...e,id:s5("t"),x:e.x+.4,y:e.y+.4};delete o.entity,this.f.items.push(o),this.sel=o.id}n==="del"&&(this.f[t]=this.f[t].filter(o=>o!==e),this.sel=null),n==="ok"&&(this.sel=null),this.all()}},this.ft.onchange=V=>{let n=V.target.dataset.p;if(n){if(this.mark(),n==="outdoor")e.outdoor=V.target.checked;else if(n==="w"||n==="d"){let o=parseFloat(V.target.value.replace(",","."));o>=.1&&o<=60&&(e[n]=o)}else V.target.value.trim()?e[n]=V.target.value.trim():n!=="name"&&delete e[n];if(n==="name"&&t==="rooms"){let o=U9(e.name).kind;e.kind=o,o==="outdoor"&&(e.outdoor=!0)}n==="area"&&e.area&&e.name===C("room")&&(e.name=this.hass.areas[e.area].name,e.kind=U9(e.name).kind,this.foot()),this.head(),this.draw()}}}panel(e){let t=this.t,C=this.f,r=this.plan,H=()=>{this.pan=null,this.tool=null,this.all()};this.sel=null,this.pan=e,this.ft.onchange=null;let V=n=>`<div class="hd"><b style="flex:1;padding-left:8px;font-size:17px">${n}</b><button class="btn" data-a="ok">${t("done")}</button></div>`;if(e==="thing")this.ft.innerHTML=`${V(t("choose_thing"))}<div class="cat">${Xt.map(n=>`<button data-k="${n}">${t(n)}</button>`).join("")}</div>`,this.ft.onclick=n=>{let o=n.target.closest("[data-k]")?.dataset.k;if(n.target.closest("[data-a]"))return H();if(!o)return;this.mark();let a={x:(this.svg.clientWidth/2-this.ox)/this.s,y:(this.svg.clientHeight/2-this.oy)/this.s},M=$5(C,a.x,a.y)||C.rooms[0],l={id:s5("t"),kind:o,x:O7(M?M.x+M.w/2:a.x),y:O7(M?M.y+M.d/2:a.y),rot:0};C.items.push(l),this.pan=null,this.sel=l.id,this.all()};else if(e==="photo")this.tool="photo",this.draw(),this.ft.innerHTML=`${V(t("photo"))}<div class="insp" style="padding-top:0"><div class="full" style="color:var(--dim)">${t("photo_txt")}</div><button class="btn p" data-a="pick">${t("photo_pick")}</button>${C.photo?`<label>${t("photo_w")}<input type="number" step="0.1" min="1" max="80" value="${C.photo.w}"></label><button class="btn r" data-a="rm">${t("photo_del")}</button>`:""}<input type="file" accept="image/*" hidden></div>`,this.ft.onclick=n=>{let o=n.target.closest("[data-a]")?.dataset.a;o==="ok"&&H(),o==="pick"&&this.ft.querySelector("[type=file]").click(),o==="rm"&&(this.mark(),delete C.photo,this.panel("photo"))},this.ft.onchange=async n=>{if(n.target.type==="number"){let a=parseFloat(n.target.value);a>0&&(this.mark(),C.photo.w=a,this.draw());return}let o=n.target.files[0];if(o)try{let a=await createImageBitmap(o),M=Math.min(1,1400/Math.max(a.width,a.height)),l=document.createElement("canvas");l.width=a.width*M,l.height=a.height*M,l.getContext("2d").drawImage(a,0,0,l.width,l.height);let s=y3(C);this.mark(),C.photo={src:l.toDataURL("image/jpeg",.72),x:s.x0,y:s.y0,w:C.rooms.length?O7(s.x1-s.x0):10,ratio:l.height/l.width},this.fit(),this.panel("photo")}catch{this.toast(t("failed"))}};else if(e==="floor")this.ft.innerHTML=`${V(t("floor"))}<div class="insp" style="padding-top:0"><label>${t("name")}<input value="${Y1(C.name)}"></label>${r.floors.length>1?`<button class="btn r" data-a="del" style="align-self:end">${t("del_floor")}</button>`:""}</div>`,this.ft.onchange=n=>{n.target.value.trim()&&(this.mark(),C.name=n.target.value.trim(),this.head())},this.ft.onclick=n=>{let o=n.target.closest("[data-a]")?.dataset.a;o==="del"&&(this.mark(),r.floors.splice(this.fi,1),this.fi=0,this.fit()),o&&H()};else{let n=this.entities(["weather"]);this.ft.innerHTML=`${V(t("more"))}<div class="insp" style="padding-top:0"><label>${t("season")}<select data-p="season">${["auto","off","christmas","newyear","easter","halloween"].map(o=>`<option value="${o}" ${o===(r.season||"auto")?"selected":""}>${t(o)}</option>`).join("")}</select></label><label>${t("weather_ent")}<select data-p="weather"><option value="">\u2013</option>${n.map(([o,a])=>`<option value="${Y1(o)}" ${o===r.weather?"selected":""}>${Y1(a)}</option>`).join("")}</select></label><label class="full">${t("north")}<input type="number" min="0" max="359" data-p="north" value="${r.north||0}"></label>${this.hass.demo?"":`<button class="btn" data-a="exp">${t("export")}</button>`}<button class="btn" data-a="imp">${t("import")}</button><button class="btn r full" data-a="re">${t("rebuild")}</button><input type="file" accept=".json,application/json" hidden></div>`,this.ft.onchange=async o=>{if(o.target.type==="file"){try{let M=JSON.parse(await o.target.files[0].text());if(!Array.isArray(M.floors)||!M.floors.every(l=>Array.isArray(l.rooms)&&Array.isArray(l.items)&&Array.isArray(l.openings))||(this.mark(),this.plan={...y7(),...M},!this.plan.floors.length))throw 0;this.fi=0,this.fit(),H()}catch{this.toast(t("bad_file"))}return}this.mark();let a=o.target.dataset.p;a==="north"?r.north=parseFloat(o.target.value)||0:o.target.value?r[a]=o.target.value:delete r[a],this.head()},this.ft.onclick=o=>{let a=o.target.closest("[data-a]")?.dataset.a;if(a==="ok"&&H(),a==="imp"&&this.ft.querySelector("[type=file]").click(),a==="exp"){let M=document.createElement("a");M.href=URL.createObjectURL(new Blob([JSON.stringify(r)],{type:"application/json"})),M.download="roommate-plan.json",M.click(),setTimeout(()=>URL.revokeObjectURL(M.href),5e3)}a==="re"&&w8(this.el,this.hass,t,async M=>{await BC(this.el,t("replace"),t,t("replace_yes"))&&(this.mark(),this.plan={...r,floors:M.floors},this.fi=0,this.fit(),H())})}}}};var Va=(i,e)=>i.elev<-5?i.dull>.5?"linear-gradient(#0f1116,#242428 60%,#2c2927)":"linear-gradient(#0a0d18,#191a2b 55%,#30262a)":i.elev<7?i.dull>.5?"linear-gradient(#4a4c59,#85797a 60%,#a78f80)":"linear-gradient(#3b3f68,#b56a5c 55%,#f0a55f)":i.dull>.5?"linear-gradient(#83909a,#b4b8b8 60%,#cdc7bd)":"linear-gradient(#6fa6cf,#b4d2de 58%,#eadfca)",T8=class extends HTMLElement{constructor(){super();let e=this.attachShadow({mode:"open"});e.innerHTML=`<style>${EC}</style><div class="rm"><div class="sky"></div><div class="gl"></div><div class="labels"></div><div class="bar top"></div><div class="bar bot"></div><div class="scale" hidden></div></div>`,this.$=t=>e.querySelector(t),this.rm=this.$(".rm"),this.t=g8("en"),this.room=null,this.floor=null,this.heat=!1,this.$(".top").onclick=t=>this.topTap(t),this.$(".bot").onclick=t=>this.botTap(t)}connectedCallback(){this.io||=new IntersectionObserver(([e])=>{this.vis=e.isIntersecting,this.run()}),this.io.observe(this),this.onVis||=()=>this.run(),document.addEventListener("visibilitychange",this.onVis),this.tick=setInterval(()=>this.env(),6e4),this._plan&&this.mount()}disconnectedCallback(){this.io.disconnect(),document.removeEventListener("visibilitychange",this.onVis),clearInterval(this.tick),this.sc?.dispose(),this.sc=null}run(){this.sc&&(this.vis&&!document.hidden&&!this.ed?this.sc.start():this.sc.stop())}set hass(e){let t=this._h;this._h=e,(!t||t.language!==e.language||t.locale?.language!==e.locale?.language)&&(this.t=g8(e.locale?.language||e.language),this.sheetH=null,this.paint(),(this.room||this.mode)&&this.sheet(!0)),this.ed&&(this.ed.hass=e),(!t||this.changed(t,e))&&this.state(),(!t||t.states["sun.sun"]!==e.states["sun.sun"]||t.states[this.we]!==e.states[this.we])&&this.env()}get hass(){return this._h}set plan(e){this._plan=e||y7(),this.isConnected&&this.mount()}get plan(){return this._plan}set config(e){this.cfg=e||{}}watch(){let e=new Set,t=b3(this._h),C=this._plan;this.we=C.weather||Object.keys(this._h.states).find(H=>H.startsWith("weather."));for(let H of C.floors){for(let V of[...H.items,...H.openings])V.entity&&e.add(V.entity);for(let V of H.rooms)if(V.area){(t[V.area]||[]).forEach(o=>e.add(o));let n=this._h.areas?.[V.area]?.temperature_entity_id;n&&e.add(n)}}let r=_8(this._h);r&&e.add(r.e),this.ents=e,this.reg=this._h.entities}changed(e,t){if(!this.ents||this.reg!==t.entities)return!0;for(let C of this.ents)if(e.states[C]!==t.states[C])return!0;return!1}mount(){if(!this._h)return;if(this.watch(),this.$(".hello")?.remove(),!this._plan.floors.some(t=>t.rooms.length))return this.sc?.dispose(),this.sc=null,this.paint(),this.hello();if(!this.sc)try{this.sc=new z9(this.$(".gl"),{pads:()=>this.pads(),room:()=>this.room,drawn:()=>this.labels(),tap:t=>this.tap(t),hold:t=>this.hold(t)})}catch(t){console.error("RoomMate",t),this.$(".gl").innerHTML=`<div class="hello"><p>${this.t("webgl")}</p></div>`;return}this.floor&&!this._plan.floors.some(t=>t.id===this.floor)&&(this.floor=null),this.floor===null&&this.cfg?.floor&&(this.floor=this._plan.floors.find(t=>t.name===this.cfg.floor)?.id||null),this.sc.shown=this.floor,this.env(),this.sc.build(this._plan),this.state(),this.paint(),this.sc.frame(this.room,!0),this.run()}hello(){let e=this.t,t=document.createElement("div");t.className="hello",t.innerHTML=this.canEdit?`<div><h2>${e("welcome")}</h2><p>${e("welcome_txt")}</p><div class="acts"><button class="btn p" data-b>${e("build")}</button><button class="btn" data-s>${e("scratch")}</button></div></div>`:`<div><h2>RoomMate</h2><p>${e("not_built")}</p></div>`,this.rm.appendChild(t),this.canEdit&&(t.querySelector("[data-b]").onclick=()=>w8(this.rm,this._h,e,async C=>{await this.store(C)&&(this.plan=C)}),t.querySelector("[data-s]").onclick=()=>this.edit())}pads(){let e=this.rm.clientWidth,t=this.room&&e>=760,C=this.rm.clientHeight;return{t:66,l:14,r:t?378:14,b:this.room?t?16:(this.$(".sheet")?.offsetHeight||C*.45)+8:70}}env(){if(!this._h||!this._plan)return;let e=$t(this._h,this._plan),t=this._plan.season||"auto";e.season=t==="auto"?kt(new Date):t,this.$(".sky").style.background=Va(e),this.sc?.setEnv(e)}state(){if(!this._h||!this._plan)return;this.reg!==this._h.entities&&this.watch();let e=this._h,t=new Set(this._plan.floors.flatMap(r=>r.items.map(H=>H.entity).filter(Boolean))),C=b3(e);this.sc?.setState({heat:this.heat,light:r=>r.entity&&Z8(e,r.entity),active:r=>r.entity&&y8(e,r.entity),open:r=>w7(e,r.entity),cleaning:r=>["cleaning","returning"].includes(e.states[r.entity]?.state),temp:r=>X9(e,r)?.c,roomLight:r=>{let H=(C[r.area]||[]).filter(n=>F2(n)==="light");if(H.some(n=>t.has(n)))return null;let V=H.find(n=>e.states[n].state==="on");return V?Z8(e,V):null}}),this.paint(),this.room&&this.sheet()}lightsIn(e){let t=this._h,C=new Set;for(let r of this._plan.floors)for(let H of r.rooms)e&&H.id!==e.id||(W9(t,H.area).lights.forEach(V=>C.add(V)),r.items.forEach(V=>{V.entity&&["lamp","floorlamp"].includes(V.kind)&&V.x>=H.x&&V.x<=H.x+H.w&&V.y>=H.y&&V.y<=H.y+H.d&&C.add(V.entity)}));return[...C].filter(r=>t.states[r])}paint(){if(!this._h||!this._plan)return;let e=this.t,t=this._h,C=this._plan.floors.some(d=>d.rooms.length),r=this.$(".top"),H=this.$(".bot");if(r.hidden=H.hidden=!C,!C)return;let V=this.lightsIn().filter(d=>t.states[d].state==="on").length,n=this._plan.floors.flatMap(d=>d.openings).filter(d=>d.entity&&w7(t,d.entity)),o=[...new Set(n.map(d=>d.entity))],a=_8(t),M=`<div class="scroll"><button class="chip ${V?"on":""}" data-x="lights">${_2("bulbs")}<span>${V} ${e(V===1?"light_on":"lights_on")}</span></button>${o.length?`<button class="chip warn" data-x="open">${_2("door")}<span>${o.length===1?Y1(I0(t,o[0]))+" "+e("open"):o.length+" "+e("nopen")}</span></button>`:""}${a?`<button class="chip on" data-x="food" data-e="${Y1(a.e)}">${_2("food")}<span>${Y1(a.s)}</span></button>`:""}</div>${this.canEdit?`<button class="chip sq" data-x="edit" aria-label="${e("edit")}">${_2("edit")}</button>`:""}`;M!==this.topH&&(r.innerHTML=this.topH=M);let l=this._plan.floors,s=`${l.length>1?`<div class="seg">${[[null,e("all")],...l.map(d=>[d.id,d.name])].map(([d,A])=>`<button data-f="${d||""}" aria-pressed="${this.floor===d}">${Y1(A)}</button>`).join("")}</div>`:""}<button class="chip sq ${this.heat?"on":""}" data-x="heat" aria-pressed="${this.heat}" aria-label="${e("heat")}">${_2("heat")}</button>`;s!==this.botH&&(H.innerHTML=this.botH=s),H.hidden=!!this.room&&this.rm.clientWidth<760;let L=this.$(".scale");L.hidden=!this.heat||!!this.room&&this.rm.clientWidth<760,L.innerHTML="15\xB0<i></i>27\xB0",this.makeLabels()}call(e,t,C={},r){return Promise.resolve(this._h.callService(e,t,C,{entity_id:r})).catch(H=>{console.warn("RoomMate",H),this.toast(this.t("failed"))})}info(e){this.dispatchEvent(new CustomEvent("hass-more-info",{bubbles:!0,composed:!0,detail:{entityId:e}}))}toast(e){this.$(".toast")?.remove();let t=document.createElement("div");t.className="toast",t.setAttribute("role","status"),t.textContent=e,this.rm.appendChild(t),setTimeout(()=>t.remove(),2400)}topTap(e){let t=e.target.closest("[data-x]");if(!t)return;let C=t.dataset.x,r=this._h;C==="edit"&&this.edit(),C==="food"&&this.info(t.dataset.e),C==="lights"&&this.list(this.t("lights_on").replace(/^./,H=>H.toUpperCase()),()=>this.lightsIn().filter(H=>this._h.states[H].state==="on"),!0),C==="open"&&this.list(this.t("nopen").replace(/^./,H=>H.toUpperCase()),()=>[...new Set(this._plan.floors.flatMap(H=>H.openings).filter(H=>H.entity&&w7(this._h,H.entity)).map(H=>H.entity))])}botTap(e){let t=e.target.closest("[data-f]"),C=e.target.closest("[data-x]");t?(this.floor=t.dataset.f||null,this.leave(!0),this.sc.show(this.floor),this.paint()):C&&(this.heat=!this.heat,this.state())}tap({lamp:e,room:t}){if(e)return this.toggle(e.entity);t?this.room!==t.id&&this.enter(t.id):this.room&&this.leave()}hold({lamp:e,room:t}){if(e)return this.info(e.entity);if(!t)return;let C=this.lightsIn(t);C.length&&(navigator.vibrate?.(12),this.lights(C,!C.some(r=>this._h.states[r].state==="on")))}lights(e,t){let C={};e.forEach(r=>(C[F2(r)]||=[]).push(r));for(let[r,H]of Object.entries(C))this.call(r,t?"turn_on":"turn_off",{},H)}toggle(e){let t=F2(e);["light","switch","fan","humidifier"].includes(t)?this.call(t,"toggle",{},e):this.info(e)}enter(e){this.room=e,this.mode=null,this.sheetH=null,this.sheet(!0),this.paint(),this.sc.frame(e)}leave(e){this.room=null,this.mode=null,this.$(".sheet")?.remove(),this.paint(),e||this.sc.frame()}list(e,t,C){this.room=null,this.mode={title:e,get:t,off:C},this.sheetH=null,this.sheet(!0)}sheet(e){let t=this._h,C=this.t,r=this.$(".sheet"),H,V,n="";if(this.sliding)return;if(this.mode)H=this.mode.title,V=this.mode.get();else{let s=this._plan.floors.flatMap(x=>x.rooms.map(g=>[x,g])).find(([,x])=>x.id===this.room);if(!s)return this.leave();let[L,d]=s;H=d.name;let A=X9(t,d);A&&(n=T7(t,A.v));let p=[...L.items,...L.openings].filter(x=>x.entity&&x.x>=d.x-.1&&x.x<=d.x+d.w+.1&&x.y>=d.y-.1&&x.y<=d.y+d.d+.1).map(x=>x.entity);V=[...new Set([...p,...b3(t)[d.area]||[]])].filter(x=>t.states[x]);let c=["light","switch","cover","climate","media_player","vacuum","fan","humidifier","lock","binary_sensor","sensor"];V.sort((x,g)=>c.indexOf(F2(x))-c.indexOf(F2(g)))}r||(r=document.createElement("section"),r.className="sheet",this.rm.appendChild(r),this.bind(r));let o=this.mode?this.mode.off?V:[]:V.filter(s=>F2(s)==="light"),a=o.some(s=>t.states[s].state==="on"),M=`<header><button class="ib" data-a="back" aria-label="${C("back")}">${_2(this.mode?"close":"back")}</button><h2>${Y1(H)}${n?`<small>${n}</small>`:""}</h2>${o.length?`<button class="btn" data-a="${a?"off":"on"}">${_2("bulb")}${C(a?"turn_off_room":"turn_on_room")}</button>`:""}</header><div class="rows">${V.map(s=>this.row(s)).join("")||`<p style="color:var(--dim);padding:0 8px">${C("room_empty")}</p>`}</div>`;if(this.list_=o,M===this.sheetH)return;let l=r.querySelector(".rows")?.scrollTop;r.innerHTML=this.sheetH=M,!e&&l&&(r.querySelector(".rows").scrollTop=l)}row(e){let t=this._h,C=this.t,r=t.states[e],H=r.attributes,V=F2(e),n=G9.includes(r.state),o=y8(t,e)||V==="binary_sensor"&&r.state==="on",a=Y1(I0(t,e)),M=(A,p,c)=>`<button class="ib" data-a="${A}" aria-label="${c}">${_2(p)}</button>`,l=()=>{let A=t.formatEntityState?.(r);return Y1(A??`${r.state}${H.unit_of_measurement?" "+H.unit_of_measurement:""}`)},s=`<div>${a}</div>`,L=`<span class="val">${l()}</span>`;n?L=`<small>${C("unavailable")}</small>`:["light","switch","fan","humidifier"].includes(V)?(L=`<button class="sw" role="switch" aria-checked="${r.state==="on"}" data-a="toggle" aria-label="${a}"></button>`,V==="light"&&r.state==="on"&&H.brightness!=null&&(s+=`<input type="range" min="1" max="100" value="${Math.round(H.brightness/2.55)}" data-r="bri" aria-label="${a}">`)):V==="media_player"?(s+=`<small>${Y1(H.media_title||l())}</small>`,L=r.state==="off"?M("more","more",a):M("mp",r.state==="playing"?"pause":"play",a),H.volume_level!=null&&(s+=`<input type="range" min="0" max="100" value="${Math.round(H.volume_level*100)}" data-r="vol" aria-label="${a}">`)):V==="vacuum"?(s+=`<small>${l()}</small>`,L=r.state==="cleaning"?M("vp","pause",C("pause"))+M("vh","home",C("dock")):M("vs","play",C("start"))+M("vh","home",C("dock"))):V==="cover"&&!["garage","gate","door"].includes(H.device_class)?(s+=`<small>${l()}</small>`,L=M("cu","up",C("open_it"))+M("cs","stop",C("stop"))+M("cd","down",C("close_it"))):V==="climate"&&H.temperature!=null?(s+=`<small>${H.current_temperature!=null?T7(t,H.current_temperature):l()}</small>`,L=M("t-","minus","-")+`<span class="val">${T7(t,H.temperature)}</span>`+M("t+","plus","+")):V==="binary_sensor"&&_3.includes(H.device_class)&&(L=`<span class="val" style="color:${r.state==="on"?"var(--amber)":"inherit"}">${C(r.state==="on"?"opens":"closed")}</span>`);let d=V==="binary_sensor"&&_3.includes(H.device_class)?H.device_class==="window"?"winc":"doorc":V==="sensor"&&H.device_class==="temperature"?"heat":V;return`<div class="row ${o?"on":""} ${n?"off":""}" data-e="${Y1(e)}">${_2(d)}<div class="nm" data-a="more">${s}</div>${L}</div>`}bind(e){e.addEventListener("click",t=>{if(t.target.matches("input"))return;let C=t.target.closest("[data-a]")?.dataset.a,r=t.target.closest("[data-e]")?.dataset.e;if(!C)return;let H=this._h.states[r];if(C==="back")return this.mode?this.leave(!0):this.leave();if(C==="off"||C==="on")return this.lights(this.list_,C==="on");let V=H?.attributes.target_temp_step||.5;({toggle:()=>this.toggle(r),more:()=>this.info(r),mp:()=>this.call("media_player","media_play_pause",{},r),vs:()=>this.call("vacuum","start",{},r),vp:()=>this.call("vacuum","pause",{},r),vh:()=>this.call("vacuum","return_to_base",{},r),cu:()=>this.call("cover","open_cover",{},r),cs:()=>this.call("cover","stop_cover",{},r),cd:()=>this.call("cover","close_cover",{},r),"t-":()=>this.call("climate","set_temperature",{temperature:H.attributes.temperature-V},r),"t+":()=>this.call("climate","set_temperature",{temperature:H.attributes.temperature+V},r)})[C]?.()}),e.addEventListener("input",()=>{this.sliding=!0}),e.addEventListener("change",t=>{let C=t.target.closest("[data-e]")?.dataset.e,r=+t.target.value;this.sliding=!1,t.target.dataset.r==="bri"?this.call("light","turn_on",{brightness_pct:r},C):this.call("media_player","volume_set",{volume_level:r/100},C)})}makeLabels(){let e=this._h,t=this.$(".labels");if(!this.sc)return t.innerHTML="";this.tags=[];let C="";for(let r of this.sc.floors){for(let H of r.fl.rooms){let V=X9(e,H);C+=`<div class="lb">${Y1(H.name)}${V?`<b>${T7(e,V.v)}</b>`:""}</div>`,this.tags.push({f:r,x:H.x+H.w/2,y:H.y+H.d/2,h:0,room:H})}for(let H of r.fl.openings)H.entity&&w7(e,H.entity)&&(C+=`<div class="pin">${_2(H.type==="window"?"window":"door")}</div>`,this.tags.push({f:r,x:H.x,y:H.y,h:1.3+.25}))}C!==this.lbH&&(t.innerHTML=this.lbH=C,[...t.children].forEach(r=>{r._w=r.offsetWidth,r._h=r.offsetHeight})),this.labels()}labels(){if(!this.tags||!this.sc)return;let e=this.$(".labels").children,t=[],C=this.tags.map((r,H)=>[r,e[H]]).sort((r,H)=>(H[0].room?H[0].room.w*H[0].room.d:999)-(r[0].room?r[0].room.w*r[0].room.d:999));for(let[r,H]of C){if(!H)continue;let V=r.f.g.visible&&!(this.room&&r.room),n=V&&this.sc.project(r.f,r.x,r.h,r.y);if(V&&n.ok){let o=[n.x-H._w/2,n.y-H._h/2,n.x+H._w/2,n.y+H._h/2];r.room&&t.some(a=>o[0]<a[2]&&o[2]>a[0]&&o[1]<a[3]&&o[3]>a[1])?V=!1:(t.push(o),H.style.transform=`translate(${o[0].toFixed(1)}px,${o[1].toFixed(1)}px)`)}else V=!1;H.style.visibility=V?"":"hidden"}}async store(e){try{return await this.save(e),this.toast(this.t("saved")),!0}catch(t){return console.warn("RoomMate",t),this.toast(this.t("save_fail")),!1}}edit(){this.ed||(this.leave(!0),this.ed=new q9(this.rm,{plan:this._plan,hass:this._h,t:this.t,floor:this.floor,toast:e=>this.toast(e),save:async e=>await this.store(e)?(this._plan=e,!0):!1,close:()=>{this.ed.remove(),this.ed=null,this.mount()}}),this.run())}};customElements.get("roommate-view")||customElements.define("roommate-view",T8);
