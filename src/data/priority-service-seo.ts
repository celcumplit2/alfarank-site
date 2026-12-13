import type { Locale } from "@/data/i18n";

type ServiceCopy = {
  heading: string;
  title: string;
  description: string;
  summary: string;
  intro: string;
};

type ServiceSeo = {
  copy: Record<Exclude<Locale, "en">, ServiceCopy>;
};

const serviceSeo: Partial<Record<string, ServiceSeo>> = {
  "web-product-development": {
    copy: {
      ru: {
        heading: "Создание сайтов для бизнеса в Кишинёве",
        title: "Создание сайтов в Кишинёве и Молдове",
        description: "AlfaRank разрабатывает корпоративные сайты и каталоги для бизнеса в Кишинёве и Молдове. Проектируем структуру, CMS, формы заявок и интеграции.",
        summary: "Создаём корпоративные сайты и каталоги для компаний в Кишинёве и по всей Молдове. Продумываем путь клиента от первой страницы до заявки и подключаем инструменты, которыми пользуется ваша команда.",
        intro: "Начинаем с услуг, каталога и задач бизнеса. Затем проектируем структуру страниц, мобильную версию и управление контентом. Если сайт работает на нескольких языках, планируем отдельные адреса и навигацию для каждой версии. По задаче подключаем аналитику и передачу заявок в CRM.",
      },
      ro: {
        heading: "Creare site-uri web pentru firme din Chișinău",
        title: "Creare site-uri web în Chișinău și Moldova",
        description: "AlfaRank dezvoltă site-uri de prezentare și cataloage pentru firme din Chișinău și Moldova, cu administrarea conținutului, formulare și integrări.",
        summary: "Construim site-uri de prezentare și cataloage pentru firme din Chișinău și din toată Moldova. Gândim traseul vizitatorului până la cererea de ofertă și conectăm instrumentele folosite de echipa ta.",
        intro: "Pornim de la serviciile, catalogul și obiectivele firmei. Proiectăm structura paginilor, versiunea mobilă și administrarea conținutului. Pentru un site multilingv, planificăm adrese și navigare pentru fiecare limbă. În funcție de proiect, adăugăm măsurarea traficului și trimiterea cererilor în CRM.",
      }
    }
  },
  "ecommerce-systems": {
    copy: {
      ru: {
        heading: "Разработка интернет-магазинов в Молдове",
        title: "Создание интернет-магазинов в Молдове",
        description: "Разрабатываем интернет-магазины для бизнеса в Молдове. Каталог, фильтры, оформление заказов, оплата, доставка и обмен данными по задачам проекта.",
        summary: "Разрабатываем интернет-магазины для компаний в Молдове. Собираем каталог, карточки товаров, корзину и оформление заказа в один процесс для покупателей и команды магазина.",
        intro: "Сначала разбираем ассортимент, варианты товаров и источники остатков. Затем проектируем поиск и фильтры, оплату, доставку и обработку заказов. Если каталог уже ведётся в учётной системе, согласуем правила обмена данными и переноса товаров.",
      },
      ro: {
        heading: "Creare magazine online în Moldova",
        title: "Creare magazin online în Moldova",
        description: "AlfaRank dezvoltă magazine online în Moldova, cu catalog, filtre, coș, comenzi și integrări pentru plăți, livrare și stocuri, în funcție de proiect.",
        summary: "Construim magazine online pentru firme din Moldova. Punem catalogul, fișele de produs, coșul și comenzile într-un flux clar pentru cumpărători și pentru echipa magazinului.",
        intro: "Începem cu sortimentul, variantele de produs și sursele datelor despre stoc. Apoi proiectăm căutarea, filtrele, plata, livrarea și prelucrarea comenzilor. Dacă ai deja un sistem de gestiune, stabilim cum importăm produsele și cum sincronizăm datele.",
      }
    }
  },
  "automate-lead-processing": {
    copy: {
      ru: {
        heading: "Автоматизация продаж и заявок в CRM",
        title: "Автоматизация CRM и обработки заявок в Молдове",
        description: "Настраиваем автоматизацию заявок в CRM для бизнеса в Кишинёве и Молдове. Подключаем формы, распределение заявок, напоминания и отчёты по источникам.",
        summary: "Настраиваем обработку заявок в CRM для компаний в Кишинёве и по всей Молдове. Заявки из подключённых каналов попадают в воронку, получают ответственного и следующий шаг.",
        intro: "Разбираем, откуда приходят заявки, кто отвечает за первый контакт и где теряются обращения. Затем подключаем формы и другие согласованные источники, задаём правила распределения, напоминания и отчётность. Процесс можно построить на вашей CRM или спроектировать отдельную систему под команду."
      },
      ro: {
        heading: "Automatizarea vânzărilor și a cererilor în CRM",
        title: "Automatizare CRM și gestionarea cererilor în Moldova",
        description: "Automatizăm gestionarea cererilor în CRM pentru firme din Chișinău și Moldova: formulare, repartizare, notificări și rapoarte pe surse.",
        summary: "Automatizăm gestionarea cererilor în CRM pentru firme din Chișinău și din toată Moldova. Cererile din canalele conectate intră în procesul de vânzare, sunt repartizate și primesc un pas următor clar.",
        intro: "Verificăm de unde vin cererile, cine răspunde la primul contact și unde se pierd solicitările. Conectăm formularele și celelalte surse convenite, apoi configurăm regulile de repartizare, notificările și rapoartele. Putem lucra cu CRM-ul existent sau proiecta un sistem pentru echipa ta."
      }
    }
  }
};

export function getPriorityServiceSeo(slug: string, locale: Locale) {
  const service = serviceSeo[slug];
  if (!service || locale === "en") return undefined;

  const copy = service.copy[locale];
  return {
    ...copy,
    structuredData: {
      "@context": "https://schema.org",
      "@type": "Service",
      name: copy.heading,
      description: copy.description,
      provider: { "@type": "Organization", name: "AlfaRank", url: "https://alfarank.com/" },
      areaServed: { "@type": "Country", name: "Moldova" }
    }
  };
}
