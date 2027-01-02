const params=new URLSearchParams(location.search)
const vehicle=params.get('vehicle')
if(!params.has('deploy')&&vehicle!==null){
 const valid=/^(?:[0-9]|[1-4][0-9])$/.test(vehicle)
 location.replace(valid?'/?equip='+vehicle+'#home':'/#home')
}else{
const entry=document.getElementById('entry')
import(entry.dataset.game).catch(error=>{
 console.error(error)
 const status=document.getElementById('phase')
 if(!status)return
 status.textContent='Не удалось загрузить игру'
 document.getElementById('pct').hidden=true
 document.getElementById('track').hidden=true
 const retry=document.getElementById('retry')
 retry.hidden=false
 retry.onclick=()=>location.reload()
})

}
