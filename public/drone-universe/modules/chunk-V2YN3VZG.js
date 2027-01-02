import{a as ae}from"./chunk-7BB5PIQU.js";import{b as S}from"./chunk-HKGLGZL5.js";import{$ as j,$a as ee,Ja as P,N as U,Q as k,R as H,Ua as E,X as I,ba as _,d as K,da as B,ea as $,fa as x,ga as Z,gb as te,ha as J,i as V,j as D,k as W,l as G,ma as Q,n as O,oa as X,sa as Y}from"./chunk-ZAOFRVMQ.js";import{c as b}from"./chunk-XFNVSL66.js";var C=new Map;function se(o){if(C.has(o))return C.get(o);let e=document.createElement("canvas");e.width=320,e.height=232;let t=e.getContext("2d");t.fillStyle="#000",t.fillRect(0,0,320,232),t.fillStyle="#fff",t.font="900 235px Arial",t.textAlign="center",t.fillText(String(o).padStart(2,"0"),160,201,308),t.fillStyle="#000";for(let r of[68,160])t.fillRect(0,r,320,8);for(let r=0;r<690;r++)t.fillRect(r*109%320,(r*r*79+r*73)%232,2,3);let a=new P(e);return C.set(o,a),a}var ue={bore:592654,pulse:727330,bronze:9659717,red:9840413,iron:7568516,black:4541522,alloy:10593445,ochre:14387494,cyan:7134463},T;function me(){if(T)return T;let o=document.createElement("canvas");o.width=o.height=512;let e=o.getContext("2d"),t=e.createImageData(512,512),a=27435,r=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296,i=Array.from({length:7},(n,f)=>{let s=4<<f,l=Float32Array.from({length:s*s},r);return(u,m)=>{u*=s/512,m*=s/512;let c=u|0,p=m|0,d=(c+1)%s,g=(p+1)%s,v=u-c,h=m-p;return v*=v*(3-2*v),h*=h*(3-2*h),(1-h)*((1-v)*l[c+p*s]+v*l[d+p*s])+h*((1-v)*l[c+g*s]+v*l[d+g*s])}});for(let n=0;n<512;n++){let f=(r()-.5)*12;for(let s=0;s<512;s++){let l=.46*i[0](s,n)+.33*i[1](s,n)+.21*i[2](s,n),u=.29*i[3](s,n)+.26*i[4](s,n)+.23*i[5](s,n)+.22*i[6](s,n);t.data.set([255*l,0,255*u+f+(r()-.5)*42,255],4*(s+512*n))}}e.putImageData(t,0,0);for(let n=0;n<310;n++){let f=r()*512,s=r()*512,l=r()**4*58+3,u=r()*3.14;for(let m=0;m<1+r()*3;m++){let c=Math.cos(u),p=Math.sin(u),d=r()*7,g=l*(.38+r()*.62);e.strokeStyle="rgba(120,255,135,"+(.38+.61*r())+")",e.lineWidth=.43+r()**3*1.48,e.beginPath(),e.moveTo(f-d*p,s+d*c),e.lineTo(f-d*p+g*c,s+d*c+g*p),e.stroke()}}return T=new P(o),T.wrapS=T.wrapT=O,T.anisotropy=4,T}function _e(o,e,t){o.traverse(a=>{a.isMesh&&(a.userData.legIndex!=null&&(a.updateMatrix(),a.matrix.equals(new I)||(a.geometry=a.geometry.clone().applyMatrix4(a.matrix),a.position.set(0,0,0),a.quaternion.identity(),a.scale.setScalar(1),a.updateMatrix())),de(a,e,t))})}function de(o,e,t,a=!1){let r=o.material,i=o.userData.tone;r.map&&(r.map.anisotropy=4);let n=o.userData.wheel!=null&&i==="black"&&!/_D75_|_0_4[68]$/.test(o.name),{pivot:f,radius:s}=o.userData;n&&!o.geometry.boundingBox&&o.geometry.computeBoundingBox();let l=o.geometry.boundingBox,u=n&&s&&l.max.y-l.min.y>1.85*s,m=i==="bore"||i==="pulse"?5:i==="cyan"?4:n?3:i==="red"||i==="ochre"?2:i==="black"?1:0;r.metalness=1,r.roughness=1,r.aoMapIntensity=.78,r.normalMap&&(r.normalMap.anisotropy=4,r.normalScale.set(1.05,1.05)),i==="cyan"&&r.emissive.setHex(1489663).multiplyScalar(2.45),r.customProgramCacheKey=()=>"brushed-4",r.onBeforeCompile=c=>{let p=o.userData.serial;c.uniforms.axle={value:u?new k(...f,s):new k(0,0,0,0)},c.uniforms.surfaceKind={value:m},c.uniforms.code={value:se(t)},c.uniforms.label={value:p?new k(...p.at,p.axis):new k(0,0,0,-1)},c.uniforms.enamel={value:new j(a&&i==="red"?2330690:ue[i])},c.uniforms.patina={value:me()},c.vertexShader=`#ifndef USE_UV1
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
  `)}}var he=new Q(-1,1,1,-1,0,1),F=class extends ${constructor(){super(),this.setAttribute("position",new B([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new B([0,2,0,0,2,0],2))}},ge=new F,L=class{constructor(e){this._mesh=new x(ge,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,he)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};function Fe(o){let e=new X(1,1),t=new H(1,1,{depthTexture:e}),a=new _({colorWrite:!1}),r=new U,i={depthTex:{value:e},size:{value:r},planes:{value:new U},radius:{value:1},pixelScale:{value:1}},n=new L(new J({uniforms:i,depthTest:!1,depthWrite:!1,transparent:!0,blending:V,blendSrc:D,blendDst:G,blendSrcAlpha:D,blendDstAlpha:W,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
    const int count=${o?16:32};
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
   }`}));return(f,s,l,u,m)=>{f.getDrawingBufferSize(r),t.setSize(r.x,r.y),i.planes.value.set(l.near,l.far),i.pixelScale.value=2/(l.projectionMatrix.elements[5]*r.y),i.radius.value=u*.056;let c=l.layers.mask;l.layers.disable(1),s.overrideMaterial=a,m.castShadow=!1;try{f.setRenderTarget(t),f.render(s,l)}finally{f.setRenderTarget(null),l.layers.mask=c,s.overrideMaterial=null,m.castShadow=!0}f.render(s,l);let p=f.autoClear;f.autoClear=!1;try{n.render(f)}finally{f.autoClear=p}}}var oe=class extends Y{constructor(){super();let e=new Z;e.deleteAttribute("uv");let t=new E({side:K}),a=new E,r=new te(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let i=new x(e,t);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);let n=new x(e,a);n.position.set(-10.906,2.009,1.846),n.rotation.set(0,-.195,0),n.scale.set(2.328,7.905,4.651),this.add(n);let f=new x(e,a);f.position.set(-5.607,-.754,-.758),f.rotation.set(0,.994,0),f.scale.set(1.97,1.534,3.955),this.add(f);let s=new x(e,a);s.position.set(6.167,.857,7.803),s.rotation.set(0,.561,0),s.scale.set(3.927,6.285,3.687),this.add(s);let l=new x(e,a);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);let u=new x(e,a);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);let m=new x(e,a);m.position.set(-2.193,-.369,-5.547),m.rotation.set(0,.516,0),m.scale.set(3.875,3.487,2.986),this.add(m);let c=new x(e,z(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let p=new x(e,z(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);let d=new x(e,z(17));d.position.set(14.904,12.198,-1.832),d.scale.set(.15,4.265,6.331),this.add(d);let g=new x(e,z(43));g.position.set(-.462,8.89,14.52),g.scale.set(4.38,5.441,.088),this.add(g);let v=new x(e,z(20));v.position.set(3.235,11.486,-12.541),v.scale.set(2.5,2,.1),this.add(v);let h=new x(e,z(100));h.position.set(0,20,0),h.scale.set(1,.1,1),this.add(h)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function z(o){let e=new _;return e.color.setScalar(o),e}var A=new Map,q=new WeakMap,R={premultiplyAlpha:"none",colorSpaceConversion:"none"},N=!1,ie=!1;function ne(o,e){o.addHandler(/\.webp$/i,{isImageBitmapLoader:!0,load(t,a,r,i){let n=e.get(t);if(!n){i(Error("Missing skin "+t));return}let f=A.get(t);f||(f={blob:n,textures:new Set},f.small=createImageBitmap(n,{...R,resizeWidth:256,resizeQuality:"low"}).catch(()=>createImageBitmap(n,R)).then(s=>(f.bitmap=s,q.set(s,f),s)),A.set(t,f)),f.small.then(a,i)}})}function ce(o){o.traverse(e=>{if(e.isMesh)for(let t of Object.values(e.material)){if(!t?.isTexture)continue;let a=q.get(t.image);a&&(a.source?t.source=a.source:a.source=t.source,a.textures.add(t))}})}async function Oe(o,e){let t=new Set,a=performance.now();for(let r of A.values())for(let i of r.textures)if(!t.has(i.source)&&(t.add(i.source),o.initTexture(i),performance.now()-a>8)){if(await new Promise(n=>requestAnimationFrame(n)),e())return;a=performance.now()}performance.mark("du.upload",{detail:{sources:t.size}})}async function He(){if(ie)return;ie=!0;let o=0,e=0;for(let t of A.values())if(t.textures.size){if(await new Promise(a=>requestAnimationFrame(a)),N)return;try{let a=await createImageBitmap(t.blob,R);if(N){a.close();return}for(let r of t.textures)r.dispose();t.source.data=a;for(let r of t.textures)r.needsUpdate=!0;t.bitmap.close(),t.bitmap=a,t.small=Promise.resolve(a),q.set(a,t),t.blob=null,o++}catch{e++}}performance.mark("du.skins",{detail:{count:o,errors:e,total:A.size}})}globalThis.addEventListener?.("pagehide",o=>{if(!o.persisted){N=!0;for(let e of A.values())e.bitmap?.close();A.clear()}});async function le(o,e,t,a,r=!1){let i;try{i=await caches.open("du-skins-33")}catch{}if(!i)return new S().parseAsync(o,e);let n=new DataView(o).getUint32(12,!0),f=JSON.parse(new TextDecoder().decode(new Uint8Array(o,20,n))),s=[...new Set((f.images||[]).map(c=>c.uri).filter(Boolean))],l=e+t+".textures";if(!s.length)return new S().parseAsync(o,e);let u=new Map,m=new Map;try{let c=await i.match(l).then(h=>h?.blob()),p;if(c){if(p=new Uint32Array(await c.slice(0,s.length*4).arrayBuffer()),p.reduce((h,w)=>h+w,4*s.length)!==c.size)throw Error("Incomplete texture cache")}else{let h=await Promise.all(s.map(async w=>{let y=await fetch(e+w,{signal:a,cache:"force-cache"});if(!y.ok)throw Error(w);return y.blob()}));p=Uint32Array.from(h,w=>w.size),c=new Blob([p,...h]),c.size<16e6&&i.put(l,new Response(c)).then(async()=>{let w=await i.keys();for(let y of w.slice(0,Math.max(0,w.length-9)))await i.delete(y)}).catch(()=>{})}a?.throwIfAborted();let d=4*s.length;s.forEach((h,w)=>{let y=c.slice(d,d+p[w],"image/webp");r?m.set(e+h,y):u.set(e+h,URL.createObjectURL(y)),d+=p[w]});let g=new ee;g.setURLModifier(h=>u.get(h)||h),r&&ne(g,m);let v=await new S(g).parseAsync(o,e);return r&&ce(v.scene),v}catch{return a?.throwIfAborted(),await i.delete(l).catch(()=>{}),new S().parseAsync(o,e)}finally{u.forEach(c=>URL.revokeObjectURL(c))}}var fe="fleet/foundry/",xe="fleet/packed/",pe;async function ve(o,e,t,a,r=!1){let[i,n,f]=e,s;try{s=await caches.open("du-fleet-v1")}catch{}try{let l=await s?.match(o);if(a?.throwIfAborted(),r&&(l||!s))return;if(!l&&(l=await fetch(o,{signal:a,priority:r?"low":"high"}),!l.ok))throw Error("HTTP "+l.status);let u=0,m=l.url&&s?[]:null,c=l.body.pipeThrough(new TransformStream({transform(d,g){if(u+=d.byteLength,u>n)throw Error("Oversize "+i);m?.push(d),t(d.byteLength,n),g.enqueue(d)}})),p=null;if(r?await c.pipeTo(new WritableStream):p=await new Response(c.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),u!==n)throw Error("Incomplete "+i);if(a?.throwIfAborted(),p&&p.byteLength!==f)throw Error("Wrong size "+i);return p&&ae(new Uint8Array(p),!0),m&&s.put(o,new Response(new Blob(m))).then(async()=>{let d=await s.keys();for(let g of d.slice(0,Math.max(0,d.length-9)))await s.delete(g)}).catch(()=>{}),p}catch(l){a?.throwIfAborted();try{await s?.delete(o)}catch{}throw l}}async function we(o){return pe??=b,(await pe)?.[o]}async function ot(o,e=()=>{},t,a=!1){let r=new S;if(globalThis.DecompressionStream)try{let n=await we(o);if(t?.throwIfAborted(),n){let f=await ve(xe+n[0],n,e,t);return t?.throwIfAborted(),(await le(f,fe,n[0],t,a)).scene}}catch(n){t?.throwIfAborted(),console.warn("Using original model",o,n)}t?.throwIfAborted();let{mesh:i}=await import("./mesh-KEDIA65B.js");return(await i(fe+o,e,t)).scene}export{_e as a,de as b,Fe as c,oe as d,Oe as e,He as f,ot as g};
