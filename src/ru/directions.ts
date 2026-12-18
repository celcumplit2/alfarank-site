import {publishedWorks,workUrl} from "./works/catalog";
import merged from "./merged.json";
import { commercialServices } from "@/data/services";
import { portfolioProjects, getPortfolioEvidence } from "@/data/portfolio-projects";
import programs from "@/data/program-pages.json";

const sections = [
 ["public-platforms","Сайты и веб-сервисы","Сайты с каталогом и поиском","Как провести человека от первого просмотра до запроса? На примере недвижимости показываем поиск и карточку объекта, а в FIDO — путь от макета до страницы.","Какую услугу или товар должен найти посетитель и что он сделает дальше?","reper-real-estate-website","fido"],
 ["commerce-systems","Интернет-магазины","От выбора товара до заказа","На примере мебельного магазина показываем, как покупатель выбирает вариант товара и добавляет сборку. Для подготовки большого каталога можно подключить работу с 3D-моделями.","Сколько товаров в каталоге, откуда приходят цены и куда должен попасть заказ?","mobila-moldova","furniphotocad"],
 ["workflow-systems","CRM и автоматизация продаж","Как команды ведут клиента до сделки","Пока сотрудник разговаривает с клиентом, ему нужны точные данные. После разговора важны ответственный, срок и результат. Выберите место, где ваша команда теряет время.","Где вы храните заявки и на каком шаге чаще всего теряете клиента?","sales-tracker","real-estate-crm","salesanswer-live","adrevenue-loop"],
 ["business-apps","Программы для бизнеса","Программы для работы и обучения","Выберите, что должна получить команда после работы с программой. Откройте редактор, посмотрите материалы для публикации или пройдите короткое упражнение.","Что вы сейчас собираете вручную и в каком виде нужен результат?","bella-desktop","say-to-slides","infographic-engine","vidorix","brieftospeak","chess-companion"],
 ["data-to-page","Мониторинг и данные","Как заметить изменение и проверить сигнал","Низкий тариф может оказаться ошибкой. Освободившийся домен может иметь нежелательную историю. Отдельный пример показывает проверку самой витрины на мобильном экране.","Какой источник проверять, что считать изменением и кого уведомить?","anomaly-ticket","expired-domains-monitor","wow-qa"],
 ["wp-plugins","Плагины WordPress","Как работает проверка текста в WordPress","Редактор проверяет статью там, где работает над текстом. На примере ChecontAI показываем, какие решения можно оставить автору и где плагин избавляет его от ручного поиска.","Каким действием в WordPress вы хотите дополнить работу редактора?","checontai-content-checker"],
 ["content-systems","SEO и локализация","Языковые версии и проверка текста","Сравните адреса одной страницы на трёх языках и посмотрите, как редактор проверяет текст в WordPress.","Какие разделы, языки и адреса страниц нужно сохранить при изменениях?","mobila-moldova","checontai-content-checker"],
 ["3d-games","3D и браузерные игры","Интерактивные модели и игры в браузере","Покажите покупателю изделие со всех сторон или предложите посетителю сыграть. От короткой акции до целой игровой системы — каждую механику можно попробовать.","Что нужно показать в объёме и что посетитель должен сделать сам?","furniphotocad","banki","port07","terra-return"]
];
const cards:Record<string,string[]>={
 "reper-real-estate-website":["Найти подходящий объект","Сайт для недвижимости","Покупатель сужает выбор фильтрами, открывает объект и обращается по конкретному предложению.","Сайт","Посмотреть сайт",""],
 fido:["Перенести дизайн на сайт","FIDO","Посмотрите сборку страницы из Figma и сравните два пути выпуска.","Программа","Собрать страницу","#machine"],
 "mobila-moldova":["Выбрать товар и сборку","Mobila Moldova","Проверьте путь покупателя от карточки мебели до заказа с дополнительной услугой.","Магазин","Разобрать заказ",""],
 "sales-tracker":["Забываем связаться повторно","Sales Tracker","Менеджер видит, кому сегодня писать, кто отвечает и когда назначен следующий контакт.","CRM","Открыть список дел",""],
 "real-estate-crm":["Назначить показ объекта","CRM для недвижимости","Объект, заявка, задача и показ собраны в одном рабочем кабинете агента.","CRM","Посмотреть сделку",""],
 "salesanswer-live":["Долго ищем ответ при звонке","SalesAnswer Live","Сравните ответ менеджера по расписанию и ответ после проверки свободных мест.","Программа","Изменить данные рейса","#demo"],
 "adrevenue-loop":["Видим заявки, но не оплаты","AdRevenueLoop","Подтвердите оплату в примере и сравните, какой запрос покрыл рекламные расходы.","Программа","Изменить расчёт","#demo"],
 "bella-desktop":["Собрать страницу с расчётом","Bella Desktop","Соберите строку из текста, графика и расчёта. Проверьте макет для телефона.","Программа","Открыть редактор","#build"],
 "say-to-slides":["Подготовить презентацию","SayToSlides","Возьмите фрагмент предложения и отредактируйте слайд перед печатью.","Программа","Править слайд","#studio"],
 "infographic-engine":["Объяснить услугу наглядно","Infographic Engine","Сравните порядок действий, два варианта услуги и диаграмму на одном материале.","Программа","Выбрать макет","#demo"],
 vidorix:["Выпустить серию роликов","VIDORIX","Разберите сюжет и откройте примеры видео для товаров, объектов и услуг.","Программа","Выбрать сюжет","#demo"],
 brieftospeak:["Подготовиться к встрече","BriefToSpeak","Исправьте фразу из разговора об аудите сайта и потренируйтесь на других примерах.","Программа","Попробовать урок","#demo"],
 "chess-companion":["Разобрать свою партию","Chess Companion","Вернитесь в позицию, выберите ход и посмотрите объяснение.","Программа","Сыграть позицию","#training"],
 "anomaly-ticket":["Перепроверить необычный тариф","Anomaly Ticket","Сервис сравнивает цену с обычной для маршрута и класса и повторно проверяет находку.","Данные","Проследить проверку",""],
 "expired-domains-monitor":["Отобрать освободившиеся домены","Expired Domains Monitor","Перед отправкой сводки в Telegram система сверяет статус и историю кандидатов.","Данные","Открыть пример сводки",""],
 "wow-qa":["Заметить ошибку на телефоне","WOW QA","Измените ширину витрины и сравните, как ведёт себя кнопка до и после правки.","Программа","Повторить сбой","#demo"],
 "checontai-content-checker":["Проверить статью до публикации","ChecontAI","Редактор получает конкретные места для проверки и самостоятельно решает, что изменить.","Плагин","Посмотреть работу плагина",""],
 furniphotocad:["Показать изделие в объёме","FurniPhotoCAD","Поверните учебную модель шкафа, измените ширину, откройте фасады и разнесите детали.","Программа","Разобрать шкаф","#demo"],
 banki:["Игра для продвижения бренда","Маршрут банок","Оттяните фишку, прицельтесь и проведите её между препятствиями.","Игра","Попробовать бросок","#business"],
 port07:["Управление механизмом","Порт 07","Управляйте краном и следите за перемещением контейнера в порту.","Игра","Попробовать управление","#business"],
 "terra-return":["Стратегия с экономикой","Terra Return","Проследите, как добыча ресурса, переработка и склад зависят друг от друга.","Игра","Изучить производство","#solution"]
};
export const directions=sections.map(([id,title,headline,lead,question,...ids],i)=>{
 const service=commercialServices[i];
 return {id,title,headline,lead,question,ids,service,order:i+1,href:(merged as Record<string,string>)['/ru/cases/'+id+'/']??'/ru/cases/'+id+'/',orderHref:'/ru'+service.path};
});
const examples=Object.entries(cards).map(([key,[need,name,description,type,action,target]])=>{
 const product=programs.find(p=>p.href.endsWith('/'+key+'/'));
 const story=portfolioProjects.find(p=>p.route.endsWith('/'+key+'/')||(key==='say-to-slides'&&p.art==='pdfka-document-studio'));
 const tech=story?[...getPortfolioEvidence(story).ru.tags,...story.verifiedTechnologies??[]].filter(v=>['Next.js','Python','TypeScript','Windows','Unity','C#','WordPress','Cloudflare Workers','Figma'].includes(v)):[];
 const route=product?.href??'/ru'+story!.route;
 const href=(merged as Record<string,string>)[route]??route;
 return {key,need,name,description,type,action,href,tryHref:href.includes('#')?href:target.startsWith('/')?target:href+target,interactive:target.startsWith('#'),detail:product&&story?'/ru'+story.route:undefined,tech:[...new Set(tech)],group:directions.find(g=>g.ids.includes(key)&&!(key==='furniphotocad'&&g.order===2))!,art:story?.art};
});
import summaries from "./works/summaries.json";
const additions=publishedWorks.map(w=>{
 const summary=summaries[w.slug as keyof typeof summaries];
 const href=workUrl(w.slug), group=directions[w.group-1],key='work-'+w.slug;
 return {key,need:summary.need,name:w.name,description:summary.description,type:w.type,action:w.action,href,tryHref:href+"#demo",interactive:true,group,tech:[],detail:undefined,art:undefined};
});
export const projects=[...examples.filter(p=>!p.href.includes("#")),...additions];
export const findProject=(key:string)=>examples.find(p=>p.key===key)??additions.find(p=>p.key===key)!;
export function context(path:string){
 const item=projects.find(p=>p.href===path||p.detail===path||p.tryHref===path);
 const group=directions.find(d=>d.href===path||d.orderHref===path)??item?.group??(path==='/ru/3d/furniture/'?directions[7]:undefined);
 return {item,group};
}

export const selectedWorks = [
 ["reper-real-estate-website","Сайт недвижимости"],
 ["mobila-moldova","Mobila Moldova"],
 ["real-estate-crm","CRM для недвижимости"],
 ["bella-desktop","Bella Desktop"],
 ["fido","FIDO"],
 ["wow-qa","WOW QA"],
 ["vidorix","VIDORIX"],
 ["port07","Порт 07"]
].map(([key,label])=>({label,href:findProject(key).href}));
