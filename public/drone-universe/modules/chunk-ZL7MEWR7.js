import{$ as R,Ja as M,N as z,Q as w,R as E,Ua as P,X as k,ba as S,d as F,da as A,ea as K,fa as u,ga as q,gb as H,ha as V,i as L,j as _,k as B,l as N,ma as W,n as U,oa as G,sa as O}from"./chunk-L45RYBSQ.js";var D=new Map;function Z(s){if(D.has(s))return D.get(s);let e=document.createElement("canvas");e.width=320,e.height=232;let i=e.getContext("2d");i.fillStyle="#000",i.fillRect(0,0,320,232),i.fillStyle="#fff",i.font="900 235px Arial",i.textAlign="center",i.fillText(String(s).padStart(2,"0"),160,201,308),i.fillStyle="#000";for(let t of[68,160])i.fillRect(0,t,320,8);for(let t=0;t<690;t++)i.fillRect(t*109%320,(t*t*79+t*73)%232,2,3);let r=new M(e);return D.set(s,r),r}var j={bore:592654,pulse:727330,bronze:9659717,red:9840413,iron:7568516,black:4541522,alloy:10593445,ochre:14387494,cyan:7134463},b;function X(){if(b)return b;let s=document.createElement("canvas");s.width=s.height=512;let e=s.getContext("2d"),i=e.createImageData(512,512),r=27435,t=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296,o=Array.from({length:7},(n,p)=>{let a=4<<p,l=Float32Array.from({length:a*a},t);return(d,m)=>{d*=a/512,m*=a/512;let c=d|0,f=m|0,h=(c+1)%a,g=(f+1)%a,x=d-c,v=m-f;return x*=x*(3-2*x),v*=v*(3-2*v),(1-v)*((1-x)*l[c+f*a]+x*l[h+f*a])+v*((1-x)*l[c+g*a]+x*l[h+g*a])}});for(let n=0;n<512;n++){let p=(t()-.5)*12;for(let a=0;a<512;a++){let l=.46*o[0](a,n)+.33*o[1](a,n)+.21*o[2](a,n),d=.29*o[3](a,n)+.26*o[4](a,n)+.23*o[5](a,n)+.22*o[6](a,n);i.data.set([255*l,0,255*d+p+(t()-.5)*42,255],4*(a+512*n))}}e.putImageData(i,0,0);for(let n=0;n<310;n++){let p=t()*512,a=t()*512,l=t()**4*58+3,d=t()*3.14;for(let m=0;m<1+t()*3;m++){let c=Math.cos(d),f=Math.sin(d),h=t()*7,g=l*(.38+t()*.62);e.strokeStyle="rgba(120,255,135,"+(.38+.61*t())+")",e.lineWidth=.43+t()**3*1.48,e.beginPath(),e.moveTo(p-h*f,a+h*c),e.lineTo(p-h*f+g*c,a+h*c+g*f),e.stroke()}}return b=new M(s),b.wrapS=b.wrapT=U,b.anisotropy=4,b}function oe(s,e,i){s.traverse(r=>{r.isMesh&&(r.userData.legIndex!=null&&(r.updateMatrix(),r.matrix.equals(new k)||(r.geometry=r.geometry.clone().applyMatrix4(r.matrix),r.position.set(0,0,0),r.quaternion.identity(),r.scale.setScalar(1),r.updateMatrix())),Y(r,e,i))})}function Y(s,e,i,r=!1){let t=s.material,o=s.userData.tone;t.map&&(t.map.anisotropy=4);let n=s.userData.wheel!=null&&o==="black"&&!/_D75_|_0_4[68]$/.test(s.name),{pivot:p,radius:a}=s.userData;n&&!s.geometry.boundingBox&&s.geometry.computeBoundingBox();let l=s.geometry.boundingBox,d=n&&a&&l.max.y-l.min.y>1.85*a,m=o==="bore"||o==="pulse"?5:o==="cyan"?4:n?3:o==="red"||o==="ochre"?2:o==="black"?1:0;t.metalness=1,t.roughness=1,t.aoMapIntensity=.78,t.normalMap&&(t.normalMap.anisotropy=4,t.normalScale.set(1.05,1.05)),o==="cyan"&&t.emissive.setHex(1489663).multiplyScalar(2.45),t.customProgramCacheKey=()=>"brushed-4",t.onBeforeCompile=c=>{let f=s.userData.serial;c.uniforms.axle={value:d?new w(...p,a):new w(0,0,0,0)},c.uniforms.surfaceKind={value:m},c.uniforms.code={value:Z(i)},c.uniforms.label={value:f?new w(...f.at,f.axis):new w(0,0,0,-1)},c.uniforms.enamel={value:new R(r&&o==="red"?2330690:j[o])},c.uniforms.patina={value:X()},c.vertexShader=`#ifndef USE_UV1
attribute vec2 uv1;
#endif
attribute float _cavity;varying float pocket;varying vec2 curvature;varying vec3 plateP,plateN;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
pocket=_cavity;curvature=uv1;plateP=position;plateN=normal;`),c.fragmentShader=`uniform vec4 axle;uniform float surfaceKind;varying float pocket;uniform vec4 label;uniform sampler2D code;varying vec2 curvature;varying vec3 plateP,plateN;uniform sampler2D patina;uniform vec3 enamel;
`+c.fragmentShader.replace("#include <map_fragment>",`
  #include <map_fragment>
  vec3 axis=pow(abs(plateN),vec3(6.));
  axis/=max(.001,axis.x+axis.y+axis.z);
  vec3 v=plateP*.37;
  vec3 f=texture2D(patina,v.zy).rgb*axis.x+texture2D(patina,v.xz).rgb*axis.y+texture2D(patina,v.xy).rgb*axis.z;

  float lum=dot(diffuseColor.rgb,vec3(.32,.53,.15));
  #ifdef USE_MAP
   float value=clamp(.05+pow(lum,.72)*3.08,.06,1.83);
  #else
   float value=.88;
  #endif
  bool paint=surfaceKind==2.;
  bool tire=surfaceKind==3.;
  bool optic=surfaceKind==4.;
  // Keep recessed fasteners and polished inserts visible through the team livery.
  float insertMask=0.;
  #if defined(USE_METALNESSMAP) && defined(USE_ROUGHNESSMAP)
    vec2 finishRG=texture2D(metalnessMap,vMetalnessMapUv).gb;
    insertMask=smoothstep(.55,.95,finishRG.y)*(1.-smoothstep(.18,.53,finishRG.x));
  #endif
  float ridge=clamp(curvature.x,0.,1.);
  float recess=clamp(.79*pocket+.54*curvature.y,0.,1.);
  float roughPatch=clamp(.48*f.r+.52*f.b,0.,1.);
  float scratch=smoothstep(.08,.67,f.g);
  float exposed=smoothstep(.075,.68,ridge);
  float flake=smoothstep(.54,.66,roughPatch+.28*exposed-.29*recess);
  float chip=optic||tire?0.:max(scratch*(.32+.65*exposed),flake*exposed);
  float haze=smoothstep(.21,.81,roughPatch);
  float scuff=exposed*(.27+.73*haze);
  if(paint)value=mix(value,min(1.16,sqrt(value)),.62);
  vec3 pigment=enamel*value*(.56+.56*f.r+.32*f.b);
  if(tire)pigment=vec3(.023,.024,.025)*(.41+.75*value)*(.76+.48*f.b);
    if(label.w>=0.){
   vec3 off=plateP-label.xyz;
   vec2 xy=label.w<.5?off.zy:label.w<1.5?vec2(off.x,-off.z):off.xy;
   float side=label.w<.5?-plateN.x:label.w<1.5?plateN.y:plateN.z;
   if(side>.61&&length(off)<.76){
    vec2 uvS=xy/vec2(.92,.62)+.5;
    float ink=texture2D(code,clamp(uvS,0.,1.)).r;
    pigment=mix(pigment,vec3(.71,.67,.54),ink*.86*smoothstep(.18,.5,f.r));
    if(xy.y<-.35&&xy.y>-.43&&abs(xy.x)<.42) pigment=mix(pigment,vec3(.94,.48,.053),step(.46,fract((xy.x-xy.y)*7.))*.91);
   }
  }

  vec3 rawSteel=mix(vec3(.145,.155,.16),vec3(.39,.388,.36),haze);
  if(paint){
   float faded=smoothstep(.41,.79,.67*f.r+.33*f.b)*max(.12,plateN.y);
   pigment=mix(pigment,vec3(.27,.245,.212),faded*.26);
   pigment=mix(pigment,vec3(.156,.166,.17)*value,insertMask*.87);
   chip=max(chip,smoothstep(.66,.82,roughPatch+.18*exposed-.31*recess)*.86);
  }
  float primer=paint?max(0.,smoothstep(.42,.55,roughPatch+.18*exposed)-chip)*exposed:0.;
  pigment=mix(pigment,vec3(.093,.059,.038),primer*.74);
  pigment=mix(pigment,rawSteel,chip*.95);
  float dust=optic?0.:clamp((.7*recess+.3*haze)*(.13+.37*(1.-smoothstep(.1,1.95,plateP.y)))*(.32+.68*max(0.,plateN.y+.28)),0.,.55);
  pigment=mix(pigment,vec3(.108,.082,.058),dust);
  float roadWear=0.;
  if(axle.w>0.){
   vec3 q=(plateP-axle.xyz)/axle.w;
   float r=length(q.yz);
   float tread=smoothstep(.932,.992,r);
   float wall=smoothstep(.48,.7,abs(plateN.x));
   float shoulder=smoothstep(.65,.91,r)*(1.-tread);
   float seed=dot(axle.xyz,vec3(.24,.17,.37));
   // Circumferential scuffing and irregular silt trapped around the lugs.
   vec3 grain=texture2D(patina,vec2(r*6.3+seed,dot(q.yz,vec2(.37,.46)))).rgb;
   float fleck=smoothstep(.31,.7,f.b);
   float patchiness=smoothstep(.29,.71,.64*f.r+.36*f.b);
   float scrub=wall*shoulder*(.15+.85*patchiness);
   float cut=scratch*(.32+.68*wall);
   roadWear=clamp(tread*(.31+.69*fleck)+.37*scrub+.32*exposed,0.,1.);
   float grit=clamp((.075+.52*recess+.24*shoulder+.05*wall)*(.05+.96*patchiness+.22*fleck)*(1.-.69*tread),0.,.85);
   vec3 rubberBase=vec3(.019,.02,.021)*(.41+.75*value)*(.52+.93*f.b);
   vec3 worn=vec3(.047,.045,.043)*(.54+.85*fleck);
   pigment=mix(rubberBase,worn,roadWear);
   pigment=mix(pigment,vec3(.104,.084,.064)*(.48+1.02*f.b),grit);
   pigment+=vec3(.046,.041,.036)*(cut+.74*scrub*grain.g);
   pigment*=1.+scrub*(grain.b-.5)*2.1;
   pigment=mix(pigment,vec3(.01,.009,.008),smoothstep(.73,.97,grain.b)*shoulder*.67);
  }
  diffuseColor.rgb=surfaceKind==5.?enamel:pigment*(1.-.56*recess);
  `).replace("#include <roughnessmap_fragment>",`
  #include <roughnessmap_fragment>
  #ifdef USE_ROUGHNESSMAP
    float rMap=roughnessFactor;
  #else
    float rMap=.52;
  #endif
  float baseR=paint?.64:tire?.84:surfaceKind==1.?.57:.48;
  roughnessFactor=clamp(baseR+.5*(rMap-.53)+.21*(f.r-.5)+.13*(f.b-.5)+.18*recess+.22*dust-.09*scuff,.36,.94);
  roughnessFactor=surfaceKind==5.?.96:optic?.21:mix(roughnessFactor,.31+.12*f.b,chip);
  `).replace("#include <metalnessmap_fragment>",`
  #include <metalnessmap_fragment>
  #ifdef USE_METALNESSMAP
   float mapMetal=metalnessFactor;
  #else
   float mapMetal=.57;
  #endif
  if(axle.w>0.)roughnessFactor=clamp(.93-.23*roadWear+.2*(f.b-.5),.62,.99);
  float metal=paint?.09+.12*mapMetal+.71*insertMask:surfaceKind==1.?.27+.58*mapMetal:.62+.35*mapMetal;
  metalnessFactor=tire||optic||surfaceKind==5.?0.:mix(metal,.97,chip)*(1.-dust)*(1.-.31*recess);
  `).replace("#include <aomap_fragment>",`
  #include <aomap_fragment>
  reflectedLight.indirectDiffuse*=1.-.6*recess;
  reflectedLight.indirectSpecular*=1.-.81*recess;
  reflectedLight.directSpecular*=1.-.77*recess;
  vec3 shine=reflectedLight.directSpecular+reflectedLight.indirectSpecular;
  float peak=max(shine.r,max(shine.g,shine.b));
  float rolloff=1./(1.+.84*max(0.,peak-.28));
  reflectedLight.directSpecular*=rolloff;
  reflectedLight.indirectSpecular*=rolloff;
  `)}}var J=new W(-1,1,1,-1,0,1),C=class extends K{constructor(){super(),this.setAttribute("position",new A([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new A([0,2,0,0,2,0],2))}},Q=new C,T=class{constructor(e){this._mesh=new u(Q,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,J)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};function fe(s){let e=new G(1,1),i=new E(1,1,{depthTexture:e}),r=new S({colorWrite:!1}),t=new z,o={depthTex:{value:e},size:{value:t},planes:{value:new z},radius:{value:1},pixelScale:{value:1}},n=new T(new V({uniforms:o,depthTest:!1,depthWrite:!1,transparent:!0,blending:L,blendSrc:_,blendDst:N,blendSrcAlpha:_,blendDstAlpha:B,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
   uniform sampler2D depthTex;
   uniform vec2 size, planes;
   uniform float radius,pixelScale;
   vec3 pointAt(vec2 p){
    float d=texture2D(depthTex,p/size).x;
    float z=planes.x*planes.y/mix(planes.y,planes.x,d);
    return vec3((p-.5*size)*pixelScale,-1.)*z;
   }
   // Use the neighbour on the same surface at depth discontinuities.
   vec3 tangentAt(vec3 c,vec2 p,vec2 stepUV){
    vec3 a=pointAt(p+stepUV)-c,b=c-pointAt(p-stepUV);
    return abs(a.z)<abs(b.z)?a:b;
   }
   void main(){
    vec2 p=gl_FragCoord.xy;
    vec3 c=pointAt(p);
    if(-c.z>=planes.y*.999)discard;
    vec3 normal=cross(tangentAt(c,p,vec2(1,0)),tangentAt(c,p,vec2(0,1)));
    if(dot(normal,normal)==0.)discard;
    vec3 N=normalize(normal);
    float pix=-c.z*pixelScale;
    float sum=0.;
    const int count=${s?16:32};
    float phase=6.283185*fract(dot(mod(floor(p),4.),vec2(.25,.0625)));
    vec2 dir=vec2(cos(phase),sin(phase));
    for(int i=0;i<count;i++){
     float t=(float(i)+.5)/float(count);
     dir=mat2(-.737369,.67549,-.67549,-.737369)*dir;
     vec2 q=p+round(dir*(1.25+t*t*radius/pix));
     if(any(lessThan(q,vec2(0.)))||any(greaterThan(q,size)))continue;
     vec3 v=pointAt(q)-c;
     float dist=length(v);
     sum+=max(0.,(dot(N,v)-.09*pix)/max(dist,.1*pix)-.055)*(1.-smoothstep(.24*radius,radius,dist));
    }
    gl_FragColor=vec4(0.,0.,0.,min(.49,1.64*sum/float(count)));
   }`}));return(p,a,l,d,m)=>{p.getDrawingBufferSize(t),i.setSize(t.x,t.y),o.planes.value.set(l.near,l.far),o.pixelScale.value=2/(l.projectionMatrix.elements[5]*t.y),o.radius.value=d*.056;let c=l.layers.mask;l.layers.disable(1),a.overrideMaterial=r,m.castShadow=!1;try{p.setRenderTarget(i),p.render(a,l)}finally{p.setRenderTarget(null),l.layers.mask=c,a.overrideMaterial=null,m.castShadow=!0}p.render(a,l);let f=p.autoClear;p.autoClear=!1;try{n.render(p)}finally{p.autoClear=f}}}var $=class extends O{constructor(){super();let e=new q;e.deleteAttribute("uv");let i=new P({side:F}),r=new P,t=new H(16777215,900,28,2);t.position.set(.418,16.199,.3),this.add(t);let o=new u(e,i);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);let n=new u(e,r);n.position.set(-10.906,2.009,1.846),n.rotation.set(0,-.195,0),n.scale.set(2.328,7.905,4.651),this.add(n);let p=new u(e,r);p.position.set(-5.607,-.754,-.758),p.rotation.set(0,.994,0),p.scale.set(1.97,1.534,3.955),this.add(p);let a=new u(e,r);a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),this.add(a);let l=new u(e,r);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);let d=new u(e,r);d.position.set(2.291,-.756,-2.621),d.rotation.set(0,-.286,0),d.scale.set(1.546,1.552,1.496),this.add(d);let m=new u(e,r);m.position.set(-2.193,-.369,-5.547),m.rotation.set(0,.516,0),m.scale.set(3.875,3.487,2.986),this.add(m);let c=new u(e,y(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let f=new u(e,y(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);let h=new u(e,y(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let g=new u(e,y(43));g.position.set(-.462,8.89,14.52),g.scale.set(4.38,5.441,.088),this.add(g);let x=new u(e,y(20));x.position.set(3.235,11.486,-12.541),x.scale.set(2.5,2,.1),this.add(x);let v=new u(e,y(100));v.position.set(0,20,0),v.scale.set(1,.1,1),this.add(v)}dispose(){let e=new Set;this.traverse(i=>{i.isMesh&&(e.add(i.geometry),e.add(i.material))});for(let i of e)i.dispose()}};function y(s){let e=new S;return e.color.setScalar(s),e}export{oe as a,Y as b,fe as c,$ as d};
