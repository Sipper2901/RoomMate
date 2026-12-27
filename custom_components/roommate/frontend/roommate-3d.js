/* RoomMate, MIT. Bundled libraries: THIRD_PARTY_LICENSES.txt */
var h0={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},m0={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},_e=0,P6=1,be=2;var F0=1,we=2,Z3=3,$5=0,W2=1,s5=2,R5=0,X5=1,D0=2,k6=3,B6=4,Te=5;var M0=100,Oe=101,Ee=102,Re=103,Pe=104,ke=200,Be=201,Ie=202,Fe=203,l4=204,d4=205,De=206,Ne=207,Ue=208,ze=209,Ge=210,We=211,$e=212,Xe=213,qe=214,c4=0,p4=1,u4=2,R0=3,h4=4,m4=5,A4=6,f4=7,I6=0,Ye=1,Ke=2,v5=0,F6=1,D6=2,N6=3,m7=4,U6=5,z6=6,G6=7;var W6=300,A0=301,N0=302,W4=303,$4=304,A7=306,M3=1e3,T5=1001,x4=1002,E2=1003,Qe=1004;var f7=1005;var Z2=1006,X4=1007;var f0=1008;var q2=1009,$6=1010,X6=1011,_3=1012,q4=1013,g5=1014,M5=1015,P5=1016,Y4=1017,K4=1018,b3=1020,q6=35902,Y6=35899,K6=1021,Q6=1022,l5=1023,O5=1026,x0=1027,Q4=1028,J4=1029,v0=1030,j4=1031;var e9=1033,x7=33776,v7=33777,g7=33778,S7=33779,t9=35840,i9=35841,r9=35842,C9=35843,n9=36196,H9=37492,V9=37496,o9=37488,a9=37489,y7=37490,L9=37491,s9=37808,M9=37809,l9=37810,d9=37811,c9=37812,p9=37813,u9=37814,h9=37815,m9=37816,A9=37817,f9=37818,x9=37819,v9=37820,g9=37821,S9=36492,y9=36494,Z9=36495,_9=36283,b9=36284,Z7=36285,w9=36286;var Y3=2300,v4=2301,M4=2302,g6=2303,S6=2400,y6=2401,Z6=2402;var Je=3200;var T9=0,je=1,Q5="",z2="srgb",K3="srgb-linear",Q3="linear",J1="srgb";var O0=7680;var _6=519,et=512,tt=513,it=514,O9=515,rt=516,Ct=517,E9=518,nt=519,g4=35044;var J6="300 es",A5=2e3,l3=2001;function fr(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function xr(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function J3(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Ht(){let r=J3("canvas");return r.style.display="block",r}var j8={},d3=null;function j3(...r){let e="THREE."+r.shift();d3?d3("log",e,...r):console.log(e,...r)}function Vt(r){let e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function b1(...r){r=Vt(r);let e="THREE."+r.shift();if(d3)d3("warn",e,...r);else{let t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function w1(...r){r=Vt(r);let e="THREE."+r.shift();if(d3)d3("error",e,...r);else{let t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function E0(...r){let e=r.join(" ");e in j8||(j8[e]=!0,b1(...r))}function ot(r,e,t){return new Promise(function(i,C){function n(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:C();break;case r.TIMEOUT_EXPIRED:setTimeout(n,t);break;default:i()}}setTimeout(n,t)})}var at={[c4]:p4,[u4]:A4,[h4]:f4,[R0]:m4,[p4]:c4,[A4]:u4,[f4]:h4,[m4]:R0},f5=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let C=i[e];if(C!==void 0){let n=C.indexOf(t);n!==-1&&C.splice(n,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let C=i.slice(0);for(let n=0,H=C.length;n<H;n++)C[n].call(this,e);e.target=null}}},I2=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ee=1234567,X3=Math.PI/180,c3=180/Math.PI;function G5(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(I2[r&255]+I2[r>>8&255]+I2[r>>16&255]+I2[r>>24&255]+"-"+I2[e&255]+I2[e>>8&255]+"-"+I2[e>>16&15|64]+I2[e>>24&255]+"-"+I2[t&63|128]+I2[t>>8&255]+"-"+I2[t>>16&255]+I2[t>>24&255]+I2[i&255]+I2[i>>8&255]+I2[i>>16&255]+I2[i>>24&255]).toLowerCase()}function U1(r,e,t){return Math.max(e,Math.min(t,r))}function j6(r,e){return(r%e+e)%e}function vr(r,e,t,i,C){return i+(r-e)*(C-i)/(t-e)}function gr(r,e,t){return r!==e?(t-r)/(e-r):0}function q3(r,e,t){return(1-t)*r+t*e}function Sr(r,e,t,i){return q3(r,e,1-Math.exp(-t*i))}function yr(r,e=1){return e-Math.abs(j6(r,e*2)-e)}function Zr(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function _r(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function br(r,e){return r+Math.floor(Math.random()*(e-r+1))}function wr(r,e){return r+Math.random()*(e-r)}function Tr(r){return r*(.5-Math.random())}function Or(r){r!==void 0&&(ee=r);let e=ee+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Er(r){return r*X3}function Rr(r){return r*c3}function Pr(r){return(r&r-1)===0&&r!==0}function kr(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Br(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Ir(r,e,t,i,C){let n=Math.cos,H=Math.sin,V=n(t/2),o=H(t/2),a=n((e+i)/2),L=H((e+i)/2),d=n((e-i)/2),s=H((e-i)/2),M=n((i-e)/2),l=H((i-e)/2);switch(C){case"XYX":r.set(V*L,o*d,o*s,V*a);break;case"YZY":r.set(o*s,V*L,o*d,V*a);break;case"ZXZ":r.set(o*d,o*s,V*L,V*a);break;case"XZX":r.set(V*L,o*l,o*M,V*a);break;case"YXY":r.set(o*M,V*L,o*l,V*a);break;case"ZYZ":r.set(o*l,o*M,V*L,V*a);break;default:b1("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+C)}}function m5(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function e2(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var e8={DEG2RAD:X3,RAD2DEG:c3,generateUUID:G5,clamp:U1,euclideanModulo:j6,mapLinear:vr,inverseLerp:gr,lerp:q3,damp:Sr,pingpong:yr,smoothstep:Zr,smootherstep:_r,randInt:br,randFloat:wr,randFloatSpread:Tr,seededRandom:Or,degToRad:Er,radToDeg:Rr,isPowerOfTwo:Pr,ceilPowerOfTwo:kr,floorPowerOfTwo:Br,setQuaternionFromProperEuler:Ir,normalize:e2,denormalize:m5},v1=class r{static{r.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,C=e.elements;return this.x=C[0]*t+C[3]*i+C[6],this.y=C[1]*t+C[4]*i+C[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=U1(this.x,e.x,t.x),this.y=U1(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=U1(this.x,e,t),this.y=U1(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(U1(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(U1(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),C=Math.sin(t),n=this.x-e.x,H=this.y-e.y;return this.x=n*i-H*C+e.x,this.y=n*C+H*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},t5=class{constructor(e=0,t=0,i=0,C=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=C}static slerpFlat(e,t,i,C,n,H,V){let o=i[C+0],a=i[C+1],L=i[C+2],d=i[C+3],s=n[H+0],M=n[H+1],l=n[H+2],u=n[H+3];if(d!==u||o!==s||a!==M||L!==l){let p=o*s+a*M+L*l+d*u;p<0&&(s=-s,M=-M,l=-l,u=-u,p=-p);let c=1-V;if(p<.9995){let A=Math.acos(p),v=Math.sin(A);c=Math.sin(c*A)/v,V=Math.sin(V*A)/v,o=o*c+s*V,a=a*c+M*V,L=L*c+l*V,d=d*c+u*V}else{o=o*c+s*V,a=a*c+M*V,L=L*c+l*V,d=d*c+u*V;let A=1/Math.sqrt(o*o+a*a+L*L+d*d);o*=A,a*=A,L*=A,d*=A}}e[t]=o,e[t+1]=a,e[t+2]=L,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,C,n,H){let V=i[C],o=i[C+1],a=i[C+2],L=i[C+3],d=n[H],s=n[H+1],M=n[H+2],l=n[H+3];return e[t]=V*l+L*d+o*M-a*s,e[t+1]=o*l+L*s+a*d-V*M,e[t+2]=a*l+L*M+V*s-o*d,e[t+3]=L*l-V*d-o*s-a*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,C){return this._x=e,this._y=t,this._z=i,this._w=C,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,C=e._y,n=e._z,H=e._order,V=Math.cos,o=Math.sin,a=V(i/2),L=V(C/2),d=V(n/2),s=o(i/2),M=o(C/2),l=o(n/2);switch(H){case"XYZ":this._x=s*L*d+a*M*l,this._y=a*M*d-s*L*l,this._z=a*L*l+s*M*d,this._w=a*L*d-s*M*l;break;case"YXZ":this._x=s*L*d+a*M*l,this._y=a*M*d-s*L*l,this._z=a*L*l-s*M*d,this._w=a*L*d+s*M*l;break;case"ZXY":this._x=s*L*d-a*M*l,this._y=a*M*d+s*L*l,this._z=a*L*l+s*M*d,this._w=a*L*d-s*M*l;break;case"ZYX":this._x=s*L*d-a*M*l,this._y=a*M*d+s*L*l,this._z=a*L*l-s*M*d,this._w=a*L*d+s*M*l;break;case"YZX":this._x=s*L*d+a*M*l,this._y=a*M*d+s*L*l,this._z=a*L*l-s*M*d,this._w=a*L*d-s*M*l;break;case"XZY":this._x=s*L*d-a*M*l,this._y=a*M*d-s*L*l,this._z=a*L*l+s*M*d,this._w=a*L*d+s*M*l;break;default:b1("Quaternion: .setFromEuler() encountered an unknown order: "+H)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,C=Math.sin(i);return this._x=e.x*C,this._y=e.y*C,this._z=e.z*C,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],C=t[4],n=t[8],H=t[1],V=t[5],o=t[9],a=t[2],L=t[6],d=t[10],s=i+V+d;if(s>0){let M=.5/Math.sqrt(s+1);this._w=.25/M,this._x=(L-o)*M,this._y=(n-a)*M,this._z=(H-C)*M}else if(i>V&&i>d){let M=2*Math.sqrt(1+i-V-d);this._w=(L-o)/M,this._x=.25*M,this._y=(C+H)/M,this._z=(n+a)/M}else if(V>d){let M=2*Math.sqrt(1+V-i-d);this._w=(n-a)/M,this._x=(C+H)/M,this._y=.25*M,this._z=(o+L)/M}else{let M=2*Math.sqrt(1+d-i-V);this._w=(H-C)/M,this._x=(n+a)/M,this._y=(o+L)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(U1(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let C=Math.min(1,t/i);return this.slerp(e,C),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,C=e._y,n=e._z,H=e._w,V=t._x,o=t._y,a=t._z,L=t._w;return this._x=i*L+H*V+C*a-n*o,this._y=C*L+H*o+n*V-i*a,this._z=n*L+H*a+i*o-C*V,this._w=H*L-i*V-C*o-n*a,this._onChangeCallback(),this}slerp(e,t){let i=e._x,C=e._y,n=e._z,H=e._w,V=this.dot(e);V<0&&(i=-i,C=-C,n=-n,H=-H,V=-V);let o=1-t;if(V<.9995){let a=Math.acos(V),L=Math.sin(a);o=Math.sin(o*a)/L,t=Math.sin(t*a)/L,this._x=this._x*o+i*t,this._y=this._y*o+C*t,this._z=this._z*o+n*t,this._w=this._w*o+H*t,this._onChangeCallback()}else this._x=this._x*o+i*t,this._y=this._y*o+C*t,this._z=this._z*o+n*t,this._w=this._w*o+H*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),C=Math.sqrt(1-i),n=Math.sqrt(i);return this.set(C*Math.sin(e),C*Math.cos(e),n*Math.sin(t),n*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class r{static{r.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(te.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(te.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,C=this.z,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6]*C,this.y=n[1]*t+n[4]*i+n[7]*C,this.z=n[2]*t+n[5]*i+n[8]*C,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,C=this.z,n=e.elements,H=1/(n[3]*t+n[7]*i+n[11]*C+n[15]);return this.x=(n[0]*t+n[4]*i+n[8]*C+n[12])*H,this.y=(n[1]*t+n[5]*i+n[9]*C+n[13])*H,this.z=(n[2]*t+n[6]*i+n[10]*C+n[14])*H,this}applyQuaternion(e){let t=this.x,i=this.y,C=this.z,n=e.x,H=e.y,V=e.z,o=e.w,a=2*(H*C-V*i),L=2*(V*t-n*C),d=2*(n*i-H*t);return this.x=t+o*a+H*d-V*L,this.y=i+o*L+V*a-n*d,this.z=C+o*d+n*L-H*a,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,C=this.z,n=e.elements;return this.x=n[0]*t+n[4]*i+n[8]*C,this.y=n[1]*t+n[5]*i+n[9]*C,this.z=n[2]*t+n[6]*i+n[10]*C,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=U1(this.x,e.x,t.x),this.y=U1(this.y,e.y,t.y),this.z=U1(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=U1(this.x,e,t),this.y=U1(this.y,e,t),this.z=U1(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(U1(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,C=e.y,n=e.z,H=t.x,V=t.y,o=t.z;return this.x=C*o-n*V,this.y=n*H-i*o,this.z=i*V-C*H,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return t6.copy(this).projectOnVector(e),this.sub(t6)}reflect(e){return this.sub(t6.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(U1(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,C=this.z-e.z;return t*t+i*i+C*C}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let C=Math.sin(t)*e;return this.x=C*Math.sin(i),this.y=Math.cos(t)*e,this.z=C*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),C=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=C,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},t6=new O,te=new t5,k1=class r{static{r.prototype.isMatrix3=!0}constructor(e,t,i,C,n,H,V,o,a){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,C,n,H,V,o,a)}set(e,t,i,C,n,H,V,o,a){let L=this.elements;return L[0]=e,L[1]=C,L[2]=V,L[3]=t,L[4]=n,L[5]=o,L[6]=i,L[7]=H,L[8]=a,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,C=t.elements,n=this.elements,H=i[0],V=i[3],o=i[6],a=i[1],L=i[4],d=i[7],s=i[2],M=i[5],l=i[8],u=C[0],p=C[3],c=C[6],A=C[1],v=C[4],f=C[7],S=C[2],g=C[5],b=C[8];return n[0]=H*u+V*A+o*S,n[3]=H*p+V*v+o*g,n[6]=H*c+V*f+o*b,n[1]=a*u+L*A+d*S,n[4]=a*p+L*v+d*g,n[7]=a*c+L*f+d*b,n[2]=s*u+M*A+l*S,n[5]=s*p+M*v+l*g,n[8]=s*c+M*f+l*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],C=e[2],n=e[3],H=e[4],V=e[5],o=e[6],a=e[7],L=e[8];return t*H*L-t*V*a-i*n*L+i*V*o+C*n*a-C*H*o}invert(){let e=this.elements,t=e[0],i=e[1],C=e[2],n=e[3],H=e[4],V=e[5],o=e[6],a=e[7],L=e[8],d=L*H-V*a,s=V*o-L*n,M=a*n-H*o,l=t*d+i*s+C*M;if(l===0)return this.set(0,0,0,0,0,0,0,0,0);let u=1/l;return e[0]=d*u,e[1]=(C*a-L*i)*u,e[2]=(V*i-C*H)*u,e[3]=s*u,e[4]=(L*t-C*o)*u,e[5]=(C*n-V*t)*u,e[6]=M*u,e[7]=(i*o-a*t)*u,e[8]=(H*t-i*n)*u,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,C,n,H,V){let o=Math.cos(n),a=Math.sin(n);return this.set(i*o,i*a,-i*(o*H+a*V)+H+e,-C*a,C*o,-C*(-a*H+o*V)+V+t,0,0,1),this}scale(e,t){return E0("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(i6.makeScale(e,t)),this}rotate(e){return E0("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(i6.makeRotation(-e)),this}translate(e,t){return E0("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(i6.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let C=0;C<9;C++)if(t[C]!==i[C])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},i6=new k1,ie=new k1().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),re=new k1().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fr(){let r={enabled:!0,workingColorSpace:K3,spaces:{},convert:function(C,n,H){return this.enabled===!1||n===H||!n||!H||(this.spaces[n].transfer===J1&&(C.r=W5(C.r),C.g=W5(C.g),C.b=W5(C.b)),this.spaces[n].primaries!==this.spaces[H].primaries&&(C.applyMatrix3(this.spaces[n].toXYZ),C.applyMatrix3(this.spaces[H].fromXYZ)),this.spaces[H].transfer===J1&&(C.r=s3(C.r),C.g=s3(C.g),C.b=s3(C.b))),C},workingToColorSpace:function(C,n){return this.convert(C,this.workingColorSpace,n)},colorSpaceToWorking:function(C,n){return this.convert(C,n,this.workingColorSpace)},getPrimaries:function(C){return this.spaces[C].primaries},getTransfer:function(C){return C===Q5?Q3:this.spaces[C].transfer},getToneMappingMode:function(C){return this.spaces[C].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(C,n=this.workingColorSpace){return C.fromArray(this.spaces[n].luminanceCoefficients)},define:function(C){Object.assign(this.spaces,C)},_getMatrix:function(C,n,H){return C.copy(this.spaces[n].toXYZ).multiply(this.spaces[H].fromXYZ)},_getDrawingBufferColorSpace:function(C){return this.spaces[C].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(C=this.workingColorSpace){return this.spaces[C].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(C,n){return E0("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(C,n)},toWorkingColorSpace:function(C,n){return E0("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(C,n)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[K3]:{primaries:e,whitePoint:i,transfer:Q3,toXYZ:ie,fromXYZ:re,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:z2},outputColorSpaceConfig:{drawingBufferColorSpace:z2}},[z2]:{primaries:e,whitePoint:i,transfer:J1,toXYZ:ie,fromXYZ:re,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:z2}}}),r}var $1=Fr();function W5(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function s3(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var q0,S4=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{q0===void 0&&(q0=J3("canvas")),q0.width=e.width,q0.height=e.height;let C=q0.getContext("2d");e instanceof ImageData?C.putImageData(e,0,0):C.drawImage(e,0,0,e.width,e.height),i=q0}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=J3("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let C=i.getImageData(0,0,e.width,e.height),n=C.data;for(let H=0;H<n.length;H++)n[H]=W5(n[H]/255)*255;return i.putImageData(C,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(W5(t[i]/255)*255):t[i]=W5(t[i]);return{data:t,width:e.width,height:e.height}}else return b1("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Dr=0,p3=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Dr++}),this.uuid=G5(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},C=this.data;if(C!==null){let n;if(Array.isArray(C)){n=[];for(let H=0,V=C.length;H<V;H++)C[H].isDataTexture?n.push(r6(C[H].image)):n.push(r6(C[H]))}else n=r6(C);i.url=n}return t||(e.images[this.uuid]=i),i}};function r6(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?S4.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(b1("Texture: Unable to serialize Texture."),{})}var Nr=0,C6=new O,G2=class r extends f5{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,i=T5,C=T5,n=Z2,H=f0,V=l5,o=q2,a=r.DEFAULT_ANISOTROPY,L=Q5){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nr++}),this.uuid=G5(),this.name="",this.source=new p3(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=C,this.magFilter=n,this.minFilter=H,this.anisotropy=a,this.format=V,this.internalFormat=null,this.type=o,this.offset=new v1(0,0),this.repeat=new v1(1,1),this.center=new v1(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new k1,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=L,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(C6).x}get height(){return this.source.getSize(C6).y}get depth(){return this.source.getSize(C6).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){b1(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let C=this[t];if(C===void 0){b1(`Texture.setValues(): property '${t}' does not exist.`);continue}C&&i&&C.isVector2&&i.isVector2||C&&i&&C.isVector3&&i.isVector3||C&&i&&C.isMatrix3&&i.isMatrix3?C.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==W6)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case M3:e.x=e.x-Math.floor(e.x);break;case T5:e.x=e.x<0?0:1;break;case x4:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case M3:e.y=e.y-Math.floor(e.y);break;case T5:e.y=e.y<0?0:1;break;case x4:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};G2.DEFAULT_IMAGE=null;G2.DEFAULT_MAPPING=W6;G2.DEFAULT_ANISOTROPY=1;var o2=class r{static{r.prototype.isVector4=!0}constructor(e=0,t=0,i=0,C=1){this.x=e,this.y=t,this.z=i,this.w=C}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,C){return this.x=e,this.y=t,this.z=i,this.w=C,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,C=this.z,n=this.w,H=e.elements;return this.x=H[0]*t+H[4]*i+H[8]*C+H[12]*n,this.y=H[1]*t+H[5]*i+H[9]*C+H[13]*n,this.z=H[2]*t+H[6]*i+H[10]*C+H[14]*n,this.w=H[3]*t+H[7]*i+H[11]*C+H[15]*n,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,C,n,o=e.elements,a=o[0],L=o[4],d=o[8],s=o[1],M=o[5],l=o[9],u=o[2],p=o[6],c=o[10];if(Math.abs(L-s)<.01&&Math.abs(d-u)<.01&&Math.abs(l-p)<.01){if(Math.abs(L+s)<.1&&Math.abs(d+u)<.1&&Math.abs(l+p)<.1&&Math.abs(a+M+c-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(a+1)/2,f=(M+1)/2,S=(c+1)/2,g=(L+s)/4,b=(d+u)/4,m=(l+p)/4;return v>f&&v>S?v<.01?(i=0,C=.707106781,n=.707106781):(i=Math.sqrt(v),C=g/i,n=b/i):f>S?f<.01?(i=.707106781,C=0,n=.707106781):(C=Math.sqrt(f),i=g/C,n=m/C):S<.01?(i=.707106781,C=.707106781,n=0):(n=Math.sqrt(S),i=b/n,C=m/n),this.set(i,C,n,t),this}let A=Math.sqrt((p-l)*(p-l)+(d-u)*(d-u)+(s-L)*(s-L));return Math.abs(A)<.001&&(A=1),this.x=(p-l)/A,this.y=(d-u)/A,this.z=(s-L)/A,this.w=Math.acos((a+M+c-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=U1(this.x,e.x,t.x),this.y=U1(this.y,e.y,t.y),this.z=U1(this.z,e.z,t.z),this.w=U1(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=U1(this.x,e,t),this.y=U1(this.y,e,t),this.z=U1(this.z,e,t),this.w=U1(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(U1(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},y4=class extends f5{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Z2,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new o2(0,0,e,t),this.scissorTest=!1,this.viewport=new o2(0,0,e,t),this.textures=[];let C={width:e,height:t,depth:i.depth},n=new G2(C),H=i.count;for(let V=0;V<H;V++)this.textures[V]=n.clone(),this.textures[V].isRenderTargetTexture=!0,this.textures[V].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Z2,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let C=0,n=this.textures.length;C<n;C++)this.textures[C].image.width=e,this.textures[C].image.height=t,this.textures[C].image.depth=i,this.textures[C].isData3DTexture!==!0&&(this.textures[C].isArrayTexture=this.textures[C].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let C=Object.assign({},e.textures[t].image);this.textures[t].source=new p3(C)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},i5=class extends y4{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},e7=class extends G2{constructor(e=null,t=1,i=1,C=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:C},this.magFilter=E2,this.minFilter=E2,this.wrapR=T5,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Z4=class extends G2{constructor(e=null,t=1,i=1,C=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:C},this.magFilter=E2,this.minFilter=E2,this.wrapR=T5,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Y1=class r{static{r.prototype.isMatrix4=!0}constructor(e,t,i,C,n,H,V,o,a,L,d,s,M,l,u,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,C,n,H,V,o,a,L,d,s,M,l,u,p)}set(e,t,i,C,n,H,V,o,a,L,d,s,M,l,u,p){let c=this.elements;return c[0]=e,c[4]=t,c[8]=i,c[12]=C,c[1]=n,c[5]=H,c[9]=V,c[13]=o,c[2]=a,c[6]=L,c[10]=d,c[14]=s,c[3]=M,c[7]=l,c[11]=u,c[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,C=1/Y0.setFromMatrixColumn(e,0).length(),n=1/Y0.setFromMatrixColumn(e,1).length(),H=1/Y0.setFromMatrixColumn(e,2).length();return t[0]=i[0]*C,t[1]=i[1]*C,t[2]=i[2]*C,t[3]=0,t[4]=i[4]*n,t[5]=i[5]*n,t[6]=i[6]*n,t[7]=0,t[8]=i[8]*H,t[9]=i[9]*H,t[10]=i[10]*H,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,C=e.y,n=e.z,H=Math.cos(i),V=Math.sin(i),o=Math.cos(C),a=Math.sin(C),L=Math.cos(n),d=Math.sin(n);if(e.order==="XYZ"){let s=H*L,M=H*d,l=V*L,u=V*d;t[0]=o*L,t[4]=-o*d,t[8]=a,t[1]=M+l*a,t[5]=s-u*a,t[9]=-V*o,t[2]=u-s*a,t[6]=l+M*a,t[10]=H*o}else if(e.order==="YXZ"){let s=o*L,M=o*d,l=a*L,u=a*d;t[0]=s+u*V,t[4]=l*V-M,t[8]=H*a,t[1]=H*d,t[5]=H*L,t[9]=-V,t[2]=M*V-l,t[6]=u+s*V,t[10]=H*o}else if(e.order==="ZXY"){let s=o*L,M=o*d,l=a*L,u=a*d;t[0]=s-u*V,t[4]=-H*d,t[8]=l+M*V,t[1]=M+l*V,t[5]=H*L,t[9]=u-s*V,t[2]=-H*a,t[6]=V,t[10]=H*o}else if(e.order==="ZYX"){let s=H*L,M=H*d,l=V*L,u=V*d;t[0]=o*L,t[4]=l*a-M,t[8]=s*a+u,t[1]=o*d,t[5]=u*a+s,t[9]=M*a-l,t[2]=-a,t[6]=V*o,t[10]=H*o}else if(e.order==="YZX"){let s=H*o,M=H*a,l=V*o,u=V*a;t[0]=o*L,t[4]=u-s*d,t[8]=l*d+M,t[1]=d,t[5]=H*L,t[9]=-V*L,t[2]=-a*L,t[6]=M*d+l,t[10]=s-u*d}else if(e.order==="XZY"){let s=H*o,M=H*a,l=V*o,u=V*a;t[0]=o*L,t[4]=-d,t[8]=a*L,t[1]=s*d+u,t[5]=H*L,t[9]=M*d-l,t[2]=l*d-M,t[6]=V*L,t[10]=u*d+s}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ur,e,zr)}lookAt(e,t,i){let C=this.elements;return j2.subVectors(e,t),j2.lengthSq()===0&&(j2.z=1),j2.normalize(),H0.crossVectors(i,j2),H0.lengthSq()===0&&(Math.abs(i.z)===1?j2.x+=1e-4:j2.z+=1e-4,j2.normalize(),H0.crossVectors(i,j2)),H0.normalize(),D7.crossVectors(j2,H0),C[0]=H0.x,C[4]=D7.x,C[8]=j2.x,C[1]=H0.y,C[5]=D7.y,C[9]=j2.y,C[2]=H0.z,C[6]=D7.z,C[10]=j2.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,C=t.elements,n=this.elements,H=i[0],V=i[4],o=i[8],a=i[12],L=i[1],d=i[5],s=i[9],M=i[13],l=i[2],u=i[6],p=i[10],c=i[14],A=i[3],v=i[7],f=i[11],S=i[15],g=C[0],b=C[4],m=C[8],Z=C[12],w=C[1],T=C[5],R=C[9],W=C[13],$=C[2],y=C[6],P=C[10],I=C[14],D=C[3],K=C[7],r1=C[11],H1=C[15];return n[0]=H*g+V*w+o*$+a*D,n[4]=H*b+V*T+o*y+a*K,n[8]=H*m+V*R+o*P+a*r1,n[12]=H*Z+V*W+o*I+a*H1,n[1]=L*g+d*w+s*$+M*D,n[5]=L*b+d*T+s*y+M*K,n[9]=L*m+d*R+s*P+M*r1,n[13]=L*Z+d*W+s*I+M*H1,n[2]=l*g+u*w+p*$+c*D,n[6]=l*b+u*T+p*y+c*K,n[10]=l*m+u*R+p*P+c*r1,n[14]=l*Z+u*W+p*I+c*H1,n[3]=A*g+v*w+f*$+S*D,n[7]=A*b+v*T+f*y+S*K,n[11]=A*m+v*R+f*P+S*r1,n[15]=A*Z+v*W+f*I+S*H1,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],C=e[8],n=e[12],H=e[1],V=e[5],o=e[9],a=e[13],L=e[2],d=e[6],s=e[10],M=e[14],l=e[3],u=e[7],p=e[11],c=e[15],A=o*M-a*s,v=V*M-a*d,f=V*s-o*d,S=H*M-a*L,g=H*s-o*L,b=H*d-V*L;return t*(u*A-p*v+c*f)-i*(l*A-p*S+c*g)+C*(l*v-u*S+c*b)-n*(l*f-u*g+p*b)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],C=e[8],n=e[1],H=e[5],V=e[9],o=e[2],a=e[6],L=e[10];return t*(H*L-V*a)-i*(n*L-V*o)+C*(n*a-H*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let C=this.elements;return e.isVector3?(C[12]=e.x,C[13]=e.y,C[14]=e.z):(C[12]=e,C[13]=t,C[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],C=e[2],n=e[3],H=e[4],V=e[5],o=e[6],a=e[7],L=e[8],d=e[9],s=e[10],M=e[11],l=e[12],u=e[13],p=e[14],c=e[15],A=t*V-i*H,v=t*o-C*H,f=t*a-n*H,S=i*o-C*V,g=i*a-n*V,b=C*a-n*o,m=L*u-d*l,Z=L*p-s*l,w=L*c-M*l,T=d*p-s*u,R=d*c-M*u,W=s*c-M*p,$=A*W-v*R+f*T+S*w-g*Z+b*m;if($===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let y=1/$;return e[0]=(V*W-o*R+a*T)*y,e[1]=(C*R-i*W-n*T)*y,e[2]=(u*b-p*g+c*S)*y,e[3]=(s*g-d*b-M*S)*y,e[4]=(o*w-H*W-a*Z)*y,e[5]=(t*W-C*w+n*Z)*y,e[6]=(p*f-l*b-c*v)*y,e[7]=(L*b-s*f+M*v)*y,e[8]=(H*R-V*w+a*m)*y,e[9]=(i*w-t*R-n*m)*y,e[10]=(l*g-u*f+c*A)*y,e[11]=(d*f-L*g-M*A)*y,e[12]=(V*Z-H*T-o*m)*y,e[13]=(t*T-i*Z+C*m)*y,e[14]=(u*v-l*S-p*A)*y,e[15]=(L*S-d*v+s*A)*y,this}scale(e){let t=this.elements,i=e.x,C=e.y,n=e.z;return t[0]*=i,t[4]*=C,t[8]*=n,t[1]*=i,t[5]*=C,t[9]*=n,t[2]*=i,t[6]*=C,t[10]*=n,t[3]*=i,t[7]*=C,t[11]*=n,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],C=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,C))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),C=Math.sin(t),n=1-i,H=e.x,V=e.y,o=e.z,a=n*H,L=n*V;return this.set(a*H+i,a*V-C*o,a*o+C*V,0,a*V+C*o,L*V+i,L*o-C*H,0,a*o-C*V,L*o+C*H,n*o*o+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,C,n,H){return this.set(1,i,n,0,e,1,H,0,t,C,1,0,0,0,0,1),this}compose(e,t,i){let C=this.elements,n=t._x,H=t._y,V=t._z,o=t._w,a=n+n,L=H+H,d=V+V,s=n*a,M=n*L,l=n*d,u=H*L,p=H*d,c=V*d,A=o*a,v=o*L,f=o*d,S=i.x,g=i.y,b=i.z;return C[0]=(1-(u+c))*S,C[1]=(M+f)*S,C[2]=(l-v)*S,C[3]=0,C[4]=(M-f)*g,C[5]=(1-(s+c))*g,C[6]=(p+A)*g,C[7]=0,C[8]=(l+v)*b,C[9]=(p-A)*b,C[10]=(1-(s+u))*b,C[11]=0,C[12]=e.x,C[13]=e.y,C[14]=e.z,C[15]=1,this}decompose(e,t,i){let C=this.elements;e.x=C[12],e.y=C[13],e.z=C[14];let n=this.determinantAffine();if(n===0)return i.set(1,1,1),t.identity(),this;let H=Y0.set(C[0],C[1],C[2]).length(),V=Y0.set(C[4],C[5],C[6]).length(),o=Y0.set(C[8],C[9],C[10]).length();n<0&&(H=-H),p5.copy(this);let a=1/H,L=1/V,d=1/o;return p5.elements[0]*=a,p5.elements[1]*=a,p5.elements[2]*=a,p5.elements[4]*=L,p5.elements[5]*=L,p5.elements[6]*=L,p5.elements[8]*=d,p5.elements[9]*=d,p5.elements[10]*=d,t.setFromRotationMatrix(p5),i.x=H,i.y=V,i.z=o,this}makePerspective(e,t,i,C,n,H,V=A5,o=!1){let a=this.elements,L=2*n/(t-e),d=2*n/(i-C),s=(t+e)/(t-e),M=(i+C)/(i-C),l,u;if(o)l=n/(H-n),u=H*n/(H-n);else if(V===A5)l=-(H+n)/(H-n),u=-2*H*n/(H-n);else if(V===l3)l=-H/(H-n),u=-H*n/(H-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+V);return a[0]=L,a[4]=0,a[8]=s,a[12]=0,a[1]=0,a[5]=d,a[9]=M,a[13]=0,a[2]=0,a[6]=0,a[10]=l,a[14]=u,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(e,t,i,C,n,H,V=A5,o=!1){let a=this.elements,L=2/(t-e),d=2/(i-C),s=-(t+e)/(t-e),M=-(i+C)/(i-C),l,u;if(o)l=1/(H-n),u=H/(H-n);else if(V===A5)l=-2/(H-n),u=-(H+n)/(H-n);else if(V===l3)l=-1/(H-n),u=-n/(H-n);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+V);return a[0]=L,a[4]=0,a[8]=0,a[12]=s,a[1]=0,a[5]=d,a[9]=0,a[13]=M,a[2]=0,a[6]=0,a[10]=l,a[14]=u,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let C=0;C<16;C++)if(t[C]!==i[C])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Y0=new O,p5=new Y1,Ur=new O(0,0,0),zr=new O(1,1,1),H0=new O,D7=new O,j2=new O,Ce=new Y1,ne=new t5,q5=class r{constructor(e=0,t=0,i=0,C=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=C}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,C=this._order){return this._x=e,this._y=t,this._z=i,this._order=C,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let C=e.elements,n=C[0],H=C[4],V=C[8],o=C[1],a=C[5],L=C[9],d=C[2],s=C[6],M=C[10];switch(t){case"XYZ":this._y=Math.asin(U1(V,-1,1)),Math.abs(V)<.9999999?(this._x=Math.atan2(-L,M),this._z=Math.atan2(-H,n)):(this._x=Math.atan2(s,a),this._z=0);break;case"YXZ":this._x=Math.asin(-U1(L,-1,1)),Math.abs(L)<.9999999?(this._y=Math.atan2(V,M),this._z=Math.atan2(o,a)):(this._y=Math.atan2(-d,n),this._z=0);break;case"ZXY":this._x=Math.asin(U1(s,-1,1)),Math.abs(s)<.9999999?(this._y=Math.atan2(-d,M),this._z=Math.atan2(-H,a)):(this._y=0,this._z=Math.atan2(o,n));break;case"ZYX":this._y=Math.asin(-U1(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(s,M),this._z=Math.atan2(o,n)):(this._x=0,this._z=Math.atan2(-H,a));break;case"YZX":this._z=Math.asin(U1(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-L,a),this._y=Math.atan2(-d,n)):(this._x=0,this._y=Math.atan2(V,M));break;case"XZY":this._z=Math.asin(-U1(H,-1,1)),Math.abs(H)<.9999999?(this._x=Math.atan2(s,a),this._y=Math.atan2(V,n)):(this._x=Math.atan2(-L,M),this._y=0);break;default:b1("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ce.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ce,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ne.setFromEuler(this),this.setFromQuaternion(ne,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};q5.DEFAULT_ORDER="XYZ";var u3=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Gr=0,He=new O,K0=new t5,I5=new Y1,N7=new O,I3=new O,Wr=new O,$r=new t5,Ve=new O(1,0,0),oe=new O(0,1,0),ae=new O(0,0,1),Le={type:"added"},Xr={type:"removed"},Q0={type:"childadded",child:null},n6={type:"childremoved",child:null},R2=class r extends f5{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gr++}),this.uuid=G5(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new O,t=new q5,i=new t5,C=new O(1,1,1);function n(){i.setFromEuler(t,!1)}function H(){t.setFromQuaternion(i,void 0,!1)}t._onChange(n),i._onChange(H),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:C},modelViewMatrix:{value:new Y1},normalMatrix:{value:new k1}}),this.matrix=new Y1,this.matrixWorld=new Y1,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new u3,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return K0.setFromAxisAngle(e,t),this.quaternion.multiply(K0),this}rotateOnWorldAxis(e,t){return K0.setFromAxisAngle(e,t),this.quaternion.premultiply(K0),this}rotateX(e){return this.rotateOnAxis(Ve,e)}rotateY(e){return this.rotateOnAxis(oe,e)}rotateZ(e){return this.rotateOnAxis(ae,e)}translateOnAxis(e,t){return He.copy(e).applyQuaternion(this.quaternion),this.position.add(He.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ve,e)}translateY(e){return this.translateOnAxis(oe,e)}translateZ(e){return this.translateOnAxis(ae,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(I5.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?N7.copy(e):N7.set(e,t,i);let C=this.parent;this.updateWorldMatrix(!0,!1),I3.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?I5.lookAt(I3,N7,this.up):I5.lookAt(N7,I3,this.up),this.quaternion.setFromRotationMatrix(I5),C&&(I5.extractRotation(C.matrixWorld),K0.setFromRotationMatrix(I5),this.quaternion.premultiply(K0.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(w1("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Le),Q0.child=e,this.dispatchEvent(Q0),Q0.child=null):w1("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Xr),n6.child=e,this.dispatchEvent(n6),n6.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),I5.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),I5.multiply(e.parent.matrixWorld)),e.applyMatrix4(I5),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Le),Q0.child=e,this.dispatchEvent(Q0),Q0.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,C=this.children.length;i<C;i++){let H=this.children[i].getObjectByProperty(e,t);if(H!==void 0)return H}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let C=this.children;for(let n=0,H=C.length;n<H;n++)C[n].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(I3,e,Wr),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(I3,$r,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,C=t.length;i<C;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,C=t.length;i<C;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,C=e.z,n=this.matrix.elements;n[12]+=t-n[0]*t-n[4]*i-n[8]*C,n[13]+=i-n[1]*t-n[5]*i-n[9]*C,n[14]+=C-n[2]*t-n[6]*i-n[10]*C}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,C=t.length;i<C;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let C=this.parent;if(e===!0&&C!==null&&C.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let n=this.children;for(let H=0,V=n.length;H<V;H++)n[H].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let C={};C.uuid=this.uuid,C.type=this.type,this.name!==""&&(C.name=this.name),this.castShadow===!0&&(C.castShadow=!0),this.receiveShadow===!0&&(C.receiveShadow=!0),this.visible===!1&&(C.visible=!1),this.frustumCulled===!1&&(C.frustumCulled=!1),this.renderOrder!==0&&(C.renderOrder=this.renderOrder),this.static!==!1&&(C.static=this.static),Object.keys(this.userData).length>0&&(C.userData=this.userData),C.layers=this.layers.mask,C.matrix=this.matrix.toArray(),C.up=this.up.toArray(),this.pivot!==null&&(C.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(C.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(C.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(C.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(C.type="InstancedMesh",C.count=this.count,C.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(C.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(C.type="BatchedMesh",C.perObjectFrustumCulled=this.perObjectFrustumCulled,C.sortObjects=this.sortObjects,C.drawRanges=this._drawRanges,C.reservedRanges=this._reservedRanges,C.geometryInfo=this._geometryInfo.map(V=>({...V,boundingBox:V.boundingBox?V.boundingBox.toJSON():void 0,boundingSphere:V.boundingSphere?V.boundingSphere.toJSON():void 0})),C.instanceInfo=this._instanceInfo.map(V=>({...V})),C.availableInstanceIds=this._availableInstanceIds.slice(),C.availableGeometryIds=this._availableGeometryIds.slice(),C.nextIndexStart=this._nextIndexStart,C.nextVertexStart=this._nextVertexStart,C.geometryCount=this._geometryCount,C.maxInstanceCount=this._maxInstanceCount,C.maxVertexCount=this._maxVertexCount,C.maxIndexCount=this._maxIndexCount,C.geometryInitialized=this._geometryInitialized,C.matricesTexture=this._matricesTexture.toJSON(e),C.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(C.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(C.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(C.boundingBox=this.boundingBox.toJSON()));function n(V,o){return V[o.uuid]===void 0&&(V[o.uuid]=o.toJSON(e)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?C.background=this.background.toJSON():this.background.isTexture&&(C.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(C.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){C.geometry=n(e.geometries,this.geometry);let V=this.geometry.parameters;if(V!==void 0&&V.shapes!==void 0){let o=V.shapes;if(Array.isArray(o))for(let a=0,L=o.length;a<L;a++){let d=o[a];n(e.shapes,d)}else n(e.shapes,o)}}if(this.isSkinnedMesh&&(C.bindMode=this.bindMode,C.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(e.skeletons,this.skeleton),C.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let V=[];for(let o=0,a=this.material.length;o<a;o++)V.push(n(e.materials,this.material[o]));C.material=V}else C.material=n(e.materials,this.material);if(this.children.length>0){C.children=[];for(let V=0;V<this.children.length;V++)C.children.push(this.children[V].toJSON(e).object)}if(this.animations.length>0){C.animations=[];for(let V=0;V<this.animations.length;V++){let o=this.animations[V];C.animations.push(n(e.animations,o))}}if(t){let V=H(e.geometries),o=H(e.materials),a=H(e.textures),L=H(e.images),d=H(e.shapes),s=H(e.skeletons),M=H(e.animations),l=H(e.nodes);V.length>0&&(i.geometries=V),o.length>0&&(i.materials=o),a.length>0&&(i.textures=a),L.length>0&&(i.images=L),d.length>0&&(i.shapes=d),s.length>0&&(i.skeletons=s),M.length>0&&(i.animations=M),l.length>0&&(i.nodes=l)}return i.object=C,i;function H(V){let o=[];for(let a in V){let L=V[a];delete L.metadata,o.push(L)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let C=e.children[i];this.add(C.clone())}return this}};R2.DEFAULT_UP=new O(0,1,0);R2.DEFAULT_MATRIX_AUTO_UPDATE=!0;R2.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var X2=class extends R2{constructor(){super(),this.isGroup=!0,this.type="Group"}},qr={type:"move"},h3=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new X2,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new X2,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new X2,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let C=null,n=null,H=null,V=this._targetRay,o=this._grip,a=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(a&&e.hand){H=!0;for(let u of e.hand.values()){let p=t.getJointPose(u,i),c=this._getHandJoint(a,u);p!==null&&(c.matrix.fromArray(p.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,c.jointRadius=p.radius),c.visible=p!==null}let L=a.joints["index-finger-tip"],d=a.joints["thumb-tip"],s=L.position.distanceTo(d.position),M=.02,l=.005;a.inputState.pinching&&s>M+l?(a.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!a.inputState.pinching&&s<=M-l&&(a.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(n=t.getPose(e.gripSpace,i),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));V!==null&&(C=t.getPose(e.targetRaySpace,i),C===null&&n!==null&&(C=n),C!==null&&(V.matrix.fromArray(C.transform.matrix),V.matrix.decompose(V.position,V.rotation,V.scale),V.matrixWorldNeedsUpdate=!0,C.linearVelocity?(V.hasLinearVelocity=!0,V.linearVelocity.copy(C.linearVelocity)):V.hasLinearVelocity=!1,C.angularVelocity?(V.hasAngularVelocity=!0,V.angularVelocity.copy(C.angularVelocity)):V.hasAngularVelocity=!1,this.dispatchEvent(qr)))}return V!==null&&(V.visible=C!==null),o!==null&&(o.visible=n!==null),a!==null&&(a.visible=H!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new X2;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Lt={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},V0={h:0,s:0,l:0},U7={h:0,s:0,l:0};function H6(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var R1=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let C=e;C&&C.isColor?this.copy(C):typeof C=="number"?this.setHex(C):typeof C=="string"&&this.setStyle(C)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=z2){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,$1.colorSpaceToWorking(this,t),this}setRGB(e,t,i,C=$1.workingColorSpace){return this.r=e,this.g=t,this.b=i,$1.colorSpaceToWorking(this,C),this}setHSL(e,t,i,C=$1.workingColorSpace){if(e=j6(e,1),t=U1(t,0,1),i=U1(i,0,1),t===0)this.r=this.g=this.b=i;else{let n=i<=.5?i*(1+t):i+t-i*t,H=2*i-n;this.r=H6(H,n,e+1/3),this.g=H6(H,n,e),this.b=H6(H,n,e-1/3)}return $1.colorSpaceToWorking(this,C),this}setStyle(e,t=z2){function i(n){n!==void 0&&parseFloat(n)<1&&b1("Color: Alpha component of "+e+" will be ignored.")}let C;if(C=/^(\w+)\(([^\)]*)\)/.exec(e)){let n,H=C[1],V=C[2];switch(H){case"rgb":case"rgba":if(n=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(V))return i(n[4]),this.setRGB(Math.min(255,parseInt(n[1],10))/255,Math.min(255,parseInt(n[2],10))/255,Math.min(255,parseInt(n[3],10))/255,t);if(n=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(V))return i(n[4]),this.setRGB(Math.min(100,parseInt(n[1],10))/100,Math.min(100,parseInt(n[2],10))/100,Math.min(100,parseInt(n[3],10))/100,t);break;case"hsl":case"hsla":if(n=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(V))return i(n[4]),this.setHSL(parseFloat(n[1])/360,parseFloat(n[2])/100,parseFloat(n[3])/100,t);break;default:b1("Color: Unknown color model "+e)}}else if(C=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=C[1],H=n.length;if(H===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(H===6)return this.setHex(parseInt(n,16),t);b1("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=z2){let i=Lt[e.toLowerCase()];return i!==void 0?this.setHex(i,t):b1("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=W5(e.r),this.g=W5(e.g),this.b=W5(e.b),this}copyLinearToSRGB(e){return this.r=s3(e.r),this.g=s3(e.g),this.b=s3(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=z2){return $1.workingToColorSpace(F2.copy(this),e),Math.round(U1(F2.r*255,0,255))*65536+Math.round(U1(F2.g*255,0,255))*256+Math.round(U1(F2.b*255,0,255))}getHexString(e=z2){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=$1.workingColorSpace){$1.workingToColorSpace(F2.copy(this),t);let i=F2.r,C=F2.g,n=F2.b,H=Math.max(i,C,n),V=Math.min(i,C,n),o,a,L=(V+H)/2;if(V===H)o=0,a=0;else{let d=H-V;switch(a=L<=.5?d/(H+V):d/(2-H-V),H){case i:o=(C-n)/d+(C<n?6:0);break;case C:o=(n-i)/d+2;break;case n:o=(i-C)/d+4;break}o/=6}return e.h=o,e.s=a,e.l=L,e}getRGB(e,t=$1.workingColorSpace){return $1.workingToColorSpace(F2.copy(this),t),e.r=F2.r,e.g=F2.g,e.b=F2.b,e}getStyle(e=z2){$1.workingToColorSpace(F2.copy(this),e);let t=F2.r,i=F2.g,C=F2.b;return e!==z2?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${C.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(C*255)})`}offsetHSL(e,t,i){return this.getHSL(V0),this.setHSL(V0.h+e,V0.s+t,V0.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(V0),e.getHSL(U7);let i=q3(V0.h,U7.h,t),C=q3(V0.s,U7.s,t),n=q3(V0.l,U7.l,t);return this.setHSL(i,C,n),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,C=this.b,n=e.elements;return this.r=n[0]*t+n[3]*i+n[6]*C,this.g=n[1]*t+n[4]*i+n[7]*C,this.b=n[2]*t+n[5]*i+n[8]*C,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},F2=new R1;R1.NAMES=Lt;var t7=class extends R2{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new q5,this.environmentIntensity=1,this.environmentRotation=new q5,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},u5=new O,F5=new O,V6=new O,D5=new O,J0=new O,j0=new O,se=new O,o6=new O,a6=new O,L6=new O,s6=new o2,M6=new o2,l6=new o2,z5=class r{constructor(e=new O,t=new O,i=new O){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,C){C.subVectors(i,t),u5.subVectors(e,t),C.cross(u5);let n=C.lengthSq();return n>0?C.multiplyScalar(1/Math.sqrt(n)):C.set(0,0,0)}static getBarycoord(e,t,i,C,n){u5.subVectors(C,t),F5.subVectors(i,t),V6.subVectors(e,t);let H=u5.dot(u5),V=u5.dot(F5),o=u5.dot(V6),a=F5.dot(F5),L=F5.dot(V6),d=H*a-V*V;if(d===0)return n.set(0,0,0),null;let s=1/d,M=(a*o-V*L)*s,l=(H*L-V*o)*s;return n.set(1-M-l,l,M)}static containsPoint(e,t,i,C){return this.getBarycoord(e,t,i,C,D5)===null?!1:D5.x>=0&&D5.y>=0&&D5.x+D5.y<=1}static getInterpolation(e,t,i,C,n,H,V,o){return this.getBarycoord(e,t,i,C,D5)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(n,D5.x),o.addScaledVector(H,D5.y),o.addScaledVector(V,D5.z),o)}static getInterpolatedAttribute(e,t,i,C,n,H){return s6.setScalar(0),M6.setScalar(0),l6.setScalar(0),s6.fromBufferAttribute(e,t),M6.fromBufferAttribute(e,i),l6.fromBufferAttribute(e,C),H.setScalar(0),H.addScaledVector(s6,n.x),H.addScaledVector(M6,n.y),H.addScaledVector(l6,n.z),H}static isFrontFacing(e,t,i,C){return u5.subVectors(i,t),F5.subVectors(e,t),u5.cross(F5).dot(C)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,C){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[C]),this}setFromAttributeAndIndices(e,t,i,C){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,C),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return u5.subVectors(this.c,this.b),F5.subVectors(this.a,this.b),u5.cross(F5).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,C,n){return r.getInterpolation(e,this.a,this.b,this.c,t,i,C,n)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,C=this.b,n=this.c,H,V;J0.subVectors(C,i),j0.subVectors(n,i),o6.subVectors(e,i);let o=J0.dot(o6),a=j0.dot(o6);if(o<=0&&a<=0)return t.copy(i);a6.subVectors(e,C);let L=J0.dot(a6),d=j0.dot(a6);if(L>=0&&d<=L)return t.copy(C);let s=o*d-L*a;if(s<=0&&o>=0&&L<=0)return H=o/(o-L),t.copy(i).addScaledVector(J0,H);L6.subVectors(e,n);let M=J0.dot(L6),l=j0.dot(L6);if(l>=0&&M<=l)return t.copy(n);let u=M*a-o*l;if(u<=0&&a>=0&&l<=0)return V=a/(a-l),t.copy(i).addScaledVector(j0,V);let p=L*l-M*d;if(p<=0&&d-L>=0&&M-l>=0)return se.subVectors(n,C),V=(d-L)/(d-L+(M-l)),t.copy(C).addScaledVector(se,V);let c=1/(p+u+s);return H=u*c,V=s*c,t.copy(i).addScaledVector(J0,H).addScaledVector(j0,V)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},r5=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(h5.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(h5.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=h5.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let n=i.getAttribute("position");if(t===!0&&n!==void 0&&e.isInstancedMesh!==!0)for(let H=0,V=n.count;H<V;H++)e.isMesh===!0?e.getVertexPosition(H,h5):h5.fromBufferAttribute(n,H),h5.applyMatrix4(e.matrixWorld),this.expandByPoint(h5);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),z7.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),z7.copy(i.boundingBox)),z7.applyMatrix4(e.matrixWorld),this.union(z7)}let C=e.children;for(let n=0,H=C.length;n<H;n++)this.expandByObject(C[n],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,h5),h5.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(F3),G7.subVectors(this.max,F3),e3.subVectors(e.a,F3),t3.subVectors(e.b,F3),i3.subVectors(e.c,F3),o0.subVectors(t3,e3),a0.subVectors(i3,t3),_0.subVectors(e3,i3);let t=[0,-o0.z,o0.y,0,-a0.z,a0.y,0,-_0.z,_0.y,o0.z,0,-o0.x,a0.z,0,-a0.x,_0.z,0,-_0.x,-o0.y,o0.x,0,-a0.y,a0.x,0,-_0.y,_0.x,0];return!d6(t,e3,t3,i3,G7)||(t=[1,0,0,0,1,0,0,0,1],!d6(t,e3,t3,i3,G7))?!1:(W7.crossVectors(o0,a0),t=[W7.x,W7.y,W7.z],d6(t,e3,t3,i3,G7))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,h5).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(h5).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(N5[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),N5[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),N5[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),N5[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),N5[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),N5[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),N5[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),N5[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(N5),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},N5=[new O,new O,new O,new O,new O,new O,new O,new O],h5=new O,z7=new r5,e3=new O,t3=new O,i3=new O,o0=new O,a0=new O,_0=new O,F3=new O,G7=new O,W7=new O,b0=new O;function d6(r,e,t,i,C){for(let n=0,H=r.length-3;n<=H;n+=3){b0.fromArray(r,n);let V=C.x*Math.abs(b0.x)+C.y*Math.abs(b0.y)+C.z*Math.abs(b0.z),o=e.dot(b0),a=t.dot(b0),L=i.dot(b0);if(Math.max(-Math.max(o,a,L),Math.min(o,a,L))>V)return!1}return!0}var v2=new O,$7=new v1,Yr=0,p2=class extends f5{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yr++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=g4,this.updateRanges=[],this.gpuType=M5,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let C=0,n=this.itemSize;C<n;C++)this.array[e+C]=t.array[i+C];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)$7.fromBufferAttribute(this,t),$7.applyMatrix3(e),this.setXY(t,$7.x,$7.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)v2.fromBufferAttribute(this,t),v2.applyMatrix3(e),this.setXYZ(t,v2.x,v2.y,v2.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)v2.fromBufferAttribute(this,t),v2.applyMatrix4(e),this.setXYZ(t,v2.x,v2.y,v2.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)v2.fromBufferAttribute(this,t),v2.applyNormalMatrix(e),this.setXYZ(t,v2.x,v2.y,v2.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)v2.fromBufferAttribute(this,t),v2.transformDirection(e),this.setXYZ(t,v2.x,v2.y,v2.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=m5(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=e2(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=m5(t,this.array)),t}setX(e,t){return this.normalized&&(t=e2(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=m5(t,this.array)),t}setY(e,t){return this.normalized&&(t=e2(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=m5(t,this.array)),t}setZ(e,t){return this.normalized&&(t=e2(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=m5(t,this.array)),t}setW(e,t){return this.normalized&&(t=e2(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=e2(t,this.array),i=e2(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,C){return e*=this.itemSize,this.normalized&&(t=e2(t,this.array),i=e2(i,this.array),C=e2(C,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=C,this}setXYZW(e,t,i,C,n){return e*=this.itemSize,this.normalized&&(t=e2(t,this.array),i=e2(i,this.array),C=e2(C,this.array),n=e2(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=C,this.array[e+3]=n,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==g4&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}};var i7=class extends p2{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var r7=class extends p2{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var s2=class extends p2{constructor(e,t,i){super(new Float32Array(e),t,i)}},Kr=new r5,D3=new O,c6=new O,Y5=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Kr.setFromPoints(e).getCenter(i);let C=0;for(let n=0,H=e.length;n<H;n++)C=Math.max(C,i.distanceToSquared(e[n]));return this.radius=Math.sqrt(C),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;D3.subVectors(e,this.center);let t=D3.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),C=(i-this.radius)*.5;this.center.addScaledVector(D3,C/i),this.radius+=C}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(c6.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(D3.copy(e.center).add(c6)),this.expandByPoint(D3.copy(e.center).sub(c6))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Qr=0,o5=new Y1,p6=new R2,r3=new O,e5=new r5,N3=new r5,O2=new O,g2=class r extends f5{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qr++}),this.uuid=G5(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(fr(e)?r7:i7)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let n=new k1().getNormalMatrix(e);i.applyNormalMatrix(n),i.needsUpdate=!0}let C=this.attributes.tangent;return C!==void 0&&(C.transformDirection(e),C.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return o5.makeRotationFromQuaternion(e),this.applyMatrix4(o5),this}rotateX(e){return o5.makeRotationX(e),this.applyMatrix4(o5),this}rotateY(e){return o5.makeRotationY(e),this.applyMatrix4(o5),this}rotateZ(e){return o5.makeRotationZ(e),this.applyMatrix4(o5),this}translate(e,t,i){return o5.makeTranslation(e,t,i),this.applyMatrix4(o5),this}scale(e,t,i){return o5.makeScale(e,t,i),this.applyMatrix4(o5),this}lookAt(e){return p6.lookAt(e),p6.updateMatrix(),this.applyMatrix4(p6.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(r3).negate(),this.translate(r3.x,r3.y,r3.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let C=0,n=e.length;C<n;C++){let H=e[C];i.push(H.x,H.y,H.z||0)}this.setAttribute("position",new s2(i,3))}else{let i=Math.min(e.length,t.count);for(let C=0;C<i;C++){let n=e[C];t.setXYZ(C,n.x,n.y,n.z||0)}e.length>t.count&&b1("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new r5);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){w1("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,C=t.length;i<C;i++){let n=t[i];e5.setFromBufferAttribute(n),this.morphTargetsRelative?(O2.addVectors(this.boundingBox.min,e5.min),this.boundingBox.expandByPoint(O2),O2.addVectors(this.boundingBox.max,e5.max),this.boundingBox.expandByPoint(O2)):(this.boundingBox.expandByPoint(e5.min),this.boundingBox.expandByPoint(e5.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&w1('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Y5);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){w1("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let i=this.boundingSphere.center;if(e5.setFromBufferAttribute(e),t)for(let n=0,H=t.length;n<H;n++){let V=t[n];N3.setFromBufferAttribute(V),this.morphTargetsRelative?(O2.addVectors(e5.min,N3.min),e5.expandByPoint(O2),O2.addVectors(e5.max,N3.max),e5.expandByPoint(O2)):(e5.expandByPoint(N3.min),e5.expandByPoint(N3.max))}e5.getCenter(i);let C=0;for(let n=0,H=e.count;n<H;n++)O2.fromBufferAttribute(e,n),C=Math.max(C,i.distanceToSquared(O2));if(t)for(let n=0,H=t.length;n<H;n++){let V=t[n],o=this.morphTargetsRelative;for(let a=0,L=V.count;a<L;a++)O2.fromBufferAttribute(V,a),o&&(r3.fromBufferAttribute(e,a),O2.add(r3)),C=Math.max(C,i.distanceToSquared(O2))}this.boundingSphere.radius=Math.sqrt(C),isNaN(this.boundingSphere.radius)&&w1('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){w1("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,C=t.normal,n=t.uv,H=this.getAttribute("tangent");(H===void 0||H.count!==i.count)&&(H=new p2(new Float32Array(4*i.count),4),this.setAttribute("tangent",H));let V=[],o=[];for(let m=0;m<i.count;m++)V[m]=new O,o[m]=new O;let a=new O,L=new O,d=new O,s=new v1,M=new v1,l=new v1,u=new O,p=new O;function c(m,Z,w){a.fromBufferAttribute(i,m),L.fromBufferAttribute(i,Z),d.fromBufferAttribute(i,w),s.fromBufferAttribute(n,m),M.fromBufferAttribute(n,Z),l.fromBufferAttribute(n,w),L.sub(a),d.sub(a),M.sub(s),l.sub(s);let T=1/(M.x*l.y-l.x*M.y);isFinite(T)&&(u.copy(L).multiplyScalar(l.y).addScaledVector(d,-M.y).multiplyScalar(T),p.copy(d).multiplyScalar(M.x).addScaledVector(L,-l.x).multiplyScalar(T),V[m].add(u),V[Z].add(u),V[w].add(u),o[m].add(p),o[Z].add(p),o[w].add(p))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let m=0,Z=A.length;m<Z;++m){let w=A[m],T=w.start,R=w.count;for(let W=T,$=T+R;W<$;W+=3)c(e.getX(W+0),e.getX(W+1),e.getX(W+2))}let v=new O,f=new O,S=new O,g=new O;function b(m){S.fromBufferAttribute(C,m),g.copy(S);let Z=V[m];v.copy(Z),v.sub(S.multiplyScalar(S.dot(Z))).normalize(),f.crossVectors(g,Z);let T=f.dot(o[m])<0?-1:1;H.setXYZW(m,v.x,v.y,v.z,T)}for(let m=0,Z=A.length;m<Z;++m){let w=A[m],T=w.start,R=w.count;for(let W=T,$=T+R;W<$;W+=3)b(e.getX(W+0)),b(e.getX(W+1)),b(e.getX(W+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new p2(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let s=0,M=i.count;s<M;s++)i.setXYZ(s,0,0,0);let C=new O,n=new O,H=new O,V=new O,o=new O,a=new O,L=new O,d=new O;if(e)for(let s=0,M=e.count;s<M;s+=3){let l=e.getX(s+0),u=e.getX(s+1),p=e.getX(s+2);C.fromBufferAttribute(t,l),n.fromBufferAttribute(t,u),H.fromBufferAttribute(t,p),L.subVectors(H,n),d.subVectors(C,n),L.cross(d),V.fromBufferAttribute(i,l),o.fromBufferAttribute(i,u),a.fromBufferAttribute(i,p),V.add(L),o.add(L),a.add(L),i.setXYZ(l,V.x,V.y,V.z),i.setXYZ(u,o.x,o.y,o.z),i.setXYZ(p,a.x,a.y,a.z)}else for(let s=0,M=t.count;s<M;s+=3)C.fromBufferAttribute(t,s+0),n.fromBufferAttribute(t,s+1),H.fromBufferAttribute(t,s+2),L.subVectors(H,n),d.subVectors(C,n),L.cross(d),i.setXYZ(s+0,L.x,L.y,L.z),i.setXYZ(s+1,L.x,L.y,L.z),i.setXYZ(s+2,L.x,L.y,L.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)O2.fromBufferAttribute(e,t),O2.normalize(),e.setXYZ(t,O2.x,O2.y,O2.z)}toNonIndexed(){function e(V,o){let a=V.array,L=V.itemSize,d=V.normalized,s=new a.constructor(o.length*L),M=0,l=0;for(let u=0,p=o.length;u<p;u++){V.isInterleavedBufferAttribute?M=o[u]*V.data.stride+V.offset:M=o[u]*L;for(let c=0;c<L;c++)s[l++]=a[M++]}return new p2(s,L,d)}if(this.index===null)return b1("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,i=this.index.array,C=this.attributes;for(let V in C){let o=C[V],a=e(o,i);t.setAttribute(V,a)}let n=this.morphAttributes;for(let V in n){let o=[],a=n[V];for(let L=0,d=a.length;L<d;L++){let s=a[L],M=e(s,i);o.push(M)}t.morphAttributes[V]=o}t.morphTargetsRelative=this.morphTargetsRelative;let H=this.groups;for(let V=0,o=H.length;V<o;V++){let a=H[V];t.addGroup(a.start,a.count,a.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let a in o)o[a]!==void 0&&(e[a]=o[a]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let o in i){let a=i[o];e.data.attributes[o]=a.toJSON(e.data)}let C={},n=!1;for(let o in this.morphAttributes){let a=this.morphAttributes[o],L=[];for(let d=0,s=a.length;d<s;d++){let M=a[d];L.push(M.toJSON(e.data))}L.length>0&&(C[o]=L,n=!0)}n&&(e.data.morphAttributes=C,e.data.morphTargetsRelative=this.morphTargetsRelative);let H=this.groups;H.length>0&&(e.data.groups=JSON.parse(JSON.stringify(H)));let V=this.boundingSphere;return V!==null&&(e.data.boundingSphere=V.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let C=e.attributes;for(let a in C){let L=C[a];this.setAttribute(a,L.clone(t))}let n=e.morphAttributes;for(let a in n){let L=[],d=n[a];for(let s=0,M=d.length;s<M;s++)L.push(d[s].clone(t));this.morphAttributes[a]=L}this.morphTargetsRelative=e.morphTargetsRelative;let H=e.groups;for(let a=0,L=H.length;a<L;a++){let d=H[a];this.addGroup(d.start,d.count,d.materialIndex)}let V=e.boundingBox;V!==null&&(this.boundingBox=V.clone());let o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},C7=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=g4,this.updateRanges=[],this.version=0,this.uuid=G5()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let C=0,n=this.stride;C<n;C++)this.array[e+C]=t.array[i+C];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=G5()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=G5()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},U2=new O,m3=class r{constructor(e,t,i,C=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=C}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)U2.fromBufferAttribute(this,t),U2.applyMatrix4(e),this.setXYZ(t,U2.x,U2.y,U2.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)U2.fromBufferAttribute(this,t),U2.applyNormalMatrix(e),this.setXYZ(t,U2.x,U2.y,U2.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)U2.fromBufferAttribute(this,t),U2.transformDirection(e),this.setXYZ(t,U2.x,U2.y,U2.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=m5(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=e2(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=e2(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=e2(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=e2(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=e2(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=m5(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=m5(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=m5(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=m5(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=e2(t,this.array),i=e2(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,C){return e=e*this.data.stride+this.offset,this.normalized&&(t=e2(t,this.array),i=e2(i,this.array),C=e2(C,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=C,this}setXYZW(e,t,i,C,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=e2(t,this.array),i=e2(i,this.array),C=e2(C,this.array),n=e2(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=C,this.data.array[e+3]=n,this}clone(e){if(e===void 0){j3("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let C=i*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)t.push(this.data.array[C+n])}return new p2(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){j3("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let C=i*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)t.push(this.data.array[C+n])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Jr=0,E5=class extends f5{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jr++}),this.uuid=G5(),this.name="",this.type="Material",this.blending=X5,this.side=$5,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=l4,this.blendDst=d4,this.blendEquation=M0,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new R1(0,0,0),this.blendAlpha=0,this.depthFunc=R0,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_6,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=O0,this.stencilZFail=O0,this.stencilZPass=O0,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){b1(`Material: parameter '${t}' has value of undefined.`);continue}let C=this[t];if(C===void 0){b1(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}C&&C.isColor?C.set(i):C&&C.isVector2&&i&&i.isVector2||C&&C.isEuler&&i&&i.isEuler||C&&C.isVector3&&i&&i.isVector3?C.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==X5&&(i.blending=this.blending),this.side!==$5&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==l4&&(i.blendSrc=this.blendSrc),this.blendDst!==d4&&(i.blendDst=this.blendDst),this.blendEquation!==M0&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==R0&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_6&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==O0&&(i.stencilFail=this.stencilFail),this.stencilZFail!==O0&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==O0&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.allowOverride===!1&&(i.allowOverride=!1),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function C(n){let H=[];for(let V in n){let o=n[V];delete o.metadata,H.push(o)}return H}if(t){let n=C(e.textures),H=C(e.images);n.length>0&&(i.textures=n),H.length>0&&(i.images=H)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new R1().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new v1().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new v1().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let C=t.length;i=new Array(C);for(let n=0;n!==C;++n)i[n]=t[n].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},P0=class extends E5{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new R1(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},C3,U3=new O,n3=new O,H3=new O,V3=new v1,z3=new v1,st=new Y1,X7=new O,G3=new O,q7=new O,Me=new v1,u6=new v1,le=new v1,A3=class extends R2{constructor(e=new P0){if(super(),this.isSprite=!0,this.type="Sprite",C3===void 0){C3=new g2;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new C7(t,5);C3.setIndex([0,1,2,0,2,3]),C3.setAttribute("position",new m3(i,3,0,!1)),C3.setAttribute("uv",new m3(i,2,3,!1))}this.geometry=C3,this.material=e,this.center=new v1(.5,.5),this.count=1}raycast(e,t){e.camera===null&&w1('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),n3.setFromMatrixScale(this.matrixWorld),st.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),H3.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&n3.multiplyScalar(-H3.z);let i=this.material.rotation,C,n;i!==0&&(n=Math.cos(i),C=Math.sin(i));let H=this.center;Y7(X7.set(-.5,-.5,0),H3,H,n3,C,n),Y7(G3.set(.5,-.5,0),H3,H,n3,C,n),Y7(q7.set(.5,.5,0),H3,H,n3,C,n),Me.set(0,0),u6.set(1,0),le.set(1,1);let V=e.ray.intersectTriangle(X7,G3,q7,!1,U3);if(V===null&&(Y7(G3.set(-.5,.5,0),H3,H,n3,C,n),u6.set(0,1),V=e.ray.intersectTriangle(X7,q7,G3,!1,U3),V===null))return;let o=e.ray.origin.distanceTo(U3);o<e.near||o>e.far||t.push({distance:o,point:U3.clone(),uv:z5.getInterpolation(U3,X7,G3,q7,Me,u6,le,new v1),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Y7(r,e,t,i,C,n){V3.subVectors(r,t).addScalar(.5).multiply(i),C!==void 0?(z3.x=n*V3.x-C*V3.y,z3.y=C*V3.x+n*V3.y):z3.copy(V3),r.copy(e),r.x+=z3.x,r.y+=z3.y,r.applyMatrix4(st)}var U5=new O,h6=new O,K7=new O,L0=new O,m6=new O,Q7=new O,A6=new O,l0=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,U5)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=U5.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(U5.copy(this.origin).addScaledVector(this.direction,t),U5.distanceToSquared(e))}distanceSqToSegment(e,t,i,C){h6.copy(e).add(t).multiplyScalar(.5),K7.copy(t).sub(e).normalize(),L0.copy(this.origin).sub(h6);let n=e.distanceTo(t)*.5,H=-this.direction.dot(K7),V=L0.dot(this.direction),o=-L0.dot(K7),a=L0.lengthSq(),L=Math.abs(1-H*H),d,s,M,l;if(L>0)if(d=H*o-V,s=H*V-o,l=n*L,d>=0)if(s>=-l)if(s<=l){let u=1/L;d*=u,s*=u,M=d*(d+H*s+2*V)+s*(H*d+s+2*o)+a}else s=n,d=Math.max(0,-(H*s+V)),M=-d*d+s*(s+2*o)+a;else s=-n,d=Math.max(0,-(H*s+V)),M=-d*d+s*(s+2*o)+a;else s<=-l?(d=Math.max(0,-(-H*n+V)),s=d>0?-n:Math.min(Math.max(-n,-o),n),M=-d*d+s*(s+2*o)+a):s<=l?(d=0,s=Math.min(Math.max(-n,-o),n),M=s*(s+2*o)+a):(d=Math.max(0,-(H*n+V)),s=d>0?n:Math.min(Math.max(-n,-o),n),M=-d*d+s*(s+2*o)+a);else s=H>0?-n:n,d=Math.max(0,-(H*s+V)),M=-d*d+s*(s+2*o)+a;return i&&i.copy(this.origin).addScaledVector(this.direction,d),C&&C.copy(h6).addScaledVector(K7,s),M}intersectSphere(e,t){U5.subVectors(e.center,this.origin);let i=U5.dot(this.direction),C=U5.dot(U5)-i*i,n=e.radius*e.radius;if(C>n)return null;let H=Math.sqrt(n-C),V=i-H,o=i+H;return o<0?null:V<0?this.at(o,t):this.at(V,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,C,n,H,V,o,a=1/this.direction.x,L=1/this.direction.y,d=1/this.direction.z,s=this.origin;return a>=0?(i=(e.min.x-s.x)*a,C=(e.max.x-s.x)*a):(i=(e.max.x-s.x)*a,C=(e.min.x-s.x)*a),L>=0?(n=(e.min.y-s.y)*L,H=(e.max.y-s.y)*L):(n=(e.max.y-s.y)*L,H=(e.min.y-s.y)*L),i>H||n>C||((n>i||isNaN(i))&&(i=n),(H<C||isNaN(C))&&(C=H),d>=0?(V=(e.min.z-s.z)*d,o=(e.max.z-s.z)*d):(V=(e.max.z-s.z)*d,o=(e.min.z-s.z)*d),i>o||V>C)||((V>i||i!==i)&&(i=V),(o<C||C!==C)&&(C=o),C<0)?null:this.at(i>=0?i:C,t)}intersectsBox(e){return this.intersectBox(e,U5)!==null}intersectTriangle(e,t,i,C,n){m6.subVectors(t,e),Q7.subVectors(i,e),A6.crossVectors(m6,Q7);let H=this.direction.dot(A6),V;if(H>0){if(C)return null;V=1}else if(H<0)V=-1,H=-H;else return null;L0.subVectors(this.origin,e);let o=V*this.direction.dot(Q7.crossVectors(L0,Q7));if(o<0)return null;let a=V*this.direction.dot(m6.cross(L0));if(a<0||o+a>H)return null;let L=-V*L0.dot(A6);return L<0?null:this.at(L/H,n)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},d0=class extends E5{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new R1(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new q5,this.combine=I6,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},de=new Y1,w0=new l0,J7=new Y5,ce=new O,j7=new O,e4=new O,t4=new O,f6=new O,i4=new O,pe=new O,r4=new O,S2=class extends R2{constructor(e=new g2,t=new d0){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let C=t[i[0]];if(C!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,H=C.length;n<H;n++){let V=C[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[V]=n}}}}getVertexPosition(e,t){let i=this.geometry,C=i.attributes.position,n=i.morphAttributes.position,H=i.morphTargetsRelative;t.fromBufferAttribute(C,e);let V=this.morphTargetInfluences;if(n&&V){i4.set(0,0,0);for(let o=0,a=n.length;o<a;o++){let L=V[o],d=n[o];L!==0&&(f6.fromBufferAttribute(d,e),H?i4.addScaledVector(f6,L):i4.addScaledVector(f6.sub(t),L))}t.add(i4)}return t}raycast(e,t){let i=this.geometry,C=this.material,n=this.matrixWorld;C!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),J7.copy(i.boundingSphere),J7.applyMatrix4(n),w0.copy(e.ray).recast(e.near),!(J7.containsPoint(w0.origin)===!1&&(w0.intersectSphere(J7,ce)===null||w0.origin.distanceToSquared(ce)>(e.far-e.near)**2))&&(de.copy(n).invert(),w0.copy(e.ray).applyMatrix4(de),!(i.boundingBox!==null&&w0.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,w0)))}_computeIntersections(e,t,i){let C,n=this.geometry,H=this.material,V=n.index,o=n.attributes.position,a=n.attributes.uv,L=n.attributes.uv1,d=n.attributes.normal,s=n.groups,M=n.drawRange;if(V!==null)if(Array.isArray(H))for(let l=0,u=s.length;l<u;l++){let p=s[l],c=H[p.materialIndex],A=Math.max(p.start,M.start),v=Math.min(V.count,Math.min(p.start+p.count,M.start+M.count));for(let f=A,S=v;f<S;f+=3){let g=V.getX(f),b=V.getX(f+1),m=V.getX(f+2);C=C4(this,c,e,i,a,L,d,g,b,m),C&&(C.faceIndex=Math.floor(f/3),C.face.materialIndex=p.materialIndex,t.push(C))}}else{let l=Math.max(0,M.start),u=Math.min(V.count,M.start+M.count);for(let p=l,c=u;p<c;p+=3){let A=V.getX(p),v=V.getX(p+1),f=V.getX(p+2);C=C4(this,H,e,i,a,L,d,A,v,f),C&&(C.faceIndex=Math.floor(p/3),t.push(C))}}else if(o!==void 0)if(Array.isArray(H))for(let l=0,u=s.length;l<u;l++){let p=s[l],c=H[p.materialIndex],A=Math.max(p.start,M.start),v=Math.min(o.count,Math.min(p.start+p.count,M.start+M.count));for(let f=A,S=v;f<S;f+=3){let g=f,b=f+1,m=f+2;C=C4(this,c,e,i,a,L,d,g,b,m),C&&(C.faceIndex=Math.floor(f/3),C.face.materialIndex=p.materialIndex,t.push(C))}}else{let l=Math.max(0,M.start),u=Math.min(o.count,M.start+M.count);for(let p=l,c=u;p<c;p+=3){let A=p,v=p+1,f=p+2;C=C4(this,H,e,i,a,L,d,A,v,f),C&&(C.faceIndex=Math.floor(p/3),t.push(C))}}}};function jr(r,e,t,i,C,n,H,V){let o;if(e.side===W2?o=i.intersectTriangle(H,n,C,!0,V):o=i.intersectTriangle(C,n,H,e.side===$5,V),o===null)return null;r4.copy(V),r4.applyMatrix4(r.matrixWorld);let a=t.ray.origin.distanceTo(r4);return a<t.near||a>t.far?null:{distance:a,point:r4.clone(),object:r}}function C4(r,e,t,i,C,n,H,V,o,a){r.getVertexPosition(V,j7),r.getVertexPosition(o,e4),r.getVertexPosition(a,t4);let L=jr(r,e,t,i,j7,e4,t4,pe);if(L){let d=new O;z5.getBarycoord(pe,j7,e4,t4,d),C&&(L.uv=z5.getInterpolatedAttribute(C,V,o,a,d,new v1)),n&&(L.uv1=z5.getInterpolatedAttribute(n,V,o,a,d,new v1)),H&&(L.normal=z5.getInterpolatedAttribute(H,V,o,a,d,new O),L.normal.dot(i.direction)>0&&L.normal.multiplyScalar(-1));let s={a:V,b:o,c:a,normal:new O,materialIndex:0};z5.getNormal(j7,e4,t4,s.normal),L.face=s,L.barycoord=d}return L}var n7=class extends G2{constructor(e=null,t=1,i=1,C,n,H,V,o,a=E2,L=E2,d,s){super(null,H,V,o,a,L,C,n,d,s),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var f3=class extends p2{constructor(e,t,i,C=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=C}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},o3=new Y1,ue=new Y1,n4=[],he=new r5,eC=new Y1,W3=new S2,$3=new Y5,H7=class extends S2{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new f3(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let C=0;C<i;C++)this.setMatrixAt(C,eC)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new r5),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,o3),he.copy(e.boundingBox).applyMatrix4(o3),this.boundingBox.union(he)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Y5),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,o3),$3.copy(e.boundingSphere).applyMatrix4(o3),this.boundingSphere.union($3)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,C=this.morphTexture.source.data.data,n=i.length+1,H=e*n+1;for(let V=0;V<i.length;V++)i[V]=C[H+V]}raycast(e,t){let i=this.matrixWorld,C=this.count;if(W3.geometry=this.geometry,W3.material=this.material,W3.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$3.copy(this.boundingSphere),$3.applyMatrix4(i),e.ray.intersectsSphere($3)!==!1))for(let n=0;n<C;n++){this.getMatrixAt(n,o3),ue.multiplyMatrices(i,o3),W3.matrixWorld=ue,W3.raycast(e,n4);for(let H=0,V=n4.length;H<V;H++){let o=n4[H];o.instanceId=n,o.object=this,t.push(o)}n4.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new f3(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,C=i.length+1;this.morphTexture===null&&(this.morphTexture=new n7(new Float32Array(C*this.count),C,this.count,Q4,M5));let n=this.morphTexture.source.data.data,H=0;for(let a=0;a<i.length;a++)H+=i[a];let V=this.geometry.morphTargetsRelative?1:1-H,o=C*e;return n[o]=V,n.set(i,o+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},x6=new O,tC=new O,iC=new k1,a5=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,C){return this.normal.set(e,t,i),this.constant=C,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let C=x6.subVectors(i,t).cross(tC.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(C,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let C=e.delta(x6),n=this.normal.dot(C);if(n===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let H=-(e.start.dot(this.normal)+this.constant)/n;return i===!0&&(H<0||H>1)?null:t.copy(e.start).addScaledVector(C,H)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||iC.getNormalMatrix(e),C=this.coplanarPoint(x6).applyMatrix4(e),n=this.normal.applyMatrix3(i).normalize();return this.constant=-C.dot(n),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},T0=new Y5,rC=new v1(.5,.5),H4=new O,x3=class{constructor(e=new a5,t=new a5,i=new a5,C=new a5,n=new a5,H=new a5){this.planes=[e,t,i,C,n,H]}set(e,t,i,C,n,H){let V=this.planes;return V[0].copy(e),V[1].copy(t),V[2].copy(i),V[3].copy(C),V[4].copy(n),V[5].copy(H),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=A5,i=!1){let C=this.planes,n=e.elements,H=n[0],V=n[1],o=n[2],a=n[3],L=n[4],d=n[5],s=n[6],M=n[7],l=n[8],u=n[9],p=n[10],c=n[11],A=n[12],v=n[13],f=n[14],S=n[15];if(C[0].setComponents(a-H,M-L,c-l,S-A).normalize(),C[1].setComponents(a+H,M+L,c+l,S+A).normalize(),C[2].setComponents(a+V,M+d,c+u,S+v).normalize(),C[3].setComponents(a-V,M-d,c-u,S-v).normalize(),i)C[4].setComponents(o,s,p,f).normalize(),C[5].setComponents(a-o,M-s,c-p,S-f).normalize();else if(C[4].setComponents(a-o,M-s,c-p,S-f).normalize(),t===A5)C[5].setComponents(a+o,M+s,c+p,S+f).normalize();else if(t===l3)C[5].setComponents(o,s,p,f).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),T0.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),T0.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(T0)}intersectsSprite(e){T0.center.set(0,0,0);let t=rC.distanceTo(e.center);return T0.radius=.7071067811865476+t,T0.applyMatrix4(e.matrixWorld),this.intersectsSphere(T0)}intersectsSphere(e){let t=this.planes,i=e.center,C=-e.radius;for(let n=0;n<6;n++)if(t[n].distanceToPoint(i)<C)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let C=t[i];if(H4.x=C.normal.x>0?e.max.x:e.min.x,H4.y=C.normal.y>0?e.max.y:e.min.y,H4.z=C.normal.z>0?e.max.z:e.min.z,C.distanceToPoint(H4)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var v3=class extends E5{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new R1(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},me=new Y1,b6=new l0,V4=new Y5,o4=new O,V7=class extends R2{constructor(e=new g2,t=new v3){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,C=this.matrixWorld,n=e.params.Points.threshold,H=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),V4.copy(i.boundingSphere),V4.applyMatrix4(C),V4.radius+=n,e.ray.intersectsSphere(V4)===!1)return;me.copy(C).invert(),b6.copy(e.ray).applyMatrix4(me);let V=n/((this.scale.x+this.scale.y+this.scale.z)/3),o=V*V,a=i.index,d=i.attributes.position;if(a!==null){let s=Math.max(0,H.start),M=Math.min(a.count,H.start+H.count);for(let l=s,u=M;l<u;l++){let p=a.getX(l);o4.fromBufferAttribute(d,p),Ae(o4,p,o,C,e,t,this)}}else{let s=Math.max(0,H.start),M=Math.min(d.count,H.start+H.count);for(let l=s,u=M;l<u;l++)o4.fromBufferAttribute(d,l),Ae(o4,l,o,C,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let C=t[i[0]];if(C!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,H=C.length;n<H;n++){let V=C[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[V]=n}}}}};function Ae(r,e,t,i,C,n,H){let V=b6.distanceSqToPoint(r);if(V<t){let o=new O;b6.closestPointToPoint(r,o),o.applyMatrix4(i);let a=C.ray.origin.distanceTo(o);if(a<C.near||a>C.far)return;n.push({distance:a,distanceToRay:Math.sqrt(V),point:o,index:e,face:null,faceIndex:null,barycoord:null,object:H})}}var o7=class extends G2{constructor(e=[],t=A0,i,C,n,H,V,o,a,L){super(e,t,i,C,n,H,V,o,a,L),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},k0=class extends G2{constructor(e,t,i,C,n,H,V,o,a){super(e,t,i,C,n,H,V,o,a),this.isCanvasTexture=!0,this.needsUpdate=!0}};var K5=class extends G2{constructor(e,t,i=g5,C,n,H,V=E2,o=E2,a,L=O5,d=1){if(L!==O5&&L!==x0)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let s={width:e,height:t,depth:d};super(s,C,n,H,V,o,L,i,a),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new p3(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},_4=class extends K5{constructor(e,t=g5,i=A0,C,n,H=E2,V=E2,o,a=O5){let L={width:e,height:e,depth:1},d=[L,L,L,L,L,L];super(e,e,t,i,C,n,H,V,o,a),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},a7=class extends G2{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},L5=class r extends g2{constructor(e=1,t=1,i=1,C=1,n=1,H=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:C,heightSegments:n,depthSegments:H};let V=this;C=Math.floor(C),n=Math.floor(n),H=Math.floor(H);let o=[],a=[],L=[],d=[],s=0,M=0;l("z","y","x",-1,-1,i,t,e,H,n,0),l("z","y","x",1,-1,i,t,-e,H,n,1),l("x","z","y",1,1,e,i,t,C,H,2),l("x","z","y",1,-1,e,i,-t,C,H,3),l("x","y","z",1,-1,e,t,i,C,n,4),l("x","y","z",-1,-1,e,t,-i,C,n,5),this.setIndex(o),this.setAttribute("position",new s2(a,3)),this.setAttribute("normal",new s2(L,3)),this.setAttribute("uv",new s2(d,2));function l(u,p,c,A,v,f,S,g,b,m,Z){let w=f/b,T=S/m,R=f/2,W=S/2,$=g/2,y=b+1,P=m+1,I=0,D=0,K=new O;for(let r1=0;r1<P;r1++){let H1=r1*T-W;for(let u1=0;u1<y;u1++){let F1=u1*w-R;K[u]=F1*A,K[p]=H1*v,K[c]=$,a.push(K.x,K.y,K.z),K[u]=0,K[p]=0,K[c]=g>0?1:-1,L.push(K.x,K.y,K.z),d.push(u1/b),d.push(1-r1/m),I+=1}}for(let r1=0;r1<m;r1++)for(let H1=0;H1<b;H1++){let u1=s+H1+y*r1,F1=s+H1+y*(r1+1),Q1=s+(H1+1)+y*(r1+1),z1=s+(H1+1)+y*r1;o.push(u1,F1,z1),o.push(F1,Q1,z1),D+=6}V.addGroup(M,D,Z),M+=D,s+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var x5=class r extends g2{constructor(e=1,t=1,i=1,C=32,n=1,H=!1,V=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:C,heightSegments:n,openEnded:H,thetaStart:V,thetaLength:o};let a=this;C=Math.floor(C),n=Math.floor(n);let L=[],d=[],s=[],M=[],l=0,u=[],p=i/2,c=0;A(),H===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(L),this.setAttribute("position",new s2(d,3)),this.setAttribute("normal",new s2(s,3)),this.setAttribute("uv",new s2(M,2));function A(){let f=new O,S=new O,g=0,b=(t-e)/i;for(let m=0;m<=n;m++){let Z=[],w=m/n,T=w*(t-e)+e;for(let R=0;R<=C;R++){let W=R/C,$=W*o+V,y=Math.sin($),P=Math.cos($);S.x=T*y,S.y=-w*i+p,S.z=T*P,d.push(S.x,S.y,S.z),f.set(y,b,P).normalize(),s.push(f.x,f.y,f.z),M.push(W,1-w),Z.push(l++)}u.push(Z)}for(let m=0;m<C;m++)for(let Z=0;Z<n;Z++){let w=u[Z][m],T=u[Z+1][m],R=u[Z+1][m+1],W=u[Z][m+1];(e>0||Z!==0)&&(L.push(w,T,W),g+=3),(t>0||Z!==n-1)&&(L.push(T,R,W),g+=3)}a.addGroup(c,g,0),c+=g}function v(f){let S=l,g=new v1,b=new O,m=0,Z=f===!0?e:t,w=f===!0?1:-1;for(let R=1;R<=C;R++)d.push(0,p*w,0),s.push(0,w,0),M.push(.5,.5),l++;let T=l;for(let R=0;R<=C;R++){let $=R/C*o+V,y=Math.cos($),P=Math.sin($);b.x=Z*P,b.y=p*w,b.z=Z*y,d.push(b.x,b.y,b.z),s.push(0,w,0),g.x=y*.5+.5,g.y=P*.5*w+.5,M.push(g.x,g.y),l++}for(let R=0;R<C;R++){let W=S+R,$=T+R;f===!0?L.push($,$+1,W):L.push($+1,$,W),m+=3}a.addGroup(c,m,f===!0?1:2),c+=m}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var b4=class r extends g2{constructor(e=[],t=[],i=1,C=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:C};let n=[],H=[];V(C),a(i),L(),this.setAttribute("position",new s2(n,3)),this.setAttribute("normal",new s2(n.slice(),3)),this.setAttribute("uv",new s2(H,2)),C===0?this.computeVertexNormals():this.normalizeNormals();function V(A){let v=new O,f=new O,S=new O;for(let g=0;g<t.length;g+=3)M(t[g+0],v),M(t[g+1],f),M(t[g+2],S),o(v,f,S,A)}function o(A,v,f,S){let g=S+1,b=[];for(let m=0;m<=g;m++){b[m]=[];let Z=A.clone().lerp(f,m/g),w=v.clone().lerp(f,m/g),T=g-m;for(let R=0;R<=T;R++)R===0&&m===g?b[m][R]=Z:b[m][R]=Z.clone().lerp(w,R/T)}for(let m=0;m<g;m++)for(let Z=0;Z<2*(g-m)-1;Z++){let w=Math.floor(Z/2);Z%2===0?(s(b[m][w+1]),s(b[m+1][w]),s(b[m][w])):(s(b[m][w+1]),s(b[m+1][w+1]),s(b[m+1][w]))}}function a(A){let v=new O;for(let f=0;f<n.length;f+=3)v.x=n[f+0],v.y=n[f+1],v.z=n[f+2],v.normalize().multiplyScalar(A),n[f+0]=v.x,n[f+1]=v.y,n[f+2]=v.z}function L(){let A=new O;for(let v=0;v<n.length;v+=3){A.x=n[v+0],A.y=n[v+1],A.z=n[v+2];let f=p(A)/2/Math.PI+.5,S=c(A)/Math.PI+.5;H.push(f,1-S)}l(),d()}function d(){for(let A=0;A<H.length;A+=6){let v=H[A+0],f=H[A+2],S=H[A+4],g=Math.max(v,f,S),b=Math.min(v,f,S);g>.9&&b<.1&&(v<.2&&(H[A+0]+=1),f<.2&&(H[A+2]+=1),S<.2&&(H[A+4]+=1))}}function s(A){n.push(A.x,A.y,A.z)}function M(A,v){let f=A*3;v.x=e[f+0],v.y=e[f+1],v.z=e[f+2]}function l(){let A=new O,v=new O,f=new O,S=new O,g=new v1,b=new v1,m=new v1;for(let Z=0,w=0;Z<n.length;Z+=9,w+=6){A.set(n[Z+0],n[Z+1],n[Z+2]),v.set(n[Z+3],n[Z+4],n[Z+5]),f.set(n[Z+6],n[Z+7],n[Z+8]),g.set(H[w+0],H[w+1]),b.set(H[w+2],H[w+3]),m.set(H[w+4],H[w+5]),S.copy(A).add(v).add(f).divideScalar(3);let T=p(S);u(g,w+0,A,T),u(b,w+2,v,T),u(m,w+4,f,T)}}function u(A,v,f,S){S<0&&A.x===1&&(H[v]=A.x-1),f.x===0&&f.z===0&&(H[v]=S/2/Math.PI+.5)}function p(A){return Math.atan2(A.z,-A.x)}function c(A){return Math.atan2(-A.y,Math.sqrt(A.x*A.x+A.z*A.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.detail)}};var L7=class r extends b4{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,C=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],n=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(C,n,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}};var B0=class r extends g2{constructor(e=1,t=1,i=1,C=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:C};let n=e/2,H=t/2,V=Math.floor(i),o=Math.floor(C),a=V+1,L=o+1,d=e/V,s=t/o,M=[],l=[],u=[],p=[];for(let c=0;c<L;c++){let A=c*s-H;for(let v=0;v<a;v++){let f=v*d-n;l.push(f,-A,0),u.push(0,0,1),p.push(v/V),p.push(1-c/o)}}for(let c=0;c<o;c++)for(let A=0;A<V;A++){let v=A+a*c,f=A+a*(c+1),S=A+1+a*(c+1),g=A+1+a*c;M.push(v,f,g),M.push(f,S,g)}this.setIndex(M),this.setAttribute("position",new s2(l,3)),this.setAttribute("normal",new s2(u,3)),this.setAttribute("uv",new s2(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}};var g3=class r extends g2{constructor(e=1,t=32,i=16,C=0,n=Math.PI*2,H=0,V=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:C,phiLength:n,thetaStart:H,thetaLength:V},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let o=Math.min(H+V,Math.PI),a=0,L=[],d=new O,s=new O,M=[],l=[],u=[],p=[];for(let c=0;c<=i;c++){let A=[],v=c/i,f=H+v*V,S=e*Math.cos(f),g=Math.sqrt(e*e-S*S),b=0;c===0&&H===0?b=.5/t:c===i&&o===Math.PI&&(b=-.5/t);for(let m=0;m<=t;m++){let Z=m/t,w=C+Z*n;d.x=-g*Math.cos(w),d.y=S,d.z=g*Math.sin(w),l.push(d.x,d.y,d.z),s.copy(d).normalize(),u.push(s.x,s.y,s.z),p.push(Z+b,1-v),A.push(a++)}L.push(A)}for(let c=0;c<i;c++)for(let A=0;A<t;A++){let v=L[c][A+1],f=L[c][A],S=L[c+1][A],g=L[c+1][A+1];(c!==0||H>0)&&M.push(v,f,g),(c!==i-1||o<Math.PI)&&M.push(f,S,g)}this.setIndex(M),this.setAttribute("position",new s2(l,3)),this.setAttribute("normal",new s2(u,3)),this.setAttribute("uv",new s2(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var s7=class r extends g2{constructor(e=1,t=.4,i=12,C=48,n=Math.PI*2,H=0,V=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:C,arc:n,thetaStart:H,thetaLength:V},i=Math.floor(i),C=Math.floor(C);let o=[],a=[],L=[],d=[],s=new O,M=new O,l=new O;for(let u=0;u<=i;u++){let p=H+u/i*V;for(let c=0;c<=C;c++){let A=c/C*n;M.x=(e+t*Math.cos(p))*Math.cos(A),M.y=(e+t*Math.cos(p))*Math.sin(A),M.z=t*Math.sin(p),a.push(M.x,M.y,M.z),s.x=e*Math.cos(A),s.y=e*Math.sin(A),l.subVectors(M,s).normalize(),L.push(l.x,l.y,l.z),d.push(c/C),d.push(u/i)}}for(let u=1;u<=i;u++)for(let p=1;p<=C;p++){let c=(C+1)*u+p-1,A=(C+1)*(u-1)+p-1,v=(C+1)*(u-1)+p,f=(C+1)*u+p;o.push(c,A,f),o.push(A,v,f)}this.setIndex(o),this.setAttribute("position",new s2(a,3)),this.setAttribute("normal",new s2(L,3)),this.setAttribute("uv",new s2(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};function U0(r){let e={};for(let t in r){e[t]={};for(let i in r[t]){let C=r[t][i];if(fe(C))C.isRenderTargetTexture?(b1("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=C.clone();else if(Array.isArray(C))if(fe(C[0])){let n=[];for(let H=0,V=C.length;H<V;H++)n[H]=C[H].clone();e[t][i]=n}else e[t][i]=C.slice();else e[t][i]=C}}return e}function N2(r){let e={};for(let t=0;t<r.length;t++){let i=U0(r[t]);for(let C in i)e[C]=i[C]}return e}function fe(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function CC(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function t8(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:$1.workingColorSpace}var Mt={clone:U0,merge:N2},nC=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,HC=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,C5=class extends E5{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nC,this.fragmentShader=HC,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=U0(e.uniforms),this.uniformsGroups=CC(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let C in this.uniforms){let H=this.uniforms[C].value;H&&H.isTexture?t.uniforms[C]={type:"t",value:H.toJSON(e).uuid}:H&&H.isColor?t.uniforms[C]={type:"c",value:H.getHex()}:H&&H.isVector2?t.uniforms[C]={type:"v2",value:H.toArray()}:H&&H.isVector3?t.uniforms[C]={type:"v3",value:H.toArray()}:H&&H.isVector4?t.uniforms[C]={type:"v4",value:H.toArray()}:H&&H.isMatrix3?t.uniforms[C]={type:"m3",value:H.toArray()}:H&&H.isMatrix4?t.uniforms[C]={type:"m4",value:H.toArray()}:t.uniforms[C]={value:H}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let C in this.extensions)this.extensions[C]===!0&&(i[C]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let C=e.uniforms[i];switch(this.uniforms[i]={},C.type){case"t":this.uniforms[i].value=t[C.value]||null;break;case"c":this.uniforms[i].value=new R1().setHex(C.value);break;case"v2":this.uniforms[i].value=new v1().fromArray(C.value);break;case"v3":this.uniforms[i].value=new O().fromArray(C.value);break;case"v4":this.uniforms[i].value=new o2().fromArray(C.value);break;case"m3":this.uniforms[i].value=new k1().fromArray(C.value);break;case"m4":this.uniforms[i].value=new Y1().fromArray(C.value);break;default:this.uniforms[i].value=C.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},w4=class extends C5{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},I0=class extends E5{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new R1(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new R1(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=T9,this.normalScale=new v1(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new q5,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var T4=class extends E5{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Je,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},O4=class extends E5{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function a4(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}var c0=class{constructor(e,t,i,C){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=C!==void 0?C:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,C=t[i],n=t[i-1];i:{e:{let H;t:{r:if(!(e<C)){for(let V=i+2;;){if(C===void 0){if(e<n)break r;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===V)break;if(n=C,C=t[++i],e<C)break e}H=t.length;break t}if(!(e>=n)){let V=t[1];e<V&&(i=2,n=V);for(let o=i-2;;){if(n===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(C=n,n=t[--i-1],e>=n)break e}H=i,i=0;break t}break i}for(;i<H;){let V=i+H>>>1;e<t[V]?H=V:i=V+1}if(C=t[i],n=t[i-1],n===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(C===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,n,C)}return this.interpolate_(i,n,e,C)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,C=this.valueSize,n=e*C;for(let H=0;H!==C;++H)t[H]=i[n+H];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},E4=class extends c0{constructor(e,t,i,C){super(e,t,i,C),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:S6,endingEnd:S6}}intervalChanged_(e,t,i){let C=this.parameterPositions,n=e-2,H=e+1,V=C[n],o=C[H];if(V===void 0)switch(this.getSettings_().endingStart){case y6:n=e,V=2*t-i;break;case Z6:n=C.length-2,V=t+C[n]-C[n+1];break;default:n=e,V=i}if(o===void 0)switch(this.getSettings_().endingEnd){case y6:H=e,o=2*i-t;break;case Z6:H=1,o=i+C[1]-C[0];break;default:H=e-1,o=t}let a=(i-t)*.5,L=this.valueSize;this._weightPrev=a/(t-V),this._weightNext=a/(o-i),this._offsetPrev=n*L,this._offsetNext=H*L}interpolate_(e,t,i,C){let n=this.resultBuffer,H=this.sampleValues,V=this.valueSize,o=e*V,a=o-V,L=this._offsetPrev,d=this._offsetNext,s=this._weightPrev,M=this._weightNext,l=(i-t)/(C-t),u=l*l,p=u*l,c=-s*p+2*s*u-s*l,A=(1+s)*p+(-1.5-2*s)*u+(-.5+s)*l+1,v=(-1-M)*p+(1.5+M)*u+.5*l,f=M*p-M*u;for(let S=0;S!==V;++S)n[S]=c*H[L+S]+A*H[a+S]+v*H[o+S]+f*H[d+S];return n}},R4=class extends c0{constructor(e,t,i,C){super(e,t,i,C)}interpolate_(e,t,i,C){let n=this.resultBuffer,H=this.sampleValues,V=this.valueSize,o=e*V,a=o-V,L=(i-t)/(C-t),d=1-L;for(let s=0;s!==V;++s)n[s]=H[a+s]*d+H[o+s]*L;return n}},P4=class extends c0{constructor(e,t,i,C){super(e,t,i,C)}interpolate_(e){return this.copySampleValue_(e-1)}},k4=class extends c0{interpolate_(e,t,i,C){let n=this.resultBuffer,H=this.sampleValues,V=this.valueSize,o=e*V,a=o-V,L=this.inTangents,d=this.outTangents;if(!L||!d){let l=(i-t)/(C-t),u=1-l;for(let p=0;p!==V;++p)n[p]=H[a+p]*u+H[o+p]*l;return n}let s=V*2,M=e-1;for(let l=0;l!==V;++l){let u=H[a+l],p=H[o+l],c=M*s+l*2,A=d[c],v=d[c+1],f=e*s+l*2,S=L[f],g=L[f+1],b=(i-t)/(C-t),m,Z,w,T,R;for(let W=0;W<8;W++){m=b*b,Z=m*b,w=1-b,T=w*w,R=T*w;let y=R*t+3*T*b*A+3*w*m*S+Z*C-i;if(Math.abs(y)<1e-10)break;let P=3*T*(A-t)+6*w*b*(S-A)+3*m*(C-S);if(Math.abs(P)<1e-10)break;b=b-y/P,b=Math.max(0,Math.min(1,b))}n[l]=R*u+3*T*b*v+3*w*m*g+Z*p}return n}},n5=class{constructor(e,t,i,C){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=a4(t,this.TimeBufferType),this.values=a4(i,this.ValueBufferType),this.setInterpolation(C||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:a4(e.times,Array),values:a4(e.values,Array)};let C=e.getInterpolation();C!==e.DefaultInterpolation&&(i.interpolation=C)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new P4(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new R4(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new E4(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new k4(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Y3:t=this.InterpolantFactoryMethodDiscrete;break;case v4:t=this.InterpolantFactoryMethodLinear;break;case M4:t=this.InterpolantFactoryMethodSmooth;break;case g6:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return b1("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Y3;case this.InterpolantFactoryMethodLinear:return v4;case this.InterpolantFactoryMethodSmooth:return M4;case this.InterpolantFactoryMethodBezier:return g6}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,C=t.length;i!==C;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,C=t.length;i!==C;++i)t[i]*=e}return this}trim(e,t){let i=this.times,C=i.length,n=0,H=C-1;for(;n!==C&&i[n]<e;)++n;for(;H!==-1&&i[H]>t;)--H;if(++H,n!==0||H!==C){n>=H&&(H=Math.max(H,1),n=H-1);let V=this.getValueSize();this.times=i.slice(n,H),this.values=this.values.slice(n*V,H*V)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(w1("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,C=this.values,n=i.length;n===0&&(w1("KeyframeTrack: Track is empty.",this),e=!1);let H=null;for(let V=0;V!==n;V++){let o=i[V];if(typeof o=="number"&&isNaN(o)){w1("KeyframeTrack: Time is not a valid number.",this,V,o),e=!1;break}if(H!==null&&H>o){w1("KeyframeTrack: Out of order keys.",this,V,o,H),e=!1;break}H=o}if(C!==void 0&&xr(C))for(let V=0,o=C.length;V!==o;++V){let a=C[V];if(isNaN(a)){w1("KeyframeTrack: Value is not a valid number.",this,V,a),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),C=this.getInterpolation()===M4,n=e.length-1,H=1;for(let V=1;V<n;++V){let o=!1,a=e[V],L=e[V+1];if(a!==L&&(V!==1||a!==e[0]))if(C)o=!0;else{let d=V*i,s=d-i,M=d+i;for(let l=0;l!==i;++l){let u=t[d+l];if(u!==t[s+l]||u!==t[M+l]){o=!0;break}}}if(o){if(V!==H){e[H]=e[V];let d=V*i,s=H*i;for(let M=0;M!==i;++M)t[s+M]=t[d+M]}++H}}if(n>0){e[H]=e[n];for(let V=n*i,o=H*i,a=0;a!==i;++a)t[o+a]=t[V+a];++H}return H!==e.length?(this.times=e.slice(0,H),this.values=t.slice(0,H*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,C=new i(this.name,e,t);return C.createInterpolant=this.createInterpolant,C}};n5.prototype.ValueTypeName="";n5.prototype.TimeBufferType=Float32Array;n5.prototype.ValueBufferType=Float32Array;n5.prototype.DefaultInterpolation=v4;var p0=class extends n5{constructor(e,t,i){super(e,t,i)}};p0.prototype.ValueTypeName="bool";p0.prototype.ValueBufferType=Array;p0.prototype.DefaultInterpolation=Y3;p0.prototype.InterpolantFactoryMethodLinear=void 0;p0.prototype.InterpolantFactoryMethodSmooth=void 0;var B4=class extends n5{constructor(e,t,i,C){super(e,t,i,C)}};B4.prototype.ValueTypeName="color";var I4=class extends n5{constructor(e,t,i,C){super(e,t,i,C)}};I4.prototype.ValueTypeName="number";var F4=class extends c0{constructor(e,t,i,C){super(e,t,i,C)}interpolate_(e,t,i,C){let n=this.resultBuffer,H=this.sampleValues,V=this.valueSize,o=(i-t)/(C-t),a=e*V;for(let L=a+V;a!==L;a+=4)t5.slerpFlat(n,0,H,a-V,H,a,o);return n}},M7=class extends n5{constructor(e,t,i,C){super(e,t,i,C)}InterpolantFactoryMethodLinear(e){return new F4(this.times,this.values,this.getValueSize(),e)}};M7.prototype.ValueTypeName="quaternion";M7.prototype.InterpolantFactoryMethodSmooth=void 0;var u0=class extends n5{constructor(e,t,i){super(e,t,i)}};u0.prototype.ValueTypeName="string";u0.prototype.ValueBufferType=Array;u0.prototype.DefaultInterpolation=Y3;u0.prototype.InterpolantFactoryMethodLinear=void 0;u0.prototype.InterpolantFactoryMethodSmooth=void 0;var D4=class extends n5{constructor(e,t,i,C){super(e,t,i,C)}};D4.prototype.ValueTypeName="vector";var N4=class{constructor(e,t,i){let C=this,n=!1,H=0,V=0,o,a=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(L){V++,n===!1&&C.onStart!==void 0&&C.onStart(L,H,V),n=!0},this.itemEnd=function(L){H++,C.onProgress!==void 0&&C.onProgress(L,H,V),H===V&&(n=!1,C.onLoad!==void 0&&C.onLoad())},this.itemError=function(L){C.onError!==void 0&&C.onError(L)},this.resolveURL=function(L){return L=L.normalize("NFC"),o?o(L):L},this.setURLModifier=function(L){return o=L,this},this.addHandler=function(L,d){return a.push(L,d),this},this.removeHandler=function(L){let d=a.indexOf(L);return d!==-1&&a.splice(d,2),this},this.getHandler=function(L){for(let d=0,s=a.length;d<s;d+=2){let M=a[d],l=a[d+1];if(M.global&&(M.lastIndex=0),M.test(L))return l}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},lt=new N4,U4=class{constructor(e){this.manager=e!==void 0?e:lt,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(C,n){i.load(e,C,t,n)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};U4.DEFAULT_MATERIAL_NAME="__DEFAULT";var l7=class extends R2{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new R1(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},d7=class extends l7{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(R2.DEFAULT_UP),this.updateMatrix(),this.groundColor=new R1(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},v6=new Y1,xe=new O,ve=new O,w6=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new v1(512,512),this.mapType=q2,this.map=null,this.mapPass=null,this.matrix=new Y1,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new x3,this._frameExtents=new v1(1,1),this._viewportCount=1,this._viewports=[new o2(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;xe.setFromMatrixPosition(e.matrixWorld),t.position.copy(xe),ve.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ve),t.updateMatrixWorld(),v6.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(v6,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===l3||t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(v6)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},L4=new O,s4=new t5,w5=new O,c7=class extends R2{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Y1,this.projectionMatrix=new Y1,this.projectionMatrixInverse=new Y1,this.coordinateSystem=A5,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(L4,s4,w5),w5.x===1&&w5.y===1&&w5.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(L4,s4,w5.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(L4,s4,w5),w5.x===1&&w5.y===1&&w5.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(L4,s4,w5.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},s0=new O,ge=new v1,Se=new v1,D2=class extends c7{constructor(e=50,t=1,i=.1,C=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=C,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=c3*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(X3*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return c3*2*Math.atan(Math.tan(X3*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){s0.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(s0.x,s0.y).multiplyScalar(-e/s0.z),s0.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(s0.x,s0.y).multiplyScalar(-e/s0.z)}getViewSize(e,t){return this.getViewBounds(e,ge,Se),t.subVectors(Se,ge)}setViewOffset(e,t,i,C,n,H){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=C,this.view.width=n,this.view.height=H,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(X3*.5*this.fov)/this.zoom,i=2*t,C=this.aspect*i,n=-.5*C,H=this.view;if(this.view!==null&&this.view.enabled){let o=H.fullWidth,a=H.fullHeight;n+=H.offsetX*C/o,t-=H.offsetY*i/a,C*=H.width/o,i*=H.height/a}let V=this.filmOffset;V!==0&&(n+=e*V/this.getFilmWidth()),this.projectionMatrix.makePerspective(n,n+C,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var S3=class extends c7{constructor(e=-1,t=1,i=1,C=-1,n=.1,H=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=C,this.near=n,this.far=H,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,C,n,H){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=C,this.view.width=n,this.view.height=H,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,C=(this.top+this.bottom)/2,n=i-e,H=i+e,V=C+t,o=C-t;if(this.view!==null&&this.view.enabled){let a=(this.right-this.left)/this.view.fullWidth/this.zoom,L=(this.top-this.bottom)/this.view.fullHeight/this.zoom;n+=a*this.view.offsetX,H=n+a*this.view.width,V-=L*this.view.offsetY,o=V-L*this.view.height}this.projectionMatrix.makeOrthographic(n,H,V,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},T6=class extends w6{constructor(){super(new S3(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},p7=class extends l7{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(R2.DEFAULT_UP),this.updateMatrix(),this.target=new R2,this.shadow=new T6}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var a3=-90,L3=1,z4=class extends R2{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let C=new D2(a3,L3,e,t);C.layers=this.layers,this.add(C);let n=new D2(a3,L3,e,t);n.layers=this.layers,this.add(n);let H=new D2(a3,L3,e,t);H.layers=this.layers,this.add(H);let V=new D2(a3,L3,e,t);V.layers=this.layers,this.add(V);let o=new D2(a3,L3,e,t);o.layers=this.layers,this.add(o);let a=new D2(a3,L3,e,t);a.layers=this.layers,this.add(a)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,C,n,H,V,o]=t;for(let a of t)this.remove(a);if(e===A5)i.up.set(0,1,0),i.lookAt(1,0,0),C.up.set(0,1,0),C.lookAt(-1,0,0),n.up.set(0,0,-1),n.lookAt(0,1,0),H.up.set(0,0,1),H.lookAt(0,-1,0),V.up.set(0,1,0),V.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===l3)i.up.set(0,-1,0),i.lookAt(-1,0,0),C.up.set(0,-1,0),C.lookAt(1,0,0),n.up.set(0,0,1),n.lookAt(0,1,0),H.up.set(0,0,-1),H.lookAt(0,-1,0),V.up.set(0,-1,0),V.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let a of t)this.add(a),a.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:C}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[n,H,V,o,a,L]=this.children,d=e.getRenderTarget(),s=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),l=e.xr.enabled;e.xr.enabled=!1;let u=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,C),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,n),e.setRenderTarget(i,1,C),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,H),e.setRenderTarget(i,2,C),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,V),e.setRenderTarget(i,3,C),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,4,C),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),i.texture.generateMipmaps=u,e.setRenderTarget(i,5,C),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,L),e.setRenderTarget(d,s,M),e.xr.enabled=l,i.texture.needsPMREMUpdate=!0}},G4=class extends D2{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var i8="\\[\\]\\.:\\/",VC=new RegExp("["+i8+"]","g"),r8="[^"+i8+"]",oC="[^"+i8.replace("\\.","")+"]",aC=/((?:WC+[\/:])*)/.source.replace("WC",r8),LC=/(WCOD+)?/.source.replace("WCOD",oC),sC=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",r8),MC=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",r8),lC=new RegExp("^"+aC+LC+sC+MC+"$"),dC=["material","materials","bones","map"],O6=class{constructor(e,t,i){let C=i||L2.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,C)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,C=this._bindings[i];C!==void 0&&C.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let C=this._targetGroup.nCachedObjects_,n=i.length;C!==n;++C)i[C].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},L2=class r{constructor(e,t,i){this.path=t,this.parsedPath=i||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,i):new r(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(VC,"")}static parseTrackName(e){let t=lC.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},C=i.nodeName&&i.nodeName.lastIndexOf(".");if(C!==void 0&&C!==-1){let n=i.nodeName.substring(C+1);dC.indexOf(n)!==-1&&(i.nodeName=i.nodeName.substring(0,C),i.objectName=n)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(n){for(let H=0;H<n.length;H++){let V=n[H];if(V.name===t||V.uuid===t)return V;let o=i(V.children);if(o)return o}return null},C=i(e.children);if(C)return C}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let C=0,n=i.length;C!==n;++C)e[t++]=i[C]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let C=0,n=i.length;C!==n;++C)i[C]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let C=0,n=i.length;C!==n;++C)i[C]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let C=0,n=i.length;C!==n;++C)i[C]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,C=t.propertyName,n=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){b1("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let a=t.objectIndex;switch(i){case"materials":if(!e.material){w1("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){w1("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){w1("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let L=0;L<e.length;L++)if(e[L].name===a){a=L;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){w1("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){w1("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){w1("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(a!==void 0){if(e[a]===void 0){w1("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[a]}}let H=e[C];if(H===void 0){let a=t.nodeName;w1("PropertyBinding: Trying to update property for track: "+a+"."+C+" but it wasn't found.",e);return}let V=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?V=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(V=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(n!==void 0){if(C==="morphTargetInfluences"){if(!e.geometry){w1("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){w1("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[n]!==void 0&&(n=e.morphTargetDictionary[n])}o=this.BindingType.ArrayElement,this.resolvedProperty=H,this.propertyIndex=n}else H.fromArray!==void 0&&H.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=H):Array.isArray(H)?(o=this.BindingType.EntireArray,this.resolvedProperty=H):this.propertyName=C;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][V]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};L2.Composite=O6;L2.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};L2.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};L2.prototype.GetterByBindingType=[L2.prototype._getValue_direct,L2.prototype._getValue_array,L2.prototype._getValue_arrayElement,L2.prototype._getValue_toArray];L2.prototype.SetterByBindingTypeAndVersioning=[[L2.prototype._setValue_direct,L2.prototype._setValue_direct_setNeedsUpdate,L2.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[L2.prototype._setValue_array,L2.prototype._setValue_array_setNeedsUpdate,L2.prototype._setValue_array_setMatrixWorldNeedsUpdate],[L2.prototype._setValue_arrayElement,L2.prototype._setValue_arrayElement_setNeedsUpdate,L2.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[L2.prototype._setValue_fromArray,L2.prototype._setValue_fromArray_setNeedsUpdate,L2.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Na=new Float32Array(1);var ye=new Y1,u7=class{constructor(e,t,i=0,C=1/0){this.ray=new l0(e,t),this.near=i,this.far=C,this.camera=null,this.layers=new u3,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):w1("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ye.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ye),this}intersectObject(e,t=!0,i=[]){return E6(e,this,i,t),i.sort(Ze),i}intersectObjects(e,t=!0,i=[]){for(let C=0,n=e.length;C<n;C++)E6(e[C],this,i,t);return i.sort(Ze),i}};function Ze(r,e){return r.distance-e.distance}function E6(r,e,t,i){let C=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(C=!1),C===!0&&i===!0){let n=r.children;for(let H=0,V=n.length;H<V;H++)E6(n[H],e,t,!0)}}var y3=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=U1(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(U1(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var R6=class r{static{r.prototype.isMatrix2=!0}constructor(e,t,i,C){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,C)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,C){let n=this.elements;return n[0]=e,n[2]=t,n[1]=i,n[3]=C,this}};var h7=class extends f5{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){b1("Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function C8(r,e,t,i){let C=cC(i);switch(t){case K6:return r*e;case Q4:return r*e/C.components*C.byteLength;case J4:return r*e/C.components*C.byteLength;case v0:return r*e*2/C.components*C.byteLength;case j4:return r*e*2/C.components*C.byteLength;case Q6:return r*e*3/C.components*C.byteLength;case l5:return r*e*4/C.components*C.byteLength;case e9:return r*e*4/C.components*C.byteLength;case x7:case v7:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case g7:case S7:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case i9:case C9:return Math.max(r,16)*Math.max(e,8)/4;case t9:case r9:return Math.max(r,8)*Math.max(e,8)/2;case n9:case H9:case o9:case a9:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case V9:case y7:case L9:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case s9:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case M9:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case l9:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case d9:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case c9:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case p9:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case u9:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case h9:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case m9:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case A9:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case f9:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case x9:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case v9:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case g9:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case S9:case y9:case Z9:return Math.ceil(r/4)*Math.ceil(e/4)*16;case _9:case b9:return Math.ceil(r/4)*Math.ceil(e/4)*8;case Z7:case w9:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function cC(r){switch(r){case q2:case $6:return{byteLength:1,components:1};case _3:case X6:case P5:return{byteLength:2,components:1};case Y4:case K4:return{byteLength:2,components:4};case g5:case q4:case M5:return{byteLength:4,components:1};case q6:case Y6:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"185"}}));typeof window<"u"&&(window.__THREE__?b1("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="185");function kt(){let r=null,e=!1,t=null,i=null;function C(n,H){t(n,H),i=r.requestAnimationFrame(C)}return{start:function(){e!==!0&&t!==null&&r!==null&&(i=r.requestAnimationFrame(C),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(n){t=n},setContext:function(n){r=n}}}function AC(r){let e=new WeakMap;function t(V,o){let a=V.array,L=V.usage,d=a.byteLength,s=r.createBuffer();r.bindBuffer(o,s),r.bufferData(o,a,L),V.onUploadCallback();let M;if(a instanceof Float32Array)M=r.FLOAT;else if(typeof Float16Array<"u"&&a instanceof Float16Array)M=r.HALF_FLOAT;else if(a instanceof Uint16Array)V.isFloat16BufferAttribute?M=r.HALF_FLOAT:M=r.UNSIGNED_SHORT;else if(a instanceof Int16Array)M=r.SHORT;else if(a instanceof Uint32Array)M=r.UNSIGNED_INT;else if(a instanceof Int32Array)M=r.INT;else if(a instanceof Int8Array)M=r.BYTE;else if(a instanceof Uint8Array)M=r.UNSIGNED_BYTE;else if(a instanceof Uint8ClampedArray)M=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+a);return{buffer:s,type:M,bytesPerElement:a.BYTES_PER_ELEMENT,version:V.version,size:d}}function i(V,o,a){let L=o.array,d=o.updateRanges;if(r.bindBuffer(a,V),d.length===0)r.bufferSubData(a,0,L);else{d.sort((M,l)=>M.start-l.start);let s=0;for(let M=1;M<d.length;M++){let l=d[s],u=d[M];u.start<=l.start+l.count+1?l.count=Math.max(l.count,u.start+u.count-l.start):(++s,d[s]=u)}d.length=s+1;for(let M=0,l=d.length;M<l;M++){let u=d[M];r.bufferSubData(a,u.start*L.BYTES_PER_ELEMENT,L,u.start,u.count)}o.clearUpdateRanges()}o.onUploadCallback()}function C(V){return V.isInterleavedBufferAttribute&&(V=V.data),e.get(V)}function n(V){V.isInterleavedBufferAttribute&&(V=V.data);let o=e.get(V);o&&(r.deleteBuffer(o.buffer),e.delete(V))}function H(V,o){if(V.isInterleavedBufferAttribute&&(V=V.data),V.isGLBufferAttribute){let L=e.get(V);(!L||L.version<V.version)&&e.set(V,{buffer:V.buffer,type:V.type,bytesPerElement:V.elementSize,version:V.version});return}let a=e.get(V);if(a===void 0)e.set(V,t(V,o));else if(a.version<V.version){if(a.size!==V.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(a.buffer,V,o),a.version=V.version}}return{get:C,remove:n,update:H}}var fC=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xC=`#ifdef USE_ALPHAHASH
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
#endif`,vC=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gC=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,SC=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yC=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ZC=`#ifdef USE_AOMAP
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
#endif`,_C=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bC=`#ifdef USE_BATCHING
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
#endif`,wC=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,TC=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,OC=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,EC=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,RC=`#ifdef USE_IRIDESCENCE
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
#endif`,PC=`#ifdef USE_BUMPMAP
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
#endif`,kC=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,BC=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,IC=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,FC=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,DC=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,NC=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,UC=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,zC=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,GC=`#define PI 3.141592653589793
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
} // validated`,WC=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,$C=`vec3 transformedNormal = objectNormal;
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
#endif`,XC=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qC=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,YC=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,KC=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,QC="gl_FragColor = linearToOutputTexel( gl_FragColor );",JC=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jC=`#ifdef USE_ENVMAP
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
#endif`,en=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,tn=`#ifdef USE_ENVMAP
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
#endif`,rn=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cn=`#ifdef USE_ENVMAP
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
#endif`,nn=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hn=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vn=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,on=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,an=`#ifdef USE_GRADIENTMAP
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
}`,Ln=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sn=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mn=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ln=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,dn=`#ifdef USE_ENVMAP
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
#endif`,cn=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pn=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,un=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hn=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mn=`PhysicalMaterial material;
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
#endif`,An=`uniform sampler2D dfgLUT;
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
}`,fn=`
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
#endif`,xn=`#if defined( RE_IndirectDiffuse )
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
#endif`,vn=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gn=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Sn=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yn=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zn=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_n=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bn=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wn=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tn=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,On=`#if defined( USE_POINTS_UV )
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
#endif`,En=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rn=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pn=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kn=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Bn=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,In=`#ifdef USE_MORPHTARGETS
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
#endif`,Fn=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dn=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Nn=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Un=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zn=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gn=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Wn=`#ifdef USE_NORMALMAP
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
#endif`,$n=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xn=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qn=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yn=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Kn=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qn=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jn=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jn=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,eH=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tH=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,iH=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rH=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,CH=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nH=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,HH=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,VH=`float getShadowMask() {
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
}`,oH=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,aH=`#ifdef USE_SKINNING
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
#endif`,LH=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sH=`#ifdef USE_SKINNING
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
#endif`,MH=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lH=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dH=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cH=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,pH=`#ifdef USE_TRANSMISSION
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
#endif`,uH=`#ifdef USE_TRANSMISSION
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
#endif`,hH=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mH=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,AH=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fH=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xH=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vH=`uniform sampler2D t2D;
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
}`,gH=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,SH=`#ifdef ENVMAP_TYPE_CUBE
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
}`,yH=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ZH=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_H=`#include <common>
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
}`,bH=`#if DEPTH_PACKING == 3200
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
}`,wH=`#define DISTANCE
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
}`,TH=`#define DISTANCE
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
}`,OH=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,EH=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,RH=`uniform float scale;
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
}`,PH=`uniform vec3 diffuse;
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
}`,kH=`#include <common>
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
}`,BH=`uniform vec3 diffuse;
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
}`,IH=`#define LAMBERT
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
}`,FH=`#define LAMBERT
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
}`,DH=`#define MATCAP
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
}`,NH=`#define MATCAP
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
}`,UH=`#define NORMAL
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
}`,zH=`#define NORMAL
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
}`,GH=`#define PHONG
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
}`,WH=`#define PHONG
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
}`,$H=`#define STANDARD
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
}`,XH=`#define STANDARD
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
}`,qH=`#define TOON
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
}`,YH=`#define TOON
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
}`,KH=`uniform float size;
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
}`,QH=`uniform vec3 diffuse;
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
}`,JH=`#include <common>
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
}`,jH=`uniform vec3 color;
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
}`,eV=`uniform float rotation;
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
}`,tV=`uniform vec3 diffuse;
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
}`,D1={alphahash_fragment:fC,alphahash_pars_fragment:xC,alphamap_fragment:vC,alphamap_pars_fragment:gC,alphatest_fragment:SC,alphatest_pars_fragment:yC,aomap_fragment:ZC,aomap_pars_fragment:_C,batching_pars_vertex:bC,batching_vertex:wC,begin_vertex:TC,beginnormal_vertex:OC,bsdfs:EC,iridescence_fragment:RC,bumpmap_pars_fragment:PC,clipping_planes_fragment:kC,clipping_planes_pars_fragment:BC,clipping_planes_pars_vertex:IC,clipping_planes_vertex:FC,color_fragment:DC,color_pars_fragment:NC,color_pars_vertex:UC,color_vertex:zC,common:GC,cube_uv_reflection_fragment:WC,defaultnormal_vertex:$C,displacementmap_pars_vertex:XC,displacementmap_vertex:qC,emissivemap_fragment:YC,emissivemap_pars_fragment:KC,colorspace_fragment:QC,colorspace_pars_fragment:JC,envmap_fragment:jC,envmap_common_pars_fragment:en,envmap_pars_fragment:tn,envmap_pars_vertex:rn,envmap_physical_pars_fragment:dn,envmap_vertex:Cn,fog_vertex:nn,fog_pars_vertex:Hn,fog_fragment:Vn,fog_pars_fragment:on,gradientmap_pars_fragment:an,lightmap_pars_fragment:Ln,lights_lambert_fragment:sn,lights_lambert_pars_fragment:Mn,lights_pars_begin:ln,lights_toon_fragment:cn,lights_toon_pars_fragment:pn,lights_phong_fragment:un,lights_phong_pars_fragment:hn,lights_physical_fragment:mn,lights_physical_pars_fragment:An,lights_fragment_begin:fn,lights_fragment_maps:xn,lights_fragment_end:vn,lightprobes_pars_fragment:gn,logdepthbuf_fragment:Sn,logdepthbuf_pars_fragment:yn,logdepthbuf_pars_vertex:Zn,logdepthbuf_vertex:_n,map_fragment:bn,map_pars_fragment:wn,map_particle_fragment:Tn,map_particle_pars_fragment:On,metalnessmap_fragment:En,metalnessmap_pars_fragment:Rn,morphinstance_vertex:Pn,morphcolor_vertex:kn,morphnormal_vertex:Bn,morphtarget_pars_vertex:In,morphtarget_vertex:Fn,normal_fragment_begin:Dn,normal_fragment_maps:Nn,normal_pars_fragment:Un,normal_pars_vertex:zn,normal_vertex:Gn,normalmap_pars_fragment:Wn,clearcoat_normal_fragment_begin:$n,clearcoat_normal_fragment_maps:Xn,clearcoat_pars_fragment:qn,iridescence_pars_fragment:Yn,opaque_fragment:Kn,packing:Qn,premultiplied_alpha_fragment:Jn,project_vertex:jn,dithering_fragment:eH,dithering_pars_fragment:tH,roughnessmap_fragment:iH,roughnessmap_pars_fragment:rH,shadowmap_pars_fragment:CH,shadowmap_pars_vertex:nH,shadowmap_vertex:HH,shadowmask_pars_fragment:VH,skinbase_vertex:oH,skinning_pars_vertex:aH,skinning_vertex:LH,skinnormal_vertex:sH,specularmap_fragment:MH,specularmap_pars_fragment:lH,tonemapping_fragment:dH,tonemapping_pars_fragment:cH,transmission_fragment:pH,transmission_pars_fragment:uH,uv_pars_fragment:hH,uv_pars_vertex:mH,uv_vertex:AH,worldpos_vertex:fH,background_vert:xH,background_frag:vH,backgroundCube_vert:gH,backgroundCube_frag:SH,cube_vert:yH,cube_frag:ZH,depth_vert:_H,depth_frag:bH,distance_vert:wH,distance_frag:TH,equirect_vert:OH,equirect_frag:EH,linedashed_vert:RH,linedashed_frag:PH,meshbasic_vert:kH,meshbasic_frag:BH,meshlambert_vert:IH,meshlambert_frag:FH,meshmatcap_vert:DH,meshmatcap_frag:NH,meshnormal_vert:UH,meshnormal_frag:zH,meshphong_vert:GH,meshphong_frag:WH,meshphysical_vert:$H,meshphysical_frag:XH,meshtoon_vert:qH,meshtoon_frag:YH,points_vert:KH,points_frag:QH,shadow_vert:JH,shadow_frag:jH,sprite_vert:eV,sprite_frag:tV},l1={common:{diffuse:{value:new R1(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new k1},alphaMap:{value:null},alphaMapTransform:{value:new k1},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new k1}},envmap:{envMap:{value:null},envMapRotation:{value:new k1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new k1}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new k1}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new k1},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new k1},normalScale:{value:new v1(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new k1},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new k1}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new k1}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new k1}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new R1(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new O},probesMax:{value:new O},probesResolution:{value:new O}},points:{diffuse:{value:new R1(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new k1},alphaTest:{value:0},uvTransform:{value:new k1}},sprite:{diffuse:{value:new R1(16777215)},opacity:{value:1},center:{value:new v1(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new k1},alphaMap:{value:null},alphaMapTransform:{value:new k1},alphaTest:{value:0}}},B5={basic:{uniforms:N2([l1.common,l1.specularmap,l1.envmap,l1.aomap,l1.lightmap,l1.fog]),vertexShader:D1.meshbasic_vert,fragmentShader:D1.meshbasic_frag},lambert:{uniforms:N2([l1.common,l1.specularmap,l1.envmap,l1.aomap,l1.lightmap,l1.emissivemap,l1.bumpmap,l1.normalmap,l1.displacementmap,l1.fog,l1.lights,{emissive:{value:new R1(0)},envMapIntensity:{value:1}}]),vertexShader:D1.meshlambert_vert,fragmentShader:D1.meshlambert_frag},phong:{uniforms:N2([l1.common,l1.specularmap,l1.envmap,l1.aomap,l1.lightmap,l1.emissivemap,l1.bumpmap,l1.normalmap,l1.displacementmap,l1.fog,l1.lights,{emissive:{value:new R1(0)},specular:{value:new R1(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:D1.meshphong_vert,fragmentShader:D1.meshphong_frag},standard:{uniforms:N2([l1.common,l1.envmap,l1.aomap,l1.lightmap,l1.emissivemap,l1.bumpmap,l1.normalmap,l1.displacementmap,l1.roughnessmap,l1.metalnessmap,l1.fog,l1.lights,{emissive:{value:new R1(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:D1.meshphysical_vert,fragmentShader:D1.meshphysical_frag},toon:{uniforms:N2([l1.common,l1.aomap,l1.lightmap,l1.emissivemap,l1.bumpmap,l1.normalmap,l1.displacementmap,l1.gradientmap,l1.fog,l1.lights,{emissive:{value:new R1(0)}}]),vertexShader:D1.meshtoon_vert,fragmentShader:D1.meshtoon_frag},matcap:{uniforms:N2([l1.common,l1.bumpmap,l1.normalmap,l1.displacementmap,l1.fog,{matcap:{value:null}}]),vertexShader:D1.meshmatcap_vert,fragmentShader:D1.meshmatcap_frag},points:{uniforms:N2([l1.points,l1.fog]),vertexShader:D1.points_vert,fragmentShader:D1.points_frag},dashed:{uniforms:N2([l1.common,l1.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:D1.linedashed_vert,fragmentShader:D1.linedashed_frag},depth:{uniforms:N2([l1.common,l1.displacementmap]),vertexShader:D1.depth_vert,fragmentShader:D1.depth_frag},normal:{uniforms:N2([l1.common,l1.bumpmap,l1.normalmap,l1.displacementmap,{opacity:{value:1}}]),vertexShader:D1.meshnormal_vert,fragmentShader:D1.meshnormal_frag},sprite:{uniforms:N2([l1.sprite,l1.fog]),vertexShader:D1.sprite_vert,fragmentShader:D1.sprite_frag},background:{uniforms:{uvTransform:{value:new k1},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:D1.background_vert,fragmentShader:D1.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new k1}},vertexShader:D1.backgroundCube_vert,fragmentShader:D1.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:D1.cube_vert,fragmentShader:D1.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:D1.equirect_vert,fragmentShader:D1.equirect_frag},distance:{uniforms:N2([l1.common,l1.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:D1.distance_vert,fragmentShader:D1.distance_frag},shadow:{uniforms:N2([l1.lights,l1.fog,{color:{value:new R1(0)},opacity:{value:1}}]),vertexShader:D1.shadow_vert,fragmentShader:D1.shadow_frag}};B5.physical={uniforms:N2([B5.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new k1},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new k1},clearcoatNormalScale:{value:new v1(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new k1},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new k1},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new k1},sheen:{value:0},sheenColor:{value:new R1(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new k1},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new k1},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new k1},transmissionSamplerSize:{value:new v1},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new k1},attenuationDistance:{value:0},attenuationColor:{value:new R1(0)},specularColor:{value:new R1(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new k1},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new k1},anisotropyVector:{value:new v1},anisotropyMap:{value:null},anisotropyMapTransform:{value:new k1}}]),vertexShader:D1.meshphysical_vert,fragmentShader:D1.meshphysical_frag};var R9={r:0,b:0,g:0},iV=new Y1,Bt=new k1;Bt.set(-1,0,0,0,1,0,0,0,1);function rV(r,e,t,i,C,n){let H=new R1(0),V=C===!0?0:1,o,a,L=null,d=0,s=null;function M(A){let v=A.isScene===!0?A.background:null;if(v&&v.isTexture){let f=A.backgroundBlurriness>0;v=e.get(v,f)}return v}function l(A){let v=!1,f=M(A);f===null?p(H,V):f&&f.isColor&&(p(f,1),v=!0);let S=r.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,n):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,n),(r.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function u(A,v){let f=M(v);f&&(f.isCubeTexture||f.mapping===A7)?(a===void 0&&(a=new S2(new L5(1,1,1),new C5({name:"BackgroundCubeMaterial",uniforms:U0(B5.backgroundCube.uniforms),vertexShader:B5.backgroundCube.vertexShader,fragmentShader:B5.backgroundCube.fragmentShader,side:W2,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),a.geometry.deleteAttribute("uv"),a.onBeforeRender=function(S,g,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(a.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(a)),a.material.uniforms.envMap.value=f,a.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,a.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,a.material.uniforms.backgroundRotation.value.setFromMatrix4(iV.makeRotationFromEuler(v.backgroundRotation)).transpose(),f.isCubeTexture&&f.isRenderTargetTexture===!1&&a.material.uniforms.backgroundRotation.value.premultiply(Bt),a.material.toneMapped=$1.getTransfer(f.colorSpace)!==J1,(L!==f||d!==f.version||s!==r.toneMapping)&&(a.material.needsUpdate=!0,L=f,d=f.version,s=r.toneMapping),a.layers.enableAll(),A.unshift(a,a.geometry,a.material,0,0,null)):f&&f.isTexture&&(o===void 0&&(o=new S2(new B0(2,2),new C5({name:"BackgroundMaterial",uniforms:U0(B5.background.uniforms),vertexShader:B5.background.vertexShader,fragmentShader:B5.background.fragmentShader,side:$5,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(o)),o.material.uniforms.t2D.value=f,o.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,o.material.toneMapped=$1.getTransfer(f.colorSpace)!==J1,f.matrixAutoUpdate===!0&&f.updateMatrix(),o.material.uniforms.uvTransform.value.copy(f.matrix),(L!==f||d!==f.version||s!==r.toneMapping)&&(o.material.needsUpdate=!0,L=f,d=f.version,s=r.toneMapping),o.layers.enableAll(),A.unshift(o,o.geometry,o.material,0,0,null))}function p(A,v){A.getRGB(R9,t8(r)),t.buffers.color.setClear(R9.r,R9.g,R9.b,v,n)}function c(){a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0)}return{getClearColor:function(){return H},setClearColor:function(A,v=1){H.set(A),V=v,p(H,V)},getClearAlpha:function(){return V},setClearAlpha:function(A){V=A,p(H,V)},render:l,addToRenderList:u,dispose:c}}function CV(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},C=s(null),n=C,H=!1;function V(T,R,W,$,y){let P=!1,I=d(T,$,W,R);n!==I&&(n=I,a(n.object)),P=M(T,$,W,y),P&&l(T,$,W,y),y!==null&&e.update(y,r.ELEMENT_ARRAY_BUFFER),(P||H)&&(H=!1,f(T,R,W,$),y!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(y).buffer))}function o(){return r.createVertexArray()}function a(T){return r.bindVertexArray(T)}function L(T){return r.deleteVertexArray(T)}function d(T,R,W,$){let y=$.wireframe===!0,P=i[R.id];P===void 0&&(P={},i[R.id]=P);let I=T.isInstancedMesh===!0?T.id:0,D=P[I];D===void 0&&(D={},P[I]=D);let K=D[W.id];K===void 0&&(K={},D[W.id]=K);let r1=K[y];return r1===void 0&&(r1=s(o()),K[y]=r1),r1}function s(T){let R=[],W=[],$=[];for(let y=0;y<t;y++)R[y]=0,W[y]=0,$[y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:W,attributeDivisors:$,object:T,attributes:{},index:null}}function M(T,R,W,$){let y=n.attributes,P=R.attributes,I=0,D=W.getAttributes();for(let K in D)if(D[K].location>=0){let H1=y[K],u1=P[K];if(u1===void 0&&(K==="instanceMatrix"&&T.instanceMatrix&&(u1=T.instanceMatrix),K==="instanceColor"&&T.instanceColor&&(u1=T.instanceColor)),H1===void 0||H1.attribute!==u1||u1&&H1.data!==u1.data)return!0;I++}return n.attributesNum!==I||n.index!==$}function l(T,R,W,$){let y={},P=R.attributes,I=0,D=W.getAttributes();for(let K in D)if(D[K].location>=0){let H1=P[K];H1===void 0&&(K==="instanceMatrix"&&T.instanceMatrix&&(H1=T.instanceMatrix),K==="instanceColor"&&T.instanceColor&&(H1=T.instanceColor));let u1={};u1.attribute=H1,H1&&H1.data&&(u1.data=H1.data),y[K]=u1,I++}n.attributes=y,n.attributesNum=I,n.index=$}function u(){let T=n.newAttributes;for(let R=0,W=T.length;R<W;R++)T[R]=0}function p(T){c(T,0)}function c(T,R){let W=n.newAttributes,$=n.enabledAttributes,y=n.attributeDivisors;W[T]=1,$[T]===0&&(r.enableVertexAttribArray(T),$[T]=1),y[T]!==R&&(r.vertexAttribDivisor(T,R),y[T]=R)}function A(){let T=n.newAttributes,R=n.enabledAttributes;for(let W=0,$=R.length;W<$;W++)R[W]!==T[W]&&(r.disableVertexAttribArray(W),R[W]=0)}function v(T,R,W,$,y,P,I){I===!0?r.vertexAttribIPointer(T,R,W,y,P):r.vertexAttribPointer(T,R,W,$,y,P)}function f(T,R,W,$){u();let y=$.attributes,P=W.getAttributes(),I=R.defaultAttributeValues;for(let D in P){let K=P[D];if(K.location>=0){let r1=y[D];if(r1===void 0&&(D==="instanceMatrix"&&T.instanceMatrix&&(r1=T.instanceMatrix),D==="instanceColor"&&T.instanceColor&&(r1=T.instanceColor)),r1!==void 0){let H1=r1.normalized,u1=r1.itemSize,F1=e.get(r1);if(F1===void 0)continue;let Q1=F1.buffer,z1=F1.type,Q=F1.bytesPerElement,n1=z1===r.INT||z1===r.UNSIGNED_INT||r1.gpuType===q4;if(r1.isInterleavedBufferAttribute){let i1=r1.data,T1=i1.stride,P1=r1.offset;if(i1.isInstancedInterleavedBuffer){for(let O1=0;O1<K.locationSize;O1++)c(K.location+O1,i1.meshPerAttribute);T.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=i1.meshPerAttribute*i1.count)}else for(let O1=0;O1<K.locationSize;O1++)p(K.location+O1);r.bindBuffer(r.ARRAY_BUFFER,Q1);for(let O1=0;O1<K.locationSize;O1++)v(K.location+O1,u1/K.locationSize,z1,H1,T1*Q,(P1+u1/K.locationSize*O1)*Q,n1)}else{if(r1.isInstancedBufferAttribute){for(let i1=0;i1<K.locationSize;i1++)c(K.location+i1,r1.meshPerAttribute);T.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=r1.meshPerAttribute*r1.count)}else for(let i1=0;i1<K.locationSize;i1++)p(K.location+i1);r.bindBuffer(r.ARRAY_BUFFER,Q1);for(let i1=0;i1<K.locationSize;i1++)v(K.location+i1,u1/K.locationSize,z1,H1,u1*Q,u1/K.locationSize*i1*Q,n1)}}else if(I!==void 0){let H1=I[D];if(H1!==void 0)switch(H1.length){case 2:r.vertexAttrib2fv(K.location,H1);break;case 3:r.vertexAttrib3fv(K.location,H1);break;case 4:r.vertexAttrib4fv(K.location,H1);break;default:r.vertexAttrib1fv(K.location,H1)}}}}A()}function S(){Z();for(let T in i){let R=i[T];for(let W in R){let $=R[W];for(let y in $){let P=$[y];for(let I in P)L(P[I].object),delete P[I];delete $[y]}}delete i[T]}}function g(T){if(i[T.id]===void 0)return;let R=i[T.id];for(let W in R){let $=R[W];for(let y in $){let P=$[y];for(let I in P)L(P[I].object),delete P[I];delete $[y]}}delete i[T.id]}function b(T){for(let R in i){let W=i[R];for(let $ in W){let y=W[$];if(y[T.id]===void 0)continue;let P=y[T.id];for(let I in P)L(P[I].object),delete P[I];delete y[T.id]}}}function m(T){for(let R in i){let W=i[R],$=T.isInstancedMesh===!0?T.id:0,y=W[$];if(y!==void 0){for(let P in y){let I=y[P];for(let D in I)L(I[D].object),delete I[D];delete y[P]}delete W[$],Object.keys(W).length===0&&delete i[R]}}}function Z(){w(),H=!0,n!==C&&(n=C,a(n.object))}function w(){C.geometry=null,C.program=null,C.wireframe=!1}return{setup:V,reset:Z,resetDefaultState:w,dispose:S,releaseStatesOfGeometry:g,releaseStatesOfObject:m,releaseStatesOfProgram:b,initAttributes:u,enableAttribute:p,disableUnusedAttributes:A}}function nV(r,e,t){let i;function C(o){i=o}function n(o,a){r.drawArrays(i,o,a),t.update(a,i,1)}function H(o,a,L){L!==0&&(r.drawArraysInstanced(i,o,a,L),t.update(a,i,L))}function V(o,a,L){if(L===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,o,0,a,0,L);let s=0;for(let M=0;M<L;M++)s+=a[M];t.update(s,i,1)}this.setMode=C,this.render=n,this.renderInstances=H,this.renderMultiDraw=V}function HV(r,e,t,i){let C;function n(){if(C!==void 0)return C;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");C=r.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else C=0;return C}function H(b){return!(b!==l5&&i.convert(b)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function V(b){let m=b===P5&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==q2&&i.convert(b)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==M5&&!m)}function o(b){if(b==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",L=o(a);L!==a&&(b1("WebGLRenderer:",a,"not supported, using",L,"instead."),a=L);let d=t.logarithmicDepthBuffer===!0,s=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&s===!1&&b1("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let M=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),l=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),u=r.getParameter(r.MAX_TEXTURE_SIZE),p=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),c=r.getParameter(r.MAX_VERTEX_ATTRIBS),A=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),v=r.getParameter(r.MAX_VARYING_VECTORS),f=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),S=r.getParameter(r.MAX_SAMPLES),g=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:o,textureFormatReadable:H,textureTypeReadable:V,precision:a,logarithmicDepthBuffer:d,reversedDepthBuffer:s,maxTextures:M,maxVertexTextures:l,maxTextureSize:u,maxCubemapSize:p,maxAttributes:c,maxVertexUniforms:A,maxVaryings:v,maxFragmentUniforms:f,maxSamples:S,samples:g}}function VV(r){let e=this,t=null,i=0,C=!1,n=!1,H=new a5,V=new k1,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(d,s){let M=d.length!==0||s||i!==0||C;return C=s,i=d.length,M},this.beginShadows=function(){n=!0,L(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(d,s){t=L(d,s,0)},this.setState=function(d,s,M){let l=d.clippingPlanes,u=d.clipIntersection,p=d.clipShadows,c=r.get(d);if(!C||l===null||l.length===0||n&&!p)n?L(null):a();else{let A=n?0:i,v=A*4,f=c.clippingState||null;o.value=f,f=L(l,s,v,M);for(let S=0;S!==v;++S)f[S]=t[S];c.clippingState=f,this.numIntersection=u?this.numPlanes:0,this.numPlanes+=A}};function a(){o.value!==t&&(o.value=t,o.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function L(d,s,M,l){let u=d!==null?d.length:0,p=null;if(u!==0){if(p=o.value,l!==!0||p===null){let c=M+u*4,A=s.matrixWorldInverse;V.getNormalMatrix(A),(p===null||p.length<c)&&(p=new Float32Array(c));for(let v=0,f=M;v!==u;++v,f+=4)H.copy(d[v]).applyMatrix4(A,V),H.normal.toArray(p,f),p[f+3]=H.constant}o.value=p,o.needsUpdate=!0}return e.numPlanes=u,e.numIntersection=0,p}}var g0=4,dt=[.125,.215,.35,.446,.526,.582],z0=20,oV=256,_7=new S3,ct=new R1,n8=null,H8=0,V8=0,o8=!1,aV=new O,k9=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,C=100,n={}){let{size:H=256,position:V=aV}=n;n8=this._renderer.getRenderTarget(),H8=this._renderer.getActiveCubeFace(),V8=this._renderer.getActiveMipmapLevel(),o8=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(H);let o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(e,i,C,o,V),t>0&&this._blur(o,0,0,t),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ht(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ut(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(n8,H8,V8),this._renderer.xr.enabled=o8,e.scissorTest=!1,w3(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===A0||e.mapping===N0?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),n8=this._renderer.getRenderTarget(),H8=this._renderer.getActiveCubeFace(),V8=this._renderer.getActiveMipmapLevel(),o8=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Z2,minFilter:Z2,generateMipmaps:!1,type:P5,format:l5,colorSpace:K3,depthBuffer:!1},C=pt(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=pt(e,t,i);let{_lodMax:n}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=LV(n)),this._blurMaterial=MV(n,e,t),this._ggxMaterial=sV(n,e,t)}return C}_compileMaterial(e){let t=new S2(new g2,e);this._renderer.compile(t,_7)}_sceneToCubeUV(e,t,i,C,n){let o=new D2(90,1,t,i),a=[1,-1,1,1,1,1],L=[1,1,1,-1,-1,-1],d=this._renderer,s=d.autoClear,M=d.toneMapping;d.getClearColor(ct),d.toneMapping=v5,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(C),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new S2(new L5,new d0({name:"PMREM.Background",side:W2,depthWrite:!1,depthTest:!1})));let u=this._backgroundBox,p=u.material,c=!1,A=e.background;A?A.isColor&&(p.color.copy(A),e.background=null,c=!0):(p.color.copy(ct),c=!0);for(let v=0;v<6;v++){let f=v%3;f===0?(o.up.set(0,a[v],0),o.position.set(n.x,n.y,n.z),o.lookAt(n.x+L[v],n.y,n.z)):f===1?(o.up.set(0,0,a[v]),o.position.set(n.x,n.y,n.z),o.lookAt(n.x,n.y+L[v],n.z)):(o.up.set(0,a[v],0),o.position.set(n.x,n.y,n.z),o.lookAt(n.x,n.y,n.z+L[v]));let S=this._cubeSize;w3(C,f*S,v>2?S:0,S,S),d.setRenderTarget(C),c&&d.render(u,o),d.render(e,o)}d.toneMapping=M,d.autoClear=s,e.background=A}_textureToCubeUV(e,t){let i=this._renderer,C=e.mapping===A0||e.mapping===N0;C?(this._cubemapMaterial===null&&(this._cubemapMaterial=ht()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ut());let n=C?this._cubemapMaterial:this._equirectMaterial,H=this._lodMeshes[0];H.material=n;let V=n.uniforms;V.envMap.value=e;let o=this._cubeSize;w3(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(H,_7)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let C=this._lodMeshes.length;for(let n=1;n<C;n++)this._applyGGXFilter(e,n-1,n);t.autoClear=i}_applyGGXFilter(e,t,i){let C=this._renderer,n=this._pingPongRenderTarget,H=this._ggxMaterial,V=this._lodMeshes[i];V.material=H;let o=H.uniforms,a=i/(this._lodMeshes.length-1),L=t/(this._lodMeshes.length-1),d=Math.sqrt(a*a-L*L),s=0+a*1.25,M=d*s,{_lodMax:l}=this,u=this._sizeLods[i],p=3*u*(i>l-g0?i-l+g0:0),c=4*(this._cubeSize-u);o.envMap.value=e.texture,o.roughness.value=M,o.mipInt.value=l-t,w3(n,p,c,3*u,2*u),C.setRenderTarget(n),C.render(V,_7),o.envMap.value=n.texture,o.roughness.value=0,o.mipInt.value=l-i,w3(e,p,c,3*u,2*u),C.setRenderTarget(e),C.render(V,_7)}_blur(e,t,i,C,n){let H=this._pingPongRenderTarget;this._halfBlur(e,H,t,i,C,"latitudinal",n),this._halfBlur(H,e,i,i,C,"longitudinal",n)}_halfBlur(e,t,i,C,n,H,V){let o=this._renderer,a=this._blurMaterial;H!=="latitudinal"&&H!=="longitudinal"&&w1("blur direction must be either latitudinal or longitudinal!");let L=3,d=this._lodMeshes[C];d.material=a;let s=a.uniforms,M=this._sizeLods[i]-1,l=isFinite(n)?Math.PI/(2*M):2*Math.PI/(2*z0-1),u=n/l,p=isFinite(n)?1+Math.floor(L*u):z0;p>z0&&b1(`sigmaRadians, ${n}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${z0}`);let c=[],A=0;for(let b=0;b<z0;++b){let m=b/u,Z=Math.exp(-m*m/2);c.push(Z),b===0?A+=Z:b<p&&(A+=2*Z)}for(let b=0;b<c.length;b++)c[b]=c[b]/A;s.envMap.value=e.texture,s.samples.value=p,s.weights.value=c,s.latitudinal.value=H==="latitudinal",V&&(s.poleAxis.value=V);let{_lodMax:v}=this;s.dTheta.value=l,s.mipInt.value=v-i;let f=this._sizeLods[C],S=3*f*(C>v-g0?C-v+g0:0),g=4*(this._cubeSize-f);w3(t,S,g,3*f,2*f),o.setRenderTarget(t),o.render(d,_7)}};function LV(r){let e=[],t=[],i=[],C=r,n=r-g0+1+dt.length;for(let H=0;H<n;H++){let V=Math.pow(2,C);e.push(V);let o=1/V;H>r-g0?o=dt[H-r+g0-1]:H===0&&(o=0),t.push(o);let a=1/(V-2),L=-a,d=1+a,s=[L,L,d,L,d,d,L,L,d,d,L,d],M=6,l=6,u=3,p=2,c=1,A=new Float32Array(u*l*M),v=new Float32Array(p*l*M),f=new Float32Array(c*l*M);for(let g=0;g<M;g++){let b=g%3*2/3-1,m=g>2?0:-1,Z=[b,m,0,b+2/3,m,0,b+2/3,m+1,0,b,m,0,b+2/3,m+1,0,b,m+1,0];A.set(Z,u*l*g),v.set(s,p*l*g);let w=[g,g,g,g,g,g];f.set(w,c*l*g)}let S=new g2;S.setAttribute("position",new p2(A,u)),S.setAttribute("uv",new p2(v,p)),S.setAttribute("faceIndex",new p2(f,c)),i.push(new S2(S,null)),C>g0&&C--}return{lodMeshes:i,sizeLods:e,sigmas:t}}function pt(r,e,t){let i=new i5(r,e,t);return i.texture.mapping=A7,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function w3(r,e,t,i,C){r.viewport.set(e,t,i,C),r.scissor.set(e,t,i,C)}function sV(r,e,t){return new C5({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:oV,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:F9(),fragmentShader:`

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
		`,blending:R5,depthTest:!1,depthWrite:!1})}function MV(r,e,t){let i=new Float32Array(z0),C=new O(0,1,0);return new C5({name:"SphericalGaussianBlur",defines:{n:z0,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:C}},vertexShader:F9(),fragmentShader:`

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
		`,blending:R5,depthTest:!1,depthWrite:!1})}function ut(){return new C5({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:F9(),fragmentShader:`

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
		`,blending:R5,depthTest:!1,depthWrite:!1})}function ht(){return new C5({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:F9(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:R5,depthTest:!1,depthWrite:!1})}function F9(){return`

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
	`}var B9=class extends i5{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},C=[i,i,i,i,i,i];this.texture=new o7(C),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},C=new L5(5,5,5),n=new C5({name:"CubemapFromEquirect",uniforms:U0(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:W2,blending:R5});n.uniforms.tEquirect.value=t;let H=new S2(C,n),V=t.minFilter;return t.minFilter===f0&&(t.minFilter=Z2),new z4(1,10,this).update(e,H),t.minFilter=V,H.geometry.dispose(),H.material.dispose(),this}clear(e,t=!0,i=!0,C=!0){let n=e.getRenderTarget();for(let H=0;H<6;H++)e.setRenderTarget(this,H),e.clear(t,i,C);e.setRenderTarget(n)}};function lV(r){let e=new WeakMap,t=new WeakMap,i=null;function C(s,M=!1){return s==null?null:M?H(s):n(s)}function n(s){if(s&&s.isTexture){let M=s.mapping;if(M===W4||M===$4)if(e.has(s)){let l=e.get(s).texture;return V(l,s.mapping)}else{let l=s.image;if(l&&l.height>0){let u=new B9(l.height);return u.fromEquirectangularTexture(r,s),e.set(s,u),s.addEventListener("dispose",a),V(u.texture,s.mapping)}else return null}}return s}function H(s){if(s&&s.isTexture){let M=s.mapping,l=M===W4||M===$4,u=M===A0||M===N0;if(l||u){let p=t.get(s),c=p!==void 0?p.texture.pmremVersion:0;if(s.isRenderTargetTexture&&s.pmremVersion!==c)return i===null&&(i=new k9(r)),p=l?i.fromEquirectangular(s,p):i.fromCubemap(s,p),p.texture.pmremVersion=s.pmremVersion,t.set(s,p),p.texture;if(p!==void 0)return p.texture;{let A=s.image;return l&&A&&A.height>0||u&&A&&o(A)?(i===null&&(i=new k9(r)),p=l?i.fromEquirectangular(s):i.fromCubemap(s),p.texture.pmremVersion=s.pmremVersion,t.set(s,p),s.addEventListener("dispose",L),p.texture):null}}}return s}function V(s,M){return M===W4?s.mapping=A0:M===$4&&(s.mapping=N0),s}function o(s){let M=0,l=6;for(let u=0;u<l;u++)s[u]!==void 0&&M++;return M===l}function a(s){let M=s.target;M.removeEventListener("dispose",a);let l=e.get(M);l!==void 0&&(e.delete(M),l.dispose())}function L(s){let M=s.target;M.removeEventListener("dispose",L);let l=t.get(M);l!==void 0&&(t.delete(M),l.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:C,dispose:d}}function dV(r){let e={};function t(i){if(e[i]!==void 0)return e[i];let C=r.getExtension(i);return e[i]=C,C}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let C=t(i);return C===null&&E0("WebGLRenderer: "+i+" extension not supported."),C}}}function cV(r,e,t,i){let C={},n=new WeakMap;function H(d){let s=d.target;s.index!==null&&e.remove(s.index);for(let l in s.attributes)e.remove(s.attributes[l]);s.removeEventListener("dispose",H),delete C[s.id];let M=n.get(s);M&&(e.remove(M),n.delete(s)),i.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,t.memory.geometries--}function V(d,s){return C[s.id]===!0||(s.addEventListener("dispose",H),C[s.id]=!0,t.memory.geometries++),s}function o(d){let s=d.attributes;for(let M in s)e.update(s[M],r.ARRAY_BUFFER)}function a(d){let s=[],M=d.index,l=d.attributes.position,u=0;if(l===void 0)return;if(M!==null){let A=M.array;u=M.version;for(let v=0,f=A.length;v<f;v+=3){let S=A[v+0],g=A[v+1],b=A[v+2];s.push(S,g,g,b,b,S)}}else{let A=l.array;u=l.version;for(let v=0,f=A.length/3-1;v<f;v+=3){let S=v+0,g=v+1,b=v+2;s.push(S,g,g,b,b,S)}}let p=new(l.count>=65535?r7:i7)(s,1);p.version=u;let c=n.get(d);c&&e.remove(c),n.set(d,p)}function L(d){let s=n.get(d);if(s){let M=d.index;M!==null&&s.version<M.version&&a(d)}else a(d);return n.get(d)}return{get:V,update:o,getWireframeAttribute:L}}function pV(r,e,t){let i;function C(d){i=d}let n,H;function V(d){n=d.type,H=d.bytesPerElement}function o(d,s){r.drawElements(i,s,n,d*H),t.update(s,i,1)}function a(d,s,M){M!==0&&(r.drawElementsInstanced(i,s,n,d*H,M),t.update(s,i,M))}function L(d,s,M){if(M===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,s,0,n,d,0,M);let u=0;for(let p=0;p<M;p++)u+=s[p];t.update(u,i,1)}this.setMode=C,this.setIndex=V,this.render=o,this.renderInstances=a,this.renderMultiDraw=L}function uV(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(n,H,V){switch(t.calls++,H){case r.TRIANGLES:t.triangles+=V*(n/3);break;case r.LINES:t.lines+=V*(n/2);break;case r.LINE_STRIP:t.lines+=V*(n-1);break;case r.LINE_LOOP:t.lines+=V*n;break;case r.POINTS:t.points+=V*n;break;default:w1("WebGLInfo: Unknown draw mode:",H);break}}function C(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:C,update:i}}function hV(r,e,t){let i=new WeakMap,C=new o2;function n(H,V,o){let a=H.morphTargetInfluences,L=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,d=L!==void 0?L.length:0,s=i.get(V);if(s===void 0||s.count!==d){let Z=function(){b.dispose(),i.delete(V),V.removeEventListener("dispose",Z)};s!==void 0&&s.texture.dispose();let M=V.morphAttributes.position!==void 0,l=V.morphAttributes.normal!==void 0,u=V.morphAttributes.color!==void 0,p=V.morphAttributes.position||[],c=V.morphAttributes.normal||[],A=V.morphAttributes.color||[],v=0;M===!0&&(v=1),l===!0&&(v=2),u===!0&&(v=3);let f=V.attributes.position.count*v,S=1;f>e.maxTextureSize&&(S=Math.ceil(f/e.maxTextureSize),f=e.maxTextureSize);let g=new Float32Array(f*S*4*d),b=new e7(g,f,S,d);b.type=M5,b.needsUpdate=!0;let m=v*4;for(let w=0;w<d;w++){let T=p[w],R=c[w],W=A[w],$=f*S*4*w;for(let y=0;y<T.count;y++){let P=y*m;M===!0&&(C.fromBufferAttribute(T,y),g[$+P+0]=C.x,g[$+P+1]=C.y,g[$+P+2]=C.z,g[$+P+3]=0),l===!0&&(C.fromBufferAttribute(R,y),g[$+P+4]=C.x,g[$+P+5]=C.y,g[$+P+6]=C.z,g[$+P+7]=0),u===!0&&(C.fromBufferAttribute(W,y),g[$+P+8]=C.x,g[$+P+9]=C.y,g[$+P+10]=C.z,g[$+P+11]=W.itemSize===4?C.w:1)}}s={count:d,texture:b,size:new v1(f,S)},i.set(V,s),V.addEventListener("dispose",Z)}if(H.isInstancedMesh===!0&&H.morphTexture!==null)o.getUniforms().setValue(r,"morphTexture",H.morphTexture,t);else{let M=0;for(let u=0;u<a.length;u++)M+=a[u];let l=V.morphTargetsRelative?1:1-M;o.getUniforms().setValue(r,"morphTargetBaseInfluence",l),o.getUniforms().setValue(r,"morphTargetInfluences",a)}o.getUniforms().setValue(r,"morphTargetsTexture",s.texture,t),o.getUniforms().setValue(r,"morphTargetsTextureSize",s.size)}return{update:n}}function mV(r,e,t,i,C){let n=new WeakMap;function H(a){let L=C.render.frame,d=a.geometry,s=e.get(a,d);if(n.get(s)!==L&&(e.update(s),n.set(s,L)),a.isInstancedMesh&&(a.hasEventListener("dispose",o)===!1&&a.addEventListener("dispose",o),n.get(a)!==L&&(t.update(a.instanceMatrix,r.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,r.ARRAY_BUFFER),n.set(a,L))),a.isSkinnedMesh){let M=a.skeleton;n.get(M)!==L&&(M.update(),n.set(M,L))}return s}function V(){n=new WeakMap}function o(a){let L=a.target;L.removeEventListener("dispose",o),i.releaseStatesOfObject(L),t.remove(L.instanceMatrix),L.instanceColor!==null&&t.remove(L.instanceColor)}return{update:H,dispose:V}}var AV={[F6]:"LINEAR_TONE_MAPPING",[D6]:"REINHARD_TONE_MAPPING",[N6]:"CINEON_TONE_MAPPING",[m7]:"ACES_FILMIC_TONE_MAPPING",[z6]:"AGX_TONE_MAPPING",[G6]:"NEUTRAL_TONE_MAPPING",[U6]:"CUSTOM_TONE_MAPPING"};function fV(r,e,t,i,C,n){let H=new i5(e,t,{type:r,depthBuffer:C,stencilBuffer:n,samples:i?4:0,depthTexture:C?new K5(e,t):void 0}),V=new i5(e,t,{type:P5,depthBuffer:!1,stencilBuffer:!1}),o=new g2;o.setAttribute("position",new s2([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new s2([0,2,0,0,2,0],2));let a=new w4({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),L=new S2(o,a),d=new S3(-1,1,1,-1,0,1),s=null,M=null,l=!1,u,p=null,c=[],A=!1;this.setSize=function(v,f){H.setSize(v,f),V.setSize(v,f);for(let S=0;S<c.length;S++){let g=c[S];g.setSize&&g.setSize(v,f)}},this.setEffects=function(v){c=v,A=c.length>0&&c[0].isRenderPass===!0;let f=H.width,S=H.height;for(let g=0;g<c.length;g++){let b=c[g];b.setSize&&b.setSize(f,S)}},this.begin=function(v,f){if(l||v.toneMapping===v5&&c.length===0)return!1;if(p=f,f!==null){let S=f.width,g=f.height;(H.width!==S||H.height!==g)&&this.setSize(S,g)}return A===!1&&v.setRenderTarget(H),u=v.toneMapping,v.toneMapping=v5,!0},this.hasRenderPass=function(){return A},this.end=function(v,f){v.toneMapping=u,l=!0;let S=H,g=V;for(let b=0;b<c.length;b++){let m=c[b];if(m.enabled!==!1&&(m.render(v,g,S,f),m.needsSwap!==!1)){let Z=S;S=g,g=Z}}if(s!==v.outputColorSpace||M!==v.toneMapping){s=v.outputColorSpace,M=v.toneMapping,a.defines={},$1.getTransfer(s)===J1&&(a.defines.SRGB_TRANSFER="");let b=AV[M];b&&(a.defines[b]=""),a.needsUpdate=!0}a.uniforms.tDiffuse.value=S.texture,v.setRenderTarget(p),v.render(L,d),p=null,l=!1},this.isCompositing=function(){return l},this.dispose=function(){H.depthTexture&&H.depthTexture.dispose(),H.dispose(),V.dispose(),o.dispose(),a.dispose()}}var It=new G2,s8=new K5(1,1),Ft=new e7,Dt=new Z4,Nt=new o7,mt=[],At=[],ft=new Float32Array(16),xt=new Float32Array(9),vt=new Float32Array(4);function O3(r,e,t){let i=r[0];if(i<=0||i>0)return r;let C=e*t,n=mt[C];if(n===void 0&&(n=new Float32Array(C),mt[C]=n),e!==0){i.toArray(n,0);for(let H=1,V=0;H!==e;++H)V+=t,r[H].toArray(n,V)}return n}function _2(r,e){if(r.length!==e.length)return!1;for(let t=0,i=r.length;t<i;t++)if(r[t]!==e[t])return!1;return!0}function b2(r,e){for(let t=0,i=e.length;t<i;t++)r[t]=e[t]}function D9(r,e){let t=At[e];t===void 0&&(t=new Int32Array(e),At[e]=t);for(let i=0;i!==e;++i)t[i]=r.allocateTextureUnit();return t}function xV(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function vV(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_2(t,e))return;r.uniform2fv(this.addr,e),b2(t,e)}}function gV(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(_2(t,e))return;r.uniform3fv(this.addr,e),b2(t,e)}}function SV(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_2(t,e))return;r.uniform4fv(this.addr,e),b2(t,e)}}function yV(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(_2(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),b2(t,e)}else{if(_2(t,i))return;vt.set(i),r.uniformMatrix2fv(this.addr,!1,vt),b2(t,i)}}function ZV(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(_2(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),b2(t,e)}else{if(_2(t,i))return;xt.set(i),r.uniformMatrix3fv(this.addr,!1,xt),b2(t,i)}}function _V(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(_2(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),b2(t,e)}else{if(_2(t,i))return;ft.set(i),r.uniformMatrix4fv(this.addr,!1,ft),b2(t,i)}}function bV(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function wV(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_2(t,e))return;r.uniform2iv(this.addr,e),b2(t,e)}}function TV(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_2(t,e))return;r.uniform3iv(this.addr,e),b2(t,e)}}function OV(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_2(t,e))return;r.uniform4iv(this.addr,e),b2(t,e)}}function EV(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function RV(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_2(t,e))return;r.uniform2uiv(this.addr,e),b2(t,e)}}function PV(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_2(t,e))return;r.uniform3uiv(this.addr,e),b2(t,e)}}function kV(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_2(t,e))return;r.uniform4uiv(this.addr,e),b2(t,e)}}function BV(r,e,t){let i=this.cache,C=t.allocateTextureUnit();i[0]!==C&&(r.uniform1i(this.addr,C),i[0]=C);let n;this.type===r.SAMPLER_2D_SHADOW?(s8.compareFunction=t.isReversedDepthBuffer()?E9:O9,n=s8):n=It,t.setTexture2D(e||n,C)}function IV(r,e,t){let i=this.cache,C=t.allocateTextureUnit();i[0]!==C&&(r.uniform1i(this.addr,C),i[0]=C),t.setTexture3D(e||Dt,C)}function FV(r,e,t){let i=this.cache,C=t.allocateTextureUnit();i[0]!==C&&(r.uniform1i(this.addr,C),i[0]=C),t.setTextureCube(e||Nt,C)}function DV(r,e,t){let i=this.cache,C=t.allocateTextureUnit();i[0]!==C&&(r.uniform1i(this.addr,C),i[0]=C),t.setTexture2DArray(e||Ft,C)}function NV(r){switch(r){case 5126:return xV;case 35664:return vV;case 35665:return gV;case 35666:return SV;case 35674:return yV;case 35675:return ZV;case 35676:return _V;case 5124:case 35670:return bV;case 35667:case 35671:return wV;case 35668:case 35672:return TV;case 35669:case 35673:return OV;case 5125:return EV;case 36294:return RV;case 36295:return PV;case 36296:return kV;case 35678:case 36198:case 36298:case 36306:case 35682:return BV;case 35679:case 36299:case 36307:return IV;case 35680:case 36300:case 36308:case 36293:return FV;case 36289:case 36303:case 36311:case 36292:return DV}}function UV(r,e){r.uniform1fv(this.addr,e)}function zV(r,e){let t=O3(e,this.size,2);r.uniform2fv(this.addr,t)}function GV(r,e){let t=O3(e,this.size,3);r.uniform3fv(this.addr,t)}function WV(r,e){let t=O3(e,this.size,4);r.uniform4fv(this.addr,t)}function $V(r,e){let t=O3(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function XV(r,e){let t=O3(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function qV(r,e){let t=O3(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function YV(r,e){r.uniform1iv(this.addr,e)}function KV(r,e){r.uniform2iv(this.addr,e)}function QV(r,e){r.uniform3iv(this.addr,e)}function JV(r,e){r.uniform4iv(this.addr,e)}function jV(r,e){r.uniform1uiv(this.addr,e)}function eo(r,e){r.uniform2uiv(this.addr,e)}function to(r,e){r.uniform3uiv(this.addr,e)}function io(r,e){r.uniform4uiv(this.addr,e)}function ro(r,e,t){let i=this.cache,C=e.length,n=D9(t,C);_2(i,n)||(r.uniform1iv(this.addr,n),b2(i,n));let H;this.type===r.SAMPLER_2D_SHADOW?H=s8:H=It;for(let V=0;V!==C;++V)t.setTexture2D(e[V]||H,n[V])}function Co(r,e,t){let i=this.cache,C=e.length,n=D9(t,C);_2(i,n)||(r.uniform1iv(this.addr,n),b2(i,n));for(let H=0;H!==C;++H)t.setTexture3D(e[H]||Dt,n[H])}function no(r,e,t){let i=this.cache,C=e.length,n=D9(t,C);_2(i,n)||(r.uniform1iv(this.addr,n),b2(i,n));for(let H=0;H!==C;++H)t.setTextureCube(e[H]||Nt,n[H])}function Ho(r,e,t){let i=this.cache,C=e.length,n=D9(t,C);_2(i,n)||(r.uniform1iv(this.addr,n),b2(i,n));for(let H=0;H!==C;++H)t.setTexture2DArray(e[H]||Ft,n[H])}function Vo(r){switch(r){case 5126:return UV;case 35664:return zV;case 35665:return GV;case 35666:return WV;case 35674:return $V;case 35675:return XV;case 35676:return qV;case 5124:case 35670:return YV;case 35667:case 35671:return KV;case 35668:case 35672:return QV;case 35669:case 35673:return JV;case 5125:return jV;case 36294:return eo;case 36295:return to;case 36296:return io;case 35678:case 36198:case 36298:case 36306:case 35682:return ro;case 35679:case 36299:case 36307:return Co;case 35680:case 36300:case 36308:case 36293:return no;case 36289:case 36303:case 36311:case 36292:return Ho}}var M8=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=NV(t.type)}},l8=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Vo(t.type)}},d8=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let C=this.seq;for(let n=0,H=C.length;n!==H;++n){let V=C[n];V.setValue(e,t[V.id],i)}}},a8=/(\w+)(\])?(\[|\.)?/g;function gt(r,e){r.seq.push(e),r.map[e.id]=e}function oo(r,e,t){let i=r.name,C=i.length;for(a8.lastIndex=0;;){let n=a8.exec(i),H=a8.lastIndex,V=n[1],o=n[2]==="]",a=n[3];if(o&&(V=V|0),a===void 0||a==="["&&H+2===C){gt(t,a===void 0?new M8(V,r,e):new l8(V,r,e));break}else{let d=t.map[V];d===void 0&&(d=new d8(V),gt(t,d)),t=d}}}var T3=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let H=0;H<i;++H){let V=e.getActiveUniform(t,H),o=e.getUniformLocation(t,V.name);oo(V,o,this)}let C=[],n=[];for(let H of this.seq)H.type===e.SAMPLER_2D_SHADOW||H.type===e.SAMPLER_CUBE_SHADOW||H.type===e.SAMPLER_2D_ARRAY_SHADOW?C.push(H):n.push(H);C.length>0&&(this.seq=C.concat(n))}setValue(e,t,i,C){let n=this.map[t];n!==void 0&&n.setValue(e,i,C)}setOptional(e,t,i){let C=t[i];C!==void 0&&this.setValue(e,i,C)}static upload(e,t,i,C){for(let n=0,H=t.length;n!==H;++n){let V=t[n],o=i[V.id];o.needsUpdate!==!1&&V.setValue(e,o.value,C)}}static seqWithValue(e,t){let i=[];for(let C=0,n=e.length;C!==n;++C){let H=e[C];H.id in t&&i.push(H)}return i}};function St(r,e,t){let i=r.createShader(e);return r.shaderSource(i,t),r.compileShader(i),i}var ao=37297,Lo=0;function so(r,e){let t=r.split(`
`),i=[],C=Math.max(e-6,0),n=Math.min(e+6,t.length);for(let H=C;H<n;H++){let V=H+1;i.push(`${V===e?">":" "} ${V}: ${t[H]}`)}return i.join(`
`)}var yt=new k1;function Mo(r){$1._getMatrix(yt,$1.workingColorSpace,r);let e=`mat3( ${yt.elements.map(t=>t.toFixed(4))} )`;switch($1.getTransfer(r)){case Q3:return[e,"LinearTransferOETF"];case J1:return[e,"sRGBTransferOETF"];default:return b1("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function Zt(r,e,t){let i=r.getShaderParameter(e,r.COMPILE_STATUS),n=(r.getShaderInfoLog(e)||"").trim();if(i&&n==="")return"";let H=/ERROR: 0:(\d+)/.exec(n);if(H){let V=parseInt(H[1]);return t.toUpperCase()+`

`+n+`

`+so(r.getShaderSource(e),V)}else return n}function lo(r,e){let t=Mo(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var co={[F6]:"Linear",[D6]:"Reinhard",[N6]:"Cineon",[m7]:"ACESFilmic",[z6]:"AgX",[G6]:"Neutral",[U6]:"Custom"};function po(r,e){let t=co[e];return t===void 0?(b1("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var P9=new O;function uo(){$1.getLuminanceCoefficients(P9);let r=P9.x.toFixed(4),e=P9.y.toFixed(4),t=P9.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ho(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(w7).join(`
`)}function mo(r){let e=[];for(let t in r){let i=r[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Ao(r,e){let t={},i=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let C=0;C<i;C++){let n=r.getActiveAttrib(e,C),H=n.name,V=1;n.type===r.FLOAT_MAT2&&(V=2),n.type===r.FLOAT_MAT3&&(V=3),n.type===r.FLOAT_MAT4&&(V=4),t[H]={type:n.type,location:r.getAttribLocation(e,H),locationSize:V}}return t}function w7(r){return r!==""}function _t(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function bt(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var fo=/^[ \t]*#include +<([\w\d./]+)>/gm;function c8(r){return r.replace(fo,vo)}var xo=new Map;function vo(r,e){let t=D1[e];if(t===void 0){let i=xo.get(e);if(i!==void 0)t=D1[i],b1('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return c8(t)}var go=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wt(r){return r.replace(go,So)}function So(r,e,t,i){let C="";for(let n=parseInt(e);n<parseInt(t);n++)C+=i.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return C}function Tt(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var yo={[F0]:"SHADOWMAP_TYPE_PCF",[Z3]:"SHADOWMAP_TYPE_VSM"};function Zo(r){return yo[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var _o={[A0]:"ENVMAP_TYPE_CUBE",[N0]:"ENVMAP_TYPE_CUBE",[A7]:"ENVMAP_TYPE_CUBE_UV"};function bo(r){return r.envMap===!1?"ENVMAP_TYPE_CUBE":_o[r.envMapMode]||"ENVMAP_TYPE_CUBE"}var wo={[N0]:"ENVMAP_MODE_REFRACTION"};function To(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":wo[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Oo={[I6]:"ENVMAP_BLENDING_MULTIPLY",[Ye]:"ENVMAP_BLENDING_MIX",[Ke]:"ENVMAP_BLENDING_ADD"};function Eo(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":Oo[r.combine]||"ENVMAP_BLENDING_NONE"}function Ro(r){let e=r.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Po(r,e,t,i){let C=r.getContext(),n=t.defines,H=t.vertexShader,V=t.fragmentShader,o=Zo(t),a=bo(t),L=To(t),d=Eo(t),s=Ro(t),M=ho(t),l=mo(n),u=C.createProgram(),p,c,A=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,l].filter(w7).join(`
`),p.length>0&&(p+=`
`),c=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,l].filter(w7).join(`
`),c.length>0&&(c+=`
`)):(p=[Tt(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,l,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+L:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(w7).join(`
`),c=[Tt(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,l,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+a:"",t.envMap?"#define "+L:"",t.envMap?"#define "+d:"",s?"#define CUBEUV_TEXEL_WIDTH "+s.texelWidth:"",s?"#define CUBEUV_TEXEL_HEIGHT "+s.texelHeight:"",s?"#define CUBEUV_MAX_MIP "+s.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==v5?"#define TONE_MAPPING":"",t.toneMapping!==v5?D1.tonemapping_pars_fragment:"",t.toneMapping!==v5?po("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",D1.colorspace_pars_fragment,lo("linearToOutputTexel",t.outputColorSpace),uo(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(w7).join(`
`)),H=c8(H),H=_t(H,t),H=bt(H,t),V=c8(V),V=_t(V,t),V=bt(V,t),H=wt(H),V=wt(V),t.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,p=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,c=["#define varying in",t.glslVersion===J6?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===J6?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+c);let v=A+p+H,f=A+c+V,S=St(C,C.VERTEX_SHADER,v),g=St(C,C.FRAGMENT_SHADER,f);C.attachShader(u,S),C.attachShader(u,g),t.index0AttributeName!==void 0?C.bindAttribLocation(u,0,t.index0AttributeName):t.hasPositionAttribute===!0&&C.bindAttribLocation(u,0,"position"),C.linkProgram(u);function b(T){if(r.debug.checkShaderErrors){let R=C.getProgramInfoLog(u)||"",W=C.getShaderInfoLog(S)||"",$=C.getShaderInfoLog(g)||"",y=R.trim(),P=W.trim(),I=$.trim(),D=!0,K=!0;if(C.getProgramParameter(u,C.LINK_STATUS)===!1)if(D=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(C,u,S,g);else{let r1=Zt(C,S,"vertex"),H1=Zt(C,g,"fragment");w1("WebGLProgram: Shader Error "+C.getError()+" - VALIDATE_STATUS "+C.getProgramParameter(u,C.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+y+`
`+r1+`
`+H1)}else y!==""?b1("WebGLProgram: Program Info Log:",y):(P===""||I==="")&&(K=!1);K&&(T.diagnostics={runnable:D,programLog:y,vertexShader:{log:P,prefix:p},fragmentShader:{log:I,prefix:c}})}C.deleteShader(S),C.deleteShader(g),m=new T3(C,u),Z=Ao(C,u)}let m;this.getUniforms=function(){return m===void 0&&b(this),m};let Z;this.getAttributes=function(){return Z===void 0&&b(this),Z};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=C.getProgramParameter(u,ao)),w},this.destroy=function(){i.releaseStatesOfProgram(this),C.deleteProgram(u),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Lo++,this.cacheKey=e,this.usedTimes=1,this.program=u,this.vertexShader=S,this.fragmentShader=g,this}var ko=0,p8=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let C=this._getShaderCacheForMaterial(e);return C.has(t)===!1&&(C.add(t),t.usedTimes++),C.has(i)===!1&&(C.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new u8(e),t.set(e,i)),i}},u8=class{constructor(e){this.id=ko++,this.code=e,this.usedTimes=0}};function Bo(r){return r===v0||r===y7||r===Z7}function Io(r,e,t,i,C,n){let H=new u3,V=new p8,o=new Set,a=[],L=new Map,d=i.logarithmicDepthBuffer,s=i.precision,M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function l(m){return o.add(m),m===0?"uv":`uv${m}`}function u(m,Z,w,T,R,W){let $=T.fog,y=R.geometry,P=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?T.environment:null,I=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,D=e.get(m.envMap||P,I),K=D&&D.mapping===A7?D.image.height:null,r1=M[m.type];m.precision!==null&&(s=i.getMaxPrecision(m.precision),s!==m.precision&&b1("WebGLProgram.getParameters:",m.precision,"not supported, using",s,"instead."));let H1=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,u1=H1!==void 0?H1.length:0,F1=0;y.morphAttributes.position!==void 0&&(F1=1),y.morphAttributes.normal!==void 0&&(F1=2),y.morphAttributes.color!==void 0&&(F1=3);let Q1,z1,Q,n1;if(r1){let f1=B5[r1];Q1=f1.vertexShader,z1=f1.fragmentShader}else{Q1=m.vertexShader,z1=m.fragmentShader;let f1=V.getVertexShaderStage(m),d2=V.getFragmentShaderStage(m);V.update(m,f1,d2),Q=f1.id,n1=d2.id}let i1=r.getRenderTarget(),T1=r.state.buffers.depth.getReversed(),P1=R.isInstancedMesh===!0,O1=R.isBatchedMesh===!0,u2=!!m.map,W1=!!m.matcap,r2=!!D,K1=!!m.aoMap,X1=!!m.lightMap,f2=!!m.bumpMap&&m.wireframe===!1,y2=!!m.normalMap,T2=!!m.displacementMap,k2=!!m.emissiveMap,l2=!!m.metalnessMap,x2=!!m.roughnessMap,k=m.anisotropy>0,$2=m.clearcoat>0,j1=m.dispersion>0,_=m.iridescence>0,h=m.sheen>0,F=m.transmission>0,z=k&&!!m.anisotropyMap,X=$2&&!!m.clearcoatMap,C1=$2&&!!m.clearcoatNormalMap,o1=$2&&!!m.clearcoatRoughnessMap,q=_&&!!m.iridescenceMap,j=_&&!!m.iridescenceThicknessMap,a1=h&&!!m.sheenColorMap,S1=h&&!!m.sheenRoughnessMap,M1=!!m.specularMap,L1=!!m.specularColorMap,_1=!!m.specularIntensityMap,E1=F&&!!m.transmissionMap,B1=F&&!!m.thicknessMap,E=!!m.gradientMap,V1=!!m.alphaMap,J=m.alphaTest>0,s1=!!m.alphaHash,p1=!!m.extensions,t1=v5;m.toneMapped&&(i1===null||i1.isXRRenderTarget===!0)&&(t1=r.toneMapping);let g1={shaderID:r1,shaderType:m.type,shaderName:m.name,vertexShader:Q1,fragmentShader:z1,defines:m.defines,customVertexShaderID:Q,customFragmentShaderID:n1,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:s,batching:O1,batchingColor:O1&&R._colorsTexture!==null,instancing:P1,instancingColor:P1&&R.instanceColor!==null,instancingMorph:P1&&R.morphTexture!==null,outputColorSpace:i1===null?r.outputColorSpace:i1.isXRRenderTarget===!0?i1.texture.colorSpace:$1.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:u2,matcap:W1,envMap:r2,envMapMode:r2&&D.mapping,envMapCubeUVHeight:K,aoMap:K1,lightMap:X1,bumpMap:f2,normalMap:y2,displacementMap:T2,emissiveMap:k2,normalMapObjectSpace:y2&&m.normalMapType===je,normalMapTangentSpace:y2&&m.normalMapType===T9,packedNormalMap:y2&&m.normalMapType===T9&&Bo(m.normalMap.format),metalnessMap:l2,roughnessMap:x2,anisotropy:k,anisotropyMap:z,clearcoat:$2,clearcoatMap:X,clearcoatNormalMap:C1,clearcoatRoughnessMap:o1,dispersion:j1,iridescence:_,iridescenceMap:q,iridescenceThicknessMap:j,sheen:h,sheenColorMap:a1,sheenRoughnessMap:S1,specularMap:M1,specularColorMap:L1,specularIntensityMap:_1,transmission:F,transmissionMap:E1,thicknessMap:B1,gradientMap:E,opaque:m.transparent===!1&&m.blending===X5&&m.alphaToCoverage===!1,alphaMap:V1,alphaTest:J,alphaHash:s1,combine:m.combine,mapUv:u2&&l(m.map.channel),aoMapUv:K1&&l(m.aoMap.channel),lightMapUv:X1&&l(m.lightMap.channel),bumpMapUv:f2&&l(m.bumpMap.channel),normalMapUv:y2&&l(m.normalMap.channel),displacementMapUv:T2&&l(m.displacementMap.channel),emissiveMapUv:k2&&l(m.emissiveMap.channel),metalnessMapUv:l2&&l(m.metalnessMap.channel),roughnessMapUv:x2&&l(m.roughnessMap.channel),anisotropyMapUv:z&&l(m.anisotropyMap.channel),clearcoatMapUv:X&&l(m.clearcoatMap.channel),clearcoatNormalMapUv:C1&&l(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:o1&&l(m.clearcoatRoughnessMap.channel),iridescenceMapUv:q&&l(m.iridescenceMap.channel),iridescenceThicknessMapUv:j&&l(m.iridescenceThicknessMap.channel),sheenColorMapUv:a1&&l(m.sheenColorMap.channel),sheenRoughnessMapUv:S1&&l(m.sheenRoughnessMap.channel),specularMapUv:M1&&l(m.specularMap.channel),specularColorMapUv:L1&&l(m.specularColorMap.channel),specularIntensityMapUv:_1&&l(m.specularIntensityMap.channel),transmissionMapUv:E1&&l(m.transmissionMap.channel),thicknessMapUv:B1&&l(m.thicknessMap.channel),alphaMapUv:V1&&l(m.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(y2||k),vertexNormals:!!y.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!y.attributes.uv&&(u2||V1),fog:!!$,useFog:m.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||y.attributes.normal===void 0&&y2===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:T1,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:y.attributes.position!==void 0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:u1,morphTextureStride:F1,numDirLights:Z.directional.length,numPointLights:Z.point.length,numSpotLights:Z.spot.length,numSpotLightMaps:Z.spotLightMap.length,numRectAreaLights:Z.rectArea.length,numHemiLights:Z.hemi.length,numDirLightShadows:Z.directionalShadowMap.length,numPointLightShadows:Z.pointShadowMap.length,numSpotLightShadows:Z.spotShadowMap.length,numSpotLightShadowsWithMaps:Z.numSpotLightShadowsWithMaps,numLightProbes:Z.numLightProbes,numLightProbeGrids:W.length,numClippingPlanes:n.numPlanes,numClipIntersection:n.numIntersection,dithering:m.dithering,shadowMapEnabled:r.shadowMap.enabled&&w.length>0,shadowMapType:r.shadowMap.type,toneMapping:t1,decodeVideoTexture:u2&&m.map.isVideoTexture===!0&&$1.getTransfer(m.map.colorSpace)===J1,decodeVideoTextureEmissive:k2&&m.emissiveMap.isVideoTexture===!0&&$1.getTransfer(m.emissiveMap.colorSpace)===J1,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===s5,flipSided:m.side===W2,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:p1&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(p1&&m.extensions.multiDraw===!0||O1)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return g1.vertexUv1s=o.has(1),g1.vertexUv2s=o.has(2),g1.vertexUv3s=o.has(3),o.clear(),g1}function p(m){let Z=[];if(m.shaderID?Z.push(m.shaderID):(Z.push(m.customVertexShaderID),Z.push(m.customFragmentShaderID)),m.defines!==void 0)for(let w in m.defines)Z.push(w),Z.push(m.defines[w]);return m.isRawShaderMaterial===!1&&(c(Z,m),A(Z,m),Z.push(r.outputColorSpace)),Z.push(m.customProgramCacheKey),Z.join()}function c(m,Z){m.push(Z.precision),m.push(Z.outputColorSpace),m.push(Z.envMapMode),m.push(Z.envMapCubeUVHeight),m.push(Z.mapUv),m.push(Z.alphaMapUv),m.push(Z.lightMapUv),m.push(Z.aoMapUv),m.push(Z.bumpMapUv),m.push(Z.normalMapUv),m.push(Z.displacementMapUv),m.push(Z.emissiveMapUv),m.push(Z.metalnessMapUv),m.push(Z.roughnessMapUv),m.push(Z.anisotropyMapUv),m.push(Z.clearcoatMapUv),m.push(Z.clearcoatNormalMapUv),m.push(Z.clearcoatRoughnessMapUv),m.push(Z.iridescenceMapUv),m.push(Z.iridescenceThicknessMapUv),m.push(Z.sheenColorMapUv),m.push(Z.sheenRoughnessMapUv),m.push(Z.specularMapUv),m.push(Z.specularColorMapUv),m.push(Z.specularIntensityMapUv),m.push(Z.transmissionMapUv),m.push(Z.thicknessMapUv),m.push(Z.combine),m.push(Z.fogExp2),m.push(Z.sizeAttenuation),m.push(Z.morphTargetsCount),m.push(Z.morphAttributeCount),m.push(Z.numDirLights),m.push(Z.numPointLights),m.push(Z.numSpotLights),m.push(Z.numSpotLightMaps),m.push(Z.numHemiLights),m.push(Z.numRectAreaLights),m.push(Z.numDirLightShadows),m.push(Z.numPointLightShadows),m.push(Z.numSpotLightShadows),m.push(Z.numSpotLightShadowsWithMaps),m.push(Z.numLightProbes),m.push(Z.shadowMapType),m.push(Z.toneMapping),m.push(Z.numClippingPlanes),m.push(Z.numClipIntersection),m.push(Z.depthPacking)}function A(m,Z){H.disableAll(),Z.instancing&&H.enable(0),Z.instancingColor&&H.enable(1),Z.instancingMorph&&H.enable(2),Z.matcap&&H.enable(3),Z.envMap&&H.enable(4),Z.normalMapObjectSpace&&H.enable(5),Z.normalMapTangentSpace&&H.enable(6),Z.clearcoat&&H.enable(7),Z.iridescence&&H.enable(8),Z.alphaTest&&H.enable(9),Z.vertexColors&&H.enable(10),Z.vertexAlphas&&H.enable(11),Z.vertexUv1s&&H.enable(12),Z.vertexUv2s&&H.enable(13),Z.vertexUv3s&&H.enable(14),Z.vertexTangents&&H.enable(15),Z.anisotropy&&H.enable(16),Z.alphaHash&&H.enable(17),Z.batching&&H.enable(18),Z.dispersion&&H.enable(19),Z.batchingColor&&H.enable(20),Z.gradientMap&&H.enable(21),Z.packedNormalMap&&H.enable(22),Z.vertexNormals&&H.enable(23),m.push(H.mask),H.disableAll(),Z.fog&&H.enable(0),Z.useFog&&H.enable(1),Z.flatShading&&H.enable(2),Z.logarithmicDepthBuffer&&H.enable(3),Z.reversedDepthBuffer&&H.enable(4),Z.skinning&&H.enable(5),Z.morphTargets&&H.enable(6),Z.morphNormals&&H.enable(7),Z.morphColors&&H.enable(8),Z.premultipliedAlpha&&H.enable(9),Z.shadowMapEnabled&&H.enable(10),Z.doubleSided&&H.enable(11),Z.flipSided&&H.enable(12),Z.useDepthPacking&&H.enable(13),Z.dithering&&H.enable(14),Z.transmission&&H.enable(15),Z.sheen&&H.enable(16),Z.opaque&&H.enable(17),Z.pointsUvs&&H.enable(18),Z.decodeVideoTexture&&H.enable(19),Z.decodeVideoTextureEmissive&&H.enable(20),Z.alphaToCoverage&&H.enable(21),Z.numLightProbeGrids>0&&H.enable(22),Z.hasPositionAttribute&&H.enable(23),m.push(H.mask)}function v(m){let Z=M[m.type],w;if(Z){let T=B5[Z];w=Mt.clone(T.uniforms)}else w=m.uniforms;return w}function f(m,Z){let w=L.get(Z);return w!==void 0?++w.usedTimes:(w=new Po(r,Z,m,C),a.push(w),L.set(Z,w)),w}function S(m){if(--m.usedTimes===0){let Z=a.indexOf(m);a[Z]=a[a.length-1],a.pop(),L.delete(m.cacheKey),m.destroy()}}function g(m){V.remove(m)}function b(){V.dispose()}return{getParameters:u,getProgramCacheKey:p,getUniforms:v,acquireProgram:f,releaseProgram:S,releaseShaderCache:g,programs:a,dispose:b}}function Fo(){let r=new WeakMap;function e(H){return r.has(H)}function t(H){let V=r.get(H);return V===void 0&&(V={},r.set(H,V)),V}function i(H){r.delete(H)}function C(H,V,o){r.get(H)[V]=o}function n(){r=new WeakMap}return{has:e,get:t,remove:i,update:C,dispose:n}}function Do(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function Ot(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Et(){let r=[],e=0,t=[],i=[],C=[];function n(){e=0,t.length=0,i.length=0,C.length=0}function H(s){let M=0;return s.isInstancedMesh&&(M+=2),s.isSkinnedMesh&&(M+=1),M}function V(s,M,l,u,p,c){let A=r[e];return A===void 0?(A={id:s.id,object:s,geometry:M,material:l,materialVariant:H(s),groupOrder:u,renderOrder:s.renderOrder,z:p,group:c},r[e]=A):(A.id=s.id,A.object=s,A.geometry=M,A.material=l,A.materialVariant=H(s),A.groupOrder=u,A.renderOrder=s.renderOrder,A.z=p,A.group=c),e++,A}function o(s,M,l,u,p,c){let A=V(s,M,l,u,p,c);l.transmission>0?i.push(A):l.transparent===!0?C.push(A):t.push(A)}function a(s,M,l,u,p,c){let A=V(s,M,l,u,p,c);l.transmission>0?i.unshift(A):l.transparent===!0?C.unshift(A):t.unshift(A)}function L(s,M,l){t.length>1&&t.sort(s||Do),i.length>1&&i.sort(M||Ot),C.length>1&&C.sort(M||Ot),l&&(t.reverse(),i.reverse(),C.reverse())}function d(){for(let s=e,M=r.length;s<M;s++){let l=r[s];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}}return{opaque:t,transmissive:i,transparent:C,init:n,push:o,unshift:a,finish:d,sort:L}}function No(){let r=new WeakMap;function e(i,C){let n=r.get(i),H;return n===void 0?(H=new Et,r.set(i,[H])):C>=n.length?(H=new Et,n.push(H)):H=n[C],H}function t(){r=new WeakMap}return{get:e,dispose:t}}function Uo(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new R1};break;case"SpotLight":t={position:new O,direction:new O,color:new R1,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new R1,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new R1,groundColor:new R1};break;case"RectAreaLight":t={color:new R1,position:new O,halfWidth:new O,halfHeight:new O};break}return r[e.id]=t,t}}}function zo(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new v1};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new v1};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new v1,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var Go=0;function Wo(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function $o(r){let e=new Uo,t=zo(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let a=0;a<9;a++)i.probe.push(new O);let C=new O,n=new Y1,H=new Y1;function V(a){let L=0,d=0,s=0;for(let Z=0;Z<9;Z++)i.probe[Z].set(0,0,0);let M=0,l=0,u=0,p=0,c=0,A=0,v=0,f=0,S=0,g=0,b=0;a.sort(Wo);for(let Z=0,w=a.length;Z<w;Z++){let T=a[Z],R=T.color,W=T.intensity,$=T.distance,y=null;if(T.shadow&&T.shadow.map&&(T.shadow.map.texture.format===v0?y=T.shadow.map.texture:y=T.shadow.map.depthTexture||T.shadow.map.texture),T.isAmbientLight)L+=R.r*W,d+=R.g*W,s+=R.b*W;else if(T.isLightProbe){for(let P=0;P<9;P++)i.probe[P].addScaledVector(T.sh.coefficients[P],W);b++}else if(T.isDirectionalLight){let P=e.get(T);if(P.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let I=T.shadow,D=t.get(T);D.shadowIntensity=I.intensity,D.shadowBias=I.bias,D.shadowNormalBias=I.normalBias,D.shadowRadius=I.radius,D.shadowMapSize=I.mapSize,i.directionalShadow[M]=D,i.directionalShadowMap[M]=y,i.directionalShadowMatrix[M]=T.shadow.matrix,A++}i.directional[M]=P,M++}else if(T.isSpotLight){let P=e.get(T);P.position.setFromMatrixPosition(T.matrixWorld),P.color.copy(R).multiplyScalar(W),P.distance=$,P.coneCos=Math.cos(T.angle),P.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),P.decay=T.decay,i.spot[u]=P;let I=T.shadow;if(T.map&&(i.spotLightMap[S]=T.map,S++,I.updateMatrices(T),T.castShadow&&g++),i.spotLightMatrix[u]=I.matrix,T.castShadow){let D=t.get(T);D.shadowIntensity=I.intensity,D.shadowBias=I.bias,D.shadowNormalBias=I.normalBias,D.shadowRadius=I.radius,D.shadowMapSize=I.mapSize,i.spotShadow[u]=D,i.spotShadowMap[u]=y,f++}u++}else if(T.isRectAreaLight){let P=e.get(T);P.color.copy(R).multiplyScalar(W),P.halfWidth.set(T.width*.5,0,0),P.halfHeight.set(0,T.height*.5,0),i.rectArea[p]=P,p++}else if(T.isPointLight){let P=e.get(T);if(P.color.copy(T.color).multiplyScalar(T.intensity),P.distance=T.distance,P.decay=T.decay,T.castShadow){let I=T.shadow,D=t.get(T);D.shadowIntensity=I.intensity,D.shadowBias=I.bias,D.shadowNormalBias=I.normalBias,D.shadowRadius=I.radius,D.shadowMapSize=I.mapSize,D.shadowCameraNear=I.camera.near,D.shadowCameraFar=I.camera.far,i.pointShadow[l]=D,i.pointShadowMap[l]=y,i.pointShadowMatrix[l]=T.shadow.matrix,v++}i.point[l]=P,l++}else if(T.isHemisphereLight){let P=e.get(T);P.skyColor.copy(T.color).multiplyScalar(W),P.groundColor.copy(T.groundColor).multiplyScalar(W),i.hemi[c]=P,c++}}p>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=l1.LTC_FLOAT_1,i.rectAreaLTC2=l1.LTC_FLOAT_2):(i.rectAreaLTC1=l1.LTC_HALF_1,i.rectAreaLTC2=l1.LTC_HALF_2)),i.ambient[0]=L,i.ambient[1]=d,i.ambient[2]=s;let m=i.hash;(m.directionalLength!==M||m.pointLength!==l||m.spotLength!==u||m.rectAreaLength!==p||m.hemiLength!==c||m.numDirectionalShadows!==A||m.numPointShadows!==v||m.numSpotShadows!==f||m.numSpotMaps!==S||m.numLightProbes!==b)&&(i.directional.length=M,i.spot.length=u,i.rectArea.length=p,i.point.length=l,i.hemi.length=c,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=f,i.spotShadowMap.length=f,i.directionalShadowMatrix.length=A,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=f+S-g,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=g,i.numLightProbes=b,m.directionalLength=M,m.pointLength=l,m.spotLength=u,m.rectAreaLength=p,m.hemiLength=c,m.numDirectionalShadows=A,m.numPointShadows=v,m.numSpotShadows=f,m.numSpotMaps=S,m.numLightProbes=b,i.version=Go++)}function o(a,L){let d=0,s=0,M=0,l=0,u=0,p=L.matrixWorldInverse;for(let c=0,A=a.length;c<A;c++){let v=a[c];if(v.isDirectionalLight){let f=i.directional[d];f.direction.setFromMatrixPosition(v.matrixWorld),C.setFromMatrixPosition(v.target.matrixWorld),f.direction.sub(C),f.direction.transformDirection(p),d++}else if(v.isSpotLight){let f=i.spot[M];f.position.setFromMatrixPosition(v.matrixWorld),f.position.applyMatrix4(p),f.direction.setFromMatrixPosition(v.matrixWorld),C.setFromMatrixPosition(v.target.matrixWorld),f.direction.sub(C),f.direction.transformDirection(p),M++}else if(v.isRectAreaLight){let f=i.rectArea[l];f.position.setFromMatrixPosition(v.matrixWorld),f.position.applyMatrix4(p),H.identity(),n.copy(v.matrixWorld),n.premultiply(p),H.extractRotation(n),f.halfWidth.set(v.width*.5,0,0),f.halfHeight.set(0,v.height*.5,0),f.halfWidth.applyMatrix4(H),f.halfHeight.applyMatrix4(H),l++}else if(v.isPointLight){let f=i.point[s];f.position.setFromMatrixPosition(v.matrixWorld),f.position.applyMatrix4(p),s++}else if(v.isHemisphereLight){let f=i.hemi[u];f.direction.setFromMatrixPosition(v.matrixWorld),f.direction.transformDirection(p),u++}}}return{setup:V,setupView:o,state:i}}function Rt(r){let e=new $o(r),t=[],i=[],C=[];function n(s){d.camera=s,t.length=0,i.length=0,C.length=0}function H(s){t.push(s)}function V(s){i.push(s)}function o(s){C.push(s)}function a(){e.setup(t)}function L(s){e.setupView(t,s)}let d={lightsArray:t,shadowsArray:i,lightProbeGridArray:C,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:n,state:d,setupLights:a,setupLightsView:L,pushLight:H,pushShadow:V,pushLightProbeGrid:o}}function Xo(r){let e=new WeakMap;function t(C,n=0){let H=e.get(C),V;return H===void 0?(V=new Rt(r),e.set(C,[V])):n>=H.length?(V=new Rt(r),H.push(V)):V=H[n],V}function i(){e=new WeakMap}return{get:t,dispose:i}}var qo=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Yo=`uniform sampler2D shadow_pass;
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
}`,Ko=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],Qo=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Pt=new Y1,b7=new O,L8=new O;function Jo(r,e,t){let i=new x3,C=new v1,n=new v1,H=new o2,V=new T4,o=new O4,a={},L=t.maxTextureSize,d={[$5]:W2,[W2]:$5,[s5]:s5},s=new C5({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new v1},radius:{value:4}},vertexShader:qo,fragmentShader:Yo}),M=s.clone();M.defines.HORIZONTAL_PASS=1;let l=new g2;l.setAttribute("position",new p2(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let u=new S2(l,s),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=F0;let c=this.type;this.render=function(g,b,m){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||g.length===0)return;this.type===we&&(b1("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=F0);let Z=r.getRenderTarget(),w=r.getActiveCubeFace(),T=r.getActiveMipmapLevel(),R=r.state;R.setBlending(R5),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let W=c!==this.type;W&&b.traverse(function($){$.material&&(Array.isArray($.material)?$.material.forEach(y=>y.needsUpdate=!0):$.material.needsUpdate=!0)});for(let $=0,y=g.length;$<y;$++){let P=g[$],I=P.shadow;if(I===void 0){b1("WebGLShadowMap:",P,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;C.copy(I.mapSize);let D=I.getFrameExtents();C.multiply(D),n.copy(I.mapSize),(C.x>L||C.y>L)&&(C.x>L&&(n.x=Math.floor(L/D.x),C.x=n.x*D.x,I.mapSize.x=n.x),C.y>L&&(n.y=Math.floor(L/D.y),C.y=n.y*D.y,I.mapSize.y=n.y));let K=r.state.buffers.depth.getReversed();if(I.camera._reversedDepth=K,I.map===null||W===!0){if(I.map!==null&&(I.map.depthTexture!==null&&(I.map.depthTexture.dispose(),I.map.depthTexture=null),I.map.dispose()),this.type===Z3){if(P.isPointLight){b1("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}I.map=new i5(C.x,C.y,{format:v0,type:P5,minFilter:Z2,magFilter:Z2,generateMipmaps:!1}),I.map.texture.name=P.name+".shadowMap",I.map.depthTexture=new K5(C.x,C.y,M5),I.map.depthTexture.name=P.name+".shadowMapDepth",I.map.depthTexture.format=O5,I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=E2,I.map.depthTexture.magFilter=E2}else P.isPointLight?(I.map=new B9(C.x),I.map.depthTexture=new _4(C.x,g5)):(I.map=new i5(C.x,C.y),I.map.depthTexture=new K5(C.x,C.y,g5)),I.map.depthTexture.name=P.name+".shadowMap",I.map.depthTexture.format=O5,this.type===F0?(I.map.depthTexture.compareFunction=K?E9:O9,I.map.depthTexture.minFilter=Z2,I.map.depthTexture.magFilter=Z2):(I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=E2,I.map.depthTexture.magFilter=E2);I.camera.updateProjectionMatrix()}let r1=I.map.isWebGLCubeRenderTarget?6:1;for(let H1=0;H1<r1;H1++){if(I.map.isWebGLCubeRenderTarget)r.setRenderTarget(I.map,H1),r.clear();else{H1===0&&(r.setRenderTarget(I.map),r.clear());let u1=I.getViewport(H1);H.set(n.x*u1.x,n.y*u1.y,n.x*u1.z,n.y*u1.w),R.viewport(H)}if(P.isPointLight){let u1=I.camera,F1=I.matrix,Q1=P.distance||u1.far;Q1!==u1.far&&(u1.far=Q1,u1.updateProjectionMatrix()),b7.setFromMatrixPosition(P.matrixWorld),u1.position.copy(b7),L8.copy(u1.position),L8.add(Ko[H1]),u1.up.copy(Qo[H1]),u1.lookAt(L8),u1.updateMatrixWorld(),F1.makeTranslation(-b7.x,-b7.y,-b7.z),Pt.multiplyMatrices(u1.projectionMatrix,u1.matrixWorldInverse),I._frustum.setFromProjectionMatrix(Pt,u1.coordinateSystem,u1.reversedDepth)}else I.updateMatrices(P);i=I.getFrustum(),f(b,m,I.camera,P,this.type)}I.isPointLightShadow!==!0&&this.type===Z3&&A(I,m),I.needsUpdate=!1}c=this.type,p.needsUpdate=!1,r.setRenderTarget(Z,w,T)};function A(g,b){let m=e.update(u);s.defines.VSM_SAMPLES!==g.blurSamples&&(s.defines.VSM_SAMPLES=g.blurSamples,M.defines.VSM_SAMPLES=g.blurSamples,s.needsUpdate=!0,M.needsUpdate=!0),g.mapPass===null&&(g.mapPass=new i5(C.x,C.y,{format:v0,type:P5})),s.uniforms.shadow_pass.value=g.map.depthTexture,s.uniforms.resolution.value=g.mapSize,s.uniforms.radius.value=g.radius,r.setRenderTarget(g.mapPass),r.clear(),r.renderBufferDirect(b,null,m,s,u,null),M.uniforms.shadow_pass.value=g.mapPass.texture,M.uniforms.resolution.value=g.mapSize,M.uniforms.radius.value=g.radius,r.setRenderTarget(g.map),r.clear(),r.renderBufferDirect(b,null,m,M,u,null)}function v(g,b,m,Z){let w=null,T=m.isPointLight===!0?g.customDistanceMaterial:g.customDepthMaterial;if(T!==void 0)w=T;else if(w=m.isPointLight===!0?o:V,r.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let R=w.uuid,W=b.uuid,$=a[R];$===void 0&&($={},a[R]=$);let y=$[W];y===void 0&&(y=w.clone(),$[W]=y,b.addEventListener("dispose",S)),w=y}if(w.visible=b.visible,w.wireframe=b.wireframe,Z===Z3?w.side=b.shadowSide!==null?b.shadowSide:b.side:w.side=b.shadowSide!==null?b.shadowSide:d[b.side],w.alphaMap=b.alphaMap,w.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,w.map=b.map,w.clipShadows=b.clipShadows,w.clippingPlanes=b.clippingPlanes,w.clipIntersection=b.clipIntersection,w.displacementMap=b.displacementMap,w.displacementScale=b.displacementScale,w.displacementBias=b.displacementBias,w.wireframeLinewidth=b.wireframeLinewidth,w.linewidth=b.linewidth,m.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let R=r.properties.get(w);R.light=m}return w}function f(g,b,m,Z,w){if(g.visible===!1)return;if(g.layers.test(b.layers)&&(g.isMesh||g.isLine||g.isPoints)&&(g.castShadow||g.receiveShadow&&w===Z3)&&(!g.frustumCulled||i.intersectsObject(g))){g.modelViewMatrix.multiplyMatrices(m.matrixWorldInverse,g.matrixWorld);let W=e.update(g),$=g.material;if(Array.isArray($)){let y=W.groups;for(let P=0,I=y.length;P<I;P++){let D=y[P],K=$[D.materialIndex];if(K&&K.visible){let r1=v(g,K,Z,w);g.onBeforeShadow(r,g,b,m,W,r1,D),r.renderBufferDirect(m,null,W,r1,g,D),g.onAfterShadow(r,g,b,m,W,r1,D)}}}else if($.visible){let y=v(g,$,Z,w);g.onBeforeShadow(r,g,b,m,W,y,null),r.renderBufferDirect(m,null,W,y,g,null),g.onAfterShadow(r,g,b,m,W,y,null)}}let R=g.children;for(let W=0,$=R.length;W<$;W++)f(R[W],b,m,Z,w)}function S(g){g.target.removeEventListener("dispose",S);for(let m in a){let Z=a[m],w=g.target.uuid;w in Z&&(Z[w].dispose(),delete Z[w])}}}function jo(r,e){function t(){let E=!1,V1=new o2,J=null,s1=new o2(0,0,0,0);return{setMask:function(p1){J!==p1&&!E&&(r.colorMask(p1,p1,p1,p1),J=p1)},setLocked:function(p1){E=p1},setClear:function(p1,t1,g1,f1,d2){d2===!0&&(p1*=f1,t1*=f1,g1*=f1),V1.set(p1,t1,g1,f1),s1.equals(V1)===!1&&(r.clearColor(p1,t1,g1,f1),s1.copy(V1))},reset:function(){E=!1,J=null,s1.set(-1,0,0,0)}}}function i(){let E=!1,V1=!1,J=null,s1=null,p1=null;return{setReversed:function(t1){if(V1!==t1){let g1=e.get("EXT_clip_control");t1?g1.clipControlEXT(g1.LOWER_LEFT_EXT,g1.ZERO_TO_ONE_EXT):g1.clipControlEXT(g1.LOWER_LEFT_EXT,g1.NEGATIVE_ONE_TO_ONE_EXT),V1=t1;let f1=p1;p1=null,this.setClear(f1)}},getReversed:function(){return V1},setTest:function(t1){t1?i1(r.DEPTH_TEST):T1(r.DEPTH_TEST)},setMask:function(t1){J!==t1&&!E&&(r.depthMask(t1),J=t1)},setFunc:function(t1){if(V1&&(t1=at[t1]),s1!==t1){switch(t1){case c4:r.depthFunc(r.NEVER);break;case p4:r.depthFunc(r.ALWAYS);break;case u4:r.depthFunc(r.LESS);break;case R0:r.depthFunc(r.LEQUAL);break;case h4:r.depthFunc(r.EQUAL);break;case m4:r.depthFunc(r.GEQUAL);break;case A4:r.depthFunc(r.GREATER);break;case f4:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}s1=t1}},setLocked:function(t1){E=t1},setClear:function(t1){p1!==t1&&(p1=t1,V1&&(t1=1-t1),r.clearDepth(t1))},reset:function(){E=!1,J=null,s1=null,p1=null,V1=!1}}}function C(){let E=!1,V1=null,J=null,s1=null,p1=null,t1=null,g1=null,f1=null,d2=null;return{setTest:function(H2){E||(H2?i1(r.STENCIL_TEST):T1(r.STENCIL_TEST))},setMask:function(H2){V1!==H2&&!E&&(r.stencilMask(H2),V1=H2)},setFunc:function(H2,Z5,_5){(J!==H2||s1!==Z5||p1!==_5)&&(r.stencilFunc(H2,Z5,_5),J=H2,s1=Z5,p1=_5)},setOp:function(H2,Z5,_5){(t1!==H2||g1!==Z5||f1!==_5)&&(r.stencilOp(H2,Z5,_5),t1=H2,g1=Z5,f1=_5)},setLocked:function(H2){E=H2},setClear:function(H2){d2!==H2&&(r.clearStencil(H2),d2=H2)},reset:function(){E=!1,V1=null,J=null,s1=null,p1=null,t1=null,g1=null,f1=null,d2=null}}}let n=new t,H=new i,V=new C,o=new WeakMap,a=new WeakMap,L={},d={},s={},M=new WeakMap,l=[],u=null,p=!1,c=null,A=null,v=null,f=null,S=null,g=null,b=null,m=new R1(0,0,0),Z=0,w=!1,T=null,R=null,W=null,$=null,y=null,P=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,D=0,K=r.getParameter(r.VERSION);K.indexOf("WebGL")!==-1?(D=parseFloat(/^WebGL (\d)/.exec(K)[1]),I=D>=1):K.indexOf("OpenGL ES")!==-1&&(D=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),I=D>=2);let r1=null,H1={},u1=r.getParameter(r.SCISSOR_BOX),F1=r.getParameter(r.VIEWPORT),Q1=new o2().fromArray(u1),z1=new o2().fromArray(F1);function Q(E,V1,J,s1){let p1=new Uint8Array(4),t1=r.createTexture();r.bindTexture(E,t1),r.texParameteri(E,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(E,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let g1=0;g1<J;g1++)E===r.TEXTURE_3D||E===r.TEXTURE_2D_ARRAY?r.texImage3D(V1,0,r.RGBA,1,1,s1,0,r.RGBA,r.UNSIGNED_BYTE,p1):r.texImage2D(V1+g1,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,p1);return t1}let n1={};n1[r.TEXTURE_2D]=Q(r.TEXTURE_2D,r.TEXTURE_2D,1),n1[r.TEXTURE_CUBE_MAP]=Q(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),n1[r.TEXTURE_2D_ARRAY]=Q(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),n1[r.TEXTURE_3D]=Q(r.TEXTURE_3D,r.TEXTURE_3D,1,1),n.setClear(0,0,0,1),H.setClear(1),V.setClear(0),i1(r.DEPTH_TEST),H.setFunc(R0),f2(!1),y2(P6),i1(r.CULL_FACE),K1(R5);function i1(E){L[E]!==!0&&(r.enable(E),L[E]=!0)}function T1(E){L[E]!==!1&&(r.disable(E),L[E]=!1)}function P1(E,V1){return s[E]!==V1?(r.bindFramebuffer(E,V1),s[E]=V1,E===r.DRAW_FRAMEBUFFER&&(s[r.FRAMEBUFFER]=V1),E===r.FRAMEBUFFER&&(s[r.DRAW_FRAMEBUFFER]=V1),!0):!1}function O1(E,V1){let J=l,s1=!1;if(E){J=M.get(V1),J===void 0&&(J=[],M.set(V1,J));let p1=E.textures;if(J.length!==p1.length||J[0]!==r.COLOR_ATTACHMENT0){for(let t1=0,g1=p1.length;t1<g1;t1++)J[t1]=r.COLOR_ATTACHMENT0+t1;J.length=p1.length,s1=!0}}else J[0]!==r.BACK&&(J[0]=r.BACK,s1=!0);s1&&r.drawBuffers(J)}function u2(E){return u!==E?(r.useProgram(E),u=E,!0):!1}let W1={[M0]:r.FUNC_ADD,[Oe]:r.FUNC_SUBTRACT,[Ee]:r.FUNC_REVERSE_SUBTRACT};W1[Re]=r.MIN,W1[Pe]=r.MAX;let r2={[ke]:r.ZERO,[Be]:r.ONE,[Ie]:r.SRC_COLOR,[l4]:r.SRC_ALPHA,[Ge]:r.SRC_ALPHA_SATURATE,[Ue]:r.DST_COLOR,[De]:r.DST_ALPHA,[Fe]:r.ONE_MINUS_SRC_COLOR,[d4]:r.ONE_MINUS_SRC_ALPHA,[ze]:r.ONE_MINUS_DST_COLOR,[Ne]:r.ONE_MINUS_DST_ALPHA,[We]:r.CONSTANT_COLOR,[$e]:r.ONE_MINUS_CONSTANT_COLOR,[Xe]:r.CONSTANT_ALPHA,[qe]:r.ONE_MINUS_CONSTANT_ALPHA};function K1(E,V1,J,s1,p1,t1,g1,f1,d2,H2){if(E===R5){p===!0&&(T1(r.BLEND),p=!1);return}if(p===!1&&(i1(r.BLEND),p=!0),E!==Te){if(E!==c||H2!==w){if((A!==M0||S!==M0)&&(r.blendEquation(r.FUNC_ADD),A=M0,S=M0),H2)switch(E){case X5:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case D0:r.blendFunc(r.ONE,r.ONE);break;case k6:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case B6:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:w1("WebGLState: Invalid blending: ",E);break}else switch(E){case X5:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case D0:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case k6:w1("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case B6:w1("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:w1("WebGLState: Invalid blending: ",E);break}v=null,f=null,g=null,b=null,m.set(0,0,0),Z=0,c=E,w=H2}return}p1=p1||V1,t1=t1||J,g1=g1||s1,(V1!==A||p1!==S)&&(r.blendEquationSeparate(W1[V1],W1[p1]),A=V1,S=p1),(J!==v||s1!==f||t1!==g||g1!==b)&&(r.blendFuncSeparate(r2[J],r2[s1],r2[t1],r2[g1]),v=J,f=s1,g=t1,b=g1),(f1.equals(m)===!1||d2!==Z)&&(r.blendColor(f1.r,f1.g,f1.b,d2),m.copy(f1),Z=d2),c=E,w=!1}function X1(E,V1){E.side===s5?T1(r.CULL_FACE):i1(r.CULL_FACE);let J=E.side===W2;V1&&(J=!J),f2(J),E.blending===X5&&E.transparent===!1?K1(R5):K1(E.blending,E.blendEquation,E.blendSrc,E.blendDst,E.blendEquationAlpha,E.blendSrcAlpha,E.blendDstAlpha,E.blendColor,E.blendAlpha,E.premultipliedAlpha),H.setFunc(E.depthFunc),H.setTest(E.depthTest),H.setMask(E.depthWrite),n.setMask(E.colorWrite);let s1=E.stencilWrite;V.setTest(s1),s1&&(V.setMask(E.stencilWriteMask),V.setFunc(E.stencilFunc,E.stencilRef,E.stencilFuncMask),V.setOp(E.stencilFail,E.stencilZFail,E.stencilZPass)),k2(E.polygonOffset,E.polygonOffsetFactor,E.polygonOffsetUnits),E.alphaToCoverage===!0?i1(r.SAMPLE_ALPHA_TO_COVERAGE):T1(r.SAMPLE_ALPHA_TO_COVERAGE)}function f2(E){T!==E&&(E?r.frontFace(r.CW):r.frontFace(r.CCW),T=E)}function y2(E){E!==_e?(i1(r.CULL_FACE),E!==R&&(E===P6?r.cullFace(r.BACK):E===be?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):T1(r.CULL_FACE),R=E}function T2(E){E!==W&&(I&&r.lineWidth(E),W=E)}function k2(E,V1,J){E?(i1(r.POLYGON_OFFSET_FILL),($!==V1||y!==J)&&($=V1,y=J,H.getReversed()&&(V1=-V1),r.polygonOffset(V1,J))):T1(r.POLYGON_OFFSET_FILL)}function l2(E){E?i1(r.SCISSOR_TEST):T1(r.SCISSOR_TEST)}function x2(E){E===void 0&&(E=r.TEXTURE0+P-1),r1!==E&&(r.activeTexture(E),r1=E)}function k(E,V1,J){J===void 0&&(r1===null?J=r.TEXTURE0+P-1:J=r1);let s1=H1[J];s1===void 0&&(s1={type:void 0,texture:void 0},H1[J]=s1),(s1.type!==E||s1.texture!==V1)&&(r1!==J&&(r.activeTexture(J),r1=J),r.bindTexture(E,V1||n1[E]),s1.type=E,s1.texture=V1)}function $2(){let E=H1[r1];E!==void 0&&E.type!==void 0&&(r.bindTexture(E.type,null),E.type=void 0,E.texture=void 0)}function j1(){try{r.compressedTexImage2D(...arguments)}catch(E){w1("WebGLState:",E)}}function _(){try{r.compressedTexImage3D(...arguments)}catch(E){w1("WebGLState:",E)}}function h(){try{r.texSubImage2D(...arguments)}catch(E){w1("WebGLState:",E)}}function F(){try{r.texSubImage3D(...arguments)}catch(E){w1("WebGLState:",E)}}function z(){try{r.compressedTexSubImage2D(...arguments)}catch(E){w1("WebGLState:",E)}}function X(){try{r.compressedTexSubImage3D(...arguments)}catch(E){w1("WebGLState:",E)}}function C1(){try{r.texStorage2D(...arguments)}catch(E){w1("WebGLState:",E)}}function o1(){try{r.texStorage3D(...arguments)}catch(E){w1("WebGLState:",E)}}function q(){try{r.texImage2D(...arguments)}catch(E){w1("WebGLState:",E)}}function j(){try{r.texImage3D(...arguments)}catch(E){w1("WebGLState:",E)}}function a1(E){return d[E]!==void 0?d[E]:r.getParameter(E)}function S1(E,V1){d[E]!==V1&&(r.pixelStorei(E,V1),d[E]=V1)}function M1(E){Q1.equals(E)===!1&&(r.scissor(E.x,E.y,E.z,E.w),Q1.copy(E))}function L1(E){z1.equals(E)===!1&&(r.viewport(E.x,E.y,E.z,E.w),z1.copy(E))}function _1(E,V1){let J=a.get(V1);J===void 0&&(J=new WeakMap,a.set(V1,J));let s1=J.get(E);s1===void 0&&(s1=r.getUniformBlockIndex(V1,E.name),J.set(E,s1))}function E1(E,V1){let s1=a.get(V1).get(E);o.get(V1)!==s1&&(r.uniformBlockBinding(V1,s1,E.__bindingPointIndex),o.set(V1,s1))}function B1(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),H.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),L={},d={},r1=null,H1={},s={},M=new WeakMap,l=[],u=null,p=!1,c=null,A=null,v=null,f=null,S=null,g=null,b=null,m=new R1(0,0,0),Z=0,w=!1,T=null,R=null,W=null,$=null,y=null,Q1.set(0,0,r.canvas.width,r.canvas.height),z1.set(0,0,r.canvas.width,r.canvas.height),n.reset(),H.reset(),V.reset()}return{buffers:{color:n,depth:H,stencil:V},enable:i1,disable:T1,bindFramebuffer:P1,drawBuffers:O1,useProgram:u2,setBlending:K1,setMaterial:X1,setFlipSided:f2,setCullFace:y2,setLineWidth:T2,setPolygonOffset:k2,setScissorTest:l2,activeTexture:x2,bindTexture:k,unbindTexture:$2,compressedTexImage2D:j1,compressedTexImage3D:_,texImage2D:q,texImage3D:j,pixelStorei:S1,getParameter:a1,updateUBOMapping:_1,uniformBlockBinding:E1,texStorage2D:C1,texStorage3D:o1,texSubImage2D:h,texSubImage3D:F,compressedTexSubImage2D:z,compressedTexSubImage3D:X,scissor:M1,viewport:L1,reset:B1}}function ea(r,e,t,i,C,n,H){let V=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),a=new v1,L=new WeakMap,d=new Set,s,M=new WeakMap,l=!1;try{l=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function u(_,h){return l?new OffscreenCanvas(_,h):J3("canvas")}function p(_,h,F){let z=1,X=j1(_);if((X.width>F||X.height>F)&&(z=F/Math.max(X.width,X.height)),z<1)if(typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&_ instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&_ instanceof ImageBitmap||typeof VideoFrame<"u"&&_ instanceof VideoFrame){let C1=Math.floor(z*X.width),o1=Math.floor(z*X.height);s===void 0&&(s=u(C1,o1));let q=h?u(C1,o1):s;return q.width=C1,q.height=o1,q.getContext("2d").drawImage(_,0,0,C1,o1),b1("WebGLRenderer: Texture has been resized from ("+X.width+"x"+X.height+") to ("+C1+"x"+o1+")."),q}else return"data"in _&&b1("WebGLRenderer: Image in DataTexture is too big ("+X.width+"x"+X.height+")."),_;return _}function c(_){return _.generateMipmaps}function A(_){r.generateMipmap(_)}function v(_){return _.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:_.isWebGL3DRenderTarget?r.TEXTURE_3D:_.isWebGLArrayRenderTarget||_.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function f(_,h,F,z,X,C1=!1){if(_!==null){if(r[_]!==void 0)return r[_];b1("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+_+"'")}let o1;z&&(o1=e.get("EXT_texture_norm16"),o1||b1("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=h;if(h===r.RED&&(F===r.FLOAT&&(q=r.R32F),F===r.HALF_FLOAT&&(q=r.R16F),F===r.UNSIGNED_BYTE&&(q=r.R8),F===r.UNSIGNED_SHORT&&o1&&(q=o1.R16_EXT),F===r.SHORT&&o1&&(q=o1.R16_SNORM_EXT)),h===r.RED_INTEGER&&(F===r.UNSIGNED_BYTE&&(q=r.R8UI),F===r.UNSIGNED_SHORT&&(q=r.R16UI),F===r.UNSIGNED_INT&&(q=r.R32UI),F===r.BYTE&&(q=r.R8I),F===r.SHORT&&(q=r.R16I),F===r.INT&&(q=r.R32I)),h===r.RG&&(F===r.FLOAT&&(q=r.RG32F),F===r.HALF_FLOAT&&(q=r.RG16F),F===r.UNSIGNED_BYTE&&(q=r.RG8),F===r.UNSIGNED_SHORT&&o1&&(q=o1.RG16_EXT),F===r.SHORT&&o1&&(q=o1.RG16_SNORM_EXT)),h===r.RG_INTEGER&&(F===r.UNSIGNED_BYTE&&(q=r.RG8UI),F===r.UNSIGNED_SHORT&&(q=r.RG16UI),F===r.UNSIGNED_INT&&(q=r.RG32UI),F===r.BYTE&&(q=r.RG8I),F===r.SHORT&&(q=r.RG16I),F===r.INT&&(q=r.RG32I)),h===r.RGB_INTEGER&&(F===r.UNSIGNED_BYTE&&(q=r.RGB8UI),F===r.UNSIGNED_SHORT&&(q=r.RGB16UI),F===r.UNSIGNED_INT&&(q=r.RGB32UI),F===r.BYTE&&(q=r.RGB8I),F===r.SHORT&&(q=r.RGB16I),F===r.INT&&(q=r.RGB32I)),h===r.RGBA_INTEGER&&(F===r.UNSIGNED_BYTE&&(q=r.RGBA8UI),F===r.UNSIGNED_SHORT&&(q=r.RGBA16UI),F===r.UNSIGNED_INT&&(q=r.RGBA32UI),F===r.BYTE&&(q=r.RGBA8I),F===r.SHORT&&(q=r.RGBA16I),F===r.INT&&(q=r.RGBA32I)),h===r.RGB&&(F===r.UNSIGNED_SHORT&&o1&&(q=o1.RGB16_EXT),F===r.SHORT&&o1&&(q=o1.RGB16_SNORM_EXT),F===r.UNSIGNED_INT_5_9_9_9_REV&&(q=r.RGB9_E5),F===r.UNSIGNED_INT_10F_11F_11F_REV&&(q=r.R11F_G11F_B10F)),h===r.RGBA){let j=C1?Q3:$1.getTransfer(X);F===r.FLOAT&&(q=r.RGBA32F),F===r.HALF_FLOAT&&(q=r.RGBA16F),F===r.UNSIGNED_BYTE&&(q=j===J1?r.SRGB8_ALPHA8:r.RGBA8),F===r.UNSIGNED_SHORT&&o1&&(q=o1.RGBA16_EXT),F===r.SHORT&&o1&&(q=o1.RGBA16_SNORM_EXT),F===r.UNSIGNED_SHORT_4_4_4_4&&(q=r.RGBA4),F===r.UNSIGNED_SHORT_5_5_5_1&&(q=r.RGB5_A1)}return(q===r.R16F||q===r.R32F||q===r.RG16F||q===r.RG32F||q===r.RGBA16F||q===r.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function S(_,h){let F;return _?h===null||h===g5||h===b3?F=r.DEPTH24_STENCIL8:h===M5?F=r.DEPTH32F_STENCIL8:h===_3&&(F=r.DEPTH24_STENCIL8,b1("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):h===null||h===g5||h===b3?F=r.DEPTH_COMPONENT24:h===M5?F=r.DEPTH_COMPONENT32F:h===_3&&(F=r.DEPTH_COMPONENT16),F}function g(_,h){return c(_)===!0||_.isFramebufferTexture&&_.minFilter!==E2&&_.minFilter!==Z2?Math.log2(Math.max(h.width,h.height))+1:_.mipmaps!==void 0&&_.mipmaps.length>0?_.mipmaps.length:_.isCompressedTexture&&Array.isArray(_.image)?h.mipmaps.length:1}function b(_){let h=_.target;h.removeEventListener("dispose",b),Z(h),h.isVideoTexture&&L.delete(h),h.isHTMLTexture&&d.delete(h)}function m(_){let h=_.target;h.removeEventListener("dispose",m),T(h)}function Z(_){let h=i.get(_);if(h.__webglInit===void 0)return;let F=_.source,z=M.get(F);if(z){let X=z[h.__cacheKey];X.usedTimes--,X.usedTimes===0&&w(_),Object.keys(z).length===0&&M.delete(F)}i.remove(_)}function w(_){let h=i.get(_);r.deleteTexture(h.__webglTexture);let F=_.source,z=M.get(F);delete z[h.__cacheKey],H.memory.textures--}function T(_){let h=i.get(_);if(_.depthTexture&&(_.depthTexture.dispose(),i.remove(_.depthTexture)),_.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(h.__webglFramebuffer[z]))for(let X=0;X<h.__webglFramebuffer[z].length;X++)r.deleteFramebuffer(h.__webglFramebuffer[z][X]);else r.deleteFramebuffer(h.__webglFramebuffer[z]);h.__webglDepthbuffer&&r.deleteRenderbuffer(h.__webglDepthbuffer[z])}else{if(Array.isArray(h.__webglFramebuffer))for(let z=0;z<h.__webglFramebuffer.length;z++)r.deleteFramebuffer(h.__webglFramebuffer[z]);else r.deleteFramebuffer(h.__webglFramebuffer);if(h.__webglDepthbuffer&&r.deleteRenderbuffer(h.__webglDepthbuffer),h.__webglMultisampledFramebuffer&&r.deleteFramebuffer(h.__webglMultisampledFramebuffer),h.__webglColorRenderbuffer)for(let z=0;z<h.__webglColorRenderbuffer.length;z++)h.__webglColorRenderbuffer[z]&&r.deleteRenderbuffer(h.__webglColorRenderbuffer[z]);h.__webglDepthRenderbuffer&&r.deleteRenderbuffer(h.__webglDepthRenderbuffer)}let F=_.textures;for(let z=0,X=F.length;z<X;z++){let C1=i.get(F[z]);C1.__webglTexture&&(r.deleteTexture(C1.__webglTexture),H.memory.textures--),i.remove(F[z])}i.remove(_)}let R=0;function W(){R=0}function $(){return R}function y(_){R=_}function P(){let _=R;return _>=C.maxTextures&&b1("WebGLTextures: Trying to use "+_+" texture units while this GPU supports only "+C.maxTextures),R+=1,_}function I(_){let h=[];return h.push(_.wrapS),h.push(_.wrapT),h.push(_.wrapR||0),h.push(_.magFilter),h.push(_.minFilter),h.push(_.anisotropy),h.push(_.internalFormat),h.push(_.format),h.push(_.type),h.push(_.generateMipmaps),h.push(_.premultiplyAlpha),h.push(_.flipY),h.push(_.unpackAlignment),h.push(_.colorSpace),h.join()}function D(_,h){let F=i.get(_);if(_.isVideoTexture&&k(_),_.isRenderTargetTexture===!1&&_.isExternalTexture!==!0&&_.version>0&&F.__version!==_.version){let z=_.image;if(z===null)b1("WebGLRenderer: Texture marked for update but no image data found.");else if(z.complete===!1)b1("WebGLRenderer: Texture marked for update but image is incomplete");else{T1(F,_,h);return}}else _.isExternalTexture&&(F.__webglTexture=_.sourceTexture?_.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,F.__webglTexture,r.TEXTURE0+h)}function K(_,h){let F=i.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&F.__version!==_.version){T1(F,_,h);return}else _.isExternalTexture&&(F.__webglTexture=_.sourceTexture?_.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,F.__webglTexture,r.TEXTURE0+h)}function r1(_,h){let F=i.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&F.__version!==_.version){T1(F,_,h);return}t.bindTexture(r.TEXTURE_3D,F.__webglTexture,r.TEXTURE0+h)}function H1(_,h){let F=i.get(_);if(_.isCubeDepthTexture!==!0&&_.version>0&&F.__version!==_.version){P1(F,_,h);return}t.bindTexture(r.TEXTURE_CUBE_MAP,F.__webglTexture,r.TEXTURE0+h)}let u1={[M3]:r.REPEAT,[T5]:r.CLAMP_TO_EDGE,[x4]:r.MIRRORED_REPEAT},F1={[E2]:r.NEAREST,[Qe]:r.NEAREST_MIPMAP_NEAREST,[f7]:r.NEAREST_MIPMAP_LINEAR,[Z2]:r.LINEAR,[X4]:r.LINEAR_MIPMAP_NEAREST,[f0]:r.LINEAR_MIPMAP_LINEAR},Q1={[et]:r.NEVER,[nt]:r.ALWAYS,[tt]:r.LESS,[O9]:r.LEQUAL,[it]:r.EQUAL,[E9]:r.GEQUAL,[rt]:r.GREATER,[Ct]:r.NOTEQUAL};function z1(_,h){if(h.type===M5&&e.has("OES_texture_float_linear")===!1&&(h.magFilter===Z2||h.magFilter===X4||h.magFilter===f7||h.magFilter===f0||h.minFilter===Z2||h.minFilter===X4||h.minFilter===f7||h.minFilter===f0)&&b1("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(_,r.TEXTURE_WRAP_S,u1[h.wrapS]),r.texParameteri(_,r.TEXTURE_WRAP_T,u1[h.wrapT]),(_===r.TEXTURE_3D||_===r.TEXTURE_2D_ARRAY)&&r.texParameteri(_,r.TEXTURE_WRAP_R,u1[h.wrapR]),r.texParameteri(_,r.TEXTURE_MAG_FILTER,F1[h.magFilter]),r.texParameteri(_,r.TEXTURE_MIN_FILTER,F1[h.minFilter]),h.compareFunction&&(r.texParameteri(_,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(_,r.TEXTURE_COMPARE_FUNC,Q1[h.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(h.magFilter===E2||h.minFilter!==f7&&h.minFilter!==f0||h.type===M5&&e.has("OES_texture_float_linear")===!1)return;if(h.anisotropy>1||i.get(h).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");r.texParameterf(_,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(h.anisotropy,C.getMaxAnisotropy())),i.get(h).__currentAnisotropy=h.anisotropy}}}function Q(_,h){let F=!1;_.__webglInit===void 0&&(_.__webglInit=!0,h.addEventListener("dispose",b));let z=h.source,X=M.get(z);X===void 0&&(X={},M.set(z,X));let C1=I(h);if(C1!==_.__cacheKey){X[C1]===void 0&&(X[C1]={texture:r.createTexture(),usedTimes:0},H.memory.textures++,F=!0),X[C1].usedTimes++;let o1=X[_.__cacheKey];o1!==void 0&&(X[_.__cacheKey].usedTimes--,o1.usedTimes===0&&w(h)),_.__cacheKey=C1,_.__webglTexture=X[C1].texture}return F}function n1(_,h,F){return Math.floor(Math.floor(_/F)/h)}function i1(_,h,F,z){let C1=_.updateRanges;if(C1.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,h.width,h.height,F,z,h.data);else{C1.sort((S1,M1)=>S1.start-M1.start);let o1=0;for(let S1=1;S1<C1.length;S1++){let M1=C1[o1],L1=C1[S1],_1=M1.start+M1.count,E1=n1(L1.start,h.width,4),B1=n1(M1.start,h.width,4);L1.start<=_1+1&&E1===B1&&n1(L1.start+L1.count-1,h.width,4)===E1?M1.count=Math.max(M1.count,L1.start+L1.count-M1.start):(++o1,C1[o1]=L1)}C1.length=o1+1;let q=t.getParameter(r.UNPACK_ROW_LENGTH),j=t.getParameter(r.UNPACK_SKIP_PIXELS),a1=t.getParameter(r.UNPACK_SKIP_ROWS);t.pixelStorei(r.UNPACK_ROW_LENGTH,h.width);for(let S1=0,M1=C1.length;S1<M1;S1++){let L1=C1[S1],_1=Math.floor(L1.start/4),E1=Math.ceil(L1.count/4),B1=_1%h.width,E=Math.floor(_1/h.width),V1=E1,J=1;t.pixelStorei(r.UNPACK_SKIP_PIXELS,B1),t.pixelStorei(r.UNPACK_SKIP_ROWS,E),t.texSubImage2D(r.TEXTURE_2D,0,B1,E,V1,J,F,z,h.data)}_.clearUpdateRanges(),t.pixelStorei(r.UNPACK_ROW_LENGTH,q),t.pixelStorei(r.UNPACK_SKIP_PIXELS,j),t.pixelStorei(r.UNPACK_SKIP_ROWS,a1)}}function T1(_,h,F){let z=r.TEXTURE_2D;(h.isDataArrayTexture||h.isCompressedArrayTexture)&&(z=r.TEXTURE_2D_ARRAY),h.isData3DTexture&&(z=r.TEXTURE_3D);let X=Q(_,h),C1=h.source;t.bindTexture(z,_.__webglTexture,r.TEXTURE0+F);let o1=i.get(C1);if(C1.version!==o1.__version||X===!0){if(t.activeTexture(r.TEXTURE0+F),(typeof ImageBitmap<"u"&&h.image instanceof ImageBitmap)===!1){let J=$1.getPrimaries($1.workingColorSpace),s1=h.colorSpace===Q5?null:$1.getPrimaries(h.colorSpace),p1=h.colorSpace===Q5||J===s1?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,h.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,h.premultiplyAlpha),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,p1)}t.pixelStorei(r.UNPACK_ALIGNMENT,h.unpackAlignment);let j=p(h.image,!1,C.maxTextureSize);j=$2(h,j);let a1=n.convert(h.format,h.colorSpace),S1=n.convert(h.type),M1=f(h.internalFormat,a1,S1,h.normalized,h.colorSpace,h.isVideoTexture);z1(z,h);let L1,_1=h.mipmaps,E1=h.isVideoTexture!==!0,B1=o1.__version===void 0||X===!0,E=C1.dataReady,V1=g(h,j);if(h.isDepthTexture)M1=S(h.format===x0,h.type),B1&&(E1?t.texStorage2D(r.TEXTURE_2D,1,M1,j.width,j.height):t.texImage2D(r.TEXTURE_2D,0,M1,j.width,j.height,0,a1,S1,null));else if(h.isDataTexture)if(_1.length>0){E1&&B1&&t.texStorage2D(r.TEXTURE_2D,V1,M1,_1[0].width,_1[0].height);for(let J=0,s1=_1.length;J<s1;J++)L1=_1[J],E1?E&&t.texSubImage2D(r.TEXTURE_2D,J,0,0,L1.width,L1.height,a1,S1,L1.data):t.texImage2D(r.TEXTURE_2D,J,M1,L1.width,L1.height,0,a1,S1,L1.data);h.generateMipmaps=!1}else E1?(B1&&t.texStorage2D(r.TEXTURE_2D,V1,M1,j.width,j.height),E&&i1(h,j,a1,S1)):t.texImage2D(r.TEXTURE_2D,0,M1,j.width,j.height,0,a1,S1,j.data);else if(h.isCompressedTexture)if(h.isCompressedArrayTexture){E1&&B1&&t.texStorage3D(r.TEXTURE_2D_ARRAY,V1,M1,_1[0].width,_1[0].height,j.depth);for(let J=0,s1=_1.length;J<s1;J++)if(L1=_1[J],h.format!==l5)if(a1!==null)if(E1){if(E)if(h.layerUpdates.size>0){let p1=C8(L1.width,L1.height,h.format,h.type);for(let t1 of h.layerUpdates){let g1=L1.data.subarray(t1*p1/L1.data.BYTES_PER_ELEMENT,(t1+1)*p1/L1.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,J,0,0,t1,L1.width,L1.height,1,a1,g1)}h.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,J,0,0,0,L1.width,L1.height,j.depth,a1,L1.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,J,M1,L1.width,L1.height,j.depth,0,L1.data,0,0);else b1("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else E1?E&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,J,0,0,0,L1.width,L1.height,j.depth,a1,S1,L1.data):t.texImage3D(r.TEXTURE_2D_ARRAY,J,M1,L1.width,L1.height,j.depth,0,a1,S1,L1.data)}else{E1&&B1&&t.texStorage2D(r.TEXTURE_2D,V1,M1,_1[0].width,_1[0].height);for(let J=0,s1=_1.length;J<s1;J++)L1=_1[J],h.format!==l5?a1!==null?E1?E&&t.compressedTexSubImage2D(r.TEXTURE_2D,J,0,0,L1.width,L1.height,a1,L1.data):t.compressedTexImage2D(r.TEXTURE_2D,J,M1,L1.width,L1.height,0,L1.data):b1("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):E1?E&&t.texSubImage2D(r.TEXTURE_2D,J,0,0,L1.width,L1.height,a1,S1,L1.data):t.texImage2D(r.TEXTURE_2D,J,M1,L1.width,L1.height,0,a1,S1,L1.data)}else if(h.isDataArrayTexture)if(E1){if(B1&&t.texStorage3D(r.TEXTURE_2D_ARRAY,V1,M1,j.width,j.height,j.depth),E)if(h.layerUpdates.size>0){let J=C8(j.width,j.height,h.format,h.type);for(let s1 of h.layerUpdates){let p1=j.data.subarray(s1*J/j.data.BYTES_PER_ELEMENT,(s1+1)*J/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,s1,j.width,j.height,1,a1,S1,p1)}h.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,a1,S1,j.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,M1,j.width,j.height,j.depth,0,a1,S1,j.data);else if(h.isData3DTexture)E1?(B1&&t.texStorage3D(r.TEXTURE_3D,V1,M1,j.width,j.height,j.depth),E&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,a1,S1,j.data)):t.texImage3D(r.TEXTURE_3D,0,M1,j.width,j.height,j.depth,0,a1,S1,j.data);else if(h.isFramebufferTexture){if(B1)if(E1)t.texStorage2D(r.TEXTURE_2D,V1,M1,j.width,j.height);else{let J=j.width,s1=j.height;for(let p1=0;p1<V1;p1++)t.texImage2D(r.TEXTURE_2D,p1,M1,J,s1,0,a1,S1,null),J>>=1,s1>>=1}}else if(h.isHTMLTexture){if("texElementImage2D"in r){let J=r.canvas;if(J.hasAttribute("layoutsubtree")||J.setAttribute("layoutsubtree","true"),j.parentNode!==J){J.appendChild(j),d.add(h),J.onpaint=s1=>{let p1=s1.changedElements;for(let t1 of d)p1.includes(t1.image)&&(t1.needsUpdate=!0)},J.requestPaint();return}if(r.texElementImage2D.length===3)r.texElementImage2D(r.TEXTURE_2D,r.RGBA8,j);else{let p1=r.RGBA,t1=r.RGBA,g1=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,0,p1,t1,g1,j)}r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(_1.length>0){if(E1&&B1){let J=j1(_1[0]);t.texStorage2D(r.TEXTURE_2D,V1,M1,J.width,J.height)}for(let J=0,s1=_1.length;J<s1;J++)L1=_1[J],E1?E&&t.texSubImage2D(r.TEXTURE_2D,J,0,0,a1,S1,L1):t.texImage2D(r.TEXTURE_2D,J,M1,a1,S1,L1);h.generateMipmaps=!1}else if(E1){if(B1){let J=j1(j);t.texStorage2D(r.TEXTURE_2D,V1,M1,J.width,J.height)}E&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,a1,S1,j)}else t.texImage2D(r.TEXTURE_2D,0,M1,a1,S1,j);c(h)&&A(z),o1.__version=C1.version,h.onUpdate&&h.onUpdate(h)}_.__version=h.version}function P1(_,h,F){if(h.image.length!==6)return;let z=Q(_,h),X=h.source;t.bindTexture(r.TEXTURE_CUBE_MAP,_.__webglTexture,r.TEXTURE0+F);let C1=i.get(X);if(X.version!==C1.__version||z===!0){t.activeTexture(r.TEXTURE0+F);let o1=$1.getPrimaries($1.workingColorSpace),q=h.colorSpace===Q5?null:$1.getPrimaries(h.colorSpace),j=h.colorSpace===Q5||o1===q?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,h.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,h.premultiplyAlpha),t.pixelStorei(r.UNPACK_ALIGNMENT,h.unpackAlignment),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let a1=h.isCompressedTexture||h.image[0].isCompressedTexture,S1=h.image[0]&&h.image[0].isDataTexture,M1=[];for(let t1=0;t1<6;t1++)!a1&&!S1?M1[t1]=p(h.image[t1],!0,C.maxCubemapSize):M1[t1]=S1?h.image[t1].image:h.image[t1],M1[t1]=$2(h,M1[t1]);let L1=M1[0],_1=n.convert(h.format,h.colorSpace),E1=n.convert(h.type),B1=f(h.internalFormat,_1,E1,h.normalized,h.colorSpace),E=h.isVideoTexture!==!0,V1=C1.__version===void 0||z===!0,J=X.dataReady,s1=g(h,L1);z1(r.TEXTURE_CUBE_MAP,h);let p1;if(a1){E&&V1&&t.texStorage2D(r.TEXTURE_CUBE_MAP,s1,B1,L1.width,L1.height);for(let t1=0;t1<6;t1++){p1=M1[t1].mipmaps;for(let g1=0;g1<p1.length;g1++){let f1=p1[g1];h.format!==l5?_1!==null?E?J&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+t1,g1,0,0,f1.width,f1.height,_1,f1.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+t1,g1,B1,f1.width,f1.height,0,f1.data):b1("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):E?J&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+t1,g1,0,0,f1.width,f1.height,_1,E1,f1.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+t1,g1,B1,f1.width,f1.height,0,_1,E1,f1.data)}}}else{if(p1=h.mipmaps,E&&V1){p1.length>0&&s1++;let t1=j1(M1[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,s1,B1,t1.width,t1.height)}for(let t1=0;t1<6;t1++)if(S1){E?J&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+t1,0,0,0,M1[t1].width,M1[t1].height,_1,E1,M1[t1].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+t1,0,B1,M1[t1].width,M1[t1].height,0,_1,E1,M1[t1].data);for(let g1=0;g1<p1.length;g1++){let d2=p1[g1].image[t1].image;E?J&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+t1,g1+1,0,0,d2.width,d2.height,_1,E1,d2.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+t1,g1+1,B1,d2.width,d2.height,0,_1,E1,d2.data)}}else{E?J&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+t1,0,0,0,_1,E1,M1[t1]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+t1,0,B1,_1,E1,M1[t1]);for(let g1=0;g1<p1.length;g1++){let f1=p1[g1];E?J&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+t1,g1+1,0,0,_1,E1,f1.image[t1]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+t1,g1+1,B1,_1,E1,f1.image[t1])}}}c(h)&&A(r.TEXTURE_CUBE_MAP),C1.__version=X.version,h.onUpdate&&h.onUpdate(h)}_.__version=h.version}function O1(_,h,F,z,X,C1){let o1=n.convert(F.format,F.colorSpace),q=n.convert(F.type),j=f(F.internalFormat,o1,q,F.normalized,F.colorSpace),a1=i.get(h),S1=i.get(F);if(S1.__renderTarget=h,!a1.__hasExternalTextures){let M1=Math.max(1,h.width>>C1),L1=Math.max(1,h.height>>C1);X===r.TEXTURE_3D||X===r.TEXTURE_2D_ARRAY?t.texImage3D(X,C1,j,M1,L1,h.depth,0,o1,q,null):t.texImage2D(X,C1,j,M1,L1,0,o1,q,null)}t.bindFramebuffer(r.FRAMEBUFFER,_),x2(h)?V.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,z,X,S1.__webglTexture,0,l2(h)):(X===r.TEXTURE_2D||X>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&X<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,z,X,S1.__webglTexture,C1),t.bindFramebuffer(r.FRAMEBUFFER,null)}function u2(_,h,F){if(r.bindRenderbuffer(r.RENDERBUFFER,_),h.depthBuffer){let z=h.depthTexture,X=z&&z.isDepthTexture?z.type:null,C1=S(h.stencilBuffer,X),o1=h.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;x2(h)?V.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,l2(h),C1,h.width,h.height):F?r.renderbufferStorageMultisample(r.RENDERBUFFER,l2(h),C1,h.width,h.height):r.renderbufferStorage(r.RENDERBUFFER,C1,h.width,h.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,o1,r.RENDERBUFFER,_)}else{let z=h.textures;for(let X=0;X<z.length;X++){let C1=z[X],o1=n.convert(C1.format,C1.colorSpace),q=n.convert(C1.type),j=f(C1.internalFormat,o1,q,C1.normalized,C1.colorSpace);x2(h)?V.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,l2(h),j,h.width,h.height):F?r.renderbufferStorageMultisample(r.RENDERBUFFER,l2(h),j,h.width,h.height):r.renderbufferStorage(r.RENDERBUFFER,j,h.width,h.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function W1(_,h,F){let z=h.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,_),!(h.depthTexture&&h.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let X=i.get(h.depthTexture);if(X.__renderTarget=h,(!X.__webglTexture||h.depthTexture.image.width!==h.width||h.depthTexture.image.height!==h.height)&&(h.depthTexture.image.width=h.width,h.depthTexture.image.height=h.height,h.depthTexture.needsUpdate=!0),z){if(X.__webglInit===void 0&&(X.__webglInit=!0,h.depthTexture.addEventListener("dispose",b)),X.__webglTexture===void 0){X.__webglTexture=r.createTexture(),t.bindTexture(r.TEXTURE_CUBE_MAP,X.__webglTexture),z1(r.TEXTURE_CUBE_MAP,h.depthTexture);let a1=n.convert(h.depthTexture.format),S1=n.convert(h.depthTexture.type),M1;h.depthTexture.format===O5?M1=r.DEPTH_COMPONENT24:h.depthTexture.format===x0&&(M1=r.DEPTH24_STENCIL8);for(let L1=0;L1<6;L1++)r.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+L1,0,M1,h.width,h.height,0,a1,S1,null)}}else D(h.depthTexture,0);let C1=X.__webglTexture,o1=l2(h),q=z?r.TEXTURE_CUBE_MAP_POSITIVE_X+F:r.TEXTURE_2D,j=h.depthTexture.format===x0?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(h.depthTexture.format===O5)x2(h)?V.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,j,q,C1,0,o1):r.framebufferTexture2D(r.FRAMEBUFFER,j,q,C1,0);else if(h.depthTexture.format===x0)x2(h)?V.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,j,q,C1,0,o1):r.framebufferTexture2D(r.FRAMEBUFFER,j,q,C1,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function r2(_){let h=i.get(_),F=_.isWebGLCubeRenderTarget===!0;if(h.__boundDepthTexture!==_.depthTexture){let z=_.depthTexture;if(h.__depthDisposeCallback&&h.__depthDisposeCallback(),z){let X=()=>{delete h.__boundDepthTexture,delete h.__depthDisposeCallback,z.removeEventListener("dispose",X)};z.addEventListener("dispose",X),h.__depthDisposeCallback=X}h.__boundDepthTexture=z}if(_.depthTexture&&!h.__autoAllocateDepthBuffer)if(F)for(let z=0;z<6;z++)W1(h.__webglFramebuffer[z],_,z);else{let z=_.texture.mipmaps;z&&z.length>0?W1(h.__webglFramebuffer[0],_,0):W1(h.__webglFramebuffer,_,0)}else if(F){h.__webglDepthbuffer=[];for(let z=0;z<6;z++)if(t.bindFramebuffer(r.FRAMEBUFFER,h.__webglFramebuffer[z]),h.__webglDepthbuffer[z]===void 0)h.__webglDepthbuffer[z]=r.createRenderbuffer(),u2(h.__webglDepthbuffer[z],_,!1);else{let X=_.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,C1=h.__webglDepthbuffer[z];r.bindRenderbuffer(r.RENDERBUFFER,C1),r.framebufferRenderbuffer(r.FRAMEBUFFER,X,r.RENDERBUFFER,C1)}}else{let z=_.texture.mipmaps;if(z&&z.length>0?t.bindFramebuffer(r.FRAMEBUFFER,h.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,h.__webglFramebuffer),h.__webglDepthbuffer===void 0)h.__webglDepthbuffer=r.createRenderbuffer(),u2(h.__webglDepthbuffer,_,!1);else{let X=_.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,C1=h.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,C1),r.framebufferRenderbuffer(r.FRAMEBUFFER,X,r.RENDERBUFFER,C1)}}t.bindFramebuffer(r.FRAMEBUFFER,null)}function K1(_,h,F){let z=i.get(_);h!==void 0&&O1(z.__webglFramebuffer,_,_.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),F!==void 0&&r2(_)}function X1(_){let h=_.texture,F=i.get(_),z=i.get(h);_.addEventListener("dispose",m);let X=_.textures,C1=_.isWebGLCubeRenderTarget===!0,o1=X.length>1;if(o1||(z.__webglTexture===void 0&&(z.__webglTexture=r.createTexture()),z.__version=h.version,H.memory.textures++),C1){F.__webglFramebuffer=[];for(let q=0;q<6;q++)if(h.mipmaps&&h.mipmaps.length>0){F.__webglFramebuffer[q]=[];for(let j=0;j<h.mipmaps.length;j++)F.__webglFramebuffer[q][j]=r.createFramebuffer()}else F.__webglFramebuffer[q]=r.createFramebuffer()}else{if(h.mipmaps&&h.mipmaps.length>0){F.__webglFramebuffer=[];for(let q=0;q<h.mipmaps.length;q++)F.__webglFramebuffer[q]=r.createFramebuffer()}else F.__webglFramebuffer=r.createFramebuffer();if(o1)for(let q=0,j=X.length;q<j;q++){let a1=i.get(X[q]);a1.__webglTexture===void 0&&(a1.__webglTexture=r.createTexture(),H.memory.textures++)}if(_.samples>0&&x2(_)===!1){F.__webglMultisampledFramebuffer=r.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let q=0;q<X.length;q++){let j=X[q];F.__webglColorRenderbuffer[q]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,F.__webglColorRenderbuffer[q]);let a1=n.convert(j.format,j.colorSpace),S1=n.convert(j.type),M1=f(j.internalFormat,a1,S1,j.normalized,j.colorSpace,_.isXRRenderTarget===!0),L1=l2(_);r.renderbufferStorageMultisample(r.RENDERBUFFER,L1,M1,_.width,_.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+q,r.RENDERBUFFER,F.__webglColorRenderbuffer[q])}r.bindRenderbuffer(r.RENDERBUFFER,null),_.depthBuffer&&(F.__webglDepthRenderbuffer=r.createRenderbuffer(),u2(F.__webglDepthRenderbuffer,_,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(C1){t.bindTexture(r.TEXTURE_CUBE_MAP,z.__webglTexture),z1(r.TEXTURE_CUBE_MAP,h);for(let q=0;q<6;q++)if(h.mipmaps&&h.mipmaps.length>0)for(let j=0;j<h.mipmaps.length;j++)O1(F.__webglFramebuffer[q][j],_,h,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+q,j);else O1(F.__webglFramebuffer[q],_,h,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);c(h)&&A(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(o1){for(let q=0,j=X.length;q<j;q++){let a1=X[q],S1=i.get(a1),M1=r.TEXTURE_2D;(_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)&&(M1=_.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(M1,S1.__webglTexture),z1(M1,a1),O1(F.__webglFramebuffer,_,a1,r.COLOR_ATTACHMENT0+q,M1,0),c(a1)&&A(M1)}t.unbindTexture()}else{let q=r.TEXTURE_2D;if((_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)&&(q=_.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(q,z.__webglTexture),z1(q,h),h.mipmaps&&h.mipmaps.length>0)for(let j=0;j<h.mipmaps.length;j++)O1(F.__webglFramebuffer[j],_,h,r.COLOR_ATTACHMENT0,q,j);else O1(F.__webglFramebuffer,_,h,r.COLOR_ATTACHMENT0,q,0);c(h)&&A(q),t.unbindTexture()}_.depthBuffer&&r2(_)}function f2(_){let h=_.textures;for(let F=0,z=h.length;F<z;F++){let X=h[F];if(c(X)){let C1=v(_),o1=i.get(X).__webglTexture;t.bindTexture(C1,o1),A(C1),t.unbindTexture()}}}let y2=[],T2=[];function k2(_){if(_.samples>0){if(x2(_)===!1){let h=_.textures,F=_.width,z=_.height,X=r.COLOR_BUFFER_BIT,C1=_.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,o1=i.get(_),q=h.length>1;if(q)for(let a1=0;a1<h.length;a1++)t.bindFramebuffer(r.FRAMEBUFFER,o1.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+a1,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,o1.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+a1,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,o1.__webglMultisampledFramebuffer);let j=_.texture.mipmaps;j&&j.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,o1.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,o1.__webglFramebuffer);for(let a1=0;a1<h.length;a1++){if(_.resolveDepthBuffer&&(_.depthBuffer&&(X|=r.DEPTH_BUFFER_BIT),_.stencilBuffer&&_.resolveStencilBuffer&&(X|=r.STENCIL_BUFFER_BIT)),q){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,o1.__webglColorRenderbuffer[a1]);let S1=i.get(h[a1]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,S1,0)}r.blitFramebuffer(0,0,F,z,0,0,F,z,X,r.NEAREST),o===!0&&(y2.length=0,T2.length=0,y2.push(r.COLOR_ATTACHMENT0+a1),_.depthBuffer&&_.resolveDepthBuffer===!1&&(y2.push(C1),T2.push(C1),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,T2)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,y2))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),q)for(let a1=0;a1<h.length;a1++){t.bindFramebuffer(r.FRAMEBUFFER,o1.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+a1,r.RENDERBUFFER,o1.__webglColorRenderbuffer[a1]);let S1=i.get(h[a1]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,o1.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+a1,r.TEXTURE_2D,S1,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,o1.__webglMultisampledFramebuffer)}else if(_.depthBuffer&&_.resolveDepthBuffer===!1&&o){let h=_.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[h])}}}function l2(_){return Math.min(C.maxSamples,_.samples)}function x2(_){let h=i.get(_);return _.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&h.__useRenderToTexture!==!1}function k(_){let h=H.render.frame;L.get(_)!==h&&(L.set(_,h),_.update())}function $2(_,h){let F=_.colorSpace,z=_.format,X=_.type;return _.isCompressedTexture===!0||_.isVideoTexture===!0||F!==K3&&F!==Q5&&($1.getTransfer(F)===J1?(z!==l5||X!==q2)&&b1("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):w1("WebGLTextures: Unsupported texture color space:",F)),h}function j1(_){return typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement?(a.width=_.naturalWidth||_.width,a.height=_.naturalHeight||_.height):typeof VideoFrame<"u"&&_ instanceof VideoFrame?(a.width=_.displayWidth,a.height=_.displayHeight):(a.width=_.width,a.height=_.height),a}this.allocateTextureUnit=P,this.resetTextureUnits=W,this.getTextureUnits=$,this.setTextureUnits=y,this.setTexture2D=D,this.setTexture2DArray=K,this.setTexture3D=r1,this.setTextureCube=H1,this.rebindTextures=K1,this.setupRenderTarget=X1,this.updateRenderTargetMipmap=f2,this.updateMultisampleRenderTarget=k2,this.setupDepthRenderbuffer=r2,this.setupFrameBufferTexture=O1,this.useMultisampledRTT=x2,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function ta(r,e){function t(i,C=Q5){let n,H=$1.getTransfer(C);if(i===q2)return r.UNSIGNED_BYTE;if(i===Y4)return r.UNSIGNED_SHORT_4_4_4_4;if(i===K4)return r.UNSIGNED_SHORT_5_5_5_1;if(i===q6)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===Y6)return r.UNSIGNED_INT_10F_11F_11F_REV;if(i===$6)return r.BYTE;if(i===X6)return r.SHORT;if(i===_3)return r.UNSIGNED_SHORT;if(i===q4)return r.INT;if(i===g5)return r.UNSIGNED_INT;if(i===M5)return r.FLOAT;if(i===P5)return r.HALF_FLOAT;if(i===K6)return r.ALPHA;if(i===Q6)return r.RGB;if(i===l5)return r.RGBA;if(i===O5)return r.DEPTH_COMPONENT;if(i===x0)return r.DEPTH_STENCIL;if(i===Q4)return r.RED;if(i===J4)return r.RED_INTEGER;if(i===v0)return r.RG;if(i===j4)return r.RG_INTEGER;if(i===e9)return r.RGBA_INTEGER;if(i===x7||i===v7||i===g7||i===S7)if(H===J1)if(n=e.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(i===x7)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===v7)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===g7)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===S7)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=e.get("WEBGL_compressed_texture_s3tc"),n!==null){if(i===x7)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===v7)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===g7)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===S7)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===t9||i===i9||i===r9||i===C9)if(n=e.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(i===t9)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===i9)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===r9)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===C9)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===n9||i===H9||i===V9||i===o9||i===a9||i===y7||i===L9)if(n=e.get("WEBGL_compressed_texture_etc"),n!==null){if(i===n9||i===H9)return H===J1?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(i===V9)return H===J1?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC;if(i===o9)return n.COMPRESSED_R11_EAC;if(i===a9)return n.COMPRESSED_SIGNED_R11_EAC;if(i===y7)return n.COMPRESSED_RG11_EAC;if(i===L9)return n.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===s9||i===M9||i===l9||i===d9||i===c9||i===p9||i===u9||i===h9||i===m9||i===A9||i===f9||i===x9||i===v9||i===g9)if(n=e.get("WEBGL_compressed_texture_astc"),n!==null){if(i===s9)return H===J1?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===M9)return H===J1?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===l9)return H===J1?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===d9)return H===J1?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===c9)return H===J1?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===p9)return H===J1?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===u9)return H===J1?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===h9)return H===J1?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===m9)return H===J1?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===A9)return H===J1?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===f9)return H===J1?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===x9)return H===J1?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===v9)return H===J1?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===g9)return H===J1?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===S9||i===y9||i===Z9)if(n=e.get("EXT_texture_compression_bptc"),n!==null){if(i===S9)return H===J1?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===y9)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Z9)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===_9||i===b9||i===Z7||i===w9)if(n=e.get("EXT_texture_compression_rgtc"),n!==null){if(i===_9)return n.COMPRESSED_RED_RGTC1_EXT;if(i===b9)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Z7)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===w9)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===b3?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:t}}var ia=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ra=`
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

}`,h8=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new a7(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new C5({vertexShader:ia,fragmentShader:ra,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new S2(new B0(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},m8=class extends f5{constructor(e,t){super();let i=this,C=null,n=1,H=null,V="local-floor",o=1,a=null,L=null,d=null,s=null,M=null,l=null,u=typeof XRWebGLBinding<"u",p=new h8,c={},A=t.getContextAttributes(),v=null,f=null,S=[],g=[],b=new v1,m=null,Z=new D2;Z.viewport=new o2;let w=new D2;w.viewport=new o2;let T=[Z,w],R=new G4,W=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let n1=S[Q];return n1===void 0&&(n1=new h3,S[Q]=n1),n1.getTargetRaySpace()},this.getControllerGrip=function(Q){let n1=S[Q];return n1===void 0&&(n1=new h3,S[Q]=n1),n1.getGripSpace()},this.getHand=function(Q){let n1=S[Q];return n1===void 0&&(n1=new h3,S[Q]=n1),n1.getHandSpace()};function y(Q){let n1=g.indexOf(Q.inputSource);if(n1===-1)return;let i1=S[n1];i1!==void 0&&(i1.update(Q.inputSource,Q.frame,a||H),i1.dispatchEvent({type:Q.type,data:Q.inputSource}))}function P(){C.removeEventListener("select",y),C.removeEventListener("selectstart",y),C.removeEventListener("selectend",y),C.removeEventListener("squeeze",y),C.removeEventListener("squeezestart",y),C.removeEventListener("squeezeend",y),C.removeEventListener("end",P),C.removeEventListener("inputsourceschange",I);for(let Q=0;Q<S.length;Q++){let n1=g[Q];n1!==null&&(g[Q]=null,S[Q].disconnect(n1))}W=null,$=null,p.reset();for(let Q in c)delete c[Q];e.setRenderTarget(v),M=null,s=null,d=null,C=null,f=null,z1.stop(),i.isPresenting=!1,e.setPixelRatio(m),e.setSize(b.width,b.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){n=Q,i.isPresenting===!0&&b1("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){V=Q,i.isPresenting===!0&&b1("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return a||H},this.setReferenceSpace=function(Q){a=Q},this.getBaseLayer=function(){return s!==null?s:M},this.getBinding=function(){return d===null&&u&&(d=new XRWebGLBinding(C,t)),d},this.getFrame=function(){return l},this.getSession=function(){return C},this.setSession=async function(Q){if(C=Q,C!==null){if(v=e.getRenderTarget(),C.addEventListener("select",y),C.addEventListener("selectstart",y),C.addEventListener("selectend",y),C.addEventListener("squeeze",y),C.addEventListener("squeezestart",y),C.addEventListener("squeezeend",y),C.addEventListener("end",P),C.addEventListener("inputsourceschange",I),A.xrCompatible!==!0&&await t.makeXRCompatible(),m=e.getPixelRatio(),e.getSize(b),u&&"createProjectionLayer"in XRWebGLBinding.prototype){let i1=null,T1=null,P1=null;A.depth&&(P1=A.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,i1=A.stencil?x0:O5,T1=A.stencil?b3:g5);let O1={colorFormat:t.RGBA8,depthFormat:P1,scaleFactor:n};d=this.getBinding(),s=d.createProjectionLayer(O1),C.updateRenderState({layers:[s]}),e.setPixelRatio(1),e.setSize(s.textureWidth,s.textureHeight,!1),f=new i5(s.textureWidth,s.textureHeight,{format:l5,type:q2,depthTexture:new K5(s.textureWidth,s.textureHeight,T1,void 0,void 0,void 0,void 0,void 0,void 0,i1),stencilBuffer:A.stencil,colorSpace:e.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:s.ignoreDepthValues===!1,resolveStencilBuffer:s.ignoreDepthValues===!1})}else{let i1={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:n};M=new XRWebGLLayer(C,t,i1),C.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),f=new i5(M.framebufferWidth,M.framebufferHeight,{format:l5,type:q2,colorSpace:e.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1})}f.isXRRenderTarget=!0,this.setFoveation(o),a=null,H=await C.requestReferenceSpace(V),z1.setContext(C),z1.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(C!==null)return C.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function I(Q){for(let n1=0;n1<Q.removed.length;n1++){let i1=Q.removed[n1],T1=g.indexOf(i1);T1>=0&&(g[T1]=null,S[T1].disconnect(i1))}for(let n1=0;n1<Q.added.length;n1++){let i1=Q.added[n1],T1=g.indexOf(i1);if(T1===-1){for(let O1=0;O1<S.length;O1++)if(O1>=g.length){g.push(i1),T1=O1;break}else if(g[O1]===null){g[O1]=i1,T1=O1;break}if(T1===-1)break}let P1=S[T1];P1&&P1.connect(i1)}}let D=new O,K=new O;function r1(Q,n1,i1){D.setFromMatrixPosition(n1.matrixWorld),K.setFromMatrixPosition(i1.matrixWorld);let T1=D.distanceTo(K),P1=n1.projectionMatrix.elements,O1=i1.projectionMatrix.elements,u2=P1[14]/(P1[10]-1),W1=P1[14]/(P1[10]+1),r2=(P1[9]+1)/P1[5],K1=(P1[9]-1)/P1[5],X1=(P1[8]-1)/P1[0],f2=(O1[8]+1)/O1[0],y2=u2*X1,T2=u2*f2,k2=T1/(-X1+f2),l2=k2*-X1;if(n1.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(l2),Q.translateZ(k2),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),P1[10]===-1)Q.projectionMatrix.copy(n1.projectionMatrix),Q.projectionMatrixInverse.copy(n1.projectionMatrixInverse);else{let x2=u2+k2,k=W1+k2,$2=y2-l2,j1=T2+(T1-l2),_=r2*W1/k*x2,h=K1*W1/k*x2;Q.projectionMatrix.makePerspective($2,j1,_,h,x2,k),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function H1(Q,n1){n1===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(n1.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(C===null)return;let n1=Q.near,i1=Q.far;p.texture!==null&&(p.depthNear>0&&(n1=p.depthNear),p.depthFar>0&&(i1=p.depthFar)),R.near=w.near=Z.near=n1,R.far=w.far=Z.far=i1,(W!==R.near||$!==R.far)&&(C.updateRenderState({depthNear:R.near,depthFar:R.far}),W=R.near,$=R.far),R.layers.mask=Q.layers.mask|6,Z.layers.mask=R.layers.mask&-5,w.layers.mask=R.layers.mask&-3;let T1=Q.parent,P1=R.cameras;H1(R,T1);for(let O1=0;O1<P1.length;O1++)H1(P1[O1],T1);P1.length===2?r1(R,Z,w):R.projectionMatrix.copy(Z.projectionMatrix),u1(Q,R,T1)};function u1(Q,n1,i1){i1===null?Q.matrix.copy(n1.matrixWorld):(Q.matrix.copy(i1.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(n1.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(n1.projectionMatrix),Q.projectionMatrixInverse.copy(n1.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=c3*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(s===null&&M===null))return o},this.setFoveation=function(Q){o=Q,s!==null&&(s.fixedFoveation=Q),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=Q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(R)},this.getCameraTexture=function(Q){return c[Q]};let F1=null;function Q1(Q,n1){if(L=n1.getViewerPose(a||H),l=n1,L!==null){let i1=L.views;M!==null&&(e.setRenderTargetFramebuffer(f,M.framebuffer),e.setRenderTarget(f));let T1=!1;i1.length!==R.cameras.length&&(R.cameras.length=0,T1=!0);for(let W1=0;W1<i1.length;W1++){let r2=i1[W1],K1=null;if(M!==null)K1=M.getViewport(r2);else{let f2=d.getViewSubImage(s,r2);K1=f2.viewport,W1===0&&(e.setRenderTargetTextures(f,f2.colorTexture,f2.depthStencilTexture),e.setRenderTarget(f))}let X1=T[W1];X1===void 0&&(X1=new D2,X1.layers.enable(W1),X1.viewport=new o2,T[W1]=X1),X1.matrix.fromArray(r2.transform.matrix),X1.matrix.decompose(X1.position,X1.quaternion,X1.scale),X1.projectionMatrix.fromArray(r2.projectionMatrix),X1.projectionMatrixInverse.copy(X1.projectionMatrix).invert(),X1.viewport.set(K1.x,K1.y,K1.width,K1.height),W1===0&&(R.matrix.copy(X1.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),T1===!0&&R.cameras.push(X1)}let P1=C.enabledFeatures;if(P1&&P1.includes("depth-sensing")&&C.depthUsage=="gpu-optimized"&&u){d=i.getBinding();let W1=d.getDepthInformation(i1[0]);W1&&W1.isValid&&W1.texture&&p.init(W1,C.renderState)}if(P1&&P1.includes("camera-access")&&u){e.state.unbindTexture(),d=i.getBinding();for(let W1=0;W1<i1.length;W1++){let r2=i1[W1].camera;if(r2){let K1=c[r2];K1||(K1=new a7,c[r2]=K1);let X1=d.getCameraImage(r2);K1.sourceTexture=X1}}}}for(let i1=0;i1<S.length;i1++){let T1=g[i1],P1=S[i1];T1!==null&&P1!==void 0&&P1.update(T1,n1,a||H)}F1&&F1(Q,n1),n1.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:n1}),l=null}let z1=new kt;z1.setAnimationLoop(Q1),this.setAnimationLoop=function(Q){F1=Q},this.dispose=function(){}}},Ca=new Y1,Ut=new k1;Ut.set(-1,0,0,0,1,0,0,0,1);function na(r,e){function t(p,c){p.matrixAutoUpdate===!0&&p.updateMatrix(),c.value.copy(p.matrix)}function i(p,c){c.color.getRGB(p.fogColor.value,t8(r)),c.isFog?(p.fogNear.value=c.near,p.fogFar.value=c.far):c.isFogExp2&&(p.fogDensity.value=c.density)}function C(p,c,A,v,f){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?n(p,c):c.isMeshLambertMaterial?(n(p,c),c.envMap&&(p.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(n(p,c),d(p,c)):c.isMeshPhongMaterial?(n(p,c),L(p,c),c.envMap&&(p.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(n(p,c),s(p,c),c.isMeshPhysicalMaterial&&M(p,c,f)):c.isMeshMatcapMaterial?(n(p,c),l(p,c)):c.isMeshDepthMaterial?n(p,c):c.isMeshDistanceMaterial?(n(p,c),u(p,c)):c.isMeshNormalMaterial?n(p,c):c.isLineBasicMaterial?(H(p,c),c.isLineDashedMaterial&&V(p,c)):c.isPointsMaterial?o(p,c,A,v):c.isSpriteMaterial?a(p,c):c.isShadowMaterial?(p.color.value.copy(c.color),p.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}function n(p,c){p.opacity.value=c.opacity,c.color&&p.diffuse.value.copy(c.color),c.emissive&&p.emissive.value.copy(c.emissive).multiplyScalar(c.emissiveIntensity),c.map&&(p.map.value=c.map,t(c.map,p.mapTransform)),c.alphaMap&&(p.alphaMap.value=c.alphaMap,t(c.alphaMap,p.alphaMapTransform)),c.bumpMap&&(p.bumpMap.value=c.bumpMap,t(c.bumpMap,p.bumpMapTransform),p.bumpScale.value=c.bumpScale,c.side===W2&&(p.bumpScale.value*=-1)),c.normalMap&&(p.normalMap.value=c.normalMap,t(c.normalMap,p.normalMapTransform),p.normalScale.value.copy(c.normalScale),c.side===W2&&p.normalScale.value.negate()),c.displacementMap&&(p.displacementMap.value=c.displacementMap,t(c.displacementMap,p.displacementMapTransform),p.displacementScale.value=c.displacementScale,p.displacementBias.value=c.displacementBias),c.emissiveMap&&(p.emissiveMap.value=c.emissiveMap,t(c.emissiveMap,p.emissiveMapTransform)),c.specularMap&&(p.specularMap.value=c.specularMap,t(c.specularMap,p.specularMapTransform)),c.alphaTest>0&&(p.alphaTest.value=c.alphaTest);let A=e.get(c),v=A.envMap,f=A.envMapRotation;v&&(p.envMap.value=v,p.envMapRotation.value.setFromMatrix4(Ca.makeRotationFromEuler(f)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Ut),p.reflectivity.value=c.reflectivity,p.ior.value=c.ior,p.refractionRatio.value=c.refractionRatio),c.lightMap&&(p.lightMap.value=c.lightMap,p.lightMapIntensity.value=c.lightMapIntensity,t(c.lightMap,p.lightMapTransform)),c.aoMap&&(p.aoMap.value=c.aoMap,p.aoMapIntensity.value=c.aoMapIntensity,t(c.aoMap,p.aoMapTransform))}function H(p,c){p.diffuse.value.copy(c.color),p.opacity.value=c.opacity,c.map&&(p.map.value=c.map,t(c.map,p.mapTransform))}function V(p,c){p.dashSize.value=c.dashSize,p.totalSize.value=c.dashSize+c.gapSize,p.scale.value=c.scale}function o(p,c,A,v){p.diffuse.value.copy(c.color),p.opacity.value=c.opacity,p.size.value=c.size*A,p.scale.value=v*.5,c.map&&(p.map.value=c.map,t(c.map,p.uvTransform)),c.alphaMap&&(p.alphaMap.value=c.alphaMap,t(c.alphaMap,p.alphaMapTransform)),c.alphaTest>0&&(p.alphaTest.value=c.alphaTest)}function a(p,c){p.diffuse.value.copy(c.color),p.opacity.value=c.opacity,p.rotation.value=c.rotation,c.map&&(p.map.value=c.map,t(c.map,p.mapTransform)),c.alphaMap&&(p.alphaMap.value=c.alphaMap,t(c.alphaMap,p.alphaMapTransform)),c.alphaTest>0&&(p.alphaTest.value=c.alphaTest)}function L(p,c){p.specular.value.copy(c.specular),p.shininess.value=Math.max(c.shininess,1e-4)}function d(p,c){c.gradientMap&&(p.gradientMap.value=c.gradientMap)}function s(p,c){p.metalness.value=c.metalness,c.metalnessMap&&(p.metalnessMap.value=c.metalnessMap,t(c.metalnessMap,p.metalnessMapTransform)),p.roughness.value=c.roughness,c.roughnessMap&&(p.roughnessMap.value=c.roughnessMap,t(c.roughnessMap,p.roughnessMapTransform)),c.envMap&&(p.envMapIntensity.value=c.envMapIntensity)}function M(p,c,A){p.ior.value=c.ior,c.sheen>0&&(p.sheenColor.value.copy(c.sheenColor).multiplyScalar(c.sheen),p.sheenRoughness.value=c.sheenRoughness,c.sheenColorMap&&(p.sheenColorMap.value=c.sheenColorMap,t(c.sheenColorMap,p.sheenColorMapTransform)),c.sheenRoughnessMap&&(p.sheenRoughnessMap.value=c.sheenRoughnessMap,t(c.sheenRoughnessMap,p.sheenRoughnessMapTransform))),c.clearcoat>0&&(p.clearcoat.value=c.clearcoat,p.clearcoatRoughness.value=c.clearcoatRoughness,c.clearcoatMap&&(p.clearcoatMap.value=c.clearcoatMap,t(c.clearcoatMap,p.clearcoatMapTransform)),c.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=c.clearcoatRoughnessMap,t(c.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),c.clearcoatNormalMap&&(p.clearcoatNormalMap.value=c.clearcoatNormalMap,t(c.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(c.clearcoatNormalScale),c.side===W2&&p.clearcoatNormalScale.value.negate())),c.dispersion>0&&(p.dispersion.value=c.dispersion),c.iridescence>0&&(p.iridescence.value=c.iridescence,p.iridescenceIOR.value=c.iridescenceIOR,p.iridescenceThicknessMinimum.value=c.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=c.iridescenceThicknessRange[1],c.iridescenceMap&&(p.iridescenceMap.value=c.iridescenceMap,t(c.iridescenceMap,p.iridescenceMapTransform)),c.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=c.iridescenceThicknessMap,t(c.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),c.transmission>0&&(p.transmission.value=c.transmission,p.transmissionSamplerMap.value=A.texture,p.transmissionSamplerSize.value.set(A.width,A.height),c.transmissionMap&&(p.transmissionMap.value=c.transmissionMap,t(c.transmissionMap,p.transmissionMapTransform)),p.thickness.value=c.thickness,c.thicknessMap&&(p.thicknessMap.value=c.thicknessMap,t(c.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=c.attenuationDistance,p.attenuationColor.value.copy(c.attenuationColor)),c.anisotropy>0&&(p.anisotropyVector.value.set(c.anisotropy*Math.cos(c.anisotropyRotation),c.anisotropy*Math.sin(c.anisotropyRotation)),c.anisotropyMap&&(p.anisotropyMap.value=c.anisotropyMap,t(c.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=c.specularIntensity,p.specularColor.value.copy(c.specularColor),c.specularColorMap&&(p.specularColorMap.value=c.specularColorMap,t(c.specularColorMap,p.specularColorMapTransform)),c.specularIntensityMap&&(p.specularIntensityMap.value=c.specularIntensityMap,t(c.specularIntensityMap,p.specularIntensityMapTransform))}function l(p,c){c.matcap&&(p.matcap.value=c.matcap)}function u(p,c){let A=e.get(c).light;p.referencePosition.value.setFromMatrixPosition(A.matrixWorld),p.nearDistance.value=A.shadow.camera.near,p.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:C}}function Ha(r,e,t,i){let C={},n={},H=[],V=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function o(f,S){let g=S.program;i.uniformBlockBinding(f,g)}function a(f,S){let g=C[f.id];g===void 0&&(p(f),g=L(f),C[f.id]=g,f.addEventListener("dispose",A));let b=S.program;i.updateUBOMapping(f,b);let m=e.render.frame;n[f.id]!==m&&(s(f),n[f.id]=m)}function L(f){let S=d();f.__bindingPointIndex=S;let g=r.createBuffer(),b=f.__size,m=f.usage;return r.bindBuffer(r.UNIFORM_BUFFER,g),r.bufferData(r.UNIFORM_BUFFER,b,m),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,S,g),g}function d(){for(let f=0;f<V;f++)if(H.indexOf(f)===-1)return H.push(f),f;return w1("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function s(f){let S=C[f.id],g=f.uniforms,b=f.__cache;r.bindBuffer(r.UNIFORM_BUFFER,S);for(let m=0,Z=g.length;m<Z;m++){let w=g[m];if(Array.isArray(w))for(let T=0,R=w.length;T<R;T++)M(w[T],m,T,b);else M(w,m,0,b)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function M(f,S,g,b){if(u(f,S,g,b)===!0){let m=f.__offset,Z=f.value;if(Array.isArray(Z)){let w=0;for(let T=0;T<Z.length;T++){let R=Z[T],W=c(R);l(R,f.__data,w),typeof R!="number"&&typeof R!="boolean"&&!R.isMatrix3&&!ArrayBuffer.isView(R)&&(w+=W.storage/Float32Array.BYTES_PER_ELEMENT)}}else l(Z,f.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,m,f.__data)}}function l(f,S,g){typeof f=="number"||typeof f=="boolean"?S[0]=f:f.isMatrix3?(S[0]=f.elements[0],S[1]=f.elements[1],S[2]=f.elements[2],S[3]=0,S[4]=f.elements[3],S[5]=f.elements[4],S[6]=f.elements[5],S[7]=0,S[8]=f.elements[6],S[9]=f.elements[7],S[10]=f.elements[8],S[11]=0):ArrayBuffer.isView(f)?S.set(new f.constructor(f.buffer,f.byteOffset,S.length)):f.toArray(S,g)}function u(f,S,g,b){let m=f.value,Z=S+"_"+g;if(b[Z]===void 0)return typeof m=="number"||typeof m=="boolean"?b[Z]=m:ArrayBuffer.isView(m)?b[Z]=m.slice():b[Z]=m.clone(),!0;{let w=b[Z];if(typeof m=="number"||typeof m=="boolean"){if(w!==m)return b[Z]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(w.equals(m)===!1)return w.copy(m),!0}}return!1}function p(f){let S=f.uniforms,g=0,b=16;for(let Z=0,w=S.length;Z<w;Z++){let T=Array.isArray(S[Z])?S[Z]:[S[Z]];for(let R=0,W=T.length;R<W;R++){let $=T[R],y=Array.isArray($.value)?$.value:[$.value];for(let P=0,I=y.length;P<I;P++){let D=y[P],K=c(D),r1=g%b,H1=r1%K.boundary,u1=r1+H1;g+=H1,u1!==0&&b-u1<K.storage&&(g+=b-u1),$.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),$.__offset=g,g+=K.storage}}}let m=g%b;return m>0&&(g+=b-m),f.__size=g,f.__cache={},this}function c(f){let S={boundary:0,storage:0};return typeof f=="number"||typeof f=="boolean"?(S.boundary=4,S.storage=4):f.isVector2?(S.boundary=8,S.storage=8):f.isVector3||f.isColor?(S.boundary=16,S.storage=12):f.isVector4?(S.boundary=16,S.storage=16):f.isMatrix3?(S.boundary=48,S.storage=48):f.isMatrix4?(S.boundary=64,S.storage=64):f.isTexture?b1("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(f)?(S.boundary=16,S.storage=f.byteLength):b1("WebGLRenderer: Unsupported uniform value type.",f),S}function A(f){let S=f.target;S.removeEventListener("dispose",A);let g=H.indexOf(S.__bindingPointIndex);H.splice(g,1),r.deleteBuffer(C[S.id]),delete C[S.id],delete n[S.id]}function v(){for(let f in C)r.deleteBuffer(C[f]);H=[],C={},n={}}return{bind:o,update:a,dispose:v}}var Va=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),k5=null;function oa(){return k5===null&&(k5=new n7(Va,16,16,v0,P5),k5.name="DFG_LUT",k5.minFilter=Z2,k5.magFilter=Z2,k5.wrapS=T5,k5.wrapT=T5,k5.generateMipmaps=!1,k5.needsUpdate=!0),k5}var I9=class{constructor(e={}){let{canvas:t=Ht(),context:i=null,depth:C=!0,stencil:n=!1,alpha:H=!1,antialias:V=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:a=!1,powerPreference:L="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:s=!1,outputBufferType:M=q2}=e;this.isWebGLRenderer=!0;let l;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");l=i.getContextAttributes().alpha}else l=H;let u=M,p=new Set([e9,j4,J4]),c=new Set([q2,g5,_3,b3,Y4,K4]),A=new Uint32Array(4),v=new Int32Array(4),f=new O,S=null,g=null,b=[],m=[],Z=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=v5,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,T=!1,R=null,W=null,$=null,y=null;this._outputColorSpace=z2;let P=0,I=0,D=null,K=-1,r1=null,H1=new o2,u1=new o2,F1=null,Q1=new R1(0),z1=0,Q=t.width,n1=t.height,i1=1,T1=null,P1=null,O1=new o2(0,0,Q,n1),u2=new o2(0,0,Q,n1),W1=!1,r2=new x3,K1=!1,X1=!1,f2=new Y1,y2=new O,T2=new o2,k2={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},l2=!1;function x2(){return D===null?i1:1}let k=i;function $2(x,B){return t.getContext(x,B)}try{let x={alpha:!0,depth:C,stencil:n,antialias:V,premultipliedAlpha:o,preserveDrawingBuffer:a,powerPreference:L,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"185"}`),t.addEventListener("webglcontextlost",d2,!1),t.addEventListener("webglcontextrestored",H2,!1),t.addEventListener("webglcontextcreationerror",Z5,!1),k===null){let B="webgl2";if(k=$2(B,x),k===null)throw $2(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}}catch(x){throw w1("WebGLRenderer: "+x.message),x}let j1,_,h,F,z,X,C1,o1,q,j,a1,S1,M1,L1,_1,E1,B1,E,V1,J,s1,p1,t1;function g1(){j1=new dV(k),j1.init(),s1=new ta(k,j1),_=new HV(k,j1,e,s1),h=new jo(k,j1),_.reversedDepthBuffer&&s&&h.buffers.depth.setReversed(!0),W=k.createFramebuffer(),$=k.createFramebuffer(),y=k.createFramebuffer(),F=new uV(k),z=new Fo,X=new ea(k,j1,h,z,_,s1,F),C1=new lV(w),o1=new AC(k),p1=new CV(k,o1),q=new cV(k,o1,F,p1),j=new mV(k,q,o1,p1,F),E=new hV(k,_,X),_1=new VV(z),a1=new Io(w,C1,j1,_,p1,_1),S1=new na(w,z),M1=new No,L1=new Xo(j1),B1=new rV(w,C1,h,j,l,o),E1=new Jo(w,j,_),t1=new Ha(k,F,_,h),V1=new nV(k,j1,F),J=new pV(k,j1,F),F.programs=a1.programs,w.capabilities=_,w.extensions=j1,w.properties=z,w.renderLists=M1,w.shadowMap=E1,w.state=h,w.info=F}g1(),u!==q2&&(Z=new fV(u,t.width,t.height,V,C,n));let f1=new m8(w,k);this.xr=f1,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let x=j1.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){let x=j1.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return i1},this.setPixelRatio=function(x){x!==void 0&&(i1=x,this.setSize(Q,n1,!1))},this.getSize=function(x){return x.set(Q,n1)},this.setSize=function(x,B,G=!0){if(f1.isPresenting){b1("WebGLRenderer: Can't change size while VR device is presenting.");return}Q=x,n1=B,t.width=Math.floor(x*i1),t.height=Math.floor(B*i1),G===!0&&(t.style.width=x+"px",t.style.height=B+"px"),Z!==null&&Z.setSize(t.width,t.height),this.setViewport(0,0,x,B)},this.getDrawingBufferSize=function(x){return x.set(Q*i1,n1*i1).floor()},this.setDrawingBufferSize=function(x,B,G){Q=x,n1=B,i1=G,t.width=Math.floor(x*G),t.height=Math.floor(B*G),this.setViewport(0,0,x,B)},this.setEffects=function(x){if(u===q2){w1("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(x){for(let B=0;B<x.length;B++)if(x[B].isOutputPass===!0){b1("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}Z.setEffects(x||[])},this.getCurrentViewport=function(x){return x.copy(H1)},this.getViewport=function(x){return x.copy(O1)},this.setViewport=function(x,B,G,N){x.isVector4?O1.set(x.x,x.y,x.z,x.w):O1.set(x,B,G,N),h.viewport(H1.copy(O1).multiplyScalar(i1).round())},this.getScissor=function(x){return x.copy(u2)},this.setScissor=function(x,B,G,N){x.isVector4?u2.set(x.x,x.y,x.z,x.w):u2.set(x,B,G,N),h.scissor(u1.copy(u2).multiplyScalar(i1).round())},this.getScissorTest=function(){return W1},this.setScissorTest=function(x){h.setScissorTest(W1=x)},this.setOpaqueSort=function(x){T1=x},this.setTransparentSort=function(x){P1=x},this.getClearColor=function(x){return x.copy(B1.getClearColor())},this.setClearColor=function(){B1.setClearColor(...arguments)},this.getClearAlpha=function(){return B1.getClearAlpha()},this.setClearAlpha=function(){B1.setClearAlpha(...arguments)},this.clear=function(x=!0,B=!0,G=!0){let N=0;if(x){let U=!1;if(D!==null){let c1=D.texture.format;U=p.has(c1)}if(U){let c1=D.texture.type,A1=c.has(c1),d1=B1.getClearColor(),x1=B1.getClearAlpha(),y1=d1.r,I1=d1.g,N1=d1.b;A1?(A[0]=y1,A[1]=I1,A[2]=N1,A[3]=x1,k.clearBufferuiv(k.COLOR,0,A)):(v[0]=y1,v[1]=I1,v[2]=N1,v[3]=x1,k.clearBufferiv(k.COLOR,0,v))}else N|=k.COLOR_BUFFER_BIT}B&&(N|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),G&&(N|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N!==0&&k.clear(N)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(x){x.setRenderer(this),R=x},this.dispose=function(){t.removeEventListener("webglcontextlost",d2,!1),t.removeEventListener("webglcontextrestored",H2,!1),t.removeEventListener("webglcontextcreationerror",Z5,!1),B1.dispose(),M1.dispose(),L1.dispose(),z.dispose(),C1.dispose(),j.dispose(),p1.dispose(),t1.dispose(),a1.dispose(),f1.dispose(),f1.removeEventListener("sessionstart",W8),f1.removeEventListener("sessionend",$8),Z0.stop()};function d2(x){x.preventDefault(),j3("WebGLRenderer: Context Lost."),T=!0}function H2(){j3("WebGLRenderer: Context Restored."),T=!1;let x=F.autoReset,B=E1.enabled,G=E1.autoUpdate,N=E1.needsUpdate,U=E1.type;g1(),F.autoReset=x,E1.enabled=B,E1.autoUpdate=G,E1.needsUpdate=N,E1.type=U}function Z5(x){w1("WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function _5(x){let B=x.target;B.removeEventListener("dispose",_5),dr(B)}function dr(x){cr(x),z.remove(x)}function cr(x){let B=z.get(x).programs;B!==void 0&&(B.forEach(function(G){a1.releaseProgram(G)}),x.isShaderMaterial&&a1.releaseShaderCache(x))}this.renderBufferDirect=function(x,B,G,N,U,c1){B===null&&(B=k2);let A1=U.isMesh&&U.matrixWorld.determinantAffine()<0,d1=hr(x,B,G,N,U);h.setMaterial(N,A1);let x1=G.index,y1=1;if(N.wireframe===!0){if(x1=q.getWireframeAttribute(G),x1===void 0)return;y1=2}let I1=G.drawRange,N1=G.attributes.position,Z1=I1.start*y1,t2=(I1.start+I1.count)*y1;c1!==null&&(Z1=Math.max(Z1,c1.start*y1),t2=Math.min(t2,(c1.start+c1.count)*y1)),x1!==null?(Z1=Math.max(Z1,0),t2=Math.min(t2,x1.count)):N1!=null&&(Z1=Math.max(Z1,0),t2=Math.min(t2,N1.count));let h2=t2-Z1;if(h2<0||h2===1/0)return;p1.setup(U,N,d1,G,x1);let c2,C2=V1;if(x1!==null&&(c2=o1.get(x1),C2=J,C2.setIndex(c2)),U.isMesh)N.wireframe===!0?(h.setLineWidth(N.wireframeLinewidth*x2()),C2.setMode(k.LINES)):C2.setMode(k.TRIANGLES);else if(U.isLine){let B2=N.linewidth;B2===void 0&&(B2=1),h.setLineWidth(B2*x2()),U.isLineSegments?C2.setMode(k.LINES):U.isLineLoop?C2.setMode(k.LINE_LOOP):C2.setMode(k.LINE_STRIP)}else U.isPoints?C2.setMode(k.POINTS):U.isSprite&&C2.setMode(k.TRIANGLES);if(U.isBatchedMesh)if(j1.get("WEBGL_multi_draw"))C2.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let B2=U._multiDrawStarts,m1=U._multiDrawCounts,J2=U._multiDrawCount,q1=x1?o1.get(x1).bytesPerElement:1,V5=z.get(N).currentProgram.getUniforms();for(let b5=0;b5<J2;b5++)V5.setValue(k,"_gl_DrawID",b5),C2.render(B2[b5]/q1,m1[b5])}else if(U.isInstancedMesh)C2.renderInstances(Z1,h2,U.count);else if(G.isInstancedBufferGeometry){let B2=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,m1=Math.min(G.instanceCount,B2);C2.renderInstances(Z1,h2,m1)}else C2.render(Z1,h2)};function G8(x,B,G){x.transparent===!0&&x.side===s5&&x.forceSinglePass===!1?(x.side=W2,x.needsUpdate=!0,F7(x,B,G),x.side=$5,x.needsUpdate=!0,F7(x,B,G),x.side=s5):F7(x,B,G)}this.compile=function(x,B,G=null){G===null&&(G=x),g=L1.get(G),g.init(B),m.push(g),G.traverseVisible(function(U){U.isLight&&U.layers.test(B.layers)&&(g.pushLight(U),U.castShadow&&g.pushShadow(U))}),x!==G&&x.traverseVisible(function(U){U.isLight&&U.layers.test(B.layers)&&(g.pushLight(U),U.castShadow&&g.pushShadow(U))}),g.setupLights();let N=new Set;return x.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let c1=U.material;if(c1)if(Array.isArray(c1))for(let A1=0;A1<c1.length;A1++){let d1=c1[A1];G8(d1,G,U),N.add(d1)}else G8(c1,G,U),N.add(c1)}),g=m.pop(),N},this.compileAsync=function(x,B,G=null){let N=this.compile(x,B,G);return new Promise(U=>{function c1(){if(N.forEach(function(A1){z.get(A1).currentProgram.isReady()&&N.delete(A1)}),N.size===0){U(x);return}setTimeout(c1,10)}j1.get("KHR_parallel_shader_compile")!==null?c1():setTimeout(c1,10)})};let j9=null;function pr(x){j9&&j9(x)}function W8(){Z0.stop()}function $8(){Z0.start()}let Z0=new kt;Z0.setAnimationLoop(pr),typeof self<"u"&&Z0.setContext(self),this.setAnimationLoop=function(x){j9=x,f1.setAnimationLoop(x),x===null?Z0.stop():Z0.start()},f1.addEventListener("sessionstart",W8),f1.addEventListener("sessionend",$8),this.render=function(x,B){if(B!==void 0&&B.isCamera!==!0){w1("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;R!==null&&R.renderStart(x,B);let G=f1.enabled===!0&&f1.isPresenting===!0,N=Z!==null&&(D===null||G)&&Z.begin(w,D);if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),f1.enabled===!0&&f1.isPresenting===!0&&(Z===null||Z.isCompositing()===!1)&&(f1.cameraAutoUpdate===!0&&f1.updateCamera(B),B=f1.getCamera()),x.isScene===!0&&x.onBeforeRender(w,x,B,D),g=L1.get(x,m.length),g.init(B),g.state.textureUnits=X.getTextureUnits(),m.push(g),f2.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),r2.setFromProjectionMatrix(f2,A5,B.reversedDepth),X1=this.localClippingEnabled,K1=_1.init(this.clippingPlanes,X1),S=M1.get(x,b.length),S.init(),b.push(S),f1.enabled===!0&&f1.isPresenting===!0){let A1=w.xr.getDepthSensingMesh();A1!==null&&e6(A1,B,-1/0,w.sortObjects)}e6(x,B,0,w.sortObjects),S.finish(),w.sortObjects===!0&&S.sort(T1,P1,B.reversedDepth),l2=f1.enabled===!1||f1.isPresenting===!1||f1.hasDepthSensing()===!1,l2&&B1.addToRenderList(S,x),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),K1===!0&&_1.beginShadows();let U=g.state.shadowsArray;if(E1.render(U,x,B),K1===!0&&_1.endShadows(),(N&&Z.hasRenderPass())===!1){let A1=S.opaque,d1=S.transmissive;if(g.setupLights(),B.isArrayCamera){let x1=B.cameras;if(d1.length>0)for(let y1=0,I1=x1.length;y1<I1;y1++){let N1=x1[y1];q8(A1,d1,x,N1)}l2&&B1.render(x);for(let y1=0,I1=x1.length;y1<I1;y1++){let N1=x1[y1];X8(S,x,N1,N1.viewport)}}else d1.length>0&&q8(A1,d1,x,B),l2&&B1.render(x),X8(S,x,B)}D!==null&&I===0&&(X.updateMultisampleRenderTarget(D),X.updateRenderTargetMipmap(D)),N&&Z.end(w),x.isScene===!0&&x.onAfterRender(w,x,B),p1.resetDefaultState(),K=-1,r1=null,m.pop(),m.length>0?(g=m[m.length-1],X.setTextureUnits(g.state.textureUnits),K1===!0&&_1.setGlobalState(w.clippingPlanes,g.state.camera)):g=null,b.pop(),b.length>0?S=b[b.length-1]:S=null,R!==null&&R.renderEnd()};function e6(x,B,G,N){if(x.visible===!1)return;if(x.layers.test(B.layers)){if(x.isGroup)G=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(B);else if(x.isLightProbeGrid)g.pushLightProbeGrid(x);else if(x.isLight)g.pushLight(x),x.castShadow&&g.pushShadow(x);else if(x.isSprite){if(!x.frustumCulled||r2.intersectsSprite(x)){N&&T2.setFromMatrixPosition(x.matrixWorld).applyMatrix4(f2);let A1=j.update(x),d1=x.material;d1.visible&&S.push(x,A1,d1,G,T2.z,null)}}else if((x.isMesh||x.isLine||x.isPoints)&&(!x.frustumCulled||r2.intersectsObject(x))){let A1=j.update(x),d1=x.material;if(N&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),T2.copy(x.boundingSphere.center)):(A1.boundingSphere===null&&A1.computeBoundingSphere(),T2.copy(A1.boundingSphere.center)),T2.applyMatrix4(x.matrixWorld).applyMatrix4(f2)),Array.isArray(d1)){let x1=A1.groups;for(let y1=0,I1=x1.length;y1<I1;y1++){let N1=x1[y1],Z1=d1[N1.materialIndex];Z1&&Z1.visible&&S.push(x,A1,Z1,G,T2.z,N1)}}else d1.visible&&S.push(x,A1,d1,G,T2.z,null)}}let c1=x.children;for(let A1=0,d1=c1.length;A1<d1;A1++)e6(c1[A1],B,G,N)}function X8(x,B,G,N){let{opaque:U,transmissive:c1,transparent:A1}=x;g.setupLightsView(G),K1===!0&&_1.setGlobalState(w.clippingPlanes,G),N&&h.viewport(H1.copy(N)),U.length>0&&I7(U,B,G),c1.length>0&&I7(c1,B,G),A1.length>0&&I7(A1,B,G),h.buffers.depth.setTest(!0),h.buffers.depth.setMask(!0),h.buffers.color.setMask(!0),h.setPolygonOffset(!1)}function q8(x,B,G,N){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;if(g.state.transmissionRenderTarget[N.id]===void 0){let Z1=j1.has("EXT_color_buffer_half_float")||j1.has("EXT_color_buffer_float");g.state.transmissionRenderTarget[N.id]=new i5(1,1,{generateMipmaps:!0,type:Z1?P5:q2,minFilter:f0,samples:Math.max(4,_.samples),stencilBuffer:n,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$1.workingColorSpace})}let c1=g.state.transmissionRenderTarget[N.id],A1=N.viewport||H1;c1.setSize(A1.z*w.transmissionResolutionScale,A1.w*w.transmissionResolutionScale);let d1=w.getRenderTarget(),x1=w.getActiveCubeFace(),y1=w.getActiveMipmapLevel();w.setRenderTarget(c1),w.getClearColor(Q1),z1=w.getClearAlpha(),z1<1&&w.setClearColor(16777215,.5),w.clear(),l2&&B1.render(G);let I1=w.toneMapping;w.toneMapping=v5;let N1=N.viewport;if(N.viewport!==void 0&&(N.viewport=void 0),g.setupLightsView(N),K1===!0&&_1.setGlobalState(w.clippingPlanes,N),I7(x,G,N),X.updateMultisampleRenderTarget(c1),X.updateRenderTargetMipmap(c1),j1.has("WEBGL_multisampled_render_to_texture")===!1){let Z1=!1;for(let t2=0,h2=B.length;t2<h2;t2++){let c2=B[t2],{object:C2,geometry:B2,material:m1,group:J2}=c2;if(m1.side===s5&&C2.layers.test(N.layers)){let q1=m1.side;m1.side=W2,m1.needsUpdate=!0,Y8(C2,G,N,B2,m1,J2),m1.side=q1,m1.needsUpdate=!0,Z1=!0}}Z1===!0&&(X.updateMultisampleRenderTarget(c1),X.updateRenderTargetMipmap(c1))}w.setRenderTarget(d1,x1,y1),w.setClearColor(Q1,z1),N1!==void 0&&(N.viewport=N1),w.toneMapping=I1}function I7(x,B,G){let N=B.isScene===!0?B.overrideMaterial:null;for(let U=0,c1=x.length;U<c1;U++){let A1=x[U],{object:d1,geometry:x1,group:y1}=A1,I1=A1.material;I1.allowOverride===!0&&N!==null&&(I1=N),d1.layers.test(G.layers)&&Y8(d1,B,G,x1,I1,y1)}}function Y8(x,B,G,N,U,c1){x.onBeforeRender(w,B,G,N,U,c1),x.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),U.onBeforeRender(w,B,G,N,x,c1),U.transparent===!0&&U.side===s5&&U.forceSinglePass===!1?(U.side=W2,U.needsUpdate=!0,w.renderBufferDirect(G,B,N,U,x,c1),U.side=$5,U.needsUpdate=!0,w.renderBufferDirect(G,B,N,U,x,c1),U.side=s5):w.renderBufferDirect(G,B,N,U,x,c1),x.onAfterRender(w,B,G,N,U,c1)}function F7(x,B,G){B.isScene!==!0&&(B=k2);let N=z.get(x),U=g.state.lights,c1=g.state.shadowsArray,A1=U.state.version,d1=a1.getParameters(x,U.state,c1,B,G,g.state.lightProbeGridArray),x1=a1.getProgramCacheKey(d1),y1=N.programs;N.environment=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?B.environment:null,N.fog=B.fog;let I1=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap;N.envMap=C1.get(x.envMap||N.environment,I1),N.envMapRotation=N.environment!==null&&x.envMap===null?B.environmentRotation:x.envMapRotation,y1===void 0&&(x.addEventListener("dispose",_5),y1=new Map,N.programs=y1);let N1=y1.get(x1);if(N1!==void 0){if(N.currentProgram===N1&&N.lightsStateVersion===A1)return Q8(x,d1),N1}else d1.uniforms=a1.getUniforms(x),R!==null&&x.isNodeMaterial&&R.build(x,G,d1),x.onBeforeCompile(d1,w),N1=a1.acquireProgram(d1,x1),y1.set(x1,N1),N.uniforms=d1.uniforms;let Z1=N.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(Z1.clippingPlanes=_1.uniform),Q8(x,d1),N.needsLights=Ar(x),N.lightsStateVersion=A1,N.needsLights&&(Z1.ambientLightColor.value=U.state.ambient,Z1.lightProbe.value=U.state.probe,Z1.directionalLights.value=U.state.directional,Z1.directionalLightShadows.value=U.state.directionalShadow,Z1.spotLights.value=U.state.spot,Z1.spotLightShadows.value=U.state.spotShadow,Z1.rectAreaLights.value=U.state.rectArea,Z1.ltc_1.value=U.state.rectAreaLTC1,Z1.ltc_2.value=U.state.rectAreaLTC2,Z1.pointLights.value=U.state.point,Z1.pointLightShadows.value=U.state.pointShadow,Z1.hemisphereLights.value=U.state.hemi,Z1.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Z1.spotLightMatrix.value=U.state.spotLightMatrix,Z1.spotLightMap.value=U.state.spotLightMap,Z1.pointShadowMatrix.value=U.state.pointShadowMatrix),N.lightProbeGrid=g.state.lightProbeGridArray.length>0,N.currentProgram=N1,N.uniformsList=null,N1}function K8(x){if(x.uniformsList===null){let B=x.currentProgram.getUniforms();x.uniformsList=T3.seqWithValue(B.seq,x.uniforms)}return x.uniformsList}function Q8(x,B){let G=z.get(x);G.outputColorSpace=B.outputColorSpace,G.batching=B.batching,G.batchingColor=B.batchingColor,G.instancing=B.instancing,G.instancingColor=B.instancingColor,G.instancingMorph=B.instancingMorph,G.skinning=B.skinning,G.morphTargets=B.morphTargets,G.morphNormals=B.morphNormals,G.morphColors=B.morphColors,G.morphTargetsCount=B.morphTargetsCount,G.numClippingPlanes=B.numClippingPlanes,G.numIntersection=B.numClipIntersection,G.vertexAlphas=B.vertexAlphas,G.vertexTangents=B.vertexTangents,G.toneMapping=B.toneMapping}function ur(x,B){if(x.length===0)return null;if(x.length===1)return x[0].texture!==null?x[0]:null;f.setFromMatrixPosition(B.matrixWorld);for(let G=0,N=x.length;G<N;G++){let U=x[G];if(U.texture!==null&&U.boundingBox.containsPoint(f))return U}return null}function hr(x,B,G,N,U){B.isScene!==!0&&(B=k2),X.resetTextureUnits();let c1=B.fog,A1=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?B.environment:null,d1=D===null?w.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:$1.workingColorSpace,x1=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap,y1=C1.get(N.envMap||A1,x1),I1=N.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,N1=!!G.attributes.tangent&&(!!N.normalMap||N.anisotropy>0),Z1=!!G.morphAttributes.position,t2=!!G.morphAttributes.normal,h2=!!G.morphAttributes.color,c2=v5;N.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(c2=w.toneMapping);let C2=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,B2=C2!==void 0?C2.length:0,m1=z.get(N),J2=g.state.lights;if(K1===!0&&(X1===!0||x!==r1)){let V2=x===r1&&N.id===K;_1.setState(N,x,V2)}let q1=!1;N.version===m1.__version?(m1.needsLights&&m1.lightsStateVersion!==J2.state.version||m1.outputColorSpace!==d1||U.isBatchedMesh&&m1.batching===!1||!U.isBatchedMesh&&m1.batching===!0||U.isBatchedMesh&&m1.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&m1.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&m1.instancing===!1||!U.isInstancedMesh&&m1.instancing===!0||U.isSkinnedMesh&&m1.skinning===!1||!U.isSkinnedMesh&&m1.skinning===!0||U.isInstancedMesh&&m1.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&m1.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&m1.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&m1.instancingMorph===!1&&U.morphTexture!==null||m1.envMap!==y1||N.fog===!0&&m1.fog!==c1||m1.numClippingPlanes!==void 0&&(m1.numClippingPlanes!==_1.numPlanes||m1.numIntersection!==_1.numIntersection)||m1.vertexAlphas!==I1||m1.vertexTangents!==N1||m1.morphTargets!==Z1||m1.morphNormals!==t2||m1.morphColors!==h2||m1.toneMapping!==c2||m1.morphTargetsCount!==B2||!!m1.lightProbeGrid!=g.state.lightProbeGridArray.length>0)&&(q1=!0):(q1=!0,m1.__version=N.version);let V5=m1.currentProgram;q1===!0&&(V5=F7(N,B,U),R&&N.isNodeMaterial&&R.onUpdateProgram(N,V5,m1));let b5=!1,r0=!1,$0=!1,n2=V5.getUniforms(),m2=m1.uniforms;if(h.useProgram(V5.program)&&(b5=!0,r0=!0,$0=!0),N.id!==K&&(K=N.id,r0=!0),m1.needsLights){let V2=ur(g.state.lightProbeGridArray,U);m1.lightProbeGrid!==V2&&(m1.lightProbeGrid=V2,r0=!0)}if(b5||r1!==x){h.buffers.depth.getReversed()&&x.reversedDepth!==!0&&(x._reversedDepth=!0,x.updateProjectionMatrix()),n2.setValue(k,"projectionMatrix",x.projectionMatrix),n2.setValue(k,"viewMatrix",x.matrixWorldInverse);let n0=n2.map.cameraPosition;n0!==void 0&&n0.setValue(k,y2.setFromMatrixPosition(x.matrixWorld)),_.logarithmicDepthBuffer&&n2.setValue(k,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(N.isMeshPhongMaterial||N.isMeshToonMaterial||N.isMeshLambertMaterial||N.isMeshBasicMaterial||N.isMeshStandardMaterial||N.isShaderMaterial)&&n2.setValue(k,"isOrthographic",x.isOrthographicCamera===!0),r1!==x&&(r1=x,r0=!0,$0=!0)}if(m1.needsLights&&(J2.state.directionalShadowMap.length>0&&n2.setValue(k,"directionalShadowMap",J2.state.directionalShadowMap,X),J2.state.spotShadowMap.length>0&&n2.setValue(k,"spotShadowMap",J2.state.spotShadowMap,X),J2.state.pointShadowMap.length>0&&n2.setValue(k,"pointShadowMap",J2.state.pointShadowMap,X)),U.isSkinnedMesh){n2.setOptional(k,U,"bindMatrix"),n2.setOptional(k,U,"bindMatrixInverse");let V2=U.skeleton;V2&&(V2.boneTexture===null&&V2.computeBoneTexture(),n2.setValue(k,"boneTexture",V2.boneTexture,X))}U.isBatchedMesh&&(n2.setOptional(k,U,"batchingTexture"),n2.setValue(k,"batchingTexture",U._matricesTexture,X),n2.setOptional(k,U,"batchingIdTexture"),n2.setValue(k,"batchingIdTexture",U._indirectTexture,X),n2.setOptional(k,U,"batchingColorTexture"),U._colorsTexture!==null&&n2.setValue(k,"batchingColorTexture",U._colorsTexture,X));let C0=G.morphAttributes;if((C0.position!==void 0||C0.normal!==void 0||C0.color!==void 0)&&E.update(U,G,V5),(r0||m1.receiveShadow!==U.receiveShadow)&&(m1.receiveShadow=U.receiveShadow,n2.setValue(k,"receiveShadow",U.receiveShadow)),(N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial)&&N.envMap===null&&B.environment!==null&&(m2.envMapIntensity.value=B.environmentIntensity),m2.dfgLUT!==void 0&&(m2.dfgLUT.value=oa()),r0){if(n2.setValue(k,"toneMappingExposure",w.toneMappingExposure),m1.needsLights&&mr(m2,$0),c1&&N.fog===!0&&S1.refreshFogUniforms(m2,c1),S1.refreshMaterialUniforms(m2,N,i1,n1,g.state.transmissionRenderTarget[x.id]),m1.needsLights&&m1.lightProbeGrid){let V2=m1.lightProbeGrid;m2.probesSH.value=V2.texture,m2.probesMin.value.copy(V2.boundingBox.min),m2.probesMax.value.copy(V2.boundingBox.max),m2.probesResolution.value.copy(V2.resolution)}T3.upload(k,K8(m1),m2,X)}if(N.isShaderMaterial&&N.uniformsNeedUpdate===!0&&(T3.upload(k,K8(m1),m2,X),N.uniformsNeedUpdate=!1),N.isSpriteMaterial&&n2.setValue(k,"center",U.center),n2.setValue(k,"modelViewMatrix",U.modelViewMatrix),n2.setValue(k,"normalMatrix",U.normalMatrix),n2.setValue(k,"modelMatrix",U.matrixWorld),N.uniformsGroups!==void 0){let V2=N.uniformsGroups;for(let n0=0,X0=V2.length;n0<X0;n0++){let J8=V2[n0];t1.update(J8,V5),t1.bind(J8,V5)}}return V5}function mr(x,B){x.ambientLightColor.needsUpdate=B,x.lightProbe.needsUpdate=B,x.directionalLights.needsUpdate=B,x.directionalLightShadows.needsUpdate=B,x.pointLights.needsUpdate=B,x.pointLightShadows.needsUpdate=B,x.spotLights.needsUpdate=B,x.spotLightShadows.needsUpdate=B,x.rectAreaLights.needsUpdate=B,x.hemisphereLights.needsUpdate=B}function Ar(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(x,B,G){let N=z.get(x);N.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,N.__autoAllocateDepthBuffer===!1&&(N.__useRenderToTexture=!1),z.get(x.texture).__webglTexture=B,z.get(x.depthTexture).__webglTexture=N.__autoAllocateDepthBuffer?void 0:G,N.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,B){let G=z.get(x);G.__webglFramebuffer=B,G.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(x,B=0,G=0){D=x,P=B,I=G;let N=null,U=!1,c1=!1;if(x){let d1=z.get(x);if(d1.__useDefaultFramebuffer!==void 0){h.bindFramebuffer(k.FRAMEBUFFER,d1.__webglFramebuffer),H1.copy(x.viewport),u1.copy(x.scissor),F1=x.scissorTest,h.viewport(H1),h.scissor(u1),h.setScissorTest(F1),K=-1;return}else if(d1.__webglFramebuffer===void 0)X.setupRenderTarget(x);else if(d1.__hasExternalTextures)X.rebindTextures(x,z.get(x.texture).__webglTexture,z.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){let I1=x.depthTexture;if(d1.__boundDepthTexture!==I1){if(I1!==null&&z.has(I1)&&(x.width!==I1.image.width||x.height!==I1.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");X.setupDepthRenderbuffer(x)}}let x1=x.texture;(x1.isData3DTexture||x1.isDataArrayTexture||x1.isCompressedArrayTexture)&&(c1=!0);let y1=z.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(y1[B])?N=y1[B][G]:N=y1[B],U=!0):x.samples>0&&X.useMultisampledRTT(x)===!1?N=z.get(x).__webglMultisampledFramebuffer:Array.isArray(y1)?N=y1[G]:N=y1,H1.copy(x.viewport),u1.copy(x.scissor),F1=x.scissorTest}else H1.copy(O1).multiplyScalar(i1).floor(),u1.copy(u2).multiplyScalar(i1).floor(),F1=W1;if(G!==0&&(N=W),h.bindFramebuffer(k.FRAMEBUFFER,N)&&h.drawBuffers(x,N),h.viewport(H1),h.scissor(u1),h.setScissorTest(F1),U){let d1=z.get(x.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+B,d1.__webglTexture,G)}else if(c1){let d1=B;for(let x1=0;x1<x.textures.length;x1++){let y1=z.get(x.textures[x1]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+x1,y1.__webglTexture,G,d1)}}else if(x!==null&&G!==0){let d1=z.get(x.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,d1.__webglTexture,G)}K=-1},this.readRenderTargetPixels=function(x,B,G,N,U,c1,A1,d1=0){if(!(x&&x.isWebGLRenderTarget)){w1("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let x1=z.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&A1!==void 0&&(x1=x1[A1]),x1){h.bindFramebuffer(k.FRAMEBUFFER,x1);try{let y1=x.textures[d1],I1=y1.format,N1=y1.type;if(x.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+d1),!_.textureFormatReadable(I1)){w1("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!_.textureTypeReadable(N1)){w1("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=x.width-N&&G>=0&&G<=x.height-U&&k.readPixels(B,G,N,U,s1.convert(I1),s1.convert(N1),c1)}finally{let y1=D!==null?z.get(D).__webglFramebuffer:null;h.bindFramebuffer(k.FRAMEBUFFER,y1)}}},this.readRenderTargetPixelsAsync=async function(x,B,G,N,U,c1,A1,d1=0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let x1=z.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&A1!==void 0&&(x1=x1[A1]),x1)if(B>=0&&B<=x.width-N&&G>=0&&G<=x.height-U){h.bindFramebuffer(k.FRAMEBUFFER,x1);let y1=x.textures[d1],I1=y1.format,N1=y1.type;if(x.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+d1),!_.textureFormatReadable(I1))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!_.textureTypeReadable(N1))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Z1=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Z1),k.bufferData(k.PIXEL_PACK_BUFFER,c1.byteLength,k.STREAM_READ),k.readPixels(B,G,N,U,s1.convert(I1),s1.convert(N1),0);let t2=D!==null?z.get(D).__webglFramebuffer:null;h.bindFramebuffer(k.FRAMEBUFFER,t2);let h2=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await ot(k,h2,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Z1),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,c1),k.deleteBuffer(Z1),k.deleteSync(h2),c1}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,B=null,G=0){let N=Math.pow(2,-G),U=Math.floor(x.image.width*N),c1=Math.floor(x.image.height*N),A1=B!==null?B.x:0,d1=B!==null?B.y:0;X.setTexture2D(x,0),k.copyTexSubImage2D(k.TEXTURE_2D,G,0,0,A1,d1,U,c1),h.unbindTexture()},this.copyTextureToTexture=function(x,B,G=null,N=null,U=0,c1=0){let A1,d1,x1,y1,I1,N1,Z1,t2,h2,c2=x.isCompressedTexture?x.mipmaps[c1]:x.image;if(G!==null)A1=G.max.x-G.min.x,d1=G.max.y-G.min.y,x1=G.isBox3?G.max.z-G.min.z:1,y1=G.min.x,I1=G.min.y,N1=G.isBox3?G.min.z:0;else{let m2=Math.pow(2,-U);A1=Math.floor(c2.width*m2),d1=Math.floor(c2.height*m2),x.isDataArrayTexture?x1=c2.depth:x.isData3DTexture?x1=Math.floor(c2.depth*m2):x1=1,y1=0,I1=0,N1=0}N!==null?(Z1=N.x,t2=N.y,h2=N.z):(Z1=0,t2=0,h2=0);let C2=s1.convert(B.format),B2=s1.convert(B.type),m1;B.isData3DTexture?(X.setTexture3D(B,0),m1=k.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(X.setTexture2DArray(B,0),m1=k.TEXTURE_2D_ARRAY):(X.setTexture2D(B,0),m1=k.TEXTURE_2D),h.activeTexture(k.TEXTURE0),h.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,B.flipY),h.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),h.pixelStorei(k.UNPACK_ALIGNMENT,B.unpackAlignment);let J2=h.getParameter(k.UNPACK_ROW_LENGTH),q1=h.getParameter(k.UNPACK_IMAGE_HEIGHT),V5=h.getParameter(k.UNPACK_SKIP_PIXELS),b5=h.getParameter(k.UNPACK_SKIP_ROWS),r0=h.getParameter(k.UNPACK_SKIP_IMAGES);h.pixelStorei(k.UNPACK_ROW_LENGTH,c2.width),h.pixelStorei(k.UNPACK_IMAGE_HEIGHT,c2.height),h.pixelStorei(k.UNPACK_SKIP_PIXELS,y1),h.pixelStorei(k.UNPACK_SKIP_ROWS,I1),h.pixelStorei(k.UNPACK_SKIP_IMAGES,N1);let $0=x.isDataArrayTexture||x.isData3DTexture,n2=B.isDataArrayTexture||B.isData3DTexture;if(x.isDepthTexture){let m2=z.get(x),C0=z.get(B),V2=z.get(m2.__renderTarget),n0=z.get(C0.__renderTarget);h.bindFramebuffer(k.READ_FRAMEBUFFER,V2.__webglFramebuffer),h.bindFramebuffer(k.DRAW_FRAMEBUFFER,n0.__webglFramebuffer);for(let X0=0;X0<x1;X0++)$0&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,z.get(x).__webglTexture,U,N1+X0),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,z.get(B).__webglTexture,c1,h2+X0)),k.blitFramebuffer(y1,I1,A1,d1,Z1,t2,A1,d1,k.DEPTH_BUFFER_BIT,k.NEAREST);h.bindFramebuffer(k.READ_FRAMEBUFFER,null),h.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(U!==0||x.isRenderTargetTexture||z.has(x)){let m2=z.get(x),C0=z.get(B);h.bindFramebuffer(k.READ_FRAMEBUFFER,$),h.bindFramebuffer(k.DRAW_FRAMEBUFFER,y);for(let V2=0;V2<x1;V2++)$0?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,m2.__webglTexture,U,N1+V2):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,m2.__webglTexture,U),n2?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,C0.__webglTexture,c1,h2+V2):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,C0.__webglTexture,c1),U!==0?k.blitFramebuffer(y1,I1,A1,d1,Z1,t2,A1,d1,k.COLOR_BUFFER_BIT,k.NEAREST):n2?k.copyTexSubImage3D(m1,c1,Z1,t2,h2+V2,y1,I1,A1,d1):k.copyTexSubImage2D(m1,c1,Z1,t2,y1,I1,A1,d1);h.bindFramebuffer(k.READ_FRAMEBUFFER,null),h.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else n2?x.isDataTexture||x.isData3DTexture?k.texSubImage3D(m1,c1,Z1,t2,h2,A1,d1,x1,C2,B2,c2.data):B.isCompressedArrayTexture?k.compressedTexSubImage3D(m1,c1,Z1,t2,h2,A1,d1,x1,C2,c2.data):k.texSubImage3D(m1,c1,Z1,t2,h2,A1,d1,x1,C2,B2,c2):x.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,c1,Z1,t2,A1,d1,C2,B2,c2.data):x.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,c1,Z1,t2,c2.width,c2.height,C2,c2.data):k.texSubImage2D(k.TEXTURE_2D,c1,Z1,t2,A1,d1,C2,B2,c2);h.pixelStorei(k.UNPACK_ROW_LENGTH,J2),h.pixelStorei(k.UNPACK_IMAGE_HEIGHT,q1),h.pixelStorei(k.UNPACK_SKIP_PIXELS,V5),h.pixelStorei(k.UNPACK_SKIP_ROWS,b5),h.pixelStorei(k.UNPACK_SKIP_IMAGES,r0),c1===0&&B.generateMipmaps&&k.generateMipmap(m1),h.unbindTexture()},this.initRenderTarget=function(x){z.get(x).__webglFramebuffer===void 0&&X.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?X.setTextureCube(x,0):x.isData3DTexture?X.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?X.setTexture2DArray(x,0):X.setTexture2D(x,0),h.unbindTexture()},this.resetState=function(){P=0,I=0,D=null,h.reset(),p1.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return A5}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=$1._getDrawingBufferColorSpace(e),t.unpackColorSpace=$1._getUnpackColorSpace()}};var Gt={type:"change"},f8={type:"start"},$t={type:"end"},N9=new l0,Wt=new a5,aa=Math.cos(70*e8.DEG2RAD),w2=new O,Y2=2*Math.PI,i2={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},A8=1e-6,U9=class extends h7{constructor(e,t=null){super(e,t),this.state=i2.NONE,this.target=new O,this.cursor=new O,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:h0.ROTATE,MIDDLE:h0.DOLLY,RIGHT:h0.PAN},this.touches={ONE:m0.ROTATE,TWO:m0.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new O,this._lastQuaternion=new t5,this._lastTargetPosition=new O,this._quat=new t5().setFromUnitVectors(e.up,new O(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new y3,this._sphericalDelta=new y3,this._scale=1,this._panOffset=new O,this._rotateStart=new v1,this._rotateEnd=new v1,this._rotateDelta=new v1,this._panStart=new v1,this._panEnd=new v1,this._panDelta=new v1,this._dollyStart=new v1,this._dollyEnd=new v1,this._dollyDelta=new v1,this._dollyDirection=new O,this._mouse=new v1,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=sa.bind(this),this._onPointerDown=La.bind(this),this._onPointerUp=Ma.bind(this),this._onContextMenu=ma.bind(this),this._onMouseWheel=ca.bind(this),this._onKeyDown=pa.bind(this),this._onTouchStart=ua.bind(this),this._onTouchMove=ha.bind(this),this._onMouseDown=la.bind(this),this._onMouseMove=da.bind(this),this._interceptControlDown=Aa.bind(this),this._interceptControlUp=fa.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction=""}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Gt),this.update(),this.state=i2.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;w2.copy(t).sub(this.target),w2.applyQuaternion(this._quat),this._spherical.setFromVector3(w2),this.autoRotate&&this.state===i2.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,C=this.maxAzimuthAngle;isFinite(i)&&isFinite(C)&&(i<-Math.PI?i+=Y2:i>Math.PI&&(i-=Y2),C<-Math.PI?C+=Y2:C>Math.PI&&(C-=Y2),i<=C?this._spherical.theta=Math.max(i,Math.min(C,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+C)/2?Math.max(i,this._spherical.theta):Math.min(C,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let n=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let H=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),n=H!=this._spherical.radius}if(w2.setFromSpherical(this._spherical),w2.applyQuaternion(this._quatInverse),t.copy(this.target).add(w2),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let H=null;if(this.object.isPerspectiveCamera){let V=w2.length();H=this._clampDistance(V*this._scale);let o=V-H;this.object.position.addScaledVector(this._dollyDirection,o),this.object.updateMatrixWorld(),n=!!o}else if(this.object.isOrthographicCamera){let V=new O(this._mouse.x,this._mouse.y,0);V.unproject(this.object);let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),n=o!==this.object.zoom;let a=new O(this._mouse.x,this._mouse.y,0);a.unproject(this.object),this.object.position.sub(a).add(V),this.object.updateMatrixWorld(),H=w2.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;H!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(H).add(this.object.position):(N9.origin.copy(this.object.position),N9.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(N9.direction))<aa?this.object.lookAt(this.target):(Wt.setFromNormalAndCoplanarPoint(this.object.up,this.target),N9.intersectPlane(Wt,this.target))))}else if(this.object.isOrthographicCamera){let H=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),H!==this.object.zoom&&(this.object.updateProjectionMatrix(),n=!0)}return this._scale=1,this._performCursorZoom=!1,n||this._lastPosition.distanceToSquared(this.object.position)>A8||8*(1-this._lastQuaternion.dot(this.object.quaternion))>A8||this._lastTargetPosition.distanceToSquared(this.target)>A8?(this.dispatchEvent(Gt),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Y2/60*this.autoRotateSpeed*e:Y2/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){w2.setFromMatrixColumn(t,0),w2.multiplyScalar(-e),this._panOffset.add(w2)}_panUp(e,t){this.screenSpacePanning===!0?w2.setFromMatrixColumn(t,1):(w2.setFromMatrixColumn(t,0),w2.crossVectors(this.object.up,w2)),w2.multiplyScalar(e),this._panOffset.add(w2)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let C=this.object.position;w2.copy(C).sub(this.target);let n=w2.length();n*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*n/i.clientHeight,this.object.matrix),this._panUp(2*t*n/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),C=e-i.left,n=t-i.top,H=i.width,V=i.height;this._mouse.x=C/H*2-1,this._mouse.y=-(n/V)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Y2*this._rotateDelta.x/t.clientHeight),this._rotateUp(Y2*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Y2*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Y2*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Y2*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Y2*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),C=.5*(e.pageY+t.y);this._rotateStart.set(i,C)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),C=.5*(e.pageY+t.y);this._panStart.set(i,C)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,C=e.pageY-t.y,n=Math.sqrt(i*i+C*C);this._dollyStart.set(0,n)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),C=.5*(e.pageX+i.x),n=.5*(e.pageY+i.y);this._rotateEnd.set(C,n)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Y2*this._rotateDelta.x/t.clientHeight),this._rotateUp(Y2*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),C=.5*(e.pageY+t.y);this._panEnd.set(i,C)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,C=e.pageY-t.y,n=Math.sqrt(i*i+C*C);this._dollyEnd.set(0,n),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let H=(e.pageX+t.x)*.5,V=(e.pageY+t.y)*.5;this._updateZoomParameters(H,V)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new v1,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function La(r){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(r.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(r)&&(this._addPointer(r),r.pointerType==="touch"?this._onTouchStart(r):this._onMouseDown(r),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function sa(r){this.enabled!==!1&&(r.pointerType==="touch"?this._onTouchMove(r):this._onMouseMove(r))}function Ma(r){switch(this._removePointer(r),this._pointers.length){case 0:this.domElement.releasePointerCapture(r.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent($t),this.state=i2.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function la(r){let e;switch(r.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case h0.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(r),this.state=i2.DOLLY;break;case h0.ROTATE:if(r.ctrlKey||r.metaKey||r.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(r),this.state=i2.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(r),this.state=i2.ROTATE}break;case h0.PAN:if(r.ctrlKey||r.metaKey||r.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(r),this.state=i2.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(r),this.state=i2.PAN}break;default:this.state=i2.NONE}this.state!==i2.NONE&&this.dispatchEvent(f8)}function da(r){switch(this.state){case i2.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(r);break;case i2.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(r);break;case i2.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(r);break}}function ca(r){this.enabled===!1||this.enableZoom===!1||this.state!==i2.NONE||(r.preventDefault(),this.dispatchEvent(f8),this._handleMouseWheel(this._customWheelEvent(r)),this.dispatchEvent($t))}function pa(r){this.enabled!==!1&&this._handleKeyDown(r)}function ua(r){switch(this._trackPointer(r),this._pointers.length){case 1:switch(this.touches.ONE){case m0.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(r),this.state=i2.TOUCH_ROTATE;break;case m0.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(r),this.state=i2.TOUCH_PAN;break;default:this.state=i2.NONE}break;case 2:switch(this.touches.TWO){case m0.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(r),this.state=i2.TOUCH_DOLLY_PAN;break;case m0.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(r),this.state=i2.TOUCH_DOLLY_ROTATE;break;default:this.state=i2.NONE}break;default:this.state=i2.NONE}this.state!==i2.NONE&&this.dispatchEvent(f8)}function ha(r){switch(this._trackPointer(r),this.state){case i2.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(r),this.update();break;case i2.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(r),this.update();break;case i2.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(r),this.update();break;case i2.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(r),this.update();break;default:this.state=i2.NONE}}function ma(r){this.enabled!==!1&&r.preventDefault()}function Aa(r){r.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function fa(r){r.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function J5(r,e=!1){let t=r[0].index!==null,i=new Set(Object.keys(r[0].attributes)),C=new Set(Object.keys(r[0].morphAttributes)),n={},H={},V=r[0].morphTargetsRelative,o=new g2,a=0;for(let L=0;L<r.length;++L){let d=r[L],s=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+L+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let M in d.attributes){if(!i.has(M))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+L+'. All geometries must have compatible attributes; make sure "'+M+'" attribute exists among all geometries, or in none of them.'),null;n[M]===void 0&&(n[M]=[]),n[M].push(d.attributes[M]),s++}if(s!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+L+". Make sure all geometries have the same number of attributes."),null;if(V!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+L+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let M in d.morphAttributes){if(!C.has(M))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+L+".  .morphAttributes must be consistent throughout all geometries."),null;H[M]===void 0&&(H[M]=[]),H[M].push(d.morphAttributes[M])}if(e){let M;if(t)M=d.index.count;else if(d.attributes.position!==void 0)M=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+L+". The geometry must have either an index or a position attribute"),null;o.addGroup(a,M,L),a+=M}}if(t){let L=0,d=[];for(let s=0;s<r.length;++s){let M=r[s].index;for(let l=0;l<M.count;++l)d.push(M.getX(l)+L);L+=r[s].attributes.position.count}o.setIndex(d)}for(let L in n){let d=Xt(n[L]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+L+" attribute."),null;o.setAttribute(L,d)}for(let L in H){let d=H[L][0].length;if(d!==0){o.morphAttributes=o.morphAttributes||{},o.morphAttributes[L]=[];for(let s=0;s<d;++s){let M=[];for(let u=0;u<H[L].length;++u)M.push(H[L][u][s]);let l=Xt(M);if(!l)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+L+" morphAttribute."),null;o.morphAttributes[L].push(l)}}}return o}function Xt(r){let e,t,i,C=-1,n=0;for(let a=0;a<r.length;++a){let L=r[a];if(e===void 0&&(e=L.array.constructor),e!==L.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=L.itemSize),t!==L.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=L.normalized),i!==L.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(C===-1&&(C=L.gpuType),C!==L.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;n+=L.count*t}let H=new e(n),V=new p2(H,t,i),o=0;for(let a=0;a<r.length;++a){let L=r[a];if(L.isInterleavedBufferAttribute){let d=o/t;for(let s=0,M=L.count;s<M;s++)for(let l=0;l<t;l++){let u=L.getComponent(s,l);V.setComponent(s+d,l,u)}}else H.set(L.array,o);o+=L.count*t}return C!==void 0&&(V.gpuType=C),V}var T7=new O;function d5(r,e,t,i,C,n){let H=2*Math.PI*C/4,V=Math.max(n-2*C,0),o=Math.PI/4;T7.copy(e),T7[i]=0,T7.normalize();let a=.5*H/(H+V),L=1-T7.angleTo(r)/o;return Math.sign(T7[t])===1?L*a:V/(H+V)+a+a*(1-L)}var z9=class r extends L5{constructor(e=1,t=1,i=1,C=2,n=.1){let H=C*2+1;if(n=Math.min(e/2,t/2,i/2,n),super(1,1,1,H,H,H),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:C,radius:n},H===1)return;let V=this.toNonIndexed();this.index=null,this.attributes.position=V.attributes.position,this.attributes.normal=V.attributes.normal,this.attributes.uv=V.attributes.uv;let o=new O,a=new O,L=new O(e,t,i).divideScalar(2).subScalar(n),d=this.attributes.position.array,s=this.attributes.normal.array,M=this.attributes.uv.array,l=d.length/6,u=new O,p=.5/H;for(let c=0,A=0;c<d.length;c+=3,A+=2)switch(o.fromArray(d,c),a.copy(o),a.x-=Math.sign(a.x)*p,a.y-=Math.sign(a.y)*p,a.z-=Math.sign(a.z)*p,a.normalize(),d[c+0]=L.x*Math.sign(o.x)+a.x*n,d[c+1]=L.y*Math.sign(o.y)+a.y*n,d[c+2]=L.z*Math.sign(o.z)+a.z*n,s[c+0]=a.x,s[c+1]=a.y,s[c+2]=a.z,Math.floor(c/l)){case 0:u.set(1,0,0),M[A+0]=d5(u,a,"z","y",n,i),M[A+1]=1-d5(u,a,"y","z",n,t);break;case 1:u.set(-1,0,0),M[A+0]=1-d5(u,a,"z","y",n,i),M[A+1]=1-d5(u,a,"y","z",n,t);break;case 2:u.set(0,1,0),M[A+0]=1-d5(u,a,"x","z",n,e),M[A+1]=d5(u,a,"z","x",n,i);break;case 3:u.set(0,-1,0),M[A+0]=1-d5(u,a,"x","z",n,e),M[A+1]=1-d5(u,a,"z","x",n,i);break;case 4:u.set(0,0,1),M[A+0]=1-d5(u,a,"x","y",n,e),M[A+1]=1-d5(u,a,"y","x",n,t);break;case 5:u.set(0,0,-1),M[A+0]=d5(u,a,"x","y",n,e),M[A+1]=1-d5(u,a,"y","x",n,t);break}}static fromJSON(e){return new r(e.width,e.height,e.depth,e.segments,e.radius)}};var P2=r=>Math.round(r*100)/100,xa=0,K2=(r="i")=>r+Date.now().toString(36).slice(-5)+(xa++).toString(36),E3=()=>({v:1,name:"",season:"auto",floors:[]});function e0(r){let e=r.rooms;return e.length?{x0:Math.min(...e.map(t=>t.x)),y0:Math.min(...e.map(t=>t.y)),x1:Math.max(...e.map(t=>t.x+t.w)),y1:Math.max(...e.map(t=>t.y+t.d))}:{x0:0,y0:0,x1:6,y1:6}}var Q2=(r,e,t)=>r.rooms.filter(C=>e>=C.x&&e<=C.x+C.w&&t>=C.y&&t<=C.y+C.d).sort((C,n)=>C.w*C.d-n.w*n.d)[0];function S5(r){let e=new Map,t=(C,n,H,V,o)=>{let a=C+Math.round(n*20);e.has(a)||e.set(a,{o:C,c:P2(n),segs:[]}),e.get(a).segs.push({a:P2(H),b:P2(V),side:o})};for(let C of r.rooms)C.outdoor||(t("h",C.y,C.x,C.x+C.w,1),t("h",C.y+C.d,C.x,C.x+C.w,-1),t("v",C.x,C.y,C.y+C.d,1),t("v",C.x+C.w,C.y,C.y+C.d,-1));let i=[];for(let{o:C,c:n,segs:H}of e.values()){let V=[...new Set(H.flatMap(a=>[a.a,a.b]))].sort((a,L)=>a-L),o=null;for(let a=0;a<V.length-1;a++){let L=(V[a]+V[a+1])/2,d=H.filter(l=>l.a<L&&l.b>L),s=new Set(d.map(l=>l.side)),M=d.length?s.size===2?0:-[...s][0]:null;o&&M===o.ext?o.b=V[a+1]:(o&&i.push(o),o=M===null?null:{o:C,c:n,a:V[a],b:V[a+1],ext:M})}o&&i.push(o)}return i}var G0=(r,e)=>{let t=e.dir==="h"?e.y:e.x,i=e.dir==="h"?e.x:e.y;return r.o===e.dir&&Math.abs(r.c-t)<.15&&i>r.a&&i<r.b};function R3(r){let e=[];for(let t of S5(r)){let i=r.openings.filter(n=>G0(t,n)).map(n=>{let H=n.dir==="h"?n.x:n.y;return{op:n,a:Math.max(t.a,H-n.w/2),b:Math.min(t.b,H+n.w/2)}}).sort((n,H)=>n.a-H.a),C=t.a-.12/2;for(let{op:n,a:H,b:V}of i)H>C&&e.push({...t,a:C,b:H,h:1.3}),n.type==="window"&&e.push({...t,a:H,b:V,h:.82}),C=Math.max(C,V);t.b+.12/2>C&&e.push({...t,a:C,b:t.b+.12/2,h:1.3})}return e}function x8(r,e,t,i=.8){let C=null;for(let n of S5(r)){let H=n.o==="h"?e:t,V=Math.abs((n.o==="h"?t:e)-n.c);H<n.a-.2||H>n.b+.2||V>i||(!C||V<C.off)&&(C={w:n,off:V,along:H})}return C}function G9({w:r,along:e},t){let i=r.b-r.a,C=Math.min(t,Math.max(.4,i-.2)),n=P2(Math.min(r.b-C/2-.08,Math.max(r.a+C/2+.08,e)));return r.o==="h"?{dir:"h",x:n,y:r.c,w:C}:{dir:"v",x:r.c,y:n,w:C}}var va=[["outdoor",/terrasse|have\b|haven|altan|balkon|gård|forhave|baghave|garden|patio|balcony|terrace|yard|deck|outdoor|udenfor|ude\b/i,14],["bath",/bad|toilet|\bwc\b|bath|shower|gæstetoilet/i,5],["kitchen",/køkken|kokken|kitchen|alrum/i,13],["bed",/sove|bedroom|gæste|guest/i,13],["kid",/børne|barn|kid|nursery|child|teen/i,10],["office",/kontor|office|study|arbejds|værksted|workshop|hobby|3d/i,9],["hall",/entr|gang|hall|repos|corridor|landing|trappe|stair|bryggers|utility|laundry/i,7],["living",/stue|living|lounge|spise|dining|tv/i,22]];function W9(r){for(let[e,t,i]of va)if(t.test(r))return{kind:e,m2:i};return{kind:"room",m2:10}}function E7(r,e,t,i,C,n){if(r.length===1){n.push({...r[0],x:P2(e),y:P2(t),w:P2(i),d:P2(C)});return}let H=r.reduce((s,M)=>s+M.m2,0),V=0,o=1,a=1/0;for(let s=1;s<r.length;s++){V+=r[s-1].m2;let M=Math.abs(V-H/2);M<a&&(a=M,o=s)}let L=r.slice(0,o).reduce((s,M)=>s+M.m2,0)/H,d=s=>Math.round(s*10)/10;if(i>=C){let s=d(i*L);E7(r.slice(0,o),e,t,s,C,n),E7(r.slice(o),e+s,t,i-s,C,n)}else{let s=d(C*L);E7(r.slice(0,o),e,t,i,s,n),E7(r.slice(o),e,t+s,i,C-s,n)}}function Yt(r,e="",t=null){let i={...E3(),name:e};for(let C of r){if(!C.areas.length)continue;let n=C.areas.map(M=>({a:M,...W9(M.name)})),H=n.filter(M=>M.kind!=="outdoor").sort((M,l)=>M.m2-l.m2),V=H.reduce((M,l)=>M+l.m2,0),o=t?.w||Math.round(Math.sqrt((V||16)*1.2)*10)/10,a=t?.d||Math.round((V||16)/o*10)/10,L=[];H.length&&E7(H,0,0,o,a,L);let d=n.filter(M=>M.kind==="outdoor");d.forEach((M,l)=>L.push({...M,x:P2(o/d.length*l),y:H.length?a:0,w:P2(o/d.length),d:2.6}));let s={id:K2("f"),name:C.name,rooms:[],openings:[],items:[]};for(let M of L)s.rooms.push({id:K2("r"),name:M.a.name,area:M.a.id,kind:M.kind,x:M.x,y:M.y,w:M.w,d:M.d,...M.kind==="outdoor"&&{outdoor:!0}});v8(s),s.rooms.forEach(M=>{let l=C.areas.find(u=>u.id===M.area);g8(s,M,l)}),i.floors.length||ga(s),s.rooms.forEach(M=>y8(s,M,C.areas.find(l=>l.id===M.area))),i.floors.push(s)}return i}function v8(r){let e=r.rooms.filter(H=>!H.outdoor);if(!e.length)return;let t=[];for(let H=0;H<e.length;H++)for(let V=H+1;V<e.length;V++){let o=e[H],a=e[V],L=Math.min(o.x+o.w,a.x+a.w)-Math.max(o.x,a.x),d=Math.min(o.y+o.d,a.y+a.d)-Math.max(o.y,a.y),s=(M,l)=>Math.abs(M-l)<.06;L>1&&(s(o.y+o.d,a.y)||s(a.y+a.d,o.y))&&t.push({i:H,j:V,len:L,dir:"h",x:Math.max(o.x,a.x)+L/2,y:s(o.y+o.d,a.y)?a.y:o.y}),d>1&&(s(o.x+o.w,a.x)||s(a.x+a.w,o.x))&&t.push({i:H,j:V,len:d,dir:"v",y:Math.max(o.y,a.y)+d/2,x:s(o.x+o.w,a.x)?a.x:o.x})}let i=H=>H.kind==="hall"?3:H.kind==="living"?2:H.kind==="bath"?-2:0;t.sort((H,V)=>i(e[V.i])+i(e[V.j])-i(e[H.i])-i(e[H.j])||V.len-H.len);let C=e.map((H,V)=>V),n=H=>C[H]===H?H:n(C[H]);for(let H of t)n(H.i)!==n(H.j)&&(C[n(H.i)]=n(H.j),r.openings.push({id:K2("o"),type:"door",dir:H.dir,x:P2(H.x),y:P2(H.y),w:.85}))}function ga(r){let e=S5(r).filter(i=>i.ext);if(r.openings.some(i=>i.type==="door"&&e.some(C=>G0(C,i))))return;let t=r.rooms.find(i=>i.kind==="hall")||r.rooms.find(i=>!i.outdoor);t&&g8(r,t,{doors:[null],windows:[]},!1)}function g8(r,e,t,i=!0){if(e.outdoor)return;let C=a=>a.o==="h"?(Math.abs(a.c-e.y)<.06||Math.abs(a.c-e.y-e.d)<.06)&&a.a<e.x+e.w&&a.b>e.x:(Math.abs(a.c-e.x)<.06||Math.abs(a.c-e.x-e.w)<.06)&&a.a<e.y+e.d&&a.b>e.y,n=S5(r).filter(a=>a.ext&&C(a)).map(a=>{let[L,d]=a.o==="h"?[e.x,e.x+e.w]:[e.y,e.y+e.d];return{...a,a:Math.max(a.a,L),b:Math.min(a.b,d)}}).sort((a,L)=>L.b-L.a-(a.b-a.a));if(!n.length)return;let H=t.doors.map(a=>["door",a]),V=t.windows.map(a=>["window",a]);i&&!V.length&&e.kind!=="hall"&&V.push(["window",null]);let o=[...H,...V].slice(0,6);o.forEach(([a,L],d)=>{let s=n[d%n.length],M=o.filter((c,A)=>A%n.length===d%n.length).length,l=Math.floor(d/n.length),u=s.a+(s.b-s.a)*(l+1)/(M+1),p=a==="door"?.95:Math.min(1.6,(s.b-s.a)*.45);s.b-s.a<.9||r.openings.push({id:K2("o"),type:a,...G9({w:s,along:u},p),...L&&{entity:L}})})}var S8={bed:[1.7,2.1],single:[.95,2.05],sofa:[2.1,.92],armchair:[.85,.85],table:[1.6,.9],roundtable:[1.1,1.1],coffee:[1,.6],chair:[.46,.48],desk:[1.4,.7],counter:[2.4,.62],island:[1.7,.8],fridge:[.62,.64],stove:[.6,.62],dishwasher:[.6,.62],washer:[.6,.62],wardrobe:[1.6,.6],shelf:[1,.34],dresser:[1.2,.45],toilet:[.4,.66],sink:[.8,.46],shower:[.9,.9],bathtub:[1.7,.75],tv:[1.5,.4],plant:[.45,.45],rug:[2.2,1.6],lamp:[.4,.4],floorlamp:[.35,.35],speaker:[.22,.22],vacuum:[.35,.35],printer3d:[.55,.55],radiator:[1,.12],fireplace:[1,.45],stairs:[.95,2.4],lounger:[.7,1.8],tree:[1.4,1.4],hedge:[2,.45],bbq:[.6,.6],car:[1.8,4.2],bike:[.5,1.7],sensor:[.12,.12],plug:[.12,.12]},j5=r=>{let[e,t]=S8[r.kind]||[.4,.4],i=r.w||e,C=r.d||t;return(r.rot||0)%180?[C,i]:[i,C]};function $9(r,e){let t=r.items.filter(V=>!["rug","lamp"].includes(V.kind)&&Q2(r,V.x,V.y)===e).map(V=>{let[o,a]=j5(V);return{x:V.x,y:V.y,w:o,d:a}}),i=(V,o,a,L,d)=>{if(V-a/2<e.x||V+a/2>e.x+e.w||o-L/2<e.y||o+L/2>e.y+e.d)return!1;for(let s of r.openings){if(s.type==="window")continue;let M=s.dir==="h"?s.w/2:.75,l=s.dir==="h"?.75:s.w/2;if(Math.abs(s.x-V)<M+a/2&&Math.abs(s.y-o)<l+L/2)return!1}return d||!t.some(s=>Math.abs(s.x-V)<(s.w+a)/2&&Math.abs(s.y-o)<(s.d+L)/2)},C=(V,o,a,L=0,d={},s=!1)=>{let[M,l]=j5({kind:V,rot:L,...d});if(!i(o,a,M,l,s))return null;let u={id:K2("t"),kind:V,x:P2(o),y:P2(a),rot:L,...d};return r.items.push(u),s||t.push({x:o,y:a,w:M,d:l}),u},n=.1;return{put:C,wall:(V,o=[0,180,90,270],a={},L=[.5,.2,.8,0,1])=>{for(let d of o)for(let s of L){let[M,l]=j5({kind:V,rot:d,...a}),u=e.x+n+M/2+(e.w-2*n-M)*s,p=e.y+n+l/2+(e.d-2*n-l)*s,c={0:[u,e.y+n+l/2],180:[u,e.y+e.d-n-l/2],90:[e.x+n+M/2,p],270:[e.x+e.w-n-M/2,p]}[d],A=C(V,...c,d,a);if(A)return A}return null}}}var Sa={lights:[],windows:[],doors:[],things:[]};function y8(r,e,t=Sa){let{put:i,wall:C}=$9(r,e),n=e.x+e.w/2,H=e.y+e.d/2,V=t.things.filter(L=>L.kind==="tv"||L.kind==="speaker"),o=t.things.find(L=>L.kind==="tv");switch(e.kind){case"kitchen":C("counter",[0,90,270,180],{w:Math.min(3,Math.max(1.4,Math.max(e.w,e.d)*.6))},[0,1,.5]),C("fridge",[0,90,270,180],{},[1,0,.8]),e.w*e.d>11&&qt(i,n,H+.4);break;case"living":{let L=e.w>=e.d,d=C("tv",L?[270,90]:[0,180],o?{entity:o.entity}:{});if(d){let[s,M]={0:[0,1],180:[0,-1],90:[1,0],270:[-1,0]}[d.rot],l=Math.min(3,(s?e.w:e.d)-1.1);i("rug",d.x+s*l*.6,d.y+M*l*.6,s?90:0,{},!0),i("sofa",d.x+s*l,d.y+M*l,(d.rot+180)%360),i("coffee",d.x+s*l*.62,d.y+M*l*.62,s?90:0)}e.w*e.d>20&&qt(i,L?e.x+1.4:n,L?H:e.y+e.d-1.4),C("shelf"),O7(i,e,"plant");break}case"bed":C("bed"),C("wardrobe",[180,90,270,0]),O7(i,e,"plant");break;case"kid":C("single",[0,90,270,180],{},[0,1,.5]),C("desk",[180,270,90,0]),i("rug",n,H,0,{w:1.5,d:1.2},!0),C("shelf");break;case"office":{let L=C("desk");if(L){let d={0:[0,.65],180:[0,-.65],90:[.65,0],270:[-.65,0]}[L.rot];i("chair",L.x+d[0],L.y+d[1],(L.rot+180)%360)}C("shelf",[180,90,270,0]),O7(i,e,"plant");break}case"bath":C("toilet",void 0,{},[.15,.85,.5]),C("sink"),C("shower",void 0,{},[0,1]);break;case"hall":C("dresser",void 0,{w:.9,d:.35});break;case"outdoor":i("table",n,H),i("lounger",e.x+e.w-.9,H),O7(i,e,"plant");break;default:C("dresser"),O7(i,e,"plant")}let a=t.lights.length;t.lights.slice(0,6).forEach((L,d)=>{let s=(d+1)/(a+1);i("lamp",e.w>=e.d?e.x+e.w*s:n,e.w>=e.d?H:e.y+e.d*s,0,{entity:L},!0)});for(let L of t.things)L.kind==="tv"&&e.kind==="living"&&L===o||(V.includes(L)&&L.kind==="tv"?C("tv",void 0,{w:1,entity:L.entity}):C(L.kind,void 0,{entity:L.entity},[1,0,.7,.35]))}function qt(r,e,t){if(r("table",e,t))for(let[i,C,n]of[[-.4,-.68,0],[.4,-.68,0],[-.4,.68,180],[.4,.68,180]])r("chair",e+i,t+C,n,{},!0)}function O7(r,e,t){for(let[i,C]of[[e.x+e.w-.4,e.y+e.d-.4],[e.x+.4,e.y+e.d-.4],[e.x+e.w-.4,e.y+.4],[e.x+.4,e.y+.4]])if(r(t,i,C))return}function ya(r){let e=r%19,t=Math.floor(r/100),i=r%100,C=Math.floor(t/4),n=t%4,H=Math.floor((8*t+13)/25),V=(19*e+t-C-H+15)%30,o=Math.floor(i/4),a=i%4,L=(32+2*n+2*o-V-a)%7,d=Math.floor((e+11*V+22*L)/451),s=V+L-7*d+114;return new Date(r,Math.floor(s/31)-1,s%31+1)}function Kt(r){let e=r.getMonth()+1,t=r.getDate();if(e===12&&t===31||e===1&&t===1)return"newyear";if(e===12)return"christmas";if(e===10&&t>=24)return"halloween";let i=Math.round((r-ya(r.getFullYear()))/864e5);return i>=-7&&i<=1?"easter":"none"}function Qt(r,e,t,i){if(t==="door"||t==="window"){let L=l=>l.dir==="h"?(Math.abs(l.y-e.y)<.1||Math.abs(l.y-e.y-e.d)<.1)&&l.x>e.x&&l.x<e.x+e.w:(Math.abs(l.x-e.x)<.1||Math.abs(l.x-e.x-e.w)<.1)&&l.y>e.y&&l.y<e.y+e.d,d=S5(r).filter(l=>l.ext),s=r.openings.find(l=>l.type===t&&!l.entity&&L(l)&&d.some(u=>G0(u,l)));if(s)return s.entity=i,s;let M=r.openings.length;return g8(r,e,{doors:t==="door"?[i]:[],windows:t==="window"?[i]:[]},!1),r.openings[M]||null}let C=r.items.find(L=>L.kind===t&&!L.entity&&Q2(r,L.x,L.y)===e);if(C)return C.entity=i,C;let{wall:n}=$9(r,e);if(t!=="lamp"){let L=n(t,void 0,{entity:i},[1,0,.7,.35,.5]);if(L)return L}let H=r.items.filter(L=>Q2(r,L.x,L.y)===e&&L.kind==="lamp"),V=e.w>=e.d,o=null;for(let L of[.5,.25,.75,.38,.62,.15,.85]){let d=V?e.x+e.w*L:e.x+e.w/2,s=V?e.y+e.d/2:e.y+e.d*L,M=Math.min(9,...H.map(l=>Math.hypot(l.x-d,l.y-s)));(!o||M>o.d+.05)&&(o={d:M,x:d,y:s})}let a={id:K2("t"),kind:t,x:P2(o.x),y:P2(o.y),rot:0,entity:i};return r.items.push(a),a}function Jt(r,e){let t=S5(r).filter(s=>s.ext),i=r.openings.filter(s=>s.type==="door").map(s=>({o:s,w:t.find(M=>G0(M,s))})).filter(s=>s.w),C=({o:s,w:M})=>s.dir==="h"?[s.x,s.y-M.ext*.75]:[s.x-M.ext*.75,s.y],n=s=>{let M=Q2(r,...C(s));return M?.kind==="hall"?0:M&&!M.outdoor?1:2},H=i.sort((s,M)=>n(s)-n(M))[0],V=H?Q2(r,...C(H)):r.rooms.find(s=>s.kind==="hall")||r.rooms.find(s=>!s.outdoor);if(!V)return[];let[o,a]=H?C(H):[V.x+V.w/2,V.y+V.d/2],L=!H||H.o.dir==="h",d=(s,M,l)=>Math.min(Math.max(s,M+.3),l-.3);return Array.from({length:e},(s,M)=>{let l=M%4*.46-(Math.min(e,4)-1)*.23,u=Math.floor(M/4)*.5;return{x:P2(d(o+(L?l:-(H?.w.ext||1)*u),V.x,V.x+V.w)),y:P2(d(a+(L?-(H?.w.ext||1)*u:l),V.y,V.y+V.d))}})}var Y={oak:"#c4925a",walnut:"#7a5136",white:"#eceae4",black:"#23242a",steel:"#a9aeb4",dark:"#3b3d45",linen:"#e8e0d2",sofa:"#5f7278",sofa2:"#6d8187",rust:"#c0673c",mustard:"#d9a441",leaf:"#4f7d4a",leaf2:"#67985a",pot:"#d8c7b0",glass:"#a9d3dd",cream:"#f4efe4",brick:"#9c5b45",rug:"#b9694a",blue:"#4b6b94"},S0=(r,e)=>{r=r.index?r.toNonIndexed():r,r.deleteAttribute("uv");let t=new R1(e),i=r.attributes.position.count,C=new Float32Array(i*3);for(let n=0;n<i;n++)C.set([t.r,t.g,t.b],n*3);return r.setAttribute("color",new p2(C,3)),r},e1=(r,e,t,i,C,n,H,V=.02)=>{let o=Math.min(V,i/2.1,C/2.1,n/2.1),a=o>.012?new z9(i,C,n,2,o):new L5(i,C,n);return S0(a.translate(r,e+C/2,t),H)},a2=(r,e,t,i,C,n,H,V=18)=>S0(new x5(i,C,n,V).translate(r,e+n/2,t),H),H5=(r,e,t,i,C,n=1,H=1)=>S0(new L7(i,H).scale(1,n,1).translate(r,e,t),C),t0=(r,e,t,i,C=.05,n=.06)=>[-1,1].flatMap(H=>[-1,1].map(V=>e1(H*(r/2-n),0,V*(e/2-n),C,t,C,i,0))),jt=(r,e,t)=>[e1(0,.08,0,r,.22,e,Y.oak),e1(0,.05,-e/2+.04,r+.06,.95,.08,Y.oak,.03),e1(0,.28,.03,r-.06,.22,e-.12,Y.cream,.07),e1(0,.36,.3,r-.02,.18,e-.66,t===2?Y.blue:Y.mustard,.08),e1(0,.5,-.24,r-.02,.07,.3,Y.linen,.03),...(t===2?[-1,1]:[0]).map(i=>e1(i*r/4,.48,-e/2+.36,.6,.13,.38,"#fffdf6",.06))],Za=(r,e)=>[[0,0,0,.2],[.12,.12,.05,.15],[-.11,.1,-.06,.15],[.02,.24,-.02,.15]].map(([t,i,C,n],H)=>H5(t*e,r+i*e,C*e,n*e,H%2?Y.leaf:Y.leaf2,1.1)),Z8=(r,e,t)=>[e1(0,0,0,r,.86,e,Y.white),e1(0,.86,0,r,.04,e+.02,Y.dark,0),...t],ei={bed:(r,e)=>jt(r,e,2),single:(r,e)=>jt(r,e,1),sofa:(r,e)=>[e1(0,.08,0,r,.3,e,Y.sofa,.06),e1(0,.3,-e/2+.12,r,.46,.24,Y.sofa,.09),e1(-r/2+.1,.2,0,.2,.42,e,Y.sofa,.08),e1(r/2-.1,.2,0,.2,.42,e,Y.sofa,.08),e1(-r/4+.05,.34,.09,r/2-.14,.15,e-.28,Y.sofa2,.05),e1(r/4-.05,.34,.09,r/2-.14,.15,e-.28,Y.sofa2,.05),e1(-r/2+.4,.48,-.08,.4,.34,.14,Y.mustard,.06),e1(r/2-.42,.48,-.08,.38,.32,.14,Y.rust,.06)],armchair:(r,e)=>[e1(0,.12,.03,r,.28,e-.06,Y.rust,.08),e1(0,.3,-e/2+.12,r,.5,.22,Y.rust,.1),e1(-r/2+.09,.25,0,.17,.32,e-.1,Y.rust,.07),e1(r/2-.09,.25,0,.17,.32,e-.1,Y.rust,.07),...t0(r,e,.12,Y.walnut)],table:(r,e)=>[e1(0,.7,0,r,.05,e,Y.oak,.02),...t0(r,e,.7,Y.oak,.06,.09),a2(0,.75,0,.13,.08,.07,Y.cream),H5(.03,.83,0,.05,Y.rust),H5(-.05,.83,.03,.05,Y.mustard)],roundtable:r=>[a2(0,.7,0,r/2,r/2,.05,Y.oak,32),a2(0,0,0,.05,.05,.7,Y.oak),a2(0,0,0,.3,.32,.03,Y.oak,24)],coffee:(r,e)=>[e1(0,.36,0,r,.05,e,Y.walnut,.02),...t0(r,e,.36,Y.walnut,.04),e1(-.2,.41,0,.26,.03,.2,Y.blue,0),a2(.22,.41,.05,.04,.035,.09,Y.cream)],chair:(r,e)=>[e1(0,.42,0,r,.05,e,Y.walnut,.02),e1(0,.47,-e/2+.03,r,.38,.04,Y.walnut,.02),...t0(r,e,.42,Y.walnut,.035,.04)],desk:(r,e)=>[e1(0,.7,0,r,.04,e,Y.oak,0),...t0(r,e,.7,Y.black,.04),e1(0,.86,-e/2+.16,.66,.38,.03,Y.black,0),e1(0,.74,-e/2+.17,.05,.14,.05,Y.black,0),e1(0,.74,.08,.42,.02,.14,Y.dark,0),e1(r/2-.22,.12,-.04,.34,.56,e-.16,Y.white)],counter:(r,e)=>{let t=Math.max(1,Math.round(r/.6)),i=r/t;return[e1(0,0,-.02,r,.1,e-.06,Y.dark,0),e1(0,.1,0,r,.76,e,Y.white,0),e1(0,.86,.01,r+.02,.04,e+.03,Y.oak,0),...Array.from({length:t},(C,n)=>e1(-r/2+i*(n+.5),.76,e/2+.01,i*.5,.02,.02,Y.steel,0)),...Array.from({length:t-1},(C,n)=>e1(-r/2+i*(n+1),.12,e/2,.012,.73,.006,"#c9c6be",0)),e1(-r/4,.9,0,.5,.012,.38,Y.steel,0),a2(-r/4,.9,-e/2+.09,.015,.015,.26,Y.steel,8),e1(r/4,.9,0,.56,.012,.46,Y.black,0)]},island:(r,e)=>[e1(0,0,0,r-.1,.86,e-.14,Y.blue),e1(0,.86,0,r,.05,e,Y.cream,.015),a2(r/4,.91,0,.15,.09,.08,Y.oak)],fridge:(r,e)=>[e1(0,0,0,r,1.85,e,"#c8ccd0",.03),e1(0,.7,e/2+.003,r-.02,.012,.01,Y.dark,0),e1(-r/2+.07,.82,e/2+.025,.025,.6,.03,Y.steel,0)],stove:(r,e)=>Z8(r,e,[e1(0,.16,e/2+.005,r-.1,.46,.012,Y.black,0),e1(0,.66,e/2+.03,r-.14,.02,.03,Y.steel,0),e1(0,.9,0,r-.06,.01,e-.08,Y.black,0)]),dishwasher:(r,e)=>Z8(r,e,[e1(0,.1,e/2+.005,r-.04,.62,.012,Y.steel,0),e1(0,.74,e/2+.005,r-.04,.09,.012,Y.black,0)]),washer:(r,e)=>Z8(r,e,[S0(new x5(.2,.2,.03,28).rotateX(Math.PI/2).translate(0,.42,e/2+.01),Y.steel),S0(new x5(.15,.15,.03,28).rotateX(Math.PI/2).translate(0,.42,e/2+.02),Y.black),e1(0,.74,e/2+.004,r-.08,.07,.01,"#d6d4ce",0)]),wardrobe:(r,e)=>{let t=Math.max(2,Math.round(r/.55)),i=r/t;return[e1(0,0,0,r,1.75,e,Y.cream),...Array.from({length:t-1},(C,n)=>e1(-r/2+i*(n+1),.05,e/2+.002,.012,1.65,.006,"#c9c2b2",0)),...Array.from({length:t},(C,n)=>e1(-r/2+i*(n+.5)+(n%2?-1:1)*i*.36,.8,e/2+.015,.018,.22,.02,Y.oak,0))]},shelf:(r,e)=>[e1(-r/2+.02,0,0,.04,1.5,e,Y.oak,0),e1(r/2-.02,0,0,.04,1.5,e,Y.oak,0),e1(0,0,-e/2+.01,r,1.5,.02,Y.oak,0),...[.04,.4,.76,1.12,1.47].map(t=>e1(0,t,0,r,.03,e,Y.oak,0)),...[.07,.43,.79,1.15].flatMap((t,i)=>Array.from({length:Math.floor((r-.2)/.09)},(C,n)=>(n*7+i*5)%9<6?e1(-r/2+.1+n*.09,t,0,.06,.2+(n*3+i)%4*.025,e-.12,[Y.rust,Y.blue,Y.mustard,Y.linen,Y.leaf][(n+i*2)%5],0):null).filter(Boolean))],dresser:(r,e)=>[e1(0,.12,0,r,.66,e,Y.oak),...t0(r,e,.12,Y.walnut),e1(0,.44,e/2,r-.04,.012,.006,Y.walnut,0),e1(0,.6,e/2+.01,.2,.02,.02,Y.black,0),e1(0,.28,e/2+.01,.2,.02,.02,Y.black,0),a2(-r/3,.78,0,.05,.07,.18,Y.rust)],toilet:(r,e)=>[e1(0,.36,-e/2+.1,r,.42,.18,"#fbfaf7",.03),a2(0,0,.06,.15,.12,.36,"#fbfaf7"),S0(new x5(.19,.17,.08,26).scale(1,1,1.25).translate(0,.4,.08),"#ffffff")],sink:(r,e)=>[e1(0,.35,0,r,.45,e,Y.oak),e1(0,.8,0,r+.02,.07,e+.02,"#fbfaf7",.02),a2(0,.865,.02,.16,.13,.01,"#cfd6d9",26),a2(0,.87,-e/2+.08,.014,.014,.17,Y.steel,8)],shower:(r,e)=>[e1(0,0,0,r,.05,e,"#dfe3e4",0),a2(-r/2+.1,.05,-e/2+.1,.015,.015,1.7,Y.steel,8),a2(-r/2+.24,1.7,-e/2+.24,.12,.12,.02,Y.steel)],bathtub:(r,e)=>[e1(0,0,0,r,.55,e,"#fbfaf7",.1),e1(0,.5,0,r-.16,.055,e-.16,"#bcdbe2",.02)],tv:(r,e)=>[e1(0,.12,0,r,.32,e,Y.walnut),...t0(r,e,.12,Y.black),e1(0,.44,0,.3,.05,.16,Y.black,0),e1(0,.5,-.04,r*.86,r*.5,.05,Y.black,.012)],plant:r=>[a2(0,0,0,r*.36,r*.27,.3,Y.pot),a2(0,.3,0,.02,.02,.2,Y.walnut,6),...Za(.62,r*2.2)],rug:(r,e)=>[e1(0,.006,0,r,.016,e,Y.rug,0),e1(0,.012,0,r-.24,.014,e-.24,"#d6a07a",0),e1(0,.017,0,r-.36,.012,e-.36,Y.rug,0)],lamp:()=>[],floorlamp:()=>[a2(0,0,0,.13,.14,.03,Y.black),a2(0,.03,0,.012,.012,1.25,Y.black,8)],speaker:(r,e)=>[e1(0,0,0,r*.5,.5,e*.5,Y.black),e1(0,.5,0,r,.28,e,"#34363d",.05)],vacuum:()=>[],sensor:()=>[e1(0,0,0,.09,.09,.09,Y.white,.02)],plug:()=>[e1(0,.02,0,.1,.1,.06,Y.white,.02)],printer3d:(r,e)=>[e1(0,0,0,r,.7,e,Y.dark),e1(0,.7,0,r,.08,e,Y.black),...[-1,1].flatMap(t=>[-1,1].map(i=>e1(t*(r/2-.03),.78,i*(e/2-.03),.05,.42,.05,Y.black,0))),e1(0,1.18,0,r,.06,e,Y.black,0),e1(0,.8,0,r-.14,.02,e-.14,Y.steel,0),e1(.02,.82,0,.14,.14,.14,"#e07a2f",.03)],radiator:(r,e)=>[e1(0,.12,0,r,.5,e*.5,Y.white,0),...Array.from({length:Math.floor(r/.1)},(t,i)=>e1(-r/2+.05+i*.1,.1,0,.06,.54,e,"#f7f5ef",.015))],fireplace:(r,e)=>[e1(0,0,0,r,.12,e,Y.dark,0),e1(0,.12,0,r*.6,.8,e*.85,Y.black,.03),e1(0,.35,e*.85/2,r*.42,.36,.02,"#e8792b",0),a2(0,.92,0,.07,.07,.9,Y.black,12)],stairs:(r,e)=>Array.from({length:10},(t,i)=>e1(0,0,-e/2+e/10*(i+.5),r,.13*(i+1),e/10,i%2?"#cfa06c":Y.oak,0)),lounger:(r,e)=>[e1(0,.25,.18,r,.08,e-.36,Y.linen,.03),e1(0,.3,-e/2+.22,r,.42,.1,Y.linen,.04),...t0(r,e,.25,Y.walnut)],tree:r=>[a2(0,0,0,.09,.13,.9,Y.walnut,10),H5(0,1.35,0,r*.42,Y.leaf,1.05),H5(r*.24,1.1,.1,r*.28,Y.leaf2),H5(-r*.22,1.15,-.1,r*.3,Y.leaf2)],hedge:(r,e)=>[e1(0,0,0,r,.8,e,Y.leaf,.12)],bbq:()=>[...t0(.5,.5,.6,Y.black,.03),H5(0,.68,0,.27,Y.black,.75,3),e1(0,.86,0,.12,.03,.03,Y.oak,0)],car:(r,e)=>[e1(0,.3,0,r,.5,e,Y.rust,.18),e1(0,.75,-.1,r-.22,.45,e*.55,"#2f3640",.18),...[-1,1].flatMap(t=>[-1,1].map(i=>S0(new x5(.31,.31,.2,20).rotateZ(Math.PI/2).translate(t*(r/2-.08),.31,i*e*.31),Y.black)))],bike:(r,e)=>[...[-1,1].map(t=>S0(new s7(.32,.02,8,28).rotateY(Math.PI/2).translate(0,.34,t*.52),Y.black)),e1(0,.6,0,.03,.04,.9,Y.rust,0),e1(0,.86,-.28,.12,.05,.24,Y.black,.02),e1(0,.92,.42,.5,.03,.03,Y.black,0),e1(0,.34,-.28,.03,.52,.03,Y.rust,0),e1(0,.34,.45,.03,.58,.03,Y.rust,0)]};function ti(r){let[e,t]=S8[r.kind]||[.4,.4],i=new Y1().makeRotationY((r.rot||0)*Math.PI/180).setPosition(r.x,0,r.y);return(ei[r.kind]||ei.sensor)(r.w||e,r.d||t).map(C=>C.applyMatrix4(i))}var _8={wood:"#b98a58",dark:"#6e4d36",tile:"#cfd2d1",concrete:"#a5a49f",carpet:"#b3a897",grass:"#6d8c4e",paving:"#a39d93",deck:"#96745a"},_a=r=>r.outdoor?"deck":{bath:"tile",kitchen:"tile",hall:"tile"}[r.kind]||"wood",b8={};function ba(r){if(b8[r])return b8[r];let e=512,t=document.createElement("canvas");t.width=t.height=e;let i=t.getContext("2d"),C=(V=>()=>(V=V*16807%2147483647)/2147483647)(r.length*991+7),n=V=>`rgba(${V>0?"255,255,255":"0,0,0"},${Math.abs(V)})`;if(i.fillStyle="#fff",i.fillRect(0,0,e,e),r==="wood"||r==="dark"||r==="deck"){let V=r==="deck"?14:12,o=e/V;for(let a=0;a<V;a++){let L=-C()*200;for(;L<e;){let d=r==="deck"?900:180+C()*190;i.fillStyle=n(-.03-C()*.17),i.fillRect(L,a*o,d,o),i.fillStyle="rgba(0,0,0,.28)",i.fillRect(L,a*o,1.5,o);for(let s=0;s<3;s++)i.fillStyle=n(-.05),i.fillRect(L,a*o+C()*o,d,1);L+=d}i.fillStyle=`rgba(0,0,0,${r==="deck"?.5:.22})`,i.fillRect(0,a*o,e,r==="deck"?3:1.5)}}else if(r==="tile"||r==="paving"){let V=r==="tile"?5:4,o=e/V;for(let a=0;a<V;a++)for(let L=0;L<V;L++)i.fillStyle=n(-C()*(r==="tile"?.05:.18)),i.fillRect(a*o,L*o,o,o);i.fillStyle=r==="tile"?"rgba(60,60,60,.28)":"rgba(30,30,20,.4)";for(let a=0;a<V;a++)i.fillRect(a*o,0,2.5,e),i.fillRect(0,a*o,e,2.5)}else{let V=r==="grass"?9e3:3500;for(let o=0;o<V;o++)i.fillStyle=n((C()-.6)*(r==="grass"?.4:.12)),i.fillRect(C()*e,C()*e,2,r==="grass"?6:2)}let H=new k0(t);return H.wrapS=H.wrapT=M3,H.colorSpace=z2,H.anisotropy=4,b8[r]=H}var wa=40,O8=class{constructor(e){this.b={x0:e.x0-1.5,y0:e.y0-1.5,x1:e.x1+1.5,y1:e.y1+1.5},this.w=this.b.x1-this.b.x0,this.h=this.b.y1-this.b.y0,this.k=Math.min(wa,1400/Math.max(this.w,this.h)),this.cv=document.createElement("canvas"),this.cv.width=Math.ceil(this.w*this.k),this.cv.height=Math.ceil(this.h*this.k),this.tex=new k0(this.cv),this.tex.flipY=!1,this.tex.generateMipmaps=!1,this.tex.minFilter=Z2,this.uni={uLM:{value:this.tex},uO:{value:new O},uB:{value:new o2(this.b.x0,this.b.y0,this.w,this.h)},uK:{value:1}}}draw(e,t){let i=this.cv.getContext("2d"),C=this.k;i.setTransform(1,0,0,1,0,0),i.globalCompositeOperation="source-over",i.fillStyle="#000",i.fillRect(0,0,this.cv.width,this.cv.height),i.globalCompositeOperation="lighter";for(let n of t){let H=Q2(e,n.x,n.y),[V,o,a]=n.rgb,L=(n.x-this.b.x0)*C,d=(n.y-this.b.y0)*C;i.save();let s=n.r||4;if(H){let l=(H.x-this.b.x0)*C,u=(H.y-this.b.y0)*C;i.beginPath(),i.rect(l,u,H.w*C,H.d*C),i.clip(),i.fillStyle=`rgba(${V},${o},${a},${.2*n.i})`,i.fillRect(l,u,H.w*C,H.d*C),s=Math.max(s,Math.hypot(H.w,H.d)*.7)}let M=i.createRadialGradient(L,d,0,L,d,s*C);for(let[l,u]of[[0,.72],[.12,.6],[.3,.34],[.6,.12],[1,0]])M.addColorStop(l,`rgba(${V},${o},${a},${u*n.i})`);i.fillStyle=M,i.fillRect(L-s*C,d-s*C,2*s*C,2*s*C),i.restore()}this.tex.needsUpdate=!0}apply(e){return e.onBeforeCompile=t=>{Object.assign(t.uniforms,this.uni),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vRP; varying vec3 vRN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRP=(modelMatrix*vec4(position,1.)).xyz; vRN=mat3(modelMatrix)*normal;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vRP; varying vec3 vRN; uniform sampler2D uLM; uniform vec3 uO; uniform vec4 uB; uniform float uK;`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
          { vec3 rp=vRP-uO; vec3 rn=normalize(vRN); vec2 q=(rp.xz+rn.xz*.13-uB.xy)/uB.zw;
            vec3 L=texture2D(uLM,q).rgb; L*=L; float up=rn.y>.5?1.:.62+.25*clamp(rp.y,0.,1.); if(rn.y<-.5) up=.2;
            reflectedLight.indirectDiffuse+=diffuseColor.rgb*L*uK*up; }`)},e.customProgramCacheKey=()=>"rm"+e.type,e}},P3=(r,e,t)=>new R1(r).lerp(new R1(e),Math.min(1,Math.max(0,t))),ri=r=>{let e=[[15,"#3f7fd0"],[19,"#5fb7b0"],[21.5,"#e8c55a"],[24,"#e8793a"],[27,"#c93b2f"]];if(r<=e[0][0])return new R1(e[0][1]);for(let t=1;t<e.length;t++)if(r<=e[t][0])return P3(e[t-1][1],e[t][1],(r-e[t-1][0])/(e[t][0]-e[t-1][0]));return new R1(e.at(-1)[1])},X9=class{constructor(e,t){this.host=e,this.cb=t,this.gl=new I9({antialias:!0,alpha:!0,powerPreference:"low-power"}),this.gl.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),this.gl.shadowMap.enabled=!0,this.gl.shadowMap.type=F0,this.gl.shadowMap.autoUpdate=!1,this.gl.toneMapping=m7,e.appendChild(this.gl.domElement),this.scene=new t7,this.cam=new D2(30,1,.5,300),this.cam.position.set(6,14,14),this.hemi=new d7("#fff","#998",1),this.sun=new p7("#fff",2),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.03,this.scene.add(this.hemi,this.sun,this.sun.target),this.ctl=new U9(this.cam,this.gl.domElement),Object.assign(this.ctl,{enableDamping:!0,dampingFactor:.12,maxPolarAngle:1.3,minDistance:3,maxDistance:90,zoomToCursor:!0}),this.ctl.addEventListener("change",()=>this.touch()),this.ctl.addEventListener("start",()=>{this.anim=null}),this.floors=[],this.az=.5,this.el=.98,this.env={},this.clock=0,this.dirty=2,this.taps(),this.ro=new ResizeObserver(()=>this.resize()),this.ro.observe(e),this.loop=this.loop.bind(this),this.gl.domElement.addEventListener("webglcontextrestored",()=>{for(let i of this.floors)i.lm.tex.needsUpdate=!0;this.gl.shadowMap.needsUpdate=!0,this.touch()})}start(){this.raf||(this.last=0,this.touch(),this.raf=requestAnimationFrame(this.loop))}stop(){cancelAnimationFrame(this.raf),this.raf=0}dispose(){this.stop(),this.ro.disconnect(),this.ctl.dispose(),this.clear(),this.sun.dispose(),this.pts&&(this.pts.geometry.dispose(),this.pts.material.dispose()),this.gl.dispose(),this.gl.forceContextLoss?.(),this.gl.domElement.remove()}touch(){this.dirty=2}clear(){for(let e of this.floors)e.g.traverse(t=>{t.geometry?.dispose(),t.material&&[].concat(t.material).forEach(i=>i.dispose())}),e.lm.tex.dispose(),this.scene.remove(e.g);this.floors=[]}build(e){this.plan=e,this.clear();for(let t of e.floors)this.floors.push(this.buildFloor(t));this.layout(),this.decorate(),this.resize(),this.gl.shadowMap.needsUpdate=!0,this.touch()}buildFloor(e){let t=e0(e),i=new O8(t),C=new X2,n={fl:e,b:t,lm:i,g:C,rooms:new Map,doors:[],lamps:[],tvs:[],vacs:[],deco:null},H=M=>i.apply(new I0({roughness:.85,metalness:0,...M})),V=(M,l,u=!0,p=!0)=>{let c=new S2(M,l);return c.castShadow=u,c.receiveShadow=p,C.add(c),c},o=t.x1-t.x0,a=t.y1-t.y0;n.plinth=V(e1(t.x0+o/2,-.42,t.y0+a/2,o+.9,.36,a+.9,"#ffffff",.08),H({vertexColors:!0,color:"#6f675d"}));for(let M of e.rooms){let l=M.floor&&_8[M.floor]?M.floor:_a(M),u=new L5(M.w,.06,M.d).translate(M.x+M.w/2,-.03,M.y+M.d/2),p=u.attributes.position,c=u.attributes.uv;for(let v=0;v<p.count;v++)c.setXY(v,p.getX(v)/2,p.getZ(v)/2);let A=V(u,H({color:_8[l],map:ba(l),roughness:l==="tile"?.5:.8}),!1);A.userData.room=M,A.userData.base=_8[l],n.rooms.set(M.id,A)}let L=[],d=[];for(let M of R3(e)){let l=M.b-M.a,u=(M.a+M.b)/2,p=M.ext?"#efe6d8":"#f3ede2",c=(A,v,f,S,g)=>g.push(M.o==="h"?e1(u,A,M.c,l,v,f,S,0):e1(M.c,A,u,f,v,l,S,0));c(-.06,M.h+.05,.12,p,L),c(M.h-.012,.022,.12+.004,"#ffffff",d)}L.length&&(V(J5(L),H({vertexColors:!0,roughness:.95})),n.caps=V(J5(d),H({vertexColors:!0,color:"#57504a"}),!1));for(let M of e.openings)this.opening(n,M,V,H);let s=[];for(let M of e.items)if(s.push(...ti(M)),M.kind==="lamp"||M.kind==="floorlamp"){let l=new I0({color:"#e9e2d4",emissive:"#000",roughness:.5}),u=M.kind==="lamp"?1.55:1.36,p=V(M.kind==="lamp"?new g3(.16,24,16):new x5(.13,.2,.26,24,1,!0),l,!1,!1);l.side=s5,p.position.set(M.x,u,M.y);let c=new A3(new P0({map:T8(),blending:D0,depthWrite:!1,transparent:!0,opacity:0}));c.scale.setScalar(1.5),c.position.copy(p.position),C.add(c),n.lamps.push({it:M,shade:p,halo:c})}else if(M.kind==="tv"){let l=(M.w||1.5)*.86,u=new d0({color:"#0c0d10"}),p=V(new B0(l-.05,l*.58-.06),u,!1,!1),c=(M.rot||0)*Math.PI/180;p.rotation.y=c,p.position.set(M.x-Math.sin(c)*.012,.5+l*.29,M.y-Math.cos(c)*.012),n.tvs.push({it:M,m:u})}else if(M.kind==="vacuum"){let l=new X2,u=new S2(J5([a2(0,.015,0,.17,.17,.08,"#2b2d33",32),a2(0,.095,0,.06,.06,.02,"#e07a2f",20)]),H({vertexColors:!0,roughness:.4}));u.castShadow=!0,l.add(u),l.position.set(M.x,0,M.y),C.add(l),n.vacs.push({it:M,v:l,on:!1})}return s.length&&V(J5(s),H({vertexColors:!0})),n.std=H,this.scene.add(C),n}opening(e,t,i,C){let n=t.dir==="h",H=t.w;if(t.type==="window"){let V=i(n?e1(t.x,.82,t.y,H,1.3-.82,.03,"#ffffff",0):e1(t.x,.82,t.y,.03,1.3-.82,H,"#ffffff",0),new I0({color:"#9fd0de",transparent:!0,opacity:.35,roughness:.1}),!1),o=[];for(let a of[-1,0,1])o.push(n?e1(t.x+a*(H-.04)/2,.82,t.y,.04,1.3-.82,.07,"#ffffff",0):e1(t.x,.82,t.y+a*(H-.04)/2,.07,1.3-.82,.04,"#ffffff",0));o.push(n?e1(t.x,1.3-.03,t.y,H,.03,.08,"#ffffff",0):e1(t.x,1.3-.03,t.y,.08,.03,H,"#ffffff",0)),i(J5(o),C({vertexColors:!0})),e.doors.push({op:t,glass:V})}else if(t.type==="door"){let V=new X2,o=new S2(J5([e1(H/2,.01,0,H-.03,1.3-.05,.045,"#ffffff",0),e1(H-.12,.95,0,.1,.025,.12,"#6b6e74",0)]),C({vertexColors:!0,color:t.entity?"#c98a4b":"#e9dfcf",roughness:.6}));o.castShadow=o.receiveShadow=!0,V.add(o),V.position.set(n?t.x-H/2:t.x,0,n?t.y:t.y+H/2);let a=n?0:Math.PI/2,L={op:t,p:V,base:a,a:t.entity?0:1.25,to:t.entity?0:1.25};V.rotation.y=a+L.a,e.g.add(V),e.doors.push(L)}}show(e){this.shown=e,this.layout(),this.frame()}layout(){let e=this.floors.filter(C=>!this.shown||C.fl.id===this.shown);this.floors.forEach(C=>{C.g.visible=e.includes(C)});let t=this.aspect()<1,i=0;for(let C of e){let n=C.b.x1-C.b.x0,H=C.b.y1-C.b.y0;t?C.g.position.set(-C.b.x0-n/2,0,-i-H-C.b.y0):C.g.position.set(i-C.b.x0,0,-C.b.y0-H/2),i+=(t?H:n)+1.9,C.g.updateMatrixWorld(!0),C.lm.uni.uO.value.copy(C.g.position)}this.gl.shadowMap.needsUpdate=!0,this.placeSun(),this.touch()}aspect(){return(this.host.clientWidth||1)/(this.host.clientHeight||1)}box3(e=.45){let t=new r5;for(let i of this.floors)i.g.visible&&(t.expandByPoint(new O(i.b.x0-e,-.3,i.b.y0-e).add(i.g.position)),t.expandByPoint(new O(i.b.x1+e,1.3,i.b.y1+e).add(i.g.position)));return t}floorOf(e){return this.floors.find(t=>t.rooms.has(e))}frame(e,t){let i;if(e){let u=this.floorOf(e);if(!u)return;let p=u.rooms.get(e).userData.room;i=new r5(new O(p.x,0,p.y).add(u.g.position),new O(p.x+p.w,1.3,p.y+p.d).add(u.g.position))}else i=this.box3();if(i.isEmpty())return;let C=this.cb.pads(),n=this.host.clientHeight||1,H=this.host.clientWidth||1,V={l:-1+2*C.l/H,r:1-2*C.r/H,b:-1+2*C.b/n,t:1-2*C.t/n},o=this.cam.clone(),a=i.getCenter(new O),L=this.aspect()<1?this.az*.42:this.az,d=new O(Math.sin(L)*Math.cos(this.el),Math.sin(this.el),Math.cos(L)*Math.cos(this.el));o.aspect=H/n,o.updateProjectionMatrix();let s=20,M=[0,1,2,3,4,5,6,7].map(u=>new O(u&1?i.max.x:i.min.x,u&2?i.max.y:i.min.y,u&4?i.max.z:i.min.z));for(let u=0;u<14;u++){o.position.copy(a).addScaledVector(d,s),o.lookAt(a),o.updateMatrixWorld();let p=M.map(T=>T.clone().project(o)),c=p.map(T=>T.x),A=p.map(T=>T.y),v=Math.min(...c),f=Math.max(...c),S=Math.min(...A),g=Math.max(...A),b=Math.max((f-v)/(V.r-V.l),(g-S)/(V.t-V.b)),m=Math.tan(o.fov*Math.PI/360)*s,Z=new O().setFromMatrixColumn(o.matrixWorld,0),w=new O().setFromMatrixColumn(o.matrixWorld,1);a.addScaledVector(Z,((v+f)/2-(V.l+V.r)/2)*m*o.aspect*.9).addScaledVector(w,((S+g)/2-(V.b+V.t)/2)*m*.9),s=Math.min(85,Math.max(4,s*(.15+.85*b)))}let l={p:a.clone().addScaledVector(d,s),t:a};t||matchMedia("(prefers-reduced-motion: reduce)").matches?(this.cam.position.copy(l.p),this.ctl.target.copy(l.t),this.anim=null,this.ctl.update()):this.anim={p0:this.cam.position.clone(),t0:this.ctl.target.clone(),...l,k:0},this.framed=!0,this.touch()}resize(){let e=this.host.clientWidth,t=this.host.clientHeight;if(!e||!t)return;let i=this.cam.aspect;this.cam.aspect=e/t,this.cam.updateProjectionMatrix(),this.gl.setSize(e,t),this.floors.length&&(i<1!=e/t<1&&this.layout(),(!this.framed||Math.abs(i-e/t)>.02)&&this.frame(this.cb.room(),!0),this.touch())}setState(e){let t=[];for(let C of this.floors)for(let n of C.lamps)n.want=e.light(n.it)||null,JSON.stringify(n.want)!==JSON.stringify(n.st||null)&&t.push([C,n]);let i=t.length>2&&!e.instant&&this.ready&&this.raf&&!matchMedia("(prefers-reduced-motion: reduce)").matches;if(this.wave=i?t.sort((C,n)=>C[1].it.y+C[1].it.x*.6-n[1].it.y-n[1].it.x*.6).map(([C,n],H)=>({f:C,l:n,at:this.clock+H*.16})):[],!i)for(let[,C]of t)C.st=C.want;this.ready=!0,this.s=e;for(let C of this.floors)this.lightFloor(C);for(let C of this.floors){for(let n of C.vacs)n.on=e.cleaning(n.it);for(let n of C.doors)n.op.entity&&(n.to=e.open(n.op)?1.35:0,n.glass&&(n.glass.material.color.set(n.to?"#ffb35c":"#9fd0de"),n.glass.material.opacity=n.to?.75:.35));for(let n of C.rooms.values()){n.userData.alarm=e.alarm(n.userData.room),n.userData.alarm||n.material.emissive.set("#000");let H=e.heat?e.temp(n.userData.room):null;n.material.color.copy(e.heat||e.power?H==null?new R1("#77736d"):ri(H):new R1(n.userData.base))}}this.heat=!!(e.heat||e.power),this.glow(e.power||[]),this.folk(e.people||[]),this.applyEnv(),this.touch()}glow(e){for(let t of this.floors){t.pw&&(t.g.remove(t.pw),t.pw.children.forEach(C=>C.material.dispose()),t.pw=null);let i=e.filter(C=>C.f===t.fl&&C.w>=1);if(i.length){t.pw=new X2,t.g.add(t.pw);for(let C of i){let n=Math.min(1,Math.log10(C.w+1)/3.4),H=new A3(new P0({map:T8(),color:P3("#ffd45c","#ff3b1f",n*n*1.3),blending:D0,depthWrite:!1,depthTest:!1,transparent:!0,opacity:.55+.45*n}));H.scale.setScalar(.5+2.4*n),H.position.set(C.x,.6,C.y),t.pw.add(H)}}}}folk(e){let t=this.floors[0];if(!t)return;let i=e.map(n=>n.id).join();if(i===t.folkSig&&t.ppl)return;let C=new Set((t.ppl?.children||[]).map(n=>n.userData.id));t.ppl&&(t.g.remove(t.ppl),t.ppl.children.forEach(n=>{n.geometry.dispose(),n.material.dispose()})),t.folkSig=i,t.ppl=new X2,t.g.add(t.ppl),t.spots=Jt(t.fl,e.length),e.forEach((n,H)=>{let V=t.spots[H];if(!V)return;let o=["#e0672f","#3f7fd0","#4f9d69","#c04f86","#d9a441","#7a63c7"][n.i%6],a=new S2(J5([a2(0,0,0,.09,.17,.62,o,24),H5(0,.76,0,.145,"#f0cfae",1,3)]),t.std({vertexColors:!0,roughness:.55}));a.castShadow=!0,a.position.set(V.x,0,V.y),a.userData.id=n.id,a.scale.setScalar(C.has(n.id)||!C.size?1:.02),t.ppl.add(a)}),this.gl.shadowMap.needsUpdate=!0}lightFloor(e){let t=this.s,i=[];for(let n of e.lamps){let H=n.st;n.shade.material.emissive.set(H?`rgb(${H.rgb.join()})`:"#000"),n.shade.material.emissiveIntensity=H?.7+H.i:0,n.halo.material.color.set(H?`rgb(${H.rgb.join()})`:"#fff"),H&&i.push({x:n.it.x,y:n.it.y,...H})}for(let n of e.rooms.values()){let H=t.roomLight(n.userData.room),V=n.userData.room;H&&i.push({x:V.x+V.w/2,y:V.y+V.d/2,...H})}for(let n of e.tvs){let H=t.active(n.it);if(n.m.color.set(H?"#7fb4ff":"#0c0d10"),H){let V=(n.it.rot||0)*Math.PI/180;i.push({x:n.it.x+Math.sin(V)*.7,y:n.it.y+Math.cos(V)*.7,rgb:[90,140,255],i:.4,r:2.2})}}let C=JSON.stringify(i);C!==e.sig&&(e.sig=C,e.lm.draw(e.fl,i))}setEnv(e){let t=this.env.snow!==e.snow||this.env.season!==e.season;this.env=e,t&&this.decorate(),this.applyEnv(),this.particles(),this.touch()}applyEnv(){let e=this.env;if(e.elev===void 0)return;let t=Math.min(1,Math.max(0,(e.elev+4)/16)),i=Math.exp(-(((e.elev-3)/7)**2)),C=e.dull||0;this.day=t,this.hemi.color.copy(P3("#8d9cc9","#eef4ff",t)),this.hemi.groundColor.copy(P3("#4a4754","#c9b79f",t)),this.hemi.intensity=(1+.87*t)*(this.heat?1.25:1),this.sun.color.copy(P3("#8fa6dc",P3("#fff3df","#ff9a52",i),t>.05?1:0)),this.sun.intensity=(.85+1.95*t)*(1-.6*C);for(let n of this.floors){n.lm.uni.uK.value=(2.9-1.9*t)*(this.heat?.35:1),n.plinth.material.color.set(e.snow?"#dfe7f0":"#6f675d"),n.caps&&n.caps.material.color.set(e.snow?"#eef4fb":"#57504a");for(let H of n.lamps)H.halo.material.opacity=H.st?(.75-.5*t)*(.4+.6*H.st.i):0}this.placeSun()}placeSun(){let e=this.env,t=this.box3();if(t.isEmpty())return;let i=t.getCenter(new O),C=t.getSize(new O).length()/2+.5,n=((e.elev>-4?e.az??200:215)-(this.plan?.north||0))*Math.PI/180,H=Math.max(.5,(e.elev>-4?e.elev||0:50)*Math.PI/180);this.sun.target.position.copy(i),this.sun.position.copy(i).add(new O(Math.sin(n)*Math.cos(H),Math.sin(H),-Math.cos(n)*Math.cos(H)).multiplyScalar(C+12));let V=this.sun.shadow.camera;Object.assign(V,{left:-C,right:C,top:C,bottom:-C,near:1,far:C*2+26}),V.updateProjectionMatrix(),this.gl.shadowMap.needsUpdate=!0}decorate(){let{season:e,snow:t}=this.env;for(let i of this.floors){i.deco&&(i.g.remove(i.deco),i.deco.traverse(L=>{L.geometry?.dispose(),L.material?.dispose()}));let C=i.deco=new X2;i.bulbs=null,i.g.add(C);let n=L=>{if(!L.length)return;let d=new S2(J5(L),i.std({vertexColors:!0}));d.castShadow=!0,C.add(d)},H=S5(i.fl).filter(L=>L.ext),V=[];if(e==="christmas"||e==="newyear"){let L=[];for(let M of H)for(let l=M.a+.1;l<M.b;l+=.34)L.push(M.o==="h"?[l,M.c-M.ext*-.09]:[M.c+M.ext*.09,l]);let d=new H7(new g3(.035,8,6),new d0,L.length),s=new Y1;L.forEach(([M,l],u)=>d.setMatrixAt(u,s.setPosition(M,1.3-.05-.07*Math.abs(Math.sin(u*.8)),l))),L.length&&(C.add(d),i.bulbs={m:d,cols:e==="christmas"?["#ffcf6b","#ff5a43","#6fe08a","#6fb3ff"]:["#ffd98a"]},this.twinkle(i,0))}let o=this.spot(i);if(e==="christmas"&&o){let[L,d]=o;V.push(a2(L,0,d,.05,.06,.2,"#6b4a32",8)),[[.48,.55,.15],[.38,.5,.5],[.27,.45,.85]].forEach(([s,M,l])=>V.push(a2(L,l,d,.02,s,M,"#2f6b41",14)));for(let s=0;s<16;s++){let M=s*2.4,l=s/16;V.push(H5(L+Math.cos(M)*(.44-l*.34),.24+l*.92,d+Math.sin(M)*(.44-l*.34),.04,["#e24b3b","#f2c14e","#e9e4da"][s%3]))}V.push(H5(L,1.34,d,.075,"#ffd45c",1,0)),[["#b53a32",.5,.1],["#e8b54a",.42,.42],["#4b6b94",-.5,.22]].forEach(([s,M,l])=>{Q2(i.fl,L+M,d+l)===Q2(i.fl,L,d)&&V.push(e1(L+M,0,d+l,.24,.17,.2,s,.015),e1(L+M,0,d+l,.04,.178,.205,"#f3e9d5",0))})}let a=i.fl.openings.filter(L=>L.type==="door"&&H.some(d=>d.o===L.dir&&Math.abs(d.c-(L.dir==="h"?L.y:L.x))<.1&&(L.dir==="h"?L.x:L.y)>d.a&&(L.dir==="h"?L.x:L.y)<d.b));for(let L of a){let d=H.find(M=>M.o===L.dir&&Math.abs(M.c-(L.dir==="h"?L.y:L.x))<.1),s=(M,l)=>L.dir==="h"?[L.x+M,L.y+d.ext*l]:[L.x+d.ext*l,L.y+M];if(e==="halloween")for(let M of[-.75,.75]){let[l,u]=s(M,.32);V.push(H5(l,.15,u,.17,"#e07a22",.82,2),a2(l,.27,u,.02,.03,.08,"#4b6b3a",6))}e==="easter"&&[-.8,-.62,.7,.88].forEach((M,l)=>{let[u,p]=s(M,.3);V.push(H5(u,.1,p,.08,["#f2d25c","#8fc1e3","#e79ab5","#a7cf8b"][l],1.35,2))})}if(t)for(let L of i.fl.rooms)L.outdoor&&V.push(e1(L.x+L.w/2,.001,L.y+L.d/2,L.w,.03,L.d,"#eef4fb",0));n(V)}this.gl.shadowMap.needsUpdate=!0}spot(e){let t=e.fl.rooms.filter(n=>!n.outdoor&&n.w>2.4&&n.d>2.4).sort((n,H)=>(H.kind==="living")-(n.kind==="living")||H.w*H.d-n.w*n.d);if(this.floors[0]!==e||!t[0])return null;let i=t[0],C=null;for(let n=i.x+.65;n<=i.x+i.w-.6;n+=.3)for(let H=i.y+.65;H<=i.y+i.d-.6;H+=.3){let V=Math.min(...e.fl.items.filter(L=>L.kind!=="rug"&&L.kind!=="lamp").map(L=>Math.hypot(L.x-n,L.y-H)-Math.max(L.w||.5,.5)/2),...e.fl.openings.map(L=>Math.hypot(L.x-n,L.y-H)),1.4),o=Math.min(n-i.x,i.x+i.w-n)+Math.min(H-i.y,i.y+i.d-H),a=Math.min(V,1.1)*3-o*.6;(!C||a>C.s)&&(C={s:a,p:[n,H]})}return C?.p}twinkle(e,t){let{m:i,cols:C}=e.bulbs,n=new R1;for(let H=0;H<i.count;H++)i.setColorAt(H,n.set(C[H%C.length]).multiplyScalar(.55+.6*Math.abs(Math.sin(t*.9+H*1.7))));i.instanceColor.needsUpdate=!0}particles(){let e=this.env.season==="newyear"&&this.day<.3?"fire":this.env.fall||null;if(e===this.pkind||(this.pts&&(this.scene.remove(this.pts),this.pts.geometry.dispose(),this.pts.material.dispose(),this.pts=null),this.pkind=e,!e))return;let t=e==="fire"?560:700,i=new Float32Array(t*3),C=new Float32Array(t*3).fill(1);for(let H=0;H<t*3;H++)i[H]=Math.random();let n=new g2;n.setAttribute("position",new p2(new Float32Array(t*3),3)),n.setAttribute("color",new p2(C,3)),this.pts=new V7(n,new v3({size:e==="snow"?.16:e==="rain"?.05:.13,map:T8(),transparent:!0,depthWrite:!1,vertexColors:!0,opacity:e==="rain"?.6:.95,color:e==="rain"?"#a9c8ee":"#fff",blending:e==="fire"?D0:X5})),this.pts.frustumCulled=!1,this.seed=i,this.scene.add(this.pts)}moveParticles(e){let t=this.pts.geometry.attributes.position,i=this.seed,C=this.box3(1.5),n=C.getSize(new O),H=t.count;if(this.pkind==="fire"){let V=this.pts.geometry.attributes.color,o=new R1;for(let a=0;a<H;a++){let L=Math.floor(a/80),d=e*.45+L*.37,s=Math.floor(d),M=d-s,l=A=>{let v=Math.sin((s*13.7+L*7.3+A)*91.7)*4758.5;return v-Math.floor(v)},u=i[a*3]*6.283,p=Math.acos(2*i[a*3+1]-1),c=1.7*(1-(1-M)**3)*(.8+.2*i[a*3+2]);t.setXYZ(a,C.min.x+n.x*l(1)+c*Math.sin(p)*Math.cos(u),3.4+2*l(2)+c*Math.cos(p)-M*M*.9,C.min.z+n.z*l(3)+c*Math.sin(p)*Math.sin(u)),o.setHSL(l(4),.9,.6).multiplyScalar(Math.max(0,1-M*M)),V.setXYZ(a,o.r,o.g,o.b)}V.needsUpdate=!0}else{let V=this.pkind==="snow"?.11:1.3,o=6;for(let a=0;a<H;a++){let L=1-(i[a*3+1]+e*V*(.7+.6*i[a*3]))%1;t.setXYZ(a,C.min.x+n.x*i[a*3]+(this.pkind==="snow"?.25*Math.sin(e*.8+a):0),L*o-.1,C.min.z+n.z*i[a*3+2])}}t.needsUpdate=!0}loop(e){this.raf=requestAnimationFrame(this.loop);let t=this.pts||this.wave?.length||this.floors.some(C=>C.g.visible&&([...C.rooms.values()].some(n=>n.userData.alarm)||C.vacs.some(n=>n.on)||C.bulbs));if(t&&!this.anim&&this.dirty<=0&&e-this.last<32)return;let i=Math.min(.1,(e-(this.last||e))/1e3);this.last=e,this.clock+=i,this.step(i),(this.dirty>0||t)&&(this.render(),this.dirty--)}step(e){if(this.anim){let t=this.anim;t.k=Math.min(1,t.k+e/.75);let i=1-(1-t.k)**3;this.cam.position.lerpVectors(t.p0,t.p,i),this.ctl.target.lerpVectors(t.t0,t.t,i),t.k>=1&&(this.anim=null),this.touch()}if(this.ctl.update(),this.wave?.length){let t=new Set;for(;this.wave.length&&this.wave[0].at<=this.clock;){let{f:i,l:C}=this.wave.shift();C.st=C.want,t.add(i)}for(let i of t)this.lightFloor(i);t.size&&(this.applyEnv(),this.touch())}for(let t of this.floors){for(let i of t.rooms.values())i.userData.alarm&&i.material.emissive.setRGB(.75*(.5+.5*Math.sin(this.clock*5)),.03,.02);for(let i of t.ppl?.children||[])i.scale.x<.99&&(i.scale.setScalar(Math.min(1,i.scale.x+e*2.5)),this.gl.shadowMap.needsUpdate=!0,this.touch());for(let i of t.doors)i.p&&Math.abs(i.a-i.to)>.004&&(i.a+=(i.to-i.a)*Math.min(1,e*5),i.p.rotation.y=i.base+i.a,this.gl.shadowMap.needsUpdate=!0,this.touch());t.bulbs&&t.g.visible&&this.twinkle(t,this.clock);for(let i of t.vacs)if(i.on)this.drive(t,i,e);else{let C=i.v.position,n=i.it.x-C.x,H=i.it.y-C.z,V=Math.hypot(n,H);if(V>.01){let o=Math.min(1,e*.9/V);C.x+=n*o,C.z+=H*o,this.gl.shadowMap.needsUpdate=!0,this.touch()}}}this.pts&&this.moveParticles(this.clock)}drive(e,t,i){let C=Q2(e.fl,t.it.x,t.it.y);if(!C)return;t.a??=.7;let n=t.v.position,H=n.x+Math.cos(t.a)*i*.45,V=n.z+Math.sin(t.a)*i*.45;H<C.x+.3||H>C.x+C.w-.3||V<C.y+.3||V>C.y+C.d-.3||e.fl.items.some(a=>!["rug","lamp","vacuum"].includes(a.kind)&&Math.hypot(a.x-H,a.y-V)<.55)?t.a+=1.9+Math.random():n.set(H,0,V),this.gl.shadowMap.needsUpdate=!0}render(){this.gl.render(this.scene,this.cam),this.cb.drawn()}project(e,t,i,C){let n=new O(t,i,C).add(e.g.position).project(this.cam);return{x:(n.x+1)/2*this.host.clientWidth,y:(1-n.y)/2*this.host.clientHeight,ok:n.z<1}}pick(e){let t=this.gl.domElement.getBoundingClientRect(),i=new u7;i.setFromCamera(new v1((e.clientX-t.left)/t.width*2-1,1-(e.clientY-t.top)/t.height*2),this.cam);let C=null;for(let H of this.floors)if(H.g.visible){for(let V of H.lamps)if(V.it.entity){let o=this.project(H,V.it.x,V.shade.position.y,V.it.y),a=Math.hypot(o.x-(e.clientX-t.left),o.y-(e.clientY-t.top));a<22&&(!C||a<C.d)&&(C={d:a,l:V})}}let n=i.intersectObjects(this.floors.filter(H=>H.g.visible).flatMap(H=>[...H.rooms.values()]))[0];return{lamp:C?.l.it,room:n?.object.userData.room}}taps(){let e=this.gl.domElement,t=null;e.addEventListener("pointerdown",C=>{if(t){t.multi=!0;return}t={x:C.clientX,y:C.clientY,id:C.pointerId,hold:setTimeout(()=>{t&&!t.moved&&!t.multi&&(t.held=!0,this.cb.hold(this.pick(C)))},550)}}),e.addEventListener("pointermove",C=>{t&&Math.hypot(C.clientX-t.x,C.clientY-t.y)>8&&(t.moved=!0,clearTimeout(t.hold))});let i=C=>{!t||C.pointerId!==t.id||(clearTimeout(t.hold),C.type==="pointerup"&&!t.moved&&!t.held&&!t.multi&&this.cb.tap(this.pick(C)),t=null)};e.addEventListener("pointerup",i),e.addEventListener("pointercancel",i)}},w8;function T8(){if(w8)return w8;let r=document.createElement("canvas");r.width=r.height=64;let e=r.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,.5)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),w8=new k0(r)}var Ci={all:["Hele huset","Whole home"],lights_on:["lys t\xE6ndt","lights on"],light_on:["lys t\xE6ndt","light on"],open:["\xE5ben","open"],nopen:["\xE5bne","open"],tonight:["I aften","Tonight"],edit:["Rediger","Edit"],done:["F\xE6rdig","Done"],save:["Gem","Save"],cancel:["Annuller","Cancel"],back:["Tilbage","Back"],heat:["Varme","Heat"],look:["Udseende","Look"],room_empty:["Ingen enheder i rummet endnu.","No devices in this room yet."],turn_off_all:["Sluk alt lys","Turn off all lights"],turn_off_room:["Sluk","Turn off"],turn_on_room:["T\xE6nd","Turn on"],welcome:["Lad os bygge dit hus","Let's build your home"],welcome_txt:["RoomMate kan lave et m\xF8bleret hus ud fra dine omr\xE5der i Home Assistant. Bagefter tr\xE6kker du rummene p\xE5 plads.","RoomMate can make a furnished home from your areas in Home Assistant. Then drag the rooms into place."],not_built:["Huset er ikke tegnet endnu. En administrator kan g\xF8re det.","The home isn't drawn yet. An administrator can do it."],build:["Byg fra mine omr\xE5der","Build from my areas"],scratch:["Tegn selv","Draw it myself"],pick_areas:["Hvilke omr\xE5der er rum i huset?","Which areas are rooms in your home?"],no_floor:["Uden etage","No floor"],room:["Rum","Room"],door:["D\xF8r","Door"],window:["Vindue","Window"],opening:["\xC5bning","Opening"],thing:["Ting","Thing"],floor:["Etage","Floor"],photo:["Foto","Photo"],more:["Mere","More"],name:["Navn","Name"],area:["Omr\xE5de","Area"],none:["Ingen","None"],width:["Bredde","Width"],depth:["Dybde","Depth"],outdoor:["Udend\xF8rs","Outdoor"],flooring:["Gulv","Flooring"],entity:["Enhed","Entity"],rotate:["Drej","Rotate"],del:["Slet","Delete"],copy:["Kopier","Copy"],undo:["Fortryd","Undo"],tap_wall:["Tryk p\xE5 en v\xE6g","Tap a wall"],choose_thing:["V\xE6lg en ting","Choose a thing"],photo_txt:["Skriv billedets bredde, og tryk Find rummene. Eller tegn oven p\xE5 billedet. Billedet bliver i din Home Assistant.","Enter the picture's width and tap Find the rooms. Or draw on top of it. The picture stays in your Home Assistant."],photo_w:["Billedets bredde i meter","Picture width in metres"],photo_pick:["V\xE6lg billede","Choose picture"],photo_del:["Fjern billedet","Remove picture"],export:["Hent som RoomMate-fil","Download as RoomMate file"],import:["Indl\xE6s plan eller plantegning","Import plan or floor plan"],find:["Find rummene","Find the rooms"],found:["rum fundet. Ret dem til, hvis noget er forkert.","rooms found. Adjust them if anything is wrong."],found0:["Fandt ingen rum. Tegn dem oven p\xE5 billedet.","No rooms found. Draw them on top of the picture."],export_img:["Hent som plantegning (billede)","Download as floor plan (picture)"],no_pdf:["PDF kan ikke l\xE6ses. Tag et sk\xE6rmbillede af plantegningen, og indl\xE6s det.","PDF can't be read. Take a screenshot of the floor plan and import that."],replace_rooms:["Skal rummene p\xE5 etagen erstattes?","Replace the rooms on this floor?"],rebuild:["Byg forfra fra omr\xE5der","Rebuild from areas"],home_name:["Husets navn","Home name"],north:["Op p\xE5 tegningen vender mod (0 = nord, 90 = \xF8st)","Up on the drawing faces (0 = north, 90 = east)"],season:["Pynt","Decorations"],auto:["F\xF8lger datoen","Follows the date"],off:["Ingen","None"],christmas:["Jul","Christmas"],newyear:["Nyt\xE5r","New Year"],halloween:["Halloween","Halloween"],easter:["P\xE5ske","Easter"],weather:["Vejr","Weather"],weather_ent:["Vejr-enhed","Weather entity"],saved:["Gemt","Saved"],save_fail:["Kunne ikke gemme","Couldn't save"],bad_file:["Filen er ikke en RoomMate-plan","That file isn't a RoomMate plan"],discard:["Vil du kassere \xE6ndringerne?","Discard your changes?"],replace:["Skal det erstatte huset, du har nu?","Replace your current home?"],menu:["Menu","Menu"],homes:["Dine huse","Your homes"],this_home:["Dette hus","This home"],new_home:["Nyt hus","New home"],in_sidebar:["Vis i sidemenuen","Show in sidebar"],clear:["Ryd huset, og tegn selv","Clear and draw it myself"],restore:["Gendan det forrige hus","Restore previous home"],undelete:["Gendan slettet","Restore deleted"],del_home:["Slet huset","Delete this home"],del_all:["Slet alle huse","Delete all homes"],del_yes:["Slet","Delete"],create:["Opret","Create"],start_over:["Start forfra","Start over"],file:["Fil","File"],danger:["Slet","Delete"],ask_clear:["Skal huset ryddes, s\xE5 du kan tegne forfra?","Clear this home so you can draw it again?"],ask_del:["Skal huset slettes?","Delete this home?"],ask_all:["Skal alle huse slettes?","Delete all homes?"],can_restore:["Du kan gendanne det fra menuen bagefter.","You can restore it from the menu afterwards."],clear_yes:["Ryd","Clear"],restored:["Gendannet","Restored"],deleted:["Slettet","Deleted"],no_home:["Huset findes ikke mere:","This home no longer exists:"],my_devices:["Dine enheder","Your devices"],furniture:["M\xF8bler","Furniture"],search:["S\xF8g","Search"],place_all:["S\xE6t alle ind","Add them all"],all_placed:["Alle enheder fra dine rum er sat ind.","Every device in your rooms has been added."],need_area:["Giv rummene et omr\xE5de, s\xE5 dukker deres enheder op her. Tryk p\xE5 et rum, og v\xE6lg Omr\xE5de.","Give your rooms an area and their devices show up here. Tap a room and choose Area."],no_hits:["Ingen fundet","Nothing found"],g_living:["Stue","Living room"],g_kitchen:["K\xF8kken og bad","Kitchen and bath"],g_bed:["Soverum og kontor","Bedroom and office"],g_out:["Udenfor","Outdoors"],g_tech:["Enheder","Devices"],furnish:["M\xF8bl\xE9r rummet","Furnish the room"],hidden:["Vis i rummet","Show in the room"],ask_off:["Skal den slukkes?","Turn it off?"],added:["sat ind","added"],no_space:["Der er ikke plads i rummet","There is no space in the room"],site:["Hent husets m\xE5l og retning","Get the home's size and direction"],site_txt:["Der sl\xE5s kun op, n\xE5r du trykker S\xF8g. Adressen sendes til Klimadatastyrelsens adresses\xF8gning, og koordinaterne til en kort-tjeneste (Overpass, private.coffee). Adressen gemmes ikke.","Nothing is looked up until you tap Search. The address goes to the Danish address service and the coordinates to a map service (Overpass, private.coffee). The address isn't saved."],place:["Sted","Place"],site_pick:["Hvilken bygning er det?","Which building is it?"],site_none:["Fandt ingen bygning p\xE5 stedet.","No building found at this place."],built:["bygget","built"],levels:["etager","floors"],away:["m v\xE6k","m away"],use:["Brug","Use"],site_done:["Retningen er sat, og husets omrids vises som stiplet linje i tegningen.","The direction is set, and the outline of the home shows as a dashed line in the drawing."],site_net:["Kort-tjenesten svarer ikke. Pr\xF8v igen om lidt.","The map service isn't answering. Try again in a moment."],conflict:["Huset er \xE6ndret et andet sted imens. Skal din udgave gemmes alligevel?","The home was changed somewhere else meanwhile. Save your version anyway?"],overwrite:["Gem min","Save mine"],too_big:["Planen fylder for meget. Fjern et foto, og pr\xF8v igen.","The plan is too large. Remove a photo and try again."],power:["Str\xF8m","Power"],replay:["Afspil dagen","Replay the day"],replay_load:["Henter det seneste d\xF8gn \u2026","Getting the last day \u2026"],replay_none:["Der er ingen historik at afspille.","There is no history to play."],replay_busy:["Afslut afspilningen for at styre enheder.","Close the replay to control devices."],play:["Afspil","Play"],yesterday:["i g\xE5r","yesterday"],today:["i dag","today"],time:["Tidspunkt","Time"],smoke:["R\xF8g","Smoke"],moisture:["Vand","Water"],gas:["Gas","Gas"],carbon_monoxide:["Kulilte","Carbon monoxide"],heat_dc:["Kraftig varme","High heat"],safety:["Fare","Danger"],open_long:["har v\xE6ret \xE5ben i","has been open for"],minutes:["min.","min"],hours:["timer","hours"],warnings:["Advarsler","Warnings"],open_min:["Advar, n\xE5r noget har st\xE5et \xE5bent i s\xE5 mange minutter (0 = aldrig)","Warn when something has been open for this many minutes (0 = never)"],show_people:["Vis dem, der er hjemme","Show who is home"],buttons:["V\xE6lg knapper","Choose buttons"],buttons_txt:["Scener og scripts, der skal st\xE5 som knapper over huset. De k\xF8rer med \xE9t tryk.","Scenes and scripts to show as buttons above the home. They run with one tap."],buttons_none:["Du har ingen scener eller scripts endnu.","You have no scenes or scripts yet."],started:["startet","started"],measured:["M\xE5lt lige nu","Measured now"],by_address:["Dansk adresse","Danish address"],by_zone:["Sted i Home Assistant","Place in Home Assistant"],address_ph:["Vejnavn og husnummer","Street and number"],address_none:["Fandt ingen adresse. Skriv vejnavn, husnummer og postnummer.","No address found. Enter street, number and postcode."],living_area:["m\xB2 bolig","m\xB2 living area"],bbr_key:["BBR afviste n\xF8glen. En ny n\xF8gle virker f\xF8rst efter et kvarter.","BBR refused the key. A new key works after about 15 minutes."],bbr_failed:["BBR svarer ikke lige nu.","BBR isn't answering right now."],bbr_tip:["Vil du ogs\xE5 have bygge\xE5r og areal? S\xE6t en gratis BBR-n\xF8gle ind under Indstillinger \u2192 Enheder og tjenester \u2192 RoomMate \u2192 Konfigurer.","Want the build year and area too? Add a free BBR key under Settings \u2192 Devices & services \u2192 RoomMate \u2192 Configure."],discard_yes:["Kass\xE9r","Discard"],replace_yes:["Erstat","Replace"],on:["T\xE6ndt","On"],offs:["Slukket","Off"],closed:["Lukket","Closed"],opens:["\xC5ben","Open"],unavailable:["Ikke tilg\xE6ngelig","Unavailable"],playing:["Afspiller","Playing"],start:["Start","Start"],dock:["K\xF8r hjem","Dock"],pause:["Pause","Pause"],failed:["Det virkede ikke","That didn't work"],stop:["Stop","Stop"],open_it:["\xC5bn","Open"],close_it:["Luk","Close"],docked:["I ladestationen","Docked"],cleaning:["G\xF8r rent","Cleaning"],paused:["Pause","Paused"],wood:["Tr\xE6","Wood"],dark:["M\xF8rkt tr\xE6","Dark wood"],tile:["Fliser","Tiles"],concrete:["Beton","Concrete"],carpet:["T\xE6ppe","Carpet"],grass:["Gr\xE6s","Grass"],paving:["Bel\xE6gning","Paving"],deck:["Tr\xE6terrasse","Decking"],hint:["Tr\xE6k rummene p\xE5 plads. Tr\xE6k i kanten for at \xE6ndre st\xF8rrelse.","Drag rooms into place. Drag an edge to resize."],del_floor:["Slet etagen","Delete floor"],webgl:["Browseren kan ikke vise 3D (WebGL mangler).","This browser can't show 3D (no WebGL)."]},E8={lamp:["Loftslampe","Ceiling lamp"],floorlamp:["Gulvlampe","Floor lamp"],tv:["TV","TV"],speaker:["H\xF8jttaler","Speaker"],vacuum:["Robotst\xF8vsuger","Robot vacuum"],sensor:["Sensor","Sensor"],plug:["Stikkontakt","Smart plug"],radiator:["Radiator","Radiator"],printer3d:["3D-printer","3D printer"],sofa:["Sofa","Sofa"],armchair:["L\xE6nestol","Armchair"],coffee:["Sofabord","Coffee table"],table:["Spisebord","Dining table"],roundtable:["Rundt bord","Round table"],chair:["Stol","Chair"],desk:["Skrivebord","Desk"],shelf:["Reol","Bookshelf"],dresser:["Kommode","Dresser"],wardrobe:["Kl\xE6deskab","Wardrobe"],bed:["Dobbeltseng","Double bed"],single:["Enkeltseng","Single bed"],rug:["Gulvt\xE6ppe","Rug"],plant:["Plante","Plant"],fireplace:["Br\xE6ndeovn","Fireplace"],stairs:["Trappe","Stairs"],counter:["K\xF8kkenbord","Kitchen counter"],island:["K\xF8kken\xF8","Kitchen island"],fridge:["K\xF8leskab","Fridge"],stove:["Komfur","Stove"],dishwasher:["Opvaskemaskine","Dishwasher"],washer:["Vaskemaskine","Washing machine"],toilet:["Toilet","Toilet"],sink:["H\xE5ndvask","Sink"],shower:["Brus","Shower"],bathtub:["Badekar","Bathtub"],lounger:["Liggestol","Lounger"],tree:["Tr\xE6","Tree"],hedge:["H\xE6k","Hedge"],bbq:["Grill","Barbecue"],car:["Bil","Car"],bike:["Cykel","Bike"]},R8=r=>{let e=(r||"en").startsWith("da")?0:1,t=i=>(Ci[i]||E8[i]||[i,i])[e];return t.lang=e?"en":"da",t},ul={...Ci,...E8},hl=Object.keys(E8),ni={g_living:["sofa","armchair","coffee","table","roundtable","chair","shelf","dresser","rug","plant","fireplace","stairs"],g_kitchen:["counter","island","fridge","stove","dishwasher","washer","toilet","sink","shower","bathtub"],g_bed:["bed","single","wardrobe","desk","printer3d"],g_out:["lounger","tree","hedge","bbq","car","bike"],g_tech:["lamp","floorlamp","tv","speaker","vacuum","radiator","sensor","plug"]};var M2=r=>(r||"").split(".")[0],q9=["unavailable","unknown"],Hi=["light","switch","fan","cover","climate","media_player","vacuum","lock","humidifier","binary_sensor","sensor"],Ta=["door","window","garage_door","opening","motion","occupancy","presence","smoke","moisture","gas","carbon_monoxide","heat","safety"],Oa=["temperature","humidity","carbon_dioxide","power","pm25","illuminance"],Ea=["smoke","moisture","gas","carbon_monoxide","heat","safety"],k3=["door","window","garage_door","opening"],R7={};function y5(r){if(R7.e===r.entities&&R7.d===r.devices&&R7.n===Object.keys(r.states).length)return R7.idx;let e={};for(let[i,C]of Object.entries(r.entities||{})){let n=C.area_id||r.devices?.[C.device_id]?.area_id,H=r.states[i],V=M2(i);if(!n||!H||C.hidden||C.entity_category||!Hi.includes(V))continue;let o=H.attributes.device_class;V==="binary_sensor"&&!Ta.includes(o)||V==="sensor"&&!Oa.includes(o)||(e[n]||=[]).push(i)}let t=i=>Hi.indexOf(M2(i));for(let i of Object.values(e))i.sort((C,n)=>t(C)-t(n));return R7={e:r.entities,d:r.devices,n:Object.keys(r.states).length,idx:e},e}var A2=(r,e)=>(r.states[e]?.attributes.friendly_name||r.entities?.[e]?.name||e).trim();function P7(r,e){let t=y5(r)[e]||[],i=r.states,C=new Set,n={lights:[],windows:[],doors:[],things:[]};for(let H of t){let V=M2(H),o=i[H].attributes,a=`${A2(r,H)} ${H}`.toLowerCase(),L=r.entities[H]?.device_id||H;if(V==="light"){!o.is_hue_group&&!Array.isArray(o.entity_id)&&n.lights.push(H);continue}if(V==="binary_sensor"){o.device_class==="window"?n.windows.push(H):k3.includes(o.device_class)&&n.doors.push(H);continue}if(C.has(L))continue;let d=null;V==="media_player"?d=o.device_class==="tv"||/\btv\b|fjernsyn|projektor|projector/.test(a)?"tv":"speaker":V==="vacuum"?d="vacuum":V==="climate"?d="radiator":(V==="switch"||V==="sensor")&&(d=/opvaske|dishwasher/.test(a)?"dishwasher":/vaskemaskine|tørretumbler|washer|dryer/.test(a)?"washer":/3d.?print|prusa|bambu|printer/.test(a)?"printer3d":null),!(!d||n.things.some(s=>s.kind===d&&["tv","vacuum","dishwasher","washer","printer3d"].includes(d)))&&(C.add(L),n.things.push({kind:d,entity:H}))}if(!n.lights.length){let H=t.find(V=>M2(V)==="light");H&&n.lights.push(H)}return n}function P8(r,e){let t=r.states[e];if(!t||t.state!=="on")return null;let i=t.attributes.brightness;return{rgb:t.attributes.rgb_color||[255,190,112],i:i==null?.9:.3+.7*i/255}}var B3=(r,e)=>{let t=r.states[e]?.state;return t==="on"||t==="open"||t==="opening"||t==="unlocked"},k8=(r,e)=>{let t=r.states[e]?.state;return!!t&&!["off","idle","standby","paused","docked","closed",...q9].includes(t)};function Y9(r,e){if(!e.area)return null;let i=r.areas?.[e.area]?.temperature_entity_id||(y5(r)[e.area]||[]).find(n=>M2(n)==="sensor"&&r.states[n].attributes.device_class==="temperature"),C=parseFloat(r.states[i]?.state);return Number.isFinite(C)?{v:C,c:/F/.test(r.states[i].attributes.unit_of_measurement||"")?(C-32)*5/9:C}:null}function B8(r){let e=Object.keys(r.states).find(i=>i.startsWith("sensor.")&&/menumate_(dagens_ret|today|tonight)/.test(i)),t=e&&r.states[e].state;return t&&![...q9,"","none","None"].includes(t)?{e,s:t}:null}function Vi(r,e,t=new Date){let i=r.states["sun.sun"],C=e.weather||Object.keys(r.states).find(a=>a.startsWith("weather.")),n=r.states[C],H=n?.state||"",V=t.getHours()+t.getMinutes()/60,o=parseFloat(n?.attributes.temperature)<=(/F/.test(n?.attributes.temperature_unit||"")?32:0);return{elev:i?.attributes.elevation??45*Math.sin((V-6)/12*Math.PI),az:i?.attributes.azimuth??V*15,fall:/snowy/.test(H)?"snow":/rain|pouring/.test(H)?"rain":null,snow:/snowy/.test(H)&&(o||!n?.attributes.temperature),dull:/cloudy|rain|pouring|fog|snowy|lightning/.test(H)&&!/partly/.test(H)?1:/partly/.test(H)?.4:0}}var k7=(r,e)=>`${e.toLocaleString(r.locale?.language||r.language||"en",{minimumFractionDigits:1,maximumFractionDigits:1})}\xB0`,Ra=r=>/F/.test(r.config?.unit_system?.temperature||""),oi=r=>Ra(r)?["59\xB0","81\xB0"]:["15\xB0","27\xB0"];function ai(r,e){let t=new Set(e.floors.flatMap(n=>[...n.items,...n.openings]).map(n=>n.entity).filter(Boolean)),i=[],C=new Set;return e.floors.forEach((n,H)=>n.rooms.forEach(V=>{if(!V.area||C.has(V.area))return;C.add(V.area);let o=P7(r,V.area);for(let[a,L]of[...o.lights.map(d=>["lamp",d]),...o.windows.map(d=>["window",d]),...o.doors.map(d=>["door",d]),...o.things.map(d=>[d.kind,d.entity])])!t.has(L)&&!(V.hide||[]).includes(L)&&i.push({kind:a,entity:L,room:V,fi:H})})),i}var I8=r=>r.floors.flatMap(e=>e.rooms.map(t=>[e,t])),Pa=(r,e)=>e.x>=r.x-.1&&e.x<=r.x+r.w+.1&&e.y>=r.y-.1&&e.y<=r.y+r.d+.1;function Li(r,e,t){let i=y5(r),C=[],n=new Set;for(let[V,o]of I8(e))for(let a of[...i[o.area]||[],...V.items.filter(L=>L.entity&&Pa(o,L)).map(L=>L.entity)]){let L=r.states[a];M2(a)!=="binary_sensor"||L?.state!=="on"||!Ea.includes(L.attributes.device_class)||n.has(a+o.id)||(n.add(a+o.id),C.push({kind:"danger",dc:L.attributes.device_class,entity:a,room:o}))}let H=e.openMin??15;if(H>0){for(let V of e.floors)for(let o of V.openings)if(o.entity&&B3(r,o.entity)&&!n.has(o.entity)){let a=(t-new Date(r.states[o.entity].last_changed))/6e4;a>=H&&(n.add(o.entity),C.push({kind:"open",entity:o.entity,opening:o.id,min:Math.round(a)}))}}return C}var si=(r,e)=>e.people===!1?[]:Object.keys(r.states).filter(t=>t.startsWith("person.")).sort().map((t,i)=>({id:t,i,home:r.states[t].state==="home",name:A2(r,t).split(" ")[0]})).filter(t=>t.home),Mi=(r,e)=>{let t=y5(r),i=new Set;for(let[,C]of I8(e))for(let n of t[C.area]||[])M2(n)==="sensor"&&r.states[n].attributes.device_class==="power"&&!C.hide?.includes(n)&&i.add(n);return[...i]};function F8(r,e){let t=y5(r),i=[],C=new Set,n=H=>r.entities?.[H]?.device_id;for(let[H,V]of I8(e))for(let o of t[V.area]||[]){let a=r.states[o];if(M2(o)!=="sensor"||a.attributes.device_class!=="power"||C.has(o)||V.hide?.includes(o))continue;let L=parseFloat(a.state)*(/^k/i.test(a.attributes.unit_of_measurement||"")?1e3:/^M/.test(a.attributes.unit_of_measurement||"")?1e6:1);if(!Number.isFinite(L))continue;C.add(o);let d=H.items.find(M=>M.entity&&(M.entity===o||n(o)&&n(M.entity)===n(o))),s=i.filter(M=>M.room===V&&!M.item).length;i.push({f:H,room:V,item:d,entity:o,w:L,x:d?d.x:V.x+V.w*(.3+.2*(s%3)),y:d?d.y:V.y+V.d*(.35+.2*Math.floor(s/3)),name:A2(r,o)})}return i}var D8=(r,e)=>{let t=r.locale?.language||r.language||"en";return Math.abs(e)>=1e3?`${(e/1e3).toLocaleString(t,{maximumFractionDigits:1})} kW`:`${Math.round(e).toLocaleString(t)} W`};var li="M11 9C8.79 9 7 10.79 7 13S8.79 17 11 17 15 15.21 15 13 13.21 9 11 9M11 15C9.9 15 9 14.11 9 13S9.9 11 11 11 13 11.9 13 13 12.11 15 11 15M7 4H14C16.21 4 18 5.79 18 8V9H16V8C16 6.9 15.11 6 14 6H7C5.9 6 5 6.9 5 8V20H16V18H18V22H3V8C3 5.79 4.79 4 7 4M19 10.5C19 10.5 21 12.67 21 14C21 15.1 20.1 16 19 16S17 15.1 17 14C17 12.67 19 10.5 19 10.5";var di="M13 14H11V9H13M13 18H11V16H13M1 21H23L12 2L1 21Z";var ci="M11,4H13V16L18.5,10.5L19.92,11.92L12,19.84L4.08,11.92L5.5,10.5L11,16V4Z";var pi="M9,11H15V8L19,12L15,16V13H9V16L5,12L9,8V11M2,20V4H4V20H2M20,20V4H22V20H20Z";var ui="M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z";var hi="M13,20H11V8L5.5,13.5L4.08,12.08L12,4.16L19.92,12.08L18.5,13.5L13,8V20Z";var mi="M20 19V3H4V19H2V21H22V19H20M16 9H18V11H16V9M14 11H6V9H14V11M18 7H16V5H18V7M14 5V7H6V5H14M6 19V13H14V14.82C13.55 15.14 13.25 15.66 13.25 16.25C13.25 17.22 14.03 18 15 18S16.75 17.22 16.75 16.25C16.75 15.66 16.45 15.13 16 14.82V13H18V19H6Z";var Ai="M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z";var fi="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z";var xi="M7,17L10.2,10.2L17,7L13.8,13.8L7,17M12,11.1A0.9,0.9 0 0,0 11.1,12A0.9,0.9 0 0,0 12,12.9A0.9,0.9 0 0,0 12.9,12A0.9,0.9 0 0,0 12,11.1M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22A10,10 0 0,1 2,12A10,10 0 0,1 12,2M12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4Z";var vi="M19,21H8V7H19M19,5H8A2,2 0 0,0 6,7V21A2,2 0 0,0 8,23H19A2,2 0 0,0 21,21V7A2,2 0 0,0 19,5M16,1H4A2,2 0 0,0 2,3V17H4V3H16V1Z";var gi="M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19M8,9H16V19H8V9M15.5,4L14.5,3H9.5L8.5,4H5V6H19V4H15.5Z";var Si="M8,3C6.89,3 6,3.89 6,5V21H18V5C18,3.89 17.11,3 16,3H8M8,5H16V19H8V5M13,11V13H15V11H13Z";var yi="M12,3C10.89,3 10,3.89 10,5H3V19H2V21H22V19H21V5C21,3.89 20.11,3 19,3H12M12,5H19V19H12V5M5,11H7V13H5V11Z";var Zi="M16,12A2,2 0 0,1 18,10A2,2 0 0,1 20,12A2,2 0 0,1 18,14A2,2 0 0,1 16,12M10,12A2,2 0 0,1 12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12M4,12A2,2 0 0,1 6,10A2,2 0 0,1 8,12A2,2 0 0,1 6,14A2,2 0 0,1 4,12Z";var _i="M12,11A1,1 0 0,0 11,12A1,1 0 0,0 12,13A1,1 0 0,0 13,12A1,1 0 0,0 12,11M12.5,2C17,2 17.11,5.57 14.75,6.75C13.76,7.24 13.32,8.29 13.13,9.22C13.61,9.42 14.03,9.73 14.35,10.13C18.05,8.13 22.03,8.92 22.03,12.5C22.03,17 18.46,17.1 17.28,14.73C16.78,13.74 15.72,13.3 14.79,13.11C14.59,13.59 14.28,14 13.88,14.34C15.87,18.03 15.08,22 11.5,22C7,22 6.91,18.42 9.27,17.24C10.25,16.75 10.69,15.71 10.89,14.79C10.4,14.59 9.97,14.27 9.65,13.87C5.96,15.85 2,15.07 2,11.5C2,7 5.56,6.89 6.74,9.26C7.24,10.25 8.29,10.68 9.22,10.87C9.41,10.39 9.73,9.97 10.14,9.65C8.15,5.96 8.94,2 12.5,2Z";var bi="M14,2L20,8V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V4A2,2 0 0,1 6,2H14M18,20V9H13V4H6V20H18M12,19L8,15H10.5V12H13.5V15H16L12,19Z";var wi="M14,2L20,8V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V4A2,2 0 0,1 6,2H14M18,20V9H13V4H6V20H18M12,12L16,16H13.5V19H10.5V16H8L12,12Z";var Ti="M7,2V13H10V22L17,10H13L17,2H7Z";var Oi="M10,5V10H9V5H5V13H9V12H10V17H9V14H5V19H12V17H13V19H19V17H21V21H3V3H21V15H19V10H13V15H12V9H19V5H10Z";var Ei="M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,4A8,8 0 0,1 20,12C20,14.4 19,16.5 17.3,18C15.9,16.7 14,16 12,16C10,16 8.2,16.7 6.7,18C5,16.5 4,14.4 4,12A8,8 0 0,1 12,4M14,5.89C13.62,5.9 13.26,6.15 13.1,6.54L11.81,9.77L11.71,10C11,10.13 10.41,10.6 10.14,11.26C9.73,12.29 10.23,13.45 11.26,13.86C12.29,14.27 13.45,13.77 13.86,12.74C14.12,12.08 14,11.32 13.57,10.76L13.67,10.5L14.96,7.29L14.97,7.26C15.17,6.75 14.92,6.17 14.41,5.96C14.28,5.91 14.15,5.89 14,5.89M10,6A1,1 0 0,0 9,7A1,1 0 0,0 10,8A1,1 0 0,0 11,7A1,1 0 0,0 10,6M7,9A1,1 0 0,0 6,10A1,1 0 0,0 7,11A1,1 0 0,0 8,10A1,1 0 0,0 7,9M17,9A1,1 0 0,0 16,10A1,1 0 0,0 17,11A1,1 0 0,0 18,10A1,1 0 0,0 17,9Z";var Ri="M13 5C15.21 5 17 6.79 17 9C17 10.5 16.2 11.77 15 12.46V11.24C15.61 10.69 16 9.89 16 9C16 7.34 14.66 6 13 6S10 7.34 10 9C10 9.89 10.39 10.69 11 11.24V12.46C9.8 11.77 9 10.5 9 9C9 6.79 10.79 5 13 5M20 20.5C19.97 21.32 19.32 21.97 18.5 22H13C12.62 22 12.26 21.85 12 21.57L8 17.37L8.74 16.6C8.93 16.39 9.2 16.28 9.5 16.28H9.7L12 18V9C12 8.45 12.45 8 13 8S14 8.45 14 9V13.47L15.21 13.6L19.15 15.79C19.68 16.03 20 16.56 20 17.14V20.5M20 2H4C2.9 2 2 2.9 2 4V12C2 13.11 2.9 14 4 14H8V12L4 12L4 4H20L20 12H18V14H20V13.96L20.04 14C21.13 14 22 13.09 22 12V4C22 2.9 21.11 2 20 2Z";var N8="M13.5,8H12V13L16.28,15.54L17,14.33L13.5,12.25V8M13,3A9,9 0 0,0 4,12H1L4.96,16.03L9,12H6A7,7 0 0,1 13,5A7,7 0 0,1 20,12A7,7 0 0,1 13,19C11.07,19 9.32,18.21 8.06,16.94L6.64,18.36C8.27,20 10.5,21 13,21A9,9 0 0,0 22,12A9,9 0 0,0 13,3";var Pi="M10,20V14H14V20H19V12H22L12,3L2,12H5V20H10Z";var ki="M12 3L2 12H5V20H10V14H14V15.11L19.43 9.68L12 3M21.04 11.14C20.9 11.14 20.76 11.2 20.65 11.3L19.65 12.3L21.7 14.35L22.7 13.35C22.91 13.14 22.91 12.79 22.7 12.58L21.42 11.3C21.32 11.2 21.18 11.14 21.04 11.14M19.06 12.88L13 18.94V21H15.06L21.11 14.93L19.06 12.88Z";var Bi="M19,19H5V5H19M19,3H5A2,2 0 0,0 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5A2,2 0 0,0 19,3M13.96,12.29L11.21,15.83L9.25,13.47L6.5,17H17.5L13.96,12.29Z";var U8="M12,2A7,7 0 0,0 5,9C5,11.38 6.19,13.47 8,14.74V17A1,1 0 0,0 9,18H15A1,1 0 0,0 16,17V14.74C17.81,13.47 19,11.38 19,9A7,7 0 0,0 12,2M9,21A1,1 0 0,0 10,22H14A1,1 0 0,0 15,21V20H9V21Z";var Ii="M15 14V16A1 1 0 0 1 14 17H10A1 1 0 0 1 9 16V14A5 5 0 1 1 15 14M14 18H10V19A1 1 0 0 0 11 20H13A1 1 0 0 0 14 19M7 19V18H5V19A1 1 0 0 0 6 20H7.17A2.93 2.93 0 0 1 7 19M5 10A6.79 6.79 0 0 1 5.68 7A4 4 0 0 0 4 14.45V16A1 1 0 0 0 5 17H7V14.88A6.92 6.92 0 0 1 5 10M17 18V19A2.93 2.93 0 0 1 16.83 20H18A1 1 0 0 0 19 19V18M18.32 7A6.79 6.79 0 0 1 19 10A6.92 6.92 0 0 1 17 14.88V17H19A1 1 0 0 0 20 16V14.45A4 4 0 0 0 18.32 7Z";var Fi="M12,17A2,2 0 0,0 14,15C14,13.89 13.1,13 12,13A2,2 0 0,0 10,15A2,2 0 0,0 12,17M18,8A2,2 0 0,1 20,10V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V10C4,8.89 4.9,8 6,8H7V6A5,5 0 0,1 12,1A5,5 0 0,1 17,6V8H18M12,3A3,3 0 0,0 9,6V8H15V6A3,3 0 0,0 12,3Z";var Di="M19,13H5V11H19V13Z";var Ni="M10,0.2C9,0.2 8.2,1 8.2,2C8.2,3 9,3.8 10,3.8C11,3.8 11.8,3 11.8,2C11.8,1 11,0.2 10,0.2M15.67,1A7.33,7.33 0 0,0 23,8.33V7A6,6 0 0,1 17,1H15.67M18.33,1C18.33,3.58 20.42,5.67 23,5.67V4.33C21.16,4.33 19.67,2.84 19.67,1H18.33M21,1A2,2 0 0,0 23,3V1H21M7.92,4.03C7.75,4.03 7.58,4.06 7.42,4.11L2,5.8V11H3.8V7.33L5.91,6.67L2,22H3.8L6.67,13.89L9,17V22H10.8V15.59L8.31,11.05L9.04,8.18L10.12,10H15V8.2H11.38L9.38,4.87C9.08,4.37 8.54,4.03 7.92,4.03Z";var Ui="M17.5,12A1.5,1.5 0 0,1 16,10.5A1.5,1.5 0 0,1 17.5,9A1.5,1.5 0 0,1 19,10.5A1.5,1.5 0 0,1 17.5,12M14.5,8A1.5,1.5 0 0,1 13,6.5A1.5,1.5 0 0,1 14.5,5A1.5,1.5 0 0,1 16,6.5A1.5,1.5 0 0,1 14.5,8M9.5,8A1.5,1.5 0 0,1 8,6.5A1.5,1.5 0 0,1 9.5,5A1.5,1.5 0 0,1 11,6.5A1.5,1.5 0 0,1 9.5,8M6.5,12A1.5,1.5 0 0,1 5,10.5A1.5,1.5 0 0,1 6.5,9A1.5,1.5 0 0,1 8,10.5A1.5,1.5 0 0,1 6.5,12M12,3A9,9 0 0,0 3,12A9,9 0 0,0 12,21A1.5,1.5 0 0,0 13.5,19.5C13.5,19.11 13.35,18.76 13.11,18.5C12.88,18.23 12.73,17.88 12.73,17.5A1.5,1.5 0 0,1 14.23,16H16A5,5 0 0,0 21,11C21,6.58 16.97,3 12,3Z";var zi="M14,19H18V5H14M6,19H10V5H6V19Z";var Gi="M20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18,2.9 17.35,2.9 16.96,3.29L15.12,5.12L18.87,8.87M3,17.25V21H6.75L17.81,9.93L14.06,6.18L3,17.25Z";var Wi="M8,5.14V19.14L19,12.14L8,5.14Z";var $i="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z";var Xi="M7.5,10.5A1.5,1.5 0 0,1 9,12A1.5,1.5 0 0,1 7.5,13.5C6.66,13.5 6,12.83 6,12A1.5,1.5 0 0,1 7.5,10.5M16.5,10.5A1.5,1.5 0 0,1 18,12A1.5,1.5 0 0,1 16.5,13.5A1.5,1.5 0 0,1 15,12A1.5,1.5 0 0,1 16.5,10.5M4.22,2H19.78C21,2 22,3 22,4.22V19.78A2.22,2.22 0 0,1 19.78,22H4.22C3,22 2,21 2,19.78V4.22A2.22,2.22 0 0,1 4.22,2M12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4Z";var qi="M12,2C14.65,2 17.19,3.06 19.07,4.93L17.65,6.35C16.15,4.85 14.12,4 12,4C9.88,4 7.84,4.84 6.35,6.35L4.93,4.93C6.81,3.06 9.35,2 12,2M3.66,6.5L5.11,7.94C4.39,9.17 4,10.57 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12C20,10.57 19.61,9.17 18.88,7.94L20.34,6.5C21.42,8.12 22,10.04 22,12A10,10 0 0,1 12,22A10,10 0 0,1 2,12C2,10.04 2.58,8.12 3.66,6.5M12,6A6,6 0 0,1 18,12C18,13.59 17.37,15.12 16.24,16.24L14.83,14.83C14.08,15.58 13.06,16 12,16C10.94,16 9.92,15.58 9.17,14.83L7.76,16.24C6.63,15.12 6,13.59 6,12A6,6 0 0,1 12,6M12,8A1,1 0 0,0 11,9A1,1 0 0,0 12,10A1,1 0 0,0 13,9A1,1 0 0,0 12,8Z";var Yi="M16.89,15.5L18.31,16.89C19.21,15.73 19.76,14.39 19.93,13H17.91C17.77,13.87 17.43,14.72 16.89,15.5M13,17.9V19.92C14.39,19.75 15.74,19.21 16.9,18.31L15.46,16.87C14.71,17.41 13.87,17.76 13,17.9M19.93,11C19.76,9.61 19.21,8.27 18.31,7.11L16.89,8.53C17.43,9.28 17.77,10.13 17.91,11M15.55,5.55L11,1V4.07C7.06,4.56 4,7.92 4,12C4,16.08 7.05,19.44 11,19.93V17.91C8.16,17.43 6,14.97 6,12C6,9.03 8.16,6.57 11,6.09V10L15.55,5.55Z";var Ki="M13.8 22H5C3.3 22 2 20.7 2 19V18H13.1C13 18.3 13 18.7 13 19C13 20.1 13.3 21.1 13.8 22M13.8 16H5V5C5 3.3 6.3 2 8 2H19C20.7 2 22 3.3 22 5V6H20V5C20 4.4 19.6 4 19 4S18 4.4 18 5V13.1C16.2 13.4 14.7 14.5 13.8 16M8 8H15V6H8V8M8 12H14V10H8V12M17 16V22L22 19L17 16Z";var Qi="M11,9H9V2H7V9H5V2H3V9C3,11.12 4.66,12.84 6.75,12.97V22H9.25V12.97C11.34,12.84 13,11.12 13,9V2H11V9M16,6V14H18.5V22H21V2C18.24,2 16,4.24 16,6Z";var Ji="M12.5 7C12.5 5.89 13.39 5 14.5 5H18C19.1 5 20 5.9 20 7V9.16C18.84 9.57 18 10.67 18 11.97V14H12.5V7M6 11.96V14H11.5V7C11.5 5.89 10.61 5 9.5 5H6C4.9 5 4 5.9 4 7V9.15C5.16 9.56 6 10.67 6 11.96M20.66 10.03C19.68 10.19 19 11.12 19 12.12V15H5V12C5 10.9 4.11 10 3 10S1 10.9 1 12V17C1 18.1 1.9 19 3 19V21H5V19H19V21H21V19C22.1 19 23 18.1 23 17V12C23 10.79 21.91 9.82 20.66 10.03Z";var ji="M12,12A3,3 0 0,0 9,15A3,3 0 0,0 12,18A3,3 0 0,0 15,15A3,3 0 0,0 12,12M12,20A5,5 0 0,1 7,15A5,5 0 0,1 12,10A5,5 0 0,1 17,15A5,5 0 0,1 12,20M12,4A2,2 0 0,1 14,6A2,2 0 0,1 12,8C10.89,8 10,7.1 10,6C10,4.89 10.89,4 12,4M17,2H7C5.89,2 5,2.89 5,4V20A2,2 0 0,0 7,22H17A2,2 0 0,0 19,20V4C19,2.89 18.1,2 17,2Z";var er="M18,18H6V6H18V18Z";var tr="M15 13V5A3 3 0 0 0 9 5V13A5 5 0 1 0 15 13M12 4A1 1 0 0 1 13 5V8H11V5A1 1 0 0 1 12 4Z";var ir="M16.95,16.95L14.83,14.83C15.55,14.1 16,13.1 16,12C16,11.26 15.79,10.57 15.43,10L17.6,7.81C18.5,9 19,10.43 19,12C19,13.93 18.22,15.68 16.95,16.95M12,5C13.57,5 15,5.5 16.19,6.4L14,8.56C13.43,8.21 12.74,8 12,8A4,4 0 0,0 8,12C8,13.1 8.45,14.1 9.17,14.83L7.05,16.95C5.78,15.68 5,13.93 5,12A7,7 0 0,1 12,5M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12C22,6.47 17.5,2 12,2Z";var rr="M12.5,8C9.85,8 7.45,9 5.6,10.6L2,7V16H11L7.38,12.38C8.77,11.22 10.54,10.5 12.5,10.5C16.04,10.5 19.05,12.81 20.1,16L22.47,15.22C21.08,11.03 17.15,8 12.5,8Z";var Cr="M2,2H8V4H16V2H22V8H20V16H22V22H16V20H8V22H2V16H4V8H2V2M16,8V6H8V8H6V16H8V18H16V16H18V8H16M4,4V6H6V4H4M18,4V6H20V4H18M4,18V20H6V18H4M18,18V20H20V18H18Z";var nr="M21 20V2H3V20H1V23H23V20M19 4V11H13V4M5 4H11V11H5M5 20V13H11V20M13 20V13H19V20Z";var Hr="M21 20V2H3V20H1V23H23V20M19 4V11H17V4M5 4H7V11H5M5 20V13H7V20M9 20V4H15V20M17 20V13H19V20Z";var Vr={edit:Gi,bulb:U8,bulbs:Ii,door:yi,window:Hr,food:Qi,heat:tr,back:ui,close:fi,undo:rr,room:Cr,doorc:Si,winc:nr,open:pi,sofa:Ji,photo:Bi,more:Zi,rotate:Yi,del:gi,copy:vi,plus:$i,light:U8,switch:Xi,fan:_i,cover:mi,climate:ir,media_player:ji,vacuum:qi,lock:Fi,humidifier:li,binary_sensor:Ni,sensor:Ei,play:Wi,pause:zi,up:hi,down:ci,stop:er,home:Pi,build:ki,file:wi,save:bi,image:Oi,compass:xi,bolt:Ti,clock:N8,warn:di,run:Ri,scene:Ui,script:Ki,restore:N8,check:Ai,minus:Di},G1=r=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${Vr[r]||Vr.sensor}"/></svg>`,h1=r=>String(r??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),or=`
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
.scale{position:absolute;left:12px;bottom:72px;display:flex;align-items:center;gap:7px;font-size:12px;font-weight:600;background:rgba(27,24,22,.86);padding:6px 11px;border-radius:14px}.scale i{width:84px;height:8px;border-radius:4px;background:linear-gradient(90deg,#3f7fd0,#5fb7b0,#e8c55a,#e8793a,#c93b2f)}
.menu{max-height:82%;z-index:6}.menu h3{font-size:14px;color:var(--dim);font-weight:600;margin:14px 8px 2px}.menu .rows{padding-bottom:18px}
.mi{display:flex;align-items:center;gap:12px;width:100%;min-height:50px;padding:0 8px;text-align:left;border-radius:12px;font-weight:600}.mi .ic{color:var(--dim)}.mi>span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.mi[aria-current=true]{background:#37302a}.mi[aria-current=true] .ic{color:var(--amber)}.mi.r,.mi.r .ic{color:#ff9b7d}
.menu input[type=text]{width:100%;height:46px;border-radius:12px;border:1px solid var(--line);background:#2a2521;padding:0 12px;font-size:16px}.nw{display:flex;gap:8px;padding:4px 8px}.nw input{flex:1;min-width:0}
.shade{position:absolute;inset:0;background:rgba(10,8,7,.5);z-index:5}.hello .ib{position:absolute;right:10px;top:10px}
.mi small{display:block;color:var(--dim);font-weight:500;font-size:13px}.pick{display:flex;flex-wrap:wrap;gap:8px;padding:0 12px 10px}.seg2{display:flex;gap:4px}.pick input{flex:1 1 140px;min-width:0;height:44px;border-radius:12px;border:1px solid var(--line);background:#2a2521;padding:0 12px;font-size:16px}.gh{font-size:13px;color:var(--dim);margin:6px 14px 0;font-weight:600}.nt{color:var(--dim);padding:0 14px 14px;margin:0}
.insp details{border-top:1px solid var(--line);padding-top:6px}.insp summary{min-height:44px;display:flex;align-items:center;font-weight:600;cursor:pointer}.gl{-webkit-touch-callout:none;-webkit-user-select:none;user-select:none}.hello select{width:100%;height:46px;border-radius:12px;border:1px solid var(--line);background:#2a2521;padding:0 12px;font-size:16px}.hello a{color:var(--amber)}.hello .mi small{white-space:normal}
.top2{top:64px}.chip.danger{background:#c93b2f;color:#fff}.chip.danger .ic{color:#fff}.chip.late{background:#8f4a16}.chip.late .ic{color:#ffd9a3}
.side{position:absolute;right:12px;bottom:calc(70px + env(safe-area-inset-bottom,0px));display:flex;flex-direction:column;gap:8px}.side .chip[aria-pressed=true]{background:var(--amber)}.side .chip[aria-pressed=true] .ic{color:#241703}
.pin.late{animation:pulse 1.2s infinite}@keyframes pulse{50%{transform-origin:center;box-shadow:0 0 0 9px rgba(242,116,44,.35)}}.lb.pw{background:rgba(201,59,47,.88)}.lb.who{background:rgba(246,239,227,.92);color:#241a10;font-size:12px;padding:1px 7px}
.player{position:absolute;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));background:rgba(27,24,22,.94);border-radius:20px;padding:8px 8px 10px;display:grid;grid-template-columns:44px minmax(0,1fr) 44px;align-items:center;gap:2px 6px;max-width:620px;margin:auto}.player b{text-align:center;font-variant-numeric:tabular-nums}.player .trk{position:relative;grid-column:1/-1;padding:0 8px}.player .act{position:absolute;left:18px;right:18px;top:7px;height:16px;border-radius:8px}.player input{position:relative;display:block}.player input::-webkit-slider-runnable-track{background:none!important}.player input::-moz-range-track{background:none!important}
.hello input[type=search]{width:100%;height:46px;border-radius:12px;border:1px solid var(--line);background:#2a2521;padding:0 12px;font-size:16px}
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
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}`;function ar(r,e,t,i){let C=e*t,n=new Float64Array(256);for(let y=0;y<C;y++)n[r[y]]++;let H=0,V=0,o=0,a=-1,L=128;for(let y=0;y<256;y++)H+=y*n[y];for(let y=0;y<256;y++){if(o+=n[y],!o||o===C)continue;V+=y*n[y];let P=V/o-(H-V)/(C-o),I=o*(C-o)*P*P;I>a&&(a=I,L=y)}let d=0;for(let y=0;y<=L;y++)d+=n[y];let s=d>C/2,M=new Uint8Array(C);for(let y=0;y<C;y++)M[y]=r[y]<=L!==s?1:0;let l=new Int32Array(C),u=new Uint8Array(C);for(let y=0;y<C;y++){if(!M[y]||u[y])continue;let P=0,I=0,D=e,K=0,r1=t,H1=0,u1=[];for(l[P++]=y,u[y]=1;P;){let F1=l[--P],Q1=F1%e,z1=F1/e|0;u1.push(F1),I++,Q1<D&&(D=Q1),Q1>K&&(K=Q1),z1<r1&&(r1=z1),z1>H1&&(H1=z1);for(let Q=-1;Q<=1;Q++)for(let n1=-1;n1<=1;n1++){let i1=Q1+n1,T1=z1+Q;if(i1<0||T1<0||i1>=e||T1>=t)continue;let P1=T1*e+i1;M[P1]&&!u[P1]&&(u[P1]=1,l[P++]=P1)}}if(Math.max(K-D,H1-r1)<i*.9)for(let F1 of u1)M[F1]=0}let p=new Float32Array(C),c=Math.SQRT2,A=1e6;for(let y=0;y<C;y++)p[y]=M[y]?0:A;for(let y=0;y<t;y++)for(let P=0;P<e;P++){let I=y*e+P,D=p[I];P&&(D=Math.min(D,p[I-1]+1)),y&&(D=Math.min(D,p[I-e]+1),P&&(D=Math.min(D,p[I-e-1]+c)),P<e-1&&(D=Math.min(D,p[I-e+1]+c))),p[I]=D}for(let y=t-1;y>=0;y--)for(let P=e-1;P>=0;P--){let I=y*e+P,D=p[I];P<e-1&&(D=Math.min(D,p[I+1]+1)),y<t-1&&(D=Math.min(D,p[I+e]+1),P<e-1&&(D=Math.min(D,p[I+e+1]+c)),P&&(D=Math.min(D,p[I+e-1]+c))),p[I]=D}let v=new Int32Array(C),f=new Int32Array(C),S=i*.53,g=0,b=0,m=0,Z=new Set;for(let y=0;y<C;y++){if(v[y]||p[y]<S)continue;m++;let P=0;for(l[P++]=y,v[y]=m;P;){let I=l[--P],D=I%e,K=I/e|0;f[b++]=I,(!D||!K||D===e-1||K===t-1)&&Z.add(m);for(let[r1,H1]of[[-1,D>0],[1,D<e-1],[-e,K>0],[e,K<t-1]])H1&&!v[I+r1]&&p[I+r1]>=S&&(v[I+r1]=m,l[P++]=I+r1)}}for(;g<b;){let y=f[g++],P=y%e,I=y/e|0;for(let[D,K]of[[-1,P>0],[1,P<e-1],[-e,I>0],[e,I<t-1]])K&&!v[y+D]&&!M[y+D]&&(v[y+D]=v[y],f[b++]=y+D)}let w=Array.from({length:m+1},()=>new Uint32Array(e)),T=Array.from({length:m+1},()=>new Uint32Array(t)),R=new Float64Array(m+1);for(let y=0;y<C;y++){let P=v[y];P&&(w[P][y%e]++,T[P][y/e|0]++,R[P]++)}let W=(y,P,I)=>{let D=0;for(let K=0;K<y.length;K++)if(D+=y[K],D>=P*I)return K;return y.length-1},$=[];for(let y=1;y<=m;y++){if(Z.has(y)||R[y]<i*i*1.2)continue;let P={x0:W(w[y],R[y],.012)/i,x1:(W(w[y],R[y],.988)+1)/i,y0:W(T[y],R[y],.012)/i,y1:(W(T[y],R[y],.988)+1)/i};P.x1-P.x0>.8&&P.y1-P.y0>.8&&$.push(P)}for(let[y,P]of[["x0","x1"],["y0","y1"]]){let I=$.flatMap(K=>[[K,y],[K,P]]).sort((K,r1)=>K[0][K[1]]-r1[0][r1[1]]),D=0;for(;D<I.length;){let K=D+1,r1=I[D][0][I[D][1]];for(;K<I.length&&I[K][0][I[K][1]]-r1<.4;)K++;let H1=I.slice(D,K).reduce((u1,[F1,Q1])=>u1+F1[Q1],0)/(K-D);for(let[u1,F1]of I.slice(D,K))u1[F1]=Math.round(H1*20)/20;D=K}}return $.filter(y=>y.x1-y.x0>.7&&y.y1-y.y0>.7).map(y=>({x:y.x0,y:y.y0,w:+(y.x1-y.x0).toFixed(2),d:+(y.y1-y.y0).toFixed(2)})).sort((y,P)=>y.y-P.y||y.x-P.x)}var Ia={lamp:["light","switch"],floorlamp:["light","switch"],tv:["media_player"],speaker:["media_player"],vacuum:["vacuum"],radiator:["climate","switch","sensor"],fireplace:["climate","switch","binary_sensor"]},Lr={bath:"#cfe0e2",kitchen:"#f0ddb4",living:"#f3d3b3",bed:"#dcd3e6",kid:"#d8e4c4",office:"#d3dcea",hall:"#e6ddcf",outdoor:"#c8d9ae",room:"#eadfce"},B7=r=>Math.round(r*10)/10,sr=r=>JSON.parse(JSON.stringify(r)),i0=(r,e,t,i,C="")=>new Promise(n=>{let H=document.createElement("div");H.className="hello",H.style.zIndex=8,H.innerHTML=`<div role="alertdialog"><h2>${h1(e)}</h2>${C?`<p>${h1(C)}</p>`:""}<div class="acts"><button class="btn p" data-y>${i}</button><button class="btn" data-n>${t("cancel")}</button></div></div>`,H.onclick=V=>{let o=V.target.closest("button");o&&(H.remove(),n("y"in o.dataset))},r.appendChild(H),H.querySelector("[data-n]").focus()}),Mr=async r=>{let e=JSON.parse(await r.text());if(!Array.isArray(e.floors)||!e.floors.length||!e.floors.every(t=>Array.isArray(t.rooms)&&Array.isArray(t.items)&&Array.isArray(t.openings)))throw new Error("plan");return{...E3(),...e}};function Q9(r,e,t,i,C){let n=Object.values(e.floors||{}).sort((d,s)=>(d.level??0)-(s.level??0)),H=Object.values(e.areas||{}),V=[...n.map(d=>({id:d.floor_id,name:d.name,areas:H.filter(s=>s.floor_id===d.floor_id)})),{id:null,name:t("no_floor"),areas:H.filter(d=>!d.floor_id||!e.floors?.[d.floor_id])}].filter(d=>d.areas.length),o=document.createElement("div");o.className="hello",o.innerHTML=`<div><h2>${t("pick_areas")}</h2>${V.map((d,s)=>`<h3>${h1(d.name)}</h3>${d.areas.map(M=>`<label class="ck"><input type="checkbox" data-g="${s}" value="${h1(M.area_id)}" ${(d.id||!n.length)&&!/server|netværk|network|system/i.test(M.name+d.name)?"checked":""}>${h1(M.name)}</label>`).join("")}`).join("")}<div class="acts"><button class="btn p" data-ok>${t("build")}</button><button class="btn" data-no>${t("cancel")}</button></div></div>`;let a=o.querySelector("[data-ok]"),L=()=>{a.disabled=!o.querySelector("input:checked")};o.addEventListener("change",L),L(),o.querySelector("[data-no]").onclick=()=>{o.remove()},a.onclick=()=>{let d=V.map((s,M)=>({name:s.id||n.length?s.name:t("floor")+" 1",areas:[...o.querySelectorAll(`input[data-g="${M}"]:checked`)].map(l=>({id:l.value,name:e.areas[l.value].name,...P7(e,l.value)}))}));o.remove(),i(Yt(d,"",C))},r.appendChild(o)}var K9=class{constructor(e,{plan:t,hass:i,t:C,floor:n,save:H,close:V,toast:o,picture:a}){this.pics=[],Object.assign(this,{host:e,hass:i,t:C,save:H,close:V,toast:o}),this.plan=this.lift(sr(t)),this.plan.floors.length||this.plan.floors.push({id:K2("f"),name:C("floor")+" 1",rooms:[],openings:[],items:[]}),this.fi=Math.max(0,this.plan.floors.findIndex(L=>L.id===n)),this.hist=[],this.tool=null,this.sel=null,this.ptr=new Map,this.orig=JSON.stringify(this.plan),this.el=document.createElement("div"),this.el.className="ed",this.el.innerHTML='<div class="hd"></div><div class="cv"><svg></svg><div class="hint"></div></div><div class="ft"></div>',e.appendChild(this.el),this.svg=this.el.querySelector("svg"),this.ft=this.el.querySelector(".ft"),this.events(),requestAnimationFrame(()=>{this.fit(),this.all(),a&&this.setPhoto(a)}),this.ro=new ResizeObserver(()=>{this.fitted||this.fit(),this.draw()}),this.ro.observe(this.svg)}lift(e){for(let t of e.floors)t.photo?.src?.startsWith("data:")&&(t.photo.src=`#${this.pics.push(t.photo.src)-1}`);return e}pic(e){return e[0]==="#"?this.pics[+e.slice(1)]:e}get f(){return this.plan.floors[this.fi]}remove(){this.ro.disconnect(),this.el.remove()}mark(){this.hist.push(JSON.stringify(this.plan)),this.hist.length>60&&this.hist.shift()}undo(){let e=this.hist.pop();e&&(this.plan=JSON.parse(e),this.fi=Math.min(this.fi,this.plan.floors.length-1),this.sel=null,this.all())}fit(){let e=this.svg.clientWidth,t=this.svg.clientHeight;if(!e||!t)return;let i=e0(this.f),C=i.x1-i.x0,n=i.y1-i.y0;this.s=Math.min((e-50)/C,(t-80)/n,110),this.ox=(e-C*this.s)/2-i.x0*this.s,this.oy=(t-n*this.s)/2+8-i.y0*this.s,this.fitted=!0}all(){this.head(),this.draw(),this.foot()}head(){let e=this.el.querySelector(".hd"),t=this.t;e.innerHTML=`<button class="ib" data-a="close" aria-label="${t("cancel")}">${G1("close")}</button><div class="scroll">${this.plan.floors.map((i,C)=>`<button class="tab" data-f="${C}" aria-pressed="${C===this.fi}">${h1(i.name)}</button>`).join("")}<button class="ib" data-a="addf" aria-label="${t("floor")}">${G1("plus")}</button></div><button class="ib" data-a="undo" aria-label="${t("undo")}" ${this.hist.length?"":"disabled style='opacity:.35'"}>${G1("undo")}</button><button class="btn p" data-a="save">${t("save")}</button>`,e.onclick=async i=>{let C=i.target.closest("button");if(C){if(C.dataset.f)+C.dataset.f===this.fi?this.panel("floor"):(this.fi=+C.dataset.f,this.sel=null,this.tool=null,this.fit(),this.all());else if(C.dataset.a==="undo")this.undo();else if(C.dataset.a==="addf"){this.mark();let n=this.f;this.plan.floors.push({id:K2("f"),name:`${t("floor")} ${this.plan.floors.length+1}`,rooms:[],openings:[],items:[]}),this.fi=this.plan.floors.length-1,this.sel=null,this.all()}else if(C.dataset.a==="close")(JSON.stringify(this.plan)===this.orig||await i0(this.el,t("discard"),t,t("discard_yes")))&&this.close();else if(C.dataset.a==="save"){C.disabled=!0;let n=sr(this.plan);for(let H of n.floors)H.photo&&(H.photo.src=this.pic(H.photo.src));for(let H of n.floors){let V=S5(H);H.openings=H.openings.filter(o=>V.some(a=>G0(a,o)))}n.floors=n.floors.filter(H=>H.rooms.length||H.items.length||n.floors.length===1),await this.save(n)?this.close():C.disabled=!1}}}}X(e){return e*this.s+this.ox}Y(e){return e*this.s+this.oy}draw(){if(!this.s)return;let e=this.f,t=this.s,i=l=>this.X(l).toFixed(1),C=l=>this.Y(l).toFixed(1),n=[],H=this.sel,V=this.svg.clientWidth,o=this.svg.clientHeight;for(let l=Math.ceil(-this.ox/t);l*t+this.ox<V;l++)n.push(`<line x1="${i(l)}" y1="0" x2="${i(l)}" y2="${o}" stroke="#e0d6c4"/>`);for(let l=Math.ceil(-this.oy/t);l*t+this.oy<o;l++)n.push(`<line x1="0" y1="${C(l)}" x2="${V}" y2="${C(l)}" stroke="#e0d6c4"/>`);e.photo&&n.push(`<image href="${h1(this.pic(e.photo.src))}" x="${i(e.photo.x)}" y="${C(e.photo.y)}" width="${e.photo.w*t}" height="${e.photo.w*e.photo.ratio*t}" preserveAspectRatio="none" opacity=".6" ${this.tool==="photo"?'data-photo="1"':""}/>`);let a=l=>l.toLocaleString(this.t.lang,{minimumFractionDigits:1,maximumFractionDigits:1}),L=this.plan.site;if(L){let l=e0(e),u=e.rooms.length?(l.x0+l.x1)/2:0,p=e.rooms.length?(l.y0+l.y1)/2:0;n.push(`<path pointer-events="none" d="M${L.poly.map(([c,A])=>`${i(u+c)} ${C(p+A)}`).join("L")}Z" fill="none" stroke="#2a55c8" stroke-width="2" stroke-dasharray="9 6"/>`)}for(let l of e.rooms)n.push(`<rect data-id="${h1(l.id)}" x="${i(l.x)}" y="${C(l.y)}" width="${l.w*t}" height="${l.d*t}" fill="${Lr[l.outdoor?"outdoor":l.kind]||Lr.room}" fill-opacity="${e.photo?.45:1}" ${l.outdoor?'stroke="#8fa56f" stroke-dasharray="6 5" stroke-width="2"':""}/>`);for(let l of R3(e)){let u=l.o==="h",p=Math.max(4,.12*t);n.push(u?`<rect pointer-events="none" x="${i(l.a)}" y="${this.Y(l.c)-p/2}" width="${(l.b-l.a)*t}" height="${p}" fill="${l.h<1?"#b8d3dc":"#4a4038"}"/>`:`<rect pointer-events="none" x="${this.X(l.c)-p/2}" y="${C(l.a)}" width="${p}" height="${(l.b-l.a)*t}" fill="${l.h<1?"#b8d3dc":"#4a4038"}"/>`)}let d=[...e.items].sort((l,u)=>(u.kind==="rug")-(l.kind==="rug"));for(let l of d){let[u,p]=j5(l),c=H===l.id,A=["lamp","floorlamp"].includes(l.kind),v=c?"#f2742c":l.entity?"#a5601b":"#8d7d6a";if(A)n.push(`<circle data-id="${h1(l.id)}" cx="${i(l.x)}" cy="${C(l.y)}" r="${Math.max(9,.2*t)}" fill="${l.entity?"#ffc861":"#fff"}" stroke="${v}" stroke-width="2.5"/>`);else{let f=Math.max(u,p)<.3,S=f?.3:u,g=f?.3:p;n.push(`<rect data-id="${h1(l.id)}" x="${i(l.x-S/2)}" y="${C(l.y-g/2)}" width="${S*t}" height="${g*t}" rx="${Math.min(6,.07*t)}" fill="${c?"#ffe3cc":l.kind==="rug"?"#e3b79e":"#fffaf0"}" fill-opacity="${l.kind==="rug"?.6:.95}" stroke="${v}" stroke-width="${c?2.5:1.4}"/>`);let b=(l.rot||0)*Math.PI/180,m=((l.rot||0)%180?u:p)/2-.07;if(!f&&l.kind!=="rug"){let Z=l.x-Math.sin(b)*m,w=l.y-Math.cos(b)*m,T=((l.rot||0)%180?p:u)/2-.06;n.push(`<line pointer-events="none" x1="${i(Z-Math.cos(b)*T)}" y1="${C(w-Math.sin(b)*T)}" x2="${i(Z+Math.cos(b)*T)}" y2="${C(w+Math.sin(b)*T)}" stroke="${v}" stroke-width="2.5" stroke-linecap="round"/>`)}}}for(let l of e.rooms){let u=Math.max(11,Math.min(15,l.w*t/(l.name.length*.62+1)));n.push(`<text pointer-events="none" x="${i(l.x+l.w/2)}" y="${C(l.y+l.d/2)}" text-anchor="middle" font-size="${u}" font-weight="700" fill="#33291f" stroke="#f8f1e4" stroke-width="4" stroke-linejoin="round" paint-order="stroke">${h1(l.name)}</text>`)}let s=S5(e);for(let l of e.openings){let u=l.dir==="h",p=H===l.id,c=!s.some(f=>G0(f,l)),A=c?"#c8321e":p?"#f2742c":l.entity?"#a5601b":"#7d8d92";n.push(`<line pointer-events="none" x1="${i(l.x-(u?l.w/2:0))}" y1="${C(l.y-(u?0:l.w/2))}" x2="${i(l.x+(u?l.w/2:0))}" y2="${C(l.y+(u?0:l.w/2))}" stroke="${A}" stroke-width="${l.type==="opening"?2:l.type==="window"?5:3}" ${l.type==="opening"?'stroke-dasharray="5 5"':""}/>`),l.type==="door"&&n.push(`<path pointer-events="none" d="${u?`M${i(l.x-l.w/2)} ${C(l.y)} V${C(l.y-l.w)} A${l.w*t} ${l.w*t} 0 0 1 ${i(l.x+l.w/2)} ${C(l.y)}`:`M${i(l.x)} ${C(l.y+l.w/2)} H${i(l.x-l.w)} A${l.w*t} ${l.w*t} 0 0 1 ${i(l.x)} ${C(l.y-l.w/2)}`}" fill="none" stroke="${A}" stroke-width="1.6"/>`);let v=26;n.push(u?`<rect data-id="${h1(l.id)}" x="${i(l.x-l.w/2)}" y="${this.Y(l.y)-v/2}" width="${l.w*t}" height="${v}" fill="transparent"/>`:`<rect data-id="${h1(l.id)}" x="${this.X(l.x)-v/2}" y="${C(l.y-l.w/2)}" width="${v}" height="${l.w*t}" fill="transparent"/>`)}let M=e.rooms.find(l=>l.id===H);if(M){n.push(`<rect pointer-events="none" x="${i(M.x)}" y="${C(M.y)}" width="${M.w*t}" height="${M.d*t}" fill="none" stroke="#f2742c" stroke-width="3"/>`);for(let[l,u,p]of[["n",M.x+M.w/2,M.y],["s",M.x+M.w/2,M.y+M.d],["w",M.x,M.y+M.d/2],["e",M.x+M.w,M.y+M.d/2]])n.push(`<circle data-h="${l}" cx="${i(u)}" cy="${C(p)}" r="22" fill="transparent"/><circle pointer-events="none" cx="${i(u)}" cy="${C(p)}" r="8.5" fill="#fff" stroke="#f2742c" stroke-width="3"/>`);n.push(`<text pointer-events="none" x="${i(M.x+M.w/2)}" y="${this.Y(M.y+M.d/2)+17}" text-anchor="middle" font-size="12" font-weight="600" fill="#6d5f4e" stroke="#f8f1e4" stroke-width="3" paint-order="stroke">${a(M.w)} \xD7 ${a(M.d)} m</text>`)}this.svg.innerHTML=n.join(""),this.el.querySelector(".hint").textContent=["door","window","opening"].includes(this.tool)?this.t("tap_wall"):!H&&e.rooms.length&&!this.tool?this.t("hint"):""}find(e){let t=this.f;for(let i of["rooms","openings","items"]){let C=t[i].find(n=>n.id===e);if(C)return{o:C,k:i}}return null}events(){let e=C=>{let n=this.svg.getBoundingClientRect();return{px:C.clientX-n.left,py:C.clientY-n.top}},t=C=>({x:(C.px-this.ox)/this.s,y:(C.py-this.oy)/this.s});this.svg.addEventListener("pointerdown",C=>{this.svg.setPointerCapture(C.pointerId);let n=e(C);if(this.ptr.set(C.pointerId,n),this.ptr.size===2){this.drag?.moved&&this.drag.snap&&(this.plan=JSON.parse(this.drag.snap),this.hist.pop());let[a,L]=[...this.ptr.values()];this.drag=null,this.pinch={d:Math.hypot(a.px-L.px,a.py-L.py),s:this.s,w:t({px:(a.px+L.px)/2,py:(a.py+L.py)/2})};return}let H=t(n),V=C.target;if(["door","window","opening"].includes(this.tool)){let a=x8(this.f,H.x,H.y);if(a){this.mark();let L={id:K2("o"),type:this.tool,...G9(a,this.tool==="door"?.85:1.3)};this.f.openings.push(L),this.sel=L.id,this.tool=null,this.all()}return}let o={p:n,q:H,snap:JSON.stringify(this.plan)};if(V.dataset.photo)o.type="photo",o.o={...this.f.photo};else if(V.dataset.h)o.type="edge",o.h=V.dataset.h,this.edge(o);else if(V.dataset.id){o.type="obj",o.id=V.dataset.id;let a=this.find(o.id);o.o={...a.o},o.k=a.k,a.k==="rooms"&&this.grab(o,a.o)}else o.type="pan",o.ox=this.ox,o.oy=this.oy;this.drag=o}),this.svg.addEventListener("pointermove",C=>{if(!this.ptr.has(C.pointerId))return;let n=e(C);if(this.ptr.set(C.pointerId,n),this.pinch&&this.ptr.size===2){let[L,d]=[...this.ptr.values()],s=this.pinch;return this.s=Math.min(260,Math.max(12,s.s*Math.hypot(L.px-d.px,L.py-d.py)/s.d)),this.ox=(L.px+d.px)/2-s.w.x*this.s,this.oy=(L.py+d.py)/2-s.w.y*this.s,this.draw()}let H=this.drag;if(!H)return;if(!H.moved){if(Math.hypot(n.px-H.p.px,n.py-H.p.py)<6)return;H.moved=!0,H.type!=="pan"&&this.hist.push(H.snap),H.id&&this.sel!==H.id&&(this.sel=H.id)}let V=t(n),o=V.x-H.q.x,a=V.y-H.q.y;if(H.type==="pan")this.ox=H.ox+n.px-H.p.px,this.oy=H.oy+n.py-H.p.py;else if(H.type==="photo")this.f.photo.x=H.o.x+o,this.f.photo.y=H.o.y+a;else if(H.type==="edge")this.moveEdge(H,H.h==="n"||H.h==="s"?a:o);else if(H.k==="rooms")this.moveRoom(H,o,a);else{let L=this.find(H.id).o;if(H.k==="openings"){let d=x8(this.f,H.o.x+o,H.o.y+a,1.2);d&&Object.assign(L,G9(d,H.o.w))}else this.moveItem(L,H.o.x+o,H.o.y+a)}this.draw()});let i=C=>{this.ptr.delete(C.pointerId),this.ptr.size<2&&(this.pinch=null);let n=this.drag;this.drag=null,n&&(!n.moved&&C.type==="pointerup"&&(n.type==="obj"?this.sel=n.id:n.type==="pan"&&(this.sel=null,this.pan=null)),this.all())};this.svg.addEventListener("pointerup",i),this.svg.addEventListener("pointercancel",i),this.svg.addEventListener("wheel",C=>{C.preventDefault();let n=e(C),H=t(n);this.s=Math.min(260,Math.max(12,this.s*(C.deltaY<0?1.12:.89))),this.ox=n.px-H.x*this.s,this.oy=n.py-H.y*this.s,this.draw()},{passive:!1})}onEdge(e,t){return t.dir==="h"?(Math.abs(t.y-e.y)<.12||Math.abs(t.y-e.y-e.d)<.12)&&t.x>e.x&&t.x<e.x+e.w:(Math.abs(t.x-e.x)<.12||Math.abs(t.x-e.x-e.w)<.12)&&t.y>e.y&&t.y<e.y+e.d}grab(e,t){let i=this.f,C=i.rooms.filter(n=>n.id!==t.id&&!n.outdoor);e.with=[...i.items.filter(n=>Q2(i,n.x,n.y)?.id===t.id),...i.openings.filter(n=>this.onEdge(t,n)&&!C.some(H=>this.onEdge(H,n)))].map(n=>({id:n.id,x:n.x,y:n.y}))}moveRoom(e,t,i){let C=this.f,n=this.find(e.id).o,H=C.rooms.filter(o=>o.id!==e.id),V=(o,a,L)=>{let d=B7(o),s=.22;for(let M of L)for(let l of[M,M-a])Math.abs(l-o)<s&&(s=Math.abs(l-o),d=l);return d};n.x=V(e.o.x+t,n.w,H.flatMap(o=>[o.x,o.x+o.w])),n.y=V(e.o.y+i,n.d,H.flatMap(o=>[o.y,o.y+o.d]));for(let o of e.with){let a=this.find(o.id).o;a.x=o.x+n.x-e.o.x,a.y=o.y+n.y-e.o.y}}edge(e){let t=this.f,i=this.find(this.sel).o,C=e.h==="n"||e.h==="s",n={n:i.y,s:i.y+i.d,w:i.x,e:i.x+i.w}[e.h],H=V=>C?V.x<i.x+i.w-.05&&V.x+V.w>i.x+.05:V.y<i.y+i.d-.05&&V.y+V.d>i.y+.05;e.c=n,e.horiz=C,e.parts=[];for(let V of t.rooms){if(V!==i&&!H(V))continue;let o=C?V.y:V.x,a=C?V.d:V.w;Math.abs(o-n)<.06?e.parts.push({id:V.id,side:"lo",lo:o,len:a}):Math.abs(o+a-n)<.06&&e.parts.push({id:V.id,side:"hi",lo:o,len:a})}e.ops=t.openings.filter(V=>V.dir===(C?"h":"v")&&Math.abs((C?V.y:V.x)-n)<.12).map(V=>V.id),e.min=Math.max(...e.parts.filter(V=>V.side==="hi").map(V=>V.lo+.8),-1e3),e.max=Math.min(...e.parts.filter(V=>V.side==="lo").map(V=>V.lo+V.len-.8),1e3),e.lines=t.rooms.filter(V=>!e.parts.some(o=>o.id===V.id)).flatMap(V=>C?[V.y,V.y+V.d]:[V.x,V.x+V.w])}moveEdge(e,t){let i=B7(e.c+t);for(let C of e.lines)Math.abs(C-e.c-t)<.2&&(i=C);i=Math.min(e.max,Math.max(e.min,i));for(let C of e.parts){let n=this.find(C.id).o,H=C.side==="lo"?i:C.lo,V=C.side==="lo"?C.lo+C.len-i:i-C.lo;e.horiz?(n.y=H,n.d=V):(n.x=H,n.w=V)}for(let C of e.ops)this.find(C).o[e.horiz?"y":"x"]=i}moveItem(e,t,i){let C=Q2(this.f,t,i),[n,H]=j5(e);if(e.x=Math.round(t*20)/20,e.y=Math.round(i*20)/20,!C)return;let V=.22,o=.08;Math.abs(t-n/2-C.x)<V?e.x=C.x+n/2+o:Math.abs(C.x+C.w-t-n/2)<V&&(e.x=C.x+C.w-n/2-o),Math.abs(i-H/2-C.y)<V?e.y=C.y+H/2+o:Math.abs(C.y+C.d-i-H/2)<V&&(e.y=C.y+C.d-H/2-o)}foot(){let e=this.t,t=this.sel&&this.find(this.sel);if(!this.pan){if(t)return this.inspect(t);this.ft.innerHTML=`<div class="tools">${[["room","room"],["door","doorc"],["window","winc"],["opening","open"],["thing","sofa"],["photo","photo"],["more","more"]].map(([i,C])=>`<button data-t="${i}" aria-pressed="${this.tool===i}">${G1(C)}${e(i)}</button>`).join("")}</div>`,this.ft.onclick=i=>{let C=i.target.closest("[data-t]")?.dataset.t;if(C)if(C==="room"){this.mark();let n=e0(this.f),H=this.f.rooms.length,V={id:K2("r"),name:e("room"),kind:"room",x:H?n.x1:0,y:H?n.y0:0,w:3,d:3};this.f.rooms.push(V),this.sel=V.id,this.fit(),this.all()}else["thing","photo","more"].includes(C)?this.panel(C):(this.tool=this.tool===C?null:C,this.all())}}}entities(e,t){let i=this.hass.states;return Object.keys(i).filter(C=>(!e||e.includes(M2(C)))&&(!t||M2(C)!=="binary_sensor"||t.includes(i[C].attributes.device_class))).map(C=>[C,A2(this.hass,C)]).sort((C,n)=>C[1].localeCompare(n[1]))}entField(e,t,i){let C=e.entity||"",n=this.entities(t,i);return`<label class="full">${this.t("entity")}<select data-p="entity"><option value="">${this.t("none")}</option>${C&&!n.some(([H])=>H===C)?`<option value="${h1(C)}" selected>${h1(A2(this.hass,C))}</option>`:""}${n.map(([H,V])=>`<option value="${h1(H)}" ${H===C?"selected":""}>${h1(V)}${V===H?"":` (${h1(H)})`}</option>`).join("")}</select></label>`}inspect({o:e,k:t}){let i=this.t,C=(H,V,o)=>`<label>${o}<input type="number" inputmode="decimal" step="0.1" min="0.2" max="40" data-p="${H}" value="${+V.toFixed(2)}"></label>`,n;if(t==="rooms"){let H=Object.values(this.hass.areas||{}).sort((V,o)=>V.name.localeCompare(o.name));n=`<label>${i("name")}<input data-p="name" value="${h1(e.name)}"></label><label>${i("area")}<select data-p="area"><option value="">${i("none")}</option>${H.map(V=>`<option value="${h1(V.area_id)}" ${V.area_id===e.area?"selected":""}>${h1(V.name)}</option>`).join("")}</select></label>${C("w",e.w,i("width"))}${C("d",e.d,i("depth"))}<label>${i("flooring")}<select data-p="floor"><option value="">${i("auto")&&"\u2013"}</option>${["wood","dark","tile","concrete","carpet","grass","paving","deck"].map(V=>`<option value="${V}" ${V===e.floor?"selected":""}>${i(V)}</option>`).join("")}</select></label><label class="ck" style="margin-top:18px"><input type="checkbox" data-p="outdoor" ${e.outdoor?"checked":""}>${i("outdoor")}</label><button class="btn full" data-a="furn">${G1("sofa")}${i("furnish")}</button>${(()=>{let V=y5(this.hass)[e.area]||[];return V.length?`<details class="full"><summary>${i("hidden")} (${V.length-V.filter(o=>e.hide?.includes(o)).length}/${V.length})</summary>${V.map(o=>`<label class="ck"><input type="checkbox" data-show="${h1(o)}" ${e.hide?.includes(o)?"":"checked"}>${h1(A2(this.hass,o))}</label>`).join("")}</details>`:""})()}`}else if(t==="openings")n=`${e.type==="opening"?"":this.entField(e,["binary_sensor","cover","lock"],k3)}${C("w",e.w,i("width"))}`;else{let[H,V]=j5({...e,rot:0});n=`${this.entField(e,Ia[e.kind])}${C("w",H,i("width"))}${C("d",V,i("depth"))}`}this.ft.innerHTML=`<div class="hd"><b style="flex:1;padding-left:8px;font-size:17px">${h1(t==="rooms"?e.name:i(t==="items"?e.kind:e.type))}</b>${t==="items"?`<button class="ib" data-a="rot" aria-label="${i("rotate")}">${G1("rotate")}</button><button class="ib" data-a="copy" aria-label="${i("copy")}">${G1("copy")}</button>`:""}<button class="ib" data-a="del" aria-label="${i("del")}" style="color:#ff9b7d">${G1("del")}</button><button class="btn" data-a="ok">${i("done")}</button></div><div class="insp" style="padding-top:0">${n}</div>`,this.ft.onclick=H=>{let V=H.target.closest("[data-a]")?.dataset.a;if(V){if(V!=="ok"&&this.mark(),V==="furn"){let o=this.f.items.length;return y8(this.f,e),this.sel=this.f.items.length>o?null:this.sel,this.f.items.length===o&&this.toast(i("no_space")),this.all()}if(V==="rot"){e.rot=((e.rot||0)+90)%360,this.draw(),this.head();return}if(V==="copy"){let o={...e,id:K2("t"),x:e.x+.4,y:e.y+.4};delete o.entity,this.f.items.push(o),this.sel=o.id}V==="del"&&(this.f[t]=this.f[t].filter(o=>o!==e),this.sel=null),V==="ok"&&(this.sel=null),this.all()}},this.ft.onchange=H=>{let V=H.target.dataset.show;if(V){this.mark(),e.hide=(e.hide||[]).filter(a=>a!==V),H.target.checked||e.hide.push(V),e.hide.length||delete e.hide,this.head();return}let o=H.target.dataset.p;if(o){if(this.mark(),o==="outdoor")e.outdoor=H.target.checked;else if(o==="w"||o==="d"){let a=parseFloat(H.target.value.replace(",","."));a>=.1&&a<=60&&(e[o]=a)}else H.target.value.trim()?e[o]=H.target.value.trim():o!=="name"&&delete e[o];if(o==="name"&&t==="rooms"){let a=W9(e.name).kind;e.kind=a,a==="outdoor"&&(e.outdoor=!0)}o==="area"&&e.area&&new RegExp(`^${i("room")}( \\d+)?$`).test(e.name)&&(e.name=this.hass.areas[e.area].name,e.kind=W9(e.name).kind,this.foot()),this.head(),this.draw()}}}async setPhoto(e){if(/pdf/i.test(e.type+e.name))return this.toast(this.t("no_pdf"));let t=URL.createObjectURL(e);try{let i=new Image;i.src=t,await i.decode();let C=i.naturalWidth||1200,n=i.naturalHeight||900,H=Math.min(1,1400/Math.max(C,n)),V=document.createElement("canvas");V.width=C*H,V.height=n*H;let o=V.getContext("2d");o.fillStyle="#fff",o.fillRect(0,0,V.width,V.height),o.drawImage(i,0,0,V.width,V.height);let a=this.f,L=e0(a);this.mark(),a.photo={src:`#${this.pics.push(V.toDataURL("image/jpeg",.72))-1}`,x:a.rooms.length?L.x0:0,y:a.rooms.length?L.y0:0,w:a.rooms.length?B7(L.x1-L.x0):10,ratio:V.height/V.width},this.fit(),this.head(),this.panel("photo")}catch{this.toast(this.t("failed"))}finally{URL.revokeObjectURL(t)}}async detect(){let e=this.f,t=e.photo,i=this.t;if(e.rooms.length&&!await i0(this.el,i("replace_rooms"),i,i("replace_yes")))return;let C=new Image;C.src=this.pic(t.src),await C.decode();let n=Math.round(Math.min(900,t.w*40)),H=Math.round(n*t.ratio),V=document.createElement("canvas");V.width=n,V.height=H;let o=V.getContext("2d");o.drawImage(C,0,0,n,H);let a=o.getImageData(0,0,n,H).data,L=new Uint8Array(n*H);for(let s=0;s<L.length;s++)L[s]=(a[s*4]*3+a[s*4+1]*6+a[s*4+2])/10;let d=ar(L,n,H,n/t.w);if(!d.length)return this.toast(i("found0"));this.mark(),e.rooms=d.map((s,M)=>({id:K2("r"),name:`${i("room")} ${M+1}`,kind:"room",...s,x:+(s.x+t.x).toFixed(2),y:+(s.y+t.y).toFixed(2)})),e.openings=[],e.items=[],v8(e),this.pan=null,this.tool=null,this.fit(),this.all(),this.toast(`${d.length} ${i("found")}`)}panel(e){let t=this.t,i=this.f,C=this.plan,n=()=>{this.pan=null,this.tool=null,this.all()};this.sel=null,this.pan=e,this.ft.onchange=null;let H=V=>`<div class="hd"><b style="flex:1;padding-left:8px;font-size:17px">${V}</b><button class="btn" data-a="ok">${t("done")}</button></div>`;if(e==="thing"){let V=()=>ai(this.hass,C),o=this.tab||(V().length?"dev":"fur");this.tab=o,this.ft.innerHTML=`${H(t("choose_thing"))}<div class="pick"><div class="seg2"><button class="tab" data-tab="dev">${t("my_devices")}</button><button class="tab" data-tab="fur">${t("furniture")}</button></div><input type="search" placeholder="${t("search")}" aria-label="${t("search")}"></div><div class="res"></div>`;let a=this.ft.querySelector("[type=search]"),L=this.ft.querySelector(".res"),d=()=>{let M=a.value.trim().toLowerCase(),l=u=>!M||u.toLowerCase().includes(M);if(this.ft.querySelectorAll("[data-tab]").forEach(u=>u.setAttribute("aria-pressed",u.dataset.tab===this.tab)),this.tab==="dev"){let u=V(),p=u.filter(A=>l(`${A2(this.hass,A.entity)} ${A.room.name} ${t(A.kind)}`)),c=C.floors.some(A=>A.rooms.some(v=>v.area));L.innerHTML=u.length?`<div style="padding:0 12px 8px"><button class="btn p" style="width:100%" data-all>${t("place_all")} (${p.length})</button></div>${p.map(A=>`<button class="mi" data-e="${h1(A.entity)}">${G1({lamp:"bulb",window:"winc",door:"doorc"}[A.kind]||M2(A.entity))}<span>${h1(A2(this.hass,A.entity))}<small>${h1(A.room.name)} \xB7 ${t(A.kind)}</small></span>${G1("plus")}</button>`).join("")||`<p class="nt">${t("no_hits")}</p>`}`:`<p class="nt">${t(c?"all_placed":"need_area")}</p>`}else L.innerHTML=Object.entries(ni).map(([u,p])=>{let c=p.filter(A=>l(t(A)));return c.length?`<h3 class="gh">${t(u)}</h3><div class="cat">${c.map(A=>`<button data-k="${A}">${t(A)}</button>`).join("")}</div>`:""}).join("")||`<p class="nt">${t("no_hits")}</p>`};d(),a.oninput=d;let s=M=>Qt(C.floors[M.fi],M.room,M.kind,M.entity);this.ft.onclick=M=>{let l=M.target.closest("[data-tab]")?.dataset.tab,u=M.target.closest("[data-k]")?.dataset.k,p=M.target.closest("[data-e]")?.dataset.e;if(M.target.closest("[data-a]"))return n();if(l)return this.tab=l,d();if(M.target.closest("[data-all]")){this.mark();let f=a.value.trim().toLowerCase(),S=V().filter(g=>!f||`${A2(this.hass,g.entity)} ${g.room.name} ${t(g.kind)}`.toLowerCase().includes(f)).filter(g=>s(g)).length;return this.head(),this.draw(),d(),this.toast(`${S} ${t("added")}`)}if(p){this.mark();let f=V().find(g=>g.entity===p),S=s(f);return S?(this.fi!==f.fi&&(this.fi=f.fi,this.fit()),this.pan=null,this.sel=S.id,this.all()):this.toast(t("no_space"))}if(!u)return;this.mark();let c={x:(this.svg.clientWidth/2-this.ox)/this.s,y:(this.svg.clientHeight/2-this.oy)/this.s},A=Q2(i,c.x,c.y)||i.rooms[0],v=A&&!["lamp","rug"].includes(u)?$9(i,A).wall(u):null;v||i.items.push(v={id:K2("t"),kind:u,x:B7(A?A.x+A.w/2:c.x),y:B7(A?A.y+A.d/2:c.y),rot:0}),this.pan=null,this.sel=v.id,this.all()}}else if(e==="photo")this.tool="photo",this.draw(),this.ft.innerHTML=`${H(t("photo"))}<div class="insp" style="padding-top:0"><div class="full" style="color:var(--dim)">${t("photo_txt")}</div><button class="btn ${i.photo?"":"p"} full" data-a="pick">${t("photo_pick")}</button>${i.photo?`<label>${t("photo_w")}<input type="number" step="0.1" min="1" max="80" value="${i.photo.w}"></label><button class="btn p" data-a="find" style="align-self:end">${t("find")}</button><button class="btn r" data-a="rm">${t("photo_del")}</button>`:""}<input type="file" accept="image/*" hidden></div>`,this.ft.onclick=V=>{let o=V.target.closest("[data-a]")?.dataset.a;o==="ok"&&n(),o==="pick"&&this.ft.querySelector("[type=file]").click(),o==="rm"&&(this.mark(),delete i.photo,this.panel("photo")),o==="find"&&this.detect()},this.ft.onchange=async V=>{if(V.target.type==="number"){let o=parseFloat(V.target.value);o>0&&(this.mark(),i.photo.w=o,this.draw());return}V.target.files[0]&&this.setPhoto(V.target.files[0])};else if(e==="floor")this.ft.innerHTML=`${H(t("floor"))}<div class="insp" style="padding-top:0"><label>${t("name")}<input value="${h1(i.name)}"></label>${C.floors.length>1?`<button class="btn r" data-a="del" style="align-self:end">${t("del_floor")}</button>`:""}</div>`,this.ft.onchange=V=>{V.target.value.trim()&&(this.mark(),i.name=V.target.value.trim(),this.head())},this.ft.onclick=V=>{let o=V.target.closest("[data-a]")?.dataset.a;o==="del"&&(this.mark(),C.floors.splice(this.fi,1),this.fi=0,this.fit()),o&&n()};else{let V=this.entities(["weather"]);this.ft.innerHTML=`${H(t("more"))}<div class="insp" style="padding-top:0"><label>${t("season")}<select data-p="season">${["auto","off","christmas","newyear","easter","halloween"].map(o=>`<option value="${o}" ${o===(C.season||"auto")?"selected":""}>${t(o)}</option>`).join("")}</select></label><label>${t("weather_ent")}<select data-p="weather"><option value="">\u2013</option>${V.map(([o,a])=>`<option value="${h1(o)}" ${o===C.weather?"selected":""}>${h1(a)}</option>`).join("")}</select></label><label class="full">${t("north")}<input type="number" min="0" max="359" data-p="north" value="${C.north||0}"></label><label class="full">${t("open_min")}<input type="number" min="0" max="1440" data-p="openMin" value="${C.openMin??15}"></label><label class="ck full"><input type="checkbox" data-p="people" ${C.people===!1?"":"checked"}>${t("show_people")}</label></div>`,this.ft.onchange=o=>{this.mark();let a=o.target.dataset.p;if(a==="north"||a==="openMin"){let L=parseFloat(o.target.value);C[a]=Number.isFinite(L)?Math.min(1440,Math.max(0,L)):a==="openMin"?15:0}else a==="people"?C.people=o.target.checked:o.target.value?C[a]=o.target.value:delete C[a];this.head()},this.ft.onclick=o=>{o.target.closest("[data-a=ok]")&&n()}}}};function lr(r,e,t){let n=d=>d.toLocaleString(t,{minimumFractionDigits:1,maximumFractionDigits:1}),H=[],V=0,o=110,a=95;for(let d of r.floors){if(!d.rooms.length)continue;let s=e0(d),M=u=>(60+(u-s.x0)*80).toFixed(1),l=u=>(o+a+(u-s.y0)*80).toFixed(1);V=Math.max(V,(s.x1-s.x0)*80+120),H.push(`<text x="60" y="${o+8}" font-size="24" font-weight="700">${h1(d.name)}</text>`);for(let u of d.rooms)H.push(`<rect x="${M(u.x)}" y="${l(u.y)}" width="${u.w*80}" height="${u.d*80}" fill="${u.outdoor?"#eef3e6":"#fff"}" ${u.outdoor?'stroke="#8a9a78" stroke-dasharray="8 6" stroke-width="2"':""}/>`);for(let u of d.items){let[p,c]=j5(u);["lamp","sensor","plug","vacuum"].includes(u.kind)||H.push(`<rect x="${M(u.x-p/2)}" y="${l(u.y-c/2)}" width="${p*80}" height="${c*80}" rx="5" fill="none" stroke="#b9b9b9" stroke-width="1.5"/>`)}for(let u of R3(d)){let p=u.o==="h",c=u.ext?14:9,A=(u.b-u.a)*80,v=u.h<1,f=p?`x="${M(u.a)}" y="${(+l(u.c)-c/2).toFixed(1)}" width="${A}" height="${c}"`:`x="${(+M(u.c)-c/2).toFixed(1)}" y="${l(u.a)}" width="${c}" height="${A}"`;H.push(`<rect ${f} fill="${v?"#fff":"#222"}" ${v?'stroke="#222" stroke-width="2"':""}/>`)}for(let u of d.openings)if(u.type==="door"){let p=u.dir==="h",c=u.w*80,A=u.w/2;H.push(`<path d="${p?`M${M(u.x-A)} ${l(u.y)}V${l(u.y-u.w)}A${c} ${c} 0 0 1 ${M(u.x+A)} ${l(u.y)}`:`M${M(u.x)} ${l(u.y+A)}H${M(u.x-u.w)}A${c} ${c} 0 0 1 ${M(u.x)} ${l(u.y-A)}`}" fill="none" stroke="#222" stroke-width="2"/>`)}for(let u of d.rooms){let p=M(u.x+u.w/2),c=+l(u.y+u.d/2),A=Math.max(11,Math.min(20,u.w*80/(u.name.length*.6+1))),v='text-anchor="middle" stroke="#fff" stroke-width="5" paint-order="stroke" stroke-linejoin="round"';H.push(`<text x="${p}" y="${c}" font-size="${A}" font-weight="700" ${v}>${h1(u.name)}</text><text x="${p}" y="${c+19}" font-size="14" ${v}>${n(u.w*u.d)} m\xB2 (${n(u.w)} \xD7 ${n(u.d)})</text>`)}o+=(s.y1-s.y0)*80+a+90}V=Math.ceil(Math.max(V,420));let L=Math.ceil(o+5);return{w:V,h:L,svg:`<svg xmlns="http://www.w3.org/2000/svg" width="${V}" height="${L}" viewBox="0 0 ${V} ${L}" font-family="Helvetica, Arial, sans-serif" fill="#222"><rect width="100%" height="100%" fill="#fff"/><text x="60" y="60" font-size="32" font-weight="700">${h1(e)}</text>${H.join("")}</svg>`}}var W0=Math.PI/180;function Fa(r,e,t){let i=r/864e5-10957.5,C=(357.529+.98560028*i)*W0,n=(280.459+.98564736*i+1.915*Math.sin(C)+.02*Math.sin(2*C))*W0,H=23.439*W0,V=Math.atan2(Math.cos(H)*Math.sin(n),Math.cos(n)),o=Math.asin(Math.sin(H)*Math.sin(n)),a=((18.697374558+24.06570982441908*i)*15+t)*W0-V,L=e*W0;return{elevation:Math.asin(Math.sin(L)*Math.sin(o)+Math.cos(L)*Math.cos(o)*Math.cos(a))/W0,azimuth:(Math.atan2(-Math.sin(a),Math.tan(o)*Math.cos(L)-Math.sin(L)*Math.cos(a))/W0+360)%360}}var J9=class r{constructor(e,t,i,C,n){Object.assign(this,{base:t,start:i,end:C,home:n,h:{}});for(let[H,V]of Object.entries(e))V.length&&(this.h[H]=V.map(o=>({t:(o.lc??o.lu)*1e3,u:o.lu*1e3,s:o.s,a:o.a})).sort((o,a)=>o.u-a.u))}static async load(e,t,i=new Date){let C=new Date(i-864e5),n=(L,d)=>L.length?e.callWS({type:"history/history_during_period",start_time:C.toISOString(),end_time:i.toISOString(),entity_ids:L,significant_changes_only:!1,...d}):{},H=t.filter(L=>/^(light|media_player|climate)\./.test(L)),V=t.filter(L=>!H.includes(L)),[o,a]=await Promise.all([n(H,{minimal_response:!1,no_attributes:!1}),n(V,{minimal_response:!0,no_attributes:!0})]);return new r({...o,...a},e.states,+C,+i,{lat:e.config?.latitude??55,lon:e.config?.longitude??10})}one(e,t){let i=this.h[e],C=0,n=i.length-1;if(i[0].u>t)return null;for(;C<n;){let H=C+n+1>>1;i[H].u<=t?C=H:n=H-1}return i[C]}at(e){let t={...this.base};for(let i of Object.keys(this.h)){let C=this.one(i,e),n=this.base[i];n&&(t[i]={...n,state:C?C.s:"unknown",attributes:C?.a&&Object.keys(C.a).length?{...n.attributes,...C.a}:n.attributes,last_changed:new Date(C?C.t:e).toISOString()})}return t["sun.sun"]={entity_id:"sun.sun",state:"",attributes:Fa(new Date(e),this.home.lat,this.home.lon)},t}activity(e,t=72){let i=e.filter(C=>this.h[C]);return Array.from({length:t},(C,n)=>{let H=this.start+(this.end-this.start)*(n+.5)/t;return i.length?i.filter(V=>this.one(V,H)?.s==="on").length/i.length:0})}};var Da=(r,e)=>r.elev<-5?r.dull>.5?"linear-gradient(#0f1116,#242428 60%,#2c2927)":"linear-gradient(#0a0d18,#191a2b 55%,#30262a)":r.elev<7?r.dull>.5?"linear-gradient(#4a4c59,#85797a 60%,#a78f80)":"linear-gradient(#3b3f68,#b56a5c 55%,#f0a55f)":r.dull>.5?"linear-gradient(#83909a,#b4b8b8 60%,#cdc7bd)":"linear-gradient(#6fa6cf,#b4d2de 58%,#eadfca)",z8=class extends HTMLElement{constructor(){super();let e=this.attachShadow({mode:"open"});e.innerHTML=`<style>${or}</style><div class="rm"><div class="sky"></div><div class="gl"></div><div class="labels"></div><div class="bar top"></div><div class="bar top top2" hidden></div><div class="side"></div><div class="bar bot"></div><div class="scale" hidden></div></div>`,this.$=t=>e.querySelector(t),this.rm=this.$(".rm"),this.t=R8("en"),this.room=null,this.floor=null,this.look=null,this.$(".top").onclick=t=>this.topTap(t),this.$(".bot").onclick=this.$(".side").onclick=t=>this.botTap(t),this.$(".top2").onclick=t=>{let i=t.target.closest("[data-run]")?.dataset.run;i&&this.runButton(i)}}now(){return this.rp?new Date(this.rp.t):new Date}connectedCallback(){this.ro||=new ResizeObserver(()=>{let e=this.rm.clientWidth>=760;e!==this.wide&&(this.wide=e,this.paint())}),this.ro.observe(this),this.io||=new IntersectionObserver(([e])=>{this.vis=e.isIntersecting,this.run()}),this.io.observe(this),this.onVis||=()=>this.run(),document.addEventListener("visibilitychange",this.onVis),this.tick=setInterval(()=>{this.rp||(this.env(),this.sc&&this.state())},6e4),this._plan&&this.mount()}disconnectedCallback(){this.stopReplay(!0),this.io.disconnect(),this.ro.disconnect(),document.removeEventListener("visibilitychange",this.onVis),clearInterval(this.tick),this.sc?.dispose(),this.sc=null}run(){this.sc&&(this.vis&&!document.hidden&&!this.ed?this.sc.start():this.sc.stop())}set hass(e){if(this.rp){this.live=e;return}let t=this._h;this._h=e,(!t||t.language!==e.language||t.locale?.language!==e.locale?.language)&&(this.t=R8(e.locale?.language||e.language),this.sheetH=null,this.paint(),(this.room||this.mode)&&this.sheet(!0)),this.ed&&(this.ed.hass=e),(!t||this.changed(t,e))&&this.state(),(!t||t.states["sun.sun"]!==e.states["sun.sun"]||t.states[this.we]!==e.states[this.we])&&this.env()}get hass(){return this._h}set plan(e){this._plan=e||E3(),this.isConnected&&this.mount()}get plan(){return this._plan}set config(e){this.cfg=e||{}}watch(){let e=new Set,t=y5(this._h),i=this._plan;this.we=i.weather||Object.keys(this._h.states).find(n=>n.startsWith("weather."));for(let n of i.floors){for(let H of[...n.items,...n.openings])H.entity&&e.add(H.entity);for(let H of n.rooms)if(H.area){(t[H.area]||[]).forEach(o=>e.add(o));let V=this._h.areas?.[H.area]?.temperature_entity_id;V&&e.add(V)}}let C=B8(this._h);C&&e.add(C.e),i.people!==!1&&Object.keys(this._h.states).forEach(n=>{n.startsWith("person.")&&e.add(n)}),this.ents=e,this.hasPower=Mi(this._h,i).length>0,this.reg=this._h.entities}changed(e,t){if(!this.ents||this.reg!==t.entities)return!0;for(let i of this.ents)if(e.states[i]!==t.states[i])return!0;return!1}mount(){if(!this._h)return;if(this.watch(),this.$(".hello")?.remove(),!this._plan.floors.some(t=>t.rooms.length))return this.sc?.dispose(),this.sc=null,this.paint(),this.hello();if(!this.sc)try{this.sc=new X9(this.$(".gl"),{pads:()=>this.pads(),room:()=>this.room,drawn:()=>this.labels(),tap:t=>this.tap(t),hold:t=>this.hold(t)})}catch(t){console.error("RoomMate",t),this.$(".gl").innerHTML=`<div class="hello"><p>${this.t("webgl")}</p></div>`;return}this.floor&&!this._plan.floors.some(t=>t.id===this.floor)&&(this.floor=null),this.floor===null&&this.cfg?.floor&&(this.floor=this._plan.floors.find(t=>t.name===this.cfg.floor)?.id||null),this.sc.shown=this.floor,this.env(),this.sc.build(this._plan),this.state(),this.paint(),this.sc.frame(this.room,!0),this.run()}get homes(){return this._homes||[]}set homes(e){this._homes=e,this.topH=null,this.paint(),this.$(".menu")&&this.menu(!0)}get home(){return this.homes.find(e=>e.id===this.homeId)}hello(){let e=this.t,t=document.createElement("div");if(t.className="hello",this.missing)return t.innerHTML=`<div><h2>RoomMate</h2><p>${e("no_home")} ${h1(this.missing)}</p></div>`,this.rm.appendChild(t);t.innerHTML=this.canEdit?`<div><h2>${e("welcome")}</h2><p>${e("welcome_txt")}</p><div class="acts"><button class="btn p" data-b>${e("build")}</button><button class="btn" data-s>${e("scratch")}</button><button class="btn" data-i>${e("import")}</button>${this.home?.previous?`<button class="btn" data-r>${e("restore")}</button>`:""}${this.trash?.length?`<button class="btn" data-u>${e("undelete")}</button>`:""}</div></div><button class="ib" data-m aria-label="${e("menu")}">${G1("more")}</button>`:`<div><h2>RoomMate</h2><p>${e("not_built")}</p></div>`,this.rm.appendChild(t),this.canEdit&&(t.querySelector("[data-b]").onclick=()=>Q9(this.rm,this._h,e,i=>this.replace(i),this._plan.site),t.querySelector("[data-s]").onclick=()=>this.edit(),t.querySelector("[data-i]").onclick=()=>this.pickFile(),t.querySelector("[data-m]").onclick=()=>this.menu(),t.querySelector("[data-r]")?.addEventListener("click",()=>this.act("restore")),t.querySelector("[data-u]")?.addEventListener("click",()=>this.act("undelete")))}pads(){let e=this.rm.clientWidth,t=this.room&&e>=760,i=this.rm.clientHeight;return{t:this._plan.buttons?.length&&!this.rp?116:66,l:14,r:t?378:14,b:this.room?t?16:(this.$(".sheet")?.offsetHeight||i*.45)+8:this.rp?110:70}}env(){if(!this._h||!this._plan)return;let e=this.now(),t=Vi(this._h,this._plan,e),i=this._plan.season||"auto";t.season=i==="auto"?Kt(e):i,this.$(".sky").style.background=Da(t),this.sc?.setEnv(t)}state(){if(!this._h||!this._plan)return;this.reg!==this._h.entities&&this.watch();let e=this._h,t=new Set(this._plan.floors.flatMap(H=>H.items.map(V=>V.entity).filter(Boolean))),i=y5(e),C=this.al=Li(e,this._plan,this.now()),n=this.look==="power"?F8(e,this._plan):null;this.pw=n,this.ppl=si(e,this._plan),this.sc?.setState({heat:this.look==="heat",power:n,people:this.ppl,instant:!!this.rp,alarm:H=>C.some(V=>V.kind==="danger"&&V.room===H),light:H=>H.entity&&P8(e,H.entity),active:H=>H.entity&&k8(e,H.entity),open:H=>B3(e,H.entity),cleaning:H=>["cleaning","returning"].includes(e.states[H.entity]?.state),temp:H=>Y9(e,H)?.c,roomLight:H=>{let V=(i[H.area]||[]).filter(a=>M2(a)==="light");if(V.some(a=>t.has(a)))return null;let o=V.find(a=>e.states[a].state==="on");return o?P8(e,o):null}}),this.paint(),this.room&&this.sheet()}lightsIn(e){let t=this._h,i=new Set;for(let C of this._plan.floors)for(let n of C.rooms)e&&n.id!==e.id||(P7(t,n.area).lights.forEach(H=>i.add(H)),C.items.forEach(H=>{H.entity&&["lamp","floorlamp"].includes(H.kind)&&H.x>=n.x&&H.x<=n.x+n.w&&H.y>=n.y&&H.y<=n.y+n.d&&i.add(H.entity)}));return[...i].filter(C=>t.states[C])}paint(){if(!this._h||!this._plan)return;let e=this.t,t=this._h,i=this._plan.floors.some(y=>y.rooms.length),C=this.$(".top"),n=this.$(".bot");if(C.hidden=n.hidden=this.$(".side").hidden=this.$(".top2").hidden=!i,!i)return;let H=this.lightsIn().filter(y=>t.states[y].state==="on").length,V=this._plan.floors.flatMap(y=>y.openings).filter(y=>y.entity&&B3(t,y.entity)),o=[...new Set(V.map(y=>y.entity))],a=B8(t),L=this.al?.filter(y=>y.kind==="danger")||[],d=this.al?.filter(y=>y.kind==="open")||[],s=y=>y<120?`${y} ${e("minutes")}`:`${Math.round(y/60)} ${e("hours")}`,M=L.map(y=>`<button class="chip danger" data-x="info" data-e="${h1(y.entity)}">${G1("warn")}<span>${e(y.dc==="heat"?"heat_dc":y.dc)}: ${h1(y.room.name)}</span></button>`).join(""),l=d.slice(0,2).map(y=>`<button class="chip late" data-x="info" data-e="${h1(y.entity)}">${G1("clock")}<span>${h1(A2(t,y.entity))}: ${s(y.min)}</span></button>`).join(""),u=this.pw?`<button class="chip on" data-x="watt">${G1("bolt")}<span>${D8(t,this.pw.reduce((y,P)=>y+P.w,0))}</span></button>`:"",p=this.canEdit&&!this.rp,c=`<div class="scroll">${M}${u}${l}<button class="chip ${H?"on":""}" data-x="lights">${G1("bulbs")}<span>${H} ${e(H===1?"light_on":"lights_on")}</span></button>${o.length?`<button class="chip warn" data-x="open">${G1("door")}<span>${o.length===1?h1(A2(t,o[0]))+" "+e("open"):o.length+" "+e("nopen")}</span></button>`:""}${a?`<button class="chip on" data-x="food" data-e="${h1(a.e)}">${G1("food")}<span>${h1(a.s)}</span></button>`:""}</div>${p?`<button class="chip sq" data-x="edit" aria-label="${e("edit")}">${G1("edit")}</button>`:""}${p||this.homes.length>1&&!this.fixed&&!this.rp?`<button class="chip sq" data-x="menu" aria-label="${e("menu")}">${G1("more")}</button>`:""}`;c!==this.topH&&(C.innerHTML=this.topH=c);let A=this._plan.floors,v=`${A.length>1?`<div class="seg">${[[null,e("all")],...A.map(y=>[y.id,y.name])].map(([y,P])=>`<button data-f="${y||""}" aria-pressed="${this.floor===y}">${h1(P)}</button>`).join("")}</div>`:""}`;v!==this.botH&&(n.innerHTML=this.botH=v);let f=this.rm.clientWidth<760,S=this._h.demo||this._h.config?.components?.includes("history"),g=this.$(".side"),b=(y,P,I,D)=>`<button class="chip sq" data-x="${y}" aria-pressed="${D}" aria-label="${I}" title="${I}">${G1(P)}</button>`;g.hidden=!!this.rp||f&&(!!this.room||!!this.mode),g.style.right=!f&&this.$(".sheet:not(.menu)")?"378px":"";let m=`${S?b("replay","clock",e("replay"),!1):""}${this.hasPower?b("power","bolt",e("power"),this.look==="power"):""}${b("heat","heat",e("heat"),this.look==="heat")}`;m!==this.sideH&&(g.innerHTML=this.sideH=m);let Z=(this._plan.buttons||[]).filter(y=>t.states[y]),w=this.$(".top2"),T=Z.map(y=>`<button class="chip" data-run="${h1(y)}">${G1(M2(y))}<span>${h1(A2(t,y))}</span></button>`).join("");w.hidden=!Z.length||!!this.rp||f&&!!this.room,T!==this.bH&&(this.bH=T,w.innerHTML=`<div class="scroll">${T}</div>`),n.hidden=!!this.rp||A.length<2||!!this.room&&f;let R=this.$(".scale");R.hidden=this.look!=="heat"||!!this.rp||!!this.room&&f;let[W,$]=oi(t);R.innerHTML=`${W}<i></i>${$}`,this.makeLabels()}call(e,t,i={},C){return this.rp?this.toast(this.t("replay_busy")):Promise.resolve(this._h.callService(e,t,i,{entity_id:C})).catch(n=>{console.warn("RoomMate",n),this.toast(this.t("failed"))})}info(e){e&&this.dispatchEvent(new CustomEvent("hass-more-info",{bubbles:!0,composed:!0,detail:{entityId:e}}))}toast(e){this.$(".toast")?.remove();let t=document.createElement("div");t.className="toast",t.setAttribute("role","status"),t.textContent=e,this.rm.appendChild(t),setTimeout(()=>t.remove(),2400)}topTap(e){let t=e.target.closest("[data-x]");if(!t)return;let i=t.dataset.x,C=this._h;i==="edit"&&this.edit(),i==="menu"&&this.menu(),(i==="food"||i==="info")&&this.info(t.dataset.e),i==="watt"&&this.list(this.t("measured"),()=>F8(this._h,this._plan).sort((n,H)=>H.w-n.w).map(n=>n.entity)),i==="lights"&&this.list(this.t("lights_on").replace(/^./,n=>n.toUpperCase()),()=>this.lightsIn().filter(n=>this._h.states[n].state==="on"),!0),i==="open"&&this.list(this.t("nopen").replace(/^./,n=>n.toUpperCase()),()=>[...new Set(this._plan.floors.flatMap(n=>n.openings).filter(n=>n.entity&&B3(this._h,n.entity)).map(n=>n.entity))])}botTap(e){let t=e.target.closest("[data-f]"),i=e.target.closest("[data-x]");t?(this.floor=t.dataset.f||null,this.leave(!0),this.sc.show(this.floor),this.paint()):i?.dataset.x==="replay"?this.startReplay():i&&(this.look=this.look===i.dataset.x?null:i.dataset.x,this.state())}async runButton(e){try{await this._h.callService(M2(e),"turn_on",{},{entity_id:e}),this.toast(`${A2(this._h,e)}: ${this.t("started")}`)}catch(t){console.warn("RoomMate",t),this.toast(this.t("failed"))}}async startReplay(){if(this.rp||this.loading)return;this.loading=!0,this.toast(this.t("replay_load")),this.leave(!0),this.watch();let e;try{e=await J9.load(this._h,[...this.ents,this.we].filter(H=>H&&this._h.states[H]))}catch(H){console.warn("RoomMate",H)}if(this.loading=!1,!this.isConnected||this.ed)return;if(!e||!Object.keys(e.h).length)return this.toast(this.t(e?"replay_none":"failed"));this.$(".toast")?.remove(),this.live=this._h,this.rp={data:e,t:e.start,play:!matchMedia("(prefers-reduced-motion: reduce)").matches};let t=this.t,i=document.createElement("div"),C=e.activity(this.lightsIn()),n=C.map((H,V)=>`rgba(255,${Math.round(150+60*H)},60,${(.12+.88*H).toFixed(2)}) ${(V/(C.length-1)*100).toFixed(1)}%`).join();i.className="player",i.innerHTML=`<button class="ib" data-p="play"></button><b aria-live="off"></b><button class="ib" data-p="stop" aria-label="${t("back")}">${G1("close")}</button><div class="trk"><div class="act" style="background:linear-gradient(90deg,${n})"></div><input type="range" min="0" max="1440" step="1" value="0" aria-label="${t("time")}"></div>`,this.rm.appendChild(i),i.onclick=H=>{let V=H.target.closest("[data-p]")?.dataset.p;V==="stop"&&this.stopReplay(),V==="play"&&(this.rp.t>=e.end&&(this.rp.t=e.start),this.rp.play=!this.rp.play,this.showTime())},i.querySelector("input").oninput=H=>{this.rp.play=!1,this.rp.t=e.start+(e.end-e.start)*(H.target.value/1440),this.showTime()},this.showTime(),this.sc?.frame(),this.rpTick=setInterval(()=>{let H=this.rp;!H?.play||document.hidden||!this.vis||(H.t=Math.min(e.end,H.t+(e.end-e.start)/400),H.t>=e.end&&(H.play=!1),this.showTime())},110)}showTime(){let e=this.rp,t=this.$(".player"),i=this.t;if(!e||!t)return;let C=new Date(e.t),n=this.live.config?.time_zone,H=n&&this.live.locale?.time_zone!=="local"?{timeZone:n}:{},V=d=>d.toLocaleDateString("en-CA",H);t.querySelector("b").textContent=`${i(V(C)===V(new Date(e.data.end))?"today":"yesterday")} ${C.toLocaleTimeString(i.lang,{hour:"2-digit",minute:"2-digit",...H})}`,t.querySelector("input").value=Math.round((e.t-e.data.start)/(e.data.end-e.data.start)*1440);let o=t.querySelector("[data-p=play]"),a=e.play?"pause":"play";o.dataset.ic!==a&&(o.dataset.ic=a,o.innerHTML=G1(a),o.setAttribute("aria-label",i(a)));let L=this.wx;this._h={...this.live,states:e.data.at(e.t)},this.state(),this.env()}stopReplay(e){this.rp&&(clearInterval(this.rpTick),this._h=this.live,this.live=null,this.rp=null,this.$(".player")?.remove(),!e&&(this.leave(!0),this.watch(),this.state(),this.env(),this.sc?.frame()))}tap({lamp:e,room:t}){if(e)return this.toggle(e.entity);t?this.room!==t.id&&this.enter(t.id):this.room&&this.leave()}hold({lamp:e,room:t}){if(e)return this.info(e.entity);if(!t)return;let i=this.lightsIn(t);i.length&&(navigator.vibrate?.(12),this.lights(i,!i.some(C=>this._h.states[C].state==="on")))}lights(e,t){let i={};e.forEach(C=>(i[M2(C)]||=[]).push(C));for(let[C,n]of Object.entries(i))this.call(C,t?"turn_on":"turn_off",{},n)}toggle(e){let t=M2(e);["light","switch","fan","humidifier"].includes(t)?this.call(t,"toggle",{},e):this.info(e)}enter(e){this.room=e,this.mode=null,this.sheetH=null,this.sheet(!0),this.paint(),this.sc.frame(e)}leave(e){this.room=null,this.mode=null,this.$(".sheet")?.remove(),this.paint(),e||this.sc.frame()}list(e,t,i){this.room=null,this.mode={title:e,get:t,off:i},this.sheetH=null,this.sheet(!0)}sheet(e){let t=this._h,i=this.t,C=this.$(".sheet"),n,H,V="";if(this.sliding)return;if(this.mode)n=this.mode.title,H=this.mode.get();else{let s=this._plan.floors.flatMap(A=>A.rooms.map(v=>[A,v])).find(([,A])=>A.id===this.room);if(!s)return this.leave();let[M,l]=s;n=l.name;let u=Y9(t,l);u&&(V=k7(t,u.v));let p=[...M.items,...M.openings].filter(A=>A.entity&&A.x>=l.x-.1&&A.x<=l.x+l.w+.1&&A.y>=l.y-.1&&A.y<=l.y+l.d+.1).map(A=>A.entity);H=[...new Set([...p,...y5(t)[l.area]||[]])].filter(A=>t.states[A]&&!l.hide?.includes(A));let c=["light","switch","cover","climate","media_player","vacuum","fan","humidifier","lock","binary_sensor","sensor"];H.sort((A,v)=>c.indexOf(M2(A))-c.indexOf(M2(v)))}C||(C=document.createElement("section"),C.className="sheet",this.rm.appendChild(C),this.bind(C));let o=this.mode?this.mode.off?H:[]:H.filter(s=>M2(s)==="light"),a=o.some(s=>t.states[s].state==="on"),L=`<header><button class="ib" data-a="back" aria-label="${i("back")}">${G1(this.mode?"close":"back")}</button><h2>${h1(n)}${V?`<small>${V}</small>`:""}</h2>${o.length?`<button class="btn" data-a="${a?"off":"on"}">${G1("bulb")}${i(a?"turn_off_room":"turn_on_room")}</button>`:""}</header><div class="rows">${H.map(s=>this.row(s)).join("")||`<p style="color:var(--dim);padding:0 8px">${i("room_empty")}</p>`}</div>`;if(this.list_=o,L===this.sheetH)return;let d=C.querySelector(".rows")?.scrollTop;C.innerHTML=this.sheetH=L,!e&&d&&(C.querySelector(".rows").scrollTop=d)}row(e){let t=this._h,i=this.t,C=t.states[e],n=C.attributes,H=M2(e),V=q9.includes(C.state),o=k8(t,e)||H==="binary_sensor"&&C.state==="on",a=h1(A2(t,e)),L=(u,p,c)=>`<button class="ib" data-a="${u}" aria-label="${c}">${G1(p)}</button>`,d=()=>{let u=t.formatEntityState?.(C);return h1(u??`${C.state}${n.unit_of_measurement?" "+n.unit_of_measurement:""}`)},s=`<div>${a}</div>`,M=`<span class="val">${d()}</span>`;V?M=`<small>${i("unavailable")}</small>`:["light","switch","fan","humidifier"].includes(H)?(M=`<button class="sw" role="switch" aria-checked="${C.state==="on"}" data-a="toggle" aria-label="${a}"></button>`,H==="light"&&C.state==="on"&&n.brightness!=null&&(s+=`<input type="range" min="1" max="100" value="${Math.round(n.brightness/2.55)}" data-r="bri" aria-label="${a}">`)):H==="media_player"?(s+=`<small>${h1(n.media_title||d())}</small>`,M=C.state==="off"?L("more","more",a):L("mp",C.state==="playing"?"pause":"play",a),n.volume_level!=null&&(s+=`<input type="range" min="0" max="100" value="${Math.round(n.volume_level*100)}" data-r="vol" aria-label="${a}">`)):H==="vacuum"?(s+=`<small>${d()}</small>`,M=C.state==="cleaning"?L("vp","pause",i("pause"))+L("vh","home",i("dock")):L("vs","play",i("start"))+L("vh","home",i("dock"))):H==="cover"&&!["garage","gate","door"].includes(n.device_class)?(s+=`<small>${d()}</small>`,M=L("cu","up",i("open_it"))+L("cs","stop",i("stop"))+L("cd","down",i("close_it"))):H==="climate"&&n.temperature!=null?(s+=`<small>${n.current_temperature!=null?k7(t,n.current_temperature):d()}</small>`,M=L("t-","minus","-")+`<span class="val">${k7(t,n.temperature)}</span>`+L("t+","plus","+")):H==="binary_sensor"&&k3.includes(n.device_class)&&(M=`<span class="val" style="color:${C.state==="on"?"var(--amber)":"inherit"}">${i(C.state==="on"?"opens":"closed")}</span>`);let l=H==="binary_sensor"&&k3.includes(n.device_class)?n.device_class==="window"?"winc":"doorc":H==="sensor"&&n.device_class==="temperature"?"heat":H;return`<div class="row ${o?"on":""} ${V?"off":""}" data-e="${h1(e)}">${G1(l)}<div class="nm" data-a="more">${s}</div>${M}</div>`}bind(e){e.addEventListener("click",t=>{if(t.target.matches("input"))return;let i=t.target.closest("[data-a]")?.dataset.a,C=t.target.closest("[data-e]")?.dataset.e;if(!i)return;let n=this._h.states[C];if(i==="back")return this.mode?this.leave(!0):this.leave();if(i==="off"||i==="on")return this.lights(this.list_,i==="on");let H=n?.attributes.target_temp_step||.5;({toggle:async()=>{let V=this._plan.floors.some(o=>o.items.some(a=>a.entity===C&&["lamp","floorlamp"].includes(a.kind)));M2(C)==="switch"&&n.state==="on"&&!V&&!await i0(this.rm,`${A2(this._h,C)}: ${this.t("ask_off")}`,this.t,this.t("turn_off_room"))||this.toggle(C)},more:()=>this.info(C),mp:()=>this.call("media_player","media_play_pause",{},C),vs:()=>this.call("vacuum","start",{},C),vp:()=>this.call("vacuum","pause",{},C),vh:()=>this.call("vacuum","return_to_base",{},C),cu:()=>this.call("cover","open_cover",{},C),cs:()=>this.call("cover","stop_cover",{},C),cd:()=>this.call("cover","close_cover",{},C),"t-":()=>this.call("climate","set_temperature",{temperature:n.attributes.temperature-H},C),"t+":()=>this.call("climate","set_temperature",{temperature:n.attributes.temperature+H},C)})[i]?.()}),e.addEventListener("input",t=>{t.target.matches("input[type=range]")&&(this.sliding=!0)});for(let t of["pointerup","pointercancel","touchend"])e.addEventListener(t,()=>setTimeout(()=>{this.sliding&&(this.sliding=!1,this.sheet())},400));e.addEventListener("change",t=>{let i=t.target.closest("[data-e]")?.dataset.e,C=+t.target.value;this.sliding=!1,t.target.dataset.r==="bri"?this.call("light","turn_on",{brightness_pct:C},i):this.call("media_player","volume_set",{volume_level:C/100},i)})}makeLabels(){let e=this._h,t=this.$(".labels");if(!this.sc)return t.innerHTML="";this.tags=[];let i="";for(let H of this.sc.floors){for(let V of H.fl.rooms){let o=this.pw?null:Y9(e,V);i+=`<div class="lb">${h1(V.name)}${o?`<b>${k7(e,o.v)}</b>`:""}</div>`,this.tags.push({f:H,x:V.x+V.w/2,y:V.y+V.d/2,h:0,room:V})}for(let V of H.fl.openings)V.entity&&B3(e,V.entity)&&(i+=`<div class="pin ${this.al?.some(o=>o.opening===V.id)?"late":""}">${G1(V.type==="window"?"window":"door")}</div>`,this.tags.push({f:H,x:V.x,y:V.y,h:1.3+.25}))}for(let H of this.pw||[])H.w>=1&&(i+=`<div class="lb pw">${D8(e,H.w)}</div>`,this.tags.push({f:this.sc.floors.find(V=>V.fl===H.f),x:H.x,y:H.y,h:.9}));let C=this.sc.floors[0],n=(this.ppl||[]).map((H,V)=>[H,C?.spots?.[V]]).filter(([,H])=>H);if(n.length){let H=V=>n.reduce((o,[,a])=>o+a[V],0)/n.length;i+=`<div class="lb who">${h1(n.map(([V])=>V.name).join(" \xB7 "))}</div>`,this.tags.push({f:C,x:H("x"),y:H("y"),h:1.15,soft:!0})}i!==this.lbH&&(t.innerHTML=this.lbH=i,[...t.children].forEach(H=>{H._w=H.offsetWidth,H._h=H.offsetHeight})),this.labels()}labels(){if(!this.tags||!this.sc)return;let e=this.$(".labels").children,t=[],i=this.tags.map((C,n)=>[C,e[n]]).sort((C,n)=>(n[0].room?n[0].room.w*n[0].room.d:999)-(C[0].room?C[0].room.w*C[0].room.d:999));for(let[C,n]of i){if(!n)continue;let H=C.f.g.visible&&!(this.room&&C.room),V=H&&this.sc.project(C.f,C.x,C.h,C.y);if(H&&V.ok){let o=[V.x-n._w/2,V.y-n._h/2,V.x+n._w/2,V.y+n._h/2];(C.room||C.soft)&&t.some(a=>o[0]<a[2]&&o[2]>a[0]&&o[1]<a[3]&&o[3]>a[1])?H=!1:(t.push(o),n.style.transform=`translate(${o[0].toFixed(1)}px,${o[1].toFixed(1)}px)`)}else H=!1;n.style.visibility=H?"":"hidden"}}shut(){this.$(".menu")?.remove(),this.$(".shade")?.remove()}menu(e){let t=this.t,i=this.$(".menu"),C=i?.querySelector("[data-new]")?.value||"";if(e&&i?.contains(this.shadowRoot.activeElement)&&this.shadowRoot.activeElement.matches("input[type=text]"))return;let n=i?.querySelector(".rows").scrollTop||0;this.shut(),e||this.leave(!0);let H=document.createElement("section"),V=document.createElement("div"),o=this.home,a=this._plan.floors.some(l=>l.rooms.length),L=(l,u,p,c="")=>`<button class="mi ${c}" data-a="${l}">${G1(u)}<span>${p}</span></button>`;H.className="sheet menu",V.className="shade",V.onclick=()=>this.shut();let d=this.fixed?"":`<h3>${t("homes")}</h3>${this.homes.map(l=>`<button class="mi" data-go="${h1(l.id)}" aria-current="${l.id===this.homeId}">${G1("home")}<span>${h1(l.name)}</span>${l.id===this.homeId?G1("check"):""}</button>`).join("")}`,s=this.canEdit&&!this.fixed?`<form class="nw"><input type="text" data-new maxlength="60" placeholder="${t("new_home")}" aria-label="${t("new_home")}" value="${h1(C)}"><button class="btn">${G1("plus")}${t("create")}</button></form>`:"",M=!this.canEdit||!o?"":`<h3>${t("this_home")}</h3><div style="padding:4px 8px"><input type="text" data-name maxlength="60" aria-label="${t("home_name")}" value="${h1(o.name)}"></div><div class="mi"><span>${t("in_sidebar")}</span><button class="sw" role="switch" data-a="side" aria-checked="${o.sidebar}" aria-label="${t("in_sidebar")}"></button></div>
      ${o.plan?.site?.year?`<p class="nt" style="padding:0 8px 6px">${[`${t("built")} ${o.plan.site.year}`,o.plan.site.living&&`${o.plan.site.living} ${t("living_area")}`].filter(Boolean).join(" \xB7 ")}</p>`:""}${a?L("buttons","run",t("buttons")):""}
      <h3>${t("start_over")}</h3>${L("build","build",t("build"))}${L("import","file",t("import"))}${L("site","compass",t("site"))}${a?L("clear","edit",t("clear")):""}${o.previous?L("restore","restore",t("restore")):""}${this.trash?.length?L("undelete","restore",`${t("undelete")}: ${h1(this.trash.join(", "))}`):""}
      ${a&&!this._h.demo?`<h3>${t("file")}</h3>${L("export","save",t("export"))}${L("image","image",t("export_img"))}`:""}<h3>${t("danger")}</h3>${L("delete","del",t("del_home"),"r")}${this.homes.length>1&&!this.fixed?L("reset","del",t("del_all"),"r"):""}`;H.innerHTML=`<header><h2 style="padding-left:12px">RoomMate</h2><button class="ib" data-a="close" aria-label="${t("back")}">${G1("close")}</button></header><div class="rows">${d}${s}${M}</div>`,this.rm.append(V,H),e&&(H.style.animation="none",H.querySelector(".rows").scrollTop=n),H.querySelector("form")?.addEventListener("submit",async l=>{l.preventDefault();let u=H.querySelector("[data-new]"),p=u.value.trim();if(!p)return u.focus();u.blur(),u.value="";let c=await this.act("create",{name:p});c?.home&&(this.shut(),this.go(c.home))}),H.querySelector("[data-name]")?.addEventListener("change",l=>{let u=l.target.value.trim();u?this.act("update",{name:u}):l.target.value=o.name}),H.addEventListener("click",async l=>{let u=l.target.closest("[data-go]")?.dataset.go,p=l.target.closest("[data-a]")?.dataset.a;if(u)return this.shut(),this.go(u);if(p==="close")return this.shut();if(p==="side")return this.act("update",{sidebar:!this.home.sidebar});if(p){if(this.shut(),p==="build"&&Q9(this.rm,this._h,t,c=>this.replace(c),this._plan.site),p==="site"&&this.siteDialog(),p==="buttons"&&this.buttonDialog(),p==="import"&&this.pickFile(),p==="export"&&this.download(),p==="image"&&this.picture(),(p==="restore"||p==="undelete")&&await this.act(p)&&this.toast(t("restored")),p==="clear"&&await i0(this.rm,t("ask_clear"),t,t("clear_yes"),t("can_restore"))&&await this.store({...E3(),weather:this._plan.weather,north:this._plan.north},!0)&&this.edit(),p==="delete"&&await i0(this.rm,t("ask_del"),t,t("del_yes"),a?t("can_restore"):"")){let c=location.pathname.startsWith(`/roommate-${this.homeId}`);await this.act("delete")&&(this.toast(t("deleted")),c&&(history.replaceState(null,"","/roommate"),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!0}}))))}p==="reset"&&await i0(this.rm,t("ask_all"),t,t("del_yes"),t("can_restore"))&&await this.act("reset")&&this.toast(t("deleted"))}})}async act(e,t={}){try{return await this.api(e,t)||{}}catch(i){return console.warn("RoomMate",i),this.toast(this.t("failed")),null}}async replace(e){if(this._plan.floors.some(i=>i.rooms.length)&&!await i0(this.rm,this.t("replace"),this.t,this.t("replace_yes"),this.t("can_restore")))return;let t=this._plan;await this.store({weather:t.weather,north:t.north,season:t.season,site:t.site,buttons:t.buttons,people:t.people,openMin:t.openMin,...Object.fromEntries(Object.entries(e).filter(([,i])=>i!==""&&i!=null))},!0)&&(this.floor=null)}pickFile(){let e=document.createElement("input");e.type="file",e.accept=".json,application/json,image/*,.pdf",e.hidden=!0,this.rm.appendChild(e),e.onchange=async()=>{if(!/json/i.test(e.files[0].type+e.files[0].name))return this.edit(e.files[0]),e.remove();try{let t=await Mr(e.files[0]);await this.replace(t)}catch{this.toast(this.t("bad_file"))}e.remove()},e.oncancel=()=>e.remove(),e.click()}fileName(e){return`roommate-${(this.home?.name||"plan").toLowerCase().replace(/[^a-z0-9æøå]+/g,"-")}.${e}`}async give(e,t){let i=new File([e],t,{type:e.type});if(matchMedia("(pointer: coarse)").matches&&navigator.canShare?.({files:[i]}))try{return await navigator.share({files:[i]})}catch(n){if(n.name==="AbortError")return}let C=document.createElement("a");C.href=URL.createObjectURL(e),C.download=t,C.click(),setTimeout(()=>URL.revokeObjectURL(C.href),5e3)}async download(){let e=await this.full();if(e)return this.give(new Blob([JSON.stringify(e)],{type:"application/json"}),this.fileName("json"))}async picture(){let e=lr(this._plan,this.home?.name||"RoomMate",this.t.lang),t=new Image,i=document.createElement("canvas"),C=Math.min(2,4e3/Math.max(e.w,e.h));t.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(e.svg),await t.decode(),i.width=e.w*C,i.height=e.h*C,i.getContext("2d").drawImage(t,0,0,i.width,i.height),i.toBlob(n=>n?this.give(n,this.fileName("png")):this.toast(this.t("failed")),"image/png")}async store(e,t,i){let C=JSON.parse(JSON.stringify(e)),n=this.t;try{await this.api("save",{plan:C,backup:!!t,...!i&&this.rev!=null&&{rev:this.rev}})}catch(H){return console.warn("RoomMate",H),H?.code==="conflict"?await i0(this.rm,n("conflict"),n,n("overwrite"))?this.store(e,t,!0):!1:(this.toast(n(/too large/.test(H?.message)?"too_big":"save_fail")),!1)}return this.floor&&!C.floors.some(H=>H.id===this.floor)&&(this.floor=null),!this.ed&&JSON.stringify(this._plan)!==JSON.stringify(C)&&(this.plan=C),this.toast(n("saved")),!0}async full(){try{return(await this.api("get")).plan}catch(e){return console.warn("RoomMate",e),this.toast(this.t("failed")),null}}async edit(e){if(this.ed||this.opening)return;this.opening=!0;let t=await this.full();this.opening=!1,!(!t||this.ed)&&(this.leave(!0),this.rev=this.home?.rev,this.ed=new K9(this.rm,{plan:t,hass:this._h,t:this.t,floor:this.floor,picture:e,toast:i=>this.toast(i),save:async i=>await this.store(i)?(this._plan=i,!0):!1,close:()=>{this.ed.remove(),this.ed=null,this.rev=null,this.go(this.homeId),this.mount()}}),this.run())}buttonDialog(){let e=this.t,t=this._h,i=new Set(this._plan.buttons||[]),C=Object.keys(t.states).filter(V=>/^(script|scene)\./.test(V)&&!t.entities?.[V]?.hidden).sort((V,o)=>i.has(o)-i.has(V)||A2(t,V).localeCompare(A2(t,o))),n=document.createElement("div");n.className="hello",n.style.zIndex=8,n.innerHTML=`<div><h2>${e("buttons")}</h2><p>${e(C.length?"buttons_txt":"buttons_none")}</p>${C.length>8?`<input type="search" placeholder="${e("search")}" aria-label="${e("search")}">`:""}${C.map(V=>`<label class="ck"><input type="checkbox" value="${h1(V)}" ${i.has(V)?"checked":""}><span>${h1(A2(t,V))}</span></label>`).join("")}<div class="acts" style="position:sticky;bottom:-20px;background:#1b1816;padding:12px 0">${C.length?`<button class="btn p" data-ok>${e("save")}</button>`:""}<button class="btn" data-n>${e("cancel")}</button></div></div>`,this.rm.appendChild(n);let H=()=>{let V=n.querySelectorAll("input:checked").length;n.querySelectorAll("[type=checkbox]:not(:checked)").forEach(o=>{o.disabled=V>=12})};H(),n.oninput=V=>{if(V.target.type==="search"){let o=V.target.value.toLowerCase();n.querySelectorAll(".ck").forEach(a=>{a.hidden=!a.textContent.toLowerCase().includes(o)})}else H()},n.onclick=async V=>{let o=V.target.closest("button");if(!o)return;let a=[...n.querySelectorAll("input:checked")].map(d=>d.value);if(n.remove(),!("ok"in o.dataset))return;let L=await this.full();L&&await this.store({...L,buttons:a})&&this.sc?.frame()}}siteDialog(){let e=this.t,t=this._h.states,i=Object.keys(t).filter(A=>A.startsWith("zone.")).sort((A,v)=>(v==="zone.home")-(A==="zone.home")),C=document.createElement("div");C.className="hello",C.style.zIndex=8;let H=(this._h.config?.country||(e.lang==="da"?"DK":""))==="DK"?"adr":"zone",V=[],o=null;C.innerHTML=`<div><h2>${e("site")}</h2><p>${e("site_txt")}</p><div class="seg2" style="margin-bottom:10px"><button class="tab" data-m2="adr">${e("by_address")}</button><button class="tab" data-m2="zone">${e("by_zone")}</button></div><input type="search" placeholder="${e("address_ph")}" aria-label="${e("address_ph")}" autocomplete="off"><select aria-label="${e("place")}">${(i.length?i:["zone.home"]).map(A=>`<option value="${h1(A)}">${h1(t[A]?A2(this._h,A):e("this_home"))}</option>`).join("")}</select><div class="out" aria-live="polite"></div><div class="acts"><button class="btn p" data-q>${e("search")}</button><button class="btn" data-n>${e("cancel")}</button></div></div>`,this.rm.appendChild(C);let a=C.querySelector(".out"),L=C.querySelector("[type=search]"),d=C.querySelector("select"),s=C.querySelector("[data-q]"),M=()=>{L.hidden=H!=="adr",d.hidden=H==="adr",C.querySelectorAll("[data-m2]").forEach(A=>A.setAttribute("aria-pressed",A.dataset.m2===H))};M();let l=A=>A.toLocaleString(e.lang,{maximumFractionDigits:1}),u=async A=>{s.disabled=!0,a.innerHTML="";try{return await A()}catch(v){return console.warn("RoomMate",v),a.innerHTML=`<p>${e("site_net")}</p>`,null}finally{s.disabled=!1}},p=async A=>{let v=await u(()=>this.api("site",A));if(!v)return;V=v.buildings,o=v.bbr;let f=o?`<p style="margin:12px 0 0">BBR: ${[o.year&&`${e("built")} ${o.year}`,o.living&&`${o.living} ${e("living_area")}`,o.levels&&`${o.levels} ${e("levels")}`].filter(Boolean).join(" \xB7 ")}</p>`:v.bbr_error?`<p style="margin:12px 0 0">${e(`bbr_${v.bbr_error}`)}</p>`:A.address?`<p style="margin:12px 0 0;font-size:13px">${e("bbr_tip")}</p>`:"";a.innerHTML=f+(V.length?`<h3>${e("site_pick")}</h3>${V.map((S,g)=>`<button class="mi" data-i="${g}">${G1("home")}<span>${l(S.w)} \xD7 ${l(S.d)} m<small>${[S.name&&h1(S.name),`${l(S.area)} m\xB2`,S.levels&&`${l(S.levels)} ${e("levels")}`,S.year&&`${e("built")} ${h1(S.year)}`,S.dist>0&&`${S.dist} ${e("away")}`].filter(Boolean).join(" \xB7 ")}</small></span></button>`).join("")}<p style="margin:8px 0 0;font-size:13px">\xA9 <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap contributors</a></p>`:`<p>${e("site_none")}</p>`)},c=async()=>{if(H==="zone")return p({zone:d.value});let A=L.value.trim();if(A.length<3)return L.focus();let v=await u(()=>this.api("address",{text:A}));if(!v)return;let f=v.addresses;a.innerHTML=f.length?f.map(S=>`<button class="mi" ${S.id?`data-adr="${h1(S.id)}"`:`data-more="${h1(S.name)}"`}>${G1(S.id?"home":"more")}<span>${h1(S.name)}</span></button>`).join(""):`<p>${e("address_none")}</p>`};L.onkeydown=A=>{A.key==="Enter"&&(A.preventDefault(),c())},C.onclick=async A=>{let v=A.target.closest("button");if(!v)return;let f=v.dataset;if("n"in f)return C.remove();if(f.m2)return H=f.m2,a.innerHTML="",M();if("q"in f)return c();if(f.adr)return p({address:f.adr});if(f.more)return L.value=`${f.more} `,L.focus();if(f.i){let S=V[+f.i],g=o?.year||+S.year||null,b={w:S.w,d:S.d,poly:S.poly,...g&&{year:g},...o?.living&&{living:o.living}},m=this._plan.floors.some(w=>w.rooms.length);C.remove();let Z=await this.full();if(!Z)return;await this.store({...Z,site:b,north:S.up})&&(this.toast(e("site_done")),m||Q9(this.rm,this._h,e,w=>this.replace(w),b))}}}};customElements.get("roommate-view")||customElements.define("roommate-view",z8);
