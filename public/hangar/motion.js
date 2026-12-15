window.terraRig = function(T,g,i) {
 const nodes=g.children.slice(), {sin,cos,PI}=Math, V=T.Vector3;
 const body=new T.Group(); g.add(body);
 for(const part of nodes) body.add(part);
 if(i<2){
  const count=i?6:4, wheels=[];
  for(let j=0;j<count;j++){
   const tire=nodes[4+j], box=new T.Box3().setFromObject(tire), hub=new T.Group();
   box.getCenter(hub.position); g.add(hub);
   const first=(i?[130,67]:[88,46])[+(j>=count/2)]+j%(count/2);
   for(const part of [tire,nodes[first],nodes[first+count/2]]){
    hub.add(part);part.position.sub(hub.position);
   }
   wheels.push([hub,(box.max.y-box.min.y)/2]);
  }
  return t=>{
   for(const [hub,r] of wheels)hub.rotation.x=(i?4.1:6.7)*t/r;
   body.position.y=.047*sin(t*5)+.018*sin(t*11);
   body.rotation.set(.012*sin(t*4),0,.009*sin(t*3));
  }
 }
 if(i===3)return t=>{
  body.position.set(.23*sin(t*1.1),.32*sin(t*2.2),.19*sin(t*1.5));
  body.rotation.set(.041*sin(t*1.5),.09*sin(t*.8),.073*sin(t*1.1));
 };
 // Bind the mirrored panels to independent legs in the original GLB coordinate space.
 const quad=i===4,legs=[],bones=[new T.Bone()];
 for(const z of quad?[-1,1]:[1])for(const x of [-1,1]){
  const h=quad?new V(x,3.02,z):new V(x*1.78,4.94,-.44);
  const k=quad?new V(3.48*x,2.95,3.71*z):new V(x*1.78,2.86,.23);
  const a=quad?new V(4.5*x,.46,4.8*z):new V(x*1.78,.78,.23);
  const parts=[new T.Bone(),new T.Bone(),new T.Bone()];
  bones.push(...parts);
  legs.push({h,k,a,parts,phase:x*z<0?PI:0});
 }
 const skeleton=new T.Skeleton(bones);
 // Independent bone matrices are expressed relative to the resting pose.
 bones.forEach(b=>b.matrixAutoUpdate=false);
 nodes.forEach((m,n)=>{
  if(quad?!(n<=8||n>=71):!(n>=46&&n<=98))return;
  const geo=m.geometry,p=geo.attributes.position;
  const ids=new Uint16Array(p.count*4),weights=new Float32Array(ids.length);
  for(let j=0;j<p.count;j++){
   const x=p.getX(j),y=p.getY(j),z=p.getZ(j),r=Math.hypot(x,z);
   const start=1+3*((x>0?1:0)+(quad&&z>0?2:0));
   let v;
   if(quad) v=n>=71?1:r<1.7?0:y<.58?3:r<4.4&&y>2.25?1:2;
   else v=n>=76?3:n>=62&&n!==73&&n!==74?2:1;
   ids[j*4]=v?start+v-1:0;weights[j*4]=1;
   if(quad&&n<9&&v){
    const u=T.MathUtils.smoothstep(r,1.7,2.45);
    const w=T.MathUtils.smoothstep(r,4.12,5.45);
    const f=1-T.MathUtils.smoothstep(y,.38,.9);
    ids.set([0,start,start+1,start+2],j*4);
    weights.set([1-u,u*(1-w)*(1-f),u*w*(1-f),u*f],j*4);
   }
  }
  geo.setAttribute('skinIndex',new T.BufferAttribute(ids,4));
  geo.setAttribute('skinWeight',new T.BufferAttribute(weights,4));
  const skin=new T.SkinnedMesh(geo,m.material);
  skin.name=m.name;skin.frustumCulled=false;skin.bindMode='detached';
  skin.bind(skeleton,new T.Matrix4());body.remove(m);g.add(skin);
 });
 g.userData.release=()=>skeleton.dispose();
 function align(b,p,q,d,e){
  const rot=new T.Quaternion().setFromUnitVectors(q.clone().sub(p).normalize(),e.clone().sub(d).normalize());
  b.matrixWorld.makeRotationFromQuaternion(rot).setPosition(d.clone().sub(p.clone().applyQuaternion(rot)));
 }
 return t=>{
  if(t===null){body.position.set(0,0,0);bones.forEach(b=>b.matrixWorld.identity());return}const phase=t*(quad?3.75:3.14),sway=quad?0:.13*sin(phase);
  body.position.set(sway,-.105*sin(phase)**2,0);
  bones[0].matrixWorld.makeTranslation(...body.position);
  for(const {h,k,a,parts,phase:offset} of legs){
   const u=phase+offset,up=Math.max(0,sin(u))**2;
   const dest=a.clone().add(new V(0,up*(quad?.38:.32),-(quad?.59:.48)*cos(u)));
   const hip=h.clone().add(body.position),axis=dest.clone().sub(hip),len=axis.length();axis.normalize();
   const l=h.distanceToSquared(k),along=(l-k.distanceToSquared(a)+len*len)/(2*len);
   const bend=k.clone().sub(h);bend.addScaledVector(axis,-bend.dot(axis)).normalize();
   const knee=hip.clone().addScaledVector(axis,along).addScaledVector(bend,Math.sqrt(Math.max(0,l-along*along)));
   align(parts[0],h,k,hip,knee);align(parts[1],k,a,knee,dest);
   parts[2].matrixWorld.makeTranslation(...dest.sub(a));
  }
 };
}

