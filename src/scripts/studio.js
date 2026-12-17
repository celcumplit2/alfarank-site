export async function mount(root) {
  const canvas = root.querySelector("canvas");
  const panel = root.querySelector("[data-view]");
  const labels = JSON.parse(root.dataset.labels);
  const status = root.querySelector("output");
  let kind=Number(root.dataset.initial),variant=0, corner=false, yaw, elevation, span, height;
  const tabs=[...root.querySelectorAll("[data-kind]")], options=[...root.querySelectorAll("[data-variant]")];
  const extra=root.querySelector("[data-extra]");
  let loaded=false;
  function select(reset=false) {
    tabs.forEach((el,i)=>el.setAttribute("aria-pressed",String(i===kind)));
    options.forEach((el,i)=>{
      el.textContent=labels[kind][i];
      el.setAttribute("aria-pressed",String(i===variant));
    });
    extra.hidden=kind!==0;
    extra.setAttribute("aria-pressed",String(corner));
    status.textContent=labels[kind][variant+3]+(kind===0 && corner?" · "+extra.textContent:"");
    root.dataset.studioScene=String(kind);
    if(loaded) rebuild(reset);
  }
  options.forEach((el,i)=>el.onclick=()=>{variant=i;select()});
  tabs.forEach((el,i)=>el.onclick=()=>{kind=i;variant=0;corner=false;select(true)});
  extra.onclick=()=>{corner=!corner;select()};
  select();
  const [T,{RoundedBoxGeometry}]=await Promise.all([import("three"),import("three/addons/geometries/RoundedBoxGeometry.js")]);
  const renderer = new T.WebGLRenderer({canvas, antialias:true, alpha:true});
  renderer.setPixelRatio(Math.min(devicePixelRatio,2));
  renderer.shadowMap.enabled=true;
  renderer.shadowMap.type=T.PCFSoftShadowMap;
  const scene=new T.Scene(), camera=new T.OrthographicCamera(-4,4,3,-3,.1,70);
  const model=new T.Group();
  scene.add(model,new T.HemisphereLight(0xffffff,0xb3c9e3,1.85));
  const sun=new T.DirectionalLight(0xfff3df,2.15);
  sun.position.set(4,9,5);
  sun.castShadow=true;
  sun.shadow.mapSize.set(1024,1024);
  Object.assign(sun.shadow.camera,{left:-6,right:6,top:6,bottom:-6,near:.1,far:25});
  sun.shadow.normalBias=.012;
  scene.add(sun);
  const plane=new T.Mesh(new T.PlaneGeometry(30,30),new T.ShadowMaterial({opacity:.19,color:0x183451}));
  plane.rotation.x=-Math.PI/2;
  plane.receiveShadow=true;
  scene.add(plane);
  const navy=0x183250, snow=0xf9faf6, amber=0xffa51f, blue=0x2356bd, metal=0x92aabb;
  const colors=[0x087d80,0xd56035,0x3d57bc];

  function mesh(geometry,color,x,y,z) {
    const obj=new T.Mesh(geometry,new T.MeshStandardMaterial({color,roughness:.78}));
    obj.position.set(x,y,z);
    obj.castShadow=obj.receiveShadow=true;
    model.add(obj);
    return obj;
  }
  const box=(x,y,z,w,h,d,c,r=0)=>mesh(r?new RoundedBoxGeometry(w,h,d,3,r):new T.BoxGeometry(w,h,d),c,x,y,z);
  const cylinder=(x,y,z,r,h,c)=>mesh(new T.CylinderGeometry(r,r,h,48),c,x,y,z);
  function sofa(){
    const c=colors[variant];
    for(const x of [-2.38,2.38]) for(const z of [-.87,.83]) cylinder(x,.18,z,.085,.36,0x583725);
    box(0,.34,0,5.24,.16,2.05,0x774a2e,.05);
    box(0,.59,0,5.55,.44,2.23,c,.14);
    box(0,1.17,-.86,5.4,1.36,.46,c,.21);
    for(const x of [-2.52,2.52])box(x,1,.03,.57,1.22,2.25,c,.21);
    for(let i=-1;i<=1;i++){
      const ext=corner && i===1;
      if(ext) {
        box(1.48,.58,1.64,1.49,.44,1.54,c,.13);
        for(const x of [.94,2.05])cylinder(x,.2,2.15,.079,.4,0x583725);
      }
      box(i*1.49,.98,ext?.9:.26,1.475,.49,ext?3.14:1.86,c,.17);
      const back=box(i*1.49,1.69,-.43,1.49,1.32,.55,c,.23);
      back.rotation.x=-.19;
      for(const dx of [-.28,.28]) {
        const button=cylinder(i*1.49+dx,1.71,-.146,.042,.024,c);
        button.rotation.x=1.38;
      }
    }
    for(const side of [-1,1]){
      const pillow=box(1.79*side,1.62,.26,.82,.82,.36,side===1?0xffb449:0xf6ead4,.175);
      pillow.rotation.set(-.31,side*-.42,side*-.23);
    }
  }
  function tree(x,z){
    cylinder(x,.42,z,.045,.66,0x8a5936);
    mesh(new T.IcosahedronGeometry(.28,1),0x379574,x,.88,z).scale.y=1.65;
  }
  function building(){
    box(0,.1,0,5.4,.24,4.1,0xc7d8d6,.1);
    box(0,.24,0,4,.2,2.64,navy);
    for(let i=0;i<5;i++){
      const y=.65+.63*i, active=i===variant+1;
      box(0,y,0,3.7,.56,2.25,active?amber:0x466886);
      box(0,y+.29,0,4,.102,2.56,snow,.032);
      for(const x of [-1.75,-.95,-.15,.65,1.7])box(x,y,1.15,.083,.55,.13,snow);
      for(const z of [-1,-.35,.35,1])box(1.86,y,z,.11,.54,.09,snow);
      box(.89,y-.1,1.32,1.9,.19,.1,active?amber:0x91b2c3);
      box(.89,y-.26,1.32,2,.08,.49,snow);
    }
    box(-.56,1.96,1.22,.67,3.24,.17,0xc37844);
    for(let i=0;i<5;i++)box(-.8+i*.13,1.95,1.32,.045,3.26,.05,0xf3bb79);
    box(-.6,3.78,-.32,1.15,.41,1.11,0xc8d5dc);
    for(const x of [-2.32,2.32])for(const z of [-1.5,.2,1.47])tree(x,z);
  }
  function mechanism(){
    const gap=[.03,.41,.8][variant];
    const wheel=(i,r,len,c)=>{
      const part=cylinder(0,0,0,r,len,c);
      part.position.set(i*(.45+gap),1.41,0);
      part.rotation.z=Math.PI/2;
      part.material.metalness=.26;
      part.material.roughness=.35;
      return part.position.x;
    };
    const left=wheel(-2,1.03,.32,blue);
    wheel(-1,.84,.18,metal);
    const center=wheel(0,.85,.48,navy);
    const right=wheel(1,.92,.24,amber);
    wheel(2,.65,.32,blue);
    cylinder(0,1.41,0,.18,5.83,metal).rotation.z=Math.PI/2;
    for(let i=0;i<16;i++){
      const a=i*Math.PI/8, y=Math.sin(a), z=Math.cos(a);
      box(center,1.41+.94*y,.94*z,.45,.23,.25,navy,.03).rotation.x=-a;
      if(i%2===0)for(const x of [left,right])cylinder(x+.15,1.41+.72*y,.72*z,.067,.12,snow).rotation.z=Math.PI/2;
    }
  }
  function terminal(){
    box(0,.13,0,5.9,.26,4.3,0x8398ac,.1);
    box(0,.27,1.02,5.87,.03,1.52,0x36516b);
    for(let i=-3;i<=3;i++)box(.83*i,.3,1.56,.45,.02,.05,snow);
    const cargo=(x,y,z,c)=>{
      box(x,y,z,1.53,.68,.76,c,.04);
      for(let i=-5;i<=5;i++)box(x+i*.123,y,z+.389,.048,.59,.03,c);
    };
    cargo(-1.81,.62,-1.4,blue);cargo(0,.62,-1.4,0xe56637);cargo(1.81,.62,-1.4,0x148b83);
    for(const x of [-1.2,1.2]){
      for(const z of [-1.77,1.64])box(x,1.58,z,.15,2.6,.15,amber);
      box(x,2.91,0,.23,.24,3.8,amber);
    }
    box(0,2.96,-.07,2.44,.15,.21,navy);
    const z=[-1.36,.96,.96][variant], y=[1.32,1.95,1.05][variant];
    for(const x of [-.59,.59])box(x,(y+3.25)/2,z,.041,2.55-y,.041,navy);
    box(0,2.78,z,2.35,.19,.28,navy);
    cargo(0,y,z,0xffb72d);
    box(.37,.59,.96,2.54,.19,.77,navy);
    box(1.28,.99,.96,.69,.8,.8,snow,.09);
    box(1.34,1.13,.96,.6,.31,.825,navy,.05);
    for(const x of [-.63,.75,1.34])for(const dx of [-.38,.38])cylinder(x,.49,.96+dx,.21,.16,navy).rotation.x=Math.PI/2;
  }
  function draw(){
    const aspect=panel.clientWidth/panel.clientHeight;
    const w=Math.max(span,span*.74*aspect);
    Object.assign(camera,{left:-w/2,right:w/2,top:w/aspect/2,bottom:-w/aspect/2});
    camera.updateProjectionMatrix();
    camera.position.set(12*Math.sin(yaw)*Math.cos(elevation),height+12*Math.sin(elevation),12*Math.cos(yaw)*Math.cos(elevation));
    camera.lookAt(0,height,0);
    renderer.render(scene,camera);
  }
  function rebuild(reset=false){
    for(const o of model.children){o.geometry.dispose();o.material.dispose()}
    model.clear();
    if(reset){yaw=[.49,.59,.79,.55][kind];elevation=[.4,.4,.34,.54][kind]}
    span=[6.85,7.75,7.05,8][kind];
    height=[corner?.86:1.12,1.8,1.37,1.38][kind];
    [sofa,building,mechanism,terminal][kind]();
    draw();
  }
  canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId)};
  canvas.onpointermove=e=>{
    if(!canvas.hasPointerCapture(e.pointerId))return;
    yaw-=e.movementX*.012;
    elevation=T.MathUtils.clamp(elevation+e.movementY*.009,.08,1.23);
    draw();
  };
  canvas.onkeydown=e=>{
    if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(e.key))return;
    e.preventDefault();
    yaw+=(e.key==="ArrowLeft"?.19:e.key==="ArrowRight"?-.19:0);
    elevation=T.MathUtils.clamp(elevation+(e.key==="ArrowUp"?.1:e.key==="ArrowDown"?-.1:0),.08,1.23);
    draw();
  };
  root.querySelector("[data-reset-view]").onclick=()=>rebuild(true);
  new ResizeObserver(()=>{renderer.setSize(panel.clientWidth,panel.clientHeight,false);draw()}).observe(panel);
  rebuild(true);
  loaded=true;
  root.dataset.ready="true";
}
