/* Local-space light particles for the garage preview. No changes to GLB meshes. */
window.terraFX=function(T,renderer){
 const layer=new T.Group(),lamp=new T.PointLight(0xffffff,0,2);
 layer.add(lamp);
 const spec=[
  [1.9,.74,0x42deff,[[0,1.01,1.17,5],[.32,-1.01,1.17,5]]],
  [2.7,1.03,0xff822f,[[0,1.4,5.22,-2.37],[.32,-1.44,5.22,-2.37],[.64,1.12,4.56,-2.37],[.96,-1.16,4.56,-2.37]]],
  [2.35,1.08,0xff4530,[[0,2.77,6.61,3.84],[.47,-2.77,6.61,3.84]]],
  [2.85,1,0x25cfff,[[0,0,1.83,3.94]]],
  [3.55,1.66,0xff9236,[[0,.08,7.22,7.83]]]
 ];
 function particles(smoke){
  const geo=new T.BufferGeometry(),xyz=new T.BufferAttribute(new Float32Array(3072),3),
    style=new T.BufferAttribute(new Float32Array(3072),3);
  geo.setAttribute('position',xyz);geo.setAttribute('styleFX',style);
  const mat=new T.ShaderMaterial({transparent:true,depthWrite:false,
   blending:smoke?T.NormalBlending:T.AdditiveBlending,
   uniforms:{heightPx:{value:1},hue:{value:new T.Color()}},
   vertexShader:`
    attribute vec3 styleFX;
    uniform float heightPx;
    varying vec2 tint;
    void main(){
     vec4 p=modelViewMatrix*vec4(position,1.);
     gl_Position=projectionMatrix*p;
     gl_PointSize=clamp(heightPx*.5*projectionMatrix[1][1]*styleFX.x*length(modelViewMatrix[0].xyz)/max(.1,-p.z),1.,480.);
     tint=styleFX.yz;
    }`,
   fragmentShader:`
    uniform vec3 hue;
    varying vec2 tint;
    void main(){
     vec2 p=gl_PointCoord*2.-1.;
     float d=dot(p,p);
     float fade=max(0.,1.-d);
     vec3 rgb=mix(hue,vec3(1.),tint.y*exp(-3.*d));
     gl_FragColor=vec4(rgb,fade*fade*tint.x);
    }`});
  const points=new T.Points(geo,mat);points.frustumCulled=false;points.renderOrder=smoke?2:3;layer.add(points);
  let n=0;
  return {add(x,y,z,r,a,w=0){xyz.setXYZ(n,x,y,z);style.setXYZ(n++,r,a,w)},
   flush(c){mat.uniforms.hue.value.set(c).convertLinearToSRGB();mat.uniforms.heightPx.value=renderer.domElement.height;
    geo.setDrawRange(0,n);points.visible=n>0;xyz.needsUpdate=style.needsUpdate=true;n=0}};
 }
 const glow=particles(false),mist=particles(true);
 let clock=0;
 return {
  attach(body){body.add(layer);clock=0;layer.visible=false;lamp.intensity=0},
  detach(){layer.removeFromParent()},
  frame(i,dt,on){
   if(!on){layer.visible=false;lamp.intensity=clock=0;return}
   layer.visible=true;
   const [period,size,color,events]=spec[i],beam=i===3,heavy=i===4;
   const time=clock%period;clock+=dt;
   lamp.color.set(color);lamp.intensity=0;
   for(const [delay,x,y,z] of events){
    const t=time-delay;
    if(t<0||t>1.55)continue;
    const charge=heavy?.48:beam?.32:.08,age=t-charge;
    const power=age<0?(t/charge)**2*.46:Math.exp(-Math.max(0,age-(beam?.48:0))*(heavy?6:10));
    const light=power*size*size*3;
    if(light>lamp.intensity){lamp.intensity=light;lamp.position.set(x,y,z+.44)}
    const pulse=(.89+.11*Math.cos(43*t))*size;
    glow.add(x,y,z+.07,3.1*pulse,power*.51);
    glow.add(x,y,z+.11,1.06*pulse,power,1);
    glow.add(x,y,z+.15,.54*pulse,power*1.6,1);
    if(age<0){
     if(heavy||beam)for(let j=0;j<22;j++){
      const a=j*2.4+4*t,r=(-age/charge)*(1+j%5*.17);
      glow.add(x+r*Math.cos(a),y+r*Math.sin(a),z+r*.4,.12,.8*t/charge,1);
     }
     continue;
    }
    const head=age*(heavy?25:32),tail=beam?Math.max(0,age-.5)*32:Math.max(0,head-size*2.6);
    if(tail<15)for(let j=0;j<=130;j++){
     const u=j/130,d=tail+(Math.min(head,16)-tail)*u;
     const k=beam?.65:Math.sin(Math.PI*u);
     glow.add(x,y,z+d,.25*size,.32*k,1);
     if(j%3===0)glow.add(x,y,z+d,.68*size,.11*k);
    }
    for(let j=0;j<(heavy?43:19);j++){
     const a=2.4*j,l=.29+.037*(j%9),k=1-age/l;
     if(k<0)continue;
     const radius=size*(1-k*k)*(.34+(j%7)*.16);
     const dz=age*(1+j%6);
     for(let h=0;h<4;h++){
      const s=1-h*.04;
      glow.add(x+s*radius*Math.cos(a),y+s*radius*Math.sin(a)-age*age*1.6,z+s*dz,.068*size,k*(1-h*.19),.9);
     }
    }
    if(i!==0&&!beam)for(let j=0;j<21;j++){
     const u=age-j*.009;
     if(u<=0||u>1)continue;
     const a=j*2.4,rad=size*(.07+.45*u);
     mist.add(x+rad*Math.sin(a)+.22*u,y+u*(.78+j%4*.2)+rad*Math.cos(a),
       z+.14+u*(.4+j%7*.34),size*(.45+1.04*u),.16*Math.sin(Math.PI*u)**.6);
    }
   }
   glow.flush(color);mist.flush(0x96a4af);
  }
 };
};
