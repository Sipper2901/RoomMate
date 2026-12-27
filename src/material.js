// Ét materiale til alle møbler. Hvert punkt ved, om det er træ, stof, metal osv., så et helt hus kan tegnes i få kald.
import * as THREE from "three";
const VERT = "attribute float mt; attribute vec3 lp; varying float vMt; varying vec3 vLp; varying float vWy;";
const FRAG = `varying float vMt; varying vec3 vLp; varying float vWy;
float rh(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float rn3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(rh(i),rh(i+vec3(1,0,0)),f.x),mix(rh(i+vec3(0,1,0)),rh(i+vec3(1,1,0)),f.x),f.y),mix(mix(rh(i+vec3(0,0,1)),rh(i+vec3(1,0,1)),f.x),mix(rh(i+vec3(0,1,1)),rh(i+vec3(1,1,1)),f.x),f.y),f.z);}`;
const BODY = `
  int M=int(vMt+.5); float rF=.78, mF=0., gl=0., sheen=0.; vec3 L0=vLp; float fine=1.-smoothstep(.002,.012,length(fwidth(L0)));
  if(M==1){ float n=rn3(vec3(L0.x*1.6,L0.yz*11.)), g=rn3(vec3(L0.x*5.,L0.yz*70.)); float ringv=.5+.5*sin((L0.y*1.3+L0.z)*46.+n*7.); diffuseColor.rgb*=.76+.3*n+.1*ringv*n+.12*(g-.5)*fine; rF=.52+.12*g; }
  else if(M==2){ float n=rn3(L0*9.), w=sin(L0.x*760.)*sin(L0.y*760.); diffuseColor.rgb*=.9+.13*n+.09*w*fine; rF=.97; sheen=.32; }
  else if(M==3){ float n=rn3(L0*38.); diffuseColor.rgb*=.84+.24*n; rF=.36+.22*n; }
  else if(M==4){ mF=.92; rF=.3+.08*rn3(vec3(L0.x*4.,L0.yz*90.)); }
  else if(M==5){ rF=.13; } else if(M==6){ rF=.42; }
  else if(M==7){ float n=rn3(L0*24.); diffuseColor.rgb*=.68+.55*n; rF=.6; sheen=.12; }
  else if(M==8){ float n=rn3(L0*70.), q=rn3(L0*5.); diffuseColor.rgb*=.84+.14*q+.14*(n-.4)*fine; rF=.5; }
  else if(M==10){ float w=sin(L0.x*95.)*sin(L0.y*95.+3.14*step(.5,fract(L0.x*15.1))); diffuseColor.rgb*=.8+.24*(.5+.5*w); rF=.9; }
  else if(M==11){ gl=1.; }
  diffuseColor.rgb*=mix(.66,1.,smoothstep(0.,.28,vWy));`;
export function furnish(mat, glass = false) {
  const base = mat.onBeforeCompile;
  mat.onBeforeCompile = (s) => {
    base?.(s);
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\n" + VERT).replace("#include <begin_vertex>", "#include <begin_vertex>\nvMt=mt; vLp=lp; vWy=(modelMatrix*vec4(position,1.)).y;");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\n" + FRAG).replace("#include <color_fragment>", "#include <color_fragment>\n" + (glass ? "int M=9; float rF=.06, mF=0., gl=0., sheen=0.;" : BODY))
      .replace("#include <roughnessmap_fragment>", "float roughnessFactor=rF;").replace("#include <metalnessmap_fragment>", "float metalnessFactor=mF;")
      .replace("#include <emissivemap_fragment>", "totalEmissiveRadiance+=diffuseColor.rgb*gl*1.4;")
      .replace("#include <opaque_fragment>", "outgoingLight+=diffuseColor.rgb*sheen*pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),3.)*(reflectedLight.directDiffuse+reflectedLight.indirectDiffuse)/max(diffuseColor.rgb,vec3(.08));\n#include <opaque_fragment>");
  };
  const key = mat.customProgramCacheKey?.() || ""; mat.customProgramCacheKey = () => key + (glass ? "gl" : "fu");
  return mat;
}
export const isGlass = (g) => Math.abs(g.attributes.mt.getX(0) - 9) < 0.1;
// et neutralt rum at spejle sig i, så metal og glasur ser rigtigt ud
export function reflections(gl) {
  const s = new THREE.Scene(), g = new THREE.BoxGeometry(), add = (c, i, x, y, z, w, h, d, side) => { const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(i), side: side || THREE.FrontSide })); m.position.set(x, y, z); m.scale.set(w, h, d); s.add(m); };
  add("#b5afa6", 1.15, 0, 0, 0, 12, 8, 12, THREE.BackSide); add("#ffffff", 7, 0, 3.9, 0, 4, 0.1, 4); add("#dfeeff", 5, -5.9, 0.6, 0, 0.1, 3, 5); add("#ffe2bd", 3, 5.9, 0.3, 2, 0.1, 2.4, 3); add("#4a4138", 0.6, 0, -3.9, 0, 12, 0.1, 12);
  const p = new THREE.PMREMGenerator(gl), t = p.fromScene(s, 0.03).texture; p.dispose(); return t;
}
