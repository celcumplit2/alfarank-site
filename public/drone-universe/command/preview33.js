
if(['#home','#mod'].includes(location.hash)){
 const id=Number(sessionStorage.getItem('baseUnit')??1),tier=1+Math.floor(id/5)
 const link=document.createElement('link')
 link.rel='preload';link.as='image';link.fetchPriority='high'
 link.href='fleet/'+(tier>1?'tier'+tier+'/':'')+'pick'+id%5+'.webp'
 document.head.append(link)
 if(Number.isInteger(id)&&id>=0&&id<50&&window.DecompressionStream){
  const low=document.createElement('link')
  low.rel='preload';low.as='fetch';low.crossOrigin='anonymous'
  low.href='fleet/preview33/'+['scout','shooter','defender','support','siege'][id%5]+tier+'.glb.bin'
  document.head.append(low)
 }
}
