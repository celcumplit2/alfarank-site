(() => {
 const section=document.querySelector('#comparison');
 const table=section.querySelector('.table-wrap');
 const data=[...table.querySelectorAll('tbody tr')].map(row=>{
  const [label,...answers]=[...row.cells].map(cell=>cell.textContent.trim());
  return {label,answers};
 });
 const names=[...table.querySelectorAll('thead th')].slice(1).map(cell=>cell.textContent.trim());
 const stage=document.createElement('div');
 stage.className='compare-stage';stage.hidden=true;
 const controls=document.createElement('div');
 controls.className='compare-dial';controls.setAttribute('role','group');controls.setAttribute('aria-label','Критерий сравнения');
 const panels=document.createElement('div');panels.className='compare-faces';
 panels.setAttribute('aria-live','polite');panels.setAttribute('aria-atomic','true');
 stage.append(controls,panels);
 const labels=['Что подаём на вход','Что получаем','Что сделать до выпуска'];
 const buttons=labels.map(label=>{
  const button=document.createElement('button');button.type='button';button.textContent=label;controls.append(button);return button;
 });
 const answers=names.map(name=>{
  const article=document.createElement('article');article.className='compare-panel';
  const title=document.createElement('h3');title.textContent=name;
  const copy=document.createElement('p');
  article.append(title,copy);panels.append(article);return copy;
 });
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 let index=-1;
 function show(selected){
  if(index===selected)return;
  const animate=index!==-1&&!reduce.matches;
  index=selected;
  buttons.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===selected)));
  panels.setAttribute('aria-label',data[selected].label);
  answers.forEach((answer,i)=>{
   answer.textContent=data[selected].answers[i];
   if(animate&&answer.animate)answer.animate([{opacity:.15,transform:'translateY(6px)'},{opacity:1,transform:'translateY(0)'}],{duration:220+35*i,easing:'ease-out'});
  });
 }
 buttons.forEach((button,i)=>button.addEventListener('click',()=>show(i)));
 table.before(stage);show(1);stage.hidden=false;table.hidden=true;
})();