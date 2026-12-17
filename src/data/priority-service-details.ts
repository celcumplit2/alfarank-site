import type { Locale } from "@/data/i18n";

type ServiceSection = { heading: string; text: string; placement?: "request" };
type ServiceSections = Record<Locale, readonly ServiceSection[]>;

const priorityServiceDetails: Partial<Record<string, ServiceSections>> = {
  "web-product-development": {
    ru: [
      { heading: "Какой сайт подойдёт вашему бизнесу", text: "Для компании с несколькими услугами проектируем страницы, где клиент может сравнить предложения, посмотреть выполненные работы и оставить запрос. Для каталога сначала описываем категории и свойства товаров или объектов. Если посетитель обычно приходит с конкретным бюджетом, адресом или параметрами, выводим поиск и фильтры на первый экран, как в проекте REPER." },
      { heading: "Что входит в разработку сайта", text: "Согласуем структуру и мобильные макеты, определяем, кто будет менять тексты и каталог, подключаем CMS и формы. Для многоязычного сайта планируем адреса и навигацию отдельно для каждого языка. Перед запуском проходим путь посетителя от входной страницы до заявки и проверяем, куда она приходит и как менеджер видит источник." },
      { placement: "request", heading: "Сколько разных страниц нужно спроектировать", text: "У ста услуг может быть один общий шаблон. Отдельной оценки требуют каталог с фильтрами, личный кабинет и формы с расчётом. При переносе также учитываем состояние старых материалов и количество языков." }
    ],
    ro: [
      { heading: "Ce tip de site se potrivește firmei tale", text: "Pentru o firmă cu mai multe servicii proiectăm pagini unde clienții pot compara ofertele, vedea proiectele și cere o ofertă. Pentru un catalog stabilim întâi categoriile și caracteristicile produselor sau ale obiectelor. Dacă vizitatorul vine cu un buget, o adresă sau anumite criterii, aducem căutarea și filtrele în primul ecran, ca în proiectul REPER." },
      { heading: "Ce include dezvoltarea site-ului", text: "Stabilim structura și machetele pentru mobil, cine va actualiza textele și catalogul, apoi configurăm administrarea conținutului și formularele. Pentru un site multilingv planificăm adresele și navigarea fiecărei versiuni. Înainte de lansare parcurgem traseul de la pagina de intrare până la cererea primită și verificăm unde ajunge formularul și cum se păstrează sursa." },
      { placement: "request", heading: "De ce depinde costul unui site", text: "Estimarea depinde de tipurile de pagini, materialele disponibile, migrarea datelor, limbi și integrări. Pentru o ofertă trimite adresa site-ului actual, dacă există, exemple de servicii sau produse și lista sistemelor care trebuie conectate. Pe această bază stabilim prima versiune și lucrările care pot urma într-o etapă separată." }
    ],
    en: [
      { heading: "Choose the right website for your business", text: "A service website should help customers compare offers, see previous work and request a quote. A catalogue starts with categories and the properties customers use to find the right product or listing. When visitors arrive with a budget, address or specific requirements, put search and filters upfront, as in the REPER real-estate website." },
      { heading: "What website development includes", text: "We agree the page structure and mobile layouts, identify who will update the site, and configure its content management and enquiry forms. For multilingual sites, we plan URLs and navigation for each language. Before launch, we test the route from the landing page to the enquiry destination and check how the enquiry source reaches your team." },
      { placement: "request", heading: "What affects the cost of a website", text: "The estimate depends on page types, available material, migration needs, languages and integrations. Share your existing website if you have one, a sample of your services or catalogue and the systems you need to connect. That gives us enough to discuss the first release and what to schedule separately." }
    ]
  },
  "ecommerce-systems": {
    ru: [
      { heading: "Откуда магазин берёт цены, товары и остатки", text: "До разработки проверяем, где хранится ассортимент, как заведены размеры и варианты и кто обновляет цены. Из образца каталога определяем категории, атрибуты карточек и фильтры. Если товары ведутся в учётной системе, согласуем, какие поля приходят в магазин и что должно произойти при расхождении остатков." },
      { heading: "Как покупатель оформляет заказ", text: "Проектируем путь от категории и поиска к карточке, корзине и подтверждению. Для товара, цену или доставку которого подтверждает менеджер, можно принимать заявку. Так работает двуязычный каталог Mobila Moldova. Если онлайн-оплата нужна сразу, заранее согласуем способы оплаты, условия доставки и сообщения о статусе заказа." },
      { placement: "request", heading: "Что влияет на стоимость магазина", text: "Загрузить прайс с готовыми артикулами проще, чем сопоставить товары нескольких поставщиков. Отдельно оцениваем обмен со складом, подключение оплаты, расчёт стоимости по адресу и перенос старых заказов." }
    ],
    ro: [
      { heading: "De unde preia magazinul produsele, prețurile și stocurile", text: "Înainte de dezvoltare verificăm unde este ținut sortimentul, cum sunt înregistrate variantele și cine actualizează prețurile. Dintr-un eșantion de catalog alegem categoriile, atributele și filtrele. Dacă produsele sunt gestionate în alt sistem, stabilim ce câmpuri ajung în magazin și cum tratăm diferențele de stoc." },
      { heading: "Cum plasează cumpărătorul comanda", text: "Proiectăm traseul de la categorie sau căutare la fișa de produs, coș și confirmare. Dacă managerul confirmă prețul sau livrarea, magazinul poate primi o cerere, ca în catalogul bilingv Mobila Moldova. Când plata online este necesară imediat, stabilim din timp metodele de plată, condițiile de livrare și mesajele despre starea comenzii." },
      { placement: "request", heading: "De ce depinde costul unui magazin online", text: "Trimite un exemplu de categorie, câteva produse cu variante, sursa stocurilor și regulile de livrare. Pentru un magazin existent verificăm și adresele catalogului, precum și cerințele migrării. Costul depinde de sortiment, de calitatea datelor și de sistemele care trebuie să schimbe comenzi sau informații despre stoc." }
    ],
    en: [
      { heading: "Define the source of product, price and stock data", text: "We start by checking where product data lives, how variants are recorded and who updates prices. A catalogue sample lets us plan categories, attributes and filters. If products are managed in another platform, we agree which fields the store should receive and how conflicting stock figures should be handled." },
      { heading: "Choose the right order and checkout flow", text: "We plan the route from category or search to product page, basket and confirmation. When staff need to confirm price or delivery, the store can collect an order enquiry, as the bilingual Mobila Moldova catalogue does. For immediate online payment, we agree payment methods, delivery rules and order status messages upfront." },
      { placement: "request", heading: "What affects the cost of an online store", text: "Share an example category, a few products with variants, your current source of stock data and the delivery rules. For a running store, we also review catalogue URLs and migration requirements. The scope depends on the assortment, data quality and which systems need to exchange orders or inventory." }
    ]
  },
  "automate-lead-processing": {
    ru: [
      { heading: "Как заявка проходит от формы до менеджера", text: "Сначала собираем список источников и описываем, кто принимает новое обращение. Для каждого подключённого канала определяем обязательные поля, правила поиска повторной заявки и ответственного. В CRM задаём стадии и срок первого контакта, чтобы менеджер видел следующую задачу, а руководитель мог проверить просроченные обращения." },
      { heading: "Настроить действующую CRM или разработать свою", text: "Если в действующей CRM уже есть подходящая воронка, можно начать с одного источника заявок и проверить распределение и напоминания. Отдельное приложение имеет смысл, если менеджерам нужно работать с данными, которые не помещаются в обычную карточку сделки. В Sales Tracker акцент на сроках следующих действий, а в CRM REPER воронка связана с объектами, клиентскими делами и календарём показов." },
      { placement: "request", heading: "Что нужно настроить в CRM", text: "Для одной формы достаточно сопоставить поля и назначить ответственного. Если заявки приходят из нескольких каналов, дополнительно разбираем повторы, правила доступа и передачу сделок между отделами." }
    ],
    ro: [
      { heading: "Cum ajunge cererea de la formular la responsabil", text: "Inventariem sursele și stabilim cine primește o cerere nouă. Pentru fiecare canal conectat definim câmpurile obligatorii, regulile de identificare a cererilor repetate și repartizarea. Configurăm etapele și termenul primului contact, astfel încât responsabilul să vadă următoarea acțiune, iar coordonatorul să poată verifica ce a întârziat." },
      { heading: "Când adaptăm CRM-ul existent și când dezvoltăm unul dedicat", text: "Dacă etapele de vânzare sunt deja potrivite, putem testa repartizarea și notificările cu o singură sursă. O aplicație dedicată are sens când echipa lucrează cu date care nu încap într-o fișă de oportunitate. În Sales Tracker accentul cade pe termenele acțiunilor, iar în CRM-ul REPER oportunitățile sunt legate de imobile, dosarele clienților și calendarul vizionărilor." },
      { placement: "request", heading: "De ce depinde costul automatizării CRM", text: "Descrie o zi obișnuită a echipei, sursele cererilor și etapele actuale. Pentru discuția tehnică este suficient un exemplu anonimizat de cerere. Estimarea depinde de numărul canalelor, regulile de repartizare, accesul pe roluri, rapoarte și posibilitățile API ale CRM-ului existent." }
    ],
    en: [
      { heading: "Follow an enquiry from the form to its owner", text: "We list the enquiry sources and agree who should handle each new request. For every connected channel, we define required fields, how to spot repeated requests and how to assign ownership. We then configure stages and first-contact deadlines so the sales team can see the next action and managers can spot overdue enquiries." },
      { heading: "Adapt your existing CRM or build a dedicated app", text: "If your CRM already matches the sales stages, we can test assignment and reminders with a single source. A dedicated app is worth considering when staff need several records outside a standard opportunity. Sales Tracker centres on next-action deadlines, while REPER's CRM links the pipeline with listings, client files and the viewing calendar." },
      { placement: "request", heading: "What affects the cost of CRM automation", text: "Describe a typical day for your sales team, the sources of enquiries and the stages you currently use. An anonymised example is enough for an integration discussion. The estimate depends on channel count, assignment rules, roles, reporting and what the existing CRM can support through its API." }
    ]
  },
  "build-internal-tools": {
    en: [
      { heading: "Choose one job the application should make easier", text: "Start with a real record or document, who receives it, which decisions staff make and how work is handed over. We turn that into the first usable workflow and agree who can see or change each record." },
      { heading: "Plan the handover", text: "Define imports, exports, validation and the everyday exceptions your team handles." },
      { placement: "request", heading: "What affects the estimate for an internal app", text: "Share one anonymised record and say who checks it, who approves it and what they need at the end. The estimate depends on roles, exceptions and which imports or integrations the first version needs." }
    ],
    ro: [
      { heading: "Alege procesul pe care trebuie să îl simplifice aplicația", text: "Pornim de la o înregistrare sau un document real, cine îl primește, ce decizii ia echipa și cum predă mai departe lucrarea. Definim primul flux utilizabil și drepturile necesare fiecărui rol." },
      { heading: "Cum pregătim predarea către echipă", text: "Stabilim importurile, exporturile, validările și excepțiile pe care echipa le întâlnește zilnic." },
      { placement: "request", heading: "De ce depinde estimarea unei aplicații interne", text: "Trimite un document anonimizat și spune cine îl verifică, cine aprobă și ce rezultat așteaptă echipa. Estimarea depinde de roluri, excepții, importuri și integrările necesare în prima versiune." }
    ],
    ru: [
      { heading: "С какой рабочей задачи начать", text: "Берём один реальный документ или запись, выясняем, кто принимает решения и кому передаёт результат. Определяем первый рабочий сценарий и права сотрудников на просмотр, редактирование и согласование." },
      { heading: "Как готовим приложение к передаче команде", text: "Разбираем импорт, выгрузку, проверки и исключения, с которыми команда сталкивается каждый день." },
      { placement: "request", heading: "Из чего складывается оценка приложения", text: "Сложность зависит от правил расчёта, прав сотрудников и количества форматов на входе и выходе. Для работы нескольких отделов может понадобиться история изменений и защита от одновременного редактирования." }
    ]
  },
  "build-data-monitoring-system": {
    en: [
      { heading: "Define the change that deserves an alert", text: "Agree what to monitor, where the data comes from, how often it can be checked and which changes require action. Set thresholds, duplicate rules and a way to tell missing data from a real change." },
      { heading: "Decide who acts on an alert", text: "Choose who receives each alert and which context they need to check it." },
      { placement: "request", heading: "What affects the estimate for a monitoring system", text: "Share a sample source, two readings that show when an alert should fire, and where the team should receive it. The estimate depends on source access, check frequency and how the system handles outages and repeated changes." }
    ],
    ro: [
      { heading: "Ce schimbare trebuie să genereze o alertă", text: "Stabilim ce urmărim, de unde vin datele, cât de des le putem verifica și când e nevoie de o intervenție. Definim pragurile, regulile pentru duplicate și cum deosebim datele lipsă de o schimbare reală." },
      { heading: "Cine preia alerta și ce informații primește", text: "Alegem responsabilul și informațiile de care are nevoie ca să verifice alerta." },
      { placement: "request", heading: "De ce depinde estimarea unui sistem de monitorizare", text: "Arată o sursă, două valori care ilustrează schimbarea ce declanșează alerta și canalul preferat. Estimarea depinde de accesul la sursă, frecvența verificărilor și tratarea întreruperilor sau a schimbărilor repetate." }
    ],
    ru: [
      { heading: "Какое изменение должно вызвать оповещение", text: "Согласуем, что отслеживаем, откуда брать данные, как часто их можно проверять и в какой момент требуется действие. Задаём пороги, обработку повторов и правила, по которым пропуск данных отличается от реального изменения." },
      { heading: "Кто получит оповещение и что увидит", text: "Определяем ответственного и контекст, который ему нужен для проверки." },
      { placement: "request", heading: "От чего зависит стоимость мониторинга", text: "Важны число источников, способ доступа и интервал проверки. У одного поставщика можно забрать готовый файл, у другого потребуется сопоставлять позиции по нескольким признакам и разбирать исключения." }
    ]
  },
  "wordpress-api-integrations": {
    en: [
      { heading: "Choose what the WordPress editor needs to do", text: "We agree where the new action belongs in the dashboard and which roles can use it. A prototype can focus on a single action, such as checking an article before publication or passing an enquiry to another system." },
      { heading: "Check the data exchange before launch", text: "Define the fields, how failures are shown and what can be retried." },
      { placement: "request", heading: "What affects the estimate for a WordPress integration", text: "Share your WordPress version, the action staff need and a link to the API documentation if available. The estimate depends on the available API operations, permissions and whether we can test the exchange on a staging site. Keep credentials out of the enquiry." }
    ],
    ro: [
      { heading: "Ce acțiune trebuie să facă editorul în WordPress", text: "Stabilim locul în interfața de administrare și rolurile care pot folosi acțiunea. Prima versiune poate acoperi verificarea unui articol înainte de publicare sau trimiterea unui formular către alt sistem." },
      { heading: "Cum verificăm schimbul de date înainte de lansare", text: "Definim câmpurile, mesajele de eroare și operațiile care pot fi repetate." },
      { placement: "request", heading: "De ce depinde estimarea unei integrări WordPress", text: "Trimite versiunea WordPress, acțiunea necesară și un link către documentația API, dacă există. Estimarea depinde de operațiile disponibile prin API, permisiuni și accesul la un mediu de test. Păstrează parolele și cheile în afara cererii." }
    ],
    ru: [
      { heading: "Какое действие понадобится в WordPress", text: "Определяем, где оно должно появиться в админке и у каких сотрудников будут права. Первую версию можно начать с одного действия, например проверки статьи перед публикацией или передачи заявки во внешнюю систему." },
      { heading: "Как проверяем обмен данными перед запуском", text: "Согласуем поля, отображение ошибок и операции, которые можно повторить." },
      { placement: "request", heading: "Что влияет на стоимость плагина", text: "Кнопка в редакторе и синхронизация двух систем требуют разной работы. Для интеграции важны документация API, способ авторизации, правила повторной отправки и совместимость с установленными расширениями." }
    ]
  },
  "seo-content-infrastructure": {
    en: [
      { heading: "Give each page and language version a clear purpose", text: "Review the existing URLs and agree which pages answer each recurring search need. Define the templates, language URLs, canonical references and internal links before changing the site structure." },
      { heading: "Make publishing and verification repeatable", text: "Agree who writes, translates, approves and publishes changes." },
      { placement: "request", heading: "What affects the estimate for technical SEO", text: "Send two or three representative URLs and describe the problem, such as missing language pages after a move. A Search Console export can help. The estimate depends on affected templates, languages and which fixes can be made in your CMS." }
    ],
    ro: [
      { heading: "Un rol clar pentru fiecare pagină și limbă", text: "Verificăm adresele existente și stabilim ce pagini răspund fiecărei nevoi de căutare. Definim șabloanele, adresele pe limbi, referințele canonice și legăturile interne înainte de a schimba structura site-ului." },
      { heading: "Cum organizăm publicarea și verificarea", text: "Stabilim cine scrie, traduce, aprobă și publică." },
      { placement: "request", heading: "De ce depinde estimarea lucrărilor de SEO tehnic", text: "Trimite două sau trei adrese reprezentative și descrie problema, de exemplu pagini lipsă din index după migrare. Un export din Search Console poate ajuta. Estimarea depinde de șabloanele și limbile afectate și de modificările permise în CMS." }
    ],
    ru: [
      { heading: "Как закрепляем запросы за страницами и языками", text: "Проверяем действующие адреса и определяем, какая страница отвечает на каждый повторяющийся запрос. До изменения структуры согласуем шаблоны, адреса языковых версий, canonical и внутренние ссылки." },
      { heading: "Как устроены публикация и проверка", text: "Разбираем, кто пишет, переводит, согласует и выпускает материалы." },
      { placement: "request", heading: "Как определяем объём аудита", text: "Десятки тысяч карточек могут зависеть от одного шаблона. Сначала выделяем типы страниц, фильтры и языковые версии, затем определяем, где достаточно выборки, а где нужно проверить каждый адрес." }
    ]
  }
};

export function getPriorityServiceDetails(slug: string, locale: Locale) {
  return priorityServiceDetails[slug]?.[locale];
}
