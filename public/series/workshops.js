(()=>{
for(const im of document.querySelectorAll('.clip-window img')){const show=()=>im.classList.toggle('loaded',im.naturalWidth>0);im.onload=show;show()}
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
function cycle(el,run,count,ms){
 let index=0,visible=false,manual=false,timer;
 function schedule(){clearTimeout(timer);if(visible&&!document.hidden&&!manual&&!reduce.matches&&!el.matches(':hover,:focus-within'))timer=setTimeout(()=>{index=(index+1)%count;run(index);schedule()},ms)}
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;el.classList.toggle('running',visible);schedule()}).observe(el);
 ['pointerleave','pointerenter','focusin','focusout'].forEach(k=>el.addEventListener(k,()=>setTimeout(schedule,0)));
 ['click','input'].forEach(k=>el.addEventListener(k,()=>{manual=true;schedule()}));
 document.addEventListener('visibilitychange',schedule);reduce.addEventListener('change',schedule)
}
const hero=document.querySelector('[data-instrument]');
cycle(hero,i=>hero.dataset.step=i,3,2600);
for(const group of document.querySelectorAll('.program-points,.route-list')){
 const cards=[...group.children],show=i=>cards.forEach((card,j)=>card.classList.toggle('lit',j===i));
 show(0);cycle(group,show,cards.length,3200);cards.forEach((el,i)=>{el.onpointerenter=()=>show(i);el.onfocusin=()=>show(i)})
}
const lab=document.querySelector('[data-lab]'),type=lab.dataset.lab;
const q=s=>lab.querySelector(s),a=s=>[...lab.querySelectorAll(s)],read=q('[data-read]'),out=q('[data-out]'),ex=q('[data-explain]'),width=q('[data-width]');
let current=0;
function render(i){
 current=i;lab.dataset.step=i;
 a('[data-choice]').forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
 a('[data-panel]').forEach((panel,j)=>panel.hidden=i!==j);
 if(type==='sales'){
 read.textContent=['Расписание · 10:20. Сведений о местах и тарифе нет.','Учебный тариф · 10:20 · 2 места · 95 € за пассажира.','Учебный тариф · 10:20 · свободных мест нет.'][i];
 out.textContent=['«Есть рейс в 10:20. Сейчас уточню цену и наличие.»','«На 10:20 есть два места по 95 евро. Проверим условия багажа?»','«На рейс в 10:20 билетов уже нет. Подобрать другое время?»'][i];
 ex.textContent=['По одному расписанию нельзя обещать билет.','Уточните условия тарифа до оформления.','Предложите выбор. Согласуйте другую дату с клиентом.'][i]
 }
 if(type==='furniture'){read.textContent=width.value+' мм';lab.style.setProperty('--w',width.value/1200);lab.style.setProperty('--turn',q('[data-turn]').value+'deg');out.textContent=['Проверьте пропорции закрытого фасада с разных сторон.','Слева полки, справа штанга. Нижний ящик идёт на всю ширину.','Боковины, полки и верх разнесены для осмотра. Для распила нужны точные размеры, толщина плиты и припуски.'][i]}
 if(type==='graphics'){out.textContent=['Три шага до приёмки','Разово или по графику?','Из чего складывается цена'][i];ex.textContent=['Действия идут друг за другом. Нумерация ведёт читателя до проверки результата.','Поставим варианты рядом, чтобы сравнить повод для заказа и расписание.','Круговая диаграмма показывает вклад каждой статьи в общую сумму.'][i]}
 if(type==='qa'){
 const w=+width.value,lost=i?0:Math.max(0,448-w);
 read.textContent=w+' px';lab.style.setProperty('--pixels',w);lab.style.setProperty('--viewport',w/600*100+'%');
 out.textContent=lost?'За краем '+lost+' px':'Кнопка видна целиком';
 ex.textContent=i?'Кнопку привязали к правому краю с отступом 16 px. Повторите проверку на ширине 320 px.':lost?'Правый край кнопки находится на отметке 448 px. На узком экране часть действия теряется.':'Уменьшите ширину ниже 448 px, чтобы воспроизвести ошибку.'
 }
 if(type==='video'){const s=JSON.parse(lab.dataset.story)[i];lab.style.setProperty('--at',i*25+'%');out.textContent=s[0];read.textContent=s[2];ex.textContent=s[3]}
 if(type==='ads'){const m=+width.value;read.textContent=m+' €';const values=[i*m-120,m-80];a('.profit>div').forEach((el,j)=>{const v=values[j];el.querySelector('b').textContent=(v>0?'+':'')+v+' €';const bar=el.querySelector('i');bar.style.width=Math.abs(v)/360*100+'%';bar.style.left=(50+Math.min(v,0)/360*100)+'%';bar.style.background=v<0?'#ffab6d':'#54edda'});out.textContent='Маржа подтверждённых заказов за вычетом рекламы. '+(m<=80?'Ни один запрос пока не дал положительного остатка.':i&&m>120?'Оба запроса покрыли расходы. У второго остаток выше на 40 €.':'Только второй запрос покрыл расходы на рекламу.')}
}
if(type==='language'){
 const tasks=[['The images','load','too slowly.'],['This page','loads','in two seconds.'],['The scripts','load','before the images.']];
 const next=q('.next-word');
 function ask(){const t=tasks[current];read.textContent='Практика · '+(current+1)+' / 3';q('[data-task]').textContent=t[0]+' ___ '+t[2];out.textContent='Выберите форму глагола.';next.hidden=true;a('[data-word]').forEach(b=>b.disabled=false)}
 a('[data-word]').forEach(b=>b.onclick=()=>{const t=tasks[current];if(b.dataset.word!==t[1]){out.textContent=current===1?'Одна страница — this page. Добавьте -s.':'Здесь несколько объектов. Попробуйте форму без -s.';return}
 q('[data-task]').textContent=t.join(' ');out.textContent=current===2?'Готово. Вы отработали обе формы на словах из аудита.':'Верно. '+(current===1?'This page — единственное число.':'Images — множественное число.');next.hidden=false;next.textContent=current===2?'Пройти ещё раз ↻':'Следующая фраза →';a('[data-word]').forEach(b=>b.disabled=true)});
 next.onclick=()=>{current=(current+1)%3;ask();q('[data-word]').focus()};ask()
}else{
 a('[data-choice]').forEach((b,i)=>{b.onclick=()=>render(i);if(['sales','graphics','video'].includes(type)){b.onpointerenter=e=>{if(e.pointerType==='mouse')render(i)};b.onfocus=()=>render(i)}});
 a('input').forEach(r=>r.oninput=()=>render(current));render(0);
 if(['graphics','video','sales'].includes(type))cycle(lab,render,a('[data-choice]').length,5500)
}
})();
