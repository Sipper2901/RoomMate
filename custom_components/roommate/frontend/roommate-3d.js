/* RoomMate, MIT. Bundled libraries: THIRD_PARTY_LICENSES.txt */
var p0={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},u0={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},fe=0,E6=1,xe=2;var B0=1,ve=2,v3=3,W5=0,G2=1,a5=2,O5=0,$5=1,S3=2,R6=3,P6=4,Se=5;var L0=100,ge=101,Ze=102,ye=103,_e=104,be=200,we=201,Te=202,Oe=203,M4=204,l4=205,Ee=206,Re=207,Pe=208,ke=209,Ie=210,Be=211,Fe=212,De=213,Ne=214,d4=0,c4=1,p4=2,R0=3,u4=4,h4=5,m4=6,A4=7,k6=0,Ue=1,ze=2,v5=0,I6=1,B6=2,F6=3,p7=4,D6=5,N6=6,U6=7;var z6=300,h0=301,F0=302,G4=303,W4=304,u7=306,o3=1e3,b5=1001,f4=1002,T2=1003,Ge=1004;var h7=1005;var S2=1006,$4=1007;var m0=1008;var $2=1009,G6=1010,W6=1011,g3=1012,X4=1013,S5=1014,L5=1015,E5=1016,q4=1017,Y4=1018,Z3=1020,$6=35902,X6=35899,q6=1021,Y6=1022,s5=1023,w5=1026,A0=1027,K4=1028,Q4=1029,f0=1030,J4=1031;var j4=1033,m7=33776,A7=33777,f7=33778,x7=33779,e9=35840,t9=35841,i9=35842,C9=35843,r9=36196,H9=37492,n9=37496,V9=37488,o9=37489,v7=37490,a9=37491,L9=37808,s9=37809,M9=37810,l9=37811,d9=37812,c9=37813,p9=37814,u9=37815,h9=37816,m9=37817,A9=37818,f9=37819,x9=37820,v9=37821,S9=36492,g9=36494,Z9=36495,y9=36283,_9=36284,S7=36285,b9=36286;var W3=2300,x4=2301,s4=2302,x6=2303,v6=2400,S6=2401,g6=2402;var We=3200;var w9=0,$e=1,K5="",U2="srgb",$3="srgb-linear",X3="linear",Q1="srgb";var O0=7680;var Z6=519,Xe=512,qe=513,Ye=514,T9=515,Ke=516,Qe=517,O9=518,Je=519,v4=35044;var K6="300 es",A5=2e3,a3=2001;function VC(C){for(let e=C.length-1;e>=0;--e)if(C[e]>=65535)return!0;return!1}function oC(C){return ArrayBuffer.isView(C)&&!(C instanceof DataView)}function q3(C){return document.createElementNS("http://www.w3.org/1999/xhtml",C)}function je(){let C=q3("canvas");return C.style.display="block",C}var $8={},L3=null;function Y3(...C){let e="THREE."+C.shift();L3?L3("log",e,...C):console.log(e,...C)}function et(C){let e=C[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=C[1];t&&t.isStackTrace?C[0]+=" "+t.getLocation():C[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return C}function b1(...C){C=et(C);let e="THREE."+C.shift();if(L3)L3("warn",e,...C);else{let t=C[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...C)}}function w1(...C){C=et(C);let e="THREE."+C.shift();if(L3)L3("error",e,...C);else{let t=C[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...C)}}function E0(...C){let e=C.join(" ");e in $8||($8[e]=!0,b1(...C))}function tt(C,e,t){return new Promise(function(i,r){function H(){switch(C.clientWaitSync(e,C.SYNC_FLUSH_COMMANDS_BIT,0)){case C.WAIT_FAILED:r();break;case C.TIMEOUT_EXPIRED:setTimeout(H,t);break;default:i()}}setTimeout(H,t)})}var it={[d4]:c4,[p4]:m4,[u4]:A4,[R0]:h4,[c4]:d4,[m4]:p4,[A4]:u4,[h4]:R0},f5=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let H=r.indexOf(t);H!==-1&&r.splice(H,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let H=0,n=r.length;H<n;H++)r[H].call(this,e);e.target=null}}},k2=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],X8=1234567,z3=Math.PI/180,s3=180/Math.PI;function z5(){let C=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(k2[C&255]+k2[C>>8&255]+k2[C>>16&255]+k2[C>>24&255]+"-"+k2[e&255]+k2[e>>8&255]+"-"+k2[e>>16&15|64]+k2[e>>24&255]+"-"+k2[t&63|128]+k2[t>>8&255]+"-"+k2[t>>16&255]+k2[t>>24&255]+k2[i&255]+k2[i>>8&255]+k2[i>>16&255]+k2[i>>24&255]).toLowerCase()}function U1(C,e,t){return Math.max(e,Math.min(t,C))}function Q6(C,e){return(C%e+e)%e}function aC(C,e,t,i,r){return i+(C-e)*(r-i)/(t-e)}function LC(C,e,t){return C!==e?(t-C)/(e-C):0}function G3(C,e,t){return(1-t)*C+t*e}function sC(C,e,t,i){return G3(C,e,1-Math.exp(-t*i))}function MC(C,e=1){return e-Math.abs(Q6(C,e*2)-e)}function lC(C,e,t){return C<=e?0:C>=t?1:(C=(C-e)/(t-e),C*C*(3-2*C))}function dC(C,e,t){return C<=e?0:C>=t?1:(C=(C-e)/(t-e),C*C*C*(C*(C*6-15)+10))}function cC(C,e){return C+Math.floor(Math.random()*(e-C+1))}function pC(C,e){return C+Math.random()*(e-C)}function uC(C){return C*(.5-Math.random())}function hC(C){C!==void 0&&(X8=C);let e=X8+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function mC(C){return C*z3}function AC(C){return C*s3}function fC(C){return(C&C-1)===0&&C!==0}function xC(C){return Math.pow(2,Math.ceil(Math.log(C)/Math.LN2))}function vC(C){return Math.pow(2,Math.floor(Math.log(C)/Math.LN2))}function SC(C,e,t,i,r){let H=Math.cos,n=Math.sin,V=H(t/2),o=n(t/2),a=H((e+i)/2),L=n((e+i)/2),d=H((e-i)/2),s=n((e-i)/2),M=H((i-e)/2),l=n((i-e)/2);switch(r){case"XYX":C.set(V*L,o*d,o*s,V*a);break;case"YZY":C.set(o*s,V*L,o*d,V*a);break;case"ZXZ":C.set(o*d,o*s,V*L,V*a);break;case"XZX":C.set(V*L,o*l,o*M,V*a);break;case"YXY":C.set(o*M,V*L,o*l,V*a);break;case"ZYZ":C.set(o*l,o*M,V*L,V*a);break;default:b1("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function m5(C,e){switch(e.constructor){case Float32Array:return C;case Uint32Array:return C/4294967295;case Uint16Array:return C/65535;case Uint8Array:return C/255;case Int32Array:return Math.max(C/2147483647,-1);case Int16Array:return Math.max(C/32767,-1);case Int8Array:return Math.max(C/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function e2(C,e){switch(e.constructor){case Float32Array:return C;case Uint32Array:return Math.round(C*4294967295);case Uint16Array:return Math.round(C*65535);case Uint8Array:return Math.round(C*255);case Int32Array:return Math.round(C*2147483647);case Int16Array:return Math.round(C*32767);case Int8Array:return Math.round(C*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var J6={DEG2RAD:z3,RAD2DEG:s3,generateUUID:z5,clamp:U1,euclideanModulo:Q6,mapLinear:aC,inverseLerp:LC,lerp:G3,damp:sC,pingpong:MC,smoothstep:lC,smootherstep:dC,randInt:cC,randFloat:pC,randFloatSpread:uC,seededRandom:hC,degToRad:mC,radToDeg:AC,isPowerOfTwo:fC,ceilPowerOfTwo:xC,floorPowerOfTwo:vC,setQuaternionFromProperEuler:SC,normalize:e2,denormalize:m5},x1=class C{static{C.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=U1(this.x,e.x,t.x),this.y=U1(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=U1(this.x,e,t),this.y=U1(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(U1(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(U1(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),H=this.x-e.x,n=this.y-e.y;return this.x=H*i-n*r+e.x,this.y=H*r+n*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},J2=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,H,n,V){let o=i[r+0],a=i[r+1],L=i[r+2],d=i[r+3],s=H[n+0],M=H[n+1],l=H[n+2],u=H[n+3];if(d!==u||o!==s||a!==M||L!==l){let c=o*s+a*M+L*l+d*u;c<0&&(s=-s,M=-M,l=-l,u=-u,c=-c);let p=1-V;if(c<.9995){let A=Math.acos(c),S=Math.sin(A);p=Math.sin(p*A)/S,V=Math.sin(V*A)/S,o=o*p+s*V,a=a*p+M*V,L=L*p+l*V,d=d*p+u*V}else{o=o*p+s*V,a=a*p+M*V,L=L*p+l*V,d=d*p+u*V;let A=1/Math.sqrt(o*o+a*a+L*L+d*d);o*=A,a*=A,L*=A,d*=A}}e[t]=o,e[t+1]=a,e[t+2]=L,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,H,n){let V=i[r],o=i[r+1],a=i[r+2],L=i[r+3],d=H[n],s=H[n+1],M=H[n+2],l=H[n+3];return e[t]=V*l+L*d+o*M-a*s,e[t+1]=o*l+L*s+a*d-V*M,e[t+2]=a*l+L*M+V*s-o*d,e[t+3]=L*l-V*d-o*s-a*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,H=e._z,n=e._order,V=Math.cos,o=Math.sin,a=V(i/2),L=V(r/2),d=V(H/2),s=o(i/2),M=o(r/2),l=o(H/2);switch(n){case"XYZ":this._x=s*L*d+a*M*l,this._y=a*M*d-s*L*l,this._z=a*L*l+s*M*d,this._w=a*L*d-s*M*l;break;case"YXZ":this._x=s*L*d+a*M*l,this._y=a*M*d-s*L*l,this._z=a*L*l-s*M*d,this._w=a*L*d+s*M*l;break;case"ZXY":this._x=s*L*d-a*M*l,this._y=a*M*d+s*L*l,this._z=a*L*l+s*M*d,this._w=a*L*d-s*M*l;break;case"ZYX":this._x=s*L*d-a*M*l,this._y=a*M*d+s*L*l,this._z=a*L*l-s*M*d,this._w=a*L*d+s*M*l;break;case"YZX":this._x=s*L*d+a*M*l,this._y=a*M*d+s*L*l,this._z=a*L*l-s*M*d,this._w=a*L*d-s*M*l;break;case"XZY":this._x=s*L*d-a*M*l,this._y=a*M*d-s*L*l,this._z=a*L*l+s*M*d,this._w=a*L*d+s*M*l;break;default:b1("Quaternion: .setFromEuler() encountered an unknown order: "+n)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],H=t[8],n=t[1],V=t[5],o=t[9],a=t[2],L=t[6],d=t[10],s=i+V+d;if(s>0){let M=.5/Math.sqrt(s+1);this._w=.25/M,this._x=(L-o)*M,this._y=(H-a)*M,this._z=(n-r)*M}else if(i>V&&i>d){let M=2*Math.sqrt(1+i-V-d);this._w=(L-o)/M,this._x=.25*M,this._y=(r+n)/M,this._z=(H+a)/M}else if(V>d){let M=2*Math.sqrt(1+V-i-d);this._w=(H-a)/M,this._x=(r+n)/M,this._y=.25*M,this._z=(o+L)/M}else{let M=2*Math.sqrt(1+d-i-V);this._w=(n-r)/M,this._x=(H+a)/M,this._y=(o+L)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(U1(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,H=e._z,n=e._w,V=t._x,o=t._y,a=t._z,L=t._w;return this._x=i*L+n*V+r*a-H*o,this._y=r*L+n*o+H*V-i*a,this._z=H*L+n*a+i*o-r*V,this._w=n*L-i*V-r*o-H*a,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,H=e._z,n=e._w,V=this.dot(e);V<0&&(i=-i,r=-r,H=-H,n=-n,V=-V);let o=1-t;if(V<.9995){let a=Math.acos(V),L=Math.sin(a);o=Math.sin(o*a)/L,t=Math.sin(t*a)/L,this._x=this._x*o+i*t,this._y=this._y*o+r*t,this._z=this._z*o+H*t,this._w=this._w*o+n*t,this._onChangeCallback()}else this._x=this._x*o+i*t,this._y=this._y*o+r*t,this._z=this._z*o+H*t,this._w=this._w*o+n*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),H=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),H*Math.sin(t),H*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class C{static{C.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(q8.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(q8.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,H=e.elements;return this.x=H[0]*t+H[3]*i+H[6]*r,this.y=H[1]*t+H[4]*i+H[7]*r,this.z=H[2]*t+H[5]*i+H[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,H=e.elements,n=1/(H[3]*t+H[7]*i+H[11]*r+H[15]);return this.x=(H[0]*t+H[4]*i+H[8]*r+H[12])*n,this.y=(H[1]*t+H[5]*i+H[9]*r+H[13])*n,this.z=(H[2]*t+H[6]*i+H[10]*r+H[14])*n,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,H=e.x,n=e.y,V=e.z,o=e.w,a=2*(n*r-V*i),L=2*(V*t-H*r),d=2*(H*i-n*t);return this.x=t+o*a+n*d-V*L,this.y=i+o*L+V*a-H*d,this.z=r+o*d+H*L-n*a,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,H=e.elements;return this.x=H[0]*t+H[4]*i+H[8]*r,this.y=H[1]*t+H[5]*i+H[9]*r,this.z=H[2]*t+H[6]*i+H[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=U1(this.x,e.x,t.x),this.y=U1(this.y,e.y,t.y),this.z=U1(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=U1(this.x,e,t),this.y=U1(this.y,e,t),this.z=U1(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(U1(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,H=e.z,n=t.x,V=t.y,o=t.z;return this.x=r*o-H*V,this.y=H*n-i*o,this.z=i*V-r*n,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return j9.copy(this).projectOnVector(e),this.sub(j9)}reflect(e){return this.sub(j9.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(U1(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},j9=new O,q8=new J2,k1=class C{static{C.prototype.isMatrix3=!0}constructor(e,t,i,r,H,n,V,o,a){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,H,n,V,o,a)}set(e,t,i,r,H,n,V,o,a){let L=this.elements;return L[0]=e,L[1]=r,L[2]=V,L[3]=t,L[4]=H,L[5]=o,L[6]=i,L[7]=n,L[8]=a,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,H=this.elements,n=i[0],V=i[3],o=i[6],a=i[1],L=i[4],d=i[7],s=i[2],M=i[5],l=i[8],u=r[0],c=r[3],p=r[6],A=r[1],S=r[4],f=r[7],Z=r[2],v=r[5],b=r[8];return H[0]=n*u+V*A+o*Z,H[3]=n*c+V*S+o*v,H[6]=n*p+V*f+o*b,H[1]=a*u+L*A+d*Z,H[4]=a*c+L*S+d*v,H[7]=a*p+L*f+d*b,H[2]=s*u+M*A+l*Z,H[5]=s*c+M*S+l*v,H[8]=s*p+M*f+l*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],H=e[3],n=e[4],V=e[5],o=e[6],a=e[7],L=e[8];return t*n*L-t*V*a-i*H*L+i*V*o+r*H*a-r*n*o}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],H=e[3],n=e[4],V=e[5],o=e[6],a=e[7],L=e[8],d=L*n-V*a,s=V*o-L*H,M=a*H-n*o,l=t*d+i*s+r*M;if(l===0)return this.set(0,0,0,0,0,0,0,0,0);let u=1/l;return e[0]=d*u,e[1]=(r*a-L*i)*u,e[2]=(V*i-r*n)*u,e[3]=s*u,e[4]=(L*t-r*o)*u,e[5]=(r*H-V*t)*u,e[6]=M*u,e[7]=(i*o-a*t)*u,e[8]=(n*t-i*H)*u,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,H,n,V){let o=Math.cos(H),a=Math.sin(H);return this.set(i*o,i*a,-i*(o*n+a*V)+n+e,-r*a,r*o,-r*(-a*n+o*V)+V+t,0,0,1),this}scale(e,t){return E0("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(e6.makeScale(e,t)),this}rotate(e){return E0("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(e6.makeRotation(-e)),this}translate(e,t){return E0("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(e6.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},e6=new k1,Y8=new k1().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),K8=new k1().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gC(){let C={enabled:!0,workingColorSpace:$3,spaces:{},convert:function(r,H,n){return this.enabled===!1||H===n||!H||!n||(this.spaces[H].transfer===Q1&&(r.r=G5(r.r),r.g=G5(r.g),r.b=G5(r.b)),this.spaces[H].primaries!==this.spaces[n].primaries&&(r.applyMatrix3(this.spaces[H].toXYZ),r.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===Q1&&(r.r=V3(r.r),r.g=V3(r.g),r.b=V3(r.b))),r},workingToColorSpace:function(r,H){return this.convert(r,this.workingColorSpace,H)},colorSpaceToWorking:function(r,H){return this.convert(r,H,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===K5?X3:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,H=this.workingColorSpace){return r.fromArray(this.spaces[H].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,H,n){return r.copy(this.spaces[H].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,H){return E0("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),C.workingToColorSpace(r,H)},toWorkingColorSpace:function(r,H){return E0("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),C.colorSpaceToWorking(r,H)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return C.define({[$3]:{primaries:e,whitePoint:i,transfer:X3,toXYZ:Y8,fromXYZ:K8,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:U2},outputColorSpaceConfig:{drawingBufferColorSpace:U2}},[U2]:{primaries:e,whitePoint:i,transfer:Q1,toXYZ:Y8,fromXYZ:K8,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:U2}}}),C}var W1=gC();function G5(C){return C<.04045?C*.0773993808:Math.pow(C*.9478672986+.0521327014,2.4)}function V3(C){return C<.0031308?C*12.92:1.055*Math.pow(C,.41666)-.055}var G0,S4=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{G0===void 0&&(G0=q3("canvas")),G0.width=e.width,G0.height=e.height;let r=G0.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=G0}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=q3("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),H=r.data;for(let n=0;n<H.length;n++)H[n]=G5(H[n]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(G5(t[i]/255)*255):t[i]=G5(t[i]);return{data:t,width:e.width,height:e.height}}else return b1("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ZC=0,M3=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ZC++}),this.uuid=z5(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let H;if(Array.isArray(r)){H=[];for(let n=0,V=r.length;n<V;n++)r[n].isDataTexture?H.push(t6(r[n].image)):H.push(t6(r[n]))}else H=t6(r);i.url=H}return t||(e.images[this.uuid]=i),i}};function t6(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap?S4.getDataURL(C):C.data?{data:Array.from(C.data),width:C.width,height:C.height,type:C.data.constructor.name}:(b1("Texture: Unable to serialize Texture."),{})}var yC=0,i6=new O,z2=class C extends f5{constructor(e=C.DEFAULT_IMAGE,t=C.DEFAULT_MAPPING,i=b5,r=b5,H=S2,n=m0,V=s5,o=$2,a=C.DEFAULT_ANISOTROPY,L=K5){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yC++}),this.uuid=z5(),this.name="",this.source=new M3(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=H,this.minFilter=n,this.anisotropy=a,this.format=V,this.internalFormat=null,this.type=o,this.offset=new x1(0,0),this.repeat=new x1(1,1),this.center=new x1(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new k1,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=L,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(i6).x}get height(){return this.source.getSize(i6).y}get depth(){return this.source.getSize(i6).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){b1(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){b1(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==z6)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case o3:e.x=e.x-Math.floor(e.x);break;case b5:e.x=e.x<0?0:1;break;case f4:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case o3:e.y=e.y-Math.floor(e.y);break;case b5:e.y=e.y<0?0:1;break;case f4:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};z2.DEFAULT_IMAGE=null;z2.DEFAULT_MAPPING=z6;z2.DEFAULT_ANISOTROPY=1;var o2=class C{static{C.prototype.isVector4=!0}constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,H=this.w,n=e.elements;return this.x=n[0]*t+n[4]*i+n[8]*r+n[12]*H,this.y=n[1]*t+n[5]*i+n[9]*r+n[13]*H,this.z=n[2]*t+n[6]*i+n[10]*r+n[14]*H,this.w=n[3]*t+n[7]*i+n[11]*r+n[15]*H,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,H,o=e.elements,a=o[0],L=o[4],d=o[8],s=o[1],M=o[5],l=o[9],u=o[2],c=o[6],p=o[10];if(Math.abs(L-s)<.01&&Math.abs(d-u)<.01&&Math.abs(l-c)<.01){if(Math.abs(L+s)<.1&&Math.abs(d+u)<.1&&Math.abs(l+c)<.1&&Math.abs(a+M+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(a+1)/2,f=(M+1)/2,Z=(p+1)/2,v=(L+s)/4,b=(d+u)/4,m=(l+c)/4;return S>f&&S>Z?S<.01?(i=0,r=.707106781,H=.707106781):(i=Math.sqrt(S),r=v/i,H=b/i):f>Z?f<.01?(i=.707106781,r=0,H=.707106781):(r=Math.sqrt(f),i=v/r,H=m/r):Z<.01?(i=.707106781,r=.707106781,H=0):(H=Math.sqrt(Z),i=b/H,r=m/H),this.set(i,r,H,t),this}let A=Math.sqrt((c-l)*(c-l)+(d-u)*(d-u)+(s-L)*(s-L));return Math.abs(A)<.001&&(A=1),this.x=(c-l)/A,this.y=(d-u)/A,this.z=(s-L)/A,this.w=Math.acos((a+M+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=U1(this.x,e.x,t.x),this.y=U1(this.y,e.y,t.y),this.z=U1(this.z,e.z,t.z),this.w=U1(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=U1(this.x,e,t),this.y=U1(this.y,e,t),this.z=U1(this.z,e,t),this.w=U1(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(U1(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},g4=class extends f5{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:S2,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new o2(0,0,e,t),this.scissorTest=!1,this.viewport=new o2(0,0,e,t),this.textures=[];let r={width:e,height:t,depth:i.depth},H=new z2(r),n=i.count;for(let V=0;V<n;V++)this.textures[V]=H.clone(),this.textures[V].isRenderTargetTexture=!0,this.textures[V].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:S2,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,H=this.textures.length;r<H;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new M3(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},j2=class extends g4{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},K3=class extends z2{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=T2,this.minFilter=T2,this.wrapR=b5,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Z4=class extends z2{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=T2,this.minFilter=T2,this.wrapR=b5,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var q1=class C{static{C.prototype.isMatrix4=!0}constructor(e,t,i,r,H,n,V,o,a,L,d,s,M,l,u,c){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,H,n,V,o,a,L,d,s,M,l,u,c)}set(e,t,i,r,H,n,V,o,a,L,d,s,M,l,u,c){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=H,p[5]=n,p[9]=V,p[13]=o,p[2]=a,p[6]=L,p[10]=d,p[14]=s,p[3]=M,p[7]=l,p[11]=u,p[15]=c,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new C().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/W0.setFromMatrixColumn(e,0).length(),H=1/W0.setFromMatrixColumn(e,1).length(),n=1/W0.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*H,t[5]=i[5]*H,t[6]=i[6]*H,t[7]=0,t[8]=i[8]*n,t[9]=i[9]*n,t[10]=i[10]*n,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,H=e.z,n=Math.cos(i),V=Math.sin(i),o=Math.cos(r),a=Math.sin(r),L=Math.cos(H),d=Math.sin(H);if(e.order==="XYZ"){let s=n*L,M=n*d,l=V*L,u=V*d;t[0]=o*L,t[4]=-o*d,t[8]=a,t[1]=M+l*a,t[5]=s-u*a,t[9]=-V*o,t[2]=u-s*a,t[6]=l+M*a,t[10]=n*o}else if(e.order==="YXZ"){let s=o*L,M=o*d,l=a*L,u=a*d;t[0]=s+u*V,t[4]=l*V-M,t[8]=n*a,t[1]=n*d,t[5]=n*L,t[9]=-V,t[2]=M*V-l,t[6]=u+s*V,t[10]=n*o}else if(e.order==="ZXY"){let s=o*L,M=o*d,l=a*L,u=a*d;t[0]=s-u*V,t[4]=-n*d,t[8]=l+M*V,t[1]=M+l*V,t[5]=n*L,t[9]=u-s*V,t[2]=-n*a,t[6]=V,t[10]=n*o}else if(e.order==="ZYX"){let s=n*L,M=n*d,l=V*L,u=V*d;t[0]=o*L,t[4]=l*a-M,t[8]=s*a+u,t[1]=o*d,t[5]=u*a+s,t[9]=M*a-l,t[2]=-a,t[6]=V*o,t[10]=n*o}else if(e.order==="YZX"){let s=n*o,M=n*a,l=V*o,u=V*a;t[0]=o*L,t[4]=u-s*d,t[8]=l*d+M,t[1]=d,t[5]=n*L,t[9]=-V*L,t[2]=-a*L,t[6]=M*d+l,t[10]=s-u*d}else if(e.order==="XZY"){let s=n*o,M=n*a,l=V*o,u=V*a;t[0]=o*L,t[4]=-d,t[8]=a*L,t[1]=s*d+u,t[5]=n*L,t[9]=M*d-l,t[2]=l*d-M,t[6]=V*L,t[10]=u*d+s}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_C,e,bC)}lookAt(e,t,i){let r=this.elements;return K2.subVectors(e,t),K2.lengthSq()===0&&(K2.z=1),K2.normalize(),r0.crossVectors(i,K2),r0.lengthSq()===0&&(Math.abs(i.z)===1?K2.x+=1e-4:K2.z+=1e-4,K2.normalize(),r0.crossVectors(i,K2)),r0.normalize(),F7.crossVectors(K2,r0),r[0]=r0.x,r[4]=F7.x,r[8]=K2.x,r[1]=r0.y,r[5]=F7.y,r[9]=K2.y,r[2]=r0.z,r[6]=F7.z,r[10]=K2.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,H=this.elements,n=i[0],V=i[4],o=i[8],a=i[12],L=i[1],d=i[5],s=i[9],M=i[13],l=i[2],u=i[6],c=i[10],p=i[14],A=i[3],S=i[7],f=i[11],Z=i[15],v=r[0],b=r[4],m=r[8],g=r[12],w=r[1],T=r[5],R=r[9],W=r[13],$=r[2],_=r[6],I=r[10],B=r[14],N=r[3],K=r[7],C1=r[11],n1=r[15];return H[0]=n*v+V*w+o*$+a*N,H[4]=n*b+V*T+o*_+a*K,H[8]=n*m+V*R+o*I+a*C1,H[12]=n*g+V*W+o*B+a*n1,H[1]=L*v+d*w+s*$+M*N,H[5]=L*b+d*T+s*_+M*K,H[9]=L*m+d*R+s*I+M*C1,H[13]=L*g+d*W+s*B+M*n1,H[2]=l*v+u*w+c*$+p*N,H[6]=l*b+u*T+c*_+p*K,H[10]=l*m+u*R+c*I+p*C1,H[14]=l*g+u*W+c*B+p*n1,H[3]=A*v+S*w+f*$+Z*N,H[7]=A*b+S*T+f*_+Z*K,H[11]=A*m+S*R+f*I+Z*C1,H[15]=A*g+S*W+f*B+Z*n1,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],H=e[12],n=e[1],V=e[5],o=e[9],a=e[13],L=e[2],d=e[6],s=e[10],M=e[14],l=e[3],u=e[7],c=e[11],p=e[15],A=o*M-a*s,S=V*M-a*d,f=V*s-o*d,Z=n*M-a*L,v=n*s-o*L,b=n*d-V*L;return t*(u*A-c*S+p*f)-i*(l*A-c*Z+p*v)+r*(l*S-u*Z+p*b)-H*(l*f-u*v+c*b)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],H=e[1],n=e[5],V=e[9],o=e[2],a=e[6],L=e[10];return t*(n*L-V*a)-i*(H*L-V*o)+r*(H*a-n*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],H=e[3],n=e[4],V=e[5],o=e[6],a=e[7],L=e[8],d=e[9],s=e[10],M=e[11],l=e[12],u=e[13],c=e[14],p=e[15],A=t*V-i*n,S=t*o-r*n,f=t*a-H*n,Z=i*o-r*V,v=i*a-H*V,b=r*a-H*o,m=L*u-d*l,g=L*c-s*l,w=L*p-M*l,T=d*c-s*u,R=d*p-M*u,W=s*p-M*c,$=A*W-S*R+f*T+Z*w-v*g+b*m;if($===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let _=1/$;return e[0]=(V*W-o*R+a*T)*_,e[1]=(r*R-i*W-H*T)*_,e[2]=(u*b-c*v+p*Z)*_,e[3]=(s*v-d*b-M*Z)*_,e[4]=(o*w-n*W-a*g)*_,e[5]=(t*W-r*w+H*g)*_,e[6]=(c*f-l*b-p*S)*_,e[7]=(L*b-s*f+M*S)*_,e[8]=(n*R-V*w+a*m)*_,e[9]=(i*w-t*R-H*m)*_,e[10]=(l*v-u*f+p*A)*_,e[11]=(d*f-L*v-M*A)*_,e[12]=(V*g-n*T-o*m)*_,e[13]=(t*T-i*g+r*m)*_,e[14]=(u*S-l*Z-c*A)*_,e[15]=(L*Z-d*S+s*A)*_,this}scale(e){let t=this.elements,i=e.x,r=e.y,H=e.z;return t[0]*=i,t[4]*=r,t[8]*=H,t[1]*=i,t[5]*=r,t[9]*=H,t[2]*=i,t[6]*=r,t[10]*=H,t[3]*=i,t[7]*=r,t[11]*=H,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),H=1-i,n=e.x,V=e.y,o=e.z,a=H*n,L=H*V;return this.set(a*n+i,a*V-r*o,a*o+r*V,0,a*V+r*o,L*V+i,L*o-r*n,0,a*o-r*V,L*o+r*n,H*o*o+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,H,n){return this.set(1,i,H,0,e,1,n,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,H=t._x,n=t._y,V=t._z,o=t._w,a=H+H,L=n+n,d=V+V,s=H*a,M=H*L,l=H*d,u=n*L,c=n*d,p=V*d,A=o*a,S=o*L,f=o*d,Z=i.x,v=i.y,b=i.z;return r[0]=(1-(u+p))*Z,r[1]=(M+f)*Z,r[2]=(l-S)*Z,r[3]=0,r[4]=(M-f)*v,r[5]=(1-(s+p))*v,r[6]=(c+A)*v,r[7]=0,r[8]=(l+S)*b,r[9]=(c-A)*b,r[10]=(1-(s+u))*b,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let H=this.determinantAffine();if(H===0)return i.set(1,1,1),t.identity(),this;let n=W0.set(r[0],r[1],r[2]).length(),V=W0.set(r[4],r[5],r[6]).length(),o=W0.set(r[8],r[9],r[10]).length();H<0&&(n=-n),p5.copy(this);let a=1/n,L=1/V,d=1/o;return p5.elements[0]*=a,p5.elements[1]*=a,p5.elements[2]*=a,p5.elements[4]*=L,p5.elements[5]*=L,p5.elements[6]*=L,p5.elements[8]*=d,p5.elements[9]*=d,p5.elements[10]*=d,t.setFromRotationMatrix(p5),i.x=n,i.y=V,i.z=o,this}makePerspective(e,t,i,r,H,n,V=A5,o=!1){let a=this.elements,L=2*H/(t-e),d=2*H/(i-r),s=(t+e)/(t-e),M=(i+r)/(i-r),l,u;if(o)l=H/(n-H),u=n*H/(n-H);else if(V===A5)l=-(n+H)/(n-H),u=-2*n*H/(n-H);else if(V===a3)l=-n/(n-H),u=-n*H/(n-H);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+V);return a[0]=L,a[4]=0,a[8]=s,a[12]=0,a[1]=0,a[5]=d,a[9]=M,a[13]=0,a[2]=0,a[6]=0,a[10]=l,a[14]=u,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(e,t,i,r,H,n,V=A5,o=!1){let a=this.elements,L=2/(t-e),d=2/(i-r),s=-(t+e)/(t-e),M=-(i+r)/(i-r),l,u;if(o)l=1/(n-H),u=n/(n-H);else if(V===A5)l=-2/(n-H),u=-(n+H)/(n-H);else if(V===a3)l=-1/(n-H),u=-H/(n-H);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+V);return a[0]=L,a[4]=0,a[8]=0,a[12]=s,a[1]=0,a[5]=d,a[9]=0,a[13]=M,a[2]=0,a[6]=0,a[10]=l,a[14]=u,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},W0=new O,p5=new q1,_C=new O(0,0,0),bC=new O(1,1,1),r0=new O,F7=new O,K2=new O,Q8=new q1,J8=new J2,X5=class C{constructor(e=0,t=0,i=0,r=C.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,H=r[0],n=r[4],V=r[8],o=r[1],a=r[5],L=r[9],d=r[2],s=r[6],M=r[10];switch(t){case"XYZ":this._y=Math.asin(U1(V,-1,1)),Math.abs(V)<.9999999?(this._x=Math.atan2(-L,M),this._z=Math.atan2(-n,H)):(this._x=Math.atan2(s,a),this._z=0);break;case"YXZ":this._x=Math.asin(-U1(L,-1,1)),Math.abs(L)<.9999999?(this._y=Math.atan2(V,M),this._z=Math.atan2(o,a)):(this._y=Math.atan2(-d,H),this._z=0);break;case"ZXY":this._x=Math.asin(U1(s,-1,1)),Math.abs(s)<.9999999?(this._y=Math.atan2(-d,M),this._z=Math.atan2(-n,a)):(this._y=0,this._z=Math.atan2(o,H));break;case"ZYX":this._y=Math.asin(-U1(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(s,M),this._z=Math.atan2(o,H)):(this._x=0,this._z=Math.atan2(-n,a));break;case"YZX":this._z=Math.asin(U1(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-L,a),this._y=Math.atan2(-d,H)):(this._x=0,this._y=Math.atan2(V,M));break;case"XZY":this._z=Math.asin(-U1(n,-1,1)),Math.abs(n)<.9999999?(this._x=Math.atan2(s,a),this._y=Math.atan2(V,H)):(this._x=Math.atan2(-L,M),this._y=0);break;default:b1("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Q8.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Q8,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return J8.setFromEuler(this),this.setFromQuaternion(J8,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};X5.DEFAULT_ORDER="XYZ";var l3=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},wC=0,j8=new O,$0=new J2,I5=new q1,D7=new O,R3=new O,TC=new O,OC=new J2,ee=new O(1,0,0),te=new O(0,1,0),ie=new O(0,0,1),Ce={type:"added"},EC={type:"removed"},X0={type:"childadded",child:null},C6={type:"childremoved",child:null},O2=class C extends f5{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wC++}),this.uuid=z5(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=C.DEFAULT_UP.clone();let e=new O,t=new X5,i=new J2,r=new O(1,1,1);function H(){i.setFromEuler(t,!1)}function n(){t.setFromQuaternion(i,void 0,!1)}t._onChange(H),i._onChange(n),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new q1},normalMatrix:{value:new k1}}),this.matrix=new q1,this.matrixWorld=new q1,this.matrixAutoUpdate=C.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=C.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new l3,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return $0.setFromAxisAngle(e,t),this.quaternion.multiply($0),this}rotateOnWorldAxis(e,t){return $0.setFromAxisAngle(e,t),this.quaternion.premultiply($0),this}rotateX(e){return this.rotateOnAxis(ee,e)}rotateY(e){return this.rotateOnAxis(te,e)}rotateZ(e){return this.rotateOnAxis(ie,e)}translateOnAxis(e,t){return j8.copy(e).applyQuaternion(this.quaternion),this.position.add(j8.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ee,e)}translateY(e){return this.translateOnAxis(te,e)}translateZ(e){return this.translateOnAxis(ie,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(I5.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?D7.copy(e):D7.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),R3.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?I5.lookAt(R3,D7,this.up):I5.lookAt(D7,R3,this.up),this.quaternion.setFromRotationMatrix(I5),r&&(I5.extractRotation(r.matrixWorld),$0.setFromRotationMatrix(I5),this.quaternion.premultiply($0.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(w1("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ce),X0.child=e,this.dispatchEvent(X0),X0.child=null):w1("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(EC),C6.child=e,this.dispatchEvent(C6),C6.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),I5.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),I5.multiply(e.parent.matrixWorld)),e.applyMatrix4(I5),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ce),X0.child=e,this.dispatchEvent(X0),X0.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let n=this.children[i].getObjectByProperty(e,t);if(n!==void 0)return n}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let H=0,n=r.length;H<n;H++)r[H].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(R3,e,TC),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(R3,OC,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,H=this.matrix.elements;H[12]+=t-H[0]*t-H[4]*i-H[8]*r,H[13]+=i-H[1]*t-H[5]*i-H[9]*r,H[14]+=r-H[2]*t-H[6]*i-H[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let H=this.children;for(let n=0,V=H.length;n<V;n++)H[n].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),this.static!==!1&&(r.static=this.static),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(V=>({...V,boundingBox:V.boundingBox?V.boundingBox.toJSON():void 0,boundingSphere:V.boundingSphere?V.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(V=>({...V})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function H(V,o){return V[o.uuid]===void 0&&(V[o.uuid]=o.toJSON(e)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=H(e.geometries,this.geometry);let V=this.geometry.parameters;if(V!==void 0&&V.shapes!==void 0){let o=V.shapes;if(Array.isArray(o))for(let a=0,L=o.length;a<L;a++){let d=o[a];H(e.shapes,d)}else H(e.shapes,o)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(H(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let V=[];for(let o=0,a=this.material.length;o<a;o++)V.push(H(e.materials,this.material[o]));r.material=V}else r.material=H(e.materials,this.material);if(this.children.length>0){r.children=[];for(let V=0;V<this.children.length;V++)r.children.push(this.children[V].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let V=0;V<this.animations.length;V++){let o=this.animations[V];r.animations.push(H(e.animations,o))}}if(t){let V=n(e.geometries),o=n(e.materials),a=n(e.textures),L=n(e.images),d=n(e.shapes),s=n(e.skeletons),M=n(e.animations),l=n(e.nodes);V.length>0&&(i.geometries=V),o.length>0&&(i.materials=o),a.length>0&&(i.textures=a),L.length>0&&(i.images=L),d.length>0&&(i.shapes=d),s.length>0&&(i.skeletons=s),M.length>0&&(i.animations=M),l.length>0&&(i.nodes=l)}return i.object=r,i;function n(V){let o=[];for(let a in V){let L=V[a];delete L.metadata,o.push(L)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};O2.DEFAULT_UP=new O(0,1,0);O2.DEFAULT_MATRIX_AUTO_UPDATE=!0;O2.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var V5=class extends O2{constructor(){super(),this.isGroup=!0,this.type="Group"}},RC={type:"move"},d3=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new V5,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new V5,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new V5,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,H=null,n=null,V=this._targetRay,o=this._grip,a=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(a&&e.hand){n=!0;for(let u of e.hand.values()){let c=t.getJointPose(u,i),p=this._getHandJoint(a,u);c!==null&&(p.matrix.fromArray(c.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=c.radius),p.visible=c!==null}let L=a.joints["index-finger-tip"],d=a.joints["thumb-tip"],s=L.position.distanceTo(d.position),M=.02,l=.005;a.inputState.pinching&&s>M+l?(a.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!a.inputState.pinching&&s<=M-l&&(a.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(H=t.getPose(e.gripSpace,i),H!==null&&(o.matrix.fromArray(H.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,H.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(H.linearVelocity)):o.hasLinearVelocity=!1,H.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(H.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));V!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&H!==null&&(r=H),r!==null&&(V.matrix.fromArray(r.transform.matrix),V.matrix.decompose(V.position,V.rotation,V.scale),V.matrixWorldNeedsUpdate=!0,r.linearVelocity?(V.hasLinearVelocity=!0,V.linearVelocity.copy(r.linearVelocity)):V.hasLinearVelocity=!1,r.angularVelocity?(V.hasAngularVelocity=!0,V.angularVelocity.copy(r.angularVelocity)):V.hasAngularVelocity=!1,this.dispatchEvent(RC)))}return V!==null&&(V.visible=r!==null),o!==null&&(o.visible=H!==null),a!==null&&(a.visible=n!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new V5;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Ct={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},H0={h:0,s:0,l:0},N7={h:0,s:0,l:0};function r6(C,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?C+(e-C)*6*t:t<1/2?e:t<2/3?C+(e-C)*6*(2/3-t):C}var R1=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=U2){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,W1.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=W1.workingColorSpace){return this.r=e,this.g=t,this.b=i,W1.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=W1.workingColorSpace){if(e=Q6(e,1),t=U1(t,0,1),i=U1(i,0,1),t===0)this.r=this.g=this.b=i;else{let H=i<=.5?i*(1+t):i+t-i*t,n=2*i-H;this.r=r6(n,H,e+1/3),this.g=r6(n,H,e),this.b=r6(n,H,e-1/3)}return W1.colorSpaceToWorking(this,r),this}setStyle(e,t=U2){function i(H){H!==void 0&&parseFloat(H)<1&&b1("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let H,n=r[1],V=r[2];switch(n){case"rgb":case"rgba":if(H=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(V))return i(H[4]),this.setRGB(Math.min(255,parseInt(H[1],10))/255,Math.min(255,parseInt(H[2],10))/255,Math.min(255,parseInt(H[3],10))/255,t);if(H=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(V))return i(H[4]),this.setRGB(Math.min(100,parseInt(H[1],10))/100,Math.min(100,parseInt(H[2],10))/100,Math.min(100,parseInt(H[3],10))/100,t);break;case"hsl":case"hsla":if(H=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(V))return i(H[4]),this.setHSL(parseFloat(H[1])/360,parseFloat(H[2])/100,parseFloat(H[3])/100,t);break;default:b1("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let H=r[1],n=H.length;if(n===3)return this.setRGB(parseInt(H.charAt(0),16)/15,parseInt(H.charAt(1),16)/15,parseInt(H.charAt(2),16)/15,t);if(n===6)return this.setHex(parseInt(H,16),t);b1("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=U2){let i=Ct[e.toLowerCase()];return i!==void 0?this.setHex(i,t):b1("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=G5(e.r),this.g=G5(e.g),this.b=G5(e.b),this}copyLinearToSRGB(e){return this.r=V3(e.r),this.g=V3(e.g),this.b=V3(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=U2){return W1.workingToColorSpace(I2.copy(this),e),Math.round(U1(I2.r*255,0,255))*65536+Math.round(U1(I2.g*255,0,255))*256+Math.round(U1(I2.b*255,0,255))}getHexString(e=U2){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=W1.workingColorSpace){W1.workingToColorSpace(I2.copy(this),t);let i=I2.r,r=I2.g,H=I2.b,n=Math.max(i,r,H),V=Math.min(i,r,H),o,a,L=(V+n)/2;if(V===n)o=0,a=0;else{let d=n-V;switch(a=L<=.5?d/(n+V):d/(2-n-V),n){case i:o=(r-H)/d+(r<H?6:0);break;case r:o=(H-i)/d+2;break;case H:o=(i-r)/d+4;break}o/=6}return e.h=o,e.s=a,e.l=L,e}getRGB(e,t=W1.workingColorSpace){return W1.workingToColorSpace(I2.copy(this),t),e.r=I2.r,e.g=I2.g,e.b=I2.b,e}getStyle(e=U2){W1.workingToColorSpace(I2.copy(this),e);let t=I2.r,i=I2.g,r=I2.b;return e!==U2?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(H0),this.setHSL(H0.h+e,H0.s+t,H0.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(H0),e.getHSL(N7);let i=G3(H0.h,N7.h,t),r=G3(H0.s,N7.s,t),H=G3(H0.l,N7.l,t);return this.setHSL(i,r,H),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,H=e.elements;return this.r=H[0]*t+H[3]*i+H[6]*r,this.g=H[1]*t+H[4]*i+H[7]*r,this.b=H[2]*t+H[5]*i+H[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},I2=new R1;R1.NAMES=Ct;var Q3=class extends O2{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new X5,this.environmentIntensity=1,this.environmentRotation=new X5,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},u5=new O,B5=new O,H6=new O,F5=new O,q0=new O,Y0=new O,re=new O,n6=new O,V6=new O,o6=new O,a6=new o2,L6=new o2,s6=new o2,U5=class C{constructor(e=new O,t=new O,i=new O){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),u5.subVectors(e,t),r.cross(u5);let H=r.lengthSq();return H>0?r.multiplyScalar(1/Math.sqrt(H)):r.set(0,0,0)}static getBarycoord(e,t,i,r,H){u5.subVectors(r,t),B5.subVectors(i,t),H6.subVectors(e,t);let n=u5.dot(u5),V=u5.dot(B5),o=u5.dot(H6),a=B5.dot(B5),L=B5.dot(H6),d=n*a-V*V;if(d===0)return H.set(0,0,0),null;let s=1/d,M=(a*o-V*L)*s,l=(n*L-V*o)*s;return H.set(1-M-l,l,M)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,F5)===null?!1:F5.x>=0&&F5.y>=0&&F5.x+F5.y<=1}static getInterpolation(e,t,i,r,H,n,V,o){return this.getBarycoord(e,t,i,r,F5)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(H,F5.x),o.addScaledVector(n,F5.y),o.addScaledVector(V,F5.z),o)}static getInterpolatedAttribute(e,t,i,r,H,n){return a6.setScalar(0),L6.setScalar(0),s6.setScalar(0),a6.fromBufferAttribute(e,t),L6.fromBufferAttribute(e,i),s6.fromBufferAttribute(e,r),n.setScalar(0),n.addScaledVector(a6,H.x),n.addScaledVector(L6,H.y),n.addScaledVector(s6,H.z),n}static isFrontFacing(e,t,i,r){return u5.subVectors(i,t),B5.subVectors(e,t),u5.cross(B5).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return u5.subVectors(this.c,this.b),B5.subVectors(this.a,this.b),u5.cross(B5).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return C.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return C.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,H){return C.getInterpolation(e,this.a,this.b,this.c,t,i,r,H)}containsPoint(e){return C.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return C.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,H=this.c,n,V;q0.subVectors(r,i),Y0.subVectors(H,i),n6.subVectors(e,i);let o=q0.dot(n6),a=Y0.dot(n6);if(o<=0&&a<=0)return t.copy(i);V6.subVectors(e,r);let L=q0.dot(V6),d=Y0.dot(V6);if(L>=0&&d<=L)return t.copy(r);let s=o*d-L*a;if(s<=0&&o>=0&&L<=0)return n=o/(o-L),t.copy(i).addScaledVector(q0,n);o6.subVectors(e,H);let M=q0.dot(o6),l=Y0.dot(o6);if(l>=0&&M<=l)return t.copy(H);let u=M*a-o*l;if(u<=0&&a>=0&&l<=0)return V=a/(a-l),t.copy(i).addScaledVector(Y0,V);let c=L*l-M*d;if(c<=0&&d-L>=0&&M-l>=0)return re.subVectors(H,r),V=(d-L)/(d-L+(M-l)),t.copy(r).addScaledVector(re,V);let p=1/(c+u+s);return n=u*p,V=s*p,t.copy(i).addScaledVector(q0,n).addScaledVector(Y0,V)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},e5=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(h5.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(h5.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=h5.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let H=i.getAttribute("position");if(t===!0&&H!==void 0&&e.isInstancedMesh!==!0)for(let n=0,V=H.count;n<V;n++)e.isMesh===!0?e.getVertexPosition(n,h5):h5.fromBufferAttribute(H,n),h5.applyMatrix4(e.matrixWorld),this.expandByPoint(h5);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),U7.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),U7.copy(i.boundingBox)),U7.applyMatrix4(e.matrixWorld),this.union(U7)}let r=e.children;for(let H=0,n=r.length;H<n;H++)this.expandByObject(r[H],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,h5),h5.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(P3),z7.subVectors(this.max,P3),K0.subVectors(e.a,P3),Q0.subVectors(e.b,P3),J0.subVectors(e.c,P3),n0.subVectors(Q0,K0),V0.subVectors(J0,Q0),_0.subVectors(K0,J0);let t=[0,-n0.z,n0.y,0,-V0.z,V0.y,0,-_0.z,_0.y,n0.z,0,-n0.x,V0.z,0,-V0.x,_0.z,0,-_0.x,-n0.y,n0.x,0,-V0.y,V0.x,0,-_0.y,_0.x,0];return!M6(t,K0,Q0,J0,z7)||(t=[1,0,0,0,1,0,0,0,1],!M6(t,K0,Q0,J0,z7))?!1:(G7.crossVectors(n0,V0),t=[G7.x,G7.y,G7.z],M6(t,K0,Q0,J0,z7))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,h5).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(h5).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(D5[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),D5[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),D5[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),D5[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),D5[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),D5[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),D5[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),D5[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(D5),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},D5=[new O,new O,new O,new O,new O,new O,new O,new O],h5=new O,U7=new e5,K0=new O,Q0=new O,J0=new O,n0=new O,V0=new O,_0=new O,P3=new O,z7=new O,G7=new O,b0=new O;function M6(C,e,t,i,r){for(let H=0,n=C.length-3;H<=n;H+=3){b0.fromArray(C,H);let V=r.x*Math.abs(b0.x)+r.y*Math.abs(b0.y)+r.z*Math.abs(b0.z),o=e.dot(b0),a=t.dot(b0),L=i.dot(b0);if(Math.max(-Math.max(o,a,L),Math.min(o,a,L))>V)return!1}return!0}var f2=new O,W7=new x1,PC=0,c2=class extends f5{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:PC++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=v4,this.updateRanges=[],this.gpuType=L5,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,H=this.itemSize;r<H;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)W7.fromBufferAttribute(this,t),W7.applyMatrix3(e),this.setXY(t,W7.x,W7.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)f2.fromBufferAttribute(this,t),f2.applyMatrix3(e),this.setXYZ(t,f2.x,f2.y,f2.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)f2.fromBufferAttribute(this,t),f2.applyMatrix4(e),this.setXYZ(t,f2.x,f2.y,f2.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)f2.fromBufferAttribute(this,t),f2.applyNormalMatrix(e),this.setXYZ(t,f2.x,f2.y,f2.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)f2.fromBufferAttribute(this,t),f2.transformDirection(e),this.setXYZ(t,f2.x,f2.y,f2.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=m5(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=e2(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=m5(t,this.array)),t}setX(e,t){return this.normalized&&(t=e2(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=m5(t,this.array)),t}setY(e,t){return this.normalized&&(t=e2(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=m5(t,this.array)),t}setZ(e,t){return this.normalized&&(t=e2(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=m5(t,this.array)),t}setW(e,t){return this.normalized&&(t=e2(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=e2(t,this.array),i=e2(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=e2(t,this.array),i=e2(i,this.array),r=e2(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,H){return e*=this.itemSize,this.normalized&&(t=e2(t,this.array),i=e2(i,this.array),r=e2(r,this.array),H=e2(H,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=H,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==v4&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}};var J3=class extends c2{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var j3=class extends c2{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var L2=class extends c2{constructor(e,t,i){super(new Float32Array(e),t,i)}},kC=new e5,k3=new O,l6=new O,q5=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):kC.setFromPoints(e).getCenter(i);let r=0;for(let H=0,n=e.length;H<n;H++)r=Math.max(r,i.distanceToSquared(e[H]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;k3.subVectors(e,this.center);let t=k3.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(k3,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(l6.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(k3.copy(e.center).add(l6)),this.expandByPoint(k3.copy(e.center).sub(l6))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},IC=0,H5=new q1,d6=new O2,j0=new O,Q2=new e5,I3=new e5,w2=new O,x2=class C extends f5{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:IC++}),this.uuid=z5(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(VC(e)?j3:J3)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let H=new k1().getNormalMatrix(e);i.applyNormalMatrix(H),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return H5.makeRotationFromQuaternion(e),this.applyMatrix4(H5),this}rotateX(e){return H5.makeRotationX(e),this.applyMatrix4(H5),this}rotateY(e){return H5.makeRotationY(e),this.applyMatrix4(H5),this}rotateZ(e){return H5.makeRotationZ(e),this.applyMatrix4(H5),this}translate(e,t,i){return H5.makeTranslation(e,t,i),this.applyMatrix4(H5),this}scale(e,t,i){return H5.makeScale(e,t,i),this.applyMatrix4(H5),this}lookAt(e){return d6.lookAt(e),d6.updateMatrix(),this.applyMatrix4(d6.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(j0).negate(),this.translate(j0.x,j0.y,j0.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,H=e.length;r<H;r++){let n=e[r];i.push(n.x,n.y,n.z||0)}this.setAttribute("position",new L2(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let H=e[r];t.setXYZ(r,H.x,H.y,H.z||0)}e.length>t.count&&b1("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new e5);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){w1("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let H=t[i];Q2.setFromBufferAttribute(H),this.morphTargetsRelative?(w2.addVectors(this.boundingBox.min,Q2.min),this.boundingBox.expandByPoint(w2),w2.addVectors(this.boundingBox.max,Q2.max),this.boundingBox.expandByPoint(w2)):(this.boundingBox.expandByPoint(Q2.min),this.boundingBox.expandByPoint(Q2.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&w1('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new q5);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){w1("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let i=this.boundingSphere.center;if(Q2.setFromBufferAttribute(e),t)for(let H=0,n=t.length;H<n;H++){let V=t[H];I3.setFromBufferAttribute(V),this.morphTargetsRelative?(w2.addVectors(Q2.min,I3.min),Q2.expandByPoint(w2),w2.addVectors(Q2.max,I3.max),Q2.expandByPoint(w2)):(Q2.expandByPoint(I3.min),Q2.expandByPoint(I3.max))}Q2.getCenter(i);let r=0;for(let H=0,n=e.count;H<n;H++)w2.fromBufferAttribute(e,H),r=Math.max(r,i.distanceToSquared(w2));if(t)for(let H=0,n=t.length;H<n;H++){let V=t[H],o=this.morphTargetsRelative;for(let a=0,L=V.count;a<L;a++)w2.fromBufferAttribute(V,a),o&&(j0.fromBufferAttribute(e,a),w2.add(j0)),r=Math.max(r,i.distanceToSquared(w2))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&w1('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){w1("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,H=t.uv,n=this.getAttribute("tangent");(n===void 0||n.count!==i.count)&&(n=new c2(new Float32Array(4*i.count),4),this.setAttribute("tangent",n));let V=[],o=[];for(let m=0;m<i.count;m++)V[m]=new O,o[m]=new O;let a=new O,L=new O,d=new O,s=new x1,M=new x1,l=new x1,u=new O,c=new O;function p(m,g,w){a.fromBufferAttribute(i,m),L.fromBufferAttribute(i,g),d.fromBufferAttribute(i,w),s.fromBufferAttribute(H,m),M.fromBufferAttribute(H,g),l.fromBufferAttribute(H,w),L.sub(a),d.sub(a),M.sub(s),l.sub(s);let T=1/(M.x*l.y-l.x*M.y);isFinite(T)&&(u.copy(L).multiplyScalar(l.y).addScaledVector(d,-M.y).multiplyScalar(T),c.copy(d).multiplyScalar(M.x).addScaledVector(L,-l.x).multiplyScalar(T),V[m].add(u),V[g].add(u),V[w].add(u),o[m].add(c),o[g].add(c),o[w].add(c))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let m=0,g=A.length;m<g;++m){let w=A[m],T=w.start,R=w.count;for(let W=T,$=T+R;W<$;W+=3)p(e.getX(W+0),e.getX(W+1),e.getX(W+2))}let S=new O,f=new O,Z=new O,v=new O;function b(m){Z.fromBufferAttribute(r,m),v.copy(Z);let g=V[m];S.copy(g),S.sub(Z.multiplyScalar(Z.dot(g))).normalize(),f.crossVectors(v,g);let T=f.dot(o[m])<0?-1:1;n.setXYZW(m,S.x,S.y,S.z,T)}for(let m=0,g=A.length;m<g;++m){let w=A[m],T=w.start,R=w.count;for(let W=T,$=T+R;W<$;W+=3)b(e.getX(W+0)),b(e.getX(W+1)),b(e.getX(W+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new c2(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let s=0,M=i.count;s<M;s++)i.setXYZ(s,0,0,0);let r=new O,H=new O,n=new O,V=new O,o=new O,a=new O,L=new O,d=new O;if(e)for(let s=0,M=e.count;s<M;s+=3){let l=e.getX(s+0),u=e.getX(s+1),c=e.getX(s+2);r.fromBufferAttribute(t,l),H.fromBufferAttribute(t,u),n.fromBufferAttribute(t,c),L.subVectors(n,H),d.subVectors(r,H),L.cross(d),V.fromBufferAttribute(i,l),o.fromBufferAttribute(i,u),a.fromBufferAttribute(i,c),V.add(L),o.add(L),a.add(L),i.setXYZ(l,V.x,V.y,V.z),i.setXYZ(u,o.x,o.y,o.z),i.setXYZ(c,a.x,a.y,a.z)}else for(let s=0,M=t.count;s<M;s+=3)r.fromBufferAttribute(t,s+0),H.fromBufferAttribute(t,s+1),n.fromBufferAttribute(t,s+2),L.subVectors(n,H),d.subVectors(r,H),L.cross(d),i.setXYZ(s+0,L.x,L.y,L.z),i.setXYZ(s+1,L.x,L.y,L.z),i.setXYZ(s+2,L.x,L.y,L.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)w2.fromBufferAttribute(e,t),w2.normalize(),e.setXYZ(t,w2.x,w2.y,w2.z)}toNonIndexed(){function e(V,o){let a=V.array,L=V.itemSize,d=V.normalized,s=new a.constructor(o.length*L),M=0,l=0;for(let u=0,c=o.length;u<c;u++){V.isInterleavedBufferAttribute?M=o[u]*V.data.stride+V.offset:M=o[u]*L;for(let p=0;p<L;p++)s[l++]=a[M++]}return new c2(s,L,d)}if(this.index===null)return b1("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new C,i=this.index.array,r=this.attributes;for(let V in r){let o=r[V],a=e(o,i);t.setAttribute(V,a)}let H=this.morphAttributes;for(let V in H){let o=[],a=H[V];for(let L=0,d=a.length;L<d;L++){let s=a[L],M=e(s,i);o.push(M)}t.morphAttributes[V]=o}t.morphTargetsRelative=this.morphTargetsRelative;let n=this.groups;for(let V=0,o=n.length;V<o;V++){let a=n[V];t.addGroup(a.start,a.count,a.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let a in o)o[a]!==void 0&&(e[a]=o[a]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let o in i){let a=i[o];e.data.attributes[o]=a.toJSON(e.data)}let r={},H=!1;for(let o in this.morphAttributes){let a=this.morphAttributes[o],L=[];for(let d=0,s=a.length;d<s;d++){let M=a[d];L.push(M.toJSON(e.data))}L.length>0&&(r[o]=L,H=!0)}H&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let n=this.groups;n.length>0&&(e.data.groups=JSON.parse(JSON.stringify(n)));let V=this.boundingSphere;return V!==null&&(e.data.boundingSphere=V.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let a in r){let L=r[a];this.setAttribute(a,L.clone(t))}let H=e.morphAttributes;for(let a in H){let L=[],d=H[a];for(let s=0,M=d.length;s<M;s++)L.push(d[s].clone(t));this.morphAttributes[a]=L}this.morphTargetsRelative=e.morphTargetsRelative;let n=e.groups;for(let a=0,L=n.length;a<L;a++){let d=n[a];this.addGroup(d.start,d.count,d.materialIndex)}let V=e.boundingBox;V!==null&&(this.boundingBox=V.clone());let o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},e7=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=v4,this.updateRanges=[],this.version=0,this.uuid=z5()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,H=this.stride;r<H;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=z5()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=z5()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},N2=new O,c3=class C{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)N2.fromBufferAttribute(this,t),N2.applyMatrix4(e),this.setXYZ(t,N2.x,N2.y,N2.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)N2.fromBufferAttribute(this,t),N2.applyNormalMatrix(e),this.setXYZ(t,N2.x,N2.y,N2.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)N2.fromBufferAttribute(this,t),N2.transformDirection(e),this.setXYZ(t,N2.x,N2.y,N2.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=m5(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=e2(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=e2(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=e2(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=e2(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=e2(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=m5(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=m5(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=m5(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=m5(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=e2(t,this.array),i=e2(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=e2(t,this.array),i=e2(i,this.array),r=e2(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,H){return e=e*this.data.stride+this.offset,this.normalized&&(t=e2(t,this.array),i=e2(i,this.array),r=e2(r,this.array),H=e2(H,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=H,this}clone(e){if(e===void 0){Y3("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let H=0;H<this.itemSize;H++)t.push(this.data.array[r+H])}return new c2(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new C(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Y3("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let H=0;H<this.itemSize;H++)t.push(this.data.array[r+H])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},BC=0,T5=class extends f5{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:BC++}),this.uuid=z5(),this.name="",this.type="Material",this.blending=$5,this.side=W5,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=M4,this.blendDst=l4,this.blendEquation=L0,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new R1(0,0,0),this.blendAlpha=0,this.depthFunc=R0,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Z6,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=O0,this.stencilZFail=O0,this.stencilZPass=O0,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){b1(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){b1(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==$5&&(i.blending=this.blending),this.side!==W5&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==M4&&(i.blendSrc=this.blendSrc),this.blendDst!==l4&&(i.blendDst=this.blendDst),this.blendEquation!==L0&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==R0&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Z6&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==O0&&(i.stencilFail=this.stencilFail),this.stencilZFail!==O0&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==O0&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.allowOverride===!1&&(i.allowOverride=!1),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(H){let n=[];for(let V in H){let o=H[V];delete o.metadata,n.push(o)}return n}if(t){let H=r(e.textures),n=r(e.images);H.length>0&&(i.textures=H),n.length>0&&(i.images=n)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new R1().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new x1().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new x1().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let H=0;H!==r;++H)i[H]=t[H].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},p3=class extends T5{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new R1(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},e3,B3=new O,t3=new O,i3=new O,C3=new x1,F3=new x1,rt=new q1,$7=new O,D3=new O,X7=new O,He=new x1,c6=new x1,ne=new x1,t7=class extends O2{constructor(e=new p3){if(super(),this.isSprite=!0,this.type="Sprite",e3===void 0){e3=new x2;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new e7(t,5);e3.setIndex([0,1,2,0,2,3]),e3.setAttribute("position",new c3(i,3,0,!1)),e3.setAttribute("uv",new c3(i,2,3,!1))}this.geometry=e3,this.material=e,this.center=new x1(.5,.5),this.count=1}raycast(e,t){e.camera===null&&w1('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),t3.setFromMatrixScale(this.matrixWorld),rt.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),i3.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&t3.multiplyScalar(-i3.z);let i=this.material.rotation,r,H;i!==0&&(H=Math.cos(i),r=Math.sin(i));let n=this.center;q7($7.set(-.5,-.5,0),i3,n,t3,r,H),q7(D3.set(.5,-.5,0),i3,n,t3,r,H),q7(X7.set(.5,.5,0),i3,n,t3,r,H),He.set(0,0),c6.set(1,0),ne.set(1,1);let V=e.ray.intersectTriangle($7,D3,X7,!1,B3);if(V===null&&(q7(D3.set(-.5,.5,0),i3,n,t3,r,H),c6.set(0,1),V=e.ray.intersectTriangle($7,X7,D3,!1,B3),V===null))return;let o=e.ray.origin.distanceTo(B3);o<e.near||o>e.far||t.push({distance:o,point:B3.clone(),uv:U5.getInterpolation(B3,$7,D3,X7,He,c6,ne,new x1),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function q7(C,e,t,i,r,H){C3.subVectors(C,t).addScalar(.5).multiply(i),r!==void 0?(F3.x=H*C3.x-r*C3.y,F3.y=r*C3.x+H*C3.y):F3.copy(C3),C.copy(e),C.x+=F3.x,C.y+=F3.y,C.applyMatrix4(rt)}var N5=new O,p6=new O,Y7=new O,o0=new O,u6=new O,K7=new O,h6=new O,s0=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,N5)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=N5.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(N5.copy(this.origin).addScaledVector(this.direction,t),N5.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){p6.copy(e).add(t).multiplyScalar(.5),Y7.copy(t).sub(e).normalize(),o0.copy(this.origin).sub(p6);let H=e.distanceTo(t)*.5,n=-this.direction.dot(Y7),V=o0.dot(this.direction),o=-o0.dot(Y7),a=o0.lengthSq(),L=Math.abs(1-n*n),d,s,M,l;if(L>0)if(d=n*o-V,s=n*V-o,l=H*L,d>=0)if(s>=-l)if(s<=l){let u=1/L;d*=u,s*=u,M=d*(d+n*s+2*V)+s*(n*d+s+2*o)+a}else s=H,d=Math.max(0,-(n*s+V)),M=-d*d+s*(s+2*o)+a;else s=-H,d=Math.max(0,-(n*s+V)),M=-d*d+s*(s+2*o)+a;else s<=-l?(d=Math.max(0,-(-n*H+V)),s=d>0?-H:Math.min(Math.max(-H,-o),H),M=-d*d+s*(s+2*o)+a):s<=l?(d=0,s=Math.min(Math.max(-H,-o),H),M=s*(s+2*o)+a):(d=Math.max(0,-(n*H+V)),s=d>0?H:Math.min(Math.max(-H,-o),H),M=-d*d+s*(s+2*o)+a);else s=n>0?-H:H,d=Math.max(0,-(n*s+V)),M=-d*d+s*(s+2*o)+a;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(p6).addScaledVector(Y7,s),M}intersectSphere(e,t){N5.subVectors(e.center,this.origin);let i=N5.dot(this.direction),r=N5.dot(N5)-i*i,H=e.radius*e.radius;if(r>H)return null;let n=Math.sqrt(H-r),V=i-n,o=i+n;return o<0?null:V<0?this.at(o,t):this.at(V,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,H,n,V,o,a=1/this.direction.x,L=1/this.direction.y,d=1/this.direction.z,s=this.origin;return a>=0?(i=(e.min.x-s.x)*a,r=(e.max.x-s.x)*a):(i=(e.max.x-s.x)*a,r=(e.min.x-s.x)*a),L>=0?(H=(e.min.y-s.y)*L,n=(e.max.y-s.y)*L):(H=(e.max.y-s.y)*L,n=(e.min.y-s.y)*L),i>n||H>r||((H>i||isNaN(i))&&(i=H),(n<r||isNaN(r))&&(r=n),d>=0?(V=(e.min.z-s.z)*d,o=(e.max.z-s.z)*d):(V=(e.max.z-s.z)*d,o=(e.min.z-s.z)*d),i>o||V>r)||((V>i||i!==i)&&(i=V),(o<r||r!==r)&&(r=o),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,N5)!==null}intersectTriangle(e,t,i,r,H){u6.subVectors(t,e),K7.subVectors(i,e),h6.crossVectors(u6,K7);let n=this.direction.dot(h6),V;if(n>0){if(r)return null;V=1}else if(n<0)V=-1,n=-n;else return null;o0.subVectors(this.origin,e);let o=V*this.direction.dot(K7.crossVectors(o0,K7));if(o<0)return null;let a=V*this.direction.dot(u6.cross(o0));if(a<0||o+a>n)return null;let L=-V*o0.dot(h6);return L<0?null:this.at(L/n,H)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},M0=class extends T5{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new R1(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new X5,this.combine=k6,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ve=new q1,w0=new s0,Q7=new q5,oe=new O,J7=new O,j7=new O,e4=new O,m6=new O,t4=new O,ae=new O,i4=new O,g2=class extends O2{constructor(e=new x2,t=new M0){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let H=0,n=r.length;H<n;H++){let V=r[H].name||String(H);this.morphTargetInfluences.push(0),this.morphTargetDictionary[V]=H}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,H=i.morphAttributes.position,n=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let V=this.morphTargetInfluences;if(H&&V){t4.set(0,0,0);for(let o=0,a=H.length;o<a;o++){let L=V[o],d=H[o];L!==0&&(m6.fromBufferAttribute(d,e),n?t4.addScaledVector(m6,L):t4.addScaledVector(m6.sub(t),L))}t.add(t4)}return t}raycast(e,t){let i=this.geometry,r=this.material,H=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Q7.copy(i.boundingSphere),Q7.applyMatrix4(H),w0.copy(e.ray).recast(e.near),!(Q7.containsPoint(w0.origin)===!1&&(w0.intersectSphere(Q7,oe)===null||w0.origin.distanceToSquared(oe)>(e.far-e.near)**2))&&(Ve.copy(H).invert(),w0.copy(e.ray).applyMatrix4(Ve),!(i.boundingBox!==null&&w0.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,w0)))}_computeIntersections(e,t,i){let r,H=this.geometry,n=this.material,V=H.index,o=H.attributes.position,a=H.attributes.uv,L=H.attributes.uv1,d=H.attributes.normal,s=H.groups,M=H.drawRange;if(V!==null)if(Array.isArray(n))for(let l=0,u=s.length;l<u;l++){let c=s[l],p=n[c.materialIndex],A=Math.max(c.start,M.start),S=Math.min(V.count,Math.min(c.start+c.count,M.start+M.count));for(let f=A,Z=S;f<Z;f+=3){let v=V.getX(f),b=V.getX(f+1),m=V.getX(f+2);r=C4(this,p,e,i,a,L,d,v,b,m),r&&(r.faceIndex=Math.floor(f/3),r.face.materialIndex=c.materialIndex,t.push(r))}}else{let l=Math.max(0,M.start),u=Math.min(V.count,M.start+M.count);for(let c=l,p=u;c<p;c+=3){let A=V.getX(c),S=V.getX(c+1),f=V.getX(c+2);r=C4(this,n,e,i,a,L,d,A,S,f),r&&(r.faceIndex=Math.floor(c/3),t.push(r))}}else if(o!==void 0)if(Array.isArray(n))for(let l=0,u=s.length;l<u;l++){let c=s[l],p=n[c.materialIndex],A=Math.max(c.start,M.start),S=Math.min(o.count,Math.min(c.start+c.count,M.start+M.count));for(let f=A,Z=S;f<Z;f+=3){let v=f,b=f+1,m=f+2;r=C4(this,p,e,i,a,L,d,v,b,m),r&&(r.faceIndex=Math.floor(f/3),r.face.materialIndex=c.materialIndex,t.push(r))}}else{let l=Math.max(0,M.start),u=Math.min(o.count,M.start+M.count);for(let c=l,p=u;c<p;c+=3){let A=c,S=c+1,f=c+2;r=C4(this,n,e,i,a,L,d,A,S,f),r&&(r.faceIndex=Math.floor(c/3),t.push(r))}}}};function FC(C,e,t,i,r,H,n,V){let o;if(e.side===G2?o=i.intersectTriangle(n,H,r,!0,V):o=i.intersectTriangle(r,H,n,e.side===W5,V),o===null)return null;i4.copy(V),i4.applyMatrix4(C.matrixWorld);let a=t.ray.origin.distanceTo(i4);return a<t.near||a>t.far?null:{distance:a,point:i4.clone(),object:C}}function C4(C,e,t,i,r,H,n,V,o,a){C.getVertexPosition(V,J7),C.getVertexPosition(o,j7),C.getVertexPosition(a,e4);let L=FC(C,e,t,i,J7,j7,e4,ae);if(L){let d=new O;U5.getBarycoord(ae,J7,j7,e4,d),r&&(L.uv=U5.getInterpolatedAttribute(r,V,o,a,d,new x1)),H&&(L.uv1=U5.getInterpolatedAttribute(H,V,o,a,d,new x1)),n&&(L.normal=U5.getInterpolatedAttribute(n,V,o,a,d,new O),L.normal.dot(i.direction)>0&&L.normal.multiplyScalar(-1));let s={a:V,b:o,c:a,normal:new O,materialIndex:0};U5.getNormal(J7,j7,e4,s.normal),L.face=s,L.barycoord=d}return L}var i7=class extends z2{constructor(e=null,t=1,i=1,r,H,n,V,o,a=T2,L=T2,d,s){super(null,n,V,o,a,L,r,H,d,s),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var u3=class extends c2{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},r3=new q1,Le=new q1,r4=[],se=new e5,DC=new q1,N3=new g2,U3=new q5,C7=class extends g2{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new u3(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,DC)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new e5),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,r3),se.copy(e.boundingBox).applyMatrix4(r3),this.boundingBox.union(se)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new q5),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,r3),U3.copy(e.boundingSphere).applyMatrix4(r3),this.boundingSphere.union(U3)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,H=i.length+1,n=e*H+1;for(let V=0;V<i.length;V++)i[V]=r[n+V]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(N3.geometry=this.geometry,N3.material=this.material,N3.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),U3.copy(this.boundingSphere),U3.applyMatrix4(i),e.ray.intersectsSphere(U3)!==!1))for(let H=0;H<r;H++){this.getMatrixAt(H,r3),Le.multiplyMatrices(i,r3),N3.matrixWorld=Le,N3.raycast(e,r4);for(let n=0,V=r4.length;n<V;n++){let o=r4[n];o.instanceId=H,o.object=this,t.push(o)}r4.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new u3(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new i7(new Float32Array(r*this.count),r,this.count,K4,L5));let H=this.morphTexture.source.data.data,n=0;for(let a=0;a<i.length;a++)n+=i[a];let V=this.geometry.morphTargetsRelative?1:1-n,o=r*e;return H[o]=V,H.set(i,o+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},A6=new O,NC=new O,UC=new k1,n5=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=A6.subVectors(i,t).cross(NC.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(A6),H=this.normal.dot(r);if(H===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let n=-(e.start.dot(this.normal)+this.constant)/H;return i===!0&&(n<0||n>1)?null:t.copy(e.start).addScaledVector(r,n)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||UC.getNormalMatrix(e),r=this.coplanarPoint(A6).applyMatrix4(e),H=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(H),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},T0=new q5,zC=new x1(.5,.5),H4=new O,h3=class{constructor(e=new n5,t=new n5,i=new n5,r=new n5,H=new n5,n=new n5){this.planes=[e,t,i,r,H,n]}set(e,t,i,r,H,n){let V=this.planes;return V[0].copy(e),V[1].copy(t),V[2].copy(i),V[3].copy(r),V[4].copy(H),V[5].copy(n),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=A5,i=!1){let r=this.planes,H=e.elements,n=H[0],V=H[1],o=H[2],a=H[3],L=H[4],d=H[5],s=H[6],M=H[7],l=H[8],u=H[9],c=H[10],p=H[11],A=H[12],S=H[13],f=H[14],Z=H[15];if(r[0].setComponents(a-n,M-L,p-l,Z-A).normalize(),r[1].setComponents(a+n,M+L,p+l,Z+A).normalize(),r[2].setComponents(a+V,M+d,p+u,Z+S).normalize(),r[3].setComponents(a-V,M-d,p-u,Z-S).normalize(),i)r[4].setComponents(o,s,c,f).normalize(),r[5].setComponents(a-o,M-s,p-c,Z-f).normalize();else if(r[4].setComponents(a-o,M-s,p-c,Z-f).normalize(),t===A5)r[5].setComponents(a+o,M+s,p+c,Z+f).normalize();else if(t===a3)r[5].setComponents(o,s,c,f).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),T0.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),T0.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(T0)}intersectsSprite(e){T0.center.set(0,0,0);let t=zC.distanceTo(e.center);return T0.radius=.7071067811865476+t,T0.applyMatrix4(e.matrixWorld),this.intersectsSphere(T0)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let H=0;H<6;H++)if(t[H].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(H4.x=r.normal.x>0?e.max.x:e.min.x,H4.y=r.normal.y>0?e.max.y:e.min.y,H4.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(H4)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var m3=class extends T5{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new R1(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Me=new q1,y6=new s0,n4=new q5,V4=new O,r7=class extends O2{constructor(e=new x2,t=new m3){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,H=e.params.Points.threshold,n=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),n4.copy(i.boundingSphere),n4.applyMatrix4(r),n4.radius+=H,e.ray.intersectsSphere(n4)===!1)return;Me.copy(r).invert(),y6.copy(e.ray).applyMatrix4(Me);let V=H/((this.scale.x+this.scale.y+this.scale.z)/3),o=V*V,a=i.index,d=i.attributes.position;if(a!==null){let s=Math.max(0,n.start),M=Math.min(a.count,n.start+n.count);for(let l=s,u=M;l<u;l++){let c=a.getX(l);V4.fromBufferAttribute(d,c),le(V4,c,o,r,e,t,this)}}else{let s=Math.max(0,n.start),M=Math.min(d.count,n.start+n.count);for(let l=s,u=M;l<u;l++)V4.fromBufferAttribute(d,l),le(V4,l,o,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let H=0,n=r.length;H<n;H++){let V=r[H].name||String(H);this.morphTargetInfluences.push(0),this.morphTargetDictionary[V]=H}}}}};function le(C,e,t,i,r,H,n){let V=y6.distanceSqToPoint(C);if(V<t){let o=new O;y6.closestPointToPoint(C,o),o.applyMatrix4(i);let a=r.ray.origin.distanceTo(o);if(a<r.near||a>r.far)return;H.push({distance:a,distanceToRay:Math.sqrt(V),point:o,index:e,face:null,faceIndex:null,barycoord:null,object:n})}}var H7=class extends z2{constructor(e=[],t=h0,i,r,H,n,V,o,a,L){super(e,t,i,r,H,n,V,o,a,L),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},P0=class extends z2{constructor(e,t,i,r,H,n,V,o,a){super(e,t,i,r,H,n,V,o,a),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Y5=class extends z2{constructor(e,t,i=S5,r,H,n,V=T2,o=T2,a,L=w5,d=1){if(L!==w5&&L!==A0)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let s={width:e,height:t,depth:d};super(s,r,H,n,V,o,L,i,a),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new M3(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},y4=class extends Y5{constructor(e,t=S5,i=h0,r,H,n=T2,V=T2,o,a=w5){let L={width:e,height:e,depth:1},d=[L,L,L,L,L,L];super(e,e,t,i,r,H,n,V,o,a),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},n7=class extends z2{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},o5=class C extends x2{constructor(e=1,t=1,i=1,r=1,H=1,n=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:H,depthSegments:n};let V=this;r=Math.floor(r),H=Math.floor(H),n=Math.floor(n);let o=[],a=[],L=[],d=[],s=0,M=0;l("z","y","x",-1,-1,i,t,e,n,H,0),l("z","y","x",1,-1,i,t,-e,n,H,1),l("x","z","y",1,1,e,i,t,r,n,2),l("x","z","y",1,-1,e,i,-t,r,n,3),l("x","y","z",1,-1,e,t,i,r,H,4),l("x","y","z",-1,-1,e,t,-i,r,H,5),this.setIndex(o),this.setAttribute("position",new L2(a,3)),this.setAttribute("normal",new L2(L,3)),this.setAttribute("uv",new L2(d,2));function l(u,c,p,A,S,f,Z,v,b,m,g){let w=f/b,T=Z/m,R=f/2,W=Z/2,$=v/2,_=b+1,I=m+1,B=0,N=0,K=new O;for(let C1=0;C1<I;C1++){let n1=C1*T-W;for(let u1=0;u1<_;u1++){let F1=u1*w-R;K[u]=F1*A,K[c]=n1*S,K[p]=$,a.push(K.x,K.y,K.z),K[u]=0,K[c]=0,K[p]=v>0?1:-1,L.push(K.x,K.y,K.z),d.push(u1/b),d.push(1-C1/m),B+=1}}for(let C1=0;C1<m;C1++)for(let n1=0;n1<b;n1++){let u1=s+n1+_*C1,F1=s+n1+_*(C1+1),K1=s+(n1+1)+_*(C1+1),z1=s+(n1+1)+_*C1;o.push(u1,F1,z1),o.push(F1,K1,z1),N+=6}V.addGroup(M,N,g),M+=N,s+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new C(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var x5=class C extends x2{constructor(e=1,t=1,i=1,r=32,H=1,n=!1,V=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:H,openEnded:n,thetaStart:V,thetaLength:o};let a=this;r=Math.floor(r),H=Math.floor(H);let L=[],d=[],s=[],M=[],l=0,u=[],c=i/2,p=0;A(),n===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(L),this.setAttribute("position",new L2(d,3)),this.setAttribute("normal",new L2(s,3)),this.setAttribute("uv",new L2(M,2));function A(){let f=new O,Z=new O,v=0,b=(t-e)/i;for(let m=0;m<=H;m++){let g=[],w=m/H,T=w*(t-e)+e;for(let R=0;R<=r;R++){let W=R/r,$=W*o+V,_=Math.sin($),I=Math.cos($);Z.x=T*_,Z.y=-w*i+c,Z.z=T*I,d.push(Z.x,Z.y,Z.z),f.set(_,b,I).normalize(),s.push(f.x,f.y,f.z),M.push(W,1-w),g.push(l++)}u.push(g)}for(let m=0;m<r;m++)for(let g=0;g<H;g++){let w=u[g][m],T=u[g+1][m],R=u[g+1][m+1],W=u[g][m+1];(e>0||g!==0)&&(L.push(w,T,W),v+=3),(t>0||g!==H-1)&&(L.push(T,R,W),v+=3)}a.addGroup(p,v,0),p+=v}function S(f){let Z=l,v=new x1,b=new O,m=0,g=f===!0?e:t,w=f===!0?1:-1;for(let R=1;R<=r;R++)d.push(0,c*w,0),s.push(0,w,0),M.push(.5,.5),l++;let T=l;for(let R=0;R<=r;R++){let $=R/r*o+V,_=Math.cos($),I=Math.sin($);b.x=g*I,b.y=c*w,b.z=g*_,d.push(b.x,b.y,b.z),s.push(0,w,0),v.x=_*.5+.5,v.y=I*.5*w+.5,M.push(v.x,v.y),l++}for(let R=0;R<r;R++){let W=Z+R,$=T+R;f===!0?L.push($,$+1,W):L.push($+1,$,W),m+=3}a.addGroup(p,m,f===!0?1:2),p+=m}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new C(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var _4=class C extends x2{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let H=[],n=[];V(r),a(i),L(),this.setAttribute("position",new L2(H,3)),this.setAttribute("normal",new L2(H.slice(),3)),this.setAttribute("uv",new L2(n,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function V(A){let S=new O,f=new O,Z=new O;for(let v=0;v<t.length;v+=3)M(t[v+0],S),M(t[v+1],f),M(t[v+2],Z),o(S,f,Z,A)}function o(A,S,f,Z){let v=Z+1,b=[];for(let m=0;m<=v;m++){b[m]=[];let g=A.clone().lerp(f,m/v),w=S.clone().lerp(f,m/v),T=v-m;for(let R=0;R<=T;R++)R===0&&m===v?b[m][R]=g:b[m][R]=g.clone().lerp(w,R/T)}for(let m=0;m<v;m++)for(let g=0;g<2*(v-m)-1;g++){let w=Math.floor(g/2);g%2===0?(s(b[m][w+1]),s(b[m+1][w]),s(b[m][w])):(s(b[m][w+1]),s(b[m+1][w+1]),s(b[m+1][w]))}}function a(A){let S=new O;for(let f=0;f<H.length;f+=3)S.x=H[f+0],S.y=H[f+1],S.z=H[f+2],S.normalize().multiplyScalar(A),H[f+0]=S.x,H[f+1]=S.y,H[f+2]=S.z}function L(){let A=new O;for(let S=0;S<H.length;S+=3){A.x=H[S+0],A.y=H[S+1],A.z=H[S+2];let f=c(A)/2/Math.PI+.5,Z=p(A)/Math.PI+.5;n.push(f,1-Z)}l(),d()}function d(){for(let A=0;A<n.length;A+=6){let S=n[A+0],f=n[A+2],Z=n[A+4],v=Math.max(S,f,Z),b=Math.min(S,f,Z);v>.9&&b<.1&&(S<.2&&(n[A+0]+=1),f<.2&&(n[A+2]+=1),Z<.2&&(n[A+4]+=1))}}function s(A){H.push(A.x,A.y,A.z)}function M(A,S){let f=A*3;S.x=e[f+0],S.y=e[f+1],S.z=e[f+2]}function l(){let A=new O,S=new O,f=new O,Z=new O,v=new x1,b=new x1,m=new x1;for(let g=0,w=0;g<H.length;g+=9,w+=6){A.set(H[g+0],H[g+1],H[g+2]),S.set(H[g+3],H[g+4],H[g+5]),f.set(H[g+6],H[g+7],H[g+8]),v.set(n[w+0],n[w+1]),b.set(n[w+2],n[w+3]),m.set(n[w+4],n[w+5]),Z.copy(A).add(S).add(f).divideScalar(3);let T=c(Z);u(v,w+0,A,T),u(b,w+2,S,T),u(m,w+4,f,T)}}function u(A,S,f,Z){Z<0&&A.x===1&&(n[S]=A.x-1),f.x===0&&f.z===0&&(n[S]=Z/2/Math.PI+.5)}function c(A){return Math.atan2(A.z,-A.x)}function p(A){return Math.atan2(-A.y,Math.sqrt(A.x*A.x+A.z*A.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new C(e.vertices,e.indices,e.radius,e.detail)}};var V7=class C extends _4{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],H=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,H,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new C(e.radius,e.detail)}};var k0=class C extends x2{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let H=e/2,n=t/2,V=Math.floor(i),o=Math.floor(r),a=V+1,L=o+1,d=e/V,s=t/o,M=[],l=[],u=[],c=[];for(let p=0;p<L;p++){let A=p*s-n;for(let S=0;S<a;S++){let f=S*d-H;l.push(f,-A,0),u.push(0,0,1),c.push(S/V),c.push(1-p/o)}}for(let p=0;p<o;p++)for(let A=0;A<V;A++){let S=A+a*p,f=A+a*(p+1),Z=A+1+a*(p+1),v=A+1+a*p;M.push(S,f,v),M.push(f,Z,v)}this.setIndex(M),this.setAttribute("position",new L2(l,3)),this.setAttribute("normal",new L2(u,3)),this.setAttribute("uv",new L2(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new C(e.width,e.height,e.widthSegments,e.heightSegments)}};var A3=class C extends x2{constructor(e=1,t=32,i=16,r=0,H=Math.PI*2,n=0,V=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:H,thetaStart:n,thetaLength:V},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let o=Math.min(n+V,Math.PI),a=0,L=[],d=new O,s=new O,M=[],l=[],u=[],c=[];for(let p=0;p<=i;p++){let A=[],S=p/i,f=n+S*V,Z=e*Math.cos(f),v=Math.sqrt(e*e-Z*Z),b=0;p===0&&n===0?b=.5/t:p===i&&o===Math.PI&&(b=-.5/t);for(let m=0;m<=t;m++){let g=m/t,w=r+g*H;d.x=-v*Math.cos(w),d.y=Z,d.z=v*Math.sin(w),l.push(d.x,d.y,d.z),s.copy(d).normalize(),u.push(s.x,s.y,s.z),c.push(g+b,1-S),A.push(a++)}L.push(A)}for(let p=0;p<i;p++)for(let A=0;A<t;A++){let S=L[p][A+1],f=L[p][A],Z=L[p+1][A],v=L[p+1][A+1];(p!==0||n>0)&&M.push(S,f,v),(p!==i-1||o<Math.PI)&&M.push(f,Z,v)}this.setIndex(M),this.setAttribute("position",new L2(l,3)),this.setAttribute("normal",new L2(u,3)),this.setAttribute("uv",new L2(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new C(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var o7=class C extends x2{constructor(e=1,t=.4,i=12,r=48,H=Math.PI*2,n=0,V=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:H,thetaStart:n,thetaLength:V},i=Math.floor(i),r=Math.floor(r);let o=[],a=[],L=[],d=[],s=new O,M=new O,l=new O;for(let u=0;u<=i;u++){let c=n+u/i*V;for(let p=0;p<=r;p++){let A=p/r*H;M.x=(e+t*Math.cos(c))*Math.cos(A),M.y=(e+t*Math.cos(c))*Math.sin(A),M.z=t*Math.sin(c),a.push(M.x,M.y,M.z),s.x=e*Math.cos(A),s.y=e*Math.sin(A),l.subVectors(M,s).normalize(),L.push(l.x,l.y,l.z),d.push(p/r),d.push(u/i)}}for(let u=1;u<=i;u++)for(let c=1;c<=r;c++){let p=(r+1)*u+c-1,A=(r+1)*(u-1)+c-1,S=(r+1)*(u-1)+c,f=(r+1)*u+c;o.push(p,A,f),o.push(A,S,f)}this.setIndex(o),this.setAttribute("position",new L2(a,3)),this.setAttribute("normal",new L2(L,3)),this.setAttribute("uv",new L2(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new C(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};function D0(C){let e={};for(let t in C){e[t]={};for(let i in C[t]){let r=C[t][i];if(de(r))r.isRenderTargetTexture?(b1("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(de(r[0])){let H=[];for(let n=0,V=r.length;n<V;n++)H[n]=r[n].clone();e[t][i]=H}else e[t][i]=r.slice();else e[t][i]=r}}return e}function F2(C){let e={};for(let t=0;t<C.length;t++){let i=D0(C[t]);for(let r in i)e[r]=i[r]}return e}function de(C){return C&&(C.isColor||C.isMatrix3||C.isMatrix4||C.isVector2||C.isVector3||C.isVector4||C.isTexture||C.isQuaternion)}function GC(C){let e=[];for(let t=0;t<C.length;t++)e.push(C[t].clone());return e}function j6(C){let e=C.getRenderTarget();return e===null?C.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:W1.workingColorSpace}var Ht={clone:D0,merge:F2},WC=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$C=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,t5=class extends T5{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=WC,this.fragmentShader=$C,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=D0(e.uniforms),this.uniformsGroups=GC(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let n=this.uniforms[r].value;n&&n.isTexture?t.uniforms[r]={type:"t",value:n.toJSON(e).uuid}:n&&n.isColor?t.uniforms[r]={type:"c",value:n.getHex()}:n&&n.isVector2?t.uniforms[r]={type:"v2",value:n.toArray()}:n&&n.isVector3?t.uniforms[r]={type:"v3",value:n.toArray()}:n&&n.isVector4?t.uniforms[r]={type:"v4",value:n.toArray()}:n&&n.isMatrix3?t.uniforms[r]={type:"m3",value:n.toArray()}:n&&n.isMatrix4?t.uniforms[r]={type:"m4",value:n.toArray()}:t.uniforms[r]={value:n}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new R1().setHex(r.value);break;case"v2":this.uniforms[i].value=new x1().fromArray(r.value);break;case"v3":this.uniforms[i].value=new O().fromArray(r.value);break;case"v4":this.uniforms[i].value=new o2().fromArray(r.value);break;case"m3":this.uniforms[i].value=new k1().fromArray(r.value);break;case"m4":this.uniforms[i].value=new q1().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},b4=class extends t5{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},I0=class extends T5{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new R1(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new R1(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=w9,this.normalScale=new x1(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new X5,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var w4=class extends T5{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=We,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},T4=class extends T5{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function o4(C,e){return!C||C.constructor===e?C:typeof e.BYTES_PER_ELEMENT=="number"?new e(C):Array.prototype.slice.call(C)}var l0=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],H=t[i-1];i:{e:{let n;t:{C:if(!(e<r)){for(let V=i+2;;){if(r===void 0){if(e<H)break C;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===V)break;if(H=r,r=t[++i],e<r)break e}n=t.length;break t}if(!(e>=H)){let V=t[1];e<V&&(i=2,H=V);for(let o=i-2;;){if(H===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(r=H,H=t[--i-1],e>=H)break e}n=i,i=0;break t}break i}for(;i<n;){let V=i+n>>>1;e<t[V]?n=V:i=V+1}if(r=t[i],H=t[i-1],H===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,H,r)}return this.interpolate_(i,H,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,H=e*r;for(let n=0;n!==r;++n)t[n]=i[H+n];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},O4=class extends l0{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:v6,endingEnd:v6}}intervalChanged_(e,t,i){let r=this.parameterPositions,H=e-2,n=e+1,V=r[H],o=r[n];if(V===void 0)switch(this.getSettings_().endingStart){case S6:H=e,V=2*t-i;break;case g6:H=r.length-2,V=t+r[H]-r[H+1];break;default:H=e,V=i}if(o===void 0)switch(this.getSettings_().endingEnd){case S6:n=e,o=2*i-t;break;case g6:n=1,o=i+r[1]-r[0];break;default:n=e-1,o=t}let a=(i-t)*.5,L=this.valueSize;this._weightPrev=a/(t-V),this._weightNext=a/(o-i),this._offsetPrev=H*L,this._offsetNext=n*L}interpolate_(e,t,i,r){let H=this.resultBuffer,n=this.sampleValues,V=this.valueSize,o=e*V,a=o-V,L=this._offsetPrev,d=this._offsetNext,s=this._weightPrev,M=this._weightNext,l=(i-t)/(r-t),u=l*l,c=u*l,p=-s*c+2*s*u-s*l,A=(1+s)*c+(-1.5-2*s)*u+(-.5+s)*l+1,S=(-1-M)*c+(1.5+M)*u+.5*l,f=M*c-M*u;for(let Z=0;Z!==V;++Z)H[Z]=p*n[L+Z]+A*n[a+Z]+S*n[o+Z]+f*n[d+Z];return H}},E4=class extends l0{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let H=this.resultBuffer,n=this.sampleValues,V=this.valueSize,o=e*V,a=o-V,L=(i-t)/(r-t),d=1-L;for(let s=0;s!==V;++s)H[s]=n[a+s]*d+n[o+s]*L;return H}},R4=class extends l0{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},P4=class extends l0{interpolate_(e,t,i,r){let H=this.resultBuffer,n=this.sampleValues,V=this.valueSize,o=e*V,a=o-V,L=this.inTangents,d=this.outTangents;if(!L||!d){let l=(i-t)/(r-t),u=1-l;for(let c=0;c!==V;++c)H[c]=n[a+c]*u+n[o+c]*l;return H}let s=V*2,M=e-1;for(let l=0;l!==V;++l){let u=n[a+l],c=n[o+l],p=M*s+l*2,A=d[p],S=d[p+1],f=e*s+l*2,Z=L[f],v=L[f+1],b=(i-t)/(r-t),m,g,w,T,R;for(let W=0;W<8;W++){m=b*b,g=m*b,w=1-b,T=w*w,R=T*w;let _=R*t+3*T*b*A+3*w*m*Z+g*r-i;if(Math.abs(_)<1e-10)break;let I=3*T*(A-t)+6*w*b*(Z-A)+3*m*(r-Z);if(Math.abs(I)<1e-10)break;b=b-_/I,b=Math.max(0,Math.min(1,b))}H[l]=R*u+3*T*b*S+3*w*m*v+g*c}return H}},i5=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=o4(t,this.TimeBufferType),this.values=o4(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:o4(e.times,Array),values:o4(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new R4(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new E4(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new O4(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new P4(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case W3:t=this.InterpolantFactoryMethodDiscrete;break;case x4:t=this.InterpolantFactoryMethodLinear;break;case s4:t=this.InterpolantFactoryMethodSmooth;break;case x6:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return b1("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return W3;case this.InterpolantFactoryMethodLinear:return x4;case this.InterpolantFactoryMethodSmooth:return s4;case this.InterpolantFactoryMethodBezier:return x6}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,H=0,n=r-1;for(;H!==r&&i[H]<e;)++H;for(;n!==-1&&i[n]>t;)--n;if(++n,H!==0||n!==r){H>=n&&(n=Math.max(n,1),H=n-1);let V=this.getValueSize();this.times=i.slice(H,n),this.values=this.values.slice(H*V,n*V)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(w1("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,H=i.length;H===0&&(w1("KeyframeTrack: Track is empty.",this),e=!1);let n=null;for(let V=0;V!==H;V++){let o=i[V];if(typeof o=="number"&&isNaN(o)){w1("KeyframeTrack: Time is not a valid number.",this,V,o),e=!1;break}if(n!==null&&n>o){w1("KeyframeTrack: Out of order keys.",this,V,o,n),e=!1;break}n=o}if(r!==void 0&&oC(r))for(let V=0,o=r.length;V!==o;++V){let a=r[V];if(isNaN(a)){w1("KeyframeTrack: Value is not a valid number.",this,V,a),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===s4,H=e.length-1,n=1;for(let V=1;V<H;++V){let o=!1,a=e[V],L=e[V+1];if(a!==L&&(V!==1||a!==e[0]))if(r)o=!0;else{let d=V*i,s=d-i,M=d+i;for(let l=0;l!==i;++l){let u=t[d+l];if(u!==t[s+l]||u!==t[M+l]){o=!0;break}}}if(o){if(V!==n){e[n]=e[V];let d=V*i,s=n*i;for(let M=0;M!==i;++M)t[s+M]=t[d+M]}++n}}if(H>0){e[n]=e[H];for(let V=H*i,o=n*i,a=0;a!==i;++a)t[o+a]=t[V+a];++n}return n!==e.length?(this.times=e.slice(0,n),this.values=t.slice(0,n*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};i5.prototype.ValueTypeName="";i5.prototype.TimeBufferType=Float32Array;i5.prototype.ValueBufferType=Float32Array;i5.prototype.DefaultInterpolation=x4;var d0=class extends i5{constructor(e,t,i){super(e,t,i)}};d0.prototype.ValueTypeName="bool";d0.prototype.ValueBufferType=Array;d0.prototype.DefaultInterpolation=W3;d0.prototype.InterpolantFactoryMethodLinear=void 0;d0.prototype.InterpolantFactoryMethodSmooth=void 0;var k4=class extends i5{constructor(e,t,i,r){super(e,t,i,r)}};k4.prototype.ValueTypeName="color";var I4=class extends i5{constructor(e,t,i,r){super(e,t,i,r)}};I4.prototype.ValueTypeName="number";var B4=class extends l0{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let H=this.resultBuffer,n=this.sampleValues,V=this.valueSize,o=(i-t)/(r-t),a=e*V;for(let L=a+V;a!==L;a+=4)J2.slerpFlat(H,0,n,a-V,n,a,o);return H}},a7=class extends i5{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new B4(this.times,this.values,this.getValueSize(),e)}};a7.prototype.ValueTypeName="quaternion";a7.prototype.InterpolantFactoryMethodSmooth=void 0;var c0=class extends i5{constructor(e,t,i){super(e,t,i)}};c0.prototype.ValueTypeName="string";c0.prototype.ValueBufferType=Array;c0.prototype.DefaultInterpolation=W3;c0.prototype.InterpolantFactoryMethodLinear=void 0;c0.prototype.InterpolantFactoryMethodSmooth=void 0;var F4=class extends i5{constructor(e,t,i,r){super(e,t,i,r)}};F4.prototype.ValueTypeName="vector";var D4=class{constructor(e,t,i){let r=this,H=!1,n=0,V=0,o,a=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(L){V++,H===!1&&r.onStart!==void 0&&r.onStart(L,n,V),H=!0},this.itemEnd=function(L){n++,r.onProgress!==void 0&&r.onProgress(L,n,V),n===V&&(H=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(L){r.onError!==void 0&&r.onError(L)},this.resolveURL=function(L){return L=L.normalize("NFC"),o?o(L):L},this.setURLModifier=function(L){return o=L,this},this.addHandler=function(L,d){return a.push(L,d),this},this.removeHandler=function(L){let d=a.indexOf(L);return d!==-1&&a.splice(d,2),this},this.getHandler=function(L){for(let d=0,s=a.length;d<s;d+=2){let M=a[d],l=a[d+1];if(M.global&&(M.lastIndex=0),M.test(L))return l}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},nt=new D4,N4=class{constructor(e){this.manager=e!==void 0?e:nt,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,H){i.load(e,r,t,H)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};N4.DEFAULT_MATERIAL_NAME="__DEFAULT";var L7=class extends O2{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new R1(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},s7=class extends L7{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(O2.DEFAULT_UP),this.updateMatrix(),this.groundColor=new R1(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},f6=new q1,ce=new O,pe=new O,_6=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new x1(512,512),this.mapType=$2,this.map=null,this.mapPass=null,this.matrix=new q1,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new h3,this._frameExtents=new x1(1,1),this._viewportCount=1,this._viewports=[new o2(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;ce.setFromMatrixPosition(e.matrixWorld),t.position.copy(ce),pe.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(pe),t.updateMatrixWorld(),f6.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(f6,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===a3||t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(f6)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},a4=new O,L4=new J2,_5=new O,M7=class extends O2{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new q1,this.projectionMatrix=new q1,this.projectionMatrixInverse=new q1,this.coordinateSystem=A5,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(a4,L4,_5),_5.x===1&&_5.y===1&&_5.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(a4,L4,_5.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(a4,L4,_5),_5.x===1&&_5.y===1&&_5.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(a4,L4,_5.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},a0=new O,ue=new x1,he=new x1,B2=class extends M7{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=s3*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(z3*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return s3*2*Math.atan(Math.tan(z3*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){a0.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(a0.x,a0.y).multiplyScalar(-e/a0.z),a0.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(a0.x,a0.y).multiplyScalar(-e/a0.z)}getViewSize(e,t){return this.getViewBounds(e,ue,he),t.subVectors(he,ue)}setViewOffset(e,t,i,r,H,n){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=H,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(z3*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,H=-.5*r,n=this.view;if(this.view!==null&&this.view.enabled){let o=n.fullWidth,a=n.fullHeight;H+=n.offsetX*r/o,t-=n.offsetY*i/a,r*=n.width/o,i*=n.height/a}let V=this.filmOffset;V!==0&&(H+=e*V/this.getFilmWidth()),this.projectionMatrix.makePerspective(H,H+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var f3=class extends M7{constructor(e=-1,t=1,i=1,r=-1,H=.1,n=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=H,this.far=n,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,H,n){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=H,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,H=i-e,n=i+e,V=r+t,o=r-t;if(this.view!==null&&this.view.enabled){let a=(this.right-this.left)/this.view.fullWidth/this.zoom,L=(this.top-this.bottom)/this.view.fullHeight/this.zoom;H+=a*this.view.offsetX,n=H+a*this.view.width,V-=L*this.view.offsetY,o=V-L*this.view.height}this.projectionMatrix.makeOrthographic(H,n,V,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},b6=class extends _6{constructor(){super(new f3(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},l7=class extends L7{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(O2.DEFAULT_UP),this.updateMatrix(),this.target=new O2,this.shadow=new b6}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var H3=-90,n3=1,U4=class extends O2{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new B2(H3,n3,e,t);r.layers=this.layers,this.add(r);let H=new B2(H3,n3,e,t);H.layers=this.layers,this.add(H);let n=new B2(H3,n3,e,t);n.layers=this.layers,this.add(n);let V=new B2(H3,n3,e,t);V.layers=this.layers,this.add(V);let o=new B2(H3,n3,e,t);o.layers=this.layers,this.add(o);let a=new B2(H3,n3,e,t);a.layers=this.layers,this.add(a)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,H,n,V,o]=t;for(let a of t)this.remove(a);if(e===A5)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),H.up.set(0,0,-1),H.lookAt(0,1,0),n.up.set(0,0,1),n.lookAt(0,-1,0),V.up.set(0,1,0),V.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===a3)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),H.up.set(0,0,1),H.lookAt(0,1,0),n.up.set(0,0,-1),n.lookAt(0,-1,0),V.up.set(0,-1,0),V.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let a of t)this.add(a),a.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[H,n,V,o,a,L]=this.children,d=e.getRenderTarget(),s=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),l=e.xr.enabled;e.xr.enabled=!1;let u=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let c=!1;e.isWebGLRenderer===!0?c=e.state.buffers.depth.getReversed():c=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),c&&e.autoClear===!1&&e.clearDepth(),e.render(t,H),e.setRenderTarget(i,1,r),c&&e.autoClear===!1&&e.clearDepth(),e.render(t,n),e.setRenderTarget(i,2,r),c&&e.autoClear===!1&&e.clearDepth(),e.render(t,V),e.setRenderTarget(i,3,r),c&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,4,r),c&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),i.texture.generateMipmaps=u,e.setRenderTarget(i,5,r),c&&e.autoClear===!1&&e.clearDepth(),e.render(t,L),e.setRenderTarget(d,s,M),e.xr.enabled=l,i.texture.needsPMREMUpdate=!0}},z4=class extends B2{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var e8="\\[\\]\\.:\\/",XC=new RegExp("["+e8+"]","g"),t8="[^"+e8+"]",qC="[^"+e8.replace("\\.","")+"]",YC=/((?:WC+[\/:])*)/.source.replace("WC",t8),KC=/(WCOD+)?/.source.replace("WCOD",qC),QC=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",t8),JC=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",t8),jC=new RegExp("^"+YC+KC+QC+JC+"$"),er=["material","materials","bones","map"],w6=class{constructor(e,t,i){let r=i||a2.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,H=i.length;r!==H;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},a2=class C{constructor(e,t,i){this.path=t,this.parsedPath=i||C.parseTrackName(t),this.node=C.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new C.Composite(e,t,i):new C(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(XC,"")}static parseTrackName(e){let t=jC.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let H=i.nodeName.substring(r+1);er.indexOf(H)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=H)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(H){for(let n=0;n<H.length;n++){let V=H[n];if(V.name===t||V.uuid===t)return V;let o=i(V.children);if(o)return o}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,H=i.length;r!==H;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,H=i.length;r!==H;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,H=i.length;r!==H;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,H=i.length;r!==H;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,H=t.propertyIndex;if(e||(e=C.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){b1("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let a=t.objectIndex;switch(i){case"materials":if(!e.material){w1("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){w1("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){w1("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let L=0;L<e.length;L++)if(e[L].name===a){a=L;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){w1("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){w1("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){w1("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(a!==void 0){if(e[a]===void 0){w1("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[a]}}let n=e[r];if(n===void 0){let a=t.nodeName;w1("PropertyBinding: Trying to update property for track: "+a+"."+r+" but it wasn't found.",e);return}let V=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?V=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(V=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(H!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){w1("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){w1("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[H]!==void 0&&(H=e.morphTargetDictionary[H])}o=this.BindingType.ArrayElement,this.resolvedProperty=n,this.propertyIndex=H}else n.fromArray!==void 0&&n.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=n):Array.isArray(n)?(o=this.BindingType.EntireArray,this.resolvedProperty=n):this.propertyName=r;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][V]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};a2.Composite=w6;a2.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};a2.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};a2.prototype.GetterByBindingType=[a2.prototype._getValue_direct,a2.prototype._getValue_array,a2.prototype._getValue_arrayElement,a2.prototype._getValue_toArray];a2.prototype.SetterByBindingTypeAndVersioning=[[a2.prototype._setValue_direct,a2.prototype._setValue_direct_setNeedsUpdate,a2.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[a2.prototype._setValue_array,a2.prototype._setValue_array_setNeedsUpdate,a2.prototype._setValue_array_setMatrixWorldNeedsUpdate],[a2.prototype._setValue_arrayElement,a2.prototype._setValue_arrayElement_setNeedsUpdate,a2.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[a2.prototype._setValue_fromArray,a2.prototype._setValue_fromArray_setNeedsUpdate,a2.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Sa=new Float32Array(1);var me=new q1,d7=class{constructor(e,t,i=0,r=1/0){this.ray=new s0(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new l3,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):w1("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return me.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(me),this}intersectObject(e,t=!0,i=[]){return T6(e,this,i,t),i.sort(Ae),i}intersectObjects(e,t=!0,i=[]){for(let r=0,H=e.length;r<H;r++)T6(e[r],this,i,t);return i.sort(Ae),i}};function Ae(C,e){return C.distance-e.distance}function T6(C,e,t,i){let r=!0;if(C.layers.test(e.layers)&&C.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let H=C.children;for(let n=0,V=H.length;n<V;n++)T6(H[n],e,t,!0)}}var x3=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=U1(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(U1(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var O6=class C{static{C.prototype.isMatrix2=!0}constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let H=this.elements;return H[0]=e,H[2]=t,H[1]=i,H[3]=r,this}};var c7=class extends f5{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){b1("Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function i8(C,e,t,i){let r=tr(i);switch(t){case q6:return C*e;case K4:return C*e/r.components*r.byteLength;case Q4:return C*e/r.components*r.byteLength;case f0:return C*e*2/r.components*r.byteLength;case J4:return C*e*2/r.components*r.byteLength;case Y6:return C*e*3/r.components*r.byteLength;case s5:return C*e*4/r.components*r.byteLength;case j4:return C*e*4/r.components*r.byteLength;case m7:case A7:return Math.floor((C+3)/4)*Math.floor((e+3)/4)*8;case f7:case x7:return Math.floor((C+3)/4)*Math.floor((e+3)/4)*16;case t9:case C9:return Math.max(C,16)*Math.max(e,8)/4;case e9:case i9:return Math.max(C,8)*Math.max(e,8)/2;case r9:case H9:case V9:case o9:return Math.floor((C+3)/4)*Math.floor((e+3)/4)*8;case n9:case v7:case a9:return Math.floor((C+3)/4)*Math.floor((e+3)/4)*16;case L9:return Math.floor((C+3)/4)*Math.floor((e+3)/4)*16;case s9:return Math.floor((C+4)/5)*Math.floor((e+3)/4)*16;case M9:return Math.floor((C+4)/5)*Math.floor((e+4)/5)*16;case l9:return Math.floor((C+5)/6)*Math.floor((e+4)/5)*16;case d9:return Math.floor((C+5)/6)*Math.floor((e+5)/6)*16;case c9:return Math.floor((C+7)/8)*Math.floor((e+4)/5)*16;case p9:return Math.floor((C+7)/8)*Math.floor((e+5)/6)*16;case u9:return Math.floor((C+7)/8)*Math.floor((e+7)/8)*16;case h9:return Math.floor((C+9)/10)*Math.floor((e+4)/5)*16;case m9:return Math.floor((C+9)/10)*Math.floor((e+5)/6)*16;case A9:return Math.floor((C+9)/10)*Math.floor((e+7)/8)*16;case f9:return Math.floor((C+9)/10)*Math.floor((e+9)/10)*16;case x9:return Math.floor((C+11)/12)*Math.floor((e+9)/10)*16;case v9:return Math.floor((C+11)/12)*Math.floor((e+11)/12)*16;case S9:case g9:case Z9:return Math.ceil(C/4)*Math.ceil(e/4)*16;case y9:case _9:return Math.ceil(C/4)*Math.ceil(e/4)*8;case S7:case b9:return Math.ceil(C/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function tr(C){switch(C){case $2:case G6:return{byteLength:1,components:1};case g3:case W6:case E5:return{byteLength:2,components:1};case q4:case Y4:return{byteLength:2,components:4};case S5:case X4:case L5:return{byteLength:4,components:1};case $6:case X6:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${C}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"185"}}));typeof window<"u"&&(window.__THREE__?b1("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="185");function bt(){let C=null,e=!1,t=null,i=null;function r(H,n){t(H,n),i=C.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&C!==null&&(i=C.requestAnimationFrame(r),e=!0)},stop:function(){C!==null&&C.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(H){t=H},setContext:function(H){C=H}}}function nr(C){let e=new WeakMap;function t(V,o){let a=V.array,L=V.usage,d=a.byteLength,s=C.createBuffer();C.bindBuffer(o,s),C.bufferData(o,a,L),V.onUploadCallback();let M;if(a instanceof Float32Array)M=C.FLOAT;else if(typeof Float16Array<"u"&&a instanceof Float16Array)M=C.HALF_FLOAT;else if(a instanceof Uint16Array)V.isFloat16BufferAttribute?M=C.HALF_FLOAT:M=C.UNSIGNED_SHORT;else if(a instanceof Int16Array)M=C.SHORT;else if(a instanceof Uint32Array)M=C.UNSIGNED_INT;else if(a instanceof Int32Array)M=C.INT;else if(a instanceof Int8Array)M=C.BYTE;else if(a instanceof Uint8Array)M=C.UNSIGNED_BYTE;else if(a instanceof Uint8ClampedArray)M=C.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+a);return{buffer:s,type:M,bytesPerElement:a.BYTES_PER_ELEMENT,version:V.version,size:d}}function i(V,o,a){let L=o.array,d=o.updateRanges;if(C.bindBuffer(a,V),d.length===0)C.bufferSubData(a,0,L);else{d.sort((M,l)=>M.start-l.start);let s=0;for(let M=1;M<d.length;M++){let l=d[s],u=d[M];u.start<=l.start+l.count+1?l.count=Math.max(l.count,u.start+u.count-l.start):(++s,d[s]=u)}d.length=s+1;for(let M=0,l=d.length;M<l;M++){let u=d[M];C.bufferSubData(a,u.start*L.BYTES_PER_ELEMENT,L,u.start,u.count)}o.clearUpdateRanges()}o.onUploadCallback()}function r(V){return V.isInterleavedBufferAttribute&&(V=V.data),e.get(V)}function H(V){V.isInterleavedBufferAttribute&&(V=V.data);let o=e.get(V);o&&(C.deleteBuffer(o.buffer),e.delete(V))}function n(V,o){if(V.isInterleavedBufferAttribute&&(V=V.data),V.isGLBufferAttribute){let L=e.get(V);(!L||L.version<V.version)&&e.set(V,{buffer:V.buffer,type:V.type,bytesPerElement:V.elementSize,version:V.version});return}let a=e.get(V);if(a===void 0)e.set(V,t(V,o));else if(a.version<V.version){if(a.size!==V.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(a.buffer,V,o),a.version=V.version}}return{get:r,remove:H,update:n}}var Vr=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,or=`#ifdef USE_ALPHAHASH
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
#endif`,ar=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lr=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sr=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mr=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lr=`#ifdef USE_AOMAP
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
#endif`,dr=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cr=`#ifdef USE_BATCHING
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
#endif`,pr=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ur=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hr=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mr=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ar=`#ifdef USE_IRIDESCENCE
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
#endif`,fr=`#ifdef USE_BUMPMAP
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
#endif`,xr=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vr=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sr=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gr=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zr=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,yr=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,_r=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,br=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,wr=`#define PI 3.141592653589793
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
} // validated`,Tr=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Or=`vec3 transformedNormal = objectNormal;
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
#endif`,Er=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rr=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pr=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kr=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ir="gl_FragColor = linearToOutputTexel( gl_FragColor );",Br=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fr=`#ifdef USE_ENVMAP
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
#endif`,Dr=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Nr=`#ifdef USE_ENVMAP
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
#endif`,Ur=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zr=`#ifdef USE_ENVMAP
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
#endif`,Gr=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wr=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$r=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xr=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qr=`#ifdef USE_GRADIENTMAP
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
}`,Yr=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Kr=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qr=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jr=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,jr=`#ifdef USE_ENVMAP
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
#endif`,eH=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tH=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,iH=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,CH=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rH=`PhysicalMaterial material;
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
#endif`,HH=`uniform sampler2D dfgLUT;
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
}`,nH=`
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
#endif`,VH=`#if defined( RE_IndirectDiffuse )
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
#endif`,oH=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,aH=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,LH=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sH=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,MH=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lH=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,dH=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cH=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pH=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,uH=`#if defined( USE_POINTS_UV )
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
#endif`,hH=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mH=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,AH=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fH=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,xH=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vH=`#ifdef USE_MORPHTARGETS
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
#endif`,SH=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gH=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ZH=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yH=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_H=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bH=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,wH=`#ifdef USE_NORMALMAP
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
#endif`,TH=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,OH=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,EH=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,RH=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,PH=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kH=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,IH=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,BH=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,FH=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,DH=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,NH=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,UH=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zH=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,GH=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,WH=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$H=`float getShadowMask() {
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
}`,XH=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qH=`#ifdef USE_SKINNING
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
#endif`,YH=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,KH=`#ifdef USE_SKINNING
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
#endif`,QH=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,JH=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jH=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,en=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,tn=`#ifdef USE_TRANSMISSION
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
#endif`,Cn=`#ifdef USE_TRANSMISSION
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
#endif`,rn=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hn=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nn=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vn=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,on=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,an=`uniform sampler2D t2D;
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
}`,Ln=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sn=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Mn=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ln=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dn=`#include <common>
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
}`,cn=`#if DEPTH_PACKING == 3200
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
}`,pn=`#define DISTANCE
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
}`,un=`#define DISTANCE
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
}`,hn=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mn=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,An=`uniform float scale;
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
}`,fn=`uniform vec3 diffuse;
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
}`,xn=`#include <common>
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
}`,vn=`uniform vec3 diffuse;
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
}`,Sn=`#define LAMBERT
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
}`,gn=`#define LAMBERT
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
}`,Zn=`#define MATCAP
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
}`,yn=`#define MATCAP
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
}`,_n=`#define NORMAL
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
}`,bn=`#define NORMAL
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
}`,wn=`#define PHONG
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
}`,Tn=`#define PHONG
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
}`,On=`#define STANDARD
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
}`,En=`#define STANDARD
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
}`,Rn=`#define TOON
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
}`,Pn=`#define TOON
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
}`,kn=`uniform float size;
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
}`,In=`uniform vec3 diffuse;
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
}`,Bn=`#include <common>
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
}`,Fn=`uniform vec3 color;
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
}`,Dn=`uniform float rotation;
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
}`,Nn=`uniform vec3 diffuse;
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
}`,D1={alphahash_fragment:Vr,alphahash_pars_fragment:or,alphamap_fragment:ar,alphamap_pars_fragment:Lr,alphatest_fragment:sr,alphatest_pars_fragment:Mr,aomap_fragment:lr,aomap_pars_fragment:dr,batching_pars_vertex:cr,batching_vertex:pr,begin_vertex:ur,beginnormal_vertex:hr,bsdfs:mr,iridescence_fragment:Ar,bumpmap_pars_fragment:fr,clipping_planes_fragment:xr,clipping_planes_pars_fragment:vr,clipping_planes_pars_vertex:Sr,clipping_planes_vertex:gr,color_fragment:Zr,color_pars_fragment:yr,color_pars_vertex:_r,color_vertex:br,common:wr,cube_uv_reflection_fragment:Tr,defaultnormal_vertex:Or,displacementmap_pars_vertex:Er,displacementmap_vertex:Rr,emissivemap_fragment:Pr,emissivemap_pars_fragment:kr,colorspace_fragment:Ir,colorspace_pars_fragment:Br,envmap_fragment:Fr,envmap_common_pars_fragment:Dr,envmap_pars_fragment:Nr,envmap_pars_vertex:Ur,envmap_physical_pars_fragment:jr,envmap_vertex:zr,fog_vertex:Gr,fog_pars_vertex:Wr,fog_fragment:$r,fog_pars_fragment:Xr,gradientmap_pars_fragment:qr,lightmap_pars_fragment:Yr,lights_lambert_fragment:Kr,lights_lambert_pars_fragment:Qr,lights_pars_begin:Jr,lights_toon_fragment:eH,lights_toon_pars_fragment:tH,lights_phong_fragment:iH,lights_phong_pars_fragment:CH,lights_physical_fragment:rH,lights_physical_pars_fragment:HH,lights_fragment_begin:nH,lights_fragment_maps:VH,lights_fragment_end:oH,lightprobes_pars_fragment:aH,logdepthbuf_fragment:LH,logdepthbuf_pars_fragment:sH,logdepthbuf_pars_vertex:MH,logdepthbuf_vertex:lH,map_fragment:dH,map_pars_fragment:cH,map_particle_fragment:pH,map_particle_pars_fragment:uH,metalnessmap_fragment:hH,metalnessmap_pars_fragment:mH,morphinstance_vertex:AH,morphcolor_vertex:fH,morphnormal_vertex:xH,morphtarget_pars_vertex:vH,morphtarget_vertex:SH,normal_fragment_begin:gH,normal_fragment_maps:ZH,normal_pars_fragment:yH,normal_pars_vertex:_H,normal_vertex:bH,normalmap_pars_fragment:wH,clearcoat_normal_fragment_begin:TH,clearcoat_normal_fragment_maps:OH,clearcoat_pars_fragment:EH,iridescence_pars_fragment:RH,opaque_fragment:PH,packing:kH,premultiplied_alpha_fragment:IH,project_vertex:BH,dithering_fragment:FH,dithering_pars_fragment:DH,roughnessmap_fragment:NH,roughnessmap_pars_fragment:UH,shadowmap_pars_fragment:zH,shadowmap_pars_vertex:GH,shadowmap_vertex:WH,shadowmask_pars_fragment:$H,skinbase_vertex:XH,skinning_pars_vertex:qH,skinning_vertex:YH,skinnormal_vertex:KH,specularmap_fragment:QH,specularmap_pars_fragment:JH,tonemapping_fragment:jH,tonemapping_pars_fragment:en,transmission_fragment:tn,transmission_pars_fragment:Cn,uv_pars_fragment:rn,uv_pars_vertex:Hn,uv_vertex:nn,worldpos_vertex:Vn,background_vert:on,background_frag:an,backgroundCube_vert:Ln,backgroundCube_frag:sn,cube_vert:Mn,cube_frag:ln,depth_vert:dn,depth_frag:cn,distance_vert:pn,distance_frag:un,equirect_vert:hn,equirect_frag:mn,linedashed_vert:An,linedashed_frag:fn,meshbasic_vert:xn,meshbasic_frag:vn,meshlambert_vert:Sn,meshlambert_frag:gn,meshmatcap_vert:Zn,meshmatcap_frag:yn,meshnormal_vert:_n,meshnormal_frag:bn,meshphong_vert:wn,meshphong_frag:Tn,meshphysical_vert:On,meshphysical_frag:En,meshtoon_vert:Rn,meshtoon_frag:Pn,points_vert:kn,points_frag:In,shadow_vert:Bn,shadow_frag:Fn,sprite_vert:Dn,sprite_frag:Nn},l1={common:{diffuse:{value:new R1(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new k1},alphaMap:{value:null},alphaMapTransform:{value:new k1},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new k1}},envmap:{envMap:{value:null},envMapRotation:{value:new k1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new k1}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new k1}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new k1},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new k1},normalScale:{value:new x1(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new k1},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new k1}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new k1}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new k1}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new R1(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new O},probesMax:{value:new O},probesResolution:{value:new O}},points:{diffuse:{value:new R1(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new k1},alphaTest:{value:0},uvTransform:{value:new k1}},sprite:{diffuse:{value:new R1(16777215)},opacity:{value:1},center:{value:new x1(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new k1},alphaMap:{value:null},alphaMapTransform:{value:new k1},alphaTest:{value:0}}},P5={basic:{uniforms:F2([l1.common,l1.specularmap,l1.envmap,l1.aomap,l1.lightmap,l1.fog]),vertexShader:D1.meshbasic_vert,fragmentShader:D1.meshbasic_frag},lambert:{uniforms:F2([l1.common,l1.specularmap,l1.envmap,l1.aomap,l1.lightmap,l1.emissivemap,l1.bumpmap,l1.normalmap,l1.displacementmap,l1.fog,l1.lights,{emissive:{value:new R1(0)},envMapIntensity:{value:1}}]),vertexShader:D1.meshlambert_vert,fragmentShader:D1.meshlambert_frag},phong:{uniforms:F2([l1.common,l1.specularmap,l1.envmap,l1.aomap,l1.lightmap,l1.emissivemap,l1.bumpmap,l1.normalmap,l1.displacementmap,l1.fog,l1.lights,{emissive:{value:new R1(0)},specular:{value:new R1(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:D1.meshphong_vert,fragmentShader:D1.meshphong_frag},standard:{uniforms:F2([l1.common,l1.envmap,l1.aomap,l1.lightmap,l1.emissivemap,l1.bumpmap,l1.normalmap,l1.displacementmap,l1.roughnessmap,l1.metalnessmap,l1.fog,l1.lights,{emissive:{value:new R1(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:D1.meshphysical_vert,fragmentShader:D1.meshphysical_frag},toon:{uniforms:F2([l1.common,l1.aomap,l1.lightmap,l1.emissivemap,l1.bumpmap,l1.normalmap,l1.displacementmap,l1.gradientmap,l1.fog,l1.lights,{emissive:{value:new R1(0)}}]),vertexShader:D1.meshtoon_vert,fragmentShader:D1.meshtoon_frag},matcap:{uniforms:F2([l1.common,l1.bumpmap,l1.normalmap,l1.displacementmap,l1.fog,{matcap:{value:null}}]),vertexShader:D1.meshmatcap_vert,fragmentShader:D1.meshmatcap_frag},points:{uniforms:F2([l1.points,l1.fog]),vertexShader:D1.points_vert,fragmentShader:D1.points_frag},dashed:{uniforms:F2([l1.common,l1.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:D1.linedashed_vert,fragmentShader:D1.linedashed_frag},depth:{uniforms:F2([l1.common,l1.displacementmap]),vertexShader:D1.depth_vert,fragmentShader:D1.depth_frag},normal:{uniforms:F2([l1.common,l1.bumpmap,l1.normalmap,l1.displacementmap,{opacity:{value:1}}]),vertexShader:D1.meshnormal_vert,fragmentShader:D1.meshnormal_frag},sprite:{uniforms:F2([l1.sprite,l1.fog]),vertexShader:D1.sprite_vert,fragmentShader:D1.sprite_frag},background:{uniforms:{uvTransform:{value:new k1},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:D1.background_vert,fragmentShader:D1.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new k1}},vertexShader:D1.backgroundCube_vert,fragmentShader:D1.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:D1.cube_vert,fragmentShader:D1.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:D1.equirect_vert,fragmentShader:D1.equirect_frag},distance:{uniforms:F2([l1.common,l1.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:D1.distance_vert,fragmentShader:D1.distance_frag},shadow:{uniforms:F2([l1.lights,l1.fog,{color:{value:new R1(0)},opacity:{value:1}}]),vertexShader:D1.shadow_vert,fragmentShader:D1.shadow_frag}};P5.physical={uniforms:F2([P5.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new k1},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new k1},clearcoatNormalScale:{value:new x1(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new k1},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new k1},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new k1},sheen:{value:0},sheenColor:{value:new R1(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new k1},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new k1},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new k1},transmissionSamplerSize:{value:new x1},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new k1},attenuationDistance:{value:0},attenuationColor:{value:new R1(0)},specularColor:{value:new R1(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new k1},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new k1},anisotropyVector:{value:new x1},anisotropyMap:{value:null},anisotropyMapTransform:{value:new k1}}]),vertexShader:D1.meshphysical_vert,fragmentShader:D1.meshphysical_frag};var E9={r:0,b:0,g:0},Un=new q1,wt=new k1;wt.set(-1,0,0,0,1,0,0,0,1);function zn(C,e,t,i,r,H){let n=new R1(0),V=r===!0?0:1,o,a,L=null,d=0,s=null;function M(A){let S=A.isScene===!0?A.background:null;if(S&&S.isTexture){let f=A.backgroundBlurriness>0;S=e.get(S,f)}return S}function l(A){let S=!1,f=M(A);f===null?c(n,V):f&&f.isColor&&(c(f,1),S=!0);let Z=C.xr.getEnvironmentBlendMode();Z==="additive"?t.buffers.color.setClear(0,0,0,1,H):Z==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,H),(C.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),C.clear(C.autoClearColor,C.autoClearDepth,C.autoClearStencil))}function u(A,S){let f=M(S);f&&(f.isCubeTexture||f.mapping===u7)?(a===void 0&&(a=new g2(new o5(1,1,1),new t5({name:"BackgroundCubeMaterial",uniforms:D0(P5.backgroundCube.uniforms),vertexShader:P5.backgroundCube.vertexShader,fragmentShader:P5.backgroundCube.fragmentShader,side:G2,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),a.geometry.deleteAttribute("uv"),a.onBeforeRender=function(Z,v,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(a.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(a)),a.material.uniforms.envMap.value=f,a.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,a.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,a.material.uniforms.backgroundRotation.value.setFromMatrix4(Un.makeRotationFromEuler(S.backgroundRotation)).transpose(),f.isCubeTexture&&f.isRenderTargetTexture===!1&&a.material.uniforms.backgroundRotation.value.premultiply(wt),a.material.toneMapped=W1.getTransfer(f.colorSpace)!==Q1,(L!==f||d!==f.version||s!==C.toneMapping)&&(a.material.needsUpdate=!0,L=f,d=f.version,s=C.toneMapping),a.layers.enableAll(),A.unshift(a,a.geometry,a.material,0,0,null)):f&&f.isTexture&&(o===void 0&&(o=new g2(new k0(2,2),new t5({name:"BackgroundMaterial",uniforms:D0(P5.background.uniforms),vertexShader:P5.background.vertexShader,fragmentShader:P5.background.fragmentShader,side:W5,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(o)),o.material.uniforms.t2D.value=f,o.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,o.material.toneMapped=W1.getTransfer(f.colorSpace)!==Q1,f.matrixAutoUpdate===!0&&f.updateMatrix(),o.material.uniforms.uvTransform.value.copy(f.matrix),(L!==f||d!==f.version||s!==C.toneMapping)&&(o.material.needsUpdate=!0,L=f,d=f.version,s=C.toneMapping),o.layers.enableAll(),A.unshift(o,o.geometry,o.material,0,0,null))}function c(A,S){A.getRGB(E9,j6(C)),t.buffers.color.setClear(E9.r,E9.g,E9.b,S,H)}function p(){a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0)}return{getClearColor:function(){return n},setClearColor:function(A,S=1){n.set(A),V=S,c(n,V)},getClearAlpha:function(){return V},setClearAlpha:function(A){V=A,c(n,V)},render:l,addToRenderList:u,dispose:p}}function Gn(C,e){let t=C.getParameter(C.MAX_VERTEX_ATTRIBS),i={},r=s(null),H=r,n=!1;function V(T,R,W,$,_){let I=!1,B=d(T,$,W,R);H!==B&&(H=B,a(H.object)),I=M(T,$,W,_),I&&l(T,$,W,_),_!==null&&e.update(_,C.ELEMENT_ARRAY_BUFFER),(I||n)&&(n=!1,f(T,R,W,$),_!==null&&C.bindBuffer(C.ELEMENT_ARRAY_BUFFER,e.get(_).buffer))}function o(){return C.createVertexArray()}function a(T){return C.bindVertexArray(T)}function L(T){return C.deleteVertexArray(T)}function d(T,R,W,$){let _=$.wireframe===!0,I=i[R.id];I===void 0&&(I={},i[R.id]=I);let B=T.isInstancedMesh===!0?T.id:0,N=I[B];N===void 0&&(N={},I[B]=N);let K=N[W.id];K===void 0&&(K={},N[W.id]=K);let C1=K[_];return C1===void 0&&(C1=s(o()),K[_]=C1),C1}function s(T){let R=[],W=[],$=[];for(let _=0;_<t;_++)R[_]=0,W[_]=0,$[_]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:W,attributeDivisors:$,object:T,attributes:{},index:null}}function M(T,R,W,$){let _=H.attributes,I=R.attributes,B=0,N=W.getAttributes();for(let K in N)if(N[K].location>=0){let n1=_[K],u1=I[K];if(u1===void 0&&(K==="instanceMatrix"&&T.instanceMatrix&&(u1=T.instanceMatrix),K==="instanceColor"&&T.instanceColor&&(u1=T.instanceColor)),n1===void 0||n1.attribute!==u1||u1&&n1.data!==u1.data)return!0;B++}return H.attributesNum!==B||H.index!==$}function l(T,R,W,$){let _={},I=R.attributes,B=0,N=W.getAttributes();for(let K in N)if(N[K].location>=0){let n1=I[K];n1===void 0&&(K==="instanceMatrix"&&T.instanceMatrix&&(n1=T.instanceMatrix),K==="instanceColor"&&T.instanceColor&&(n1=T.instanceColor));let u1={};u1.attribute=n1,n1&&n1.data&&(u1.data=n1.data),_[K]=u1,B++}H.attributes=_,H.attributesNum=B,H.index=$}function u(){let T=H.newAttributes;for(let R=0,W=T.length;R<W;R++)T[R]=0}function c(T){p(T,0)}function p(T,R){let W=H.newAttributes,$=H.enabledAttributes,_=H.attributeDivisors;W[T]=1,$[T]===0&&(C.enableVertexAttribArray(T),$[T]=1),_[T]!==R&&(C.vertexAttribDivisor(T,R),_[T]=R)}function A(){let T=H.newAttributes,R=H.enabledAttributes;for(let W=0,$=R.length;W<$;W++)R[W]!==T[W]&&(C.disableVertexAttribArray(W),R[W]=0)}function S(T,R,W,$,_,I,B){B===!0?C.vertexAttribIPointer(T,R,W,_,I):C.vertexAttribPointer(T,R,W,$,_,I)}function f(T,R,W,$){u();let _=$.attributes,I=W.getAttributes(),B=R.defaultAttributeValues;for(let N in I){let K=I[N];if(K.location>=0){let C1=_[N];if(C1===void 0&&(N==="instanceMatrix"&&T.instanceMatrix&&(C1=T.instanceMatrix),N==="instanceColor"&&T.instanceColor&&(C1=T.instanceColor)),C1!==void 0){let n1=C1.normalized,u1=C1.itemSize,F1=e.get(C1);if(F1===void 0)continue;let K1=F1.buffer,z1=F1.type,Q=F1.bytesPerElement,H1=z1===C.INT||z1===C.UNSIGNED_INT||C1.gpuType===X4;if(C1.isInterleavedBufferAttribute){let i1=C1.data,T1=i1.stride,P1=C1.offset;if(i1.isInstancedInterleavedBuffer){for(let O1=0;O1<K.locationSize;O1++)p(K.location+O1,i1.meshPerAttribute);T.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=i1.meshPerAttribute*i1.count)}else for(let O1=0;O1<K.locationSize;O1++)c(K.location+O1);C.bindBuffer(C.ARRAY_BUFFER,K1);for(let O1=0;O1<K.locationSize;O1++)S(K.location+O1,u1/K.locationSize,z1,n1,T1*Q,(P1+u1/K.locationSize*O1)*Q,H1)}else{if(C1.isInstancedBufferAttribute){for(let i1=0;i1<K.locationSize;i1++)p(K.location+i1,C1.meshPerAttribute);T.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=C1.meshPerAttribute*C1.count)}else for(let i1=0;i1<K.locationSize;i1++)c(K.location+i1);C.bindBuffer(C.ARRAY_BUFFER,K1);for(let i1=0;i1<K.locationSize;i1++)S(K.location+i1,u1/K.locationSize,z1,n1,u1*Q,u1/K.locationSize*i1*Q,H1)}}else if(B!==void 0){let n1=B[N];if(n1!==void 0)switch(n1.length){case 2:C.vertexAttrib2fv(K.location,n1);break;case 3:C.vertexAttrib3fv(K.location,n1);break;case 4:C.vertexAttrib4fv(K.location,n1);break;default:C.vertexAttrib1fv(K.location,n1)}}}}A()}function Z(){g();for(let T in i){let R=i[T];for(let W in R){let $=R[W];for(let _ in $){let I=$[_];for(let B in I)L(I[B].object),delete I[B];delete $[_]}}delete i[T]}}function v(T){if(i[T.id]===void 0)return;let R=i[T.id];for(let W in R){let $=R[W];for(let _ in $){let I=$[_];for(let B in I)L(I[B].object),delete I[B];delete $[_]}}delete i[T.id]}function b(T){for(let R in i){let W=i[R];for(let $ in W){let _=W[$];if(_[T.id]===void 0)continue;let I=_[T.id];for(let B in I)L(I[B].object),delete I[B];delete _[T.id]}}}function m(T){for(let R in i){let W=i[R],$=T.isInstancedMesh===!0?T.id:0,_=W[$];if(_!==void 0){for(let I in _){let B=_[I];for(let N in B)L(B[N].object),delete B[N];delete _[I]}delete W[$],Object.keys(W).length===0&&delete i[R]}}}function g(){w(),n=!0,H!==r&&(H=r,a(H.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:V,reset:g,resetDefaultState:w,dispose:Z,releaseStatesOfGeometry:v,releaseStatesOfObject:m,releaseStatesOfProgram:b,initAttributes:u,enableAttribute:c,disableUnusedAttributes:A}}function Wn(C,e,t){let i;function r(o){i=o}function H(o,a){C.drawArrays(i,o,a),t.update(a,i,1)}function n(o,a,L){L!==0&&(C.drawArraysInstanced(i,o,a,L),t.update(a,i,L))}function V(o,a,L){if(L===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,o,0,a,0,L);let s=0;for(let M=0;M<L;M++)s+=a[M];t.update(s,i,1)}this.setMode=r,this.render=H,this.renderInstances=n,this.renderMultiDraw=V}function $n(C,e,t,i){let r;function H(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");r=C.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function n(b){return!(b!==s5&&i.convert(b)!==C.getParameter(C.IMPLEMENTATION_COLOR_READ_FORMAT))}function V(b){let m=b===E5&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==$2&&i.convert(b)!==C.getParameter(C.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==L5&&!m)}function o(b){if(b==="highp"){if(C.getShaderPrecisionFormat(C.VERTEX_SHADER,C.HIGH_FLOAT).precision>0&&C.getShaderPrecisionFormat(C.FRAGMENT_SHADER,C.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&C.getShaderPrecisionFormat(C.VERTEX_SHADER,C.MEDIUM_FLOAT).precision>0&&C.getShaderPrecisionFormat(C.FRAGMENT_SHADER,C.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",L=o(a);L!==a&&(b1("WebGLRenderer:",a,"not supported, using",L,"instead."),a=L);let d=t.logarithmicDepthBuffer===!0,s=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&s===!1&&b1("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let M=C.getParameter(C.MAX_TEXTURE_IMAGE_UNITS),l=C.getParameter(C.MAX_VERTEX_TEXTURE_IMAGE_UNITS),u=C.getParameter(C.MAX_TEXTURE_SIZE),c=C.getParameter(C.MAX_CUBE_MAP_TEXTURE_SIZE),p=C.getParameter(C.MAX_VERTEX_ATTRIBS),A=C.getParameter(C.MAX_VERTEX_UNIFORM_VECTORS),S=C.getParameter(C.MAX_VARYING_VECTORS),f=C.getParameter(C.MAX_FRAGMENT_UNIFORM_VECTORS),Z=C.getParameter(C.MAX_SAMPLES),v=C.getParameter(C.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:H,getMaxPrecision:o,textureFormatReadable:n,textureTypeReadable:V,precision:a,logarithmicDepthBuffer:d,reversedDepthBuffer:s,maxTextures:M,maxVertexTextures:l,maxTextureSize:u,maxCubemapSize:c,maxAttributes:p,maxVertexUniforms:A,maxVaryings:S,maxFragmentUniforms:f,maxSamples:Z,samples:v}}function Xn(C){let e=this,t=null,i=0,r=!1,H=!1,n=new n5,V=new k1,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(d,s){let M=d.length!==0||s||i!==0||r;return r=s,i=d.length,M},this.beginShadows=function(){H=!0,L(null)},this.endShadows=function(){H=!1},this.setGlobalState=function(d,s){t=L(d,s,0)},this.setState=function(d,s,M){let l=d.clippingPlanes,u=d.clipIntersection,c=d.clipShadows,p=C.get(d);if(!r||l===null||l.length===0||H&&!c)H?L(null):a();else{let A=H?0:i,S=A*4,f=p.clippingState||null;o.value=f,f=L(l,s,S,M);for(let Z=0;Z!==S;++Z)f[Z]=t[Z];p.clippingState=f,this.numIntersection=u?this.numPlanes:0,this.numPlanes+=A}};function a(){o.value!==t&&(o.value=t,o.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function L(d,s,M,l){let u=d!==null?d.length:0,c=null;if(u!==0){if(c=o.value,l!==!0||c===null){let p=M+u*4,A=s.matrixWorldInverse;V.getNormalMatrix(A),(c===null||c.length<p)&&(c=new Float32Array(p));for(let S=0,f=M;S!==u;++S,f+=4)n.copy(d[S]).applyMatrix4(A,V),n.normal.toArray(c,f),c[f+3]=n.constant}o.value=c,o.needsUpdate=!0}return e.numPlanes=u,e.numIntersection=0,c}}var x0=4,Vt=[.125,.215,.35,.446,.526,.582],N0=20,qn=256,g7=new f3,ot=new R1,C8=null,r8=0,H8=0,n8=!1,Yn=new O,P9=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,r=100,H={}){let{size:n=256,position:V=Yn}=H;C8=this._renderer.getRenderTarget(),r8=this._renderer.getActiveCubeFace(),H8=this._renderer.getActiveMipmapLevel(),n8=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(n);let o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(e,i,r,o,V),t>0&&this._blur(o,0,0,t),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=st(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lt(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(C8,r8,H8),this._renderer.xr.enabled=n8,e.scissorTest=!1,y3(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===h0||e.mapping===F0?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),C8=this._renderer.getRenderTarget(),r8=this._renderer.getActiveCubeFace(),H8=this._renderer.getActiveMipmapLevel(),n8=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:S2,minFilter:S2,generateMipmaps:!1,type:E5,format:s5,colorSpace:$3,depthBuffer:!1},r=at(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=at(e,t,i);let{_lodMax:H}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Kn(H)),this._blurMaterial=Jn(H,e,t),this._ggxMaterial=Qn(H,e,t)}return r}_compileMaterial(e){let t=new g2(new x2,e);this._renderer.compile(t,g7)}_sceneToCubeUV(e,t,i,r,H){let o=new B2(90,1,t,i),a=[1,-1,1,1,1,1],L=[1,1,1,-1,-1,-1],d=this._renderer,s=d.autoClear,M=d.toneMapping;d.getClearColor(ot),d.toneMapping=v5,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(r),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new g2(new o5,new M0({name:"PMREM.Background",side:G2,depthWrite:!1,depthTest:!1})));let u=this._backgroundBox,c=u.material,p=!1,A=e.background;A?A.isColor&&(c.color.copy(A),e.background=null,p=!0):(c.color.copy(ot),p=!0);for(let S=0;S<6;S++){let f=S%3;f===0?(o.up.set(0,a[S],0),o.position.set(H.x,H.y,H.z),o.lookAt(H.x+L[S],H.y,H.z)):f===1?(o.up.set(0,0,a[S]),o.position.set(H.x,H.y,H.z),o.lookAt(H.x,H.y+L[S],H.z)):(o.up.set(0,a[S],0),o.position.set(H.x,H.y,H.z),o.lookAt(H.x,H.y,H.z+L[S]));let Z=this._cubeSize;y3(r,f*Z,S>2?Z:0,Z,Z),d.setRenderTarget(r),p&&d.render(u,o),d.render(e,o)}d.toneMapping=M,d.autoClear=s,e.background=A}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===h0||e.mapping===F0;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=st()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Lt());let H=r?this._cubemapMaterial:this._equirectMaterial,n=this._lodMeshes[0];n.material=H;let V=H.uniforms;V.envMap.value=e;let o=this._cubeSize;y3(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(n,g7)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let H=1;H<r;H++)this._applyGGXFilter(e,H-1,H);t.autoClear=i}_applyGGXFilter(e,t,i){let r=this._renderer,H=this._pingPongRenderTarget,n=this._ggxMaterial,V=this._lodMeshes[i];V.material=n;let o=n.uniforms,a=i/(this._lodMeshes.length-1),L=t/(this._lodMeshes.length-1),d=Math.sqrt(a*a-L*L),s=0+a*1.25,M=d*s,{_lodMax:l}=this,u=this._sizeLods[i],c=3*u*(i>l-x0?i-l+x0:0),p=4*(this._cubeSize-u);o.envMap.value=e.texture,o.roughness.value=M,o.mipInt.value=l-t,y3(H,c,p,3*u,2*u),r.setRenderTarget(H),r.render(V,g7),o.envMap.value=H.texture,o.roughness.value=0,o.mipInt.value=l-i,y3(e,c,p,3*u,2*u),r.setRenderTarget(e),r.render(V,g7)}_blur(e,t,i,r,H){let n=this._pingPongRenderTarget;this._halfBlur(e,n,t,i,r,"latitudinal",H),this._halfBlur(n,e,i,i,r,"longitudinal",H)}_halfBlur(e,t,i,r,H,n,V){let o=this._renderer,a=this._blurMaterial;n!=="latitudinal"&&n!=="longitudinal"&&w1("blur direction must be either latitudinal or longitudinal!");let L=3,d=this._lodMeshes[r];d.material=a;let s=a.uniforms,M=this._sizeLods[i]-1,l=isFinite(H)?Math.PI/(2*M):2*Math.PI/(2*N0-1),u=H/l,c=isFinite(H)?1+Math.floor(L*u):N0;c>N0&&b1(`sigmaRadians, ${H}, is too large and will clip, as it requested ${c} samples when the maximum is set to ${N0}`);let p=[],A=0;for(let b=0;b<N0;++b){let m=b/u,g=Math.exp(-m*m/2);p.push(g),b===0?A+=g:b<c&&(A+=2*g)}for(let b=0;b<p.length;b++)p[b]=p[b]/A;s.envMap.value=e.texture,s.samples.value=c,s.weights.value=p,s.latitudinal.value=n==="latitudinal",V&&(s.poleAxis.value=V);let{_lodMax:S}=this;s.dTheta.value=l,s.mipInt.value=S-i;let f=this._sizeLods[r],Z=3*f*(r>S-x0?r-S+x0:0),v=4*(this._cubeSize-f);y3(t,Z,v,3*f,2*f),o.setRenderTarget(t),o.render(d,g7)}};function Kn(C){let e=[],t=[],i=[],r=C,H=C-x0+1+Vt.length;for(let n=0;n<H;n++){let V=Math.pow(2,r);e.push(V);let o=1/V;n>C-x0?o=Vt[n-C+x0-1]:n===0&&(o=0),t.push(o);let a=1/(V-2),L=-a,d=1+a,s=[L,L,d,L,d,d,L,L,d,d,L,d],M=6,l=6,u=3,c=2,p=1,A=new Float32Array(u*l*M),S=new Float32Array(c*l*M),f=new Float32Array(p*l*M);for(let v=0;v<M;v++){let b=v%3*2/3-1,m=v>2?0:-1,g=[b,m,0,b+2/3,m,0,b+2/3,m+1,0,b,m,0,b+2/3,m+1,0,b,m+1,0];A.set(g,u*l*v),S.set(s,c*l*v);let w=[v,v,v,v,v,v];f.set(w,p*l*v)}let Z=new x2;Z.setAttribute("position",new c2(A,u)),Z.setAttribute("uv",new c2(S,c)),Z.setAttribute("faceIndex",new c2(f,p)),i.push(new g2(Z,null)),r>x0&&r--}return{lodMeshes:i,sizeLods:e,sigmas:t}}function at(C,e,t){let i=new j2(C,e,t);return i.texture.mapping=u7,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function y3(C,e,t,i,r){C.viewport.set(e,t,i,r),C.scissor.set(e,t,i,r)}function Qn(C,e,t){return new t5({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:qn,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${C}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:B9(),fragmentShader:`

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
		`,blending:O5,depthTest:!1,depthWrite:!1})}function Jn(C,e,t){let i=new Float32Array(N0),r=new O(0,1,0);return new t5({name:"SphericalGaussianBlur",defines:{n:N0,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${C}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:B9(),fragmentShader:`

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
		`,blending:O5,depthTest:!1,depthWrite:!1})}function Lt(){return new t5({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:B9(),fragmentShader:`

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
		`,blending:O5,depthTest:!1,depthWrite:!1})}function st(){return new t5({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:B9(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:O5,depthTest:!1,depthWrite:!1})}function B9(){return`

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
	`}var k9=class extends j2{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new H7(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new o5(5,5,5),H=new t5({name:"CubemapFromEquirect",uniforms:D0(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:G2,blending:O5});H.uniforms.tEquirect.value=t;let n=new g2(r,H),V=t.minFilter;return t.minFilter===m0&&(t.minFilter=S2),new U4(1,10,this).update(e,n),t.minFilter=V,n.geometry.dispose(),n.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let H=e.getRenderTarget();for(let n=0;n<6;n++)e.setRenderTarget(this,n),e.clear(t,i,r);e.setRenderTarget(H)}};function jn(C){let e=new WeakMap,t=new WeakMap,i=null;function r(s,M=!1){return s==null?null:M?n(s):H(s)}function H(s){if(s&&s.isTexture){let M=s.mapping;if(M===G4||M===W4)if(e.has(s)){let l=e.get(s).texture;return V(l,s.mapping)}else{let l=s.image;if(l&&l.height>0){let u=new k9(l.height);return u.fromEquirectangularTexture(C,s),e.set(s,u),s.addEventListener("dispose",a),V(u.texture,s.mapping)}else return null}}return s}function n(s){if(s&&s.isTexture){let M=s.mapping,l=M===G4||M===W4,u=M===h0||M===F0;if(l||u){let c=t.get(s),p=c!==void 0?c.texture.pmremVersion:0;if(s.isRenderTargetTexture&&s.pmremVersion!==p)return i===null&&(i=new P9(C)),c=l?i.fromEquirectangular(s,c):i.fromCubemap(s,c),c.texture.pmremVersion=s.pmremVersion,t.set(s,c),c.texture;if(c!==void 0)return c.texture;{let A=s.image;return l&&A&&A.height>0||u&&A&&o(A)?(i===null&&(i=new P9(C)),c=l?i.fromEquirectangular(s):i.fromCubemap(s),c.texture.pmremVersion=s.pmremVersion,t.set(s,c),s.addEventListener("dispose",L),c.texture):null}}}return s}function V(s,M){return M===G4?s.mapping=h0:M===W4&&(s.mapping=F0),s}function o(s){let M=0,l=6;for(let u=0;u<l;u++)s[u]!==void 0&&M++;return M===l}function a(s){let M=s.target;M.removeEventListener("dispose",a);let l=e.get(M);l!==void 0&&(e.delete(M),l.dispose())}function L(s){let M=s.target;M.removeEventListener("dispose",L);let l=t.get(M);l!==void 0&&(t.delete(M),l.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function eV(C){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=C.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&E0("WebGLRenderer: "+i+" extension not supported."),r}}}function tV(C,e,t,i){let r={},H=new WeakMap;function n(d){let s=d.target;s.index!==null&&e.remove(s.index);for(let l in s.attributes)e.remove(s.attributes[l]);s.removeEventListener("dispose",n),delete r[s.id];let M=H.get(s);M&&(e.remove(M),H.delete(s)),i.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,t.memory.geometries--}function V(d,s){return r[s.id]===!0||(s.addEventListener("dispose",n),r[s.id]=!0,t.memory.geometries++),s}function o(d){let s=d.attributes;for(let M in s)e.update(s[M],C.ARRAY_BUFFER)}function a(d){let s=[],M=d.index,l=d.attributes.position,u=0;if(l===void 0)return;if(M!==null){let A=M.array;u=M.version;for(let S=0,f=A.length;S<f;S+=3){let Z=A[S+0],v=A[S+1],b=A[S+2];s.push(Z,v,v,b,b,Z)}}else{let A=l.array;u=l.version;for(let S=0,f=A.length/3-1;S<f;S+=3){let Z=S+0,v=S+1,b=S+2;s.push(Z,v,v,b,b,Z)}}let c=new(l.count>=65535?j3:J3)(s,1);c.version=u;let p=H.get(d);p&&e.remove(p),H.set(d,c)}function L(d){let s=H.get(d);if(s){let M=d.index;M!==null&&s.version<M.version&&a(d)}else a(d);return H.get(d)}return{get:V,update:o,getWireframeAttribute:L}}function iV(C,e,t){let i;function r(d){i=d}let H,n;function V(d){H=d.type,n=d.bytesPerElement}function o(d,s){C.drawElements(i,s,H,d*n),t.update(s,i,1)}function a(d,s,M){M!==0&&(C.drawElementsInstanced(i,s,H,d*n,M),t.update(s,i,M))}function L(d,s,M){if(M===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,s,0,H,d,0,M);let u=0;for(let c=0;c<M;c++)u+=s[c];t.update(u,i,1)}this.setMode=r,this.setIndex=V,this.render=o,this.renderInstances=a,this.renderMultiDraw=L}function CV(C){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(H,n,V){switch(t.calls++,n){case C.TRIANGLES:t.triangles+=V*(H/3);break;case C.LINES:t.lines+=V*(H/2);break;case C.LINE_STRIP:t.lines+=V*(H-1);break;case C.LINE_LOOP:t.lines+=V*H;break;case C.POINTS:t.points+=V*H;break;default:w1("WebGLInfo: Unknown draw mode:",n);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function rV(C,e,t){let i=new WeakMap,r=new o2;function H(n,V,o){let a=n.morphTargetInfluences,L=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,d=L!==void 0?L.length:0,s=i.get(V);if(s===void 0||s.count!==d){let g=function(){b.dispose(),i.delete(V),V.removeEventListener("dispose",g)};s!==void 0&&s.texture.dispose();let M=V.morphAttributes.position!==void 0,l=V.morphAttributes.normal!==void 0,u=V.morphAttributes.color!==void 0,c=V.morphAttributes.position||[],p=V.morphAttributes.normal||[],A=V.morphAttributes.color||[],S=0;M===!0&&(S=1),l===!0&&(S=2),u===!0&&(S=3);let f=V.attributes.position.count*S,Z=1;f>e.maxTextureSize&&(Z=Math.ceil(f/e.maxTextureSize),f=e.maxTextureSize);let v=new Float32Array(f*Z*4*d),b=new K3(v,f,Z,d);b.type=L5,b.needsUpdate=!0;let m=S*4;for(let w=0;w<d;w++){let T=c[w],R=p[w],W=A[w],$=f*Z*4*w;for(let _=0;_<T.count;_++){let I=_*m;M===!0&&(r.fromBufferAttribute(T,_),v[$+I+0]=r.x,v[$+I+1]=r.y,v[$+I+2]=r.z,v[$+I+3]=0),l===!0&&(r.fromBufferAttribute(R,_),v[$+I+4]=r.x,v[$+I+5]=r.y,v[$+I+6]=r.z,v[$+I+7]=0),u===!0&&(r.fromBufferAttribute(W,_),v[$+I+8]=r.x,v[$+I+9]=r.y,v[$+I+10]=r.z,v[$+I+11]=W.itemSize===4?r.w:1)}}s={count:d,texture:b,size:new x1(f,Z)},i.set(V,s),V.addEventListener("dispose",g)}if(n.isInstancedMesh===!0&&n.morphTexture!==null)o.getUniforms().setValue(C,"morphTexture",n.morphTexture,t);else{let M=0;for(let u=0;u<a.length;u++)M+=a[u];let l=V.morphTargetsRelative?1:1-M;o.getUniforms().setValue(C,"morphTargetBaseInfluence",l),o.getUniforms().setValue(C,"morphTargetInfluences",a)}o.getUniforms().setValue(C,"morphTargetsTexture",s.texture,t),o.getUniforms().setValue(C,"morphTargetsTextureSize",s.size)}return{update:H}}function HV(C,e,t,i,r){let H=new WeakMap;function n(a){let L=r.render.frame,d=a.geometry,s=e.get(a,d);if(H.get(s)!==L&&(e.update(s),H.set(s,L)),a.isInstancedMesh&&(a.hasEventListener("dispose",o)===!1&&a.addEventListener("dispose",o),H.get(a)!==L&&(t.update(a.instanceMatrix,C.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,C.ARRAY_BUFFER),H.set(a,L))),a.isSkinnedMesh){let M=a.skeleton;H.get(M)!==L&&(M.update(),H.set(M,L))}return s}function V(){H=new WeakMap}function o(a){let L=a.target;L.removeEventListener("dispose",o),i.releaseStatesOfObject(L),t.remove(L.instanceMatrix),L.instanceColor!==null&&t.remove(L.instanceColor)}return{update:n,dispose:V}}var nV={[I6]:"LINEAR_TONE_MAPPING",[B6]:"REINHARD_TONE_MAPPING",[F6]:"CINEON_TONE_MAPPING",[p7]:"ACES_FILMIC_TONE_MAPPING",[N6]:"AGX_TONE_MAPPING",[U6]:"NEUTRAL_TONE_MAPPING",[D6]:"CUSTOM_TONE_MAPPING"};function VV(C,e,t,i,r,H){let n=new j2(e,t,{type:C,depthBuffer:r,stencilBuffer:H,samples:i?4:0,depthTexture:r?new Y5(e,t):void 0}),V=new j2(e,t,{type:E5,depthBuffer:!1,stencilBuffer:!1}),o=new x2;o.setAttribute("position",new L2([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new L2([0,2,0,0,2,0],2));let a=new b4({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),L=new g2(o,a),d=new f3(-1,1,1,-1,0,1),s=null,M=null,l=!1,u,c=null,p=[],A=!1;this.setSize=function(S,f){n.setSize(S,f),V.setSize(S,f);for(let Z=0;Z<p.length;Z++){let v=p[Z];v.setSize&&v.setSize(S,f)}},this.setEffects=function(S){p=S,A=p.length>0&&p[0].isRenderPass===!0;let f=n.width,Z=n.height;for(let v=0;v<p.length;v++){let b=p[v];b.setSize&&b.setSize(f,Z)}},this.begin=function(S,f){if(l||S.toneMapping===v5&&p.length===0)return!1;if(c=f,f!==null){let Z=f.width,v=f.height;(n.width!==Z||n.height!==v)&&this.setSize(Z,v)}return A===!1&&S.setRenderTarget(n),u=S.toneMapping,S.toneMapping=v5,!0},this.hasRenderPass=function(){return A},this.end=function(S,f){S.toneMapping=u,l=!0;let Z=n,v=V;for(let b=0;b<p.length;b++){let m=p[b];if(m.enabled!==!1&&(m.render(S,v,Z,f),m.needsSwap!==!1)){let g=Z;Z=v,v=g}}if(s!==S.outputColorSpace||M!==S.toneMapping){s=S.outputColorSpace,M=S.toneMapping,a.defines={},W1.getTransfer(s)===Q1&&(a.defines.SRGB_TRANSFER="");let b=nV[M];b&&(a.defines[b]=""),a.needsUpdate=!0}a.uniforms.tDiffuse.value=Z.texture,S.setRenderTarget(c),S.render(L,d),c=null,l=!1},this.isCompositing=function(){return l},this.dispose=function(){n.depthTexture&&n.depthTexture.dispose(),n.dispose(),V.dispose(),o.dispose(),a.dispose()}}var Tt=new z2,a8=new Y5(1,1),Ot=new K3,Et=new Z4,Rt=new H7,Mt=[],lt=[],dt=new Float32Array(16),ct=new Float32Array(9),pt=new Float32Array(4);function b3(C,e,t){let i=C[0];if(i<=0||i>0)return C;let r=e*t,H=Mt[r];if(H===void 0&&(H=new Float32Array(r),Mt[r]=H),e!==0){i.toArray(H,0);for(let n=1,V=0;n!==e;++n)V+=t,C[n].toArray(H,V)}return H}function Z2(C,e){if(C.length!==e.length)return!1;for(let t=0,i=C.length;t<i;t++)if(C[t]!==e[t])return!1;return!0}function y2(C,e){for(let t=0,i=e.length;t<i;t++)C[t]=e[t]}function F9(C,e){let t=lt[e];t===void 0&&(t=new Int32Array(e),lt[e]=t);for(let i=0;i!==e;++i)t[i]=C.allocateTextureUnit();return t}function oV(C,e){let t=this.cache;t[0]!==e&&(C.uniform1f(this.addr,e),t[0]=e)}function aV(C,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(C.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Z2(t,e))return;C.uniform2fv(this.addr,e),y2(t,e)}}function LV(C,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(C.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(C.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Z2(t,e))return;C.uniform3fv(this.addr,e),y2(t,e)}}function sV(C,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(C.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Z2(t,e))return;C.uniform4fv(this.addr,e),y2(t,e)}}function MV(C,e){let t=this.cache,i=e.elements;if(i===void 0){if(Z2(t,e))return;C.uniformMatrix2fv(this.addr,!1,e),y2(t,e)}else{if(Z2(t,i))return;pt.set(i),C.uniformMatrix2fv(this.addr,!1,pt),y2(t,i)}}function lV(C,e){let t=this.cache,i=e.elements;if(i===void 0){if(Z2(t,e))return;C.uniformMatrix3fv(this.addr,!1,e),y2(t,e)}else{if(Z2(t,i))return;ct.set(i),C.uniformMatrix3fv(this.addr,!1,ct),y2(t,i)}}function dV(C,e){let t=this.cache,i=e.elements;if(i===void 0){if(Z2(t,e))return;C.uniformMatrix4fv(this.addr,!1,e),y2(t,e)}else{if(Z2(t,i))return;dt.set(i),C.uniformMatrix4fv(this.addr,!1,dt),y2(t,i)}}function cV(C,e){let t=this.cache;t[0]!==e&&(C.uniform1i(this.addr,e),t[0]=e)}function pV(C,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(C.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Z2(t,e))return;C.uniform2iv(this.addr,e),y2(t,e)}}function uV(C,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(C.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Z2(t,e))return;C.uniform3iv(this.addr,e),y2(t,e)}}function hV(C,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(C.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Z2(t,e))return;C.uniform4iv(this.addr,e),y2(t,e)}}function mV(C,e){let t=this.cache;t[0]!==e&&(C.uniform1ui(this.addr,e),t[0]=e)}function AV(C,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(C.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Z2(t,e))return;C.uniform2uiv(this.addr,e),y2(t,e)}}function fV(C,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(C.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Z2(t,e))return;C.uniform3uiv(this.addr,e),y2(t,e)}}function xV(C,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(C.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Z2(t,e))return;C.uniform4uiv(this.addr,e),y2(t,e)}}function vV(C,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(C.uniform1i(this.addr,r),i[0]=r);let H;this.type===C.SAMPLER_2D_SHADOW?(a8.compareFunction=t.isReversedDepthBuffer()?O9:T9,H=a8):H=Tt,t.setTexture2D(e||H,r)}function SV(C,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(C.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Et,r)}function gV(C,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(C.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Rt,r)}function ZV(C,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(C.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Ot,r)}function yV(C){switch(C){case 5126:return oV;case 35664:return aV;case 35665:return LV;case 35666:return sV;case 35674:return MV;case 35675:return lV;case 35676:return dV;case 5124:case 35670:return cV;case 35667:case 35671:return pV;case 35668:case 35672:return uV;case 35669:case 35673:return hV;case 5125:return mV;case 36294:return AV;case 36295:return fV;case 36296:return xV;case 35678:case 36198:case 36298:case 36306:case 35682:return vV;case 35679:case 36299:case 36307:return SV;case 35680:case 36300:case 36308:case 36293:return gV;case 36289:case 36303:case 36311:case 36292:return ZV}}function _V(C,e){C.uniform1fv(this.addr,e)}function bV(C,e){let t=b3(e,this.size,2);C.uniform2fv(this.addr,t)}function wV(C,e){let t=b3(e,this.size,3);C.uniform3fv(this.addr,t)}function TV(C,e){let t=b3(e,this.size,4);C.uniform4fv(this.addr,t)}function OV(C,e){let t=b3(e,this.size,4);C.uniformMatrix2fv(this.addr,!1,t)}function EV(C,e){let t=b3(e,this.size,9);C.uniformMatrix3fv(this.addr,!1,t)}function RV(C,e){let t=b3(e,this.size,16);C.uniformMatrix4fv(this.addr,!1,t)}function PV(C,e){C.uniform1iv(this.addr,e)}function kV(C,e){C.uniform2iv(this.addr,e)}function IV(C,e){C.uniform3iv(this.addr,e)}function BV(C,e){C.uniform4iv(this.addr,e)}function FV(C,e){C.uniform1uiv(this.addr,e)}function DV(C,e){C.uniform2uiv(this.addr,e)}function NV(C,e){C.uniform3uiv(this.addr,e)}function UV(C,e){C.uniform4uiv(this.addr,e)}function zV(C,e,t){let i=this.cache,r=e.length,H=F9(t,r);Z2(i,H)||(C.uniform1iv(this.addr,H),y2(i,H));let n;this.type===C.SAMPLER_2D_SHADOW?n=a8:n=Tt;for(let V=0;V!==r;++V)t.setTexture2D(e[V]||n,H[V])}function GV(C,e,t){let i=this.cache,r=e.length,H=F9(t,r);Z2(i,H)||(C.uniform1iv(this.addr,H),y2(i,H));for(let n=0;n!==r;++n)t.setTexture3D(e[n]||Et,H[n])}function WV(C,e,t){let i=this.cache,r=e.length,H=F9(t,r);Z2(i,H)||(C.uniform1iv(this.addr,H),y2(i,H));for(let n=0;n!==r;++n)t.setTextureCube(e[n]||Rt,H[n])}function $V(C,e,t){let i=this.cache,r=e.length,H=F9(t,r);Z2(i,H)||(C.uniform1iv(this.addr,H),y2(i,H));for(let n=0;n!==r;++n)t.setTexture2DArray(e[n]||Ot,H[n])}function XV(C){switch(C){case 5126:return _V;case 35664:return bV;case 35665:return wV;case 35666:return TV;case 35674:return OV;case 35675:return EV;case 35676:return RV;case 5124:case 35670:return PV;case 35667:case 35671:return kV;case 35668:case 35672:return IV;case 35669:case 35673:return BV;case 5125:return FV;case 36294:return DV;case 36295:return NV;case 36296:return UV;case 35678:case 36198:case 36298:case 36306:case 35682:return zV;case 35679:case 36299:case 36307:return GV;case 35680:case 36300:case 36308:case 36293:return WV;case 36289:case 36303:case 36311:case 36292:return $V}}var L8=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=yV(t.type)}},s8=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=XV(t.type)}},M8=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let H=0,n=r.length;H!==n;++H){let V=r[H];V.setValue(e,t[V.id],i)}}},V8=/(\w+)(\])?(\[|\.)?/g;function ut(C,e){C.seq.push(e),C.map[e.id]=e}function qV(C,e,t){let i=C.name,r=i.length;for(V8.lastIndex=0;;){let H=V8.exec(i),n=V8.lastIndex,V=H[1],o=H[2]==="]",a=H[3];if(o&&(V=V|0),a===void 0||a==="["&&n+2===r){ut(t,a===void 0?new L8(V,C,e):new s8(V,C,e));break}else{let d=t.map[V];d===void 0&&(d=new M8(V),ut(t,d)),t=d}}}var _3=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let V=e.getActiveUniform(t,n),o=e.getUniformLocation(t,V.name);qV(V,o,this)}let r=[],H=[];for(let n of this.seq)n.type===e.SAMPLER_2D_SHADOW||n.type===e.SAMPLER_CUBE_SHADOW||n.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(n):H.push(n);r.length>0&&(this.seq=r.concat(H))}setValue(e,t,i,r){let H=this.map[t];H!==void 0&&H.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let H=0,n=t.length;H!==n;++H){let V=t[H],o=i[V.id];o.needsUpdate!==!1&&V.setValue(e,o.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,H=e.length;r!==H;++r){let n=e[r];n.id in t&&i.push(n)}return i}};function ht(C,e,t){let i=C.createShader(e);return C.shaderSource(i,t),C.compileShader(i),i}var YV=37297,KV=0;function QV(C,e){let t=C.split(`
`),i=[],r=Math.max(e-6,0),H=Math.min(e+6,t.length);for(let n=r;n<H;n++){let V=n+1;i.push(`${V===e?">":" "} ${V}: ${t[n]}`)}return i.join(`
`)}var mt=new k1;function JV(C){W1._getMatrix(mt,W1.workingColorSpace,C);let e=`mat3( ${mt.elements.map(t=>t.toFixed(4))} )`;switch(W1.getTransfer(C)){case X3:return[e,"LinearTransferOETF"];case Q1:return[e,"sRGBTransferOETF"];default:return b1("WebGLProgram: Unsupported color space: ",C),[e,"LinearTransferOETF"]}}function At(C,e,t){let i=C.getShaderParameter(e,C.COMPILE_STATUS),H=(C.getShaderInfoLog(e)||"").trim();if(i&&H==="")return"";let n=/ERROR: 0:(\d+)/.exec(H);if(n){let V=parseInt(n[1]);return t.toUpperCase()+`

`+H+`

`+QV(C.getShaderSource(e),V)}else return H}function jV(C,e){let t=JV(e);return[`vec4 ${C}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var eo={[I6]:"Linear",[B6]:"Reinhard",[F6]:"Cineon",[p7]:"ACESFilmic",[N6]:"AgX",[U6]:"Neutral",[D6]:"Custom"};function to(C,e){let t=eo[e];return t===void 0?(b1("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+C+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+C+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var R9=new O;function io(){W1.getLuminanceCoefficients(R9);let C=R9.x.toFixed(4),e=R9.y.toFixed(4),t=R9.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${C}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Co(C){return[C.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",C.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(y7).join(`
`)}function ro(C){let e=[];for(let t in C){let i=C[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Ho(C,e){let t={},i=C.getProgramParameter(e,C.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let H=C.getActiveAttrib(e,r),n=H.name,V=1;H.type===C.FLOAT_MAT2&&(V=2),H.type===C.FLOAT_MAT3&&(V=3),H.type===C.FLOAT_MAT4&&(V=4),t[n]={type:H.type,location:C.getAttribLocation(e,n),locationSize:V}}return t}function y7(C){return C!==""}function ft(C,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return C.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function xt(C,e){return C.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var no=/^[ \t]*#include +<([\w\d./]+)>/gm;function l8(C){return C.replace(no,oo)}var Vo=new Map;function oo(C,e){let t=D1[e];if(t===void 0){let i=Vo.get(e);if(i!==void 0)t=D1[i],b1('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return l8(t)}var ao=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vt(C){return C.replace(ao,Lo)}function Lo(C,e,t,i){let r="";for(let H=parseInt(e);H<parseInt(t);H++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+H+" ]").replace(/UNROLLED_LOOP_INDEX/g,H);return r}function St(C){let e=`precision ${C.precision} float;
	precision ${C.precision} int;
	precision ${C.precision} sampler2D;
	precision ${C.precision} samplerCube;
	precision ${C.precision} sampler3D;
	precision ${C.precision} sampler2DArray;
	precision ${C.precision} sampler2DShadow;
	precision ${C.precision} samplerCubeShadow;
	precision ${C.precision} sampler2DArrayShadow;
	precision ${C.precision} isampler2D;
	precision ${C.precision} isampler3D;
	precision ${C.precision} isamplerCube;
	precision ${C.precision} isampler2DArray;
	precision ${C.precision} usampler2D;
	precision ${C.precision} usampler3D;
	precision ${C.precision} usamplerCube;
	precision ${C.precision} usampler2DArray;
	`;return C.precision==="highp"?e+=`
#define HIGH_PRECISION`:C.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:C.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var so={[B0]:"SHADOWMAP_TYPE_PCF",[v3]:"SHADOWMAP_TYPE_VSM"};function Mo(C){return so[C.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var lo={[h0]:"ENVMAP_TYPE_CUBE",[F0]:"ENVMAP_TYPE_CUBE",[u7]:"ENVMAP_TYPE_CUBE_UV"};function co(C){return C.envMap===!1?"ENVMAP_TYPE_CUBE":lo[C.envMapMode]||"ENVMAP_TYPE_CUBE"}var po={[F0]:"ENVMAP_MODE_REFRACTION"};function uo(C){return C.envMap===!1?"ENVMAP_MODE_REFLECTION":po[C.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ho={[k6]:"ENVMAP_BLENDING_MULTIPLY",[Ue]:"ENVMAP_BLENDING_MIX",[ze]:"ENVMAP_BLENDING_ADD"};function mo(C){return C.envMap===!1?"ENVMAP_BLENDING_NONE":ho[C.combine]||"ENVMAP_BLENDING_NONE"}function Ao(C){let e=C.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function fo(C,e,t,i){let r=C.getContext(),H=t.defines,n=t.vertexShader,V=t.fragmentShader,o=Mo(t),a=co(t),L=uo(t),d=mo(t),s=Ao(t),M=Co(t),l=ro(H),u=r.createProgram(),c,p,A=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(c=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,l].filter(y7).join(`
`),c.length>0&&(c+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,l].filter(y7).join(`
`),p.length>0&&(p+=`
`)):(c=[St(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,l,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+L:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(y7).join(`
`),p=[St(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,l,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+a:"",t.envMap?"#define "+L:"",t.envMap?"#define "+d:"",s?"#define CUBEUV_TEXEL_WIDTH "+s.texelWidth:"",s?"#define CUBEUV_TEXEL_HEIGHT "+s.texelHeight:"",s?"#define CUBEUV_MAX_MIP "+s.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==v5?"#define TONE_MAPPING":"",t.toneMapping!==v5?D1.tonemapping_pars_fragment:"",t.toneMapping!==v5?to("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",D1.colorspace_pars_fragment,jV("linearToOutputTexel",t.outputColorSpace),io(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(y7).join(`
`)),n=l8(n),n=ft(n,t),n=xt(n,t),V=l8(V),V=ft(V,t),V=xt(V,t),n=vt(n),V=vt(V),t.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,c=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+c,p=["#define varying in",t.glslVersion===K6?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===K6?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=A+c+n,f=A+p+V,Z=ht(r,r.VERTEX_SHADER,S),v=ht(r,r.FRAGMENT_SHADER,f);r.attachShader(u,Z),r.attachShader(u,v),t.index0AttributeName!==void 0?r.bindAttribLocation(u,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(u,0,"position"),r.linkProgram(u);function b(T){if(C.debug.checkShaderErrors){let R=r.getProgramInfoLog(u)||"",W=r.getShaderInfoLog(Z)||"",$=r.getShaderInfoLog(v)||"",_=R.trim(),I=W.trim(),B=$.trim(),N=!0,K=!0;if(r.getProgramParameter(u,r.LINK_STATUS)===!1)if(N=!1,typeof C.debug.onShaderError=="function")C.debug.onShaderError(r,u,Z,v);else{let C1=At(r,Z,"vertex"),n1=At(r,v,"fragment");w1("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(u,r.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+_+`
`+C1+`
`+n1)}else _!==""?b1("WebGLProgram: Program Info Log:",_):(I===""||B==="")&&(K=!1);K&&(T.diagnostics={runnable:N,programLog:_,vertexShader:{log:I,prefix:c},fragmentShader:{log:B,prefix:p}})}r.deleteShader(Z),r.deleteShader(v),m=new _3(r,u),g=Ho(r,u)}let m;this.getUniforms=function(){return m===void 0&&b(this),m};let g;this.getAttributes=function(){return g===void 0&&b(this),g};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=r.getProgramParameter(u,YV)),w},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(u),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=KV++,this.cacheKey=e,this.usedTimes=1,this.program=u,this.vertexShader=Z,this.fragmentShader=v,this}var xo=0,d8=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new c8(e),t.set(e,i)),i}},c8=class{constructor(e){this.id=xo++,this.code=e,this.usedTimes=0}};function vo(C){return C===f0||C===v7||C===S7}function So(C,e,t,i,r,H){let n=new l3,V=new d8,o=new Set,a=[],L=new Map,d=i.logarithmicDepthBuffer,s=i.precision,M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function l(m){return o.add(m),m===0?"uv":`uv${m}`}function u(m,g,w,T,R,W){let $=T.fog,_=R.geometry,I=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?T.environment:null,B=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,N=e.get(m.envMap||I,B),K=N&&N.mapping===u7?N.image.height:null,C1=M[m.type];m.precision!==null&&(s=i.getMaxPrecision(m.precision),s!==m.precision&&b1("WebGLProgram.getParameters:",m.precision,"not supported, using",s,"instead."));let n1=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,u1=n1!==void 0?n1.length:0,F1=0;_.morphAttributes.position!==void 0&&(F1=1),_.morphAttributes.normal!==void 0&&(F1=2),_.morphAttributes.color!==void 0&&(F1=3);let K1,z1,Q,H1;if(C1){let A1=P5[C1];K1=A1.vertexShader,z1=A1.fragmentShader}else{K1=m.vertexShader,z1=m.fragmentShader;let A1=V.getVertexShaderStage(m),l2=V.getFragmentShaderStage(m);V.update(m,A1,l2),Q=A1.id,H1=l2.id}let i1=C.getRenderTarget(),T1=C.state.buffers.depth.getReversed(),P1=R.isInstancedMesh===!0,O1=R.isBatchedMesh===!0,p2=!!m.map,G1=!!m.matcap,C2=!!N,Y1=!!m.aoMap,$1=!!m.lightMap,m2=!!m.bumpMap&&m.wireframe===!1,v2=!!m.normalMap,b2=!!m.displacementMap,R2=!!m.emissiveMap,M2=!!m.metalnessMap,A2=!!m.roughnessMap,P=m.anisotropy>0,W2=m.clearcoat>0,j1=m.dispersion>0,y=m.iridescence>0,h=m.sheen>0,F=m.transmission>0,z=P&&!!m.anisotropyMap,X=W2&&!!m.clearcoatMap,r1=W2&&!!m.clearcoatNormalMap,o1=W2&&!!m.clearcoatRoughnessMap,q=y&&!!m.iridescenceMap,j=y&&!!m.iridescenceThicknessMap,a1=h&&!!m.sheenColorMap,S1=h&&!!m.sheenRoughnessMap,M1=!!m.specularMap,L1=!!m.specularColorMap,_1=!!m.specularIntensityMap,E1=F&&!!m.transmissionMap,I1=F&&!!m.thicknessMap,E=!!m.gradientMap,V1=!!m.alphaMap,J=m.alphaTest>0,s1=!!m.alphaHash,p1=!!m.extensions,t1=v5;m.toneMapped&&(i1===null||i1.isXRRenderTarget===!0)&&(t1=C.toneMapping);let v1={shaderID:C1,shaderType:m.type,shaderName:m.name,vertexShader:K1,fragmentShader:z1,defines:m.defines,customVertexShaderID:Q,customFragmentShaderID:H1,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:s,batching:O1,batchingColor:O1&&R._colorsTexture!==null,instancing:P1,instancingColor:P1&&R.instanceColor!==null,instancingMorph:P1&&R.morphTexture!==null,outputColorSpace:i1===null?C.outputColorSpace:i1.isXRRenderTarget===!0?i1.texture.colorSpace:W1.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:p2,matcap:G1,envMap:C2,envMapMode:C2&&N.mapping,envMapCubeUVHeight:K,aoMap:Y1,lightMap:$1,bumpMap:m2,normalMap:v2,displacementMap:b2,emissiveMap:R2,normalMapObjectSpace:v2&&m.normalMapType===$e,normalMapTangentSpace:v2&&m.normalMapType===w9,packedNormalMap:v2&&m.normalMapType===w9&&vo(m.normalMap.format),metalnessMap:M2,roughnessMap:A2,anisotropy:P,anisotropyMap:z,clearcoat:W2,clearcoatMap:X,clearcoatNormalMap:r1,clearcoatRoughnessMap:o1,dispersion:j1,iridescence:y,iridescenceMap:q,iridescenceThicknessMap:j,sheen:h,sheenColorMap:a1,sheenRoughnessMap:S1,specularMap:M1,specularColorMap:L1,specularIntensityMap:_1,transmission:F,transmissionMap:E1,thicknessMap:I1,gradientMap:E,opaque:m.transparent===!1&&m.blending===$5&&m.alphaToCoverage===!1,alphaMap:V1,alphaTest:J,alphaHash:s1,combine:m.combine,mapUv:p2&&l(m.map.channel),aoMapUv:Y1&&l(m.aoMap.channel),lightMapUv:$1&&l(m.lightMap.channel),bumpMapUv:m2&&l(m.bumpMap.channel),normalMapUv:v2&&l(m.normalMap.channel),displacementMapUv:b2&&l(m.displacementMap.channel),emissiveMapUv:R2&&l(m.emissiveMap.channel),metalnessMapUv:M2&&l(m.metalnessMap.channel),roughnessMapUv:A2&&l(m.roughnessMap.channel),anisotropyMapUv:z&&l(m.anisotropyMap.channel),clearcoatMapUv:X&&l(m.clearcoatMap.channel),clearcoatNormalMapUv:r1&&l(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:o1&&l(m.clearcoatRoughnessMap.channel),iridescenceMapUv:q&&l(m.iridescenceMap.channel),iridescenceThicknessMapUv:j&&l(m.iridescenceThicknessMap.channel),sheenColorMapUv:a1&&l(m.sheenColorMap.channel),sheenRoughnessMapUv:S1&&l(m.sheenRoughnessMap.channel),specularMapUv:M1&&l(m.specularMap.channel),specularColorMapUv:L1&&l(m.specularColorMap.channel),specularIntensityMapUv:_1&&l(m.specularIntensityMap.channel),transmissionMapUv:E1&&l(m.transmissionMap.channel),thicknessMapUv:I1&&l(m.thicknessMap.channel),alphaMapUv:V1&&l(m.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(v2||P),vertexNormals:!!_.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!_.attributes.uv&&(p2||V1),fog:!!$,useFog:m.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||_.attributes.normal===void 0&&v2===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:T1,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:u1,morphTextureStride:F1,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numLightProbeGrids:W.length,numClippingPlanes:H.numPlanes,numClipIntersection:H.numIntersection,dithering:m.dithering,shadowMapEnabled:C.shadowMap.enabled&&w.length>0,shadowMapType:C.shadowMap.type,toneMapping:t1,decodeVideoTexture:p2&&m.map.isVideoTexture===!0&&W1.getTransfer(m.map.colorSpace)===Q1,decodeVideoTextureEmissive:R2&&m.emissiveMap.isVideoTexture===!0&&W1.getTransfer(m.emissiveMap.colorSpace)===Q1,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===a5,flipSided:m.side===G2,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:p1&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(p1&&m.extensions.multiDraw===!0||O1)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return v1.vertexUv1s=o.has(1),v1.vertexUv2s=o.has(2),v1.vertexUv3s=o.has(3),o.clear(),v1}function c(m){let g=[];if(m.shaderID?g.push(m.shaderID):(g.push(m.customVertexShaderID),g.push(m.customFragmentShaderID)),m.defines!==void 0)for(let w in m.defines)g.push(w),g.push(m.defines[w]);return m.isRawShaderMaterial===!1&&(p(g,m),A(g,m),g.push(C.outputColorSpace)),g.push(m.customProgramCacheKey),g.join()}function p(m,g){m.push(g.precision),m.push(g.outputColorSpace),m.push(g.envMapMode),m.push(g.envMapCubeUVHeight),m.push(g.mapUv),m.push(g.alphaMapUv),m.push(g.lightMapUv),m.push(g.aoMapUv),m.push(g.bumpMapUv),m.push(g.normalMapUv),m.push(g.displacementMapUv),m.push(g.emissiveMapUv),m.push(g.metalnessMapUv),m.push(g.roughnessMapUv),m.push(g.anisotropyMapUv),m.push(g.clearcoatMapUv),m.push(g.clearcoatNormalMapUv),m.push(g.clearcoatRoughnessMapUv),m.push(g.iridescenceMapUv),m.push(g.iridescenceThicknessMapUv),m.push(g.sheenColorMapUv),m.push(g.sheenRoughnessMapUv),m.push(g.specularMapUv),m.push(g.specularColorMapUv),m.push(g.specularIntensityMapUv),m.push(g.transmissionMapUv),m.push(g.thicknessMapUv),m.push(g.combine),m.push(g.fogExp2),m.push(g.sizeAttenuation),m.push(g.morphTargetsCount),m.push(g.morphAttributeCount),m.push(g.numDirLights),m.push(g.numPointLights),m.push(g.numSpotLights),m.push(g.numSpotLightMaps),m.push(g.numHemiLights),m.push(g.numRectAreaLights),m.push(g.numDirLightShadows),m.push(g.numPointLightShadows),m.push(g.numSpotLightShadows),m.push(g.numSpotLightShadowsWithMaps),m.push(g.numLightProbes),m.push(g.shadowMapType),m.push(g.toneMapping),m.push(g.numClippingPlanes),m.push(g.numClipIntersection),m.push(g.depthPacking)}function A(m,g){n.disableAll(),g.instancing&&n.enable(0),g.instancingColor&&n.enable(1),g.instancingMorph&&n.enable(2),g.matcap&&n.enable(3),g.envMap&&n.enable(4),g.normalMapObjectSpace&&n.enable(5),g.normalMapTangentSpace&&n.enable(6),g.clearcoat&&n.enable(7),g.iridescence&&n.enable(8),g.alphaTest&&n.enable(9),g.vertexColors&&n.enable(10),g.vertexAlphas&&n.enable(11),g.vertexUv1s&&n.enable(12),g.vertexUv2s&&n.enable(13),g.vertexUv3s&&n.enable(14),g.vertexTangents&&n.enable(15),g.anisotropy&&n.enable(16),g.alphaHash&&n.enable(17),g.batching&&n.enable(18),g.dispersion&&n.enable(19),g.batchingColor&&n.enable(20),g.gradientMap&&n.enable(21),g.packedNormalMap&&n.enable(22),g.vertexNormals&&n.enable(23),m.push(n.mask),n.disableAll(),g.fog&&n.enable(0),g.useFog&&n.enable(1),g.flatShading&&n.enable(2),g.logarithmicDepthBuffer&&n.enable(3),g.reversedDepthBuffer&&n.enable(4),g.skinning&&n.enable(5),g.morphTargets&&n.enable(6),g.morphNormals&&n.enable(7),g.morphColors&&n.enable(8),g.premultipliedAlpha&&n.enable(9),g.shadowMapEnabled&&n.enable(10),g.doubleSided&&n.enable(11),g.flipSided&&n.enable(12),g.useDepthPacking&&n.enable(13),g.dithering&&n.enable(14),g.transmission&&n.enable(15),g.sheen&&n.enable(16),g.opaque&&n.enable(17),g.pointsUvs&&n.enable(18),g.decodeVideoTexture&&n.enable(19),g.decodeVideoTextureEmissive&&n.enable(20),g.alphaToCoverage&&n.enable(21),g.numLightProbeGrids>0&&n.enable(22),g.hasPositionAttribute&&n.enable(23),m.push(n.mask)}function S(m){let g=M[m.type],w;if(g){let T=P5[g];w=Ht.clone(T.uniforms)}else w=m.uniforms;return w}function f(m,g){let w=L.get(g);return w!==void 0?++w.usedTimes:(w=new fo(C,g,m,r),a.push(w),L.set(g,w)),w}function Z(m){if(--m.usedTimes===0){let g=a.indexOf(m);a[g]=a[a.length-1],a.pop(),L.delete(m.cacheKey),m.destroy()}}function v(m){V.remove(m)}function b(){V.dispose()}return{getParameters:u,getProgramCacheKey:c,getUniforms:S,acquireProgram:f,releaseProgram:Z,releaseShaderCache:v,programs:a,dispose:b}}function go(){let C=new WeakMap;function e(n){return C.has(n)}function t(n){let V=C.get(n);return V===void 0&&(V={},C.set(n,V)),V}function i(n){C.delete(n)}function r(n,V,o){C.get(n)[V]=o}function H(){C=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:H}}function Zo(C,e){return C.groupOrder!==e.groupOrder?C.groupOrder-e.groupOrder:C.renderOrder!==e.renderOrder?C.renderOrder-e.renderOrder:C.material.id!==e.material.id?C.material.id-e.material.id:C.materialVariant!==e.materialVariant?C.materialVariant-e.materialVariant:C.z!==e.z?C.z-e.z:C.id-e.id}function gt(C,e){return C.groupOrder!==e.groupOrder?C.groupOrder-e.groupOrder:C.renderOrder!==e.renderOrder?C.renderOrder-e.renderOrder:C.z!==e.z?e.z-C.z:C.id-e.id}function Zt(){let C=[],e=0,t=[],i=[],r=[];function H(){e=0,t.length=0,i.length=0,r.length=0}function n(s){let M=0;return s.isInstancedMesh&&(M+=2),s.isSkinnedMesh&&(M+=1),M}function V(s,M,l,u,c,p){let A=C[e];return A===void 0?(A={id:s.id,object:s,geometry:M,material:l,materialVariant:n(s),groupOrder:u,renderOrder:s.renderOrder,z:c,group:p},C[e]=A):(A.id=s.id,A.object=s,A.geometry=M,A.material=l,A.materialVariant=n(s),A.groupOrder=u,A.renderOrder=s.renderOrder,A.z=c,A.group=p),e++,A}function o(s,M,l,u,c,p){let A=V(s,M,l,u,c,p);l.transmission>0?i.push(A):l.transparent===!0?r.push(A):t.push(A)}function a(s,M,l,u,c,p){let A=V(s,M,l,u,c,p);l.transmission>0?i.unshift(A):l.transparent===!0?r.unshift(A):t.unshift(A)}function L(s,M,l){t.length>1&&t.sort(s||Zo),i.length>1&&i.sort(M||gt),r.length>1&&r.sort(M||gt),l&&(t.reverse(),i.reverse(),r.reverse())}function d(){for(let s=e,M=C.length;s<M;s++){let l=C[s];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}}return{opaque:t,transmissive:i,transparent:r,init:H,push:o,unshift:a,finish:d,sort:L}}function yo(){let C=new WeakMap;function e(i,r){let H=C.get(i),n;return H===void 0?(n=new Zt,C.set(i,[n])):r>=H.length?(n=new Zt,H.push(n)):n=H[r],n}function t(){C=new WeakMap}return{get:e,dispose:t}}function _o(){let C={};return{get:function(e){if(C[e.id]!==void 0)return C[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new R1};break;case"SpotLight":t={position:new O,direction:new O,color:new R1,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new R1,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new R1,groundColor:new R1};break;case"RectAreaLight":t={color:new R1,position:new O,halfWidth:new O,halfHeight:new O};break}return C[e.id]=t,t}}}function bo(){let C={};return{get:function(e){if(C[e.id]!==void 0)return C[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new x1};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new x1};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new x1,shadowCameraNear:1,shadowCameraFar:1e3};break}return C[e.id]=t,t}}}var wo=0;function To(C,e){return(e.castShadow?2:0)-(C.castShadow?2:0)+(e.map?1:0)-(C.map?1:0)}function Oo(C){let e=new _o,t=bo(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let a=0;a<9;a++)i.probe.push(new O);let r=new O,H=new q1,n=new q1;function V(a){let L=0,d=0,s=0;for(let g=0;g<9;g++)i.probe[g].set(0,0,0);let M=0,l=0,u=0,c=0,p=0,A=0,S=0,f=0,Z=0,v=0,b=0;a.sort(To);for(let g=0,w=a.length;g<w;g++){let T=a[g],R=T.color,W=T.intensity,$=T.distance,_=null;if(T.shadow&&T.shadow.map&&(T.shadow.map.texture.format===f0?_=T.shadow.map.texture:_=T.shadow.map.depthTexture||T.shadow.map.texture),T.isAmbientLight)L+=R.r*W,d+=R.g*W,s+=R.b*W;else if(T.isLightProbe){for(let I=0;I<9;I++)i.probe[I].addScaledVector(T.sh.coefficients[I],W);b++}else if(T.isDirectionalLight){let I=e.get(T);if(I.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let B=T.shadow,N=t.get(T);N.shadowIntensity=B.intensity,N.shadowBias=B.bias,N.shadowNormalBias=B.normalBias,N.shadowRadius=B.radius,N.shadowMapSize=B.mapSize,i.directionalShadow[M]=N,i.directionalShadowMap[M]=_,i.directionalShadowMatrix[M]=T.shadow.matrix,A++}i.directional[M]=I,M++}else if(T.isSpotLight){let I=e.get(T);I.position.setFromMatrixPosition(T.matrixWorld),I.color.copy(R).multiplyScalar(W),I.distance=$,I.coneCos=Math.cos(T.angle),I.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),I.decay=T.decay,i.spot[u]=I;let B=T.shadow;if(T.map&&(i.spotLightMap[Z]=T.map,Z++,B.updateMatrices(T),T.castShadow&&v++),i.spotLightMatrix[u]=B.matrix,T.castShadow){let N=t.get(T);N.shadowIntensity=B.intensity,N.shadowBias=B.bias,N.shadowNormalBias=B.normalBias,N.shadowRadius=B.radius,N.shadowMapSize=B.mapSize,i.spotShadow[u]=N,i.spotShadowMap[u]=_,f++}u++}else if(T.isRectAreaLight){let I=e.get(T);I.color.copy(R).multiplyScalar(W),I.halfWidth.set(T.width*.5,0,0),I.halfHeight.set(0,T.height*.5,0),i.rectArea[c]=I,c++}else if(T.isPointLight){let I=e.get(T);if(I.color.copy(T.color).multiplyScalar(T.intensity),I.distance=T.distance,I.decay=T.decay,T.castShadow){let B=T.shadow,N=t.get(T);N.shadowIntensity=B.intensity,N.shadowBias=B.bias,N.shadowNormalBias=B.normalBias,N.shadowRadius=B.radius,N.shadowMapSize=B.mapSize,N.shadowCameraNear=B.camera.near,N.shadowCameraFar=B.camera.far,i.pointShadow[l]=N,i.pointShadowMap[l]=_,i.pointShadowMatrix[l]=T.shadow.matrix,S++}i.point[l]=I,l++}else if(T.isHemisphereLight){let I=e.get(T);I.skyColor.copy(T.color).multiplyScalar(W),I.groundColor.copy(T.groundColor).multiplyScalar(W),i.hemi[p]=I,p++}}c>0&&(C.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=l1.LTC_FLOAT_1,i.rectAreaLTC2=l1.LTC_FLOAT_2):(i.rectAreaLTC1=l1.LTC_HALF_1,i.rectAreaLTC2=l1.LTC_HALF_2)),i.ambient[0]=L,i.ambient[1]=d,i.ambient[2]=s;let m=i.hash;(m.directionalLength!==M||m.pointLength!==l||m.spotLength!==u||m.rectAreaLength!==c||m.hemiLength!==p||m.numDirectionalShadows!==A||m.numPointShadows!==S||m.numSpotShadows!==f||m.numSpotMaps!==Z||m.numLightProbes!==b)&&(i.directional.length=M,i.spot.length=u,i.rectArea.length=c,i.point.length=l,i.hemi.length=p,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=f,i.spotShadowMap.length=f,i.directionalShadowMatrix.length=A,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=f+Z-v,i.spotLightMap.length=Z,i.numSpotLightShadowsWithMaps=v,i.numLightProbes=b,m.directionalLength=M,m.pointLength=l,m.spotLength=u,m.rectAreaLength=c,m.hemiLength=p,m.numDirectionalShadows=A,m.numPointShadows=S,m.numSpotShadows=f,m.numSpotMaps=Z,m.numLightProbes=b,i.version=wo++)}function o(a,L){let d=0,s=0,M=0,l=0,u=0,c=L.matrixWorldInverse;for(let p=0,A=a.length;p<A;p++){let S=a[p];if(S.isDirectionalLight){let f=i.directional[d];f.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),f.direction.sub(r),f.direction.transformDirection(c),d++}else if(S.isSpotLight){let f=i.spot[M];f.position.setFromMatrixPosition(S.matrixWorld),f.position.applyMatrix4(c),f.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),f.direction.sub(r),f.direction.transformDirection(c),M++}else if(S.isRectAreaLight){let f=i.rectArea[l];f.position.setFromMatrixPosition(S.matrixWorld),f.position.applyMatrix4(c),n.identity(),H.copy(S.matrixWorld),H.premultiply(c),n.extractRotation(H),f.halfWidth.set(S.width*.5,0,0),f.halfHeight.set(0,S.height*.5,0),f.halfWidth.applyMatrix4(n),f.halfHeight.applyMatrix4(n),l++}else if(S.isPointLight){let f=i.point[s];f.position.setFromMatrixPosition(S.matrixWorld),f.position.applyMatrix4(c),s++}else if(S.isHemisphereLight){let f=i.hemi[u];f.direction.setFromMatrixPosition(S.matrixWorld),f.direction.transformDirection(c),u++}}}return{setup:V,setupView:o,state:i}}function yt(C){let e=new Oo(C),t=[],i=[],r=[];function H(s){d.camera=s,t.length=0,i.length=0,r.length=0}function n(s){t.push(s)}function V(s){i.push(s)}function o(s){r.push(s)}function a(){e.setup(t)}function L(s){e.setupView(t,s)}let d={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:H,state:d,setupLights:a,setupLightsView:L,pushLight:n,pushShadow:V,pushLightProbeGrid:o}}function Eo(C){let e=new WeakMap;function t(r,H=0){let n=e.get(r),V;return n===void 0?(V=new yt(C),e.set(r,[V])):H>=n.length?(V=new yt(C),n.push(V)):V=n[H],V}function i(){e=new WeakMap}return{get:t,dispose:i}}var Ro=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Po=`uniform sampler2D shadow_pass;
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
}`,ko=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],Io=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],_t=new q1,Z7=new O,o8=new O;function Bo(C,e,t){let i=new h3,r=new x1,H=new x1,n=new o2,V=new w4,o=new T4,a={},L=t.maxTextureSize,d={[W5]:G2,[G2]:W5,[a5]:a5},s=new t5({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new x1},radius:{value:4}},vertexShader:Ro,fragmentShader:Po}),M=s.clone();M.defines.HORIZONTAL_PASS=1;let l=new x2;l.setAttribute("position",new c2(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let u=new g2(l,s),c=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=B0;let p=this.type;this.render=function(v,b,m){if(c.enabled===!1||c.autoUpdate===!1&&c.needsUpdate===!1||v.length===0)return;this.type===ve&&(b1("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=B0);let g=C.getRenderTarget(),w=C.getActiveCubeFace(),T=C.getActiveMipmapLevel(),R=C.state;R.setBlending(O5),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let W=p!==this.type;W&&b.traverse(function($){$.material&&(Array.isArray($.material)?$.material.forEach(_=>_.needsUpdate=!0):$.material.needsUpdate=!0)});for(let $=0,_=v.length;$<_;$++){let I=v[$],B=I.shadow;if(B===void 0){b1("WebGLShadowMap:",I,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;r.copy(B.mapSize);let N=B.getFrameExtents();r.multiply(N),H.copy(B.mapSize),(r.x>L||r.y>L)&&(r.x>L&&(H.x=Math.floor(L/N.x),r.x=H.x*N.x,B.mapSize.x=H.x),r.y>L&&(H.y=Math.floor(L/N.y),r.y=H.y*N.y,B.mapSize.y=H.y));let K=C.state.buffers.depth.getReversed();if(B.camera._reversedDepth=K,B.map===null||W===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===v3){if(I.isPointLight){b1("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new j2(r.x,r.y,{format:f0,type:E5,minFilter:S2,magFilter:S2,generateMipmaps:!1}),B.map.texture.name=I.name+".shadowMap",B.map.depthTexture=new Y5(r.x,r.y,L5),B.map.depthTexture.name=I.name+".shadowMapDepth",B.map.depthTexture.format=w5,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=T2,B.map.depthTexture.magFilter=T2}else I.isPointLight?(B.map=new k9(r.x),B.map.depthTexture=new y4(r.x,S5)):(B.map=new j2(r.x,r.y),B.map.depthTexture=new Y5(r.x,r.y,S5)),B.map.depthTexture.name=I.name+".shadowMap",B.map.depthTexture.format=w5,this.type===B0?(B.map.depthTexture.compareFunction=K?O9:T9,B.map.depthTexture.minFilter=S2,B.map.depthTexture.magFilter=S2):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=T2,B.map.depthTexture.magFilter=T2);B.camera.updateProjectionMatrix()}let C1=B.map.isWebGLCubeRenderTarget?6:1;for(let n1=0;n1<C1;n1++){if(B.map.isWebGLCubeRenderTarget)C.setRenderTarget(B.map,n1),C.clear();else{n1===0&&(C.setRenderTarget(B.map),C.clear());let u1=B.getViewport(n1);n.set(H.x*u1.x,H.y*u1.y,H.x*u1.z,H.y*u1.w),R.viewport(n)}if(I.isPointLight){let u1=B.camera,F1=B.matrix,K1=I.distance||u1.far;K1!==u1.far&&(u1.far=K1,u1.updateProjectionMatrix()),Z7.setFromMatrixPosition(I.matrixWorld),u1.position.copy(Z7),o8.copy(u1.position),o8.add(ko[n1]),u1.up.copy(Io[n1]),u1.lookAt(o8),u1.updateMatrixWorld(),F1.makeTranslation(-Z7.x,-Z7.y,-Z7.z),_t.multiplyMatrices(u1.projectionMatrix,u1.matrixWorldInverse),B._frustum.setFromProjectionMatrix(_t,u1.coordinateSystem,u1.reversedDepth)}else B.updateMatrices(I);i=B.getFrustum(),f(b,m,B.camera,I,this.type)}B.isPointLightShadow!==!0&&this.type===v3&&A(B,m),B.needsUpdate=!1}p=this.type,c.needsUpdate=!1,C.setRenderTarget(g,w,T)};function A(v,b){let m=e.update(u);s.defines.VSM_SAMPLES!==v.blurSamples&&(s.defines.VSM_SAMPLES=v.blurSamples,M.defines.VSM_SAMPLES=v.blurSamples,s.needsUpdate=!0,M.needsUpdate=!0),v.mapPass===null&&(v.mapPass=new j2(r.x,r.y,{format:f0,type:E5})),s.uniforms.shadow_pass.value=v.map.depthTexture,s.uniforms.resolution.value=v.mapSize,s.uniforms.radius.value=v.radius,C.setRenderTarget(v.mapPass),C.clear(),C.renderBufferDirect(b,null,m,s,u,null),M.uniforms.shadow_pass.value=v.mapPass.texture,M.uniforms.resolution.value=v.mapSize,M.uniforms.radius.value=v.radius,C.setRenderTarget(v.map),C.clear(),C.renderBufferDirect(b,null,m,M,u,null)}function S(v,b,m,g){let w=null,T=m.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(T!==void 0)w=T;else if(w=m.isPointLight===!0?o:V,C.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let R=w.uuid,W=b.uuid,$=a[R];$===void 0&&($={},a[R]=$);let _=$[W];_===void 0&&(_=w.clone(),$[W]=_,b.addEventListener("dispose",Z)),w=_}if(w.visible=b.visible,w.wireframe=b.wireframe,g===v3?w.side=b.shadowSide!==null?b.shadowSide:b.side:w.side=b.shadowSide!==null?b.shadowSide:d[b.side],w.alphaMap=b.alphaMap,w.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,w.map=b.map,w.clipShadows=b.clipShadows,w.clippingPlanes=b.clippingPlanes,w.clipIntersection=b.clipIntersection,w.displacementMap=b.displacementMap,w.displacementScale=b.displacementScale,w.displacementBias=b.displacementBias,w.wireframeLinewidth=b.wireframeLinewidth,w.linewidth=b.linewidth,m.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let R=C.properties.get(w);R.light=m}return w}function f(v,b,m,g,w){if(v.visible===!1)return;if(v.layers.test(b.layers)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&w===v3)&&(!v.frustumCulled||i.intersectsObject(v))){v.modelViewMatrix.multiplyMatrices(m.matrixWorldInverse,v.matrixWorld);let W=e.update(v),$=v.material;if(Array.isArray($)){let _=W.groups;for(let I=0,B=_.length;I<B;I++){let N=_[I],K=$[N.materialIndex];if(K&&K.visible){let C1=S(v,K,g,w);v.onBeforeShadow(C,v,b,m,W,C1,N),C.renderBufferDirect(m,null,W,C1,v,N),v.onAfterShadow(C,v,b,m,W,C1,N)}}}else if($.visible){let _=S(v,$,g,w);v.onBeforeShadow(C,v,b,m,W,_,null),C.renderBufferDirect(m,null,W,_,v,null),v.onAfterShadow(C,v,b,m,W,_,null)}}let R=v.children;for(let W=0,$=R.length;W<$;W++)f(R[W],b,m,g,w)}function Z(v){v.target.removeEventListener("dispose",Z);for(let m in a){let g=a[m],w=v.target.uuid;w in g&&(g[w].dispose(),delete g[w])}}}function Fo(C,e){function t(){let E=!1,V1=new o2,J=null,s1=new o2(0,0,0,0);return{setMask:function(p1){J!==p1&&!E&&(C.colorMask(p1,p1,p1,p1),J=p1)},setLocked:function(p1){E=p1},setClear:function(p1,t1,v1,A1,l2){l2===!0&&(p1*=A1,t1*=A1,v1*=A1),V1.set(p1,t1,v1,A1),s1.equals(V1)===!1&&(C.clearColor(p1,t1,v1,A1),s1.copy(V1))},reset:function(){E=!1,J=null,s1.set(-1,0,0,0)}}}function i(){let E=!1,V1=!1,J=null,s1=null,p1=null;return{setReversed:function(t1){if(V1!==t1){let v1=e.get("EXT_clip_control");t1?v1.clipControlEXT(v1.LOWER_LEFT_EXT,v1.ZERO_TO_ONE_EXT):v1.clipControlEXT(v1.LOWER_LEFT_EXT,v1.NEGATIVE_ONE_TO_ONE_EXT),V1=t1;let A1=p1;p1=null,this.setClear(A1)}},getReversed:function(){return V1},setTest:function(t1){t1?i1(C.DEPTH_TEST):T1(C.DEPTH_TEST)},setMask:function(t1){J!==t1&&!E&&(C.depthMask(t1),J=t1)},setFunc:function(t1){if(V1&&(t1=it[t1]),s1!==t1){switch(t1){case d4:C.depthFunc(C.NEVER);break;case c4:C.depthFunc(C.ALWAYS);break;case p4:C.depthFunc(C.LESS);break;case R0:C.depthFunc(C.LEQUAL);break;case u4:C.depthFunc(C.EQUAL);break;case h4:C.depthFunc(C.GEQUAL);break;case m4:C.depthFunc(C.GREATER);break;case A4:C.depthFunc(C.NOTEQUAL);break;default:C.depthFunc(C.LEQUAL)}s1=t1}},setLocked:function(t1){E=t1},setClear:function(t1){p1!==t1&&(p1=t1,V1&&(t1=1-t1),C.clearDepth(t1))},reset:function(){E=!1,J=null,s1=null,p1=null,V1=!1}}}function r(){let E=!1,V1=null,J=null,s1=null,p1=null,t1=null,v1=null,A1=null,l2=null;return{setTest:function(n2){E||(n2?i1(C.STENCIL_TEST):T1(C.STENCIL_TEST))},setMask:function(n2){V1!==n2&&!E&&(C.stencilMask(n2),V1=n2)},setFunc:function(n2,g5,Z5){(J!==n2||s1!==g5||p1!==Z5)&&(C.stencilFunc(n2,g5,Z5),J=n2,s1=g5,p1=Z5)},setOp:function(n2,g5,Z5){(t1!==n2||v1!==g5||A1!==Z5)&&(C.stencilOp(n2,g5,Z5),t1=n2,v1=g5,A1=Z5)},setLocked:function(n2){E=n2},setClear:function(n2){l2!==n2&&(C.clearStencil(n2),l2=n2)},reset:function(){E=!1,V1=null,J=null,s1=null,p1=null,t1=null,v1=null,A1=null,l2=null}}}let H=new t,n=new i,V=new r,o=new WeakMap,a=new WeakMap,L={},d={},s={},M=new WeakMap,l=[],u=null,c=!1,p=null,A=null,S=null,f=null,Z=null,v=null,b=null,m=new R1(0,0,0),g=0,w=!1,T=null,R=null,W=null,$=null,_=null,I=C.getParameter(C.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,N=0,K=C.getParameter(C.VERSION);K.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(K)[1]),B=N>=1):K.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),B=N>=2);let C1=null,n1={},u1=C.getParameter(C.SCISSOR_BOX),F1=C.getParameter(C.VIEWPORT),K1=new o2().fromArray(u1),z1=new o2().fromArray(F1);function Q(E,V1,J,s1){let p1=new Uint8Array(4),t1=C.createTexture();C.bindTexture(E,t1),C.texParameteri(E,C.TEXTURE_MIN_FILTER,C.NEAREST),C.texParameteri(E,C.TEXTURE_MAG_FILTER,C.NEAREST);for(let v1=0;v1<J;v1++)E===C.TEXTURE_3D||E===C.TEXTURE_2D_ARRAY?C.texImage3D(V1,0,C.RGBA,1,1,s1,0,C.RGBA,C.UNSIGNED_BYTE,p1):C.texImage2D(V1+v1,0,C.RGBA,1,1,0,C.RGBA,C.UNSIGNED_BYTE,p1);return t1}let H1={};H1[C.TEXTURE_2D]=Q(C.TEXTURE_2D,C.TEXTURE_2D,1),H1[C.TEXTURE_CUBE_MAP]=Q(C.TEXTURE_CUBE_MAP,C.TEXTURE_CUBE_MAP_POSITIVE_X,6),H1[C.TEXTURE_2D_ARRAY]=Q(C.TEXTURE_2D_ARRAY,C.TEXTURE_2D_ARRAY,1,1),H1[C.TEXTURE_3D]=Q(C.TEXTURE_3D,C.TEXTURE_3D,1,1),H.setClear(0,0,0,1),n.setClear(1),V.setClear(0),i1(C.DEPTH_TEST),n.setFunc(R0),m2(!1),v2(E6),i1(C.CULL_FACE),Y1(O5);function i1(E){L[E]!==!0&&(C.enable(E),L[E]=!0)}function T1(E){L[E]!==!1&&(C.disable(E),L[E]=!1)}function P1(E,V1){return s[E]!==V1?(C.bindFramebuffer(E,V1),s[E]=V1,E===C.DRAW_FRAMEBUFFER&&(s[C.FRAMEBUFFER]=V1),E===C.FRAMEBUFFER&&(s[C.DRAW_FRAMEBUFFER]=V1),!0):!1}function O1(E,V1){let J=l,s1=!1;if(E){J=M.get(V1),J===void 0&&(J=[],M.set(V1,J));let p1=E.textures;if(J.length!==p1.length||J[0]!==C.COLOR_ATTACHMENT0){for(let t1=0,v1=p1.length;t1<v1;t1++)J[t1]=C.COLOR_ATTACHMENT0+t1;J.length=p1.length,s1=!0}}else J[0]!==C.BACK&&(J[0]=C.BACK,s1=!0);s1&&C.drawBuffers(J)}function p2(E){return u!==E?(C.useProgram(E),u=E,!0):!1}let G1={[L0]:C.FUNC_ADD,[ge]:C.FUNC_SUBTRACT,[Ze]:C.FUNC_REVERSE_SUBTRACT};G1[ye]=C.MIN,G1[_e]=C.MAX;let C2={[be]:C.ZERO,[we]:C.ONE,[Te]:C.SRC_COLOR,[M4]:C.SRC_ALPHA,[Ie]:C.SRC_ALPHA_SATURATE,[Pe]:C.DST_COLOR,[Ee]:C.DST_ALPHA,[Oe]:C.ONE_MINUS_SRC_COLOR,[l4]:C.ONE_MINUS_SRC_ALPHA,[ke]:C.ONE_MINUS_DST_COLOR,[Re]:C.ONE_MINUS_DST_ALPHA,[Be]:C.CONSTANT_COLOR,[Fe]:C.ONE_MINUS_CONSTANT_COLOR,[De]:C.CONSTANT_ALPHA,[Ne]:C.ONE_MINUS_CONSTANT_ALPHA};function Y1(E,V1,J,s1,p1,t1,v1,A1,l2,n2){if(E===O5){c===!0&&(T1(C.BLEND),c=!1);return}if(c===!1&&(i1(C.BLEND),c=!0),E!==Se){if(E!==p||n2!==w){if((A!==L0||Z!==L0)&&(C.blendEquation(C.FUNC_ADD),A=L0,Z=L0),n2)switch(E){case $5:C.blendFuncSeparate(C.ONE,C.ONE_MINUS_SRC_ALPHA,C.ONE,C.ONE_MINUS_SRC_ALPHA);break;case S3:C.blendFunc(C.ONE,C.ONE);break;case R6:C.blendFuncSeparate(C.ZERO,C.ONE_MINUS_SRC_COLOR,C.ZERO,C.ONE);break;case P6:C.blendFuncSeparate(C.DST_COLOR,C.ONE_MINUS_SRC_ALPHA,C.ZERO,C.ONE);break;default:w1("WebGLState: Invalid blending: ",E);break}else switch(E){case $5:C.blendFuncSeparate(C.SRC_ALPHA,C.ONE_MINUS_SRC_ALPHA,C.ONE,C.ONE_MINUS_SRC_ALPHA);break;case S3:C.blendFuncSeparate(C.SRC_ALPHA,C.ONE,C.ONE,C.ONE);break;case R6:w1("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case P6:w1("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:w1("WebGLState: Invalid blending: ",E);break}S=null,f=null,v=null,b=null,m.set(0,0,0),g=0,p=E,w=n2}return}p1=p1||V1,t1=t1||J,v1=v1||s1,(V1!==A||p1!==Z)&&(C.blendEquationSeparate(G1[V1],G1[p1]),A=V1,Z=p1),(J!==S||s1!==f||t1!==v||v1!==b)&&(C.blendFuncSeparate(C2[J],C2[s1],C2[t1],C2[v1]),S=J,f=s1,v=t1,b=v1),(A1.equals(m)===!1||l2!==g)&&(C.blendColor(A1.r,A1.g,A1.b,l2),m.copy(A1),g=l2),p=E,w=!1}function $1(E,V1){E.side===a5?T1(C.CULL_FACE):i1(C.CULL_FACE);let J=E.side===G2;V1&&(J=!J),m2(J),E.blending===$5&&E.transparent===!1?Y1(O5):Y1(E.blending,E.blendEquation,E.blendSrc,E.blendDst,E.blendEquationAlpha,E.blendSrcAlpha,E.blendDstAlpha,E.blendColor,E.blendAlpha,E.premultipliedAlpha),n.setFunc(E.depthFunc),n.setTest(E.depthTest),n.setMask(E.depthWrite),H.setMask(E.colorWrite);let s1=E.stencilWrite;V.setTest(s1),s1&&(V.setMask(E.stencilWriteMask),V.setFunc(E.stencilFunc,E.stencilRef,E.stencilFuncMask),V.setOp(E.stencilFail,E.stencilZFail,E.stencilZPass)),R2(E.polygonOffset,E.polygonOffsetFactor,E.polygonOffsetUnits),E.alphaToCoverage===!0?i1(C.SAMPLE_ALPHA_TO_COVERAGE):T1(C.SAMPLE_ALPHA_TO_COVERAGE)}function m2(E){T!==E&&(E?C.frontFace(C.CW):C.frontFace(C.CCW),T=E)}function v2(E){E!==fe?(i1(C.CULL_FACE),E!==R&&(E===E6?C.cullFace(C.BACK):E===xe?C.cullFace(C.FRONT):C.cullFace(C.FRONT_AND_BACK))):T1(C.CULL_FACE),R=E}function b2(E){E!==W&&(B&&C.lineWidth(E),W=E)}function R2(E,V1,J){E?(i1(C.POLYGON_OFFSET_FILL),($!==V1||_!==J)&&($=V1,_=J,n.getReversed()&&(V1=-V1),C.polygonOffset(V1,J))):T1(C.POLYGON_OFFSET_FILL)}function M2(E){E?i1(C.SCISSOR_TEST):T1(C.SCISSOR_TEST)}function A2(E){E===void 0&&(E=C.TEXTURE0+I-1),C1!==E&&(C.activeTexture(E),C1=E)}function P(E,V1,J){J===void 0&&(C1===null?J=C.TEXTURE0+I-1:J=C1);let s1=n1[J];s1===void 0&&(s1={type:void 0,texture:void 0},n1[J]=s1),(s1.type!==E||s1.texture!==V1)&&(C1!==J&&(C.activeTexture(J),C1=J),C.bindTexture(E,V1||H1[E]),s1.type=E,s1.texture=V1)}function W2(){let E=n1[C1];E!==void 0&&E.type!==void 0&&(C.bindTexture(E.type,null),E.type=void 0,E.texture=void 0)}function j1(){try{C.compressedTexImage2D(...arguments)}catch(E){w1("WebGLState:",E)}}function y(){try{C.compressedTexImage3D(...arguments)}catch(E){w1("WebGLState:",E)}}function h(){try{C.texSubImage2D(...arguments)}catch(E){w1("WebGLState:",E)}}function F(){try{C.texSubImage3D(...arguments)}catch(E){w1("WebGLState:",E)}}function z(){try{C.compressedTexSubImage2D(...arguments)}catch(E){w1("WebGLState:",E)}}function X(){try{C.compressedTexSubImage3D(...arguments)}catch(E){w1("WebGLState:",E)}}function r1(){try{C.texStorage2D(...arguments)}catch(E){w1("WebGLState:",E)}}function o1(){try{C.texStorage3D(...arguments)}catch(E){w1("WebGLState:",E)}}function q(){try{C.texImage2D(...arguments)}catch(E){w1("WebGLState:",E)}}function j(){try{C.texImage3D(...arguments)}catch(E){w1("WebGLState:",E)}}function a1(E){return d[E]!==void 0?d[E]:C.getParameter(E)}function S1(E,V1){d[E]!==V1&&(C.pixelStorei(E,V1),d[E]=V1)}function M1(E){K1.equals(E)===!1&&(C.scissor(E.x,E.y,E.z,E.w),K1.copy(E))}function L1(E){z1.equals(E)===!1&&(C.viewport(E.x,E.y,E.z,E.w),z1.copy(E))}function _1(E,V1){let J=a.get(V1);J===void 0&&(J=new WeakMap,a.set(V1,J));let s1=J.get(E);s1===void 0&&(s1=C.getUniformBlockIndex(V1,E.name),J.set(E,s1))}function E1(E,V1){let s1=a.get(V1).get(E);o.get(V1)!==s1&&(C.uniformBlockBinding(V1,s1,E.__bindingPointIndex),o.set(V1,s1))}function I1(){C.disable(C.BLEND),C.disable(C.CULL_FACE),C.disable(C.DEPTH_TEST),C.disable(C.POLYGON_OFFSET_FILL),C.disable(C.SCISSOR_TEST),C.disable(C.STENCIL_TEST),C.disable(C.SAMPLE_ALPHA_TO_COVERAGE),C.blendEquation(C.FUNC_ADD),C.blendFunc(C.ONE,C.ZERO),C.blendFuncSeparate(C.ONE,C.ZERO,C.ONE,C.ZERO),C.blendColor(0,0,0,0),C.colorMask(!0,!0,!0,!0),C.clearColor(0,0,0,0),C.depthMask(!0),C.depthFunc(C.LESS),n.setReversed(!1),C.clearDepth(1),C.stencilMask(4294967295),C.stencilFunc(C.ALWAYS,0,4294967295),C.stencilOp(C.KEEP,C.KEEP,C.KEEP),C.clearStencil(0),C.cullFace(C.BACK),C.frontFace(C.CCW),C.polygonOffset(0,0),C.activeTexture(C.TEXTURE0),C.bindFramebuffer(C.FRAMEBUFFER,null),C.bindFramebuffer(C.DRAW_FRAMEBUFFER,null),C.bindFramebuffer(C.READ_FRAMEBUFFER,null),C.useProgram(null),C.lineWidth(1),C.scissor(0,0,C.canvas.width,C.canvas.height),C.viewport(0,0,C.canvas.width,C.canvas.height),C.pixelStorei(C.PACK_ALIGNMENT,4),C.pixelStorei(C.UNPACK_ALIGNMENT,4),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,!1),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),C.pixelStorei(C.UNPACK_COLORSPACE_CONVERSION_WEBGL,C.BROWSER_DEFAULT_WEBGL),C.pixelStorei(C.PACK_ROW_LENGTH,0),C.pixelStorei(C.PACK_SKIP_PIXELS,0),C.pixelStorei(C.PACK_SKIP_ROWS,0),C.pixelStorei(C.UNPACK_ROW_LENGTH,0),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,0),C.pixelStorei(C.UNPACK_SKIP_PIXELS,0),C.pixelStorei(C.UNPACK_SKIP_ROWS,0),C.pixelStorei(C.UNPACK_SKIP_IMAGES,0),L={},d={},C1=null,n1={},s={},M=new WeakMap,l=[],u=null,c=!1,p=null,A=null,S=null,f=null,Z=null,v=null,b=null,m=new R1(0,0,0),g=0,w=!1,T=null,R=null,W=null,$=null,_=null,K1.set(0,0,C.canvas.width,C.canvas.height),z1.set(0,0,C.canvas.width,C.canvas.height),H.reset(),n.reset(),V.reset()}return{buffers:{color:H,depth:n,stencil:V},enable:i1,disable:T1,bindFramebuffer:P1,drawBuffers:O1,useProgram:p2,setBlending:Y1,setMaterial:$1,setFlipSided:m2,setCullFace:v2,setLineWidth:b2,setPolygonOffset:R2,setScissorTest:M2,activeTexture:A2,bindTexture:P,unbindTexture:W2,compressedTexImage2D:j1,compressedTexImage3D:y,texImage2D:q,texImage3D:j,pixelStorei:S1,getParameter:a1,updateUBOMapping:_1,uniformBlockBinding:E1,texStorage2D:r1,texStorage3D:o1,texSubImage2D:h,texSubImage3D:F,compressedTexSubImage2D:z,compressedTexSubImage3D:X,scissor:M1,viewport:L1,reset:I1}}function Do(C,e,t,i,r,H,n){let V=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),a=new x1,L=new WeakMap,d=new Set,s,M=new WeakMap,l=!1;try{l=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function u(y,h){return l?new OffscreenCanvas(y,h):q3("canvas")}function c(y,h,F){let z=1,X=j1(y);if((X.width>F||X.height>F)&&(z=F/Math.max(X.width,X.height)),z<1)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap||typeof VideoFrame<"u"&&y instanceof VideoFrame){let r1=Math.floor(z*X.width),o1=Math.floor(z*X.height);s===void 0&&(s=u(r1,o1));let q=h?u(r1,o1):s;return q.width=r1,q.height=o1,q.getContext("2d").drawImage(y,0,0,r1,o1),b1("WebGLRenderer: Texture has been resized from ("+X.width+"x"+X.height+") to ("+r1+"x"+o1+")."),q}else return"data"in y&&b1("WebGLRenderer: Image in DataTexture is too big ("+X.width+"x"+X.height+")."),y;return y}function p(y){return y.generateMipmaps}function A(y){C.generateMipmap(y)}function S(y){return y.isWebGLCubeRenderTarget?C.TEXTURE_CUBE_MAP:y.isWebGL3DRenderTarget?C.TEXTURE_3D:y.isWebGLArrayRenderTarget||y.isCompressedArrayTexture?C.TEXTURE_2D_ARRAY:C.TEXTURE_2D}function f(y,h,F,z,X,r1=!1){if(y!==null){if(C[y]!==void 0)return C[y];b1("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let o1;z&&(o1=e.get("EXT_texture_norm16"),o1||b1("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=h;if(h===C.RED&&(F===C.FLOAT&&(q=C.R32F),F===C.HALF_FLOAT&&(q=C.R16F),F===C.UNSIGNED_BYTE&&(q=C.R8),F===C.UNSIGNED_SHORT&&o1&&(q=o1.R16_EXT),F===C.SHORT&&o1&&(q=o1.R16_SNORM_EXT)),h===C.RED_INTEGER&&(F===C.UNSIGNED_BYTE&&(q=C.R8UI),F===C.UNSIGNED_SHORT&&(q=C.R16UI),F===C.UNSIGNED_INT&&(q=C.R32UI),F===C.BYTE&&(q=C.R8I),F===C.SHORT&&(q=C.R16I),F===C.INT&&(q=C.R32I)),h===C.RG&&(F===C.FLOAT&&(q=C.RG32F),F===C.HALF_FLOAT&&(q=C.RG16F),F===C.UNSIGNED_BYTE&&(q=C.RG8),F===C.UNSIGNED_SHORT&&o1&&(q=o1.RG16_EXT),F===C.SHORT&&o1&&(q=o1.RG16_SNORM_EXT)),h===C.RG_INTEGER&&(F===C.UNSIGNED_BYTE&&(q=C.RG8UI),F===C.UNSIGNED_SHORT&&(q=C.RG16UI),F===C.UNSIGNED_INT&&(q=C.RG32UI),F===C.BYTE&&(q=C.RG8I),F===C.SHORT&&(q=C.RG16I),F===C.INT&&(q=C.RG32I)),h===C.RGB_INTEGER&&(F===C.UNSIGNED_BYTE&&(q=C.RGB8UI),F===C.UNSIGNED_SHORT&&(q=C.RGB16UI),F===C.UNSIGNED_INT&&(q=C.RGB32UI),F===C.BYTE&&(q=C.RGB8I),F===C.SHORT&&(q=C.RGB16I),F===C.INT&&(q=C.RGB32I)),h===C.RGBA_INTEGER&&(F===C.UNSIGNED_BYTE&&(q=C.RGBA8UI),F===C.UNSIGNED_SHORT&&(q=C.RGBA16UI),F===C.UNSIGNED_INT&&(q=C.RGBA32UI),F===C.BYTE&&(q=C.RGBA8I),F===C.SHORT&&(q=C.RGBA16I),F===C.INT&&(q=C.RGBA32I)),h===C.RGB&&(F===C.UNSIGNED_SHORT&&o1&&(q=o1.RGB16_EXT),F===C.SHORT&&o1&&(q=o1.RGB16_SNORM_EXT),F===C.UNSIGNED_INT_5_9_9_9_REV&&(q=C.RGB9_E5),F===C.UNSIGNED_INT_10F_11F_11F_REV&&(q=C.R11F_G11F_B10F)),h===C.RGBA){let j=r1?X3:W1.getTransfer(X);F===C.FLOAT&&(q=C.RGBA32F),F===C.HALF_FLOAT&&(q=C.RGBA16F),F===C.UNSIGNED_BYTE&&(q=j===Q1?C.SRGB8_ALPHA8:C.RGBA8),F===C.UNSIGNED_SHORT&&o1&&(q=o1.RGBA16_EXT),F===C.SHORT&&o1&&(q=o1.RGBA16_SNORM_EXT),F===C.UNSIGNED_SHORT_4_4_4_4&&(q=C.RGBA4),F===C.UNSIGNED_SHORT_5_5_5_1&&(q=C.RGB5_A1)}return(q===C.R16F||q===C.R32F||q===C.RG16F||q===C.RG32F||q===C.RGBA16F||q===C.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function Z(y,h){let F;return y?h===null||h===S5||h===Z3?F=C.DEPTH24_STENCIL8:h===L5?F=C.DEPTH32F_STENCIL8:h===g3&&(F=C.DEPTH24_STENCIL8,b1("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):h===null||h===S5||h===Z3?F=C.DEPTH_COMPONENT24:h===L5?F=C.DEPTH_COMPONENT32F:h===g3&&(F=C.DEPTH_COMPONENT16),F}function v(y,h){return p(y)===!0||y.isFramebufferTexture&&y.minFilter!==T2&&y.minFilter!==S2?Math.log2(Math.max(h.width,h.height))+1:y.mipmaps!==void 0&&y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?h.mipmaps.length:1}function b(y){let h=y.target;h.removeEventListener("dispose",b),g(h),h.isVideoTexture&&L.delete(h),h.isHTMLTexture&&d.delete(h)}function m(y){let h=y.target;h.removeEventListener("dispose",m),T(h)}function g(y){let h=i.get(y);if(h.__webglInit===void 0)return;let F=y.source,z=M.get(F);if(z){let X=z[h.__cacheKey];X.usedTimes--,X.usedTimes===0&&w(y),Object.keys(z).length===0&&M.delete(F)}i.remove(y)}function w(y){let h=i.get(y);C.deleteTexture(h.__webglTexture);let F=y.source,z=M.get(F);delete z[h.__cacheKey],n.memory.textures--}function T(y){let h=i.get(y);if(y.depthTexture&&(y.depthTexture.dispose(),i.remove(y.depthTexture)),y.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(h.__webglFramebuffer[z]))for(let X=0;X<h.__webglFramebuffer[z].length;X++)C.deleteFramebuffer(h.__webglFramebuffer[z][X]);else C.deleteFramebuffer(h.__webglFramebuffer[z]);h.__webglDepthbuffer&&C.deleteRenderbuffer(h.__webglDepthbuffer[z])}else{if(Array.isArray(h.__webglFramebuffer))for(let z=0;z<h.__webglFramebuffer.length;z++)C.deleteFramebuffer(h.__webglFramebuffer[z]);else C.deleteFramebuffer(h.__webglFramebuffer);if(h.__webglDepthbuffer&&C.deleteRenderbuffer(h.__webglDepthbuffer),h.__webglMultisampledFramebuffer&&C.deleteFramebuffer(h.__webglMultisampledFramebuffer),h.__webglColorRenderbuffer)for(let z=0;z<h.__webglColorRenderbuffer.length;z++)h.__webglColorRenderbuffer[z]&&C.deleteRenderbuffer(h.__webglColorRenderbuffer[z]);h.__webglDepthRenderbuffer&&C.deleteRenderbuffer(h.__webglDepthRenderbuffer)}let F=y.textures;for(let z=0,X=F.length;z<X;z++){let r1=i.get(F[z]);r1.__webglTexture&&(C.deleteTexture(r1.__webglTexture),n.memory.textures--),i.remove(F[z])}i.remove(y)}let R=0;function W(){R=0}function $(){return R}function _(y){R=y}function I(){let y=R;return y>=r.maxTextures&&b1("WebGLTextures: Trying to use "+y+" texture units while this GPU supports only "+r.maxTextures),R+=1,y}function B(y){let h=[];return h.push(y.wrapS),h.push(y.wrapT),h.push(y.wrapR||0),h.push(y.magFilter),h.push(y.minFilter),h.push(y.anisotropy),h.push(y.internalFormat),h.push(y.format),h.push(y.type),h.push(y.generateMipmaps),h.push(y.premultiplyAlpha),h.push(y.flipY),h.push(y.unpackAlignment),h.push(y.colorSpace),h.join()}function N(y,h){let F=i.get(y);if(y.isVideoTexture&&P(y),y.isRenderTargetTexture===!1&&y.isExternalTexture!==!0&&y.version>0&&F.__version!==y.version){let z=y.image;if(z===null)b1("WebGLRenderer: Texture marked for update but no image data found.");else if(z.complete===!1)b1("WebGLRenderer: Texture marked for update but image is incomplete");else{T1(F,y,h);return}}else y.isExternalTexture&&(F.__webglTexture=y.sourceTexture?y.sourceTexture:null);t.bindTexture(C.TEXTURE_2D,F.__webglTexture,C.TEXTURE0+h)}function K(y,h){let F=i.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&F.__version!==y.version){T1(F,y,h);return}else y.isExternalTexture&&(F.__webglTexture=y.sourceTexture?y.sourceTexture:null);t.bindTexture(C.TEXTURE_2D_ARRAY,F.__webglTexture,C.TEXTURE0+h)}function C1(y,h){let F=i.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&F.__version!==y.version){T1(F,y,h);return}t.bindTexture(C.TEXTURE_3D,F.__webglTexture,C.TEXTURE0+h)}function n1(y,h){let F=i.get(y);if(y.isCubeDepthTexture!==!0&&y.version>0&&F.__version!==y.version){P1(F,y,h);return}t.bindTexture(C.TEXTURE_CUBE_MAP,F.__webglTexture,C.TEXTURE0+h)}let u1={[o3]:C.REPEAT,[b5]:C.CLAMP_TO_EDGE,[f4]:C.MIRRORED_REPEAT},F1={[T2]:C.NEAREST,[Ge]:C.NEAREST_MIPMAP_NEAREST,[h7]:C.NEAREST_MIPMAP_LINEAR,[S2]:C.LINEAR,[$4]:C.LINEAR_MIPMAP_NEAREST,[m0]:C.LINEAR_MIPMAP_LINEAR},K1={[Xe]:C.NEVER,[Je]:C.ALWAYS,[qe]:C.LESS,[T9]:C.LEQUAL,[Ye]:C.EQUAL,[O9]:C.GEQUAL,[Ke]:C.GREATER,[Qe]:C.NOTEQUAL};function z1(y,h){if(h.type===L5&&e.has("OES_texture_float_linear")===!1&&(h.magFilter===S2||h.magFilter===$4||h.magFilter===h7||h.magFilter===m0||h.minFilter===S2||h.minFilter===$4||h.minFilter===h7||h.minFilter===m0)&&b1("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),C.texParameteri(y,C.TEXTURE_WRAP_S,u1[h.wrapS]),C.texParameteri(y,C.TEXTURE_WRAP_T,u1[h.wrapT]),(y===C.TEXTURE_3D||y===C.TEXTURE_2D_ARRAY)&&C.texParameteri(y,C.TEXTURE_WRAP_R,u1[h.wrapR]),C.texParameteri(y,C.TEXTURE_MAG_FILTER,F1[h.magFilter]),C.texParameteri(y,C.TEXTURE_MIN_FILTER,F1[h.minFilter]),h.compareFunction&&(C.texParameteri(y,C.TEXTURE_COMPARE_MODE,C.COMPARE_REF_TO_TEXTURE),C.texParameteri(y,C.TEXTURE_COMPARE_FUNC,K1[h.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(h.magFilter===T2||h.minFilter!==h7&&h.minFilter!==m0||h.type===L5&&e.has("OES_texture_float_linear")===!1)return;if(h.anisotropy>1||i.get(h).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");C.texParameterf(y,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(h.anisotropy,r.getMaxAnisotropy())),i.get(h).__currentAnisotropy=h.anisotropy}}}function Q(y,h){let F=!1;y.__webglInit===void 0&&(y.__webglInit=!0,h.addEventListener("dispose",b));let z=h.source,X=M.get(z);X===void 0&&(X={},M.set(z,X));let r1=B(h);if(r1!==y.__cacheKey){X[r1]===void 0&&(X[r1]={texture:C.createTexture(),usedTimes:0},n.memory.textures++,F=!0),X[r1].usedTimes++;let o1=X[y.__cacheKey];o1!==void 0&&(X[y.__cacheKey].usedTimes--,o1.usedTimes===0&&w(h)),y.__cacheKey=r1,y.__webglTexture=X[r1].texture}return F}function H1(y,h,F){return Math.floor(Math.floor(y/F)/h)}function i1(y,h,F,z){let r1=y.updateRanges;if(r1.length===0)t.texSubImage2D(C.TEXTURE_2D,0,0,0,h.width,h.height,F,z,h.data);else{r1.sort((S1,M1)=>S1.start-M1.start);let o1=0;for(let S1=1;S1<r1.length;S1++){let M1=r1[o1],L1=r1[S1],_1=M1.start+M1.count,E1=H1(L1.start,h.width,4),I1=H1(M1.start,h.width,4);L1.start<=_1+1&&E1===I1&&H1(L1.start+L1.count-1,h.width,4)===E1?M1.count=Math.max(M1.count,L1.start+L1.count-M1.start):(++o1,r1[o1]=L1)}r1.length=o1+1;let q=t.getParameter(C.UNPACK_ROW_LENGTH),j=t.getParameter(C.UNPACK_SKIP_PIXELS),a1=t.getParameter(C.UNPACK_SKIP_ROWS);t.pixelStorei(C.UNPACK_ROW_LENGTH,h.width);for(let S1=0,M1=r1.length;S1<M1;S1++){let L1=r1[S1],_1=Math.floor(L1.start/4),E1=Math.ceil(L1.count/4),I1=_1%h.width,E=Math.floor(_1/h.width),V1=E1,J=1;t.pixelStorei(C.UNPACK_SKIP_PIXELS,I1),t.pixelStorei(C.UNPACK_SKIP_ROWS,E),t.texSubImage2D(C.TEXTURE_2D,0,I1,E,V1,J,F,z,h.data)}y.clearUpdateRanges(),t.pixelStorei(C.UNPACK_ROW_LENGTH,q),t.pixelStorei(C.UNPACK_SKIP_PIXELS,j),t.pixelStorei(C.UNPACK_SKIP_ROWS,a1)}}function T1(y,h,F){let z=C.TEXTURE_2D;(h.isDataArrayTexture||h.isCompressedArrayTexture)&&(z=C.TEXTURE_2D_ARRAY),h.isData3DTexture&&(z=C.TEXTURE_3D);let X=Q(y,h),r1=h.source;t.bindTexture(z,y.__webglTexture,C.TEXTURE0+F);let o1=i.get(r1);if(r1.version!==o1.__version||X===!0){if(t.activeTexture(C.TEXTURE0+F),(typeof ImageBitmap<"u"&&h.image instanceof ImageBitmap)===!1){let J=W1.getPrimaries(W1.workingColorSpace),s1=h.colorSpace===K5?null:W1.getPrimaries(h.colorSpace),p1=h.colorSpace===K5||J===s1?C.NONE:C.BROWSER_DEFAULT_WEBGL;t.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,h.flipY),t.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,h.premultiplyAlpha),t.pixelStorei(C.UNPACK_COLORSPACE_CONVERSION_WEBGL,p1)}t.pixelStorei(C.UNPACK_ALIGNMENT,h.unpackAlignment);let j=c(h.image,!1,r.maxTextureSize);j=W2(h,j);let a1=H.convert(h.format,h.colorSpace),S1=H.convert(h.type),M1=f(h.internalFormat,a1,S1,h.normalized,h.colorSpace,h.isVideoTexture);z1(z,h);let L1,_1=h.mipmaps,E1=h.isVideoTexture!==!0,I1=o1.__version===void 0||X===!0,E=r1.dataReady,V1=v(h,j);if(h.isDepthTexture)M1=Z(h.format===A0,h.type),I1&&(E1?t.texStorage2D(C.TEXTURE_2D,1,M1,j.width,j.height):t.texImage2D(C.TEXTURE_2D,0,M1,j.width,j.height,0,a1,S1,null));else if(h.isDataTexture)if(_1.length>0){E1&&I1&&t.texStorage2D(C.TEXTURE_2D,V1,M1,_1[0].width,_1[0].height);for(let J=0,s1=_1.length;J<s1;J++)L1=_1[J],E1?E&&t.texSubImage2D(C.TEXTURE_2D,J,0,0,L1.width,L1.height,a1,S1,L1.data):t.texImage2D(C.TEXTURE_2D,J,M1,L1.width,L1.height,0,a1,S1,L1.data);h.generateMipmaps=!1}else E1?(I1&&t.texStorage2D(C.TEXTURE_2D,V1,M1,j.width,j.height),E&&i1(h,j,a1,S1)):t.texImage2D(C.TEXTURE_2D,0,M1,j.width,j.height,0,a1,S1,j.data);else if(h.isCompressedTexture)if(h.isCompressedArrayTexture){E1&&I1&&t.texStorage3D(C.TEXTURE_2D_ARRAY,V1,M1,_1[0].width,_1[0].height,j.depth);for(let J=0,s1=_1.length;J<s1;J++)if(L1=_1[J],h.format!==s5)if(a1!==null)if(E1){if(E)if(h.layerUpdates.size>0){let p1=i8(L1.width,L1.height,h.format,h.type);for(let t1 of h.layerUpdates){let v1=L1.data.subarray(t1*p1/L1.data.BYTES_PER_ELEMENT,(t1+1)*p1/L1.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(C.TEXTURE_2D_ARRAY,J,0,0,t1,L1.width,L1.height,1,a1,v1)}h.clearLayerUpdates()}else t.compressedTexSubImage3D(C.TEXTURE_2D_ARRAY,J,0,0,0,L1.width,L1.height,j.depth,a1,L1.data)}else t.compressedTexImage3D(C.TEXTURE_2D_ARRAY,J,M1,L1.width,L1.height,j.depth,0,L1.data,0,0);else b1("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else E1?E&&t.texSubImage3D(C.TEXTURE_2D_ARRAY,J,0,0,0,L1.width,L1.height,j.depth,a1,S1,L1.data):t.texImage3D(C.TEXTURE_2D_ARRAY,J,M1,L1.width,L1.height,j.depth,0,a1,S1,L1.data)}else{E1&&I1&&t.texStorage2D(C.TEXTURE_2D,V1,M1,_1[0].width,_1[0].height);for(let J=0,s1=_1.length;J<s1;J++)L1=_1[J],h.format!==s5?a1!==null?E1?E&&t.compressedTexSubImage2D(C.TEXTURE_2D,J,0,0,L1.width,L1.height,a1,L1.data):t.compressedTexImage2D(C.TEXTURE_2D,J,M1,L1.width,L1.height,0,L1.data):b1("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):E1?E&&t.texSubImage2D(C.TEXTURE_2D,J,0,0,L1.width,L1.height,a1,S1,L1.data):t.texImage2D(C.TEXTURE_2D,J,M1,L1.width,L1.height,0,a1,S1,L1.data)}else if(h.isDataArrayTexture)if(E1){if(I1&&t.texStorage3D(C.TEXTURE_2D_ARRAY,V1,M1,j.width,j.height,j.depth),E)if(h.layerUpdates.size>0){let J=i8(j.width,j.height,h.format,h.type);for(let s1 of h.layerUpdates){let p1=j.data.subarray(s1*J/j.data.BYTES_PER_ELEMENT,(s1+1)*J/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(C.TEXTURE_2D_ARRAY,0,0,0,s1,j.width,j.height,1,a1,S1,p1)}h.clearLayerUpdates()}else t.texSubImage3D(C.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,a1,S1,j.data)}else t.texImage3D(C.TEXTURE_2D_ARRAY,0,M1,j.width,j.height,j.depth,0,a1,S1,j.data);else if(h.isData3DTexture)E1?(I1&&t.texStorage3D(C.TEXTURE_3D,V1,M1,j.width,j.height,j.depth),E&&t.texSubImage3D(C.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,a1,S1,j.data)):t.texImage3D(C.TEXTURE_3D,0,M1,j.width,j.height,j.depth,0,a1,S1,j.data);else if(h.isFramebufferTexture){if(I1)if(E1)t.texStorage2D(C.TEXTURE_2D,V1,M1,j.width,j.height);else{let J=j.width,s1=j.height;for(let p1=0;p1<V1;p1++)t.texImage2D(C.TEXTURE_2D,p1,M1,J,s1,0,a1,S1,null),J>>=1,s1>>=1}}else if(h.isHTMLTexture){if("texElementImage2D"in C){let J=C.canvas;if(J.hasAttribute("layoutsubtree")||J.setAttribute("layoutsubtree","true"),j.parentNode!==J){J.appendChild(j),d.add(h),J.onpaint=s1=>{let p1=s1.changedElements;for(let t1 of d)p1.includes(t1.image)&&(t1.needsUpdate=!0)},J.requestPaint();return}if(C.texElementImage2D.length===3)C.texElementImage2D(C.TEXTURE_2D,C.RGBA8,j);else{let p1=C.RGBA,t1=C.RGBA,v1=C.UNSIGNED_BYTE;C.texElementImage2D(C.TEXTURE_2D,0,p1,t1,v1,j)}C.texParameteri(C.TEXTURE_2D,C.TEXTURE_MIN_FILTER,C.LINEAR),C.texParameteri(C.TEXTURE_2D,C.TEXTURE_WRAP_S,C.CLAMP_TO_EDGE),C.texParameteri(C.TEXTURE_2D,C.TEXTURE_WRAP_T,C.CLAMP_TO_EDGE)}}else if(_1.length>0){if(E1&&I1){let J=j1(_1[0]);t.texStorage2D(C.TEXTURE_2D,V1,M1,J.width,J.height)}for(let J=0,s1=_1.length;J<s1;J++)L1=_1[J],E1?E&&t.texSubImage2D(C.TEXTURE_2D,J,0,0,a1,S1,L1):t.texImage2D(C.TEXTURE_2D,J,M1,a1,S1,L1);h.generateMipmaps=!1}else if(E1){if(I1){let J=j1(j);t.texStorage2D(C.TEXTURE_2D,V1,M1,J.width,J.height)}E&&t.texSubImage2D(C.TEXTURE_2D,0,0,0,a1,S1,j)}else t.texImage2D(C.TEXTURE_2D,0,M1,a1,S1,j);p(h)&&A(z),o1.__version=r1.version,h.onUpdate&&h.onUpdate(h)}y.__version=h.version}function P1(y,h,F){if(h.image.length!==6)return;let z=Q(y,h),X=h.source;t.bindTexture(C.TEXTURE_CUBE_MAP,y.__webglTexture,C.TEXTURE0+F);let r1=i.get(X);if(X.version!==r1.__version||z===!0){t.activeTexture(C.TEXTURE0+F);let o1=W1.getPrimaries(W1.workingColorSpace),q=h.colorSpace===K5?null:W1.getPrimaries(h.colorSpace),j=h.colorSpace===K5||o1===q?C.NONE:C.BROWSER_DEFAULT_WEBGL;t.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,h.flipY),t.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,h.premultiplyAlpha),t.pixelStorei(C.UNPACK_ALIGNMENT,h.unpackAlignment),t.pixelStorei(C.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let a1=h.isCompressedTexture||h.image[0].isCompressedTexture,S1=h.image[0]&&h.image[0].isDataTexture,M1=[];for(let t1=0;t1<6;t1++)!a1&&!S1?M1[t1]=c(h.image[t1],!0,r.maxCubemapSize):M1[t1]=S1?h.image[t1].image:h.image[t1],M1[t1]=W2(h,M1[t1]);let L1=M1[0],_1=H.convert(h.format,h.colorSpace),E1=H.convert(h.type),I1=f(h.internalFormat,_1,E1,h.normalized,h.colorSpace),E=h.isVideoTexture!==!0,V1=r1.__version===void 0||z===!0,J=X.dataReady,s1=v(h,L1);z1(C.TEXTURE_CUBE_MAP,h);let p1;if(a1){E&&V1&&t.texStorage2D(C.TEXTURE_CUBE_MAP,s1,I1,L1.width,L1.height);for(let t1=0;t1<6;t1++){p1=M1[t1].mipmaps;for(let v1=0;v1<p1.length;v1++){let A1=p1[v1];h.format!==s5?_1!==null?E?J&&t.compressedTexSubImage2D(C.TEXTURE_CUBE_MAP_POSITIVE_X+t1,v1,0,0,A1.width,A1.height,_1,A1.data):t.compressedTexImage2D(C.TEXTURE_CUBE_MAP_POSITIVE_X+t1,v1,I1,A1.width,A1.height,0,A1.data):b1("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):E?J&&t.texSubImage2D(C.TEXTURE_CUBE_MAP_POSITIVE_X+t1,v1,0,0,A1.width,A1.height,_1,E1,A1.data):t.texImage2D(C.TEXTURE_CUBE_MAP_POSITIVE_X+t1,v1,I1,A1.width,A1.height,0,_1,E1,A1.data)}}}else{if(p1=h.mipmaps,E&&V1){p1.length>0&&s1++;let t1=j1(M1[0]);t.texStorage2D(C.TEXTURE_CUBE_MAP,s1,I1,t1.width,t1.height)}for(let t1=0;t1<6;t1++)if(S1){E?J&&t.texSubImage2D(C.TEXTURE_CUBE_MAP_POSITIVE_X+t1,0,0,0,M1[t1].width,M1[t1].height,_1,E1,M1[t1].data):t.texImage2D(C.TEXTURE_CUBE_MAP_POSITIVE_X+t1,0,I1,M1[t1].width,M1[t1].height,0,_1,E1,M1[t1].data);for(let v1=0;v1<p1.length;v1++){let l2=p1[v1].image[t1].image;E?J&&t.texSubImage2D(C.TEXTURE_CUBE_MAP_POSITIVE_X+t1,v1+1,0,0,l2.width,l2.height,_1,E1,l2.data):t.texImage2D(C.TEXTURE_CUBE_MAP_POSITIVE_X+t1,v1+1,I1,l2.width,l2.height,0,_1,E1,l2.data)}}else{E?J&&t.texSubImage2D(C.TEXTURE_CUBE_MAP_POSITIVE_X+t1,0,0,0,_1,E1,M1[t1]):t.texImage2D(C.TEXTURE_CUBE_MAP_POSITIVE_X+t1,0,I1,_1,E1,M1[t1]);for(let v1=0;v1<p1.length;v1++){let A1=p1[v1];E?J&&t.texSubImage2D(C.TEXTURE_CUBE_MAP_POSITIVE_X+t1,v1+1,0,0,_1,E1,A1.image[t1]):t.texImage2D(C.TEXTURE_CUBE_MAP_POSITIVE_X+t1,v1+1,I1,_1,E1,A1.image[t1])}}}p(h)&&A(C.TEXTURE_CUBE_MAP),r1.__version=X.version,h.onUpdate&&h.onUpdate(h)}y.__version=h.version}function O1(y,h,F,z,X,r1){let o1=H.convert(F.format,F.colorSpace),q=H.convert(F.type),j=f(F.internalFormat,o1,q,F.normalized,F.colorSpace),a1=i.get(h),S1=i.get(F);if(S1.__renderTarget=h,!a1.__hasExternalTextures){let M1=Math.max(1,h.width>>r1),L1=Math.max(1,h.height>>r1);X===C.TEXTURE_3D||X===C.TEXTURE_2D_ARRAY?t.texImage3D(X,r1,j,M1,L1,h.depth,0,o1,q,null):t.texImage2D(X,r1,j,M1,L1,0,o1,q,null)}t.bindFramebuffer(C.FRAMEBUFFER,y),A2(h)?V.framebufferTexture2DMultisampleEXT(C.FRAMEBUFFER,z,X,S1.__webglTexture,0,M2(h)):(X===C.TEXTURE_2D||X>=C.TEXTURE_CUBE_MAP_POSITIVE_X&&X<=C.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&C.framebufferTexture2D(C.FRAMEBUFFER,z,X,S1.__webglTexture,r1),t.bindFramebuffer(C.FRAMEBUFFER,null)}function p2(y,h,F){if(C.bindRenderbuffer(C.RENDERBUFFER,y),h.depthBuffer){let z=h.depthTexture,X=z&&z.isDepthTexture?z.type:null,r1=Z(h.stencilBuffer,X),o1=h.stencilBuffer?C.DEPTH_STENCIL_ATTACHMENT:C.DEPTH_ATTACHMENT;A2(h)?V.renderbufferStorageMultisampleEXT(C.RENDERBUFFER,M2(h),r1,h.width,h.height):F?C.renderbufferStorageMultisample(C.RENDERBUFFER,M2(h),r1,h.width,h.height):C.renderbufferStorage(C.RENDERBUFFER,r1,h.width,h.height),C.framebufferRenderbuffer(C.FRAMEBUFFER,o1,C.RENDERBUFFER,y)}else{let z=h.textures;for(let X=0;X<z.length;X++){let r1=z[X],o1=H.convert(r1.format,r1.colorSpace),q=H.convert(r1.type),j=f(r1.internalFormat,o1,q,r1.normalized,r1.colorSpace);A2(h)?V.renderbufferStorageMultisampleEXT(C.RENDERBUFFER,M2(h),j,h.width,h.height):F?C.renderbufferStorageMultisample(C.RENDERBUFFER,M2(h),j,h.width,h.height):C.renderbufferStorage(C.RENDERBUFFER,j,h.width,h.height)}}C.bindRenderbuffer(C.RENDERBUFFER,null)}function G1(y,h,F){let z=h.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(C.FRAMEBUFFER,y),!(h.depthTexture&&h.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let X=i.get(h.depthTexture);if(X.__renderTarget=h,(!X.__webglTexture||h.depthTexture.image.width!==h.width||h.depthTexture.image.height!==h.height)&&(h.depthTexture.image.width=h.width,h.depthTexture.image.height=h.height,h.depthTexture.needsUpdate=!0),z){if(X.__webglInit===void 0&&(X.__webglInit=!0,h.depthTexture.addEventListener("dispose",b)),X.__webglTexture===void 0){X.__webglTexture=C.createTexture(),t.bindTexture(C.TEXTURE_CUBE_MAP,X.__webglTexture),z1(C.TEXTURE_CUBE_MAP,h.depthTexture);let a1=H.convert(h.depthTexture.format),S1=H.convert(h.depthTexture.type),M1;h.depthTexture.format===w5?M1=C.DEPTH_COMPONENT24:h.depthTexture.format===A0&&(M1=C.DEPTH24_STENCIL8);for(let L1=0;L1<6;L1++)C.texImage2D(C.TEXTURE_CUBE_MAP_POSITIVE_X+L1,0,M1,h.width,h.height,0,a1,S1,null)}}else N(h.depthTexture,0);let r1=X.__webglTexture,o1=M2(h),q=z?C.TEXTURE_CUBE_MAP_POSITIVE_X+F:C.TEXTURE_2D,j=h.depthTexture.format===A0?C.DEPTH_STENCIL_ATTACHMENT:C.DEPTH_ATTACHMENT;if(h.depthTexture.format===w5)A2(h)?V.framebufferTexture2DMultisampleEXT(C.FRAMEBUFFER,j,q,r1,0,o1):C.framebufferTexture2D(C.FRAMEBUFFER,j,q,r1,0);else if(h.depthTexture.format===A0)A2(h)?V.framebufferTexture2DMultisampleEXT(C.FRAMEBUFFER,j,q,r1,0,o1):C.framebufferTexture2D(C.FRAMEBUFFER,j,q,r1,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function C2(y){let h=i.get(y),F=y.isWebGLCubeRenderTarget===!0;if(h.__boundDepthTexture!==y.depthTexture){let z=y.depthTexture;if(h.__depthDisposeCallback&&h.__depthDisposeCallback(),z){let X=()=>{delete h.__boundDepthTexture,delete h.__depthDisposeCallback,z.removeEventListener("dispose",X)};z.addEventListener("dispose",X),h.__depthDisposeCallback=X}h.__boundDepthTexture=z}if(y.depthTexture&&!h.__autoAllocateDepthBuffer)if(F)for(let z=0;z<6;z++)G1(h.__webglFramebuffer[z],y,z);else{let z=y.texture.mipmaps;z&&z.length>0?G1(h.__webglFramebuffer[0],y,0):G1(h.__webglFramebuffer,y,0)}else if(F){h.__webglDepthbuffer=[];for(let z=0;z<6;z++)if(t.bindFramebuffer(C.FRAMEBUFFER,h.__webglFramebuffer[z]),h.__webglDepthbuffer[z]===void 0)h.__webglDepthbuffer[z]=C.createRenderbuffer(),p2(h.__webglDepthbuffer[z],y,!1);else{let X=y.stencilBuffer?C.DEPTH_STENCIL_ATTACHMENT:C.DEPTH_ATTACHMENT,r1=h.__webglDepthbuffer[z];C.bindRenderbuffer(C.RENDERBUFFER,r1),C.framebufferRenderbuffer(C.FRAMEBUFFER,X,C.RENDERBUFFER,r1)}}else{let z=y.texture.mipmaps;if(z&&z.length>0?t.bindFramebuffer(C.FRAMEBUFFER,h.__webglFramebuffer[0]):t.bindFramebuffer(C.FRAMEBUFFER,h.__webglFramebuffer),h.__webglDepthbuffer===void 0)h.__webglDepthbuffer=C.createRenderbuffer(),p2(h.__webglDepthbuffer,y,!1);else{let X=y.stencilBuffer?C.DEPTH_STENCIL_ATTACHMENT:C.DEPTH_ATTACHMENT,r1=h.__webglDepthbuffer;C.bindRenderbuffer(C.RENDERBUFFER,r1),C.framebufferRenderbuffer(C.FRAMEBUFFER,X,C.RENDERBUFFER,r1)}}t.bindFramebuffer(C.FRAMEBUFFER,null)}function Y1(y,h,F){let z=i.get(y);h!==void 0&&O1(z.__webglFramebuffer,y,y.texture,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,0),F!==void 0&&C2(y)}function $1(y){let h=y.texture,F=i.get(y),z=i.get(h);y.addEventListener("dispose",m);let X=y.textures,r1=y.isWebGLCubeRenderTarget===!0,o1=X.length>1;if(o1||(z.__webglTexture===void 0&&(z.__webglTexture=C.createTexture()),z.__version=h.version,n.memory.textures++),r1){F.__webglFramebuffer=[];for(let q=0;q<6;q++)if(h.mipmaps&&h.mipmaps.length>0){F.__webglFramebuffer[q]=[];for(let j=0;j<h.mipmaps.length;j++)F.__webglFramebuffer[q][j]=C.createFramebuffer()}else F.__webglFramebuffer[q]=C.createFramebuffer()}else{if(h.mipmaps&&h.mipmaps.length>0){F.__webglFramebuffer=[];for(let q=0;q<h.mipmaps.length;q++)F.__webglFramebuffer[q]=C.createFramebuffer()}else F.__webglFramebuffer=C.createFramebuffer();if(o1)for(let q=0,j=X.length;q<j;q++){let a1=i.get(X[q]);a1.__webglTexture===void 0&&(a1.__webglTexture=C.createTexture(),n.memory.textures++)}if(y.samples>0&&A2(y)===!1){F.__webglMultisampledFramebuffer=C.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(C.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let q=0;q<X.length;q++){let j=X[q];F.__webglColorRenderbuffer[q]=C.createRenderbuffer(),C.bindRenderbuffer(C.RENDERBUFFER,F.__webglColorRenderbuffer[q]);let a1=H.convert(j.format,j.colorSpace),S1=H.convert(j.type),M1=f(j.internalFormat,a1,S1,j.normalized,j.colorSpace,y.isXRRenderTarget===!0),L1=M2(y);C.renderbufferStorageMultisample(C.RENDERBUFFER,L1,M1,y.width,y.height),C.framebufferRenderbuffer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+q,C.RENDERBUFFER,F.__webglColorRenderbuffer[q])}C.bindRenderbuffer(C.RENDERBUFFER,null),y.depthBuffer&&(F.__webglDepthRenderbuffer=C.createRenderbuffer(),p2(F.__webglDepthRenderbuffer,y,!0)),t.bindFramebuffer(C.FRAMEBUFFER,null)}}if(r1){t.bindTexture(C.TEXTURE_CUBE_MAP,z.__webglTexture),z1(C.TEXTURE_CUBE_MAP,h);for(let q=0;q<6;q++)if(h.mipmaps&&h.mipmaps.length>0)for(let j=0;j<h.mipmaps.length;j++)O1(F.__webglFramebuffer[q][j],y,h,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+q,j);else O1(F.__webglFramebuffer[q],y,h,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);p(h)&&A(C.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(o1){for(let q=0,j=X.length;q<j;q++){let a1=X[q],S1=i.get(a1),M1=C.TEXTURE_2D;(y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(M1=y.isWebGL3DRenderTarget?C.TEXTURE_3D:C.TEXTURE_2D_ARRAY),t.bindTexture(M1,S1.__webglTexture),z1(M1,a1),O1(F.__webglFramebuffer,y,a1,C.COLOR_ATTACHMENT0+q,M1,0),p(a1)&&A(M1)}t.unbindTexture()}else{let q=C.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(q=y.isWebGL3DRenderTarget?C.TEXTURE_3D:C.TEXTURE_2D_ARRAY),t.bindTexture(q,z.__webglTexture),z1(q,h),h.mipmaps&&h.mipmaps.length>0)for(let j=0;j<h.mipmaps.length;j++)O1(F.__webglFramebuffer[j],y,h,C.COLOR_ATTACHMENT0,q,j);else O1(F.__webglFramebuffer,y,h,C.COLOR_ATTACHMENT0,q,0);p(h)&&A(q),t.unbindTexture()}y.depthBuffer&&C2(y)}function m2(y){let h=y.textures;for(let F=0,z=h.length;F<z;F++){let X=h[F];if(p(X)){let r1=S(y),o1=i.get(X).__webglTexture;t.bindTexture(r1,o1),A(r1),t.unbindTexture()}}}let v2=[],b2=[];function R2(y){if(y.samples>0){if(A2(y)===!1){let h=y.textures,F=y.width,z=y.height,X=C.COLOR_BUFFER_BIT,r1=y.stencilBuffer?C.DEPTH_STENCIL_ATTACHMENT:C.DEPTH_ATTACHMENT,o1=i.get(y),q=h.length>1;if(q)for(let a1=0;a1<h.length;a1++)t.bindFramebuffer(C.FRAMEBUFFER,o1.__webglMultisampledFramebuffer),C.framebufferRenderbuffer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+a1,C.RENDERBUFFER,null),t.bindFramebuffer(C.FRAMEBUFFER,o1.__webglFramebuffer),C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0+a1,C.TEXTURE_2D,null,0);t.bindFramebuffer(C.READ_FRAMEBUFFER,o1.__webglMultisampledFramebuffer);let j=y.texture.mipmaps;j&&j.length>0?t.bindFramebuffer(C.DRAW_FRAMEBUFFER,o1.__webglFramebuffer[0]):t.bindFramebuffer(C.DRAW_FRAMEBUFFER,o1.__webglFramebuffer);for(let a1=0;a1<h.length;a1++){if(y.resolveDepthBuffer&&(y.depthBuffer&&(X|=C.DEPTH_BUFFER_BIT),y.stencilBuffer&&y.resolveStencilBuffer&&(X|=C.STENCIL_BUFFER_BIT)),q){C.framebufferRenderbuffer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.RENDERBUFFER,o1.__webglColorRenderbuffer[a1]);let S1=i.get(h[a1]).__webglTexture;C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,S1,0)}C.blitFramebuffer(0,0,F,z,0,0,F,z,X,C.NEAREST),o===!0&&(v2.length=0,b2.length=0,v2.push(C.COLOR_ATTACHMENT0+a1),y.depthBuffer&&y.resolveDepthBuffer===!1&&(v2.push(r1),b2.push(r1),C.invalidateFramebuffer(C.DRAW_FRAMEBUFFER,b2)),C.invalidateFramebuffer(C.READ_FRAMEBUFFER,v2))}if(t.bindFramebuffer(C.READ_FRAMEBUFFER,null),t.bindFramebuffer(C.DRAW_FRAMEBUFFER,null),q)for(let a1=0;a1<h.length;a1++){t.bindFramebuffer(C.FRAMEBUFFER,o1.__webglMultisampledFramebuffer),C.framebufferRenderbuffer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+a1,C.RENDERBUFFER,o1.__webglColorRenderbuffer[a1]);let S1=i.get(h[a1]).__webglTexture;t.bindFramebuffer(C.FRAMEBUFFER,o1.__webglFramebuffer),C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0+a1,C.TEXTURE_2D,S1,0)}t.bindFramebuffer(C.DRAW_FRAMEBUFFER,o1.__webglMultisampledFramebuffer)}else if(y.depthBuffer&&y.resolveDepthBuffer===!1&&o){let h=y.stencilBuffer?C.DEPTH_STENCIL_ATTACHMENT:C.DEPTH_ATTACHMENT;C.invalidateFramebuffer(C.DRAW_FRAMEBUFFER,[h])}}}function M2(y){return Math.min(r.maxSamples,y.samples)}function A2(y){let h=i.get(y);return y.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&h.__useRenderToTexture!==!1}function P(y){let h=n.render.frame;L.get(y)!==h&&(L.set(y,h),y.update())}function W2(y,h){let F=y.colorSpace,z=y.format,X=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||F!==$3&&F!==K5&&(W1.getTransfer(F)===Q1?(z!==s5||X!==$2)&&b1("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):w1("WebGLTextures: Unsupported texture color space:",F)),h}function j1(y){return typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement?(a.width=y.naturalWidth||y.width,a.height=y.naturalHeight||y.height):typeof VideoFrame<"u"&&y instanceof VideoFrame?(a.width=y.displayWidth,a.height=y.displayHeight):(a.width=y.width,a.height=y.height),a}this.allocateTextureUnit=I,this.resetTextureUnits=W,this.getTextureUnits=$,this.setTextureUnits=_,this.setTexture2D=N,this.setTexture2DArray=K,this.setTexture3D=C1,this.setTextureCube=n1,this.rebindTextures=Y1,this.setupRenderTarget=$1,this.updateRenderTargetMipmap=m2,this.updateMultisampleRenderTarget=R2,this.setupDepthRenderbuffer=C2,this.setupFrameBufferTexture=O1,this.useMultisampledRTT=A2,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function No(C,e){function t(i,r=K5){let H,n=W1.getTransfer(r);if(i===$2)return C.UNSIGNED_BYTE;if(i===q4)return C.UNSIGNED_SHORT_4_4_4_4;if(i===Y4)return C.UNSIGNED_SHORT_5_5_5_1;if(i===$6)return C.UNSIGNED_INT_5_9_9_9_REV;if(i===X6)return C.UNSIGNED_INT_10F_11F_11F_REV;if(i===G6)return C.BYTE;if(i===W6)return C.SHORT;if(i===g3)return C.UNSIGNED_SHORT;if(i===X4)return C.INT;if(i===S5)return C.UNSIGNED_INT;if(i===L5)return C.FLOAT;if(i===E5)return C.HALF_FLOAT;if(i===q6)return C.ALPHA;if(i===Y6)return C.RGB;if(i===s5)return C.RGBA;if(i===w5)return C.DEPTH_COMPONENT;if(i===A0)return C.DEPTH_STENCIL;if(i===K4)return C.RED;if(i===Q4)return C.RED_INTEGER;if(i===f0)return C.RG;if(i===J4)return C.RG_INTEGER;if(i===j4)return C.RGBA_INTEGER;if(i===m7||i===A7||i===f7||i===x7)if(n===Q1)if(H=e.get("WEBGL_compressed_texture_s3tc_srgb"),H!==null){if(i===m7)return H.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===A7)return H.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===f7)return H.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===x7)return H.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(H=e.get("WEBGL_compressed_texture_s3tc"),H!==null){if(i===m7)return H.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===A7)return H.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===f7)return H.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===x7)return H.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===e9||i===t9||i===i9||i===C9)if(H=e.get("WEBGL_compressed_texture_pvrtc"),H!==null){if(i===e9)return H.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===t9)return H.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===i9)return H.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===C9)return H.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===r9||i===H9||i===n9||i===V9||i===o9||i===v7||i===a9)if(H=e.get("WEBGL_compressed_texture_etc"),H!==null){if(i===r9||i===H9)return n===Q1?H.COMPRESSED_SRGB8_ETC2:H.COMPRESSED_RGB8_ETC2;if(i===n9)return n===Q1?H.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:H.COMPRESSED_RGBA8_ETC2_EAC;if(i===V9)return H.COMPRESSED_R11_EAC;if(i===o9)return H.COMPRESSED_SIGNED_R11_EAC;if(i===v7)return H.COMPRESSED_RG11_EAC;if(i===a9)return H.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===L9||i===s9||i===M9||i===l9||i===d9||i===c9||i===p9||i===u9||i===h9||i===m9||i===A9||i===f9||i===x9||i===v9)if(H=e.get("WEBGL_compressed_texture_astc"),H!==null){if(i===L9)return n===Q1?H.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:H.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===s9)return n===Q1?H.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:H.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===M9)return n===Q1?H.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:H.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===l9)return n===Q1?H.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:H.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===d9)return n===Q1?H.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:H.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===c9)return n===Q1?H.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:H.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===p9)return n===Q1?H.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:H.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===u9)return n===Q1?H.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:H.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===h9)return n===Q1?H.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:H.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===m9)return n===Q1?H.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:H.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===A9)return n===Q1?H.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:H.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===f9)return n===Q1?H.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:H.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===x9)return n===Q1?H.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:H.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===v9)return n===Q1?H.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:H.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===S9||i===g9||i===Z9)if(H=e.get("EXT_texture_compression_bptc"),H!==null){if(i===S9)return n===Q1?H.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:H.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===g9)return H.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Z9)return H.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===y9||i===_9||i===S7||i===b9)if(H=e.get("EXT_texture_compression_rgtc"),H!==null){if(i===y9)return H.COMPRESSED_RED_RGTC1_EXT;if(i===_9)return H.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===S7)return H.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===b9)return H.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Z3?C.UNSIGNED_INT_24_8:C[i]!==void 0?C[i]:null}return{convert:t}}var Uo=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zo=`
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

}`,p8=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new n7(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new t5({vertexShader:Uo,fragmentShader:zo,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new g2(new k0(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},u8=class extends f5{constructor(e,t){super();let i=this,r=null,H=1,n=null,V="local-floor",o=1,a=null,L=null,d=null,s=null,M=null,l=null,u=typeof XRWebGLBinding<"u",c=new p8,p={},A=t.getContextAttributes(),S=null,f=null,Z=[],v=[],b=new x1,m=null,g=new B2;g.viewport=new o2;let w=new B2;w.viewport=new o2;let T=[g,w],R=new z4,W=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let H1=Z[Q];return H1===void 0&&(H1=new d3,Z[Q]=H1),H1.getTargetRaySpace()},this.getControllerGrip=function(Q){let H1=Z[Q];return H1===void 0&&(H1=new d3,Z[Q]=H1),H1.getGripSpace()},this.getHand=function(Q){let H1=Z[Q];return H1===void 0&&(H1=new d3,Z[Q]=H1),H1.getHandSpace()};function _(Q){let H1=v.indexOf(Q.inputSource);if(H1===-1)return;let i1=Z[H1];i1!==void 0&&(i1.update(Q.inputSource,Q.frame,a||n),i1.dispatchEvent({type:Q.type,data:Q.inputSource}))}function I(){r.removeEventListener("select",_),r.removeEventListener("selectstart",_),r.removeEventListener("selectend",_),r.removeEventListener("squeeze",_),r.removeEventListener("squeezestart",_),r.removeEventListener("squeezeend",_),r.removeEventListener("end",I),r.removeEventListener("inputsourceschange",B);for(let Q=0;Q<Z.length;Q++){let H1=v[Q];H1!==null&&(v[Q]=null,Z[Q].disconnect(H1))}W=null,$=null,c.reset();for(let Q in p)delete p[Q];e.setRenderTarget(S),M=null,s=null,d=null,r=null,f=null,z1.stop(),i.isPresenting=!1,e.setPixelRatio(m),e.setSize(b.width,b.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){H=Q,i.isPresenting===!0&&b1("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){V=Q,i.isPresenting===!0&&b1("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return a||n},this.setReferenceSpace=function(Q){a=Q},this.getBaseLayer=function(){return s!==null?s:M},this.getBinding=function(){return d===null&&u&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return l},this.getSession=function(){return r},this.setSession=async function(Q){if(r=Q,r!==null){if(S=e.getRenderTarget(),r.addEventListener("select",_),r.addEventListener("selectstart",_),r.addEventListener("selectend",_),r.addEventListener("squeeze",_),r.addEventListener("squeezestart",_),r.addEventListener("squeezeend",_),r.addEventListener("end",I),r.addEventListener("inputsourceschange",B),A.xrCompatible!==!0&&await t.makeXRCompatible(),m=e.getPixelRatio(),e.getSize(b),u&&"createProjectionLayer"in XRWebGLBinding.prototype){let i1=null,T1=null,P1=null;A.depth&&(P1=A.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,i1=A.stencil?A0:w5,T1=A.stencil?Z3:S5);let O1={colorFormat:t.RGBA8,depthFormat:P1,scaleFactor:H};d=this.getBinding(),s=d.createProjectionLayer(O1),r.updateRenderState({layers:[s]}),e.setPixelRatio(1),e.setSize(s.textureWidth,s.textureHeight,!1),f=new j2(s.textureWidth,s.textureHeight,{format:s5,type:$2,depthTexture:new Y5(s.textureWidth,s.textureHeight,T1,void 0,void 0,void 0,void 0,void 0,void 0,i1),stencilBuffer:A.stencil,colorSpace:e.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:s.ignoreDepthValues===!1,resolveStencilBuffer:s.ignoreDepthValues===!1})}else{let i1={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:H};M=new XRWebGLLayer(r,t,i1),r.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),f=new j2(M.framebufferWidth,M.framebufferHeight,{format:s5,type:$2,colorSpace:e.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1})}f.isXRRenderTarget=!0,this.setFoveation(o),a=null,n=await r.requestReferenceSpace(V),z1.setContext(r),z1.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return c.getDepthTexture()};function B(Q){for(let H1=0;H1<Q.removed.length;H1++){let i1=Q.removed[H1],T1=v.indexOf(i1);T1>=0&&(v[T1]=null,Z[T1].disconnect(i1))}for(let H1=0;H1<Q.added.length;H1++){let i1=Q.added[H1],T1=v.indexOf(i1);if(T1===-1){for(let O1=0;O1<Z.length;O1++)if(O1>=v.length){v.push(i1),T1=O1;break}else if(v[O1]===null){v[O1]=i1,T1=O1;break}if(T1===-1)break}let P1=Z[T1];P1&&P1.connect(i1)}}let N=new O,K=new O;function C1(Q,H1,i1){N.setFromMatrixPosition(H1.matrixWorld),K.setFromMatrixPosition(i1.matrixWorld);let T1=N.distanceTo(K),P1=H1.projectionMatrix.elements,O1=i1.projectionMatrix.elements,p2=P1[14]/(P1[10]-1),G1=P1[14]/(P1[10]+1),C2=(P1[9]+1)/P1[5],Y1=(P1[9]-1)/P1[5],$1=(P1[8]-1)/P1[0],m2=(O1[8]+1)/O1[0],v2=p2*$1,b2=p2*m2,R2=T1/(-$1+m2),M2=R2*-$1;if(H1.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(M2),Q.translateZ(R2),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),P1[10]===-1)Q.projectionMatrix.copy(H1.projectionMatrix),Q.projectionMatrixInverse.copy(H1.projectionMatrixInverse);else{let A2=p2+R2,P=G1+R2,W2=v2-M2,j1=b2+(T1-M2),y=C2*G1/P*A2,h=Y1*G1/P*A2;Q.projectionMatrix.makePerspective(W2,j1,y,h,A2,P),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function n1(Q,H1){H1===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(H1.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(r===null)return;let H1=Q.near,i1=Q.far;c.texture!==null&&(c.depthNear>0&&(H1=c.depthNear),c.depthFar>0&&(i1=c.depthFar)),R.near=w.near=g.near=H1,R.far=w.far=g.far=i1,(W!==R.near||$!==R.far)&&(r.updateRenderState({depthNear:R.near,depthFar:R.far}),W=R.near,$=R.far),R.layers.mask=Q.layers.mask|6,g.layers.mask=R.layers.mask&-5,w.layers.mask=R.layers.mask&-3;let T1=Q.parent,P1=R.cameras;n1(R,T1);for(let O1=0;O1<P1.length;O1++)n1(P1[O1],T1);P1.length===2?C1(R,g,w):R.projectionMatrix.copy(g.projectionMatrix),u1(Q,R,T1)};function u1(Q,H1,i1){i1===null?Q.matrix.copy(H1.matrixWorld):(Q.matrix.copy(i1.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(H1.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(H1.projectionMatrix),Q.projectionMatrixInverse.copy(H1.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=s3*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(s===null&&M===null))return o},this.setFoveation=function(Q){o=Q,s!==null&&(s.fixedFoveation=Q),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=Q)},this.hasDepthSensing=function(){return c.texture!==null},this.getDepthSensingMesh=function(){return c.getMesh(R)},this.getCameraTexture=function(Q){return p[Q]};let F1=null;function K1(Q,H1){if(L=H1.getViewerPose(a||n),l=H1,L!==null){let i1=L.views;M!==null&&(e.setRenderTargetFramebuffer(f,M.framebuffer),e.setRenderTarget(f));let T1=!1;i1.length!==R.cameras.length&&(R.cameras.length=0,T1=!0);for(let G1=0;G1<i1.length;G1++){let C2=i1[G1],Y1=null;if(M!==null)Y1=M.getViewport(C2);else{let m2=d.getViewSubImage(s,C2);Y1=m2.viewport,G1===0&&(e.setRenderTargetTextures(f,m2.colorTexture,m2.depthStencilTexture),e.setRenderTarget(f))}let $1=T[G1];$1===void 0&&($1=new B2,$1.layers.enable(G1),$1.viewport=new o2,T[G1]=$1),$1.matrix.fromArray(C2.transform.matrix),$1.matrix.decompose($1.position,$1.quaternion,$1.scale),$1.projectionMatrix.fromArray(C2.projectionMatrix),$1.projectionMatrixInverse.copy($1.projectionMatrix).invert(),$1.viewport.set(Y1.x,Y1.y,Y1.width,Y1.height),G1===0&&(R.matrix.copy($1.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),T1===!0&&R.cameras.push($1)}let P1=r.enabledFeatures;if(P1&&P1.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&u){d=i.getBinding();let G1=d.getDepthInformation(i1[0]);G1&&G1.isValid&&G1.texture&&c.init(G1,r.renderState)}if(P1&&P1.includes("camera-access")&&u){e.state.unbindTexture(),d=i.getBinding();for(let G1=0;G1<i1.length;G1++){let C2=i1[G1].camera;if(C2){let Y1=p[C2];Y1||(Y1=new n7,p[C2]=Y1);let $1=d.getCameraImage(C2);Y1.sourceTexture=$1}}}}for(let i1=0;i1<Z.length;i1++){let T1=v[i1],P1=Z[i1];T1!==null&&P1!==void 0&&P1.update(T1,H1,a||n)}F1&&F1(Q,H1),H1.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:H1}),l=null}let z1=new bt;z1.setAnimationLoop(K1),this.setAnimationLoop=function(Q){F1=Q},this.dispose=function(){}}},Go=new q1,Pt=new k1;Pt.set(-1,0,0,0,1,0,0,0,1);function Wo(C,e){function t(c,p){c.matrixAutoUpdate===!0&&c.updateMatrix(),p.value.copy(c.matrix)}function i(c,p){p.color.getRGB(c.fogColor.value,j6(C)),p.isFog?(c.fogNear.value=p.near,c.fogFar.value=p.far):p.isFogExp2&&(c.fogDensity.value=p.density)}function r(c,p,A,S,f){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?H(c,p):p.isMeshLambertMaterial?(H(c,p),p.envMap&&(c.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(H(c,p),d(c,p)):p.isMeshPhongMaterial?(H(c,p),L(c,p),p.envMap&&(c.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(H(c,p),s(c,p),p.isMeshPhysicalMaterial&&M(c,p,f)):p.isMeshMatcapMaterial?(H(c,p),l(c,p)):p.isMeshDepthMaterial?H(c,p):p.isMeshDistanceMaterial?(H(c,p),u(c,p)):p.isMeshNormalMaterial?H(c,p):p.isLineBasicMaterial?(n(c,p),p.isLineDashedMaterial&&V(c,p)):p.isPointsMaterial?o(c,p,A,S):p.isSpriteMaterial?a(c,p):p.isShadowMaterial?(c.color.value.copy(p.color),c.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function H(c,p){c.opacity.value=p.opacity,p.color&&c.diffuse.value.copy(p.color),p.emissive&&c.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(c.map.value=p.map,t(p.map,c.mapTransform)),p.alphaMap&&(c.alphaMap.value=p.alphaMap,t(p.alphaMap,c.alphaMapTransform)),p.bumpMap&&(c.bumpMap.value=p.bumpMap,t(p.bumpMap,c.bumpMapTransform),c.bumpScale.value=p.bumpScale,p.side===G2&&(c.bumpScale.value*=-1)),p.normalMap&&(c.normalMap.value=p.normalMap,t(p.normalMap,c.normalMapTransform),c.normalScale.value.copy(p.normalScale),p.side===G2&&c.normalScale.value.negate()),p.displacementMap&&(c.displacementMap.value=p.displacementMap,t(p.displacementMap,c.displacementMapTransform),c.displacementScale.value=p.displacementScale,c.displacementBias.value=p.displacementBias),p.emissiveMap&&(c.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,c.emissiveMapTransform)),p.specularMap&&(c.specularMap.value=p.specularMap,t(p.specularMap,c.specularMapTransform)),p.alphaTest>0&&(c.alphaTest.value=p.alphaTest);let A=e.get(p),S=A.envMap,f=A.envMapRotation;S&&(c.envMap.value=S,c.envMapRotation.value.setFromMatrix4(Go.makeRotationFromEuler(f)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&c.envMapRotation.value.premultiply(Pt),c.reflectivity.value=p.reflectivity,c.ior.value=p.ior,c.refractionRatio.value=p.refractionRatio),p.lightMap&&(c.lightMap.value=p.lightMap,c.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,c.lightMapTransform)),p.aoMap&&(c.aoMap.value=p.aoMap,c.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,c.aoMapTransform))}function n(c,p){c.diffuse.value.copy(p.color),c.opacity.value=p.opacity,p.map&&(c.map.value=p.map,t(p.map,c.mapTransform))}function V(c,p){c.dashSize.value=p.dashSize,c.totalSize.value=p.dashSize+p.gapSize,c.scale.value=p.scale}function o(c,p,A,S){c.diffuse.value.copy(p.color),c.opacity.value=p.opacity,c.size.value=p.size*A,c.scale.value=S*.5,p.map&&(c.map.value=p.map,t(p.map,c.uvTransform)),p.alphaMap&&(c.alphaMap.value=p.alphaMap,t(p.alphaMap,c.alphaMapTransform)),p.alphaTest>0&&(c.alphaTest.value=p.alphaTest)}function a(c,p){c.diffuse.value.copy(p.color),c.opacity.value=p.opacity,c.rotation.value=p.rotation,p.map&&(c.map.value=p.map,t(p.map,c.mapTransform)),p.alphaMap&&(c.alphaMap.value=p.alphaMap,t(p.alphaMap,c.alphaMapTransform)),p.alphaTest>0&&(c.alphaTest.value=p.alphaTest)}function L(c,p){c.specular.value.copy(p.specular),c.shininess.value=Math.max(p.shininess,1e-4)}function d(c,p){p.gradientMap&&(c.gradientMap.value=p.gradientMap)}function s(c,p){c.metalness.value=p.metalness,p.metalnessMap&&(c.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,c.metalnessMapTransform)),c.roughness.value=p.roughness,p.roughnessMap&&(c.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,c.roughnessMapTransform)),p.envMap&&(c.envMapIntensity.value=p.envMapIntensity)}function M(c,p,A){c.ior.value=p.ior,p.sheen>0&&(c.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),c.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(c.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,c.sheenColorMapTransform)),p.sheenRoughnessMap&&(c.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,c.sheenRoughnessMapTransform))),p.clearcoat>0&&(c.clearcoat.value=p.clearcoat,c.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(c.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,c.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(c.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===G2&&c.clearcoatNormalScale.value.negate())),p.dispersion>0&&(c.dispersion.value=p.dispersion),p.iridescence>0&&(c.iridescence.value=p.iridescence,c.iridescenceIOR.value=p.iridescenceIOR,c.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(c.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,c.iridescenceMapTransform)),p.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),p.transmission>0&&(c.transmission.value=p.transmission,c.transmissionSamplerMap.value=A.texture,c.transmissionSamplerSize.value.set(A.width,A.height),p.transmissionMap&&(c.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,c.transmissionMapTransform)),c.thickness.value=p.thickness,p.thicknessMap&&(c.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=p.attenuationDistance,c.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(c.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(c.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=p.specularIntensity,c.specularColor.value.copy(p.specularColor),p.specularColorMap&&(c.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,c.specularColorMapTransform)),p.specularIntensityMap&&(c.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,c.specularIntensityMapTransform))}function l(c,p){p.matcap&&(c.matcap.value=p.matcap)}function u(c,p){let A=e.get(p).light;c.referencePosition.value.setFromMatrixPosition(A.matrixWorld),c.nearDistance.value=A.shadow.camera.near,c.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function $o(C,e,t,i){let r={},H={},n=[],V=C.getParameter(C.MAX_UNIFORM_BUFFER_BINDINGS);function o(f,Z){let v=Z.program;i.uniformBlockBinding(f,v)}function a(f,Z){let v=r[f.id];v===void 0&&(c(f),v=L(f),r[f.id]=v,f.addEventListener("dispose",A));let b=Z.program;i.updateUBOMapping(f,b);let m=e.render.frame;H[f.id]!==m&&(s(f),H[f.id]=m)}function L(f){let Z=d();f.__bindingPointIndex=Z;let v=C.createBuffer(),b=f.__size,m=f.usage;return C.bindBuffer(C.UNIFORM_BUFFER,v),C.bufferData(C.UNIFORM_BUFFER,b,m),C.bindBuffer(C.UNIFORM_BUFFER,null),C.bindBufferBase(C.UNIFORM_BUFFER,Z,v),v}function d(){for(let f=0;f<V;f++)if(n.indexOf(f)===-1)return n.push(f),f;return w1("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function s(f){let Z=r[f.id],v=f.uniforms,b=f.__cache;C.bindBuffer(C.UNIFORM_BUFFER,Z);for(let m=0,g=v.length;m<g;m++){let w=v[m];if(Array.isArray(w))for(let T=0,R=w.length;T<R;T++)M(w[T],m,T,b);else M(w,m,0,b)}C.bindBuffer(C.UNIFORM_BUFFER,null)}function M(f,Z,v,b){if(u(f,Z,v,b)===!0){let m=f.__offset,g=f.value;if(Array.isArray(g)){let w=0;for(let T=0;T<g.length;T++){let R=g[T],W=p(R);l(R,f.__data,w),typeof R!="number"&&typeof R!="boolean"&&!R.isMatrix3&&!ArrayBuffer.isView(R)&&(w+=W.storage/Float32Array.BYTES_PER_ELEMENT)}}else l(g,f.__data,0);C.bufferSubData(C.UNIFORM_BUFFER,m,f.__data)}}function l(f,Z,v){typeof f=="number"||typeof f=="boolean"?Z[0]=f:f.isMatrix3?(Z[0]=f.elements[0],Z[1]=f.elements[1],Z[2]=f.elements[2],Z[3]=0,Z[4]=f.elements[3],Z[5]=f.elements[4],Z[6]=f.elements[5],Z[7]=0,Z[8]=f.elements[6],Z[9]=f.elements[7],Z[10]=f.elements[8],Z[11]=0):ArrayBuffer.isView(f)?Z.set(new f.constructor(f.buffer,f.byteOffset,Z.length)):f.toArray(Z,v)}function u(f,Z,v,b){let m=f.value,g=Z+"_"+v;if(b[g]===void 0)return typeof m=="number"||typeof m=="boolean"?b[g]=m:ArrayBuffer.isView(m)?b[g]=m.slice():b[g]=m.clone(),!0;{let w=b[g];if(typeof m=="number"||typeof m=="boolean"){if(w!==m)return b[g]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(w.equals(m)===!1)return w.copy(m),!0}}return!1}function c(f){let Z=f.uniforms,v=0,b=16;for(let g=0,w=Z.length;g<w;g++){let T=Array.isArray(Z[g])?Z[g]:[Z[g]];for(let R=0,W=T.length;R<W;R++){let $=T[R],_=Array.isArray($.value)?$.value:[$.value];for(let I=0,B=_.length;I<B;I++){let N=_[I],K=p(N),C1=v%b,n1=C1%K.boundary,u1=C1+n1;v+=n1,u1!==0&&b-u1<K.storage&&(v+=b-u1),$.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),$.__offset=v,v+=K.storage}}}let m=v%b;return m>0&&(v+=b-m),f.__size=v,f.__cache={},this}function p(f){let Z={boundary:0,storage:0};return typeof f=="number"||typeof f=="boolean"?(Z.boundary=4,Z.storage=4):f.isVector2?(Z.boundary=8,Z.storage=8):f.isVector3||f.isColor?(Z.boundary=16,Z.storage=12):f.isVector4?(Z.boundary=16,Z.storage=16):f.isMatrix3?(Z.boundary=48,Z.storage=48):f.isMatrix4?(Z.boundary=64,Z.storage=64):f.isTexture?b1("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(f)?(Z.boundary=16,Z.storage=f.byteLength):b1("WebGLRenderer: Unsupported uniform value type.",f),Z}function A(f){let Z=f.target;Z.removeEventListener("dispose",A);let v=n.indexOf(Z.__bindingPointIndex);n.splice(v,1),C.deleteBuffer(r[Z.id]),delete r[Z.id],delete H[Z.id]}function S(){for(let f in r)C.deleteBuffer(r[f]);n=[],r={},H={}}return{bind:o,update:a,dispose:S}}var Xo=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),R5=null;function qo(){return R5===null&&(R5=new i7(Xo,16,16,f0,E5),R5.name="DFG_LUT",R5.minFilter=S2,R5.magFilter=S2,R5.wrapS=b5,R5.wrapT=b5,R5.generateMipmaps=!1,R5.needsUpdate=!0),R5}var I9=class{constructor(e={}){let{canvas:t=je(),context:i=null,depth:r=!0,stencil:H=!1,alpha:n=!1,antialias:V=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:a=!1,powerPreference:L="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:s=!1,outputBufferType:M=$2}=e;this.isWebGLRenderer=!0;let l;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");l=i.getContextAttributes().alpha}else l=n;let u=M,c=new Set([j4,J4,Q4]),p=new Set([$2,S5,g3,Z3,q4,Y4]),A=new Uint32Array(4),S=new Int32Array(4),f=new O,Z=null,v=null,b=[],m=[],g=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=v5,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,T=!1,R=null,W=null,$=null,_=null;this._outputColorSpace=U2;let I=0,B=0,N=null,K=-1,C1=null,n1=new o2,u1=new o2,F1=null,K1=new R1(0),z1=0,Q=t.width,H1=t.height,i1=1,T1=null,P1=null,O1=new o2(0,0,Q,H1),p2=new o2(0,0,Q,H1),G1=!1,C2=new h3,Y1=!1,$1=!1,m2=new q1,v2=new O,b2=new o2,R2={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},M2=!1;function A2(){return N===null?i1:1}let P=i;function W2(x,k){return t.getContext(x,k)}try{let x={alpha:!0,depth:r,stencil:H,antialias:V,premultipliedAlpha:o,preserveDrawingBuffer:a,powerPreference:L,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"185"}`),t.addEventListener("webglcontextlost",l2,!1),t.addEventListener("webglcontextrestored",n2,!1),t.addEventListener("webglcontextcreationerror",g5,!1),P===null){let k="webgl2";if(P=W2(k,x),P===null)throw W2(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}}catch(x){throw w1("WebGLRenderer: "+x.message),x}let j1,y,h,F,z,X,r1,o1,q,j,a1,S1,M1,L1,_1,E1,I1,E,V1,J,s1,p1,t1;function v1(){j1=new eV(P),j1.init(),s1=new No(P,j1),y=new $n(P,j1,e,s1),h=new Fo(P,j1),y.reversedDepthBuffer&&s&&h.buffers.depth.setReversed(!0),W=P.createFramebuffer(),$=P.createFramebuffer(),_=P.createFramebuffer(),F=new CV(P),z=new go,X=new Do(P,j1,h,z,y,s1,F),r1=new jn(w),o1=new nr(P),p1=new Gn(P,o1),q=new tV(P,o1,F,p1),j=new HV(P,q,o1,p1,F),E=new rV(P,y,X),_1=new Xn(z),a1=new So(w,r1,j1,y,p1,_1),S1=new Wo(w,z),M1=new yo,L1=new Eo(j1),I1=new zn(w,r1,h,j,l,o),E1=new Bo(w,j,y),t1=new $o(P,F,y,h),V1=new Wn(P,j1,F),J=new iV(P,j1,F),F.programs=a1.programs,w.capabilities=y,w.extensions=j1,w.properties=z,w.renderLists=M1,w.shadowMap=E1,w.state=h,w.info=F}v1(),u!==$2&&(g=new VV(u,t.width,t.height,V,r,H));let A1=new u8(w,P);this.xr=A1,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let x=j1.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){let x=j1.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return i1},this.setPixelRatio=function(x){x!==void 0&&(i1=x,this.setSize(Q,H1,!1))},this.getSize=function(x){return x.set(Q,H1)},this.setSize=function(x,k,G=!0){if(A1.isPresenting){b1("WebGLRenderer: Can't change size while VR device is presenting.");return}Q=x,H1=k,t.width=Math.floor(x*i1),t.height=Math.floor(k*i1),G===!0&&(t.style.width=x+"px",t.style.height=k+"px"),g!==null&&g.setSize(t.width,t.height),this.setViewport(0,0,x,k)},this.getDrawingBufferSize=function(x){return x.set(Q*i1,H1*i1).floor()},this.setDrawingBufferSize=function(x,k,G){Q=x,H1=k,i1=G,t.width=Math.floor(x*G),t.height=Math.floor(k*G),this.setViewport(0,0,x,k)},this.setEffects=function(x){if(u===$2){w1("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(x){for(let k=0;k<x.length;k++)if(x[k].isOutputPass===!0){b1("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}g.setEffects(x||[])},this.getCurrentViewport=function(x){return x.copy(n1)},this.getViewport=function(x){return x.copy(O1)},this.setViewport=function(x,k,G,D){x.isVector4?O1.set(x.x,x.y,x.z,x.w):O1.set(x,k,G,D),h.viewport(n1.copy(O1).multiplyScalar(i1).round())},this.getScissor=function(x){return x.copy(p2)},this.setScissor=function(x,k,G,D){x.isVector4?p2.set(x.x,x.y,x.z,x.w):p2.set(x,k,G,D),h.scissor(u1.copy(p2).multiplyScalar(i1).round())},this.getScissorTest=function(){return G1},this.setScissorTest=function(x){h.setScissorTest(G1=x)},this.setOpaqueSort=function(x){T1=x},this.setTransparentSort=function(x){P1=x},this.getClearColor=function(x){return x.copy(I1.getClearColor())},this.setClearColor=function(){I1.setClearColor(...arguments)},this.getClearAlpha=function(){return I1.getClearAlpha()},this.setClearAlpha=function(){I1.setClearAlpha(...arguments)},this.clear=function(x=!0,k=!0,G=!0){let D=0;if(x){let U=!1;if(N!==null){let c1=N.texture.format;U=c.has(c1)}if(U){let c1=N.texture.type,m1=p.has(c1),d1=I1.getClearColor(),f1=I1.getClearAlpha(),g1=d1.r,B1=d1.g,N1=d1.b;m1?(A[0]=g1,A[1]=B1,A[2]=N1,A[3]=f1,P.clearBufferuiv(P.COLOR,0,A)):(S[0]=g1,S[1]=B1,S[2]=N1,S[3]=f1,P.clearBufferiv(P.COLOR,0,S))}else D|=P.COLOR_BUFFER_BIT}k&&(D|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),G&&(D|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D!==0&&P.clear(D)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(x){x.setRenderer(this),R=x},this.dispose=function(){t.removeEventListener("webglcontextlost",l2,!1),t.removeEventListener("webglcontextrestored",n2,!1),t.removeEventListener("webglcontextcreationerror",g5,!1),I1.dispose(),M1.dispose(),L1.dispose(),z.dispose(),r1.dispose(),j.dispose(),p1.dispose(),t1.dispose(),a1.dispose(),A1.dispose(),A1.removeEventListener("sessionstart",B8),A1.removeEventListener("sessionend",F8),y0.stop()};function l2(x){x.preventDefault(),Y3("WebGLRenderer: Context Lost."),T=!0}function n2(){Y3("WebGLRenderer: Context Restored."),T=!1;let x=F.autoReset,k=E1.enabled,G=E1.autoUpdate,D=E1.needsUpdate,U=E1.type;v1(),F.autoReset=x,E1.enabled=k,E1.autoUpdate=G,E1.needsUpdate=D,E1.type=U}function g5(x){w1("WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function Z5(x){let k=x.target;k.removeEventListener("dispose",Z5),eC(k)}function eC(x){tC(x),z.remove(x)}function tC(x){let k=z.get(x).programs;k!==void 0&&(k.forEach(function(G){a1.releaseProgram(G)}),x.isShaderMaterial&&a1.releaseShaderCache(x))}this.renderBufferDirect=function(x,k,G,D,U,c1){k===null&&(k=R2);let m1=U.isMesh&&U.matrixWorld.determinantAffine()<0,d1=rC(x,k,G,D,U);h.setMaterial(D,m1);let f1=G.index,g1=1;if(D.wireframe===!0){if(f1=q.getWireframeAttribute(G),f1===void 0)return;g1=2}let B1=G.drawRange,N1=G.attributes.position,Z1=B1.start*g1,t2=(B1.start+B1.count)*g1;c1!==null&&(Z1=Math.max(Z1,c1.start*g1),t2=Math.min(t2,(c1.start+c1.count)*g1)),f1!==null?(Z1=Math.max(Z1,0),t2=Math.min(t2,f1.count)):N1!=null&&(Z1=Math.max(Z1,0),t2=Math.min(t2,N1.count));let u2=t2-Z1;if(u2<0||u2===1/0)return;p1.setup(U,D,d1,G,f1);let d2,r2=V1;if(f1!==null&&(d2=o1.get(f1),r2=J,r2.setIndex(d2)),U.isMesh)D.wireframe===!0?(h.setLineWidth(D.wireframeLinewidth*A2()),r2.setMode(P.LINES)):r2.setMode(P.TRIANGLES);else if(U.isLine){let P2=D.linewidth;P2===void 0&&(P2=1),h.setLineWidth(P2*A2()),U.isLineSegments?r2.setMode(P.LINES):U.isLineLoop?r2.setMode(P.LINE_LOOP):r2.setMode(P.LINE_STRIP)}else U.isPoints?r2.setMode(P.POINTS):U.isSprite&&r2.setMode(P.TRIANGLES);if(U.isBatchedMesh)if(j1.get("WEBGL_multi_draw"))r2.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let P2=U._multiDrawStarts,h1=U._multiDrawCounts,Y2=U._multiDrawCount,X1=f1?o1.get(f1).bytesPerElement:1,r5=z.get(D).currentProgram.getUniforms();for(let y5=0;y5<Y2;y5++)r5.setValue(P,"_gl_DrawID",y5),r2.render(P2[y5]/X1,h1[y5])}else if(U.isInstancedMesh)r2.renderInstances(Z1,u2,U.count);else if(G.isInstancedBufferGeometry){let P2=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,h1=Math.min(G.instanceCount,P2);r2.renderInstances(Z1,u2,h1)}else r2.render(Z1,u2)};function I8(x,k,G){x.transparent===!0&&x.side===a5&&x.forceSinglePass===!1?(x.side=G2,x.needsUpdate=!0,B7(x,k,G),x.side=W5,x.needsUpdate=!0,B7(x,k,G),x.side=a5):B7(x,k,G)}this.compile=function(x,k,G=null){G===null&&(G=x),v=L1.get(G),v.init(k),m.push(v),G.traverseVisible(function(U){U.isLight&&U.layers.test(k.layers)&&(v.pushLight(U),U.castShadow&&v.pushShadow(U))}),x!==G&&x.traverseVisible(function(U){U.isLight&&U.layers.test(k.layers)&&(v.pushLight(U),U.castShadow&&v.pushShadow(U))}),v.setupLights();let D=new Set;return x.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let c1=U.material;if(c1)if(Array.isArray(c1))for(let m1=0;m1<c1.length;m1++){let d1=c1[m1];I8(d1,G,U),D.add(d1)}else I8(c1,G,U),D.add(c1)}),v=m.pop(),D},this.compileAsync=function(x,k,G=null){let D=this.compile(x,k,G);return new Promise(U=>{function c1(){if(D.forEach(function(m1){z.get(m1).currentProgram.isReady()&&D.delete(m1)}),D.size===0){U(x);return}setTimeout(c1,10)}j1.get("KHR_parallel_shader_compile")!==null?c1():setTimeout(c1,10)})};let Q9=null;function iC(x){Q9&&Q9(x)}function B8(){y0.stop()}function F8(){y0.start()}let y0=new bt;y0.setAnimationLoop(iC),typeof self<"u"&&y0.setContext(self),this.setAnimationLoop=function(x){Q9=x,A1.setAnimationLoop(x),x===null?y0.stop():y0.start()},A1.addEventListener("sessionstart",B8),A1.addEventListener("sessionend",F8),this.render=function(x,k){if(k!==void 0&&k.isCamera!==!0){w1("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;R!==null&&R.renderStart(x,k);let G=A1.enabled===!0&&A1.isPresenting===!0,D=g!==null&&(N===null||G)&&g.begin(w,N);if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),A1.enabled===!0&&A1.isPresenting===!0&&(g===null||g.isCompositing()===!1)&&(A1.cameraAutoUpdate===!0&&A1.updateCamera(k),k=A1.getCamera()),x.isScene===!0&&x.onBeforeRender(w,x,k,N),v=L1.get(x,m.length),v.init(k),v.state.textureUnits=X.getTextureUnits(),m.push(v),m2.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),C2.setFromProjectionMatrix(m2,A5,k.reversedDepth),$1=this.localClippingEnabled,Y1=_1.init(this.clippingPlanes,$1),Z=M1.get(x,b.length),Z.init(),b.push(Z),A1.enabled===!0&&A1.isPresenting===!0){let m1=w.xr.getDepthSensingMesh();m1!==null&&J9(m1,k,-1/0,w.sortObjects)}J9(x,k,0,w.sortObjects),Z.finish(),w.sortObjects===!0&&Z.sort(T1,P1,k.reversedDepth),M2=A1.enabled===!1||A1.isPresenting===!1||A1.hasDepthSensing()===!1,M2&&I1.addToRenderList(Z,x),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Y1===!0&&_1.beginShadows();let U=v.state.shadowsArray;if(E1.render(U,x,k),Y1===!0&&_1.endShadows(),(D&&g.hasRenderPass())===!1){let m1=Z.opaque,d1=Z.transmissive;if(v.setupLights(),k.isArrayCamera){let f1=k.cameras;if(d1.length>0)for(let g1=0,B1=f1.length;g1<B1;g1++){let N1=f1[g1];N8(m1,d1,x,N1)}M2&&I1.render(x);for(let g1=0,B1=f1.length;g1<B1;g1++){let N1=f1[g1];D8(Z,x,N1,N1.viewport)}}else d1.length>0&&N8(m1,d1,x,k),M2&&I1.render(x),D8(Z,x,k)}N!==null&&B===0&&(X.updateMultisampleRenderTarget(N),X.updateRenderTargetMipmap(N)),D&&g.end(w),x.isScene===!0&&x.onAfterRender(w,x,k),p1.resetDefaultState(),K=-1,C1=null,m.pop(),m.length>0?(v=m[m.length-1],X.setTextureUnits(v.state.textureUnits),Y1===!0&&_1.setGlobalState(w.clippingPlanes,v.state.camera)):v=null,b.pop(),b.length>0?Z=b[b.length-1]:Z=null,R!==null&&R.renderEnd()};function J9(x,k,G,D){if(x.visible===!1)return;if(x.layers.test(k.layers)){if(x.isGroup)G=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(k);else if(x.isLightProbeGrid)v.pushLightProbeGrid(x);else if(x.isLight)v.pushLight(x),x.castShadow&&v.pushShadow(x);else if(x.isSprite){if(!x.frustumCulled||C2.intersectsSprite(x)){D&&b2.setFromMatrixPosition(x.matrixWorld).applyMatrix4(m2);let m1=j.update(x),d1=x.material;d1.visible&&Z.push(x,m1,d1,G,b2.z,null)}}else if((x.isMesh||x.isLine||x.isPoints)&&(!x.frustumCulled||C2.intersectsObject(x))){let m1=j.update(x),d1=x.material;if(D&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),b2.copy(x.boundingSphere.center)):(m1.boundingSphere===null&&m1.computeBoundingSphere(),b2.copy(m1.boundingSphere.center)),b2.applyMatrix4(x.matrixWorld).applyMatrix4(m2)),Array.isArray(d1)){let f1=m1.groups;for(let g1=0,B1=f1.length;g1<B1;g1++){let N1=f1[g1],Z1=d1[N1.materialIndex];Z1&&Z1.visible&&Z.push(x,m1,Z1,G,b2.z,N1)}}else d1.visible&&Z.push(x,m1,d1,G,b2.z,null)}}let c1=x.children;for(let m1=0,d1=c1.length;m1<d1;m1++)J9(c1[m1],k,G,D)}function D8(x,k,G,D){let{opaque:U,transmissive:c1,transparent:m1}=x;v.setupLightsView(G),Y1===!0&&_1.setGlobalState(w.clippingPlanes,G),D&&h.viewport(n1.copy(D)),U.length>0&&I7(U,k,G),c1.length>0&&I7(c1,k,G),m1.length>0&&I7(m1,k,G),h.buffers.depth.setTest(!0),h.buffers.depth.setMask(!0),h.buffers.color.setMask(!0),h.setPolygonOffset(!1)}function N8(x,k,G,D){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[D.id]===void 0){let Z1=j1.has("EXT_color_buffer_half_float")||j1.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[D.id]=new j2(1,1,{generateMipmaps:!0,type:Z1?E5:$2,minFilter:m0,samples:Math.max(4,y.samples),stencilBuffer:H,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:W1.workingColorSpace})}let c1=v.state.transmissionRenderTarget[D.id],m1=D.viewport||n1;c1.setSize(m1.z*w.transmissionResolutionScale,m1.w*w.transmissionResolutionScale);let d1=w.getRenderTarget(),f1=w.getActiveCubeFace(),g1=w.getActiveMipmapLevel();w.setRenderTarget(c1),w.getClearColor(K1),z1=w.getClearAlpha(),z1<1&&w.setClearColor(16777215,.5),w.clear(),M2&&I1.render(G);let B1=w.toneMapping;w.toneMapping=v5;let N1=D.viewport;if(D.viewport!==void 0&&(D.viewport=void 0),v.setupLightsView(D),Y1===!0&&_1.setGlobalState(w.clippingPlanes,D),I7(x,G,D),X.updateMultisampleRenderTarget(c1),X.updateRenderTargetMipmap(c1),j1.has("WEBGL_multisampled_render_to_texture")===!1){let Z1=!1;for(let t2=0,u2=k.length;t2<u2;t2++){let d2=k[t2],{object:r2,geometry:P2,material:h1,group:Y2}=d2;if(h1.side===a5&&r2.layers.test(D.layers)){let X1=h1.side;h1.side=G2,h1.needsUpdate=!0,U8(r2,G,D,P2,h1,Y2),h1.side=X1,h1.needsUpdate=!0,Z1=!0}}Z1===!0&&(X.updateMultisampleRenderTarget(c1),X.updateRenderTargetMipmap(c1))}w.setRenderTarget(d1,f1,g1),w.setClearColor(K1,z1),N1!==void 0&&(D.viewport=N1),w.toneMapping=B1}function I7(x,k,G){let D=k.isScene===!0?k.overrideMaterial:null;for(let U=0,c1=x.length;U<c1;U++){let m1=x[U],{object:d1,geometry:f1,group:g1}=m1,B1=m1.material;B1.allowOverride===!0&&D!==null&&(B1=D),d1.layers.test(G.layers)&&U8(d1,k,G,f1,B1,g1)}}function U8(x,k,G,D,U,c1){x.onBeforeRender(w,k,G,D,U,c1),x.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),U.onBeforeRender(w,k,G,D,x,c1),U.transparent===!0&&U.side===a5&&U.forceSinglePass===!1?(U.side=G2,U.needsUpdate=!0,w.renderBufferDirect(G,k,D,U,x,c1),U.side=W5,U.needsUpdate=!0,w.renderBufferDirect(G,k,D,U,x,c1),U.side=a5):w.renderBufferDirect(G,k,D,U,x,c1),x.onAfterRender(w,k,G,D,U,c1)}function B7(x,k,G){k.isScene!==!0&&(k=R2);let D=z.get(x),U=v.state.lights,c1=v.state.shadowsArray,m1=U.state.version,d1=a1.getParameters(x,U.state,c1,k,G,v.state.lightProbeGridArray),f1=a1.getProgramCacheKey(d1),g1=D.programs;D.environment=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?k.environment:null,D.fog=k.fog;let B1=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap;D.envMap=r1.get(x.envMap||D.environment,B1),D.envMapRotation=D.environment!==null&&x.envMap===null?k.environmentRotation:x.envMapRotation,g1===void 0&&(x.addEventListener("dispose",Z5),g1=new Map,D.programs=g1);let N1=g1.get(f1);if(N1!==void 0){if(D.currentProgram===N1&&D.lightsStateVersion===m1)return G8(x,d1),N1}else d1.uniforms=a1.getUniforms(x),R!==null&&x.isNodeMaterial&&R.build(x,G,d1),x.onBeforeCompile(d1,w),N1=a1.acquireProgram(d1,f1),g1.set(f1,N1),D.uniforms=d1.uniforms;let Z1=D.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(Z1.clippingPlanes=_1.uniform),G8(x,d1),D.needsLights=nC(x),D.lightsStateVersion=m1,D.needsLights&&(Z1.ambientLightColor.value=U.state.ambient,Z1.lightProbe.value=U.state.probe,Z1.directionalLights.value=U.state.directional,Z1.directionalLightShadows.value=U.state.directionalShadow,Z1.spotLights.value=U.state.spot,Z1.spotLightShadows.value=U.state.spotShadow,Z1.rectAreaLights.value=U.state.rectArea,Z1.ltc_1.value=U.state.rectAreaLTC1,Z1.ltc_2.value=U.state.rectAreaLTC2,Z1.pointLights.value=U.state.point,Z1.pointLightShadows.value=U.state.pointShadow,Z1.hemisphereLights.value=U.state.hemi,Z1.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Z1.spotLightMatrix.value=U.state.spotLightMatrix,Z1.spotLightMap.value=U.state.spotLightMap,Z1.pointShadowMatrix.value=U.state.pointShadowMatrix),D.lightProbeGrid=v.state.lightProbeGridArray.length>0,D.currentProgram=N1,D.uniformsList=null,N1}function z8(x){if(x.uniformsList===null){let k=x.currentProgram.getUniforms();x.uniformsList=_3.seqWithValue(k.seq,x.uniforms)}return x.uniformsList}function G8(x,k){let G=z.get(x);G.outputColorSpace=k.outputColorSpace,G.batching=k.batching,G.batchingColor=k.batchingColor,G.instancing=k.instancing,G.instancingColor=k.instancingColor,G.instancingMorph=k.instancingMorph,G.skinning=k.skinning,G.morphTargets=k.morphTargets,G.morphNormals=k.morphNormals,G.morphColors=k.morphColors,G.morphTargetsCount=k.morphTargetsCount,G.numClippingPlanes=k.numClippingPlanes,G.numIntersection=k.numClipIntersection,G.vertexAlphas=k.vertexAlphas,G.vertexTangents=k.vertexTangents,G.toneMapping=k.toneMapping}function CC(x,k){if(x.length===0)return null;if(x.length===1)return x[0].texture!==null?x[0]:null;f.setFromMatrixPosition(k.matrixWorld);for(let G=0,D=x.length;G<D;G++){let U=x[G];if(U.texture!==null&&U.boundingBox.containsPoint(f))return U}return null}function rC(x,k,G,D,U){k.isScene!==!0&&(k=R2),X.resetTextureUnits();let c1=k.fog,m1=D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial?k.environment:null,d1=N===null?w.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:W1.workingColorSpace,f1=D.isMeshStandardMaterial||D.isMeshLambertMaterial&&!D.envMap||D.isMeshPhongMaterial&&!D.envMap,g1=r1.get(D.envMap||m1,f1),B1=D.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,N1=!!G.attributes.tangent&&(!!D.normalMap||D.anisotropy>0),Z1=!!G.morphAttributes.position,t2=!!G.morphAttributes.normal,u2=!!G.morphAttributes.color,d2=v5;D.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(d2=w.toneMapping);let r2=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,P2=r2!==void 0?r2.length:0,h1=z.get(D),Y2=v.state.lights;if(Y1===!0&&($1===!0||x!==C1)){let V2=x===C1&&D.id===K;_1.setState(D,x,V2)}let X1=!1;D.version===h1.__version?(h1.needsLights&&h1.lightsStateVersion!==Y2.state.version||h1.outputColorSpace!==d1||U.isBatchedMesh&&h1.batching===!1||!U.isBatchedMesh&&h1.batching===!0||U.isBatchedMesh&&h1.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&h1.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&h1.instancing===!1||!U.isInstancedMesh&&h1.instancing===!0||U.isSkinnedMesh&&h1.skinning===!1||!U.isSkinnedMesh&&h1.skinning===!0||U.isInstancedMesh&&h1.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&h1.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&h1.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&h1.instancingMorph===!1&&U.morphTexture!==null||h1.envMap!==g1||D.fog===!0&&h1.fog!==c1||h1.numClippingPlanes!==void 0&&(h1.numClippingPlanes!==_1.numPlanes||h1.numIntersection!==_1.numIntersection)||h1.vertexAlphas!==B1||h1.vertexTangents!==N1||h1.morphTargets!==Z1||h1.morphNormals!==t2||h1.morphColors!==u2||h1.toneMapping!==d2||h1.morphTargetsCount!==P2||!!h1.lightProbeGrid!=v.state.lightProbeGridArray.length>0)&&(X1=!0):(X1=!0,h1.__version=D.version);let r5=h1.currentProgram;X1===!0&&(r5=B7(D,k,U),R&&D.isNodeMaterial&&R.onUpdateProgram(D,r5,h1));let y5=!1,t0=!1,U0=!1,H2=r5.getUniforms(),h2=h1.uniforms;if(h.useProgram(r5.program)&&(y5=!0,t0=!0,U0=!0),D.id!==K&&(K=D.id,t0=!0),h1.needsLights){let V2=CC(v.state.lightProbeGridArray,U);h1.lightProbeGrid!==V2&&(h1.lightProbeGrid=V2,t0=!0)}if(y5||C1!==x){h.buffers.depth.getReversed()&&x.reversedDepth!==!0&&(x._reversedDepth=!0,x.updateProjectionMatrix()),H2.setValue(P,"projectionMatrix",x.projectionMatrix),H2.setValue(P,"viewMatrix",x.matrixWorldInverse);let C0=H2.map.cameraPosition;C0!==void 0&&C0.setValue(P,v2.setFromMatrixPosition(x.matrixWorld)),y.logarithmicDepthBuffer&&H2.setValue(P,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(D.isMeshPhongMaterial||D.isMeshToonMaterial||D.isMeshLambertMaterial||D.isMeshBasicMaterial||D.isMeshStandardMaterial||D.isShaderMaterial)&&H2.setValue(P,"isOrthographic",x.isOrthographicCamera===!0),C1!==x&&(C1=x,t0=!0,U0=!0)}if(h1.needsLights&&(Y2.state.directionalShadowMap.length>0&&H2.setValue(P,"directionalShadowMap",Y2.state.directionalShadowMap,X),Y2.state.spotShadowMap.length>0&&H2.setValue(P,"spotShadowMap",Y2.state.spotShadowMap,X),Y2.state.pointShadowMap.length>0&&H2.setValue(P,"pointShadowMap",Y2.state.pointShadowMap,X)),U.isSkinnedMesh){H2.setOptional(P,U,"bindMatrix"),H2.setOptional(P,U,"bindMatrixInverse");let V2=U.skeleton;V2&&(V2.boneTexture===null&&V2.computeBoneTexture(),H2.setValue(P,"boneTexture",V2.boneTexture,X))}U.isBatchedMesh&&(H2.setOptional(P,U,"batchingTexture"),H2.setValue(P,"batchingTexture",U._matricesTexture,X),H2.setOptional(P,U,"batchingIdTexture"),H2.setValue(P,"batchingIdTexture",U._indirectTexture,X),H2.setOptional(P,U,"batchingColorTexture"),U._colorsTexture!==null&&H2.setValue(P,"batchingColorTexture",U._colorsTexture,X));let i0=G.morphAttributes;if((i0.position!==void 0||i0.normal!==void 0||i0.color!==void 0)&&E.update(U,G,r5),(t0||h1.receiveShadow!==U.receiveShadow)&&(h1.receiveShadow=U.receiveShadow,H2.setValue(P,"receiveShadow",U.receiveShadow)),(D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial)&&D.envMap===null&&k.environment!==null&&(h2.envMapIntensity.value=k.environmentIntensity),h2.dfgLUT!==void 0&&(h2.dfgLUT.value=qo()),t0){if(H2.setValue(P,"toneMappingExposure",w.toneMappingExposure),h1.needsLights&&HC(h2,U0),c1&&D.fog===!0&&S1.refreshFogUniforms(h2,c1),S1.refreshMaterialUniforms(h2,D,i1,H1,v.state.transmissionRenderTarget[x.id]),h1.needsLights&&h1.lightProbeGrid){let V2=h1.lightProbeGrid;h2.probesSH.value=V2.texture,h2.probesMin.value.copy(V2.boundingBox.min),h2.probesMax.value.copy(V2.boundingBox.max),h2.probesResolution.value.copy(V2.resolution)}_3.upload(P,z8(h1),h2,X)}if(D.isShaderMaterial&&D.uniformsNeedUpdate===!0&&(_3.upload(P,z8(h1),h2,X),D.uniformsNeedUpdate=!1),D.isSpriteMaterial&&H2.setValue(P,"center",U.center),H2.setValue(P,"modelViewMatrix",U.modelViewMatrix),H2.setValue(P,"normalMatrix",U.normalMatrix),H2.setValue(P,"modelMatrix",U.matrixWorld),D.uniformsGroups!==void 0){let V2=D.uniformsGroups;for(let C0=0,z0=V2.length;C0<z0;C0++){let W8=V2[C0];t1.update(W8,r5),t1.bind(W8,r5)}}return r5}function HC(x,k){x.ambientLightColor.needsUpdate=k,x.lightProbe.needsUpdate=k,x.directionalLights.needsUpdate=k,x.directionalLightShadows.needsUpdate=k,x.pointLights.needsUpdate=k,x.pointLightShadows.needsUpdate=k,x.spotLights.needsUpdate=k,x.spotLightShadows.needsUpdate=k,x.rectAreaLights.needsUpdate=k,x.hemisphereLights.needsUpdate=k}function nC(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(x,k,G){let D=z.get(x);D.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,D.__autoAllocateDepthBuffer===!1&&(D.__useRenderToTexture=!1),z.get(x.texture).__webglTexture=k,z.get(x.depthTexture).__webglTexture=D.__autoAllocateDepthBuffer?void 0:G,D.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,k){let G=z.get(x);G.__webglFramebuffer=k,G.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(x,k=0,G=0){N=x,I=k,B=G;let D=null,U=!1,c1=!1;if(x){let d1=z.get(x);if(d1.__useDefaultFramebuffer!==void 0){h.bindFramebuffer(P.FRAMEBUFFER,d1.__webglFramebuffer),n1.copy(x.viewport),u1.copy(x.scissor),F1=x.scissorTest,h.viewport(n1),h.scissor(u1),h.setScissorTest(F1),K=-1;return}else if(d1.__webglFramebuffer===void 0)X.setupRenderTarget(x);else if(d1.__hasExternalTextures)X.rebindTextures(x,z.get(x.texture).__webglTexture,z.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){let B1=x.depthTexture;if(d1.__boundDepthTexture!==B1){if(B1!==null&&z.has(B1)&&(x.width!==B1.image.width||x.height!==B1.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");X.setupDepthRenderbuffer(x)}}let f1=x.texture;(f1.isData3DTexture||f1.isDataArrayTexture||f1.isCompressedArrayTexture)&&(c1=!0);let g1=z.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(g1[k])?D=g1[k][G]:D=g1[k],U=!0):x.samples>0&&X.useMultisampledRTT(x)===!1?D=z.get(x).__webglMultisampledFramebuffer:Array.isArray(g1)?D=g1[G]:D=g1,n1.copy(x.viewport),u1.copy(x.scissor),F1=x.scissorTest}else n1.copy(O1).multiplyScalar(i1).floor(),u1.copy(p2).multiplyScalar(i1).floor(),F1=G1;if(G!==0&&(D=W),h.bindFramebuffer(P.FRAMEBUFFER,D)&&h.drawBuffers(x,D),h.viewport(n1),h.scissor(u1),h.setScissorTest(F1),U){let d1=z.get(x.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+k,d1.__webglTexture,G)}else if(c1){let d1=k;for(let f1=0;f1<x.textures.length;f1++){let g1=z.get(x.textures[f1]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+f1,g1.__webglTexture,G,d1)}}else if(x!==null&&G!==0){let d1=z.get(x.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,d1.__webglTexture,G)}K=-1},this.readRenderTargetPixels=function(x,k,G,D,U,c1,m1,d1=0){if(!(x&&x.isWebGLRenderTarget)){w1("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let f1=z.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&m1!==void 0&&(f1=f1[m1]),f1){h.bindFramebuffer(P.FRAMEBUFFER,f1);try{let g1=x.textures[d1],B1=g1.format,N1=g1.type;if(x.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+d1),!y.textureFormatReadable(B1)){w1("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!y.textureTypeReadable(N1)){w1("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=x.width-D&&G>=0&&G<=x.height-U&&P.readPixels(k,G,D,U,s1.convert(B1),s1.convert(N1),c1)}finally{let g1=N!==null?z.get(N).__webglFramebuffer:null;h.bindFramebuffer(P.FRAMEBUFFER,g1)}}},this.readRenderTargetPixelsAsync=async function(x,k,G,D,U,c1,m1,d1=0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let f1=z.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&m1!==void 0&&(f1=f1[m1]),f1)if(k>=0&&k<=x.width-D&&G>=0&&G<=x.height-U){h.bindFramebuffer(P.FRAMEBUFFER,f1);let g1=x.textures[d1],B1=g1.format,N1=g1.type;if(x.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+d1),!y.textureFormatReadable(B1))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!y.textureTypeReadable(N1))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Z1=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Z1),P.bufferData(P.PIXEL_PACK_BUFFER,c1.byteLength,P.STREAM_READ),P.readPixels(k,G,D,U,s1.convert(B1),s1.convert(N1),0);let t2=N!==null?z.get(N).__webglFramebuffer:null;h.bindFramebuffer(P.FRAMEBUFFER,t2);let u2=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await tt(P,u2,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Z1),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,c1),P.deleteBuffer(Z1),P.deleteSync(u2),c1}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,k=null,G=0){let D=Math.pow(2,-G),U=Math.floor(x.image.width*D),c1=Math.floor(x.image.height*D),m1=k!==null?k.x:0,d1=k!==null?k.y:0;X.setTexture2D(x,0),P.copyTexSubImage2D(P.TEXTURE_2D,G,0,0,m1,d1,U,c1),h.unbindTexture()},this.copyTextureToTexture=function(x,k,G=null,D=null,U=0,c1=0){let m1,d1,f1,g1,B1,N1,Z1,t2,u2,d2=x.isCompressedTexture?x.mipmaps[c1]:x.image;if(G!==null)m1=G.max.x-G.min.x,d1=G.max.y-G.min.y,f1=G.isBox3?G.max.z-G.min.z:1,g1=G.min.x,B1=G.min.y,N1=G.isBox3?G.min.z:0;else{let h2=Math.pow(2,-U);m1=Math.floor(d2.width*h2),d1=Math.floor(d2.height*h2),x.isDataArrayTexture?f1=d2.depth:x.isData3DTexture?f1=Math.floor(d2.depth*h2):f1=1,g1=0,B1=0,N1=0}D!==null?(Z1=D.x,t2=D.y,u2=D.z):(Z1=0,t2=0,u2=0);let r2=s1.convert(k.format),P2=s1.convert(k.type),h1;k.isData3DTexture?(X.setTexture3D(k,0),h1=P.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(X.setTexture2DArray(k,0),h1=P.TEXTURE_2D_ARRAY):(X.setTexture2D(k,0),h1=P.TEXTURE_2D),h.activeTexture(P.TEXTURE0),h.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,k.flipY),h.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),h.pixelStorei(P.UNPACK_ALIGNMENT,k.unpackAlignment);let Y2=h.getParameter(P.UNPACK_ROW_LENGTH),X1=h.getParameter(P.UNPACK_IMAGE_HEIGHT),r5=h.getParameter(P.UNPACK_SKIP_PIXELS),y5=h.getParameter(P.UNPACK_SKIP_ROWS),t0=h.getParameter(P.UNPACK_SKIP_IMAGES);h.pixelStorei(P.UNPACK_ROW_LENGTH,d2.width),h.pixelStorei(P.UNPACK_IMAGE_HEIGHT,d2.height),h.pixelStorei(P.UNPACK_SKIP_PIXELS,g1),h.pixelStorei(P.UNPACK_SKIP_ROWS,B1),h.pixelStorei(P.UNPACK_SKIP_IMAGES,N1);let U0=x.isDataArrayTexture||x.isData3DTexture,H2=k.isDataArrayTexture||k.isData3DTexture;if(x.isDepthTexture){let h2=z.get(x),i0=z.get(k),V2=z.get(h2.__renderTarget),C0=z.get(i0.__renderTarget);h.bindFramebuffer(P.READ_FRAMEBUFFER,V2.__webglFramebuffer),h.bindFramebuffer(P.DRAW_FRAMEBUFFER,C0.__webglFramebuffer);for(let z0=0;z0<f1;z0++)U0&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,z.get(x).__webglTexture,U,N1+z0),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,z.get(k).__webglTexture,c1,u2+z0)),P.blitFramebuffer(g1,B1,m1,d1,Z1,t2,m1,d1,P.DEPTH_BUFFER_BIT,P.NEAREST);h.bindFramebuffer(P.READ_FRAMEBUFFER,null),h.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(U!==0||x.isRenderTargetTexture||z.has(x)){let h2=z.get(x),i0=z.get(k);h.bindFramebuffer(P.READ_FRAMEBUFFER,$),h.bindFramebuffer(P.DRAW_FRAMEBUFFER,_);for(let V2=0;V2<f1;V2++)U0?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,h2.__webglTexture,U,N1+V2):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,h2.__webglTexture,U),H2?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,i0.__webglTexture,c1,u2+V2):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,i0.__webglTexture,c1),U!==0?P.blitFramebuffer(g1,B1,m1,d1,Z1,t2,m1,d1,P.COLOR_BUFFER_BIT,P.NEAREST):H2?P.copyTexSubImage3D(h1,c1,Z1,t2,u2+V2,g1,B1,m1,d1):P.copyTexSubImage2D(h1,c1,Z1,t2,g1,B1,m1,d1);h.bindFramebuffer(P.READ_FRAMEBUFFER,null),h.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else H2?x.isDataTexture||x.isData3DTexture?P.texSubImage3D(h1,c1,Z1,t2,u2,m1,d1,f1,r2,P2,d2.data):k.isCompressedArrayTexture?P.compressedTexSubImage3D(h1,c1,Z1,t2,u2,m1,d1,f1,r2,d2.data):P.texSubImage3D(h1,c1,Z1,t2,u2,m1,d1,f1,r2,P2,d2):x.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,c1,Z1,t2,m1,d1,r2,P2,d2.data):x.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,c1,Z1,t2,d2.width,d2.height,r2,d2.data):P.texSubImage2D(P.TEXTURE_2D,c1,Z1,t2,m1,d1,r2,P2,d2);h.pixelStorei(P.UNPACK_ROW_LENGTH,Y2),h.pixelStorei(P.UNPACK_IMAGE_HEIGHT,X1),h.pixelStorei(P.UNPACK_SKIP_PIXELS,r5),h.pixelStorei(P.UNPACK_SKIP_ROWS,y5),h.pixelStorei(P.UNPACK_SKIP_IMAGES,t0),c1===0&&k.generateMipmaps&&P.generateMipmap(h1),h.unbindTexture()},this.initRenderTarget=function(x){z.get(x).__webglFramebuffer===void 0&&X.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?X.setTextureCube(x,0):x.isData3DTexture?X.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?X.setTexture2DArray(x,0):X.setTexture2D(x,0),h.unbindTexture()},this.resetState=function(){I=0,B=0,N=null,h.reset(),p1.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return A5}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=W1._getDrawingBufferColorSpace(e),t.unpackColorSpace=W1._getUnpackColorSpace()}};var It={type:"change"},m8={type:"start"},Ft={type:"end"},D9=new s0,Bt=new n5,Yo=Math.cos(70*J6.DEG2RAD),_2=new O,X2=2*Math.PI,i2={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},h8=1e-6,N9=class extends c7{constructor(e,t=null){super(e,t),this.state=i2.NONE,this.target=new O,this.cursor=new O,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:p0.ROTATE,MIDDLE:p0.DOLLY,RIGHT:p0.PAN},this.touches={ONE:u0.ROTATE,TWO:u0.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new O,this._lastQuaternion=new J2,this._lastTargetPosition=new O,this._quat=new J2().setFromUnitVectors(e.up,new O(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new x3,this._sphericalDelta=new x3,this._scale=1,this._panOffset=new O,this._rotateStart=new x1,this._rotateEnd=new x1,this._rotateDelta=new x1,this._panStart=new x1,this._panEnd=new x1,this._panDelta=new x1,this._dollyStart=new x1,this._dollyEnd=new x1,this._dollyDelta=new x1,this._dollyDirection=new O,this._mouse=new x1,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Qo.bind(this),this._onPointerDown=Ko.bind(this),this._onPointerUp=Jo.bind(this),this._onContextMenu=Ha.bind(this),this._onMouseWheel=ta.bind(this),this._onKeyDown=ia.bind(this),this._onTouchStart=Ca.bind(this),this._onTouchMove=ra.bind(this),this._onMouseDown=jo.bind(this),this._onMouseMove=ea.bind(this),this._interceptControlDown=na.bind(this),this._interceptControlUp=Va.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction=""}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(It),this.update(),this.state=i2.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;_2.copy(t).sub(this.target),_2.applyQuaternion(this._quat),this._spherical.setFromVector3(_2),this.autoRotate&&this.state===i2.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=X2:i>Math.PI&&(i-=X2),r<-Math.PI?r+=X2:r>Math.PI&&(r-=X2),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let H=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let n=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),H=n!=this._spherical.radius}if(_2.setFromSpherical(this._spherical),_2.applyQuaternion(this._quatInverse),t.copy(this.target).add(_2),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let n=null;if(this.object.isPerspectiveCamera){let V=_2.length();n=this._clampDistance(V*this._scale);let o=V-n;this.object.position.addScaledVector(this._dollyDirection,o),this.object.updateMatrixWorld(),H=!!o}else if(this.object.isOrthographicCamera){let V=new O(this._mouse.x,this._mouse.y,0);V.unproject(this.object);let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),H=o!==this.object.zoom;let a=new O(this._mouse.x,this._mouse.y,0);a.unproject(this.object),this.object.position.sub(a).add(V),this.object.updateMatrixWorld(),n=_2.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;n!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(n).add(this.object.position):(D9.origin.copy(this.object.position),D9.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(D9.direction))<Yo?this.object.lookAt(this.target):(Bt.setFromNormalAndCoplanarPoint(this.object.up,this.target),D9.intersectPlane(Bt,this.target))))}else if(this.object.isOrthographicCamera){let n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),n!==this.object.zoom&&(this.object.updateProjectionMatrix(),H=!0)}return this._scale=1,this._performCursorZoom=!1,H||this._lastPosition.distanceToSquared(this.object.position)>h8||8*(1-this._lastQuaternion.dot(this.object.quaternion))>h8||this._lastTargetPosition.distanceToSquared(this.target)>h8?(this.dispatchEvent(It),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?X2/60*this.autoRotateSpeed*e:X2/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){_2.setFromMatrixColumn(t,0),_2.multiplyScalar(-e),this._panOffset.add(_2)}_panUp(e,t){this.screenSpacePanning===!0?_2.setFromMatrixColumn(t,1):(_2.setFromMatrixColumn(t,0),_2.crossVectors(this.object.up,_2)),_2.multiplyScalar(e),this._panOffset.add(_2)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;_2.copy(r).sub(this.target);let H=_2.length();H*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*H/i.clientHeight,this.object.matrix),this._panUp(2*t*H/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),r=e-i.left,H=t-i.top,n=i.width,V=i.height;this._mouse.x=r/n*2-1,this._mouse.y=-(H/V)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(X2*this._rotateDelta.x/t.clientHeight),this._rotateUp(X2*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(X2*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-X2*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(X2*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-X2*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(i,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,H=Math.sqrt(i*i+r*r);this._dollyStart.set(0,H)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),H=.5*(e.pageY+i.y);this._rotateEnd.set(r,H)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(X2*this._rotateDelta.x/t.clientHeight),this._rotateUp(X2*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,H=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,H),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let n=(e.pageX+t.x)*.5,V=(e.pageY+t.y)*.5;this._updateZoomParameters(n,V)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new x1,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function Ko(C){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(C.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(C)&&(this._addPointer(C),C.pointerType==="touch"?this._onTouchStart(C):this._onMouseDown(C),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Qo(C){this.enabled!==!1&&(C.pointerType==="touch"?this._onTouchMove(C):this._onMouseMove(C))}function Jo(C){switch(this._removePointer(C),this._pointers.length){case 0:this.domElement.releasePointerCapture(C.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Ft),this.state=i2.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function jo(C){let e;switch(C.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case p0.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(C),this.state=i2.DOLLY;break;case p0.ROTATE:if(C.ctrlKey||C.metaKey||C.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(C),this.state=i2.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(C),this.state=i2.ROTATE}break;case p0.PAN:if(C.ctrlKey||C.metaKey||C.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(C),this.state=i2.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(C),this.state=i2.PAN}break;default:this.state=i2.NONE}this.state!==i2.NONE&&this.dispatchEvent(m8)}function ea(C){switch(this.state){case i2.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(C);break;case i2.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(C);break;case i2.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(C);break}}function ta(C){this.enabled===!1||this.enableZoom===!1||this.state!==i2.NONE||(C.preventDefault(),this.dispatchEvent(m8),this._handleMouseWheel(this._customWheelEvent(C)),this.dispatchEvent(Ft))}function ia(C){this.enabled!==!1&&this._handleKeyDown(C)}function Ca(C){switch(this._trackPointer(C),this._pointers.length){case 1:switch(this.touches.ONE){case u0.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(C),this.state=i2.TOUCH_ROTATE;break;case u0.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(C),this.state=i2.TOUCH_PAN;break;default:this.state=i2.NONE}break;case 2:switch(this.touches.TWO){case u0.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(C),this.state=i2.TOUCH_DOLLY_PAN;break;case u0.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(C),this.state=i2.TOUCH_DOLLY_ROTATE;break;default:this.state=i2.NONE}break;default:this.state=i2.NONE}this.state!==i2.NONE&&this.dispatchEvent(m8)}function ra(C){switch(this._trackPointer(C),this.state){case i2.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(C),this.update();break;case i2.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(C),this.update();break;case i2.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(C),this.update();break;case i2.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(C),this.update();break;default:this.state=i2.NONE}}function Ha(C){this.enabled!==!1&&C.preventDefault()}function na(C){C.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Va(C){C.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function v0(C,e=!1){let t=C[0].index!==null,i=new Set(Object.keys(C[0].attributes)),r=new Set(Object.keys(C[0].morphAttributes)),H={},n={},V=C[0].morphTargetsRelative,o=new x2,a=0;for(let L=0;L<C.length;++L){let d=C[L],s=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+L+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let M in d.attributes){if(!i.has(M))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+L+'. All geometries must have compatible attributes; make sure "'+M+'" attribute exists among all geometries, or in none of them.'),null;H[M]===void 0&&(H[M]=[]),H[M].push(d.attributes[M]),s++}if(s!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+L+". Make sure all geometries have the same number of attributes."),null;if(V!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+L+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let M in d.morphAttributes){if(!r.has(M))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+L+".  .morphAttributes must be consistent throughout all geometries."),null;n[M]===void 0&&(n[M]=[]),n[M].push(d.morphAttributes[M])}if(e){let M;if(t)M=d.index.count;else if(d.attributes.position!==void 0)M=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+L+". The geometry must have either an index or a position attribute"),null;o.addGroup(a,M,L),a+=M}}if(t){let L=0,d=[];for(let s=0;s<C.length;++s){let M=C[s].index;for(let l=0;l<M.count;++l)d.push(M.getX(l)+L);L+=C[s].attributes.position.count}o.setIndex(d)}for(let L in H){let d=Dt(H[L]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+L+" attribute."),null;o.setAttribute(L,d)}for(let L in n){let d=n[L][0].length;if(d!==0){o.morphAttributes=o.morphAttributes||{},o.morphAttributes[L]=[];for(let s=0;s<d;++s){let M=[];for(let u=0;u<n[L].length;++u)M.push(n[L][u][s]);let l=Dt(M);if(!l)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+L+" morphAttribute."),null;o.morphAttributes[L].push(l)}}}return o}function Dt(C){let e,t,i,r=-1,H=0;for(let a=0;a<C.length;++a){let L=C[a];if(e===void 0&&(e=L.array.constructor),e!==L.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=L.itemSize),t!==L.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=L.normalized),i!==L.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=L.gpuType),r!==L.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;H+=L.count*t}let n=new e(H),V=new c2(n,t,i),o=0;for(let a=0;a<C.length;++a){let L=C[a];if(L.isInterleavedBufferAttribute){let d=o/t;for(let s=0,M=L.count;s<M;s++)for(let l=0;l<t;l++){let u=L.getComponent(s,l);V.setComponent(s+d,l,u)}}else n.set(L.array,o);o+=L.count*t}return r!==void 0&&(V.gpuType=r),V}var _7=new O;function M5(C,e,t,i,r,H){let n=2*Math.PI*r/4,V=Math.max(H-2*r,0),o=Math.PI/4;_7.copy(e),_7[i]=0,_7.normalize();let a=.5*n/(n+V),L=1-_7.angleTo(C)/o;return Math.sign(_7[t])===1?L*a:V/(n+V)+a+a*(1-L)}var U9=class C extends o5{constructor(e=1,t=1,i=1,r=2,H=.1){let n=r*2+1;if(H=Math.min(e/2,t/2,i/2,H),super(1,1,1,n,n,n),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:r,radius:H},n===1)return;let V=this.toNonIndexed();this.index=null,this.attributes.position=V.attributes.position,this.attributes.normal=V.attributes.normal,this.attributes.uv=V.attributes.uv;let o=new O,a=new O,L=new O(e,t,i).divideScalar(2).subScalar(H),d=this.attributes.position.array,s=this.attributes.normal.array,M=this.attributes.uv.array,l=d.length/6,u=new O,c=.5/n;for(let p=0,A=0;p<d.length;p+=3,A+=2)switch(o.fromArray(d,p),a.copy(o),a.x-=Math.sign(a.x)*c,a.y-=Math.sign(a.y)*c,a.z-=Math.sign(a.z)*c,a.normalize(),d[p+0]=L.x*Math.sign(o.x)+a.x*H,d[p+1]=L.y*Math.sign(o.y)+a.y*H,d[p+2]=L.z*Math.sign(o.z)+a.z*H,s[p+0]=a.x,s[p+1]=a.y,s[p+2]=a.z,Math.floor(p/l)){case 0:u.set(1,0,0),M[A+0]=M5(u,a,"z","y",H,i),M[A+1]=1-M5(u,a,"y","z",H,t);break;case 1:u.set(-1,0,0),M[A+0]=1-M5(u,a,"z","y",H,i),M[A+1]=1-M5(u,a,"y","z",H,t);break;case 2:u.set(0,1,0),M[A+0]=1-M5(u,a,"x","z",H,e),M[A+1]=M5(u,a,"z","x",H,i);break;case 3:u.set(0,-1,0),M[A+0]=1-M5(u,a,"x","z",H,e),M[A+1]=1-M5(u,a,"z","x",H,i);break;case 4:u.set(0,0,1),M[A+0]=1-M5(u,a,"x","y",H,e),M[A+1]=1-M5(u,a,"y","x",H,t);break;case 5:u.set(0,0,-1),M[A+0]=M5(u,a,"x","y",H,e),M[A+1]=1-M5(u,a,"y","x",H,t);break}}static fromJSON(e){return new C(e.width,e.height,e.depth,e.segments,e.radius)}};var D2=C=>Math.round(C*100)/100,oa=0,q2=(C="i")=>C+Date.now().toString(36).slice(-5)+(oa++).toString(36),w3=()=>({v:1,name:"",season:"auto",floors:[]});function J5(C){let e=C.rooms;return e.length?{x0:Math.min(...e.map(t=>t.x)),y0:Math.min(...e.map(t=>t.y)),x1:Math.max(...e.map(t=>t.x+t.w)),y1:Math.max(...e.map(t=>t.y+t.d))}:{x0:0,y0:0,x1:6,y1:6}}var l5=(C,e,t)=>C.rooms.filter(r=>e>=r.x&&e<=r.x+r.w&&t>=r.y&&t<=r.y+r.d).sort((r,H)=>r.w*r.d-H.w*H.d)[0];function k5(C){let e=new Map,t=(r,H,n,V,o)=>{let a=r+Math.round(H*20);e.has(a)||e.set(a,{o:r,c:D2(H),segs:[]}),e.get(a).segs.push({a:D2(n),b:D2(V),side:o})};for(let r of C.rooms)r.outdoor||(t("h",r.y,r.x,r.x+r.w,1),t("h",r.y+r.d,r.x,r.x+r.w,-1),t("v",r.x,r.y,r.y+r.d,1),t("v",r.x+r.w,r.y,r.y+r.d,-1));let i=[];for(let{o:r,c:H,segs:n}of e.values()){let V=[...new Set(n.flatMap(a=>[a.a,a.b]))].sort((a,L)=>a-L),o=null;for(let a=0;a<V.length-1;a++){let L=(V[a]+V[a+1])/2,d=n.filter(l=>l.a<L&&l.b>L),s=new Set(d.map(l=>l.side)),M=d.length?s.size===2?0:-[...s][0]:null;o&&M===o.ext?o.b=V[a+1]:(o&&i.push(o),o=M===null?null:{o:r,c:H,a:V[a],b:V[a+1],ext:M})}o&&i.push(o)}return i}var T3=(C,e)=>{let t=e.dir==="h"?e.y:e.x,i=e.dir==="h"?e.x:e.y;return C.o===e.dir&&Math.abs(C.c-t)<.15&&i>C.a&&i<C.b};function O3(C){let e=[];for(let t of k5(C)){let i=C.openings.filter(H=>T3(t,H)).map(H=>{let n=H.dir==="h"?H.x:H.y;return{op:H,a:Math.max(t.a,n-H.w/2),b:Math.min(t.b,n+H.w/2)}}).sort((H,n)=>H.a-n.a),r=t.a-.12/2;for(let{op:H,a:n,b:V}of i)n>r&&e.push({...t,a:r,b:n,h:1.3}),H.type==="window"&&e.push({...t,a:n,b:V,h:.82}),r=Math.max(r,V);t.b+.12/2>r&&e.push({...t,a:r,b:t.b+.12/2,h:1.3})}return e}function A8(C,e,t,i=.8){let r=null;for(let H of k5(C)){let n=H.o==="h"?e:t,V=Math.abs((H.o==="h"?t:e)-H.c);n<H.a-.2||n>H.b+.2||V>i||(!r||V<r.off)&&(r={w:H,off:V,along:n})}return r}function z9({w:C,along:e},t){let i=C.b-C.a,r=Math.min(t,Math.max(.4,i-.2)),H=D2(Math.min(C.b-r/2-.08,Math.max(C.a+r/2+.08,e)));return C.o==="h"?{dir:"h",x:H,y:C.c,w:r}:{dir:"v",x:C.c,y:H,w:r}}var aa=[["outdoor",/terrasse|have\b|haven|altan|balkon|gård|forhave|baghave|garden|patio|balcony|terrace|yard|deck|outdoor|udenfor|ude\b/i,14],["bath",/bad|toilet|\bwc\b|bath|shower|gæstetoilet/i,5],["kitchen",/køkken|kokken|kitchen|alrum/i,13],["bed",/sove|bedroom|gæste|guest/i,13],["kid",/børne|barn|kid|nursery|child|teen/i,10],["office",/kontor|office|study|arbejds|værksted|workshop|hobby|3d/i,9],["hall",/entr|gang|hall|repos|corridor|landing|trappe|stair|bryggers|utility|laundry/i,7],["living",/stue|living|lounge|spise|dining|tv/i,22]];function G9(C){for(let[e,t,i]of aa)if(t.test(C))return{kind:e,m2:i};return{kind:"room",m2:10}}function w7(C,e,t,i,r,H){if(C.length===1){H.push({...C[0],x:D2(e),y:D2(t),w:D2(i),d:D2(r)});return}let n=C.reduce((s,M)=>s+M.m2,0),V=0,o=1,a=1/0;for(let s=1;s<C.length;s++){V+=C[s-1].m2;let M=Math.abs(V-n/2);M<a&&(a=M,o=s)}let L=C.slice(0,o).reduce((s,M)=>s+M.m2,0)/n,d=s=>Math.round(s*10)/10;if(i>=r){let s=d(i*L);w7(C.slice(0,o),e,t,s,r,H),w7(C.slice(o),e+s,t,i-s,r,H)}else{let s=d(r*L);w7(C.slice(0,o),e,t,i,s,H),w7(C.slice(o),e,t+s,i,r-s,H)}}function Ut(C,e="",t=null){let i={...w3(),name:e};for(let r of C){if(!r.areas.length)continue;let H=r.areas.map(M=>({a:M,...G9(M.name)})),n=H.filter(M=>M.kind!=="outdoor").sort((M,l)=>M.m2-l.m2),V=n.reduce((M,l)=>M+l.m2,0),o=t?.w||Math.round(Math.sqrt((V||16)*1.2)*10)/10,a=t?.d||Math.round((V||16)/o*10)/10,L=[];n.length&&w7(n,0,0,o,a,L);let d=H.filter(M=>M.kind==="outdoor");d.forEach((M,l)=>L.push({...M,x:D2(o/d.length*l),y:n.length?a:0,w:D2(o/d.length),d:2.6}));let s={id:q2("f"),name:r.name,rooms:[],openings:[],items:[]};for(let M of L)s.rooms.push({id:q2("r"),name:M.a.name,area:M.a.id,kind:M.kind,x:M.x,y:M.y,w:M.w,d:M.d,...M.kind==="outdoor"&&{outdoor:!0}});f8(s),s.rooms.forEach(M=>{let l=r.areas.find(u=>u.id===M.area);x8(s,M,l)}),i.floors.length||La(s),s.rooms.forEach(M=>S8(s,M,r.areas.find(l=>l.id===M.area))),i.floors.push(s)}return i}function f8(C){let e=C.rooms.filter(n=>!n.outdoor);if(!e.length)return;let t=[];for(let n=0;n<e.length;n++)for(let V=n+1;V<e.length;V++){let o=e[n],a=e[V],L=Math.min(o.x+o.w,a.x+a.w)-Math.max(o.x,a.x),d=Math.min(o.y+o.d,a.y+a.d)-Math.max(o.y,a.y),s=(M,l)=>Math.abs(M-l)<.06;L>1&&(s(o.y+o.d,a.y)||s(a.y+a.d,o.y))&&t.push({i:n,j:V,len:L,dir:"h",x:Math.max(o.x,a.x)+L/2,y:s(o.y+o.d,a.y)?a.y:o.y}),d>1&&(s(o.x+o.w,a.x)||s(a.x+a.w,o.x))&&t.push({i:n,j:V,len:d,dir:"v",y:Math.max(o.y,a.y)+d/2,x:s(o.x+o.w,a.x)?a.x:o.x})}let i=n=>n.kind==="hall"?3:n.kind==="living"?2:n.kind==="bath"?-2:0;t.sort((n,V)=>i(e[V.i])+i(e[V.j])-i(e[n.i])-i(e[n.j])||V.len-n.len);let r=e.map((n,V)=>V),H=n=>r[n]===n?n:H(r[n]);for(let n of t)H(n.i)!==H(n.j)&&(r[H(n.i)]=H(n.j),C.openings.push({id:q2("o"),type:"door",dir:n.dir,x:D2(n.x),y:D2(n.y),w:.85}))}function La(C){let e=k5(C).filter(i=>i.ext);if(C.openings.some(i=>i.type==="door"&&e.some(r=>T3(r,i))))return;let t=C.rooms.find(i=>i.kind==="hall")||C.rooms.find(i=>!i.outdoor);t&&x8(C,t,{doors:[null],windows:[]},!1)}function x8(C,e,t,i=!0){if(e.outdoor)return;let r=a=>a.o==="h"?(Math.abs(a.c-e.y)<.06||Math.abs(a.c-e.y-e.d)<.06)&&a.a<e.x+e.w&&a.b>e.x:(Math.abs(a.c-e.x)<.06||Math.abs(a.c-e.x-e.w)<.06)&&a.a<e.y+e.d&&a.b>e.y,H=k5(C).filter(a=>a.ext&&r(a)).map(a=>{let[L,d]=a.o==="h"?[e.x,e.x+e.w]:[e.y,e.y+e.d];return{...a,a:Math.max(a.a,L),b:Math.min(a.b,d)}}).sort((a,L)=>L.b-L.a-(a.b-a.a));if(!H.length)return;let n=t.doors.map(a=>["door",a]),V=t.windows.map(a=>["window",a]);i&&!V.length&&e.kind!=="hall"&&V.push(["window",null]);let o=[...n,...V].slice(0,6);o.forEach(([a,L],d)=>{let s=H[d%H.length],M=o.filter((p,A)=>A%H.length===d%H.length).length,l=Math.floor(d/H.length),u=s.a+(s.b-s.a)*(l+1)/(M+1),c=a==="door"?.95:Math.min(1.6,(s.b-s.a)*.45);s.b-s.a<.9||C.openings.push({id:q2("o"),type:a,...z9({w:s,along:u},c),...L&&{entity:L}})})}var v8={bed:[1.7,2.1],single:[.95,2.05],sofa:[2.1,.92],armchair:[.85,.85],table:[1.6,.9],roundtable:[1.1,1.1],coffee:[1,.6],chair:[.46,.48],desk:[1.4,.7],counter:[2.4,.62],island:[1.7,.8],fridge:[.62,.64],stove:[.6,.62],dishwasher:[.6,.62],washer:[.6,.62],wardrobe:[1.6,.6],shelf:[1,.34],dresser:[1.2,.45],toilet:[.4,.66],sink:[.8,.46],shower:[.9,.9],bathtub:[1.7,.75],tv:[1.5,.4],plant:[.45,.45],rug:[2.2,1.6],lamp:[.4,.4],floorlamp:[.35,.35],speaker:[.22,.22],vacuum:[.35,.35],printer3d:[.55,.55],radiator:[1,.12],fireplace:[1,.45],stairs:[.95,2.4],lounger:[.7,1.8],tree:[1.4,1.4],hedge:[2,.45],bbq:[.6,.6],car:[1.8,4.2],bike:[.5,1.7],sensor:[.12,.12],plug:[.12,.12]},Q5=C=>{let[e,t]=v8[C.kind]||[.4,.4],i=C.w||e,r=C.d||t;return(C.rot||0)%180?[r,i]:[i,r]};function W9(C,e){let t=C.items.filter(V=>!["rug","lamp"].includes(V.kind)&&l5(C,V.x,V.y)===e).map(V=>{let[o,a]=Q5(V);return{x:V.x,y:V.y,w:o,d:a}}),i=(V,o,a,L,d)=>{if(V-a/2<e.x||V+a/2>e.x+e.w||o-L/2<e.y||o+L/2>e.y+e.d)return!1;for(let s of C.openings){if(s.type==="window")continue;let M=s.dir==="h"?s.w/2:.75,l=s.dir==="h"?.75:s.w/2;if(Math.abs(s.x-V)<M+a/2&&Math.abs(s.y-o)<l+L/2)return!1}return d||!t.some(s=>Math.abs(s.x-V)<(s.w+a)/2&&Math.abs(s.y-o)<(s.d+L)/2)},r=(V,o,a,L=0,d={},s=!1)=>{let[M,l]=Q5({kind:V,rot:L,...d});if(!i(o,a,M,l,s))return null;let u={id:q2("t"),kind:V,x:D2(o),y:D2(a),rot:L,...d};return C.items.push(u),s||t.push({x:o,y:a,w:M,d:l}),u},H=.1;return{put:r,wall:(V,o=[0,180,90,270],a={},L=[.5,.2,.8,0,1])=>{for(let d of o)for(let s of L){let[M,l]=Q5({kind:V,rot:d,...a}),u=e.x+H+M/2+(e.w-2*H-M)*s,c=e.y+H+l/2+(e.d-2*H-l)*s,p={0:[u,e.y+H+l/2],180:[u,e.y+e.d-H-l/2],90:[e.x+H+M/2,c],270:[e.x+e.w-H-M/2,c]}[d],A=r(V,...p,d,a);if(A)return A}return null}}}var sa={lights:[],windows:[],doors:[],things:[]};function S8(C,e,t=sa){let{put:i,wall:r}=W9(C,e),H=e.x+e.w/2,n=e.y+e.d/2,V=t.things.filter(L=>L.kind==="tv"||L.kind==="speaker"),o=t.things.find(L=>L.kind==="tv");switch(e.kind){case"kitchen":r("counter",[0,90,270,180],{w:Math.min(3,Math.max(1.4,Math.max(e.w,e.d)*.6))},[0,1,.5]),r("fridge",[0,90,270,180],{},[1,0,.8]),e.w*e.d>11&&Nt(i,H,n+.4);break;case"living":{let L=e.w>=e.d,d=r("tv",L?[270,90]:[0,180],o?{entity:o.entity}:{});if(d){let[s,M]={0:[0,1],180:[0,-1],90:[1,0],270:[-1,0]}[d.rot],l=Math.min(3,(s?e.w:e.d)-1.1);i("rug",d.x+s*l*.6,d.y+M*l*.6,s?90:0,{},!0),i("sofa",d.x+s*l,d.y+M*l,(d.rot+180)%360),i("coffee",d.x+s*l*.62,d.y+M*l*.62,s?90:0)}e.w*e.d>20&&Nt(i,L?e.x+1.4:H,L?n:e.y+e.d-1.4),r("shelf"),b7(i,e,"plant");break}case"bed":r("bed"),r("wardrobe",[180,90,270,0]),b7(i,e,"plant");break;case"kid":r("single",[0,90,270,180],{},[0,1,.5]),r("desk",[180,270,90,0]),i("rug",H,n,0,{w:1.5,d:1.2},!0),r("shelf");break;case"office":{let L=r("desk");if(L){let d={0:[0,.65],180:[0,-.65],90:[.65,0],270:[-.65,0]}[L.rot];i("chair",L.x+d[0],L.y+d[1],(L.rot+180)%360)}r("shelf",[180,90,270,0]),b7(i,e,"plant");break}case"bath":r("toilet",void 0,{},[.15,.85,.5]),r("sink"),r("shower",void 0,{},[0,1]);break;case"hall":r("dresser",void 0,{w:.9,d:.35});break;case"outdoor":i("table",H,n),i("lounger",e.x+e.w-.9,n),b7(i,e,"plant");break;default:r("dresser"),b7(i,e,"plant")}let a=t.lights.length;t.lights.slice(0,6).forEach((L,d)=>{let s=(d+1)/(a+1);i("lamp",e.w>=e.d?e.x+e.w*s:H,e.w>=e.d?n:e.y+e.d*s,0,{entity:L},!0)});for(let L of t.things)L.kind==="tv"&&e.kind==="living"&&L===o||(V.includes(L)&&L.kind==="tv"?r("tv",void 0,{w:1,entity:L.entity}):r(L.kind,void 0,{entity:L.entity},[1,0,.7,.35]))}function Nt(C,e,t){if(C("table",e,t))for(let[i,r,H]of[[-.4,-.68,0],[.4,-.68,0],[-.4,.68,180],[.4,.68,180]])C("chair",e+i,t+r,H,{},!0)}function b7(C,e,t){for(let[i,r]of[[e.x+e.w-.4,e.y+e.d-.4],[e.x+.4,e.y+e.d-.4],[e.x+e.w-.4,e.y+.4],[e.x+.4,e.y+.4]])if(C(t,i,r))return}function Ma(C){let e=C%19,t=Math.floor(C/100),i=C%100,r=Math.floor(t/4),H=t%4,n=Math.floor((8*t+13)/25),V=(19*e+t-r-n+15)%30,o=Math.floor(i/4),a=i%4,L=(32+2*H+2*o-V-a)%7,d=Math.floor((e+11*V+22*L)/451),s=V+L-7*d+114;return new Date(C,Math.floor(s/31)-1,s%31+1)}function zt(C){let e=C.getMonth()+1,t=C.getDate();if(e===12&&t===31||e===1&&t===1)return"newyear";if(e===12)return"christmas";if(e===10&&t>=24)return"halloween";let i=Math.round((C-Ma(C.getFullYear()))/864e5);return i>=-7&&i<=1?"easter":"none"}function Gt(C,e,t,i){if(t==="door"||t==="window"){let L=l=>l.dir==="h"?(Math.abs(l.y-e.y)<.1||Math.abs(l.y-e.y-e.d)<.1)&&l.x>e.x&&l.x<e.x+e.w:(Math.abs(l.x-e.x)<.1||Math.abs(l.x-e.x-e.w)<.1)&&l.y>e.y&&l.y<e.y+e.d,d=k5(C).filter(l=>l.ext),s=C.openings.find(l=>l.type===t&&!l.entity&&L(l)&&d.some(u=>T3(u,l)));if(s)return s.entity=i,s;let M=C.openings.length;return x8(C,e,{doors:t==="door"?[i]:[],windows:t==="window"?[i]:[]},!1),C.openings[M]||null}let r=C.items.find(L=>L.kind===t&&!L.entity&&l5(C,L.x,L.y)===e);if(r)return r.entity=i,r;let{wall:H}=W9(C,e);if(t!=="lamp"){let L=H(t,void 0,{entity:i},[1,0,.7,.35,.5]);if(L)return L}let n=C.items.filter(L=>l5(C,L.x,L.y)===e&&L.kind==="lamp"),V=e.w>=e.d,o=null;for(let L of[.5,.25,.75,.38,.62,.15,.85]){let d=V?e.x+e.w*L:e.x+e.w/2,s=V?e.y+e.d/2:e.y+e.d*L,M=Math.min(9,...n.map(l=>Math.hypot(l.x-d,l.y-s)));(!o||M>o.d+.05)&&(o={d:M,x:d,y:s})}let a={id:q2("t"),kind:t,x:D2(o.x),y:D2(o.y),rot:0,entity:i};return C.items.push(a),a}var Y={oak:"#c4925a",walnut:"#7a5136",white:"#eceae4",black:"#23242a",steel:"#a9aeb4",dark:"#3b3d45",linen:"#e8e0d2",sofa:"#5f7278",sofa2:"#6d8187",rust:"#c0673c",mustard:"#d9a441",leaf:"#4f7d4a",leaf2:"#67985a",pot:"#d8c7b0",glass:"#a9d3dd",cream:"#f4efe4",brick:"#9c5b45",rug:"#b9694a",blue:"#4b6b94"},S0=(C,e)=>{C=C.index?C.toNonIndexed():C,C.deleteAttribute("uv");let t=new R1(e),i=C.attributes.position.count,r=new Float32Array(i*3);for(let H=0;H<i;H++)r.set([t.r,t.g,t.b],H*3);return C.setAttribute("color",new c2(r,3)),C},e1=(C,e,t,i,r,H,n,V=.02)=>{let o=Math.min(V,i/2.1,r/2.1,H/2.1),a=o>.012?new U9(i,r,H,2,o):new o5(i,r,H);return S0(a.translate(C,e+r/2,t),n)},s2=(C,e,t,i,r,H,n,V=18)=>S0(new x5(i,r,H,V).translate(C,e+H/2,t),n),d5=(C,e,t,i,r,H=1,n=1)=>S0(new V7(i,n).scale(1,H,1).translate(C,e,t),r),j5=(C,e,t,i,r=.05,H=.06)=>[-1,1].flatMap(n=>[-1,1].map(V=>e1(n*(C/2-H),0,V*(e/2-H),r,t,r,i,0))),Wt=(C,e,t)=>[e1(0,.08,0,C,.22,e,Y.oak),e1(0,.05,-e/2+.04,C+.06,.95,.08,Y.oak,.03),e1(0,.28,.03,C-.06,.22,e-.12,Y.cream,.07),e1(0,.36,.3,C-.02,.18,e-.66,t===2?Y.blue:Y.mustard,.08),e1(0,.5,-.24,C-.02,.07,.3,Y.linen,.03),...(t===2?[-1,1]:[0]).map(i=>e1(i*C/4,.48,-e/2+.36,.6,.13,.38,"#fffdf6",.06))],la=(C,e)=>[[0,0,0,.2],[.12,.12,.05,.15],[-.11,.1,-.06,.15],[.02,.24,-.02,.15]].map(([t,i,r,H],n)=>d5(t*e,C+i*e,r*e,H*e,n%2?Y.leaf:Y.leaf2,1.1)),g8=(C,e,t)=>[e1(0,0,0,C,.86,e,Y.white),e1(0,.86,0,C,.04,e+.02,Y.dark,0),...t],$t={bed:(C,e)=>Wt(C,e,2),single:(C,e)=>Wt(C,e,1),sofa:(C,e)=>[e1(0,.08,0,C,.3,e,Y.sofa,.06),e1(0,.3,-e/2+.12,C,.46,.24,Y.sofa,.09),e1(-C/2+.1,.2,0,.2,.42,e,Y.sofa,.08),e1(C/2-.1,.2,0,.2,.42,e,Y.sofa,.08),e1(-C/4+.05,.34,.09,C/2-.14,.15,e-.28,Y.sofa2,.05),e1(C/4-.05,.34,.09,C/2-.14,.15,e-.28,Y.sofa2,.05),e1(-C/2+.4,.48,-.08,.4,.34,.14,Y.mustard,.06),e1(C/2-.42,.48,-.08,.38,.32,.14,Y.rust,.06)],armchair:(C,e)=>[e1(0,.12,.03,C,.28,e-.06,Y.rust,.08),e1(0,.3,-e/2+.12,C,.5,.22,Y.rust,.1),e1(-C/2+.09,.25,0,.17,.32,e-.1,Y.rust,.07),e1(C/2-.09,.25,0,.17,.32,e-.1,Y.rust,.07),...j5(C,e,.12,Y.walnut)],table:(C,e)=>[e1(0,.7,0,C,.05,e,Y.oak,.02),...j5(C,e,.7,Y.oak,.06,.09),s2(0,.75,0,.13,.08,.07,Y.cream),d5(.03,.83,0,.05,Y.rust),d5(-.05,.83,.03,.05,Y.mustard)],roundtable:C=>[s2(0,.7,0,C/2,C/2,.05,Y.oak,32),s2(0,0,0,.05,.05,.7,Y.oak),s2(0,0,0,.3,.32,.03,Y.oak,24)],coffee:(C,e)=>[e1(0,.36,0,C,.05,e,Y.walnut,.02),...j5(C,e,.36,Y.walnut,.04),e1(-.2,.41,0,.26,.03,.2,Y.blue,0),s2(.22,.41,.05,.04,.035,.09,Y.cream)],chair:(C,e)=>[e1(0,.42,0,C,.05,e,Y.walnut,.02),e1(0,.47,-e/2+.03,C,.38,.04,Y.walnut,.02),...j5(C,e,.42,Y.walnut,.035,.04)],desk:(C,e)=>[e1(0,.7,0,C,.04,e,Y.oak,0),...j5(C,e,.7,Y.black,.04),e1(0,.86,-e/2+.16,.66,.38,.03,Y.black,0),e1(0,.74,-e/2+.17,.05,.14,.05,Y.black,0),e1(0,.74,.08,.42,.02,.14,Y.dark,0),e1(C/2-.22,.12,-.04,.34,.56,e-.16,Y.white)],counter:(C,e)=>{let t=Math.max(1,Math.round(C/.6)),i=C/t;return[e1(0,0,-.02,C,.1,e-.06,Y.dark,0),e1(0,.1,0,C,.76,e,Y.white,0),e1(0,.86,.01,C+.02,.04,e+.03,Y.oak,0),...Array.from({length:t},(r,H)=>e1(-C/2+i*(H+.5),.76,e/2+.01,i*.5,.02,.02,Y.steel,0)),...Array.from({length:t-1},(r,H)=>e1(-C/2+i*(H+1),.12,e/2,.012,.73,.006,"#c9c6be",0)),e1(-C/4,.9,0,.5,.012,.38,Y.steel,0),s2(-C/4,.9,-e/2+.09,.015,.015,.26,Y.steel,8),e1(C/4,.9,0,.56,.012,.46,Y.black,0)]},island:(C,e)=>[e1(0,0,0,C-.1,.86,e-.14,Y.blue),e1(0,.86,0,C,.05,e,Y.cream,.015),s2(C/4,.91,0,.15,.09,.08,Y.oak)],fridge:(C,e)=>[e1(0,0,0,C,1.85,e,"#c8ccd0",.03),e1(0,.7,e/2+.003,C-.02,.012,.01,Y.dark,0),e1(-C/2+.07,.82,e/2+.025,.025,.6,.03,Y.steel,0)],stove:(C,e)=>g8(C,e,[e1(0,.16,e/2+.005,C-.1,.46,.012,Y.black,0),e1(0,.66,e/2+.03,C-.14,.02,.03,Y.steel,0),e1(0,.9,0,C-.06,.01,e-.08,Y.black,0)]),dishwasher:(C,e)=>g8(C,e,[e1(0,.1,e/2+.005,C-.04,.62,.012,Y.steel,0),e1(0,.74,e/2+.005,C-.04,.09,.012,Y.black,0)]),washer:(C,e)=>g8(C,e,[S0(new x5(.2,.2,.03,28).rotateX(Math.PI/2).translate(0,.42,e/2+.01),Y.steel),S0(new x5(.15,.15,.03,28).rotateX(Math.PI/2).translate(0,.42,e/2+.02),Y.black),e1(0,.74,e/2+.004,C-.08,.07,.01,"#d6d4ce",0)]),wardrobe:(C,e)=>{let t=Math.max(2,Math.round(C/.55)),i=C/t;return[e1(0,0,0,C,1.75,e,Y.cream),...Array.from({length:t-1},(r,H)=>e1(-C/2+i*(H+1),.05,e/2+.002,.012,1.65,.006,"#c9c2b2",0)),...Array.from({length:t},(r,H)=>e1(-C/2+i*(H+.5)+(H%2?-1:1)*i*.36,.8,e/2+.015,.018,.22,.02,Y.oak,0))]},shelf:(C,e)=>[e1(-C/2+.02,0,0,.04,1.5,e,Y.oak,0),e1(C/2-.02,0,0,.04,1.5,e,Y.oak,0),e1(0,0,-e/2+.01,C,1.5,.02,Y.oak,0),...[.04,.4,.76,1.12,1.47].map(t=>e1(0,t,0,C,.03,e,Y.oak,0)),...[.07,.43,.79,1.15].flatMap((t,i)=>Array.from({length:Math.floor((C-.2)/.09)},(r,H)=>(H*7+i*5)%9<6?e1(-C/2+.1+H*.09,t,0,.06,.2+(H*3+i)%4*.025,e-.12,[Y.rust,Y.blue,Y.mustard,Y.linen,Y.leaf][(H+i*2)%5],0):null).filter(Boolean))],dresser:(C,e)=>[e1(0,.12,0,C,.66,e,Y.oak),...j5(C,e,.12,Y.walnut),e1(0,.44,e/2,C-.04,.012,.006,Y.walnut,0),e1(0,.6,e/2+.01,.2,.02,.02,Y.black,0),e1(0,.28,e/2+.01,.2,.02,.02,Y.black,0),s2(-C/3,.78,0,.05,.07,.18,Y.rust)],toilet:(C,e)=>[e1(0,.36,-e/2+.1,C,.42,.18,"#fbfaf7",.03),s2(0,0,.06,.15,.12,.36,"#fbfaf7"),S0(new x5(.19,.17,.08,26).scale(1,1,1.25).translate(0,.4,.08),"#ffffff")],sink:(C,e)=>[e1(0,.35,0,C,.45,e,Y.oak),e1(0,.8,0,C+.02,.07,e+.02,"#fbfaf7",.02),s2(0,.865,.02,.16,.13,.01,"#cfd6d9",26),s2(0,.87,-e/2+.08,.014,.014,.17,Y.steel,8)],shower:(C,e)=>[e1(0,0,0,C,.05,e,"#dfe3e4",0),s2(-C/2+.1,.05,-e/2+.1,.015,.015,1.7,Y.steel,8),s2(-C/2+.24,1.7,-e/2+.24,.12,.12,.02,Y.steel)],bathtub:(C,e)=>[e1(0,0,0,C,.55,e,"#fbfaf7",.1),e1(0,.5,0,C-.16,.055,e-.16,"#bcdbe2",.02)],tv:(C,e)=>[e1(0,.12,0,C,.32,e,Y.walnut),...j5(C,e,.12,Y.black),e1(0,.44,0,.3,.05,.16,Y.black,0),e1(0,.5,-.04,C*.86,C*.5,.05,Y.black,.012)],plant:C=>[s2(0,0,0,C*.36,C*.27,.3,Y.pot),s2(0,.3,0,.02,.02,.2,Y.walnut,6),...la(.62,C*2.2)],rug:(C,e)=>[e1(0,.006,0,C,.016,e,Y.rug,0),e1(0,.012,0,C-.24,.014,e-.24,"#d6a07a",0),e1(0,.017,0,C-.36,.012,e-.36,Y.rug,0)],lamp:()=>[],floorlamp:()=>[s2(0,0,0,.13,.14,.03,Y.black),s2(0,.03,0,.012,.012,1.25,Y.black,8)],speaker:(C,e)=>[e1(0,0,0,C*.5,.5,e*.5,Y.black),e1(0,.5,0,C,.28,e,"#34363d",.05)],vacuum:()=>[],sensor:()=>[e1(0,0,0,.09,.09,.09,Y.white,.02)],plug:()=>[e1(0,.02,0,.1,.1,.06,Y.white,.02)],printer3d:(C,e)=>[e1(0,0,0,C,.7,e,Y.dark),e1(0,.7,0,C,.08,e,Y.black),...[-1,1].flatMap(t=>[-1,1].map(i=>e1(t*(C/2-.03),.78,i*(e/2-.03),.05,.42,.05,Y.black,0))),e1(0,1.18,0,C,.06,e,Y.black,0),e1(0,.8,0,C-.14,.02,e-.14,Y.steel,0),e1(.02,.82,0,.14,.14,.14,"#e07a2f",.03)],radiator:(C,e)=>[e1(0,.12,0,C,.5,e*.5,Y.white,0),...Array.from({length:Math.floor(C/.1)},(t,i)=>e1(-C/2+.05+i*.1,.1,0,.06,.54,e,"#f7f5ef",.015))],fireplace:(C,e)=>[e1(0,0,0,C,.12,e,Y.dark,0),e1(0,.12,0,C*.6,.8,e*.85,Y.black,.03),e1(0,.35,e*.85/2,C*.42,.36,.02,"#e8792b",0),s2(0,.92,0,.07,.07,.9,Y.black,12)],stairs:(C,e)=>Array.from({length:10},(t,i)=>e1(0,0,-e/2+e/10*(i+.5),C,.13*(i+1),e/10,i%2?"#cfa06c":Y.oak,0)),lounger:(C,e)=>[e1(0,.25,.18,C,.08,e-.36,Y.linen,.03),e1(0,.3,-e/2+.22,C,.42,.1,Y.linen,.04),...j5(C,e,.25,Y.walnut)],tree:C=>[s2(0,0,0,.09,.13,.9,Y.walnut,10),d5(0,1.35,0,C*.42,Y.leaf,1.05),d5(C*.24,1.1,.1,C*.28,Y.leaf2),d5(-C*.22,1.15,-.1,C*.3,Y.leaf2)],hedge:(C,e)=>[e1(0,0,0,C,.8,e,Y.leaf,.12)],bbq:()=>[...j5(.5,.5,.6,Y.black,.03),d5(0,.68,0,.27,Y.black,.75,3),e1(0,.86,0,.12,.03,.03,Y.oak,0)],car:(C,e)=>[e1(0,.3,0,C,.5,e,Y.rust,.18),e1(0,.75,-.1,C-.22,.45,e*.55,"#2f3640",.18),...[-1,1].flatMap(t=>[-1,1].map(i=>S0(new x5(.31,.31,.2,20).rotateZ(Math.PI/2).translate(t*(C/2-.08),.31,i*e*.31),Y.black)))],bike:(C,e)=>[...[-1,1].map(t=>S0(new o7(.32,.02,8,28).rotateY(Math.PI/2).translate(0,.34,t*.52),Y.black)),e1(0,.6,0,.03,.04,.9,Y.rust,0),e1(0,.86,-.28,.12,.05,.24,Y.black,.02),e1(0,.92,.42,.5,.03,.03,Y.black,0),e1(0,.34,-.28,.03,.52,.03,Y.rust,0),e1(0,.34,.45,.03,.58,.03,Y.rust,0)]};function Xt(C){let[e,t]=v8[C.kind]||[.4,.4],i=new q1().makeRotationY((C.rot||0)*Math.PI/180).setPosition(C.x,0,C.y);return($t[C.kind]||$t.sensor)(C.w||e,C.d||t).map(r=>r.applyMatrix4(i))}var Z8={wood:"#b98a58",dark:"#6e4d36",tile:"#cfd2d1",concrete:"#a5a49f",carpet:"#b3a897",grass:"#6d8c4e",paving:"#a39d93",deck:"#96745a"},da=C=>C.outdoor?"deck":{bath:"tile",kitchen:"tile",hall:"tile"}[C.kind]||"wood",y8={};function ca(C){if(y8[C])return y8[C];let e=512,t=document.createElement("canvas");t.width=t.height=e;let i=t.getContext("2d"),r=(V=>()=>(V=V*16807%2147483647)/2147483647)(C.length*991+7),H=V=>`rgba(${V>0?"255,255,255":"0,0,0"},${Math.abs(V)})`;if(i.fillStyle="#fff",i.fillRect(0,0,e,e),C==="wood"||C==="dark"||C==="deck"){let V=C==="deck"?14:12,o=e/V;for(let a=0;a<V;a++){let L=-r()*200;for(;L<e;){let d=C==="deck"?900:180+r()*190;i.fillStyle=H(-.03-r()*.17),i.fillRect(L,a*o,d,o),i.fillStyle="rgba(0,0,0,.28)",i.fillRect(L,a*o,1.5,o);for(let s=0;s<3;s++)i.fillStyle=H(-.05),i.fillRect(L,a*o+r()*o,d,1);L+=d}i.fillStyle=`rgba(0,0,0,${C==="deck"?.5:.22})`,i.fillRect(0,a*o,e,C==="deck"?3:1.5)}}else if(C==="tile"||C==="paving"){let V=C==="tile"?5:4,o=e/V;for(let a=0;a<V;a++)for(let L=0;L<V;L++)i.fillStyle=H(-r()*(C==="tile"?.05:.18)),i.fillRect(a*o,L*o,o,o);i.fillStyle=C==="tile"?"rgba(60,60,60,.28)":"rgba(30,30,20,.4)";for(let a=0;a<V;a++)i.fillRect(a*o,0,2.5,e),i.fillRect(0,a*o,e,2.5)}else{let V=C==="grass"?9e3:3500;for(let o=0;o<V;o++)i.fillStyle=H((r()-.6)*(C==="grass"?.4:.12)),i.fillRect(r()*e,r()*e,2,C==="grass"?6:2)}let n=new P0(t);return n.wrapS=n.wrapT=o3,n.colorSpace=U2,n.anisotropy=4,y8[C]=n}var pa=40,b8=class{constructor(e){this.b={x0:e.x0-1.5,y0:e.y0-1.5,x1:e.x1+1.5,y1:e.y1+1.5},this.w=this.b.x1-this.b.x0,this.h=this.b.y1-this.b.y0,this.k=Math.min(pa,1400/Math.max(this.w,this.h)),this.cv=document.createElement("canvas"),this.cv.width=Math.ceil(this.w*this.k),this.cv.height=Math.ceil(this.h*this.k),this.tex=new P0(this.cv),this.tex.flipY=!1,this.tex.generateMipmaps=!1,this.tex.minFilter=S2,this.uni={uLM:{value:this.tex},uO:{value:new O},uB:{value:new o2(this.b.x0,this.b.y0,this.w,this.h)},uK:{value:1}}}draw(e,t){let i=this.cv.getContext("2d"),r=this.k;i.setTransform(1,0,0,1,0,0),i.globalCompositeOperation="source-over",i.fillStyle="#000",i.fillRect(0,0,this.cv.width,this.cv.height),i.globalCompositeOperation="lighter";for(let H of t){let n=l5(e,H.x,H.y),[V,o,a]=H.rgb,L=(H.x-this.b.x0)*r,d=(H.y-this.b.y0)*r;i.save();let s=H.r||4;if(n){let l=(n.x-this.b.x0)*r,u=(n.y-this.b.y0)*r;i.beginPath(),i.rect(l,u,n.w*r,n.d*r),i.clip(),i.fillStyle=`rgba(${V},${o},${a},${.2*H.i})`,i.fillRect(l,u,n.w*r,n.d*r),s=Math.max(s,Math.hypot(n.w,n.d)*.7)}let M=i.createRadialGradient(L,d,0,L,d,s*r);for(let[l,u]of[[0,.72],[.12,.6],[.3,.34],[.6,.12],[1,0]])M.addColorStop(l,`rgba(${V},${o},${a},${u*H.i})`);i.fillStyle=M,i.fillRect(L-s*r,d-s*r,2*s*r,2*s*r),i.restore()}this.tex.needsUpdate=!0}apply(e){return e.onBeforeCompile=t=>{Object.assign(t.uniforms,this.uni),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vRP; varying vec3 vRN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRP=(modelMatrix*vec4(position,1.)).xyz; vRN=mat3(modelMatrix)*normal;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vRP; varying vec3 vRN; uniform sampler2D uLM; uniform vec3 uO; uniform vec4 uB; uniform float uK;`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
          { vec3 rp=vRP-uO; vec3 rn=normalize(vRN); vec2 q=(rp.xz+rn.xz*.13-uB.xy)/uB.zw;
            vec3 L=texture2D(uLM,q).rgb; L*=L; float up=rn.y>.5?1.:.62+.25*clamp(rp.y,0.,1.); if(rn.y<-.5) up=.2;
            reflectedLight.indirectDiffuse+=diffuseColor.rgb*L*uK*up; }`)},e.customProgramCacheKey=()=>"rm"+e.type,e}},T7=(C,e,t)=>new R1(C).lerp(new R1(e),Math.min(1,Math.max(0,t))),Kt=C=>{let e=[[15,"#3f7fd0"],[19,"#5fb7b0"],[21.5,"#e8c55a"],[24,"#e8793a"],[27,"#c93b2f"]];if(C<=e[0][0])return new R1(e[0][1]);for(let t=1;t<e.length;t++)if(C<=e[t][0])return T7(e[t-1][1],e[t][1],(C-e[t-1][0])/(e[t][0]-e[t-1][0]));return new R1(e.at(-1)[1])},$9=class{constructor(e,t){this.host=e,this.cb=t,this.gl=new I9({antialias:!0,alpha:!0,powerPreference:"low-power"}),this.gl.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),this.gl.shadowMap.enabled=!0,this.gl.shadowMap.type=B0,this.gl.shadowMap.autoUpdate=!1,this.gl.toneMapping=p7,e.appendChild(this.gl.domElement),this.scene=new Q3,this.cam=new B2(30,1,.5,300),this.cam.position.set(6,14,14),this.hemi=new s7("#fff","#998",1),this.sun=new l7("#fff",2),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.03,this.scene.add(this.hemi,this.sun,this.sun.target),this.ctl=new N9(this.cam,this.gl.domElement),Object.assign(this.ctl,{enableDamping:!0,dampingFactor:.12,maxPolarAngle:1.3,minDistance:3,maxDistance:90,zoomToCursor:!0}),this.ctl.addEventListener("change",()=>this.touch()),this.ctl.addEventListener("start",()=>{this.anim=null}),this.floors=[],this.az=.5,this.el=.98,this.env={},this.clock=0,this.dirty=2,this.taps(),this.ro=new ResizeObserver(()=>this.resize()),this.ro.observe(e),this.loop=this.loop.bind(this),this.gl.domElement.addEventListener("webglcontextrestored",()=>{for(let i of this.floors)i.lm.tex.needsUpdate=!0;this.gl.shadowMap.needsUpdate=!0,this.touch()})}start(){this.raf||(this.last=0,this.touch(),this.raf=requestAnimationFrame(this.loop))}stop(){cancelAnimationFrame(this.raf),this.raf=0}dispose(){this.stop(),this.ro.disconnect(),this.ctl.dispose(),this.clear(),this.sun.dispose(),this.pts&&(this.pts.geometry.dispose(),this.pts.material.dispose()),this.gl.dispose(),this.gl.forceContextLoss?.(),this.gl.domElement.remove()}touch(){this.dirty=2}clear(){for(let e of this.floors)e.g.traverse(t=>{t.geometry?.dispose(),t.material&&[].concat(t.material).forEach(i=>i.dispose())}),e.lm.tex.dispose(),this.scene.remove(e.g);this.floors=[]}build(e){this.plan=e,this.clear();for(let t of e.floors)this.floors.push(this.buildFloor(t));this.layout(),this.decorate(),this.resize(),this.gl.shadowMap.needsUpdate=!0,this.touch()}buildFloor(e){let t=J5(e),i=new b8(t),r=new V5,H={fl:e,b:t,lm:i,g:r,rooms:new Map,doors:[],lamps:[],tvs:[],vacs:[],deco:null},n=M=>i.apply(new I0({roughness:.85,metalness:0,...M})),V=(M,l,u=!0,c=!0)=>{let p=new g2(M,l);return p.castShadow=u,p.receiveShadow=c,r.add(p),p},o=t.x1-t.x0,a=t.y1-t.y0;H.plinth=V(e1(t.x0+o/2,-.42,t.y0+a/2,o+.9,.36,a+.9,"#ffffff",.08),n({vertexColors:!0,color:"#6f675d"}));for(let M of e.rooms){let l=M.floor&&Z8[M.floor]?M.floor:da(M),u=new o5(M.w,.06,M.d).translate(M.x+M.w/2,-.03,M.y+M.d/2),c=u.attributes.position,p=u.attributes.uv;for(let S=0;S<c.count;S++)p.setXY(S,c.getX(S)/2,c.getZ(S)/2);let A=V(u,n({color:Z8[l],map:ca(l),roughness:l==="tile"?.5:.8}),!1);A.userData.room=M,A.userData.base=Z8[l],H.rooms.set(M.id,A)}let L=[],d=[];for(let M of O3(e)){let l=M.b-M.a,u=(M.a+M.b)/2,c=M.ext?"#efe6d8":"#f3ede2",p=(A,S,f,Z,v)=>v.push(M.o==="h"?e1(u,A,M.c,l,S,f,Z,0):e1(M.c,A,u,f,S,l,Z,0));p(-.06,M.h+.05,.12,c,L),p(M.h-.012,.022,.12+.004,"#ffffff",d)}L.length&&(V(v0(L),n({vertexColors:!0,roughness:.95})),H.caps=V(v0(d),n({vertexColors:!0,color:"#57504a"}),!1));for(let M of e.openings)this.opening(H,M,V,n);let s=[];for(let M of e.items)if(s.push(...Xt(M)),M.kind==="lamp"||M.kind==="floorlamp"){let l=new I0({color:"#e9e2d4",emissive:"#000",roughness:.5}),u=M.kind==="lamp"?1.55:1.36,c=V(M.kind==="lamp"?new A3(.16,24,16):new x5(.13,.2,.26,24,1,!0),l,!1,!1);l.side=a5,c.position.set(M.x,u,M.y);let p=new t7(new p3({map:Yt(),blending:S3,depthWrite:!1,transparent:!0,opacity:0}));p.scale.setScalar(1.5),p.position.copy(c.position),r.add(p),H.lamps.push({it:M,shade:c,halo:p})}else if(M.kind==="tv"){let l=(M.w||1.5)*.86,u=new M0({color:"#0c0d10"}),c=V(new k0(l-.05,l*.58-.06),u,!1,!1),p=(M.rot||0)*Math.PI/180;c.rotation.y=p,c.position.set(M.x-Math.sin(p)*.012,.5+l*.29,M.y-Math.cos(p)*.012),H.tvs.push({it:M,m:u})}else if(M.kind==="vacuum"){let l=new V5,u=new g2(v0([s2(0,.015,0,.17,.17,.08,"#2b2d33",32),s2(0,.095,0,.06,.06,.02,"#e07a2f",20)]),n({vertexColors:!0,roughness:.4}));u.castShadow=!0,l.add(u),l.position.set(M.x,0,M.y),r.add(l),H.vacs.push({it:M,v:l,on:!1})}return s.length&&V(v0(s),n({vertexColors:!0})),H.std=n,this.scene.add(r),H}opening(e,t,i,r){let H=t.dir==="h",n=t.w;if(t.type==="window"){let V=i(H?e1(t.x,.82,t.y,n,1.3-.82,.03,"#ffffff",0):e1(t.x,.82,t.y,.03,1.3-.82,n,"#ffffff",0),new I0({color:"#9fd0de",transparent:!0,opacity:.35,roughness:.1}),!1),o=[];for(let a of[-1,0,1])o.push(H?e1(t.x+a*(n-.04)/2,.82,t.y,.04,1.3-.82,.07,"#ffffff",0):e1(t.x,.82,t.y+a*(n-.04)/2,.07,1.3-.82,.04,"#ffffff",0));o.push(H?e1(t.x,1.3-.03,t.y,n,.03,.08,"#ffffff",0):e1(t.x,1.3-.03,t.y,.08,.03,n,"#ffffff",0)),i(v0(o),r({vertexColors:!0})),e.doors.push({op:t,glass:V})}else if(t.type==="door"){let V=new V5,o=new g2(v0([e1(n/2,.01,0,n-.03,1.3-.05,.045,"#ffffff",0),e1(n-.12,.95,0,.1,.025,.12,"#6b6e74",0)]),r({vertexColors:!0,color:t.entity?"#c98a4b":"#e9dfcf",roughness:.6}));o.castShadow=o.receiveShadow=!0,V.add(o),V.position.set(H?t.x-n/2:t.x,0,H?t.y:t.y+n/2);let a=H?0:Math.PI/2,L={op:t,p:V,base:a,a:t.entity?0:1.25,to:t.entity?0:1.25};V.rotation.y=a+L.a,e.g.add(V),e.doors.push(L)}}show(e){this.shown=e,this.layout(),this.frame()}layout(){let e=this.floors.filter(r=>!this.shown||r.fl.id===this.shown);this.floors.forEach(r=>{r.g.visible=e.includes(r)});let t=this.aspect()<1,i=0;for(let r of e){let H=r.b.x1-r.b.x0,n=r.b.y1-r.b.y0;t?r.g.position.set(-r.b.x0-H/2,0,-i-n-r.b.y0):r.g.position.set(i-r.b.x0,0,-r.b.y0-n/2),i+=(t?n:H)+1.9,r.g.updateMatrixWorld(!0),r.lm.uni.uO.value.copy(r.g.position)}this.gl.shadowMap.needsUpdate=!0,this.placeSun(),this.touch()}aspect(){return(this.host.clientWidth||1)/(this.host.clientHeight||1)}box3(e=.45){let t=new e5;for(let i of this.floors)i.g.visible&&(t.expandByPoint(new O(i.b.x0-e,-.3,i.b.y0-e).add(i.g.position)),t.expandByPoint(new O(i.b.x1+e,1.3,i.b.y1+e).add(i.g.position)));return t}floorOf(e){return this.floors.find(t=>t.rooms.has(e))}frame(e,t){let i;if(e){let u=this.floorOf(e);if(!u)return;let c=u.rooms.get(e).userData.room;i=new e5(new O(c.x,0,c.y).add(u.g.position),new O(c.x+c.w,1.3,c.y+c.d).add(u.g.position))}else i=this.box3();if(i.isEmpty())return;let r=this.cb.pads(),H=this.host.clientHeight||1,n=this.host.clientWidth||1,V={l:-1+2*r.l/n,r:1-2*r.r/n,b:-1+2*r.b/H,t:1-2*r.t/H},o=this.cam.clone(),a=i.getCenter(new O),L=this.aspect()<1?this.az*.42:this.az,d=new O(Math.sin(L)*Math.cos(this.el),Math.sin(this.el),Math.cos(L)*Math.cos(this.el));o.aspect=n/H,o.updateProjectionMatrix();let s=20,M=[0,1,2,3,4,5,6,7].map(u=>new O(u&1?i.max.x:i.min.x,u&2?i.max.y:i.min.y,u&4?i.max.z:i.min.z));for(let u=0;u<14;u++){o.position.copy(a).addScaledVector(d,s),o.lookAt(a),o.updateMatrixWorld();let c=M.map(T=>T.clone().project(o)),p=c.map(T=>T.x),A=c.map(T=>T.y),S=Math.min(...p),f=Math.max(...p),Z=Math.min(...A),v=Math.max(...A),b=Math.max((f-S)/(V.r-V.l),(v-Z)/(V.t-V.b)),m=Math.tan(o.fov*Math.PI/360)*s,g=new O().setFromMatrixColumn(o.matrixWorld,0),w=new O().setFromMatrixColumn(o.matrixWorld,1);a.addScaledVector(g,((S+f)/2-(V.l+V.r)/2)*m*o.aspect*.9).addScaledVector(w,((Z+v)/2-(V.b+V.t)/2)*m*.9),s=Math.min(85,Math.max(4,s*(.15+.85*b)))}let l={p:a.clone().addScaledVector(d,s),t:a};t||matchMedia("(prefers-reduced-motion: reduce)").matches?(this.cam.position.copy(l.p),this.ctl.target.copy(l.t),this.anim=null,this.ctl.update()):this.anim={p0:this.cam.position.clone(),t0:this.ctl.target.clone(),...l,k:0},this.framed=!0,this.touch()}resize(){let e=this.host.clientWidth,t=this.host.clientHeight;if(!e||!t)return;let i=this.cam.aspect;this.cam.aspect=e/t,this.cam.updateProjectionMatrix(),this.gl.setSize(e,t),this.floors.length&&(i<1!=e/t<1&&this.layout(),(!this.framed||Math.abs(i-e/t)>.02)&&this.frame(this.cb.room(),!0),this.touch())}setState(e){for(let t of this.floors){let i=[];for(let H of t.lamps){let n=e.light(H.it);H.shade.material.emissive.set(n?`rgb(${n.rgb.join()})`:"#000"),H.shade.material.emissiveIntensity=n?.7+n.i:0,H.halo.material.color.set(n?`rgb(${n.rgb.join()})`:"#fff"),H.st=n,n&&i.push({x:H.it.x,y:H.it.y,...n})}for(let H of t.rooms.values()){let n=e.roomLight(H.userData.room),V=H.userData.room;n&&i.push({x:V.x+V.w/2,y:V.y+V.d/2,...n})}for(let H of t.tvs){let n=e.active(H.it);if(H.m.color.set(n?"#7fb4ff":"#0c0d10"),n){let V=(H.it.rot||0)*Math.PI/180;i.push({x:H.it.x+Math.sin(V)*.7,y:H.it.y+Math.cos(V)*.7,rgb:[90,140,255],i:.4,r:2.2})}}for(let H of t.vacs)H.on=e.cleaning(H.it);for(let H of t.doors)H.op.entity&&(H.to=e.open(H.op)?1.35:0,H.glass&&(H.glass.material.color.set(H.to?"#ffb35c":"#9fd0de"),H.glass.material.opacity=H.to?.75:.35));for(let H of t.rooms.values()){let n=e.heat?e.temp(H.userData.room):null;H.material.color.copy(e.heat?n==null?new R1("#77736d"):Kt(n):new R1(H.userData.base))}let r=JSON.stringify(i);r!==t.sig&&(t.sig=r,t.lm.draw(t.fl,i))}this.heat=!!e.heat,this.applyEnv(),this.touch()}setEnv(e){let t=this.env.snow!==e.snow||this.env.season!==e.season;this.env=e,t&&this.decorate(),this.applyEnv(),this.particles(),this.touch()}applyEnv(){let e=this.env;if(e.elev===void 0)return;let t=Math.min(1,Math.max(0,(e.elev+4)/16)),i=Math.exp(-(((e.elev-3)/7)**2)),r=e.dull||0;this.day=t,this.hemi.color.copy(T7("#8d9cc9","#eef4ff",t)),this.hemi.groundColor.copy(T7("#4a4754","#c9b79f",t)),this.hemi.intensity=(1+.87*t)*(this.heat?1.25:1),this.sun.color.copy(T7("#8fa6dc",T7("#fff3df","#ff9a52",i),t>.05?1:0)),this.sun.intensity=(.85+1.95*t)*(1-.6*r);for(let H of this.floors){H.lm.uni.uK.value=(2.9-1.9*t)*(this.heat?.35:1),H.plinth.material.color.set(e.snow?"#dfe7f0":"#6f675d"),H.caps&&H.caps.material.color.set(e.snow?"#eef4fb":"#57504a");for(let n of H.lamps)n.halo.material.opacity=n.st?(.75-.5*t)*(.4+.6*n.st.i):0}this.placeSun()}placeSun(){let e=this.env,t=this.box3();if(t.isEmpty())return;let i=t.getCenter(new O),r=t.getSize(new O).length()/2+.5,H=((e.elev>-4?e.az??200:215)-(this.plan?.north||0))*Math.PI/180,n=Math.max(.5,(e.elev>-4?e.elev||0:50)*Math.PI/180);this.sun.target.position.copy(i),this.sun.position.copy(i).add(new O(Math.sin(H)*Math.cos(n),Math.sin(n),-Math.cos(H)*Math.cos(n)).multiplyScalar(r+12));let V=this.sun.shadow.camera;Object.assign(V,{left:-r,right:r,top:r,bottom:-r,near:1,far:r*2+26}),V.updateProjectionMatrix(),this.gl.shadowMap.needsUpdate=!0}decorate(){let{season:e,snow:t}=this.env;for(let i of this.floors){i.deco&&(i.g.remove(i.deco),i.deco.traverse(L=>{L.geometry?.dispose(),L.material?.dispose()}));let r=i.deco=new V5;i.bulbs=null,i.g.add(r);let H=L=>{if(!L.length)return;let d=new g2(v0(L),i.std({vertexColors:!0}));d.castShadow=!0,r.add(d)},n=k5(i.fl).filter(L=>L.ext),V=[];if(e==="christmas"||e==="newyear"){let L=[];for(let M of n)for(let l=M.a+.1;l<M.b;l+=.34)L.push(M.o==="h"?[l,M.c-M.ext*-.09]:[M.c+M.ext*.09,l]);let d=new C7(new A3(.035,8,6),new M0,L.length),s=new q1;L.forEach(([M,l],u)=>d.setMatrixAt(u,s.setPosition(M,1.3-.05-.07*Math.abs(Math.sin(u*.8)),l))),L.length&&(r.add(d),i.bulbs={m:d,cols:e==="christmas"?["#ffcf6b","#ff5a43","#6fe08a","#6fb3ff"]:["#ffd98a"]},this.twinkle(i,0))}let o=this.spot(i);if(e==="christmas"&&o){let[L,d]=o;V.push(s2(L,0,d,.05,.06,.2,"#6b4a32",8)),[[.48,.55,.15],[.38,.5,.5],[.27,.45,.85]].forEach(([s,M,l])=>V.push(s2(L,l,d,.02,s,M,"#2f6b41",14)));for(let s=0;s<16;s++){let M=s*2.4,l=s/16;V.push(d5(L+Math.cos(M)*(.44-l*.34),.24+l*.92,d+Math.sin(M)*(.44-l*.34),.04,["#e24b3b","#f2c14e","#e9e4da"][s%3]))}V.push(d5(L,1.34,d,.075,"#ffd45c",1,0)),[["#b53a32",.5,.1],["#e8b54a",.42,.42],["#4b6b94",-.5,.22]].forEach(([s,M,l])=>{l5(i.fl,L+M,d+l)===l5(i.fl,L,d)&&V.push(e1(L+M,0,d+l,.24,.17,.2,s,.015),e1(L+M,0,d+l,.04,.178,.205,"#f3e9d5",0))})}let a=i.fl.openings.filter(L=>L.type==="door"&&n.some(d=>d.o===L.dir&&Math.abs(d.c-(L.dir==="h"?L.y:L.x))<.1&&(L.dir==="h"?L.x:L.y)>d.a&&(L.dir==="h"?L.x:L.y)<d.b));for(let L of a){let d=n.find(M=>M.o===L.dir&&Math.abs(M.c-(L.dir==="h"?L.y:L.x))<.1),s=(M,l)=>L.dir==="h"?[L.x+M,L.y+d.ext*l]:[L.x+d.ext*l,L.y+M];if(e==="halloween")for(let M of[-.75,.75]){let[l,u]=s(M,.32);V.push(d5(l,.15,u,.17,"#e07a22",.82,2),s2(l,.27,u,.02,.03,.08,"#4b6b3a",6))}e==="easter"&&[-.8,-.62,.7,.88].forEach((M,l)=>{let[u,c]=s(M,.3);V.push(d5(u,.1,c,.08,["#f2d25c","#8fc1e3","#e79ab5","#a7cf8b"][l],1.35,2))})}if(t)for(let L of i.fl.rooms)L.outdoor&&V.push(e1(L.x+L.w/2,.001,L.y+L.d/2,L.w,.03,L.d,"#eef4fb",0));H(V)}this.gl.shadowMap.needsUpdate=!0}spot(e){let t=e.fl.rooms.filter(H=>!H.outdoor&&H.w>2.4&&H.d>2.4).sort((H,n)=>(n.kind==="living")-(H.kind==="living")||n.w*n.d-H.w*H.d);if(this.floors[0]!==e||!t[0])return null;let i=t[0],r=null;for(let H=i.x+.65;H<=i.x+i.w-.6;H+=.3)for(let n=i.y+.65;n<=i.y+i.d-.6;n+=.3){let V=Math.min(...e.fl.items.filter(L=>L.kind!=="rug"&&L.kind!=="lamp").map(L=>Math.hypot(L.x-H,L.y-n)-Math.max(L.w||.5,.5)/2),...e.fl.openings.map(L=>Math.hypot(L.x-H,L.y-n)),1.4),o=Math.min(H-i.x,i.x+i.w-H)+Math.min(n-i.y,i.y+i.d-n),a=Math.min(V,1.1)*3-o*.6;(!r||a>r.s)&&(r={s:a,p:[H,n]})}return r?.p}twinkle(e,t){let{m:i,cols:r}=e.bulbs,H=new R1;for(let n=0;n<i.count;n++)i.setColorAt(n,H.set(r[n%r.length]).multiplyScalar(.55+.6*Math.abs(Math.sin(t*.9+n*1.7))));i.instanceColor.needsUpdate=!0}particles(){let e=this.env.season==="newyear"&&this.day<.3?"fire":this.env.fall||null;if(e===this.pkind||(this.pts&&(this.scene.remove(this.pts),this.pts.geometry.dispose(),this.pts.material.dispose(),this.pts=null),this.pkind=e,!e))return;let t=e==="fire"?560:700,i=new Float32Array(t*3),r=new Float32Array(t*3).fill(1);for(let n=0;n<t*3;n++)i[n]=Math.random();let H=new x2;H.setAttribute("position",new c2(new Float32Array(t*3),3)),H.setAttribute("color",new c2(r,3)),this.pts=new r7(H,new m3({size:e==="snow"?.16:e==="rain"?.05:.13,map:Yt(),transparent:!0,depthWrite:!1,vertexColors:!0,opacity:e==="rain"?.6:.95,color:e==="rain"?"#a9c8ee":"#fff",blending:e==="fire"?S3:$5})),this.pts.frustumCulled=!1,this.seed=i,this.scene.add(this.pts)}moveParticles(e){let t=this.pts.geometry.attributes.position,i=this.seed,r=this.box3(1.5),H=r.getSize(new O),n=t.count;if(this.pkind==="fire"){let V=this.pts.geometry.attributes.color,o=new R1;for(let a=0;a<n;a++){let L=Math.floor(a/80),d=e*.45+L*.37,s=Math.floor(d),M=d-s,l=A=>{let S=Math.sin((s*13.7+L*7.3+A)*91.7)*4758.5;return S-Math.floor(S)},u=i[a*3]*6.283,c=Math.acos(2*i[a*3+1]-1),p=1.7*(1-(1-M)**3)*(.8+.2*i[a*3+2]);t.setXYZ(a,r.min.x+H.x*l(1)+p*Math.sin(c)*Math.cos(u),3.4+2*l(2)+p*Math.cos(c)-M*M*.9,r.min.z+H.z*l(3)+p*Math.sin(c)*Math.sin(u)),o.setHSL(l(4),.9,.6).multiplyScalar(Math.max(0,1-M*M)),V.setXYZ(a,o.r,o.g,o.b)}V.needsUpdate=!0}else{let V=this.pkind==="snow"?.11:1.3,o=6;for(let a=0;a<n;a++){let L=1-(i[a*3+1]+e*V*(.7+.6*i[a*3]))%1;t.setXYZ(a,r.min.x+H.x*i[a*3]+(this.pkind==="snow"?.25*Math.sin(e*.8+a):0),L*o-.1,r.min.z+H.z*i[a*3+2])}}t.needsUpdate=!0}loop(e){this.raf=requestAnimationFrame(this.loop);let t=this.pts||this.floors.some(r=>r.g.visible&&(r.vacs.some(H=>H.on)||r.bulbs));if(t&&!this.anim&&this.dirty<=0&&e-this.last<32)return;let i=Math.min(.1,(e-(this.last||e))/1e3);this.last=e,this.clock+=i,this.step(i),(this.dirty>0||t)&&(this.render(),this.dirty--)}step(e){if(this.anim){let t=this.anim;t.k=Math.min(1,t.k+e/.75);let i=1-(1-t.k)**3;this.cam.position.lerpVectors(t.p0,t.p,i),this.ctl.target.lerpVectors(t.t0,t.t,i),t.k>=1&&(this.anim=null),this.touch()}this.ctl.update();for(let t of this.floors){for(let i of t.doors)i.p&&Math.abs(i.a-i.to)>.004&&(i.a+=(i.to-i.a)*Math.min(1,e*5),i.p.rotation.y=i.base+i.a,this.gl.shadowMap.needsUpdate=!0,this.touch());t.bulbs&&t.g.visible&&this.twinkle(t,this.clock);for(let i of t.vacs)if(i.on)this.drive(t,i,e);else{let r=i.v.position,H=i.it.x-r.x,n=i.it.y-r.z,V=Math.hypot(H,n);if(V>.01){let o=Math.min(1,e*.9/V);r.x+=H*o,r.z+=n*o,this.gl.shadowMap.needsUpdate=!0,this.touch()}}}this.pts&&this.moveParticles(this.clock)}drive(e,t,i){let r=l5(e.fl,t.it.x,t.it.y);if(!r)return;t.a??=.7;let H=t.v.position,n=H.x+Math.cos(t.a)*i*.45,V=H.z+Math.sin(t.a)*i*.45;n<r.x+.3||n>r.x+r.w-.3||V<r.y+.3||V>r.y+r.d-.3||e.fl.items.some(a=>!["rug","lamp","vacuum"].includes(a.kind)&&Math.hypot(a.x-n,a.y-V)<.55)?t.a+=1.9+Math.random():H.set(n,0,V),this.gl.shadowMap.needsUpdate=!0}render(){this.gl.render(this.scene,this.cam),this.cb.drawn()}project(e,t,i,r){let H=new O(t,i,r).add(e.g.position).project(this.cam);return{x:(H.x+1)/2*this.host.clientWidth,y:(1-H.y)/2*this.host.clientHeight,ok:H.z<1}}pick(e){let t=this.gl.domElement.getBoundingClientRect(),i=new d7;i.setFromCamera(new x1((e.clientX-t.left)/t.width*2-1,1-(e.clientY-t.top)/t.height*2),this.cam);let r=null;for(let n of this.floors)if(n.g.visible){for(let V of n.lamps)if(V.it.entity){let o=this.project(n,V.it.x,V.shade.position.y,V.it.y),a=Math.hypot(o.x-(e.clientX-t.left),o.y-(e.clientY-t.top));a<22&&(!r||a<r.d)&&(r={d:a,l:V})}}let H=i.intersectObjects(this.floors.filter(n=>n.g.visible).flatMap(n=>[...n.rooms.values()]))[0];return{lamp:r?.l.it,room:H?.object.userData.room}}taps(){let e=this.gl.domElement,t=null;e.addEventListener("pointerdown",r=>{if(t){t.multi=!0;return}t={x:r.clientX,y:r.clientY,id:r.pointerId,hold:setTimeout(()=>{t&&!t.moved&&!t.multi&&(t.held=!0,this.cb.hold(this.pick(r)))},550)}}),e.addEventListener("pointermove",r=>{t&&Math.hypot(r.clientX-t.x,r.clientY-t.y)>8&&(t.moved=!0,clearTimeout(t.hold))});let i=r=>{!t||r.pointerId!==t.id||(clearTimeout(t.hold),r.type==="pointerup"&&!t.moved&&!t.held&&!t.multi&&this.cb.tap(this.pick(r)),t=null)};e.addEventListener("pointerup",i),e.addEventListener("pointercancel",i)}},_8;function Yt(){if(_8)return _8;let C=document.createElement("canvas");C.width=C.height=64;let e=C.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,.5)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),_8=new P0(C)}var Qt={all:["Hele huset","Whole home"],lights_on:["lys t\xE6ndt","lights on"],light_on:["lys t\xE6ndt","light on"],open:["\xE5ben","open"],nopen:["\xE5bne","open"],tonight:["I aften","Tonight"],edit:["Rediger","Edit"],done:["F\xE6rdig","Done"],save:["Gem","Save"],cancel:["Annuller","Cancel"],back:["Tilbage","Back"],heat:["Varme","Heat"],look:["Udseende","Look"],room_empty:["Ingen enheder i rummet endnu.","No devices in this room yet."],turn_off_all:["Sluk alt lys","Turn off all lights"],turn_off_room:["Sluk","Turn off"],turn_on_room:["T\xE6nd","Turn on"],welcome:["Lad os bygge dit hus","Let's build your home"],welcome_txt:["RoomMate kan lave et m\xF8bleret hus ud fra dine omr\xE5der i Home Assistant. Bagefter tr\xE6kker du rummene p\xE5 plads.","RoomMate can make a furnished home from your areas in Home Assistant. Then drag the rooms into place."],not_built:["Huset er ikke tegnet endnu. En administrator kan g\xF8re det.","The home isn't drawn yet. An administrator can do it."],build:["Byg fra mine omr\xE5der","Build from my areas"],scratch:["Tegn selv","Draw it myself"],pick_areas:["Hvilke omr\xE5der er rum i huset?","Which areas are rooms in your home?"],no_floor:["Uden etage","No floor"],room:["Rum","Room"],door:["D\xF8r","Door"],window:["Vindue","Window"],opening:["\xC5bning","Opening"],thing:["Ting","Thing"],floor:["Etage","Floor"],photo:["Foto","Photo"],more:["Mere","More"],name:["Navn","Name"],area:["Omr\xE5de","Area"],none:["Ingen","None"],width:["Bredde","Width"],depth:["Dybde","Depth"],outdoor:["Udend\xF8rs","Outdoor"],flooring:["Gulv","Flooring"],entity:["Enhed","Entity"],rotate:["Drej","Rotate"],del:["Slet","Delete"],copy:["Kopier","Copy"],undo:["Fortryd","Undo"],tap_wall:["Tryk p\xE5 en v\xE6g","Tap a wall"],choose_thing:["V\xE6lg en ting","Choose a thing"],photo_txt:["Skriv billedets bredde, og tryk Find rummene. Eller tegn oven p\xE5 billedet. Billedet bliver i din Home Assistant.","Enter the picture's width and tap Find the rooms. Or draw on top of it. The picture stays in your Home Assistant."],photo_w:["Billedets bredde i meter","Picture width in metres"],photo_pick:["V\xE6lg billede","Choose picture"],photo_del:["Fjern billedet","Remove picture"],export:["Hent som RoomMate-fil","Download as RoomMate file"],import:["Indl\xE6s plan eller plantegning","Import plan or floor plan"],find:["Find rummene","Find the rooms"],found:["rum fundet. Ret dem til, hvis noget er forkert.","rooms found. Adjust them if anything is wrong."],found0:["Fandt ingen rum. Tegn dem oven p\xE5 billedet.","No rooms found. Draw them on top of the picture."],export_img:["Hent som plantegning (billede)","Download as floor plan (picture)"],no_pdf:["PDF kan ikke l\xE6ses. Tag et sk\xE6rmbillede af plantegningen, og indl\xE6s det.","PDF can't be read. Take a screenshot of the floor plan and import that."],replace_rooms:["Skal rummene p\xE5 etagen erstattes?","Replace the rooms on this floor?"],rebuild:["Byg forfra fra omr\xE5der","Rebuild from areas"],home_name:["Husets navn","Home name"],north:["Op p\xE5 tegningen vender mod (0 = nord, 90 = \xF8st)","Up on the drawing faces (0 = north, 90 = east)"],season:["Pynt","Decorations"],auto:["F\xF8lger datoen","Follows the date"],off:["Ingen","None"],christmas:["Jul","Christmas"],newyear:["Nyt\xE5r","New Year"],halloween:["Halloween","Halloween"],easter:["P\xE5ske","Easter"],weather:["Vejr","Weather"],weather_ent:["Vejr-enhed","Weather entity"],saved:["Gemt","Saved"],save_fail:["Kunne ikke gemme","Couldn't save"],bad_file:["Filen er ikke en RoomMate-plan","That file isn't a RoomMate plan"],discard:["Vil du kassere \xE6ndringerne?","Discard your changes?"],replace:["Skal det erstatte huset, du har nu?","Replace your current home?"],menu:["Menu","Menu"],homes:["Dine huse","Your homes"],this_home:["Dette hus","This home"],new_home:["Nyt hus","New home"],in_sidebar:["Vis i sidemenuen","Show in sidebar"],clear:["Ryd huset, og tegn selv","Clear and draw it myself"],restore:["Gendan det forrige hus","Restore previous home"],undelete:["Gendan slettet","Restore deleted"],del_home:["Slet huset","Delete this home"],del_all:["Slet alle huse","Delete all homes"],del_yes:["Slet","Delete"],create:["Opret","Create"],start_over:["Start forfra","Start over"],file:["Fil","File"],danger:["Slet","Delete"],ask_clear:["Skal huset ryddes, s\xE5 du kan tegne forfra?","Clear this home so you can draw it again?"],ask_del:["Skal huset slettes?","Delete this home?"],ask_all:["Skal alle huse slettes?","Delete all homes?"],can_restore:["Du kan gendanne det fra menuen bagefter.","You can restore it from the menu afterwards."],clear_yes:["Ryd","Clear"],restored:["Gendannet","Restored"],deleted:["Slettet","Deleted"],no_home:["Huset findes ikke mere:","This home no longer exists:"],my_devices:["Dine enheder","Your devices"],furniture:["M\xF8bler","Furniture"],search:["S\xF8g","Search"],place_all:["S\xE6t alle ind","Add them all"],all_placed:["Alle enheder fra dine rum er sat ind.","Every device in your rooms has been added."],need_area:["Giv rummene et omr\xE5de, s\xE5 dukker deres enheder op her. Tryk p\xE5 et rum, og v\xE6lg Omr\xE5de.","Give your rooms an area and their devices show up here. Tap a room and choose Area."],no_hits:["Ingen fundet","Nothing found"],g_living:["Stue","Living room"],g_kitchen:["K\xF8kken og bad","Kitchen and bath"],g_bed:["Soverum og kontor","Bedroom and office"],g_out:["Udenfor","Outdoors"],g_tech:["Enheder","Devices"],furnish:["M\xF8bl\xE9r rummet","Furnish the room"],hidden:["Vis i rummet","Show in the room"],ask_off:["Skal den slukkes?","Turn it off?"],added:["sat ind","added"],no_space:["Der er ikke plads i rummet","There is no space in the room"],site:["Hent husets m\xE5l og retning","Get the home's size and direction"],site_txt:["RoomMate sl\xE5r bygningerne op, der ligger ved stedet. Koordinaterne sendes til en kort-tjeneste (Overpass, private.coffee), kun n\xE5r du trykker S\xF8g.","RoomMate looks up the buildings at the place. The coordinates are sent to a map service (Overpass, private.coffee) only when you tap Search."],place:["Sted","Place"],site_pick:["Hvilken bygning er det?","Which building is it?"],site_none:["Fandt ingen bygning p\xE5 stedet.","No building found at this place."],built:["bygget","built"],levels:["etager","floors"],away:["m v\xE6k","m away"],use:["Brug","Use"],site_done:["Retningen er sat, og husets omrids vises som stiplet linje i tegningen.","The direction is set, and the outline of the home shows as a dashed line in the drawing."],site_net:["Kort-tjenesten svarer ikke. Pr\xF8v igen om lidt.","The map service isn't answering. Try again in a moment."],conflict:["Huset er \xE6ndret et andet sted imens. Skal din udgave gemmes alligevel?","The home was changed somewhere else meanwhile. Save your version anyway?"],overwrite:["Gem min","Save mine"],too_big:["Planen fylder for meget. Fjern et foto, og pr\xF8v igen.","The plan is too large. Remove a photo and try again."],discard_yes:["Kass\xE9r","Discard"],replace_yes:["Erstat","Replace"],on:["T\xE6ndt","On"],offs:["Slukket","Off"],closed:["Lukket","Closed"],opens:["\xC5ben","Open"],unavailable:["Ikke tilg\xE6ngelig","Unavailable"],playing:["Afspiller","Playing"],start:["Start","Start"],dock:["K\xF8r hjem","Dock"],pause:["Pause","Pause"],failed:["Det virkede ikke","That didn't work"],stop:["Stop","Stop"],open_it:["\xC5bn","Open"],close_it:["Luk","Close"],docked:["I ladestationen","Docked"],cleaning:["G\xF8r rent","Cleaning"],paused:["Pause","Paused"],wood:["Tr\xE6","Wood"],dark:["M\xF8rkt tr\xE6","Dark wood"],tile:["Fliser","Tiles"],concrete:["Beton","Concrete"],carpet:["T\xE6ppe","Carpet"],grass:["Gr\xE6s","Grass"],paving:["Bel\xE6gning","Paving"],deck:["Tr\xE6terrasse","Decking"],hint:["Tr\xE6k rummene p\xE5 plads. Tr\xE6k i kanten for at \xE6ndre st\xF8rrelse.","Drag rooms into place. Drag an edge to resize."],del_floor:["Slet etagen","Delete floor"],webgl:["Browseren kan ikke vise 3D (WebGL mangler).","This browser can't show 3D (no WebGL)."]},w8={lamp:["Loftslampe","Ceiling lamp"],floorlamp:["Gulvlampe","Floor lamp"],tv:["TV","TV"],speaker:["H\xF8jttaler","Speaker"],vacuum:["Robotst\xF8vsuger","Robot vacuum"],sensor:["Sensor","Sensor"],plug:["Stikkontakt","Smart plug"],radiator:["Radiator","Radiator"],printer3d:["3D-printer","3D printer"],sofa:["Sofa","Sofa"],armchair:["L\xE6nestol","Armchair"],coffee:["Sofabord","Coffee table"],table:["Spisebord","Dining table"],roundtable:["Rundt bord","Round table"],chair:["Stol","Chair"],desk:["Skrivebord","Desk"],shelf:["Reol","Bookshelf"],dresser:["Kommode","Dresser"],wardrobe:["Kl\xE6deskab","Wardrobe"],bed:["Dobbeltseng","Double bed"],single:["Enkeltseng","Single bed"],rug:["Gulvt\xE6ppe","Rug"],plant:["Plante","Plant"],fireplace:["Br\xE6ndeovn","Fireplace"],stairs:["Trappe","Stairs"],counter:["K\xF8kkenbord","Kitchen counter"],island:["K\xF8kken\xF8","Kitchen island"],fridge:["K\xF8leskab","Fridge"],stove:["Komfur","Stove"],dishwasher:["Opvaskemaskine","Dishwasher"],washer:["Vaskemaskine","Washing machine"],toilet:["Toilet","Toilet"],sink:["H\xE5ndvask","Sink"],shower:["Brus","Shower"],bathtub:["Badekar","Bathtub"],lounger:["Liggestol","Lounger"],tree:["Tr\xE6","Tree"],hedge:["H\xE6k","Hedge"],bbq:["Grill","Barbecue"],car:["Bil","Car"],bike:["Cykel","Bike"]},T8=C=>{let e=(C||"en").startsWith("da")?0:1,t=i=>(Qt[i]||w8[i]||[i,i])[e];return t.lang=e?"en":"da",t},el={...Qt,...w8},tl=Object.keys(w8),Jt={g_living:["sofa","armchair","coffee","table","roundtable","chair","shelf","dresser","rug","plant","fireplace","stairs"],g_kitchen:["counter","island","fridge","stove","dishwasher","washer","toilet","sink","shower","bathtub"],g_bed:["bed","single","wardrobe","desk","printer3d"],g_out:["lounger","tree","hedge","bbq","car","bike"],g_tech:["lamp","floorlamp","tv","speaker","vacuum","radiator","sensor","plug"]};var E2=C=>(C||"").split(".")[0],X9=["unavailable","unknown"],jt=["light","switch","fan","cover","climate","media_player","vacuum","lock","humidifier","binary_sensor","sensor"],ua=["door","window","garage_door","opening","motion","occupancy","presence","smoke","moisture","gas","carbon_monoxide"],ha=["temperature","humidity","carbon_dioxide","power","pm25","illuminance"],E3=["door","window","garage_door","opening"],O7={};function Z0(C){if(O7.e===C.entities&&O7.d===C.devices&&O7.n===Object.keys(C.states).length)return O7.idx;let e={};for(let[i,r]of Object.entries(C.entities||{})){let H=r.area_id||C.devices?.[r.device_id]?.area_id,n=C.states[i],V=E2(i);if(!H||!n||r.hidden||r.entity_category||!jt.includes(V))continue;let o=n.attributes.device_class;V==="binary_sensor"&&!ua.includes(o)||V==="sensor"&&!ha.includes(o)||(e[H]||=[]).push(i)}let t=i=>jt.indexOf(E2(i));for(let i of Object.values(e))i.sort((r,H)=>t(r)-t(H));return O7={e:C.entities,d:C.devices,n:Object.keys(C.states).length,idx:e},e}var C5=(C,e)=>(C.states[e]?.attributes.friendly_name||C.entities?.[e]?.name||e).trim();function E7(C,e){let t=Z0(C)[e]||[],i=C.states,r=new Set,H={lights:[],windows:[],doors:[],things:[]};for(let n of t){let V=E2(n),o=i[n].attributes,a=`${C5(C,n)} ${n}`.toLowerCase(),L=C.entities[n]?.device_id||n;if(V==="light"){!o.is_hue_group&&!Array.isArray(o.entity_id)&&H.lights.push(n);continue}if(V==="binary_sensor"){o.device_class==="window"?H.windows.push(n):E3.includes(o.device_class)&&H.doors.push(n);continue}if(r.has(L))continue;let d=null;V==="media_player"?d=o.device_class==="tv"||/\btv\b|fjernsyn|projektor|projector/.test(a)?"tv":"speaker":V==="vacuum"?d="vacuum":V==="climate"?d="radiator":(V==="switch"||V==="sensor")&&(d=/opvaske|dishwasher/.test(a)?"dishwasher":/vaskemaskine|tørretumbler|washer|dryer/.test(a)?"washer":/3d.?print|prusa|bambu|printer/.test(a)?"printer3d":null),!(!d||H.things.some(s=>s.kind===d&&["tv","vacuum","dishwasher","washer","printer3d"].includes(d)))&&(r.add(L),H.things.push({kind:d,entity:n}))}if(!H.lights.length){let n=t.find(V=>E2(V)==="light");n&&H.lights.push(n)}return H}function O8(C,e){let t=C.states[e];if(!t||t.state!=="on")return null;let i=t.attributes.brightness;return{rgb:t.attributes.rgb_color||[255,190,112],i:i==null?.9:.3+.7*i/255}}var R7=(C,e)=>{let t=C.states[e]?.state;return t==="on"||t==="open"||t==="opening"||t==="unlocked"},E8=(C,e)=>{let t=C.states[e]?.state;return!!t&&!["off","idle","standby","paused","docked","closed",...X9].includes(t)};function q9(C,e){if(!e.area)return null;let i=C.areas?.[e.area]?.temperature_entity_id||(Z0(C)[e.area]||[]).find(H=>E2(H)==="sensor"&&C.states[H].attributes.device_class==="temperature"),r=parseFloat(C.states[i]?.state);return Number.isFinite(r)?{v:r,c:/F/.test(C.states[i].attributes.unit_of_measurement||"")?(r-32)*5/9:r}:null}function R8(C){let e=Object.keys(C.states).find(i=>i.startsWith("sensor.")&&/menumate_(dagens_ret|today|tonight)/.test(i)),t=e&&C.states[e].state;return t&&![...X9,"","none","None"].includes(t)?{e,s:t}:null}function ei(C,e,t=new Date){let i=C.states["sun.sun"],r=e.weather||Object.keys(C.states).find(a=>a.startsWith("weather.")),H=C.states[r],n=H?.state||"",V=t.getHours()+t.getMinutes()/60,o=parseFloat(H?.attributes.temperature)<=(/F/.test(H?.attributes.temperature_unit||"")?32:0);return{elev:i?.attributes.elevation??45*Math.sin((V-6)/12*Math.PI),az:i?.attributes.azimuth??V*15,fall:/snowy/.test(n)?"snow":/rain|pouring/.test(n)?"rain":null,snow:/snowy/.test(n)&&(o||!H?.attributes.temperature),dull:/cloudy|rain|pouring|fog|snowy|lightning/.test(n)&&!/partly/.test(n)?1:/partly/.test(n)?.4:0}}var P7=(C,e)=>`${e.toLocaleString(C.locale?.language||C.language||"en",{minimumFractionDigits:1,maximumFractionDigits:1})}\xB0`,ma=C=>/F/.test(C.config?.unit_system?.temperature||""),ti=C=>ma(C)?["59\xB0","81\xB0"]:["15\xB0","27\xB0"];function ii(C,e){let t=new Set(e.floors.flatMap(H=>[...H.items,...H.openings]).map(H=>H.entity).filter(Boolean)),i=[],r=new Set;return e.floors.forEach((H,n)=>H.rooms.forEach(V=>{if(!V.area||r.has(V.area))return;r.add(V.area);let o=E7(C,V.area);for(let[a,L]of[...o.lights.map(d=>["lamp",d]),...o.windows.map(d=>["window",d]),...o.doors.map(d=>["door",d]),...o.things.map(d=>[d.kind,d.entity])])!t.has(L)&&!(V.hide||[]).includes(L)&&i.push({kind:a,entity:L,room:V,fi:n})})),i}var Ci="M11 9C8.79 9 7 10.79 7 13S8.79 17 11 17 15 15.21 15 13 13.21 9 11 9M11 15C9.9 15 9 14.11 9 13S9.9 11 11 11 13 11.9 13 13 12.11 15 11 15M7 4H14C16.21 4 18 5.79 18 8V9H16V8C16 6.9 15.11 6 14 6H7C5.9 6 5 6.9 5 8V20H16V18H18V22H3V8C3 5.79 4.79 4 7 4M19 10.5C19 10.5 21 12.67 21 14C21 15.1 20.1 16 19 16S17 15.1 17 14C17 12.67 19 10.5 19 10.5";var ri="M11,4H13V16L18.5,10.5L19.92,11.92L12,19.84L4.08,11.92L5.5,10.5L11,16V4Z";var Hi="M9,11H15V8L19,12L15,16V13H9V16L5,12L9,8V11M2,20V4H4V20H2M20,20V4H22V20H20Z";var ni="M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z";var Vi="M13,20H11V8L5.5,13.5L4.08,12.08L12,4.16L19.92,12.08L18.5,13.5L13,8V20Z";var oi="M20 19V3H4V19H2V21H22V19H20M16 9H18V11H16V9M14 11H6V9H14V11M18 7H16V5H18V7M14 5V7H6V5H14M6 19V13H14V14.82C13.55 15.14 13.25 15.66 13.25 16.25C13.25 17.22 14.03 18 15 18S16.75 17.22 16.75 16.25C16.75 15.66 16.45 15.13 16 14.82V13H18V19H6Z";var ai="M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z";var Li="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z";var si="M7,17L10.2,10.2L17,7L13.8,13.8L7,17M12,11.1A0.9,0.9 0 0,0 11.1,12A0.9,0.9 0 0,0 12,12.9A0.9,0.9 0 0,0 12.9,12A0.9,0.9 0 0,0 12,11.1M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22A10,10 0 0,1 2,12A10,10 0 0,1 12,2M12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4Z";var Mi="M19,21H8V7H19M19,5H8A2,2 0 0,0 6,7V21A2,2 0 0,0 8,23H19A2,2 0 0,0 21,21V7A2,2 0 0,0 19,5M16,1H4A2,2 0 0,0 2,3V17H4V3H16V1Z";var li="M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19M8,9H16V19H8V9M15.5,4L14.5,3H9.5L8.5,4H5V6H19V4H15.5Z";var di="M8,3C6.89,3 6,3.89 6,5V21H18V5C18,3.89 17.11,3 16,3H8M8,5H16V19H8V5M13,11V13H15V11H13Z";var ci="M12,3C10.89,3 10,3.89 10,5H3V19H2V21H22V19H21V5C21,3.89 20.11,3 19,3H12M12,5H19V19H12V5M5,11H7V13H5V11Z";var pi="M16,12A2,2 0 0,1 18,10A2,2 0 0,1 20,12A2,2 0 0,1 18,14A2,2 0 0,1 16,12M10,12A2,2 0 0,1 12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12M4,12A2,2 0 0,1 6,10A2,2 0 0,1 8,12A2,2 0 0,1 6,14A2,2 0 0,1 4,12Z";var ui="M12,11A1,1 0 0,0 11,12A1,1 0 0,0 12,13A1,1 0 0,0 13,12A1,1 0 0,0 12,11M12.5,2C17,2 17.11,5.57 14.75,6.75C13.76,7.24 13.32,8.29 13.13,9.22C13.61,9.42 14.03,9.73 14.35,10.13C18.05,8.13 22.03,8.92 22.03,12.5C22.03,17 18.46,17.1 17.28,14.73C16.78,13.74 15.72,13.3 14.79,13.11C14.59,13.59 14.28,14 13.88,14.34C15.87,18.03 15.08,22 11.5,22C7,22 6.91,18.42 9.27,17.24C10.25,16.75 10.69,15.71 10.89,14.79C10.4,14.59 9.97,14.27 9.65,13.87C5.96,15.85 2,15.07 2,11.5C2,7 5.56,6.89 6.74,9.26C7.24,10.25 8.29,10.68 9.22,10.87C9.41,10.39 9.73,9.97 10.14,9.65C8.15,5.96 8.94,2 12.5,2Z";var hi="M14,2L20,8V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V4A2,2 0 0,1 6,2H14M18,20V9H13V4H6V20H18M12,19L8,15H10.5V12H13.5V15H16L12,19Z";var mi="M14,2L20,8V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V4A2,2 0 0,1 6,2H14M18,20V9H13V4H6V20H18M12,12L16,16H13.5V19H10.5V16H8L12,12Z";var Ai="M10,5V10H9V5H5V13H9V12H10V17H9V14H5V19H12V17H13V19H19V17H21V21H3V3H21V15H19V10H13V15H12V9H19V5H10Z";var fi="M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,4A8,8 0 0,1 20,12C20,14.4 19,16.5 17.3,18C15.9,16.7 14,16 12,16C10,16 8.2,16.7 6.7,18C5,16.5 4,14.4 4,12A8,8 0 0,1 12,4M14,5.89C13.62,5.9 13.26,6.15 13.1,6.54L11.81,9.77L11.71,10C11,10.13 10.41,10.6 10.14,11.26C9.73,12.29 10.23,13.45 11.26,13.86C12.29,14.27 13.45,13.77 13.86,12.74C14.12,12.08 14,11.32 13.57,10.76L13.67,10.5L14.96,7.29L14.97,7.26C15.17,6.75 14.92,6.17 14.41,5.96C14.28,5.91 14.15,5.89 14,5.89M10,6A1,1 0 0,0 9,7A1,1 0 0,0 10,8A1,1 0 0,0 11,7A1,1 0 0,0 10,6M7,9A1,1 0 0,0 6,10A1,1 0 0,0 7,11A1,1 0 0,0 8,10A1,1 0 0,0 7,9M17,9A1,1 0 0,0 16,10A1,1 0 0,0 17,11A1,1 0 0,0 18,10A1,1 0 0,0 17,9Z";var xi="M13.5,8H12V13L16.28,15.54L17,14.33L13.5,12.25V8M13,3A9,9 0 0,0 4,12H1L4.96,16.03L9,12H6A7,7 0 0,1 13,5A7,7 0 0,1 20,12A7,7 0 0,1 13,19C11.07,19 9.32,18.21 8.06,16.94L6.64,18.36C8.27,20 10.5,21 13,21A9,9 0 0,0 22,12A9,9 0 0,0 13,3";var vi="M10,20V14H14V20H19V12H22L12,3L2,12H5V20H10Z";var Si="M12 3L2 12H5V20H10V14H14V15.11L19.43 9.68L12 3M21.04 11.14C20.9 11.14 20.76 11.2 20.65 11.3L19.65 12.3L21.7 14.35L22.7 13.35C22.91 13.14 22.91 12.79 22.7 12.58L21.42 11.3C21.32 11.2 21.18 11.14 21.04 11.14M19.06 12.88L13 18.94V21H15.06L21.11 14.93L19.06 12.88Z";var gi="M19,19H5V5H19M19,3H5A2,2 0 0,0 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5A2,2 0 0,0 19,3M13.96,12.29L11.21,15.83L9.25,13.47L6.5,17H17.5L13.96,12.29Z";var P8="M12,2A7,7 0 0,0 5,9C5,11.38 6.19,13.47 8,14.74V17A1,1 0 0,0 9,18H15A1,1 0 0,0 16,17V14.74C17.81,13.47 19,11.38 19,9A7,7 0 0,0 12,2M9,21A1,1 0 0,0 10,22H14A1,1 0 0,0 15,21V20H9V21Z";var Zi="M15 14V16A1 1 0 0 1 14 17H10A1 1 0 0 1 9 16V14A5 5 0 1 1 15 14M14 18H10V19A1 1 0 0 0 11 20H13A1 1 0 0 0 14 19M7 19V18H5V19A1 1 0 0 0 6 20H7.17A2.93 2.93 0 0 1 7 19M5 10A6.79 6.79 0 0 1 5.68 7A4 4 0 0 0 4 14.45V16A1 1 0 0 0 5 17H7V14.88A6.92 6.92 0 0 1 5 10M17 18V19A2.93 2.93 0 0 1 16.83 20H18A1 1 0 0 0 19 19V18M18.32 7A6.79 6.79 0 0 1 19 10A6.92 6.92 0 0 1 17 14.88V17H19A1 1 0 0 0 20 16V14.45A4 4 0 0 0 18.32 7Z";var yi="M12,17A2,2 0 0,0 14,15C14,13.89 13.1,13 12,13A2,2 0 0,0 10,15A2,2 0 0,0 12,17M18,8A2,2 0 0,1 20,10V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V10C4,8.89 4.9,8 6,8H7V6A5,5 0 0,1 12,1A5,5 0 0,1 17,6V8H18M12,3A3,3 0 0,0 9,6V8H15V6A3,3 0 0,0 12,3Z";var _i="M19,13H5V11H19V13Z";var bi="M10,0.2C9,0.2 8.2,1 8.2,2C8.2,3 9,3.8 10,3.8C11,3.8 11.8,3 11.8,2C11.8,1 11,0.2 10,0.2M15.67,1A7.33,7.33 0 0,0 23,8.33V7A6,6 0 0,1 17,1H15.67M18.33,1C18.33,3.58 20.42,5.67 23,5.67V4.33C21.16,4.33 19.67,2.84 19.67,1H18.33M21,1A2,2 0 0,0 23,3V1H21M7.92,4.03C7.75,4.03 7.58,4.06 7.42,4.11L2,5.8V11H3.8V7.33L5.91,6.67L2,22H3.8L6.67,13.89L9,17V22H10.8V15.59L8.31,11.05L9.04,8.18L10.12,10H15V8.2H11.38L9.38,4.87C9.08,4.37 8.54,4.03 7.92,4.03Z";var wi="M14,19H18V5H14M6,19H10V5H6V19Z";var Ti="M20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18,2.9 17.35,2.9 16.96,3.29L15.12,5.12L18.87,8.87M3,17.25V21H6.75L17.81,9.93L14.06,6.18L3,17.25Z";var Oi="M8,5.14V19.14L19,12.14L8,5.14Z";var Ei="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z";var Ri="M7.5,10.5A1.5,1.5 0 0,1 9,12A1.5,1.5 0 0,1 7.5,13.5C6.66,13.5 6,12.83 6,12A1.5,1.5 0 0,1 7.5,10.5M16.5,10.5A1.5,1.5 0 0,1 18,12A1.5,1.5 0 0,1 16.5,13.5A1.5,1.5 0 0,1 15,12A1.5,1.5 0 0,1 16.5,10.5M4.22,2H19.78C21,2 22,3 22,4.22V19.78A2.22,2.22 0 0,1 19.78,22H4.22C3,22 2,21 2,19.78V4.22A2.22,2.22 0 0,1 4.22,2M12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4Z";var Pi="M12,2C14.65,2 17.19,3.06 19.07,4.93L17.65,6.35C16.15,4.85 14.12,4 12,4C9.88,4 7.84,4.84 6.35,6.35L4.93,4.93C6.81,3.06 9.35,2 12,2M3.66,6.5L5.11,7.94C4.39,9.17 4,10.57 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12C20,10.57 19.61,9.17 18.88,7.94L20.34,6.5C21.42,8.12 22,10.04 22,12A10,10 0 0,1 12,22A10,10 0 0,1 2,12C2,10.04 2.58,8.12 3.66,6.5M12,6A6,6 0 0,1 18,12C18,13.59 17.37,15.12 16.24,16.24L14.83,14.83C14.08,15.58 13.06,16 12,16C10.94,16 9.92,15.58 9.17,14.83L7.76,16.24C6.63,15.12 6,13.59 6,12A6,6 0 0,1 12,6M12,8A1,1 0 0,0 11,9A1,1 0 0,0 12,10A1,1 0 0,0 13,9A1,1 0 0,0 12,8Z";var ki="M16.89,15.5L18.31,16.89C19.21,15.73 19.76,14.39 19.93,13H17.91C17.77,13.87 17.43,14.72 16.89,15.5M13,17.9V19.92C14.39,19.75 15.74,19.21 16.9,18.31L15.46,16.87C14.71,17.41 13.87,17.76 13,17.9M19.93,11C19.76,9.61 19.21,8.27 18.31,7.11L16.89,8.53C17.43,9.28 17.77,10.13 17.91,11M15.55,5.55L11,1V4.07C7.06,4.56 4,7.92 4,12C4,16.08 7.05,19.44 11,19.93V17.91C8.16,17.43 6,14.97 6,12C6,9.03 8.16,6.57 11,6.09V10L15.55,5.55Z";var Ii="M11,9H9V2H7V9H5V2H3V9C3,11.12 4.66,12.84 6.75,12.97V22H9.25V12.97C11.34,12.84 13,11.12 13,9V2H11V9M16,6V14H18.5V22H21V2C18.24,2 16,4.24 16,6Z";var Bi="M12.5 7C12.5 5.89 13.39 5 14.5 5H18C19.1 5 20 5.9 20 7V9.16C18.84 9.57 18 10.67 18 11.97V14H12.5V7M6 11.96V14H11.5V7C11.5 5.89 10.61 5 9.5 5H6C4.9 5 4 5.9 4 7V9.15C5.16 9.56 6 10.67 6 11.96M20.66 10.03C19.68 10.19 19 11.12 19 12.12V15H5V12C5 10.9 4.11 10 3 10S1 10.9 1 12V17C1 18.1 1.9 19 3 19V21H5V19H19V21H21V19C22.1 19 23 18.1 23 17V12C23 10.79 21.91 9.82 20.66 10.03Z";var Fi="M12,12A3,3 0 0,0 9,15A3,3 0 0,0 12,18A3,3 0 0,0 15,15A3,3 0 0,0 12,12M12,20A5,5 0 0,1 7,15A5,5 0 0,1 12,10A5,5 0 0,1 17,15A5,5 0 0,1 12,20M12,4A2,2 0 0,1 14,6A2,2 0 0,1 12,8C10.89,8 10,7.1 10,6C10,4.89 10.89,4 12,4M17,2H7C5.89,2 5,2.89 5,4V20A2,2 0 0,0 7,22H17A2,2 0 0,0 19,20V4C19,2.89 18.1,2 17,2Z";var Di="M18,18H6V6H18V18Z";var Ni="M15 13V5A3 3 0 0 0 9 5V13A5 5 0 1 0 15 13M12 4A1 1 0 0 1 13 5V8H11V5A1 1 0 0 1 12 4Z";var Ui="M16.95,16.95L14.83,14.83C15.55,14.1 16,13.1 16,12C16,11.26 15.79,10.57 15.43,10L17.6,7.81C18.5,9 19,10.43 19,12C19,13.93 18.22,15.68 16.95,16.95M12,5C13.57,5 15,5.5 16.19,6.4L14,8.56C13.43,8.21 12.74,8 12,8A4,4 0 0,0 8,12C8,13.1 8.45,14.1 9.17,14.83L7.05,16.95C5.78,15.68 5,13.93 5,12A7,7 0 0,1 12,5M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12C22,6.47 17.5,2 12,2Z";var zi="M12.5,8C9.85,8 7.45,9 5.6,10.6L2,7V16H11L7.38,12.38C8.77,11.22 10.54,10.5 12.5,10.5C16.04,10.5 19.05,12.81 20.1,16L22.47,15.22C21.08,11.03 17.15,8 12.5,8Z";var Gi="M2,2H8V4H16V2H22V8H20V16H22V22H16V20H8V22H2V16H4V8H2V2M16,8V6H8V8H6V16H8V18H16V16H18V8H16M4,4V6H6V4H4M18,4V6H20V4H18M4,18V20H6V18H4M18,18V20H20V18H18Z";var Wi="M21 20V2H3V20H1V23H23V20M19 4V11H13V4M5 4H11V11H5M5 20V13H11V20M13 20V13H19V20Z";var $i="M21 20V2H3V20H1V23H23V20M19 4V11H17V4M5 4H7V11H5M5 20V13H7V20M9 20V4H15V20M17 20V13H19V20Z";var Xi={edit:Ti,bulb:P8,bulbs:Zi,door:ci,window:$i,food:Ii,heat:Ni,back:ni,close:Li,undo:zi,room:Gi,doorc:di,winc:Wi,open:Hi,sofa:Bi,photo:gi,more:pi,rotate:ki,del:li,copy:Mi,plus:Ei,light:P8,switch:Ri,fan:ui,cover:oi,climate:Ui,media_player:Fi,vacuum:Pi,lock:yi,humidifier:Ci,binary_sensor:bi,sensor:fi,play:Oi,pause:wi,up:Vi,down:ri,stop:Di,home:vi,build:Si,file:mi,save:hi,image:Ai,compass:si,restore:xi,check:ai,minus:_i},J1=C=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${Xi[C]||Xi.sensor}"/></svg>`,y1=C=>String(C??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),qi=`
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
.menu{max-height:82%;z-index:6}.menu h3{font-size:14px;color:var(--dim);font-weight:600;margin:14px 8px 2px}.menu .rows{padding-bottom:18px}
.mi{display:flex;align-items:center;gap:12px;width:100%;min-height:50px;padding:0 8px;text-align:left;border-radius:12px;font-weight:600}.mi .ic{color:var(--dim)}.mi>span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.mi[aria-current=true]{background:#37302a}.mi[aria-current=true] .ic{color:var(--amber)}.mi.r,.mi.r .ic{color:#ff9b7d}
.menu input[type=text]{width:100%;height:46px;border-radius:12px;border:1px solid var(--line);background:#2a2521;padding:0 12px;font-size:16px}.nw{display:flex;gap:8px;padding:4px 8px}.nw input{flex:1;min-width:0}
.shade{position:absolute;inset:0;background:rgba(10,8,7,.5);z-index:5}.hello .ib{position:absolute;right:10px;top:10px}
.mi small{display:block;color:var(--dim);font-weight:500;font-size:13px}.pick{display:flex;flex-wrap:wrap;gap:8px;padding:0 12px 10px}.seg2{display:flex;gap:4px}.pick input{flex:1 1 140px;min-width:0;height:44px;border-radius:12px;border:1px solid var(--line);background:#2a2521;padding:0 12px;font-size:16px}.gh{font-size:13px;color:var(--dim);margin:6px 14px 0;font-weight:600}.nt{color:var(--dim);padding:0 14px 14px;margin:0}
.insp details{border-top:1px solid var(--line);padding-top:6px}.insp summary{min-height:44px;display:flex;align-items:center;font-weight:600;cursor:pointer}.gl{-webkit-touch-callout:none;-webkit-user-select:none;user-select:none}.hello select{width:100%;height:46px;border-radius:12px;border:1px solid var(--line);background:#2a2521;padding:0 12px;font-size:16px}.hello a{color:var(--amber)}.hello .mi small{white-space:normal}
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
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}`;function Yi(C,e,t,i){let r=e*t,H=new Float64Array(256);for(let _=0;_<r;_++)H[C[_]]++;let n=0,V=0,o=0,a=-1,L=128;for(let _=0;_<256;_++)n+=_*H[_];for(let _=0;_<256;_++){if(o+=H[_],!o||o===r)continue;V+=_*H[_];let I=V/o-(n-V)/(r-o),B=o*(r-o)*I*I;B>a&&(a=B,L=_)}let d=0;for(let _=0;_<=L;_++)d+=H[_];let s=d>r/2,M=new Uint8Array(r);for(let _=0;_<r;_++)M[_]=C[_]<=L!==s?1:0;let l=new Int32Array(r),u=new Uint8Array(r);for(let _=0;_<r;_++){if(!M[_]||u[_])continue;let I=0,B=0,N=e,K=0,C1=t,n1=0,u1=[];for(l[I++]=_,u[_]=1;I;){let F1=l[--I],K1=F1%e,z1=F1/e|0;u1.push(F1),B++,K1<N&&(N=K1),K1>K&&(K=K1),z1<C1&&(C1=z1),z1>n1&&(n1=z1);for(let Q=-1;Q<=1;Q++)for(let H1=-1;H1<=1;H1++){let i1=K1+H1,T1=z1+Q;if(i1<0||T1<0||i1>=e||T1>=t)continue;let P1=T1*e+i1;M[P1]&&!u[P1]&&(u[P1]=1,l[I++]=P1)}}if(Math.max(K-N,n1-C1)<i*.9)for(let F1 of u1)M[F1]=0}let c=new Float32Array(r),p=Math.SQRT2,A=1e6;for(let _=0;_<r;_++)c[_]=M[_]?0:A;for(let _=0;_<t;_++)for(let I=0;I<e;I++){let B=_*e+I,N=c[B];I&&(N=Math.min(N,c[B-1]+1)),_&&(N=Math.min(N,c[B-e]+1),I&&(N=Math.min(N,c[B-e-1]+p)),I<e-1&&(N=Math.min(N,c[B-e+1]+p))),c[B]=N}for(let _=t-1;_>=0;_--)for(let I=e-1;I>=0;I--){let B=_*e+I,N=c[B];I<e-1&&(N=Math.min(N,c[B+1]+1)),_<t-1&&(N=Math.min(N,c[B+e]+1),I<e-1&&(N=Math.min(N,c[B+e+1]+p)),I&&(N=Math.min(N,c[B+e-1]+p))),c[B]=N}let S=new Int32Array(r),f=new Int32Array(r),Z=i*.53,v=0,b=0,m=0,g=new Set;for(let _=0;_<r;_++){if(S[_]||c[_]<Z)continue;m++;let I=0;for(l[I++]=_,S[_]=m;I;){let B=l[--I],N=B%e,K=B/e|0;f[b++]=B,(!N||!K||N===e-1||K===t-1)&&g.add(m);for(let[C1,n1]of[[-1,N>0],[1,N<e-1],[-e,K>0],[e,K<t-1]])n1&&!S[B+C1]&&c[B+C1]>=Z&&(S[B+C1]=m,l[I++]=B+C1)}}for(;v<b;){let _=f[v++],I=_%e,B=_/e|0;for(let[N,K]of[[-1,I>0],[1,I<e-1],[-e,B>0],[e,B<t-1]])K&&!S[_+N]&&!M[_+N]&&(S[_+N]=S[_],f[b++]=_+N)}let w=Array.from({length:m+1},()=>new Uint32Array(e)),T=Array.from({length:m+1},()=>new Uint32Array(t)),R=new Float64Array(m+1);for(let _=0;_<r;_++){let I=S[_];I&&(w[I][_%e]++,T[I][_/e|0]++,R[I]++)}let W=(_,I,B)=>{let N=0;for(let K=0;K<_.length;K++)if(N+=_[K],N>=I*B)return K;return _.length-1},$=[];for(let _=1;_<=m;_++){if(g.has(_)||R[_]<i*i*1.2)continue;let I={x0:W(w[_],R[_],.012)/i,x1:(W(w[_],R[_],.988)+1)/i,y0:W(T[_],R[_],.012)/i,y1:(W(T[_],R[_],.988)+1)/i};I.x1-I.x0>.8&&I.y1-I.y0>.8&&$.push(I)}for(let[_,I]of[["x0","x1"],["y0","y1"]]){let B=$.flatMap(K=>[[K,_],[K,I]]).sort((K,C1)=>K[0][K[1]]-C1[0][C1[1]]),N=0;for(;N<B.length;){let K=N+1,C1=B[N][0][B[N][1]];for(;K<B.length&&B[K][0][B[K][1]]-C1<.4;)K++;let n1=B.slice(N,K).reduce((u1,[F1,K1])=>u1+F1[K1],0)/(K-N);for(let[u1,F1]of B.slice(N,K))u1[F1]=Math.round(n1*20)/20;N=K}}return $.filter(_=>_.x1-_.x0>.7&&_.y1-_.y0>.7).map(_=>({x:_.x0,y:_.y0,w:+(_.x1-_.x0).toFixed(2),d:+(_.y1-_.y0).toFixed(2)})).sort((_,I)=>_.y-I.y||_.x-I.x)}var xa={lamp:["light","switch"],floorlamp:["light","switch"],tv:["media_player"],speaker:["media_player"],vacuum:["vacuum"],radiator:["climate","switch","sensor"],fireplace:["climate","switch","binary_sensor"]},Ki={bath:"#cfe0e2",kitchen:"#f0ddb4",living:"#f3d3b3",bed:"#dcd3e6",kid:"#d8e4c4",office:"#d3dcea",hall:"#e6ddcf",outdoor:"#c8d9ae",room:"#eadfce"},k7=C=>Math.round(C*10)/10,Qi=C=>JSON.parse(JSON.stringify(C)),e0=(C,e,t,i,r="")=>new Promise(H=>{let n=document.createElement("div");n.className="hello",n.style.zIndex=8,n.innerHTML=`<div role="alertdialog"><h2>${y1(e)}</h2>${r?`<p>${y1(r)}</p>`:""}<div class="acts"><button class="btn p" data-y>${i}</button><button class="btn" data-n>${t("cancel")}</button></div></div>`,n.onclick=V=>{let o=V.target.closest("button");o&&(n.remove(),H("y"in o.dataset))},C.appendChild(n),n.querySelector("[data-n]").focus()}),Ji=async C=>{let e=JSON.parse(await C.text());if(!Array.isArray(e.floors)||!e.floors.length||!e.floors.every(t=>Array.isArray(t.rooms)&&Array.isArray(t.items)&&Array.isArray(t.openings)))throw new Error("plan");return{...w3(),...e}};function K9(C,e,t,i,r){let H=Object.values(e.floors||{}).sort((d,s)=>(d.level??0)-(s.level??0)),n=Object.values(e.areas||{}),V=[...H.map(d=>({id:d.floor_id,name:d.name,areas:n.filter(s=>s.floor_id===d.floor_id)})),{id:null,name:t("no_floor"),areas:n.filter(d=>!d.floor_id||!e.floors?.[d.floor_id])}].filter(d=>d.areas.length),o=document.createElement("div");o.className="hello",o.innerHTML=`<div><h2>${t("pick_areas")}</h2>${V.map((d,s)=>`<h3>${y1(d.name)}</h3>${d.areas.map(M=>`<label class="ck"><input type="checkbox" data-g="${s}" value="${y1(M.area_id)}" ${(d.id||!H.length)&&!/server|netværk|network|system/i.test(M.name+d.name)?"checked":""}>${y1(M.name)}</label>`).join("")}`).join("")}<div class="acts"><button class="btn p" data-ok>${t("build")}</button><button class="btn" data-no>${t("cancel")}</button></div></div>`;let a=o.querySelector("[data-ok]"),L=()=>{a.disabled=!o.querySelector("input:checked")};o.addEventListener("change",L),L(),o.querySelector("[data-no]").onclick=()=>{o.remove()},a.onclick=()=>{let d=V.map((s,M)=>({name:s.id||H.length?s.name:t("floor")+" 1",areas:[...o.querySelectorAll(`input[data-g="${M}"]:checked`)].map(l=>({id:l.value,name:e.areas[l.value].name,...E7(e,l.value)}))}));o.remove(),i(Ut(d,"",r))},C.appendChild(o)}var Y9=class{constructor(e,{plan:t,hass:i,t:r,floor:H,save:n,close:V,toast:o,picture:a}){this.pics=[],Object.assign(this,{host:e,hass:i,t:r,save:n,close:V,toast:o}),this.plan=this.lift(Qi(t)),this.plan.floors.length||this.plan.floors.push({id:q2("f"),name:r("floor")+" 1",rooms:[],openings:[],items:[]}),this.fi=Math.max(0,this.plan.floors.findIndex(L=>L.id===H)),this.hist=[],this.tool=null,this.sel=null,this.ptr=new Map,this.orig=JSON.stringify(this.plan),this.el=document.createElement("div"),this.el.className="ed",this.el.innerHTML='<div class="hd"></div><div class="cv"><svg></svg><div class="hint"></div></div><div class="ft"></div>',e.appendChild(this.el),this.svg=this.el.querySelector("svg"),this.ft=this.el.querySelector(".ft"),this.events(),requestAnimationFrame(()=>{this.fit(),this.all(),a&&this.setPhoto(a)}),this.ro=new ResizeObserver(()=>{this.fitted||this.fit(),this.draw()}),this.ro.observe(this.svg)}lift(e){for(let t of e.floors)t.photo?.src?.startsWith("data:")&&(t.photo.src=`#${this.pics.push(t.photo.src)-1}`);return e}pic(e){return e[0]==="#"?this.pics[+e.slice(1)]:e}get f(){return this.plan.floors[this.fi]}remove(){this.ro.disconnect(),this.el.remove()}mark(){this.hist.push(JSON.stringify(this.plan)),this.hist.length>60&&this.hist.shift()}undo(){let e=this.hist.pop();e&&(this.plan=JSON.parse(e),this.fi=Math.min(this.fi,this.plan.floors.length-1),this.sel=null,this.all())}fit(){let e=this.svg.clientWidth,t=this.svg.clientHeight;if(!e||!t)return;let i=J5(this.f),r=i.x1-i.x0,H=i.y1-i.y0;this.s=Math.min((e-50)/r,(t-80)/H,110),this.ox=(e-r*this.s)/2-i.x0*this.s,this.oy=(t-H*this.s)/2+8-i.y0*this.s,this.fitted=!0}all(){this.head(),this.draw(),this.foot()}head(){let e=this.el.querySelector(".hd"),t=this.t;e.innerHTML=`<button class="ib" data-a="close" aria-label="${t("cancel")}">${J1("close")}</button><div class="scroll">${this.plan.floors.map((i,r)=>`<button class="tab" data-f="${r}" aria-pressed="${r===this.fi}">${y1(i.name)}</button>`).join("")}<button class="ib" data-a="addf" aria-label="${t("floor")}">${J1("plus")}</button></div><button class="ib" data-a="undo" aria-label="${t("undo")}" ${this.hist.length?"":"disabled style='opacity:.35'"}>${J1("undo")}</button><button class="btn p" data-a="save">${t("save")}</button>`,e.onclick=async i=>{let r=i.target.closest("button");if(r){if(r.dataset.f)+r.dataset.f===this.fi?this.panel("floor"):(this.fi=+r.dataset.f,this.sel=null,this.tool=null,this.fit(),this.all());else if(r.dataset.a==="undo")this.undo();else if(r.dataset.a==="addf"){this.mark();let H=this.f;this.plan.floors.push({id:q2("f"),name:`${t("floor")} ${this.plan.floors.length+1}`,rooms:[],openings:[],items:[]}),this.fi=this.plan.floors.length-1,this.sel=null,this.all()}else if(r.dataset.a==="close")(JSON.stringify(this.plan)===this.orig||await e0(this.el,t("discard"),t,t("discard_yes")))&&this.close();else if(r.dataset.a==="save"){r.disabled=!0;let H=Qi(this.plan);for(let n of H.floors)n.photo&&(n.photo.src=this.pic(n.photo.src));for(let n of H.floors){let V=k5(n);n.openings=n.openings.filter(o=>V.some(a=>T3(a,o)))}H.floors=H.floors.filter(n=>n.rooms.length||n.items.length||H.floors.length===1),await this.save(H)?this.close():r.disabled=!1}}}}X(e){return e*this.s+this.ox}Y(e){return e*this.s+this.oy}draw(){if(!this.s)return;let e=this.f,t=this.s,i=l=>this.X(l).toFixed(1),r=l=>this.Y(l).toFixed(1),H=[],n=this.sel,V=this.svg.clientWidth,o=this.svg.clientHeight;for(let l=Math.ceil(-this.ox/t);l*t+this.ox<V;l++)H.push(`<line x1="${i(l)}" y1="0" x2="${i(l)}" y2="${o}" stroke="#e0d6c4"/>`);for(let l=Math.ceil(-this.oy/t);l*t+this.oy<o;l++)H.push(`<line x1="0" y1="${r(l)}" x2="${V}" y2="${r(l)}" stroke="#e0d6c4"/>`);e.photo&&H.push(`<image href="${y1(this.pic(e.photo.src))}" x="${i(e.photo.x)}" y="${r(e.photo.y)}" width="${e.photo.w*t}" height="${e.photo.w*e.photo.ratio*t}" preserveAspectRatio="none" opacity=".6" ${this.tool==="photo"?'data-photo="1"':""}/>`);let a=l=>l.toLocaleString(this.t.lang,{minimumFractionDigits:1,maximumFractionDigits:1}),L=this.plan.site;if(L){let l=J5(e),u=e.rooms.length?(l.x0+l.x1)/2:0,c=e.rooms.length?(l.y0+l.y1)/2:0;H.push(`<path pointer-events="none" d="M${L.poly.map(([p,A])=>`${i(u+p)} ${r(c+A)}`).join("L")}Z" fill="none" stroke="#2a55c8" stroke-width="2" stroke-dasharray="9 6"/>`)}for(let l of e.rooms)H.push(`<rect data-id="${y1(l.id)}" x="${i(l.x)}" y="${r(l.y)}" width="${l.w*t}" height="${l.d*t}" fill="${Ki[l.outdoor?"outdoor":l.kind]||Ki.room}" fill-opacity="${e.photo?.45:1}" ${l.outdoor?'stroke="#8fa56f" stroke-dasharray="6 5" stroke-width="2"':""}/>`);for(let l of O3(e)){let u=l.o==="h",c=Math.max(4,.12*t);H.push(u?`<rect pointer-events="none" x="${i(l.a)}" y="${this.Y(l.c)-c/2}" width="${(l.b-l.a)*t}" height="${c}" fill="${l.h<1?"#b8d3dc":"#4a4038"}"/>`:`<rect pointer-events="none" x="${this.X(l.c)-c/2}" y="${r(l.a)}" width="${c}" height="${(l.b-l.a)*t}" fill="${l.h<1?"#b8d3dc":"#4a4038"}"/>`)}let d=[...e.items].sort((l,u)=>(u.kind==="rug")-(l.kind==="rug"));for(let l of d){let[u,c]=Q5(l),p=n===l.id,A=["lamp","floorlamp"].includes(l.kind),S=p?"#f2742c":l.entity?"#a5601b":"#8d7d6a";if(A)H.push(`<circle data-id="${y1(l.id)}" cx="${i(l.x)}" cy="${r(l.y)}" r="${Math.max(9,.2*t)}" fill="${l.entity?"#ffc861":"#fff"}" stroke="${S}" stroke-width="2.5"/>`);else{let f=Math.max(u,c)<.3,Z=f?.3:u,v=f?.3:c;H.push(`<rect data-id="${y1(l.id)}" x="${i(l.x-Z/2)}" y="${r(l.y-v/2)}" width="${Z*t}" height="${v*t}" rx="${Math.min(6,.07*t)}" fill="${p?"#ffe3cc":l.kind==="rug"?"#e3b79e":"#fffaf0"}" fill-opacity="${l.kind==="rug"?.6:.95}" stroke="${S}" stroke-width="${p?2.5:1.4}"/>`);let b=(l.rot||0)*Math.PI/180,m=((l.rot||0)%180?u:c)/2-.07;if(!f&&l.kind!=="rug"){let g=l.x-Math.sin(b)*m,w=l.y-Math.cos(b)*m,T=((l.rot||0)%180?c:u)/2-.06;H.push(`<line pointer-events="none" x1="${i(g-Math.cos(b)*T)}" y1="${r(w-Math.sin(b)*T)}" x2="${i(g+Math.cos(b)*T)}" y2="${r(w+Math.sin(b)*T)}" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`)}}}for(let l of e.rooms){let u=Math.max(11,Math.min(15,l.w*t/(l.name.length*.62+1)));H.push(`<text pointer-events="none" x="${i(l.x+l.w/2)}" y="${r(l.y+l.d/2)}" text-anchor="middle" font-size="${u}" font-weight="700" fill="#33291f" stroke="#f8f1e4" stroke-width="4" stroke-linejoin="round" paint-order="stroke">${y1(l.name)}</text>`)}let s=k5(e);for(let l of e.openings){let u=l.dir==="h",c=n===l.id,p=!s.some(f=>T3(f,l)),A=p?"#c8321e":c?"#f2742c":l.entity?"#a5601b":"#7d8d92";H.push(`<line pointer-events="none" x1="${i(l.x-(u?l.w/2:0))}" y1="${r(l.y-(u?0:l.w/2))}" x2="${i(l.x+(u?l.w/2:0))}" y2="${r(l.y+(u?0:l.w/2))}" stroke="${A}" stroke-width="${l.type==="opening"?2:l.type==="window"?5:3}" ${l.type==="opening"?'stroke-dasharray="5 5"':""}/>`),l.type==="door"&&H.push(`<path pointer-events="none" d="${u?`M${i(l.x-l.w/2)} ${r(l.y)} V${r(l.y-l.w)} A${l.w*t} ${l.w*t} 0 0 1 ${i(l.x+l.w/2)} ${r(l.y)}`:`M${i(l.x)} ${r(l.y+l.w/2)} H${i(l.x-l.w)} A${l.w*t} ${l.w*t} 0 0 1 ${i(l.x)} ${r(l.y-l.w/2)}`}" fill="none" stroke="${A}" stroke-width="1.6"/>`);let S=26;H.push(u?`<rect data-id="${y1(l.id)}" x="${i(l.x-l.w/2)}" y="${this.Y(l.y)-S/2}" width="${l.w*t}" height="${S}" fill="transparent"/>`:`<rect data-id="${y1(l.id)}" x="${this.X(l.x)-S/2}" y="${r(l.y-l.w/2)}" width="${S}" height="${l.w*t}" fill="transparent"/>`)}let M=e.rooms.find(l=>l.id===n);if(M){H.push(`<rect pointer-events="none" x="${i(M.x)}" y="${r(M.y)}" width="${M.w*t}" height="${M.d*t}" fill="none" stroke="#f2742c" stroke-width="3"/>`);for(let[l,u,c]of[["n",M.x+M.w/2,M.y],["s",M.x+M.w/2,M.y+M.d],["w",M.x,M.y+M.d/2],["e",M.x+M.w,M.y+M.d/2]])H.push(`<circle data-h="${l}" cx="${i(u)}" cy="${r(c)}" r="22" fill="transparent"/><circle pointer-events="none" cx="${i(u)}" cy="${r(c)}" r="8.5" fill="#fff" stroke="#f2742c" stroke-width="3"/>`);H.push(`<text pointer-events="none" x="${i(M.x+M.w/2)}" y="${this.Y(M.y+M.d/2)+17}" text-anchor="middle" font-size="12" font-weight="600" fill="#6d5f4e" stroke="#f8f1e4" stroke-width="3" paint-order="stroke">${a(M.w)} \xD7 ${a(M.d)} m</text>`)}this.svg.innerHTML=H.join(""),this.el.querySelector(".hint").textContent=["door","window","opening"].includes(this.tool)?this.t("tap_wall"):!n&&e.rooms.length&&!this.tool?this.t("hint"):""}find(e){let t=this.f;for(let i of["rooms","openings","items"]){let r=t[i].find(H=>H.id===e);if(r)return{o:r,k:i}}return null}events(){let e=r=>{let H=this.svg.getBoundingClientRect();return{px:r.clientX-H.left,py:r.clientY-H.top}},t=r=>({x:(r.px-this.ox)/this.s,y:(r.py-this.oy)/this.s});this.svg.addEventListener("pointerdown",r=>{this.svg.setPointerCapture(r.pointerId);let H=e(r);if(this.ptr.set(r.pointerId,H),this.ptr.size===2){this.drag?.moved&&this.drag.snap&&(this.plan=JSON.parse(this.drag.snap),this.hist.pop());let[a,L]=[...this.ptr.values()];this.drag=null,this.pinch={d:Math.hypot(a.px-L.px,a.py-L.py),s:this.s,w:t({px:(a.px+L.px)/2,py:(a.py+L.py)/2})};return}let n=t(H),V=r.target;if(["door","window","opening"].includes(this.tool)){let a=A8(this.f,n.x,n.y);if(a){this.mark();let L={id:q2("o"),type:this.tool,...z9(a,this.tool==="door"?.85:1.3)};this.f.openings.push(L),this.sel=L.id,this.tool=null,this.all()}return}let o={p:H,q:n,snap:JSON.stringify(this.plan)};if(V.dataset.photo)o.type="photo",o.o={...this.f.photo};else if(V.dataset.h)o.type="edge",o.h=V.dataset.h,this.edge(o);else if(V.dataset.id){o.type="obj",o.id=V.dataset.id;let a=this.find(o.id);o.o={...a.o},o.k=a.k,a.k==="rooms"&&this.grab(o,a.o)}else o.type="pan",o.ox=this.ox,o.oy=this.oy;this.drag=o}),this.svg.addEventListener("pointermove",r=>{if(!this.ptr.has(r.pointerId))return;let H=e(r);if(this.ptr.set(r.pointerId,H),this.pinch&&this.ptr.size===2){let[L,d]=[...this.ptr.values()],s=this.pinch;return this.s=Math.min(260,Math.max(12,s.s*Math.hypot(L.px-d.px,L.py-d.py)/s.d)),this.ox=(L.px+d.px)/2-s.w.x*this.s,this.oy=(L.py+d.py)/2-s.w.y*this.s,this.draw()}let n=this.drag;if(!n)return;if(!n.moved){if(Math.hypot(H.px-n.p.px,H.py-n.p.py)<6)return;n.moved=!0,n.type!=="pan"&&this.hist.push(n.snap),n.id&&this.sel!==n.id&&(this.sel=n.id)}let V=t(H),o=V.x-n.q.x,a=V.y-n.q.y;if(n.type==="pan")this.ox=n.ox+H.px-n.p.px,this.oy=n.oy+H.py-n.p.py;else if(n.type==="photo")this.f.photo.x=n.o.x+o,this.f.photo.y=n.o.y+a;else if(n.type==="edge")this.moveEdge(n,n.h==="n"||n.h==="s"?a:o);else if(n.k==="rooms")this.moveRoom(n,o,a);else{let L=this.find(n.id).o;if(n.k==="openings"){let d=A8(this.f,n.o.x+o,n.o.y+a,1.2);d&&Object.assign(L,z9(d,n.o.w))}else this.moveItem(L,n.o.x+o,n.o.y+a)}this.draw()});let i=r=>{this.ptr.delete(r.pointerId),this.ptr.size<2&&(this.pinch=null);let H=this.drag;this.drag=null,H&&(!H.moved&&r.type==="pointerup"&&(H.type==="obj"?this.sel=H.id:H.type==="pan"&&(this.sel=null,this.pan=null)),this.all())};this.svg.addEventListener("pointerup",i),this.svg.addEventListener("pointercancel",i),this.svg.addEventListener("wheel",r=>{r.preventDefault();let H=e(r),n=t(H);this.s=Math.min(260,Math.max(12,this.s*(r.deltaY<0?1.12:.89))),this.ox=H.px-n.x*this.s,this.oy=H.py-n.y*this.s,this.draw()},{passive:!1})}onEdge(e,t){return t.dir==="h"?(Math.abs(t.y-e.y)<.12||Math.abs(t.y-e.y-e.d)<.12)&&t.x>e.x&&t.x<e.x+e.w:(Math.abs(t.x-e.x)<.12||Math.abs(t.x-e.x-e.w)<.12)&&t.y>e.y&&t.y<e.y+e.d}grab(e,t){let i=this.f,r=i.rooms.filter(H=>H.id!==t.id&&!H.outdoor);e.with=[...i.items.filter(H=>l5(i,H.x,H.y)?.id===t.id),...i.openings.filter(H=>this.onEdge(t,H)&&!r.some(n=>this.onEdge(n,H)))].map(H=>({id:H.id,x:H.x,y:H.y}))}moveRoom(e,t,i){let r=this.f,H=this.find(e.id).o,n=r.rooms.filter(o=>o.id!==e.id),V=(o,a,L)=>{let d=k7(o),s=.22;for(let M of L)for(let l of[M,M-a])Math.abs(l-o)<s&&(s=Math.abs(l-o),d=l);return d};H.x=V(e.o.x+t,H.w,n.flatMap(o=>[o.x,o.x+o.w])),H.y=V(e.o.y+i,H.d,n.flatMap(o=>[o.y,o.y+o.d]));for(let o of e.with){let a=this.find(o.id).o;a.x=o.x+H.x-e.o.x,a.y=o.y+H.y-e.o.y}}edge(e){let t=this.f,i=this.find(this.sel).o,r=e.h==="n"||e.h==="s",H={n:i.y,s:i.y+i.d,w:i.x,e:i.x+i.w}[e.h],n=V=>r?V.x<i.x+i.w-.05&&V.x+V.w>i.x+.05:V.y<i.y+i.d-.05&&V.y+V.d>i.y+.05;e.c=H,e.horiz=r,e.parts=[];for(let V of t.rooms){if(V!==i&&!n(V))continue;let o=r?V.y:V.x,a=r?V.d:V.w;Math.abs(o-H)<.06?e.parts.push({id:V.id,side:"lo",lo:o,len:a}):Math.abs(o+a-H)<.06&&e.parts.push({id:V.id,side:"hi",lo:o,len:a})}e.ops=t.openings.filter(V=>V.dir===(r?"h":"v")&&Math.abs((r?V.y:V.x)-H)<.12).map(V=>V.id),e.min=Math.max(...e.parts.filter(V=>V.side==="hi").map(V=>V.lo+.8),-1e3),e.max=Math.min(...e.parts.filter(V=>V.side==="lo").map(V=>V.lo+V.len-.8),1e3),e.lines=t.rooms.filter(V=>!e.parts.some(o=>o.id===V.id)).flatMap(V=>r?[V.y,V.y+V.d]:[V.x,V.x+V.w])}moveEdge(e,t){let i=k7(e.c+t);for(let r of e.lines)Math.abs(r-e.c-t)<.2&&(i=r);i=Math.min(e.max,Math.max(e.min,i));for(let r of e.parts){let H=this.find(r.id).o,n=r.side==="lo"?i:r.lo,V=r.side==="lo"?r.lo+r.len-i:i-r.lo;e.horiz?(H.y=n,H.d=V):(H.x=n,H.w=V)}for(let r of e.ops)this.find(r).o[e.horiz?"y":"x"]=i}moveItem(e,t,i){let r=l5(this.f,t,i),[H,n]=Q5(e);if(e.x=Math.round(t*20)/20,e.y=Math.round(i*20)/20,!r)return;let V=.22,o=.08;Math.abs(t-H/2-r.x)<V?e.x=r.x+H/2+o:Math.abs(r.x+r.w-t-H/2)<V&&(e.x=r.x+r.w-H/2-o),Math.abs(i-n/2-r.y)<V?e.y=r.y+n/2+o:Math.abs(r.y+r.d-i-n/2)<V&&(e.y=r.y+r.d-n/2-o)}foot(){let e=this.t,t=this.sel&&this.find(this.sel);if(!this.pan){if(t)return this.inspect(t);this.ft.innerHTML=`<div class="tools">${[["room","room"],["door","doorc"],["window","winc"],["opening","open"],["thing","sofa"],["photo","photo"],["more","more"]].map(([i,r])=>`<button data-t="${i}" aria-pressed="${this.tool===i}">${J1(r)}${e(i)}</button>`).join("")}</div>`,this.ft.onclick=i=>{let r=i.target.closest("[data-t]")?.dataset.t;if(r)if(r==="room"){this.mark();let H=J5(this.f),n=this.f.rooms.length,V={id:q2("r"),name:e("room"),kind:"room",x:n?H.x1:0,y:n?H.y0:0,w:3,d:3};this.f.rooms.push(V),this.sel=V.id,this.fit(),this.all()}else["thing","photo","more"].includes(r)?this.panel(r):(this.tool=this.tool===r?null:r,this.all())}}}entities(e,t){let i=this.hass.states;return Object.keys(i).filter(r=>(!e||e.includes(E2(r)))&&(!t||E2(r)!=="binary_sensor"||t.includes(i[r].attributes.device_class))).map(r=>[r,C5(this.hass,r)]).sort((r,H)=>r[1].localeCompare(H[1]))}entField(e,t,i){let r=e.entity||"",H=this.entities(t,i);return`<label class="full">${this.t("entity")}<select data-p="entity"><option value="">${this.t("none")}</option>${r&&!H.some(([n])=>n===r)?`<option value="${y1(r)}" selected>${y1(C5(this.hass,r))}</option>`:""}${H.map(([n,V])=>`<option value="${y1(n)}" ${n===r?"selected":""}>${y1(V)}${V===n?"":` (${y1(n)})`}</option>`).join("")}</select></label>`}inspect({o:e,k:t}){let i=this.t,r=(n,V,o)=>`<label>${o}<input type="number" inputmode="decimal" step="0.1" min="0.2" max="40" data-p="${n}" value="${+V.toFixed(2)}"></label>`,H;if(t==="rooms"){let n=Object.values(this.hass.areas||{}).sort((V,o)=>V.name.localeCompare(o.name));H=`<label>${i("name")}<input data-p="name" value="${y1(e.name)}"></label><label>${i("area")}<select data-p="area"><option value="">${i("none")}</option>${n.map(V=>`<option value="${y1(V.area_id)}" ${V.area_id===e.area?"selected":""}>${y1(V.name)}</option>`).join("")}</select></label>${r("w",e.w,i("width"))}${r("d",e.d,i("depth"))}<label>${i("flooring")}<select data-p="floor"><option value="">${i("auto")&&"\u2013"}</option>${["wood","dark","tile","concrete","carpet","grass","paving","deck"].map(V=>`<option value="${V}" ${V===e.floor?"selected":""}>${i(V)}</option>`).join("")}</select></label><label class="ck" style="margin-top:18px"><input type="checkbox" data-p="outdoor" ${e.outdoor?"checked":""}>${i("outdoor")}</label><button class="btn full" data-a="furn">${J1("sofa")}${i("furnish")}</button>${(()=>{let V=Z0(this.hass)[e.area]||[];return V.length?`<details class="full"><summary>${i("hidden")} (${V.length-V.filter(o=>e.hide?.includes(o)).length}/${V.length})</summary>${V.map(o=>`<label class="ck"><input type="checkbox" data-show="${y1(o)}" ${e.hide?.includes(o)?"":"checked"}>${y1(C5(this.hass,o))}</label>`).join("")}</details>`:""})()}`}else if(t==="openings")H=`${e.type==="opening"?"":this.entField(e,["binary_sensor","cover","lock"],E3)}${r("w",e.w,i("width"))}`;else{let[n,V]=Q5({...e,rot:0});H=`${this.entField(e,xa[e.kind])}${r("w",n,i("width"))}${r("d",V,i("depth"))}`}this.ft.innerHTML=`<div class="hd"><b style="flex:1;padding-left:8px;font-size:17px">${y1(t==="rooms"?e.name:i(t==="items"?e.kind:e.type))}</b>${t==="items"?`<button class="ib" data-a="rot" aria-label="${i("rotate")}">${J1("rotate")}</button><button class="ib" data-a="copy" aria-label="${i("copy")}">${J1("copy")}</button>`:""}<button class="ib" data-a="del" aria-label="${i("del")}" style="color:#ff9b7d">${J1("del")}</button><button class="btn" data-a="ok">${i("done")}</button></div><div class="insp" style="padding-top:0">${H}</div>`,this.ft.onclick=n=>{let V=n.target.closest("[data-a]")?.dataset.a;if(V){if(V!=="ok"&&this.mark(),V==="furn"){let o=this.f.items.length;return S8(this.f,e),this.sel=this.f.items.length>o?null:this.sel,this.f.items.length===o&&this.toast(i("no_space")),this.all()}if(V==="rot"){e.rot=((e.rot||0)+90)%360,this.draw(),this.head();return}if(V==="copy"){let o={...e,id:q2("t"),x:e.x+.4,y:e.y+.4};delete o.entity,this.f.items.push(o),this.sel=o.id}V==="del"&&(this.f[t]=this.f[t].filter(o=>o!==e),this.sel=null),V==="ok"&&(this.sel=null),this.all()}},this.ft.onchange=n=>{let V=n.target.dataset.show;if(V){this.mark(),e.hide=(e.hide||[]).filter(a=>a!==V),n.target.checked||e.hide.push(V),e.hide.length||delete e.hide,this.head();return}let o=n.target.dataset.p;if(o){if(this.mark(),o==="outdoor")e.outdoor=n.target.checked;else if(o==="w"||o==="d"){let a=parseFloat(n.target.value.replace(",","."));a>=.1&&a<=60&&(e[o]=a)}else n.target.value.trim()?e[o]=n.target.value.trim():o!=="name"&&delete e[o];if(o==="name"&&t==="rooms"){let a=G9(e.name).kind;e.kind=a,a==="outdoor"&&(e.outdoor=!0)}o==="area"&&e.area&&new RegExp(`^${i("room")}( \\d+)?$`).test(e.name)&&(e.name=this.hass.areas[e.area].name,e.kind=G9(e.name).kind,this.foot()),this.head(),this.draw()}}}async setPhoto(e){if(/pdf/i.test(e.type+e.name))return this.toast(this.t("no_pdf"));let t=URL.createObjectURL(e);try{let i=new Image;i.src=t,await i.decode();let r=i.naturalWidth||1200,H=i.naturalHeight||900,n=Math.min(1,1400/Math.max(r,H)),V=document.createElement("canvas");V.width=r*n,V.height=H*n;let o=V.getContext("2d");o.fillStyle="#fff",o.fillRect(0,0,V.width,V.height),o.drawImage(i,0,0,V.width,V.height);let a=this.f,L=J5(a);this.mark(),a.photo={src:`#${this.pics.push(V.toDataURL("image/jpeg",.72))-1}`,x:a.rooms.length?L.x0:0,y:a.rooms.length?L.y0:0,w:a.rooms.length?k7(L.x1-L.x0):10,ratio:V.height/V.width},this.fit(),this.head(),this.panel("photo")}catch{this.toast(this.t("failed"))}finally{URL.revokeObjectURL(t)}}async detect(){let e=this.f,t=e.photo,i=this.t;if(e.rooms.length&&!await e0(this.el,i("replace_rooms"),i,i("replace_yes")))return;let r=new Image;r.src=this.pic(t.src),await r.decode();let H=Math.round(Math.min(900,t.w*40)),n=Math.round(H*t.ratio),V=document.createElement("canvas");V.width=H,V.height=n;let o=V.getContext("2d");o.drawImage(r,0,0,H,n);let a=o.getImageData(0,0,H,n).data,L=new Uint8Array(H*n);for(let s=0;s<L.length;s++)L[s]=(a[s*4]*3+a[s*4+1]*6+a[s*4+2])/10;let d=Yi(L,H,n,H/t.w);if(!d.length)return this.toast(i("found0"));this.mark(),e.rooms=d.map((s,M)=>({id:q2("r"),name:`${i("room")} ${M+1}`,kind:"room",...s,x:+(s.x+t.x).toFixed(2),y:+(s.y+t.y).toFixed(2)})),e.openings=[],e.items=[],f8(e),this.pan=null,this.tool=null,this.fit(),this.all(),this.toast(`${d.length} ${i("found")}`)}panel(e){let t=this.t,i=this.f,r=this.plan,H=()=>{this.pan=null,this.tool=null,this.all()};this.sel=null,this.pan=e,this.ft.onchange=null;let n=V=>`<div class="hd"><b style="flex:1;padding-left:8px;font-size:17px">${V}</b><button class="btn" data-a="ok">${t("done")}</button></div>`;if(e==="thing"){let V=()=>ii(this.hass,r),o=this.tab||(V().length?"dev":"fur");this.tab=o,this.ft.innerHTML=`${n(t("choose_thing"))}<div class="pick"><div class="seg2"><button class="tab" data-tab="dev">${t("my_devices")}</button><button class="tab" data-tab="fur">${t("furniture")}</button></div><input type="search" placeholder="${t("search")}" aria-label="${t("search")}"></div><div class="res"></div>`;let a=this.ft.querySelector("[type=search]"),L=this.ft.querySelector(".res"),d=()=>{let M=a.value.trim().toLowerCase(),l=u=>!M||u.toLowerCase().includes(M);if(this.ft.querySelectorAll("[data-tab]").forEach(u=>u.setAttribute("aria-pressed",u.dataset.tab===this.tab)),this.tab==="dev"){let u=V(),c=u.filter(A=>l(`${C5(this.hass,A.entity)} ${A.room.name} ${t(A.kind)}`)),p=r.floors.some(A=>A.rooms.some(S=>S.area));L.innerHTML=u.length?`<div style="padding:0 12px 8px"><button class="btn p" style="width:100%" data-all>${t("place_all")} (${c.length})</button></div>${c.map(A=>`<button class="mi" data-e="${y1(A.entity)}">${J1({lamp:"bulb",window:"winc",door:"doorc"}[A.kind]||E2(A.entity))}<span>${y1(C5(this.hass,A.entity))}<small>${y1(A.room.name)} \xB7 ${t(A.kind)}</small></span>${J1("plus")}</button>`).join("")||`<p class="nt">${t("no_hits")}</p>`}`:`<p class="nt">${t(p?"all_placed":"need_area")}</p>`}else L.innerHTML=Object.entries(Jt).map(([u,c])=>{let p=c.filter(A=>l(t(A)));return p.length?`<h3 class="gh">${t(u)}</h3><div class="cat">${p.map(A=>`<button data-k="${A}">${t(A)}</button>`).join("")}</div>`:""}).join("")||`<p class="nt">${t("no_hits")}</p>`};d(),a.oninput=d;let s=M=>Gt(r.floors[M.fi],M.room,M.kind,M.entity);this.ft.onclick=M=>{let l=M.target.closest("[data-tab]")?.dataset.tab,u=M.target.closest("[data-k]")?.dataset.k,c=M.target.closest("[data-e]")?.dataset.e;if(M.target.closest("[data-a]"))return H();if(l)return this.tab=l,d();if(M.target.closest("[data-all]")){this.mark();let f=a.value.trim().toLowerCase(),Z=V().filter(v=>!f||`${C5(this.hass,v.entity)} ${v.room.name} ${t(v.kind)}`.toLowerCase().includes(f)).filter(v=>s(v)).length;return this.head(),this.draw(),d(),this.toast(`${Z} ${t("added")}`)}if(c){this.mark();let f=V().find(v=>v.entity===c),Z=s(f);return Z?(this.fi!==f.fi&&(this.fi=f.fi,this.fit()),this.pan=null,this.sel=Z.id,this.all()):this.toast(t("no_space"))}if(!u)return;this.mark();let p={x:(this.svg.clientWidth/2-this.ox)/this.s,y:(this.svg.clientHeight/2-this.oy)/this.s},A=l5(i,p.x,p.y)||i.rooms[0],S=A&&!["lamp","rug"].includes(u)?W9(i,A).wall(u):null;S||i.items.push(S={id:q2("t"),kind:u,x:k7(A?A.x+A.w/2:p.x),y:k7(A?A.y+A.d/2:p.y),rot:0}),this.pan=null,this.sel=S.id,this.all()}}else if(e==="photo")this.tool="photo",this.draw(),this.ft.innerHTML=`${n(t("photo"))}<div class="insp" style="padding-top:0"><div class="full" style="color:var(--dim)">${t("photo_txt")}</div><button class="btn ${i.photo?"":"p"} full" data-a="pick">${t("photo_pick")}</button>${i.photo?`<label>${t("photo_w")}<input type="number" step="0.1" min="1" max="80" value="${i.photo.w}"></label><button class="btn p" data-a="find" style="align-self:end">${t("find")}</button><button class="btn r" data-a="rm">${t("photo_del")}</button>`:""}<input type="file" accept="image/*" hidden></div>`,this.ft.onclick=V=>{let o=V.target.closest("[data-a]")?.dataset.a;o==="ok"&&H(),o==="pick"&&this.ft.querySelector("[type=file]").click(),o==="rm"&&(this.mark(),delete i.photo,this.panel("photo")),o==="find"&&this.detect()},this.ft.onchange=async V=>{if(V.target.type==="number"){let o=parseFloat(V.target.value);o>0&&(this.mark(),i.photo.w=o,this.draw());return}V.target.files[0]&&this.setPhoto(V.target.files[0])};else if(e==="floor")this.ft.innerHTML=`${n(t("floor"))}<div class="insp" style="padding-top:0"><label>${t("name")}<input value="${y1(i.name)}"></label>${r.floors.length>1?`<button class="btn r" data-a="del" style="align-self:end">${t("del_floor")}</button>`:""}</div>`,this.ft.onchange=V=>{V.target.value.trim()&&(this.mark(),i.name=V.target.value.trim(),this.head())},this.ft.onclick=V=>{let o=V.target.closest("[data-a]")?.dataset.a;o==="del"&&(this.mark(),r.floors.splice(this.fi,1),this.fi=0,this.fit()),o&&H()};else{let V=this.entities(["weather"]);this.ft.innerHTML=`${n(t("more"))}<div class="insp" style="padding-top:0"><label>${t("season")}<select data-p="season">${["auto","off","christmas","newyear","easter","halloween"].map(o=>`<option value="${o}" ${o===(r.season||"auto")?"selected":""}>${t(o)}</option>`).join("")}</select></label><label>${t("weather_ent")}<select data-p="weather"><option value="">\u2013</option>${V.map(([o,a])=>`<option value="${y1(o)}" ${o===r.weather?"selected":""}>${y1(a)}</option>`).join("")}</select></label><label class="full">${t("north")}<input type="number" min="0" max="359" data-p="north" value="${r.north||0}"></label></div>`,this.ft.onchange=o=>{this.mark();let a=o.target.dataset.p;a==="north"?r.north=parseFloat(o.target.value)||0:o.target.value?r[a]=o.target.value:delete r[a],this.head()},this.ft.onclick=o=>{o.target.closest("[data-a=ok]")&&H()}}}};function ji(C,e,t){let H=d=>d.toLocaleString(t,{minimumFractionDigits:1,maximumFractionDigits:1}),n=[],V=0,o=110,a=95;for(let d of C.floors){if(!d.rooms.length)continue;let s=J5(d),M=u=>(60+(u-s.x0)*80).toFixed(1),l=u=>(o+a+(u-s.y0)*80).toFixed(1);V=Math.max(V,(s.x1-s.x0)*80+120),n.push(`<text x="60" y="${o+8}" font-size="24" font-weight="700">${y1(d.name)}</text>`);for(let u of d.rooms)n.push(`<rect x="${M(u.x)}" y="${l(u.y)}" width="${u.w*80}" height="${u.d*80}" fill="${u.outdoor?"#eef3e6":"#fff"}" ${u.outdoor?'stroke="#8a9a78" stroke-dasharray="8 6" stroke-width="2"':""}/>`);for(let u of d.items){let[c,p]=Q5(u);["lamp","sensor","plug","vacuum"].includes(u.kind)||n.push(`<rect x="${M(u.x-c/2)}" y="${l(u.y-p/2)}" width="${c*80}" height="${p*80}" rx="5" fill="none" stroke="#b9b9b9" stroke-width="1.5"/>`)}for(let u of O3(d)){let c=u.o==="h",p=u.ext?14:9,A=(u.b-u.a)*80,S=u.h<1,f=c?`x="${M(u.a)}" y="${(+l(u.c)-p/2).toFixed(1)}" width="${A}" height="${p}"`:`x="${(+M(u.c)-p/2).toFixed(1)}" y="${l(u.a)}" width="${p}" height="${A}"`;n.push(`<rect ${f} fill="${S?"#fff":"#222"}" ${S?'stroke="#222" stroke-width="2"':""}/>`)}for(let u of d.openings)if(u.type==="door"){let c=u.dir==="h",p=u.w*80,A=u.w/2;n.push(`<path d="${c?`M${M(u.x-A)} ${l(u.y)}V${l(u.y-u.w)}A${p} ${p} 0 0 1 ${M(u.x+A)} ${l(u.y)}`:`M${M(u.x)} ${l(u.y+A)}H${M(u.x-u.w)}A${p} ${p} 0 0 1 ${M(u.x)} ${l(u.y-A)}`}" fill="none" stroke="#222" stroke-width="2"/>`)}for(let u of d.rooms){let c=M(u.x+u.w/2),p=+l(u.y+u.d/2),A=Math.max(11,Math.min(20,u.w*80/(u.name.length*.6+1))),S='text-anchor="middle" stroke="#fff" stroke-width="5" paint-order="stroke" stroke-linejoin="round"';n.push(`<text x="${c}" y="${p}" font-size="${A}" font-weight="700" ${S}>${y1(u.name)}</text><text x="${c}" y="${p+19}" font-size="14" ${S}>${H(u.w*u.d)} m\xB2 (${H(u.w)} \xD7 ${H(u.d)})</text>`)}o+=(s.y1-s.y0)*80+a+90}V=Math.ceil(Math.max(V,420));let L=Math.ceil(o+5);return{w:V,h:L,svg:`<svg xmlns="http://www.w3.org/2000/svg" width="${V}" height="${L}" viewBox="0 0 ${V} ${L}" font-family="Helvetica, Arial, sans-serif" fill="#222"><rect width="100%" height="100%" fill="#fff"/><text x="60" y="60" font-size="32" font-weight="700">${y1(e)}</text>${n.join("")}</svg>`}}var va=(C,e)=>C.elev<-5?C.dull>.5?"linear-gradient(#0f1116,#242428 60%,#2c2927)":"linear-gradient(#0a0d18,#191a2b 55%,#30262a)":C.elev<7?C.dull>.5?"linear-gradient(#4a4c59,#85797a 60%,#a78f80)":"linear-gradient(#3b3f68,#b56a5c 55%,#f0a55f)":C.dull>.5?"linear-gradient(#83909a,#b4b8b8 60%,#cdc7bd)":"linear-gradient(#6fa6cf,#b4d2de 58%,#eadfca)",k8=class extends HTMLElement{constructor(){super();let e=this.attachShadow({mode:"open"});e.innerHTML=`<style>${qi}</style><div class="rm"><div class="sky"></div><div class="gl"></div><div class="labels"></div><div class="bar top"></div><div class="bar bot"></div><div class="scale" hidden></div></div>`,this.$=t=>e.querySelector(t),this.rm=this.$(".rm"),this.t=T8("en"),this.room=null,this.floor=null,this.heat=!1,this.$(".top").onclick=t=>this.topTap(t),this.$(".bot").onclick=t=>this.botTap(t)}connectedCallback(){this.ro||=new ResizeObserver(()=>{let e=this.rm.clientWidth>=760;e!==this.wide&&(this.wide=e,this.paint())}),this.ro.observe(this),this.io||=new IntersectionObserver(([e])=>{this.vis=e.isIntersecting,this.run()}),this.io.observe(this),this.onVis||=()=>this.run(),document.addEventListener("visibilitychange",this.onVis),this.tick=setInterval(()=>this.env(),6e4),this._plan&&this.mount()}disconnectedCallback(){this.io.disconnect(),this.ro.disconnect(),document.removeEventListener("visibilitychange",this.onVis),clearInterval(this.tick),this.sc?.dispose(),this.sc=null}run(){this.sc&&(this.vis&&!document.hidden&&!this.ed?this.sc.start():this.sc.stop())}set hass(e){let t=this._h;this._h=e,(!t||t.language!==e.language||t.locale?.language!==e.locale?.language)&&(this.t=T8(e.locale?.language||e.language),this.sheetH=null,this.paint(),(this.room||this.mode)&&this.sheet(!0)),this.ed&&(this.ed.hass=e),(!t||this.changed(t,e))&&this.state(),(!t||t.states["sun.sun"]!==e.states["sun.sun"]||t.states[this.we]!==e.states[this.we])&&this.env()}get hass(){return this._h}set plan(e){this._plan=e||w3(),this.isConnected&&this.mount()}get plan(){return this._plan}set config(e){this.cfg=e||{}}watch(){let e=new Set,t=Z0(this._h),i=this._plan;this.we=i.weather||Object.keys(this._h.states).find(H=>H.startsWith("weather."));for(let H of i.floors){for(let n of[...H.items,...H.openings])n.entity&&e.add(n.entity);for(let n of H.rooms)if(n.area){(t[n.area]||[]).forEach(o=>e.add(o));let V=this._h.areas?.[n.area]?.temperature_entity_id;V&&e.add(V)}}let r=R8(this._h);r&&e.add(r.e),this.ents=e,this.reg=this._h.entities}changed(e,t){if(!this.ents||this.reg!==t.entities)return!0;for(let i of this.ents)if(e.states[i]!==t.states[i])return!0;return!1}mount(){if(!this._h)return;if(this.watch(),this.$(".hello")?.remove(),!this._plan.floors.some(t=>t.rooms.length))return this.sc?.dispose(),this.sc=null,this.paint(),this.hello();if(!this.sc)try{this.sc=new $9(this.$(".gl"),{pads:()=>this.pads(),room:()=>this.room,drawn:()=>this.labels(),tap:t=>this.tap(t),hold:t=>this.hold(t)})}catch(t){console.error("RoomMate",t),this.$(".gl").innerHTML=`<div class="hello"><p>${this.t("webgl")}</p></div>`;return}this.floor&&!this._plan.floors.some(t=>t.id===this.floor)&&(this.floor=null),this.floor===null&&this.cfg?.floor&&(this.floor=this._plan.floors.find(t=>t.name===this.cfg.floor)?.id||null),this.sc.shown=this.floor,this.env(),this.sc.build(this._plan),this.state(),this.paint(),this.sc.frame(this.room,!0),this.run()}get homes(){return this._homes||[]}set homes(e){this._homes=e,this.topH=null,this.paint(),this.$(".menu")&&this.menu(!0)}get home(){return this.homes.find(e=>e.id===this.homeId)}hello(){let e=this.t,t=document.createElement("div");if(t.className="hello",this.missing)return t.innerHTML=`<div><h2>RoomMate</h2><p>${e("no_home")} ${y1(this.missing)}</p></div>`,this.rm.appendChild(t);t.innerHTML=this.canEdit?`<div><h2>${e("welcome")}</h2><p>${e("welcome_txt")}</p><div class="acts"><button class="btn p" data-b>${e("build")}</button><button class="btn" data-s>${e("scratch")}</button><button class="btn" data-i>${e("import")}</button>${this.home?.previous?`<button class="btn" data-r>${e("restore")}</button>`:""}${this.trash?.length?`<button class="btn" data-u>${e("undelete")}</button>`:""}</div></div><button class="ib" data-m aria-label="${e("menu")}">${J1("more")}</button>`:`<div><h2>RoomMate</h2><p>${e("not_built")}</p></div>`,this.rm.appendChild(t),this.canEdit&&(t.querySelector("[data-b]").onclick=()=>K9(this.rm,this._h,e,i=>this.replace(i),this._plan.site),t.querySelector("[data-s]").onclick=()=>this.edit(),t.querySelector("[data-i]").onclick=()=>this.pickFile(),t.querySelector("[data-m]").onclick=()=>this.menu(),t.querySelector("[data-r]")?.addEventListener("click",()=>this.act("restore")),t.querySelector("[data-u]")?.addEventListener("click",()=>this.act("undelete")))}pads(){let e=this.rm.clientWidth,t=this.room&&e>=760,i=this.rm.clientHeight;return{t:66,l:14,r:t?378:14,b:this.room?t?16:(this.$(".sheet")?.offsetHeight||i*.45)+8:70}}env(){if(!this._h||!this._plan)return;let e=ei(this._h,this._plan),t=this._plan.season||"auto";e.season=t==="auto"?zt(new Date):t,this.$(".sky").style.background=va(e),this.sc?.setEnv(e)}state(){if(!this._h||!this._plan)return;this.reg!==this._h.entities&&this.watch();let e=this._h,t=new Set(this._plan.floors.flatMap(r=>r.items.map(H=>H.entity).filter(Boolean))),i=Z0(e);this.sc?.setState({heat:this.heat,light:r=>r.entity&&O8(e,r.entity),active:r=>r.entity&&E8(e,r.entity),open:r=>R7(e,r.entity),cleaning:r=>["cleaning","returning"].includes(e.states[r.entity]?.state),temp:r=>q9(e,r)?.c,roomLight:r=>{let H=(i[r.area]||[]).filter(V=>E2(V)==="light");if(H.some(V=>t.has(V)))return null;let n=H.find(V=>e.states[V].state==="on");return n?O8(e,n):null}}),this.paint(),this.room&&this.sheet()}lightsIn(e){let t=this._h,i=new Set;for(let r of this._plan.floors)for(let H of r.rooms)e&&H.id!==e.id||(E7(t,H.area).lights.forEach(n=>i.add(n)),r.items.forEach(n=>{n.entity&&["lamp","floorlamp"].includes(n.kind)&&n.x>=H.x&&n.x<=H.x+H.w&&n.y>=H.y&&n.y<=H.y+H.d&&i.add(n.entity)}));return[...i].filter(r=>t.states[r])}paint(){if(!this._h||!this._plan)return;let e=this.t,t=this._h,i=this._plan.floors.some(c=>c.rooms.length),r=this.$(".top"),H=this.$(".bot");if(r.hidden=H.hidden=!i,!i)return;let n=this.lightsIn().filter(c=>t.states[c].state==="on").length,V=this._plan.floors.flatMap(c=>c.openings).filter(c=>c.entity&&R7(t,c.entity)),o=[...new Set(V.map(c=>c.entity))],a=R8(t),L=`<div class="scroll"><button class="chip ${n?"on":""}" data-x="lights">${J1("bulbs")}<span>${n} ${e(n===1?"light_on":"lights_on")}</span></button>${o.length?`<button class="chip warn" data-x="open">${J1("door")}<span>${o.length===1?y1(C5(t,o[0]))+" "+e("open"):o.length+" "+e("nopen")}</span></button>`:""}${a?`<button class="chip on" data-x="food" data-e="${y1(a.e)}">${J1("food")}<span>${y1(a.s)}</span></button>`:""}</div>${this.canEdit?`<button class="chip sq" data-x="edit" aria-label="${e("edit")}">${J1("edit")}</button>`:""}${this.canEdit||this.homes.length>1&&!this.fixed?`<button class="chip sq" data-x="menu" aria-label="${e("menu")}">${J1("more")}</button>`:""}`;L!==this.topH&&(r.innerHTML=this.topH=L);let d=this._plan.floors,s=`${d.length>1?`<div class="seg">${[[null,e("all")],...d.map(c=>[c.id,c.name])].map(([c,p])=>`<button data-f="${c||""}" aria-pressed="${this.floor===c}">${y1(p)}</button>`).join("")}</div>`:""}<button class="chip sq ${this.heat?"on":""}" data-x="heat" aria-pressed="${this.heat}" aria-label="${e("heat")}">${J1("heat")}</button>`;s!==this.botH&&(H.innerHTML=this.botH=s),H.hidden=!!this.room&&this.rm.clientWidth<760;let M=this.$(".scale");M.hidden=!this.heat||!!this.room&&this.rm.clientWidth<760;let[l,u]=ti(t);M.innerHTML=`${l}<i></i>${u}`,this.makeLabels()}call(e,t,i={},r){return Promise.resolve(this._h.callService(e,t,i,{entity_id:r})).catch(H=>{console.warn("RoomMate",H),this.toast(this.t("failed"))})}info(e){this.dispatchEvent(new CustomEvent("hass-more-info",{bubbles:!0,composed:!0,detail:{entityId:e}}))}toast(e){this.$(".toast")?.remove();let t=document.createElement("div");t.className="toast",t.setAttribute("role","status"),t.textContent=e,this.rm.appendChild(t),setTimeout(()=>t.remove(),2400)}topTap(e){let t=e.target.closest("[data-x]");if(!t)return;let i=t.dataset.x,r=this._h;i==="edit"&&this.edit(),i==="menu"&&this.menu(),i==="food"&&this.info(t.dataset.e),i==="lights"&&this.list(this.t("lights_on").replace(/^./,H=>H.toUpperCase()),()=>this.lightsIn().filter(H=>this._h.states[H].state==="on"),!0),i==="open"&&this.list(this.t("nopen").replace(/^./,H=>H.toUpperCase()),()=>[...new Set(this._plan.floors.flatMap(H=>H.openings).filter(H=>H.entity&&R7(this._h,H.entity)).map(H=>H.entity))])}botTap(e){let t=e.target.closest("[data-f]"),i=e.target.closest("[data-x]");t?(this.floor=t.dataset.f||null,this.leave(!0),this.sc.show(this.floor),this.paint()):i&&(this.heat=!this.heat,this.state())}tap({lamp:e,room:t}){if(e)return this.toggle(e.entity);t?this.room!==t.id&&this.enter(t.id):this.room&&this.leave()}hold({lamp:e,room:t}){if(e)return this.info(e.entity);if(!t)return;let i=this.lightsIn(t);i.length&&(navigator.vibrate?.(12),this.lights(i,!i.some(r=>this._h.states[r].state==="on")))}lights(e,t){let i={};e.forEach(r=>(i[E2(r)]||=[]).push(r));for(let[r,H]of Object.entries(i))this.call(r,t?"turn_on":"turn_off",{},H)}toggle(e){let t=E2(e);["light","switch","fan","humidifier"].includes(t)?this.call(t,"toggle",{},e):this.info(e)}enter(e){this.room=e,this.mode=null,this.sheetH=null,this.sheet(!0),this.paint(),this.sc.frame(e)}leave(e){this.room=null,this.mode=null,this.$(".sheet")?.remove(),this.paint(),e||this.sc.frame()}list(e,t,i){this.room=null,this.mode={title:e,get:t,off:i},this.sheetH=null,this.sheet(!0)}sheet(e){let t=this._h,i=this.t,r=this.$(".sheet"),H,n,V="";if(this.sliding)return;if(this.mode)H=this.mode.title,n=this.mode.get();else{let s=this._plan.floors.flatMap(A=>A.rooms.map(S=>[A,S])).find(([,A])=>A.id===this.room);if(!s)return this.leave();let[M,l]=s;H=l.name;let u=q9(t,l);u&&(V=P7(t,u.v));let c=[...M.items,...M.openings].filter(A=>A.entity&&A.x>=l.x-.1&&A.x<=l.x+l.w+.1&&A.y>=l.y-.1&&A.y<=l.y+l.d+.1).map(A=>A.entity);n=[...new Set([...c,...Z0(t)[l.area]||[]])].filter(A=>t.states[A]&&!l.hide?.includes(A));let p=["light","switch","cover","climate","media_player","vacuum","fan","humidifier","lock","binary_sensor","sensor"];n.sort((A,S)=>p.indexOf(E2(A))-p.indexOf(E2(S)))}r||(r=document.createElement("section"),r.className="sheet",this.rm.appendChild(r),this.bind(r));let o=this.mode?this.mode.off?n:[]:n.filter(s=>E2(s)==="light"),a=o.some(s=>t.states[s].state==="on"),L=`<header><button class="ib" data-a="back" aria-label="${i("back")}">${J1(this.mode?"close":"back")}</button><h2>${y1(H)}${V?`<small>${V}</small>`:""}</h2>${o.length?`<button class="btn" data-a="${a?"off":"on"}">${J1("bulb")}${i(a?"turn_off_room":"turn_on_room")}</button>`:""}</header><div class="rows">${n.map(s=>this.row(s)).join("")||`<p style="color:var(--dim);padding:0 8px">${i("room_empty")}</p>`}</div>`;if(this.list_=o,L===this.sheetH)return;let d=r.querySelector(".rows")?.scrollTop;r.innerHTML=this.sheetH=L,!e&&d&&(r.querySelector(".rows").scrollTop=d)}row(e){let t=this._h,i=this.t,r=t.states[e],H=r.attributes,n=E2(e),V=X9.includes(r.state),o=E8(t,e)||n==="binary_sensor"&&r.state==="on",a=y1(C5(t,e)),L=(u,c,p)=>`<button class="ib" data-a="${u}" aria-label="${p}">${J1(c)}</button>`,d=()=>{let u=t.formatEntityState?.(r);return y1(u??`${r.state}${H.unit_of_measurement?" "+H.unit_of_measurement:""}`)},s=`<div>${a}</div>`,M=`<span class="val">${d()}</span>`;V?M=`<small>${i("unavailable")}</small>`:["light","switch","fan","humidifier"].includes(n)?(M=`<button class="sw" role="switch" aria-checked="${r.state==="on"}" data-a="toggle" aria-label="${a}"></button>`,n==="light"&&r.state==="on"&&H.brightness!=null&&(s+=`<input type="range" min="1" max="100" value="${Math.round(H.brightness/2.55)}" data-r="bri" aria-label="${a}">`)):n==="media_player"?(s+=`<small>${y1(H.media_title||d())}</small>`,M=r.state==="off"?L("more","more",a):L("mp",r.state==="playing"?"pause":"play",a),H.volume_level!=null&&(s+=`<input type="range" min="0" max="100" value="${Math.round(H.volume_level*100)}" data-r="vol" aria-label="${a}">`)):n==="vacuum"?(s+=`<small>${d()}</small>`,M=r.state==="cleaning"?L("vp","pause",i("pause"))+L("vh","home",i("dock")):L("vs","play",i("start"))+L("vh","home",i("dock"))):n==="cover"&&!["garage","gate","door"].includes(H.device_class)?(s+=`<small>${d()}</small>`,M=L("cu","up",i("open_it"))+L("cs","stop",i("stop"))+L("cd","down",i("close_it"))):n==="climate"&&H.temperature!=null?(s+=`<small>${H.current_temperature!=null?P7(t,H.current_temperature):d()}</small>`,M=L("t-","minus","-")+`<span class="val">${P7(t,H.temperature)}</span>`+L("t+","plus","+")):n==="binary_sensor"&&E3.includes(H.device_class)&&(M=`<span class="val" style="color:${r.state==="on"?"var(--amber)":"inherit"}">${i(r.state==="on"?"opens":"closed")}</span>`);let l=n==="binary_sensor"&&E3.includes(H.device_class)?H.device_class==="window"?"winc":"doorc":n==="sensor"&&H.device_class==="temperature"?"heat":n;return`<div class="row ${o?"on":""} ${V?"off":""}" data-e="${y1(e)}">${J1(l)}<div class="nm" data-a="more">${s}</div>${M}</div>`}bind(e){e.addEventListener("click",t=>{if(t.target.matches("input"))return;let i=t.target.closest("[data-a]")?.dataset.a,r=t.target.closest("[data-e]")?.dataset.e;if(!i)return;let H=this._h.states[r];if(i==="back")return this.mode?this.leave(!0):this.leave();if(i==="off"||i==="on")return this.lights(this.list_,i==="on");let n=H?.attributes.target_temp_step||.5;({toggle:async()=>{let V=this._plan.floors.some(o=>o.items.some(a=>a.entity===r&&["lamp","floorlamp"].includes(a.kind)));E2(r)==="switch"&&H.state==="on"&&!V&&!await e0(this.rm,`${C5(this._h,r)}: ${this.t("ask_off")}`,this.t,this.t("turn_off_room"))||this.toggle(r)},more:()=>this.info(r),mp:()=>this.call("media_player","media_play_pause",{},r),vs:()=>this.call("vacuum","start",{},r),vp:()=>this.call("vacuum","pause",{},r),vh:()=>this.call("vacuum","return_to_base",{},r),cu:()=>this.call("cover","open_cover",{},r),cs:()=>this.call("cover","stop_cover",{},r),cd:()=>this.call("cover","close_cover",{},r),"t-":()=>this.call("climate","set_temperature",{temperature:H.attributes.temperature-n},r),"t+":()=>this.call("climate","set_temperature",{temperature:H.attributes.temperature+n},r)})[i]?.()}),e.addEventListener("input",t=>{t.target.matches("input[type=range]")&&(this.sliding=!0)});for(let t of["pointerup","pointercancel","touchend"])e.addEventListener(t,()=>setTimeout(()=>{this.sliding&&(this.sliding=!1,this.sheet())},400));e.addEventListener("change",t=>{let i=t.target.closest("[data-e]")?.dataset.e,r=+t.target.value;this.sliding=!1,t.target.dataset.r==="bri"?this.call("light","turn_on",{brightness_pct:r},i):this.call("media_player","volume_set",{volume_level:r/100},i)})}makeLabels(){let e=this._h,t=this.$(".labels");if(!this.sc)return t.innerHTML="";this.tags=[];let i="";for(let r of this.sc.floors){for(let H of r.fl.rooms){let n=q9(e,H);i+=`<div class="lb">${y1(H.name)}${n?`<b>${P7(e,n.v)}</b>`:""}</div>`,this.tags.push({f:r,x:H.x+H.w/2,y:H.y+H.d/2,h:0,room:H})}for(let H of r.fl.openings)H.entity&&R7(e,H.entity)&&(i+=`<div class="pin">${J1(H.type==="window"?"window":"door")}</div>`,this.tags.push({f:r,x:H.x,y:H.y,h:1.3+.25}))}i!==this.lbH&&(t.innerHTML=this.lbH=i,[...t.children].forEach(r=>{r._w=r.offsetWidth,r._h=r.offsetHeight})),this.labels()}labels(){if(!this.tags||!this.sc)return;let e=this.$(".labels").children,t=[],i=this.tags.map((r,H)=>[r,e[H]]).sort((r,H)=>(H[0].room?H[0].room.w*H[0].room.d:999)-(r[0].room?r[0].room.w*r[0].room.d:999));for(let[r,H]of i){if(!H)continue;let n=r.f.g.visible&&!(this.room&&r.room),V=n&&this.sc.project(r.f,r.x,r.h,r.y);if(n&&V.ok){let o=[V.x-H._w/2,V.y-H._h/2,V.x+H._w/2,V.y+H._h/2];r.room&&t.some(a=>o[0]<a[2]&&o[2]>a[0]&&o[1]<a[3]&&o[3]>a[1])?n=!1:(t.push(o),H.style.transform=`translate(${o[0].toFixed(1)}px,${o[1].toFixed(1)}px)`)}else n=!1;H.style.visibility=n?"":"hidden"}}shut(){this.$(".menu")?.remove(),this.$(".shade")?.remove()}menu(e){let t=this.t,i=this.$(".menu"),r=i?.querySelector("[data-new]")?.value||"";if(e&&i?.contains(this.shadowRoot.activeElement)&&this.shadowRoot.activeElement.matches("input[type=text]"))return;let H=i?.querySelector(".rows").scrollTop||0;this.shut(),e||this.leave(!0);let n=document.createElement("section"),V=document.createElement("div"),o=this.home,a=this._plan.floors.some(l=>l.rooms.length),L=(l,u,c,p="")=>`<button class="mi ${p}" data-a="${l}">${J1(u)}<span>${c}</span></button>`;n.className="sheet menu",V.className="shade",V.onclick=()=>this.shut();let d=this.fixed?"":`<h3>${t("homes")}</h3>${this.homes.map(l=>`<button class="mi" data-go="${y1(l.id)}" aria-current="${l.id===this.homeId}">${J1("home")}<span>${y1(l.name)}</span>${l.id===this.homeId?J1("check"):""}</button>`).join("")}`,s=this.canEdit&&!this.fixed?`<form class="nw"><input type="text" data-new maxlength="60" placeholder="${t("new_home")}" aria-label="${t("new_home")}" value="${y1(r)}"><button class="btn">${J1("plus")}${t("create")}</button></form>`:"",M=!this.canEdit||!o?"":`<h3>${t("this_home")}</h3><div style="padding:4px 8px"><input type="text" data-name maxlength="60" aria-label="${t("home_name")}" value="${y1(o.name)}"></div><div class="mi"><span>${t("in_sidebar")}</span><button class="sw" role="switch" data-a="side" aria-checked="${o.sidebar}" aria-label="${t("in_sidebar")}"></button></div>
      <h3>${t("start_over")}</h3>${L("build","build",t("build"))}${L("import","file",t("import"))}${L("site","compass",t("site"))}${a?L("clear","edit",t("clear")):""}${o.previous?L("restore","restore",t("restore")):""}${this.trash?.length?L("undelete","restore",`${t("undelete")}: ${y1(this.trash.join(", "))}`):""}
      ${a&&!this._h.demo?`<h3>${t("file")}</h3>${L("export","save",t("export"))}${L("image","image",t("export_img"))}`:""}<h3>${t("danger")}</h3>${L("delete","del",t("del_home"),"r")}${this.homes.length>1&&!this.fixed?L("reset","del",t("del_all"),"r"):""}`;n.innerHTML=`<header><h2 style="padding-left:12px">RoomMate</h2><button class="ib" data-a="close" aria-label="${t("back")}">${J1("close")}</button></header><div class="rows">${d}${s}${M}</div>`,this.rm.append(V,n),e&&(n.style.animation="none",n.querySelector(".rows").scrollTop=H),n.querySelector("form")?.addEventListener("submit",async l=>{l.preventDefault();let u=n.querySelector("[data-new]"),c=u.value.trim();if(!c)return u.focus();u.blur(),u.value="";let p=await this.act("create",{name:c});p?.home&&(this.shut(),this.go(p.home))}),n.querySelector("[data-name]")?.addEventListener("change",l=>{let u=l.target.value.trim();u?this.act("update",{name:u}):l.target.value=o.name}),n.addEventListener("click",async l=>{let u=l.target.closest("[data-go]")?.dataset.go,c=l.target.closest("[data-a]")?.dataset.a;if(u)return this.shut(),this.go(u);if(c==="close")return this.shut();if(c==="side")return this.act("update",{sidebar:!this.home.sidebar});if(c){if(this.shut(),c==="build"&&K9(this.rm,this._h,t,p=>this.replace(p),this._plan.site),c==="site"&&this.siteDialog(),c==="import"&&this.pickFile(),c==="export"&&this.download(),c==="image"&&this.picture(),(c==="restore"||c==="undelete")&&await this.act(c)&&this.toast(t("restored")),c==="clear"&&await e0(this.rm,t("ask_clear"),t,t("clear_yes"),t("can_restore"))&&await this.store({...w3(),weather:this._plan.weather,north:this._plan.north},!0)&&this.edit(),c==="delete"&&await e0(this.rm,t("ask_del"),t,t("del_yes"),a?t("can_restore"):"")){let p=location.pathname.startsWith(`/roommate-${this.homeId}`);await this.act("delete")&&(this.toast(t("deleted")),p&&(history.replaceState(null,"","/roommate"),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!0}}))))}c==="reset"&&await e0(this.rm,t("ask_all"),t,t("del_yes"),t("can_restore"))&&await this.act("reset")&&this.toast(t("deleted"))}})}async act(e,t={}){try{return await this.api(e,t)||{}}catch(i){return console.warn("RoomMate",i),this.toast(this.t("failed")),null}}async replace(e){if(this._plan.floors.some(i=>i.rooms.length)&&!await e0(this.rm,this.t("replace"),this.t,this.t("replace_yes"),this.t("can_restore")))return;let t=this._plan;await this.store({weather:t.weather,north:t.north,season:t.season,site:t.site,...Object.fromEntries(Object.entries(e).filter(([,i])=>i!==""&&i!=null))},!0)&&(this.floor=null)}pickFile(){let e=document.createElement("input");e.type="file",e.accept=".json,application/json,image/*,.pdf",e.hidden=!0,this.rm.appendChild(e),e.onchange=async()=>{if(!/json/i.test(e.files[0].type+e.files[0].name))return this.edit(e.files[0]),e.remove();try{let t=await Ji(e.files[0]);await this.replace(t)}catch{this.toast(this.t("bad_file"))}e.remove()},e.oncancel=()=>e.remove(),e.click()}fileName(e){return`roommate-${(this.home?.name||"plan").toLowerCase().replace(/[^a-z0-9æøå]+/g,"-")}.${e}`}async give(e,t){let i=new File([e],t,{type:e.type});if(matchMedia("(pointer: coarse)").matches&&navigator.canShare?.({files:[i]}))try{return await navigator.share({files:[i]})}catch(H){if(H.name==="AbortError")return}let r=document.createElement("a");r.href=URL.createObjectURL(e),r.download=t,r.click(),setTimeout(()=>URL.revokeObjectURL(r.href),5e3)}async download(){let e=await this.full();if(e)return this.give(new Blob([JSON.stringify(e)],{type:"application/json"}),this.fileName("json"))}async picture(){let e=ji(this._plan,this.home?.name||"RoomMate",this.t.lang),t=new Image,i=document.createElement("canvas"),r=Math.min(2,4e3/Math.max(e.w,e.h));t.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(e.svg),await t.decode(),i.width=e.w*r,i.height=e.h*r,i.getContext("2d").drawImage(t,0,0,i.width,i.height),i.toBlob(H=>H?this.give(H,this.fileName("png")):this.toast(this.t("failed")),"image/png")}async store(e,t,i){let r=JSON.parse(JSON.stringify(e)),H=this.t;try{await this.api("save",{plan:r,backup:!!t,...!i&&this.rev!=null&&{rev:this.rev}})}catch(n){return console.warn("RoomMate",n),n?.code==="conflict"?await e0(this.rm,H("conflict"),H,H("overwrite"))?this.store(e,t,!0):!1:(this.toast(H(/too large/.test(n?.message)?"too_big":"save_fail")),!1)}return this.floor&&!r.floors.some(n=>n.id===this.floor)&&(this.floor=null),!this.ed&&JSON.stringify(this._plan)!==JSON.stringify(r)&&(this.plan=r),this.toast(H("saved")),!0}async full(){try{return(await this.api("get")).plan}catch(e){return console.warn("RoomMate",e),this.toast(this.t("failed")),null}}async edit(e){if(this.ed||this.opening)return;this.opening=!0;let t=await this.full();this.opening=!1,!(!t||this.ed)&&(this.leave(!0),this.rev=this.home?.rev,this.ed=new Y9(this.rm,{plan:t,hass:this._h,t:this.t,floor:this.floor,picture:e,toast:i=>this.toast(i),save:async i=>await this.store(i)?(this._plan=i,!0):!1,close:()=>{this.ed.remove(),this.ed=null,this.rev=null,this.go(this.homeId),this.mount()}}),this.run())}siteDialog(){let e=this.t,t=this._h.states,i=Object.keys(t).filter(V=>V.startsWith("zone.")).sort((V,o)=>(o==="zone.home")-(V==="zone.home")),r=document.createElement("div");r.className="hello",r.style.zIndex=8;let H=`<div><h2>${e("site")}</h2><p>${e("site_txt")}</p><label>${e("place")}<select>${(i.length?i:["zone.home"]).map(V=>`<option value="${y1(V)}">${y1(t[V]?C5(this._h,V):e("this_home"))}</option>`).join("")}</select></label><div class="out"></div><div class="acts"><button class="btn p" data-q>${e("search")}</button><button class="btn" data-n>${e("cancel")}</button></div></div>`;r.innerHTML=H,this.rm.appendChild(r);let n=[];r.onclick=async V=>{let o=V.target.closest("button");if(!o)return;if("n"in o.dataset)return r.remove();let a=r.querySelector(".out");if("q"in o.dataset){o.disabled=!0;try{n=(await this.api("site",{zone:r.querySelector("select").value})).buildings}catch(d){console.warn("RoomMate",d),n=null}o.disabled=!1;let L=d=>d.toLocaleString(e.lang,{maximumFractionDigits:1});a.innerHTML=n?n.length?`<h3>${e("site_pick")}</h3>${n.map((d,s)=>`<button class="mi" data-i="${s}">${J1("home")}<span>${L(d.w)} \xD7 ${L(d.d)} m<small>${[d.name,`${L(d.area)} m\xB2`,d.levels&&`${L(d.levels)} ${e("levels")}`,d.year&&`${e("built")} ${y1(d.year)}`,d.dist>0&&`${d.dist} ${e("away")}`].filter(Boolean).map(M=>M===d.name?y1(M):M).join(" \xB7 ")}</small></span></button>`).join("")}<p style="margin:8px 0 0;font-size:13px">\xA9 <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap contributors</a></p>`:`<p>${e("site_none")}</p>`:`<p>${e("site_net")}</p>`}if(o.dataset.i){let L=n[+o.dataset.i],d={w:L.w,d:L.d,poly:L.poly},s=this._plan.floors.some(l=>l.rooms.length);r.remove();let M=await this.full();if(!M)return;await this.store({...M,site:d,north:L.up})&&(this.toast(e("site_done")),s||K9(this.rm,this._h,e,l=>this.replace(l),d))}}}};customElements.get("roommate-view")||customElements.define("roommate-view",k8);
