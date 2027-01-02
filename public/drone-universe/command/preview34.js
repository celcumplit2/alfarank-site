
function startup(){
 const form=document.getElementById('startup')
 if(!form)return
 form.onsubmit=e=>{e.preventDefault();location.reload()}
 const retry=()=>{
  if(!form.isConnected)return
  form.classList.add('delayed')
  form.querySelector('p').textContent='База ещё не открылась. Проверьте соединение или повторите загрузку.'
 }
 const entry=document.querySelector('script[src*="command/ui.js"]')
 entry?.addEventListener('error',retry,{once:true})
 setTimeout(retry,12000)
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',startup,{once:true})
else startup()
try{if(['#home','#mod'].includes(location.hash)){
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
}catch{}
