import{a as J}from"./chunk-7BB5PIQU.js";import{b}from"./chunk-5OB732JR.js";import{$ as V,$a as Z,Ja as k,N as D,Q as T,R as K,Ua as U,X as P,ba as A,d as B,da as L,ea as q,fa as g,ga as G,gb as $,ha as W,i as C,j as _,k as F,l as N,ma as O,n as I,oa as H,sa as j}from"./chunk-NBFJ2TMH.js";import{c as w}from"./chunk-XFNVSL66.js";var R=new Map;function Y(r){if(R.has(r))return R.get(r);let e=document.createElement("canvas");e.width=320,e.height=232;let n=e.getContext("2d");n.fillStyle="#000",n.fillRect(0,0,320,232),n.fillStyle="#fff",n.font="900 235px Arial",n.textAlign="center",n.fillText(String(r).padStart(2,"0"),160,201,308),n.fillStyle="#000";for(let t of[68,160])n.fillRect(0,t,320,8);for(let t=0;t<690;t++)n.fillRect(t*109%320,(t*t*79+t*73)%232,2,3);let o=new k(e);return R.set(r,o),o}var re={bore:592654,pulse:727330,bronze:9659717,red:9840413,iron:7568516,black:4541522,alloy:10593445,ochre:14387494,cyan:7134463},y;function oe(){if(y)return y;let r=document.createElement("canvas");r.width=r.height=512;let e=r.getContext("2d"),n=e.createImageData(512,512),o=27435,t=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296,s=Array.from({length:7},(l,f)=>{let a=4<<f,i=Float32Array.from({length:a*a},t);return(c,m)=>{c*=a/512,m*=a/512;let p=c|0,h=m|0,d=(p+1)%a,u=(h+1)%a,x=c-p,v=m-h;return x*=x*(3-2*x),v*=v*(3-2*v),(1-v)*((1-x)*i[p+h*a]+x*i[d+h*a])+v*((1-x)*i[p+u*a]+x*i[d+u*a])}});for(let l=0;l<512;l++){let f=(t()-.5)*12;for(let a=0;a<512;a++){let i=.46*s[0](a,l)+.33*s[1](a,l)+.21*s[2](a,l),c=.29*s[3](a,l)+.26*s[4](a,l)+.23*s[5](a,l)+.22*s[6](a,l);n.data.set([255*i,0,255*c+f+(t()-.5)*42,255],4*(a+512*l))}}e.putImageData(n,0,0);for(let l=0;l<310;l++){let f=t()*512,a=t()*512,i=t()**4*58+3,c=t()*3.14;for(let m=0;m<1+t()*3;m++){let p=Math.cos(c),h=Math.sin(c),d=t()*7,u=i*(.38+t()*.62);e.strokeStyle="rgba(120,255,135,"+(.38+.61*t())+")",e.lineWidth=.43+t()**3*1.48,e.beginPath(),e.moveTo(f-d*h,a+d*p),e.lineTo(f-d*h+u*p,a+d*p+u*h),e.stroke()}}return y=new k(r),y.wrapS=y.wrapT=I,y.anisotropy=4,y}function we(r,e,n){r.traverse(o=>{o.isMesh&&(o.userData.legIndex!=null&&(o.updateMatrix(),o.matrix.equals(new P)||(o.geometry=o.geometry.clone().applyMatrix4(o.matrix),o.position.set(0,0,0),o.quaternion.identity(),o.scale.setScalar(1),o.updateMatrix())),se(o,e,n))})}function se(r,e,n,o=!1){let t=r.material,s=r.userData.tone;t.map&&(t.map.anisotropy=4);let l=r.userData.wheel!=null&&s==="black"&&!/_D75_|_0_4[68]$/.test(r.name),{pivot:f,radius:a}=r.userData;l&&!r.geometry.boundingBox&&r.geometry.computeBoundingBox();let i=r.geometry.boundingBox,c=l&&a&&i.max.y-i.min.y>1.85*a,m=s==="bore"||s==="pulse"?5:s==="cyan"?4:l?3:s==="red"||s==="ochre"?2:s==="black"?1:0;t.metalness=1,t.roughness=1,t.aoMapIntensity=.78,t.normalMap&&(t.normalMap.anisotropy=4,t.normalScale.set(1.05,1.05)),s==="cyan"&&t.emissive.setHex(1489663).multiplyScalar(2.45),t.customProgramCacheKey=()=>"brushed-4",t.onBeforeCompile=p=>{let h=r.userData.serial;p.uniforms.axle={value:c?new T(...f,a):new T(0,0,0,0)},p.uniforms.surfaceKind={value:m},p.uniforms.code={value:Y(n)},p.uniforms.label={value:h?new T(...h.at,h.axis):new T(0,0,0,-1)},p.uniforms.enamel={value:new V(o&&s==="red"?2330690:re[s])},p.uniforms.patina={value:oe()},p.vertexShader=`#ifndef USE_UV1
attribute vec2 uv1;
#endif
attribute float _cavity;varying float pocket;varying vec2 curvature;varying vec3 plateP,plateN;
`+p.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
pocket=_cavity;curvature=uv1;plateP=position;plateN=normal;`),p.fragmentShader=`uniform vec4 axle;uniform float surfaceKind;varying float pocket;uniform vec4 label;uniform sampler2D code;varying vec2 curvature;varying vec3 plateP,plateN;uniform sampler2D patina;uniform vec3 enamel;
`+p.fragmentShader.replace("#include <map_fragment>",`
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
  `)}}var ie=new O(-1,1,1,-1,0,1),E=class extends q{constructor(){super(),this.setAttribute("position",new L([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new L([0,2,0,0,2,0],2))}},ne=new E,z=class{constructor(e){this._mesh=new g(ne,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,ie)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};function _e(r){let e=new H(1,1),n=new K(1,1,{depthTexture:e}),o=new A({colorWrite:!1}),t=new D,s={depthTex:{value:e},size:{value:t},planes:{value:new D},radius:{value:1},pixelScale:{value:1}},l=new z(new W({uniforms:s,depthTest:!1,depthWrite:!1,transparent:!0,blending:C,blendSrc:_,blendDst:N,blendSrcAlpha:_,blendDstAlpha:F,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
    const int count=${r?16:32};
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
   }`}));return(f,a,i,c,m)=>{f.getDrawingBufferSize(t),n.setSize(t.x,t.y),s.planes.value.set(i.near,i.far),s.pixelScale.value=2/(i.projectionMatrix.elements[5]*t.y),s.radius.value=c*.056;let p=i.layers.mask;i.layers.disable(1),a.overrideMaterial=o,m.castShadow=!1;try{f.setRenderTarget(n),f.render(a,i)}finally{f.setRenderTarget(null),i.layers.mask=p,a.overrideMaterial=null,m.castShadow=!0}f.render(a,i);let h=f.autoClear;f.autoClear=!1;try{l.render(f)}finally{f.autoClear=h}}}var Q=class extends j{constructor(){super();let e=new G;e.deleteAttribute("uv");let n=new U({side:B}),o=new U,t=new $(16777215,900,28,2);t.position.set(.418,16.199,.3),this.add(t);let s=new g(e,n);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let l=new g(e,o);l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-.195,0),l.scale.set(2.328,7.905,4.651),this.add(l);let f=new g(e,o);f.position.set(-5.607,-.754,-.758),f.rotation.set(0,.994,0),f.scale.set(1.97,1.534,3.955),this.add(f);let a=new g(e,o);a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),this.add(a);let i=new g(e,o);i.position.set(-2.017,.018,6.124),i.rotation.set(0,.333,0),i.scale.set(2.002,4.566,2.064),this.add(i);let c=new g(e,o);c.position.set(2.291,-.756,-2.621),c.rotation.set(0,-.286,0),c.scale.set(1.546,1.552,1.496),this.add(c);let m=new g(e,o);m.position.set(-2.193,-.369,-5.547),m.rotation.set(0,.516,0),m.scale.set(3.875,3.487,2.986),this.add(m);let p=new g(e,M(50));p.position.set(-16.116,14.37,8.208),p.scale.set(.1,2.428,2.739),this.add(p);let h=new g(e,M(50));h.position.set(-16.109,18.021,-8.207),h.scale.set(.1,2.425,2.751),this.add(h);let d=new g(e,M(17));d.position.set(14.904,12.198,-1.832),d.scale.set(.15,4.265,6.331),this.add(d);let u=new g(e,M(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let x=new g(e,M(20));x.position.set(3.235,11.486,-12.541),x.scale.set(2.5,2,.1),this.add(x);let v=new g(e,M(100));v.position.set(0,20,0),v.scale.set(1,.1,1),this.add(v)}dispose(){let e=new Set;this.traverse(n=>{n.isMesh&&(e.add(n.geometry),e.add(n.material))});for(let n of e)n.dispose()}};function M(r){let e=new A;return e.color.setScalar(r),e}async function ee(r,e,n,o){let t;try{t=await caches.open("du-skins-33")}catch{}if(!t)return new b().parseAsync(r,e);let s=new DataView(r).getUint32(12,!0),l=JSON.parse(new TextDecoder().decode(new Uint8Array(r,20,s))),f=[...new Set((l.images||[]).map(c=>c.uri).filter(Boolean))],a=e+n+".textures";if(!f.length)return new b().parseAsync(r,e);let i=new Map;try{let c=await t.match(a).then(d=>d?.blob()),m;if(c){if(m=new Uint32Array(await c.slice(0,f.length*4).arrayBuffer()),m.reduce((d,u)=>d+u,4*f.length)!==c.size)throw Error("Incomplete texture cache")}else{let d=await Promise.all(f.map(async u=>{let x=await fetch(e+u,{signal:o,cache:"force-cache"});if(!x.ok)throw Error(u);return x.blob()}));m=Uint32Array.from(d,u=>u.size),c=new Blob([m,...d]),c.size<16e6&&t.put(a,new Response(c)).then(async()=>{let u=await t.keys();for(let x of u.slice(0,Math.max(0,u.length-9)))await t.delete(x)}).catch(()=>{})}o?.throwIfAborted();let p=4*f.length;f.forEach((d,u)=>{i.set(e+d,URL.createObjectURL(c.slice(p,p+m[u],"image/webp"))),p+=m[u]});let h=new Z;return h.setURLModifier(d=>i.get(d)||d),await new b(h).parseAsync(r,e)}catch{return o?.throwIfAborted(),await t.delete(a).catch(()=>{}),new b().parseAsync(r,e)}finally{i.forEach(c=>URL.revokeObjectURL(c))}}var te="fleet/foundry/",ce="fleet/packed/",ae;async function le(r,e,n,o,t=!1){let[s,l,f]=e,a;try{a=await caches.open("du-fleet-v1")}catch{}try{let i=await a?.match(r);if(o?.throwIfAborted(),t&&(i||!a))return;if(!i&&(i=await fetch(r,{signal:o,priority:t?"low":"high"}),!i.ok))throw Error("HTTP "+i.status);let c=0,m=[],p=i.body.getReader();for(;;){let{done:u,value:x}=await p.read();if(u)break;m.push(x),c+=x.length,n(x.length,l)}if(c!==l)throw Error("Incomplete "+s);let h=new Blob(m),d=t?null:await new Response(h.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();if(o?.throwIfAborted(),d&&d.byteLength!==f)throw Error("Wrong size "+s);return d&&J(new Uint8Array(d),!0),i.url&&a&&await a.put(r,new Response(h)).then(async()=>{let u=await a.keys();for(let x of u.slice(0,Math.max(0,u.length-9)))await a.delete(x)}).catch(()=>{}),d}catch(i){o?.throwIfAborted();try{await a?.delete(r)}catch{}throw i}}async function fe(r){return ae??=w,(await ae)?.[r]}async function We(r,e=()=>{},n){let o=new b;if(globalThis.DecompressionStream)try{let s=await fe(r);if(n?.throwIfAborted(),s){let l=await le(ce+s[0],s,e,n);return n?.throwIfAborted(),(await ee(l,te,s[0],n)).scene}}catch(s){n?.throwIfAborted(),console.warn("Using original model",r,s)}n?.throwIfAborted();let{mesh:t}=await import("./mesh-UZTYQIFL.js");return(await t(te+r,e)).scene}export{we as a,se as b,_e as c,Q as d,We as e};
