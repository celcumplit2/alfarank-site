(() => {
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const opening=document.querySelector('[data-bella-opening]');
 const stage=opening.querySelector('.product-hero-scene');
 const hero=opening.querySelector('[data-bella-hero-demo]');
 const heroButtons=[...hero.querySelectorAll('[data-hero-stage]')];
 const heroTexts=['Текст, график и калькулятор готовы к сборке.','Три блока заняли свои места в строке лендинга.','Те же блоки встали друг под другом на узком экране.'];

 function controlledSequence({container,controls,total,interval,render}){
  let active=0,visible=false,manual=false,timer=0;
  function clear(){if(timer){clearTimeout(timer);timer=0}}
  function schedule(){
   clear();
   if(!visible||manual||reduce.matches||document.hidden||controls.matches(':hover,:focus-within'))return;
   timer=setTimeout(()=>{active=(active+1)%total;render(active);schedule()},interval);
  }
  function choose(index){active=index;manual=true;clear();render(index)}
  controls.addEventListener('pointerenter',clear);
  controls.addEventListener('pointerleave',schedule);
  controls.addEventListener('focusin',clear);
  controls.addEventListener('focusout',()=>setTimeout(schedule,0));
  document.addEventListener('visibilitychange',schedule);
  reduce.addEventListener('change',schedule);
  if('IntersectionObserver' in window){
   new IntersectionObserver(entries=>{
    visible=entries.at(-1).intersectionRatio>=.24;
    schedule();
   },{threshold:.24}).observe(container);
  }
  render(0);
  return choose;
 }

 stage.append(hero);
 hero.hidden=false;
 const chooseHero=controlledSequence({
  container:stage,controls:hero.querySelector('.bella-hero-tabs'),total:3,interval:3850,
  render(index){
   opening.dataset.hero=String(index);
   heroButtons.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)));
   hero.querySelector('[data-hero-caption]').textContent=heroTexts[index];
  }
 });
 heroButtons.forEach((button,i)=>button.addEventListener('click',()=>chooseHero(i)));

 const price={sofa:850,chair:450,mattress:620};
 const travel=240;
 const formatter=new Intl.NumberFormat('ru-MD');
 const money=value=>formatter.format(value).replace(/\u00a0/g,' ')+' MDL';
 const kind=document.querySelector('#bella-kind'),quantity=document.querySelector('#bella-count'),rushToggle=document.querySelector('#bella-rush');
 const setText=(selector,value)=>{document.querySelector(selector).textContent=value};
 function updateQuote(){
  const count=Math.max(1,Math.min(6,Number(quantity.value)||1));
  const service=(price[kind.value]||price.sofa)*count;
  const rush=rushToggle.checked?Math.round(service*.25):0;
  const total=service+travel+rush;
  setText('#bella-count-value',String(count));
  setText('#bella-total',money(total));
  setText('#bella-service-cost',money(service));
  setText('#bella-trip-cost',money(travel));
  setText('#bella-rush-cost',money(rush));
  setText('[data-demo-total]',money(total));
  setText('.bella-hero-module.quote strong',money(total));
  setText('.bella-hero-module.quote small',count+' шт.');
  document.querySelector('#bella-rush-row').hidden=!rush;
  const values=[['service',service],['trip',travel],['rush',rush]];
  values.forEach(([key,value])=>{
   const part=document.querySelector('#bella-rail-'+key);
   part.style.setProperty('--part',String(value/total));
   part.hidden=!value;
  });
 }
 document.querySelector('#bella-calculator').addEventListener('submit',event=>event.preventDefault());
 kind.addEventListener('change',updateQuote);
 quantity.addEventListener('input',updateQuote);
 rushToggle.addEventListener('change',updateQuote);
 updateQuote();

 const workshop=document.querySelector('[data-workshop]');
 const workButtons=[...workshop.querySelectorAll('[data-work-step]')];
 const panels=[...workshop.querySelectorAll('[data-work-panel]')];
 const control=workshop.querySelector('.bella-work-controls');
 const release=workshop.querySelector('.bella-release');
 const chooseWork=controlledSequence({
  container:workshop,controls:control,total:4,interval:5100,
  render(index){
   workshop.dataset.workshopStep=String(index);
   workButtons.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)));
   panels.forEach((panel,i)=>{panel.hidden=i!==index});
   release.hidden=index!==3;
  }
 });
 workButtons.forEach((button,i)=>button.addEventListener('click',()=>chooseWork(i)));
 document.querySelectorAll('[data-jump-work]').forEach(anchor=>anchor.addEventListener('click',()=>chooseWork(Number(anchor.dataset.jumpWork))));
 const styleText=['Выберите готовую основу. Редактор применит её оформление к собранным блокам.','Укажите страницу сайта как ориентир. В этом примере применяем подготовленный цвет и оформление услуги.','Настройте цвета и оформление блоков сами. В примере виден вариант с тёплым акцентом.'];
 function bindChoice(selector,attribute,apply){
  const choices=[...workshop.querySelectorAll(selector)];
  choices.forEach(button=>button.addEventListener('click',()=>{
   choices.forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
   apply(button.dataset[attribute]);
  }));
 }
 bindChoice('[data-style-option]','styleOption',value=>{
  workshop.dataset.styleMode=value;
  workshop.querySelector('[data-style-copy]').textContent=styleText[Number(value)];
 });
 bindChoice('[data-preview-option]','previewOption',value=>{
  workshop.dataset.previewWidth=value;
  workshop.querySelector('[data-preview-copy]').textContent=value==='mobile'?'При 390 px текст, график и расчёт встают друг под другом.':'На компьютере смысловые блоки остаются в одной строке.';
 });
 bindChoice('[data-release-option]','releaseOption',value=>{
  release.dataset.ship=value;
  const viaSite=value==='site';
  setText('[data-release-title]',viaSite?'Собранная страница':'HTML и ресурсы');
  setText('[data-release-target]',viaSite?'Папка подключённого сайта':'Файл или ZIP для размещения');
  setText('[data-release-copy]',viaSite?'В рабочем редакторе есть команда «Разместить в папке сайта». Путь и доступ задаются для выбранного сайта.':'Сохраните HTML или ZIP с ресурсами и передайте пакет на размещение.');
 });

 const comparisons=JSON.parse(document.querySelector('#bella-compare-data').textContent);
 const compareButtons=[...document.querySelectorAll('[data-compare]')];
 const answers=[...document.querySelectorAll('.bella-compare-stage article p')];
 compareButtons.forEach(button=>button.addEventListener('click',()=>{
  compareButtons.forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
  comparisons[Number(button.dataset.compare)].forEach((text,i)=>{
   answers[i].textContent=text;
   if(!reduce.matches&&answers[i].animate)answers[i].animate([{opacity:.25,transform:'translateY(5px)'},{opacity:1,transform:'translateY(0)'}],{duration:210+i*35,easing:'ease-out'});
  });
 }));

 const intentButtons=[...document.querySelectorAll('[data-intent]')];
 const form=document.querySelector('#contact form');
 const details={
  editor:{label:'Попробовать редактор',problem:'Доступ к редактору Bella Desktop',result:'Оценить редактор на страницах команды',output:'Редактор Bella Desktop',placeholder:'Какие страницы вы обычно собираете?'},
  build:{label:'Заказать страницу или калькулятор',problem:'Заказ страницы с расчётом',result:'Готовая страница услуги или интерактивный калькулятор',output:'Лендинг или калькулятор',placeholder:'Что должен считать калькулятор и где будет работать страница?'}
 };
 function setIntent(key){
  const item=details[key];
  if(!item)return;
  intentButtons.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.intent===key)));
  form.elements.namedItem('project_type').value=item.label;
  form.elements.namedItem('business_problem').value=item.problem;
  form.elements.namedItem('desired_result').value=item.result;
  form.elements.namedItem('desired_output').value=item.output;
  form.elements.namedItem('contact_details').placeholder=item.placeholder;
  const submit=form.querySelector('button[type="submit"]');
  submit.textContent=item.label+' ↗';
 }
 intentButtons.forEach(button=>button.addEventListener('click',()=>setIntent(button.dataset.intent)));
 document.querySelectorAll('[data-intent-choice]').forEach(link=>link.addEventListener('click',()=>setIntent(link.dataset.intentChoice)));
 setIntent('editor');
})();
