import type { Locale } from "@/data/i18n";

type Deliverable = { title: string; check: string };
type ServiceBrief = { displayTitle: string; promise: string; deliverables: readonly [Deliverable, Deliverable, Deliverable] };
type LocalBrief = Record<Locale, ServiceBrief>;

const briefs: Partial<Record<string, LocalBrief>> = {
  "web-product-development": {
    ru: {
      displayTitle: "Создание сайтов в Кишинёве",
      promise: "От корпоративного сайта до каталога с фильтрами. Проектируем путь от поискового запроса до заявки и передаём сайт, которым ваша команда может управлять.",
      deliverables: [
        { title: "Публиковать услуги", check: "Редактор заполняет цену, сроки и условия в одной форме. На сайте новая услуга получает собственную страницу и появляется в нужном разделе." },
        { title: "Вести две языковые версии", check: "У русской и румынской страниц могут быть разные описания. Связываем их так, чтобы при смене языка клиент остался на выбранной услуге." },
        { title: "Получать заявки с контекстом", check: "Вместе с контактами передаём название услуги и адрес страницы. Менеджеру не придётся начинать разговор с вопроса, что именно выбрал клиент." }
      ]
    },
    ro: {
      displayTitle: "Creare site-uri web în Chișinău",
      promise: "De la site-ul de prezentare la catalogul cu filtre. Proiectăm traseul de la căutare la cerere și predăm un site pe care echipa îl poate administra.",
      deliverables: [
        { title: "Parcursul pe mobil", check: "Găsești un serviciu sau un obiect pe telefon, deschizi pagina și trimiți o cerere de test." },
        { title: "Administrarea site-ului", check: "Un editor schimbă textul și fotografia în CMS. Verificăm că modificarea apare în versiunea lingvistică potrivită." },
        { title: "Primirea cererilor", check: "Verificăm că cererea ajunge în canalul convenit și păstrează sursa dacă este configurată măsurarea." }
      ]
    },
    en: {
      displayTitle: "Custom business websites",
      promise: "Help visitors find the service or listing they came for and send an enquiry. Your team can update pages, photos and listings in the CMS.",
      deliverables: [
        { title: "A mobile customer journey", check: "Find a service or listing on a phone, open its page and send one test enquiry." },
        { title: "Content you can update", check: "An editor changes copy and a photo in the CMS. Check that the update appears in the intended language version." },
        { title: "Enquiry delivery", check: "Confirm that the test enquiry reaches the agreed destination and keeps its source when tracking is in scope." }
      ]
    }
  },
  "ecommerce-systems": {
    ru: {
      displayTitle: "Создание интернет‑магазина в Молдове",
      promise: "Разрабатываем каталог, корзину и оформление заказа. Подключаем оплату, доставку и обмен остатками по согласованным правилам.",
      deliverables: [
        { title: "Выбор варианта", check: "У стола два размера. Выберите больший и добавьте его в корзину. В ней должны остаться цена, размер и артикул именно этой модели." },
        { title: "Итог к оплате", check: "Добавьте сборку, затем откажитесь от неё. Сумма должна пересчитаться один раз, а сама услуга исчезнуть из состава заказа." },
        { title: "Резерв на складе", check: "Если магазин связан со складом, оформите заказ на последнюю единицу. Сверьте доступное количество на витрине после резервирования и отмены." }
      ]
    },
    ro: {
      displayTitle: "Creare magazin online în Moldova",
      promise: "Dezvoltăm catalogul, coșul și fluxul de comandă. Integrăm plata, livrarea și actualizarea stocurilor după regulile magazinului.",
      deliverables: [
        { title: "Catalog și variante", check: "Deschizi o categorie, găsești un produs prin filtru și verifici că varianta aleasă afișează prețul și stocul potrivite." },
        { title: "Finalizarea comenzii", check: "Parcurgi o comandă de test de la coș până la confirmare și verifici totalul pentru livrarea și plata alese." },
        { title: "Schimbul cu sistemul de gestiune", check: "Dacă integrăm sistemul de gestiune, comparăm o comandă și verificăm că o actualizare de stoc apare în magazin." }
      ]
    },
    en: {
      displayTitle: "Custom online store development",
      promise: "Give shoppers a searchable catalogue and a checkout that shows payment and delivery options. Your team gets the order details it needs to fulfil the purchase.",
      deliverables: [
        { title: "Catalogue and variants", check: "Filter a category, choose a product variant and confirm that the price and availability reflect your selection." },
        { title: "Checkout", check: "Place a test order and check the total, the chosen delivery and payment options, and the confirmation." },
        { title: "Inventory and order exchange", check: "If inventory integration is in scope, reconcile one order and check that a test stock change appears in the storefront." }
      ]
    }
  },
  "automate-lead-processing": {
    ru: {
      displayTitle: "Автоматизация продаж в CRM",
      promise: "Соберите обращения из согласованных каналов в одну воронку. Менеджер видит ответственного, срок и следующее действие по каждой заявке.",
      deliverables: [
        { title: "Новый контакт", check: "Клиент оставляет телефон на странице услуги. В CRM появляется обращение с названием услуги, источником и временем отправки." },
        { title: "Повторное обращение", check: "Уже знакомый клиент просит расчёт по другой услуге. Менеджеру нужна история общения с ним и отдельная задача по новому запросу." },
        { title: "Передача коллеге", check: "Перед отпуском менеджер передаёт открытые сделки. У коллеги появляются сроки и последние договорённости, а выполненные звонки сохраняют прежнего автора." }
      ]
    },
    ro: {
      displayTitle: "Automatizarea vânzărilor în CRM",
      promise: "Adună cererile din canalele convenite într-un singur proces de vânzare. Echipa vede responsabilul, termenul și următoarea acțiune pentru fiecare cerere.",
      deliverables: [
        { title: "Cererile primite", check: "Trimiți o solicitare de test dintr-un canal conectat și verifici sursa și datele de contact în fișă." },
        { title: "Responsabil și termen", check: "Verifici cui i se repartizează cererea și când primește mementoul pentru următorul contact." },
        { title: "Dubluri și raportare", check: "Trimiți din nou aceeași cerere și verifici regula pentru duplicate și raportul pe surse." }
      ]
    },
    en: {
      displayTitle: "CRM setup and sales automation",
      promise: "Bring enquiries from your forms and other agreed channels into one CRM pipeline. Assign an owner, show when to follow up and keep the next action visible.",
      deliverables: [
        { title: "Incoming enquiries", check: "Send a test enquiry from a connected channel and verify its source and contact details in the CRM record." },
        { title: "Ownership and follow-up", check: "Check who receives the enquiry and when the next-contact reminder appears." },
        { title: "Duplicates and reporting", check: "Submit the same enquiry twice and check the agreed duplicate rule and source report." }
      ]
    }
  },
  "build-internal-tools": {
    ru: {
      displayTitle: "Приложения для внутренних процессов",
      promise: "Соберите ежедневную работу с документами, записями и согласованиями в одном приложении с понятными правами и состояниями.",
      deliverables: [
        { title: "Подготовка", check: "Оператор загружает таблицу с товарами. Программа показывает строки без цены и отмечает повторяющиеся артикулы до формирования прайса." },
        { title: "Исправление", check: "Проверяющий возвращает одну позицию с комментарием. Автор видит спорную строку, исправляет её и повторно отправляет на согласование." },
        { title: "Выпуск", check: "Утверждённый прайс получает номер версии. По нему можно найти исходные данные и проверить, какой файл ушёл клиенту." }
      ]
    },
    ro: {
      displayTitle: "Aplicații pentru procese interne",
      promise: "Adună lucrul cu documente, înregistrări și aprobări într-o aplicație cu drepturi și stări clare pentru echipă.",
      deliverables: [
        { title: "Flux de lucru complet", check: "Iei un document sau o înregistrare anonimizată și parcurgi fluxul de la primire până la aprobare." },
        { title: "Drepturile echipei", check: "Intri cu două roluri de test și verifici cine poate vedea, modifica și aproba înregistrarea." },
        { title: "Import și export", check: "Dacă fac parte din proiect, imporți un fișier de probă și verifici câmpurile convenite din export." }
      ]
    },
    en: {
      displayTitle: "Internal business applications",
      promise: "Bring document work, operational records and approvals into one application, with clear permissions and a visible status for each item.",
      deliverables: [
        { title: "One complete workflow", check: "Take an anonymised record or document through the agreed steps from intake to approval." },
        { title: "Staff permissions", check: "Use two test roles to check who can view, edit and approve the same record." },
        { title: "Import and export", check: "When these are in scope, import a sample file and verify the agreed fields in the export." }
      ]
    }
  },
  "build-data-monitoring-system": {
    ru: {
      displayTitle: "Мониторинг данных и оповещения",
      promise: "Узнавайте об изменениях, которые требуют действий. Настраиваем источники, пороги и канал оповещения вокруг решений вашей команды.",
      deliverables: [
        { title: "Цена изменилась", check: "Прежде чем сообщить о снижении, сверяем вес упаковки, валюту и артикул. Если новая цена указана за 900 г, отправим товар на сверку." },
        { title: "Данные не пришли", check: "«Прайс пуст. Последняя успешная загрузка вчера в 17:00». Сотрудник может запросить новый файл, пока в магазине действуют прежние цены." },
        { title: "Акция закончилась", check: "«Цена вернулась к 20 MDL». Сообщаем о возврате, если закупщику важен конец акции. Пока цена держится на 18 MDL, повторные проверки остаются в журнале." }
      ]
    },
    ro: {
      displayTitle: "Monitorizarea datelor și alerte",
      promise: "Află când o schimbare cere intervenție. Configurăm sursele, pragurile și canalul de alertare pornind de la deciziile echipei.",
      deliverables: [
        { title: "Sursă și schimbare", check: "Verifici două valori de probă și confirmi când se declanșează pragul convenit." },
        { title: "Repetare și sursă indisponibilă", check: "Repeți evenimentul și testezi separat o sursă indisponibilă. Sistemul aplică regulile convenite pentru fiecare caz." },
        { title: "Alertă și istoric", check: "Verifici canalul, destinatarul și conținutul alertei de test, apoi găsești același semnal în jurnal." }
      ]
    },
    en: {
      displayTitle: "Data monitoring and alerts",
      promise: "Find out about changes that need a response. We configure sources, thresholds and notifications around the decisions your team actually makes.",
      deliverables: [
        { title: "Source and change detection", check: "Try two known values and confirm which change triggers the agreed threshold." },
        { title: "Duplicates and unavailable sources", check: "Replay an event, then test an unavailable source separately. Check the agreed behaviour for both cases." },
        { title: "Notification and history", check: "Check the recipient, channel and content of the test alert, then find the same event in the log." }
      ]
    }
  },
  "wordpress-api-integrations": {
    ru: {
      displayTitle: "Разработка плагинов WordPress",
      promise: "Сделайте нужное действие частью WordPress: проверку материалов, передачу заявок, импорт товаров или связь с внешним сервисом.",
      deliverables: [
        { title: "Заявка для филиала", check: "Выберите одну точку на русской и румынской страницах. В CRM должны появиться две заявки у одного менеджера, каждая со своим языком обращения." },
        { title: "Сохранность записи", check: "Откройте статью с цитатами, таблицей и ссылками. После проверки текста и повторного открытия черновика сравните форматирование с исходным." },
        { title: "Сбой внешнего сервиса", check: "На тестовой копии отключите соединение с API. Проверьте, что редактору видно причину ошибки и он может сохранить результат своей работы." }
      ]
    },
    ro: {
      displayTitle: "Dezvoltare de module WordPress",
      promise: "Adaugă acțiunea necesară în WordPress: verificarea conținutului, trimiterea cererilor, importul de produse sau conectarea unui serviciu.",
      deliverables: [
        { title: "Acțiunea în WordPress", check: "Pe o copie de test, utilizatorul cu rolul potrivit execută acțiunea în editor sau trimite formularul." },
        { title: "Schimb de date prin API", check: "Dacă este inclus în proiect, verificăm câmpurile unui apel și ce se întâmplă când serviciul nu răspunde." },
        { title: "Instalare și actualizare", check: "Instalezi modulul conform instrucțiunilor pe versiunea WordPress convenită și repeți fluxul după actualizare." }
      ]
    },
    en: {
      displayTitle: "Custom WordPress plugin development",
      promise: "Make the missing action part of WordPress, whether it is editorial review, sending enquiries, importing products or connecting a service.",
      deliverables: [
        { title: "An action inside WordPress", check: "On a test copy, use the agreed role to complete the task in the editor or submit the form." },
        { title: "API exchange", check: "If an API is in scope, check the fields in one request and see what happens when the service is unavailable." },
        { title: "Installation and updates", check: "Follow the installation guide on the agreed WordPress version and repeat the main workflow after an update." }
      ]
    }
  },
  "seo-content-infrastructure": {
    ru: {
      displayTitle: "Техническое SEO для сложных сайтов",
      promise: "Подготовьте каталог, многоязычный сайт или миграцию так, чтобы поисковые системы и посетители находили нужные страницы и языковые версии.",
      deliverables: [
        { title: "Доступность страниц", check: "Находим важные разделы, которые закрыты для обхода, возвращают ошибку или доступны только через внутренний поиск. Для каждого указываем конкретный адрес." },
        { title: "Дубли и языки", check: "Сравниваем адреса из меню и карты сайта с теми, которые сам сайт указывает как основные. Проверяем, что переводы ссылаются друг на друга." },
        { title: "Порядок исправлений", check: "Сначала выделяем ошибки, затронувшие целый раздел или шаблон. Для разработчика описываем, где воспроизвести проблему и какой ответ страницы подтвердит исправление." }
      ]
    },
    ro: {
      displayTitle: "SEO tehnic pentru site‑uri complexe",
      promise: "Pregătește un catalog, un site multilingv sau o migrare astfel încât utilizatorii și motoarele de căutare să găsească paginile și limbile potrivite.",
      deliverables: [
        { title: "Harta paginilor", check: "Verifici ce adresă răspunde pentru fiecare serviciu, limbă sau categorie și ce pagini ar trebui să trimită către ea." },
        { title: "Reguli pentru motoarele de căutare", check: "Verifici pe un eșantion adresele canonice, legăturile între limbi, sitemap-ul și redirecționările necesare la migrare." },
        { title: "Verificarea după lansare", check: "Stabilești adresele de control și datele din Search Console pe care le vei urmări după lansare." }
      ]
    },
    en: {
      displayTitle: "Technical SEO for complex sites",
      promise: "Prepare a catalogue, multilingual site or migration so visitors and search engines can discover the right pages and language versions.",
      deliverables: [
        { title: "A page and URL map", check: "Confirm which URL owns each core service, language or category and which pages should link to it." },
        { title: "Search engine signals", check: "Check canonical URLs, language alternates, the sitemap and any migration redirects on a representative sample." },
        { title: "Post-launch verification", check: "Agree the URLs to inspect after launch and the Search Console data you will use to monitor them." }
      ]
    }
  }
};

export function getServiceBrief(slug: string, locale: Locale) {
  return briefs[slug]?.[locale];
}
