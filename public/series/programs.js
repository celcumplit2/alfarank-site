
(() => {
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 for(const scene of document.querySelectorAll('[data-scene]')){
  const states=JSON.parse(scene.querySelector('[data-states]').textContent);
  const buttons=[...scene.querySelectorAll('[data-state]')];
  const range=scene.querySelector('[data-cad-turn]');
  const model=scene.querySelector('.cad-model');
  const edit=scene.querySelector('[data-slide-title]');
  const practice=scene.querySelector('[data-practice]');
  let index=0, visible=false, manual=false, timer=0;
  function render(next){
   index=next;
   const [,meta,title,detail]=states[next];
   const visibleTitle=edit ? edit.value.trim()||title : title;
   scene.dataset.active=String(next);
   buttons.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===next)));
   scene.querySelector('.scene-meta').textContent=meta;
   scene.querySelector('.scene-name').textContent=visibleTitle;
   scene.querySelector('.scene-detail').textContent=detail;
   const vf=scene.querySelector('[data-vtitle]');
   if(vf)vf.textContent=visibleTitle;
   const mf=scene.querySelector('[data-vmeta]');
   if(mf)mf.textContent=meta;
   if(model){
    const angle=[-28,0,90][next];
    model.style.setProperty('--turn',angle+'deg');
    if(range)range.value=String(angle);
   }
   if(practice)practice.hidden=next!==3;
  }
  function schedule(){
   clearTimeout(timer);
   if(!visible||manual||document.hidden||reduced.matches||scene.matches(':hover,:focus-within'))return;
   timer=setTimeout(()=>{render((index+1)%states.length);schedule()},4500);
  }
  buttons.forEach((button,i)=>button.addEventListener('click',()=>{manual=true;render(i);schedule()}));
  if(edit)edit.addEventListener('input',()=>render(index));
  if(range)range.addEventListener('input',()=>model.style.setProperty('--turn',range.value+'deg'));
  const measure=scene.querySelector('[data-cad-measure]');
  if(measure)measure.addEventListener('change',()=>scene.toggleAttribute('data-measured',measure.checked));
  if(practice)practice.addEventListener('click',event=>{
   const choice=event.target.closest('[data-answer]');
   if(choice)practice.querySelector('[data-practice-feedback]').textContent=choice.dataset.answer==='true'
    ? 'Верно: The images load too slowly.' : 'Попробуйте ещё раз. После images нужен глагол без -s.';
  });
  if(scene.dataset.auto==='true'&&'IntersectionObserver' in window){
   new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;schedule()},{threshold:.23}).observe(scene);
   for(const event of ['pointerenter','pointerleave','focusin','focusout']){
    scene.addEventListener(event,()=>{if(event==='focusout')setTimeout(schedule,0);else schedule()});
   }
   document.addEventListener('visibilitychange',schedule);
   reduced.addEventListener('change',schedule);
  }
 }
 for(const compare of document.querySelectorAll('.program-compare')){
  const answers=JSON.parse(compare.querySelector('[data-comparison-answers]').textContent);
  const controls=[...compare.querySelectorAll('[data-criterion]')];
  const panels=[...compare.querySelectorAll('[data-tool]')];
  compare.querySelector('[data-comparison]').hidden=false;
  compare.querySelector('.fallback-comparison').hidden=true;
  controls.forEach((control,index)=>control.addEventListener('click',()=>{
   controls.forEach((option,i)=>option.setAttribute('aria-pressed',String(i===index)));
   panels.forEach((panel,i)=>{panel.querySelector('p').textContent=answers[i][index]});
  }));
 }

 for(const play of document.querySelectorAll('[data-play-clip]')){
  play.addEventListener('click',()=>{
   const frame=document.createElement('iframe');
   frame.src='https://customer-4ydj3zaijekq4k6j.cloudflarestream.com/'+play.dataset.video+'/iframe?autoplay=true&muted=true&controls=true';
   frame.allow='accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture; fullscreen';
   frame.allowFullscreen=true;
   frame.title=play.getAttribute('aria-label');
   play.replaceWith(frame);
   frame.focus();
  });
 }
 const fields=document.querySelector('.program-request form');
 const intents=[...document.querySelectorAll('[data-intent]')];
 for(const intent of intents)intent.addEventListener('click',()=>{
  const title=intent.querySelector('strong').textContent;
  intents.forEach(item=>item.setAttribute('aria-pressed',String(item===intent)));
  fields.elements.project_type.value=intent.dataset.intent;
  fields.elements.business_problem.value=title;
  fields.elements.desired_result.value=title;
  fields.elements.contact_details.placeholder=intent.dataset.hint;
  fields.querySelector('[type=submit]').firstChild.textContent=title+' ';
 });
})();
