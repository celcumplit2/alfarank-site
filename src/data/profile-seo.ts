import type { Locale } from "@/data/i18n";

type ProfileCopy = {
  heading: string;
  description: string;
};

const profileCopy: Partial<Record<string, Record<Locale, ProfileCopy>>> = {
  "business-workflow-system": {
    en: { heading: "Business workflow system architecture", description: "See how a business workflow system connects requests, responsibilities, approvals, records and the tools your team already uses." },
    ro: { heading: "Arhitectura unui sistem de fluxuri de lucru", description: "Vezi cum sunt legate cererile, responsabilitățile, aprobările și datele într-un sistem care se conectează la instrumentele echipei." },
    ru: { heading: "Архитектура системы рабочих процессов", description: "Как связать задачи, роли, согласования и рабочие данные в единой системе и подключить инструменты, которыми уже пользуется команда." }
  },
  "ai-media-production-system": {
    en: { heading: "AI media production system architecture", description: "See how briefs, media assets, generation, editorial approvals and exports fit together in an AI-assisted video and media workflow." },
    ro: { heading: "Arhitectura producției media cu IA", description: "Vezi cum se leagă briefurile, materialele sursă, generarea, aprobarea editorială și exportul în producția video și media asistată de IA." },
    ru: { heading: "Архитектура медиапроизводства с ИИ", description: "Как связать брифы, исходные материалы, генерацию, редакторскую проверку и экспорт в одном процессе производства видео и медиа." }
  },
  "content-automation-workflows": {
    en: { heading: "How an editorial workflow is structured", description: "See how briefs, production queues, editor roles, review states and CMS handoff work together in an automated editorial workflow." },
    ro: { heading: "Cum este organizat un flux editorial", description: "Vezi cum funcționează împreună briefurile, cozile de producție, rolurile editoriale, stările de verificare și predarea în CMS." },
    ru: { heading: "Как устроен редакционный процесс", description: "Как черновики, очереди, роли редакторов и статусы проверки связываются с публикацией в CMS в автоматизированном редакционном процессе." }
  },
  "ecommerce-system": {
    en: { heading: "Product catalogue and feed management", description: "See how an existing online store can manage product attributes, marketplace feeds, stock and pricing data in one catalogue workflow." },
    ro: { heading: "Gestionarea catalogului și a feedurilor de produse", description: "Vezi cum un magazin online existent poate administra atributele produselor, feedurile pentru marketplace, stocurile și prețurile într-un singur flux." },
    ru: { heading: "Управление товарным каталогом и фидами", description: "Как связать атрибуты товаров, фиды для маркетплейсов, остатки и цены в едином процессе для действующего интернет-магазина." }
  },
  "wordpress-tools": {
    en: { heading: "Architecture of WordPress admin tools", description: "See how custom content types, admin screens, scheduled imports and publishing approvals fit together in a WordPress installation." },
    ro: { heading: "Arhitectura instrumentelor de administrare WordPress", description: "Vezi cum se leagă tipurile de conținut, ecranele de administrare, importurile programate și aprobările de publicare în WordPress." },
    ru: { heading: "Как устроены инструменты администрирования WordPress", description: "Как связать типы контента, экраны администрирования, импорт по расписанию и согласование публикаций внутри WordPress." }
  },
  "data-audit-ranking-systems": {
    en: { heading: "Data audit and scoring system architecture", description: "See how a data audit system collects records, normalizes fields, scores findings and turns them into prioritized reports." },
    ro: { heading: "Arhitectura unui sistem de audit și evaluare a datelor", description: "Vezi cum un sistem de audit colectează înregistrări, normalizează câmpuri, evaluează rezultatele și le transformă în rapoarte prioritizate." },
    ru: { heading: "Архитектура системы аудита и оценки данных", description: "Как система аудита собирает записи, нормализует поля, оценивает находки и формирует отчёты с приоритетами." }
  },
  "service-businesses": {
    en: { heading: "Digital workflows for service businesses", description: "Connect service enquiries, assignment, CRM follow-up and delivery reporting so your team can see who owns each request and what happens next." },
    ro: { heading: "Fluxuri digitale pentru firme de servicii", description: "Leagă cererile, repartizarea, urmărirea în CRM și raportarea prestării, astfel încât echipa să vadă cine răspunde și care este pasul următor." },
    ru: { heading: "Цифровые процессы для компаний сферы услуг", description: "Свяжите заявки, распределение по сотрудникам, работу в CRM и контроль оказания услуг. Ответственный и следующий шаг видны по каждому обращению." }
  },
  ecommerce: {
    en: { heading: "Digital operations for online retailers", description: "Connect product data, marketplaces, stock and pricing for a retail team that sells through several channels and manages a growing catalogue." },
    ro: { heading: "Sisteme digitale pentru comerțul online", description: "Conectează datele despre produse, marketplace-urile, stocurile și prețurile pentru echipele care vând prin mai multe canale și gestionează cataloage în creștere." },
    ru: { heading: "Цифровые процессы для онлайн-ритейла", description: "Свяжите данные о товарах, маркетплейсы, остатки и цены, если команда ведёт растущий каталог и продаёт через несколько каналов." }
  },
  "media-content-projects": {
    en: { heading: "Digital tools for media teams and publishers", description: "Plan editorial work, manage media assets and publishing queues, and give editors a clear way to review stories before they go live." },
    ro: { heading: "Sisteme digitale pentru redacții și proiecte media", description: "Planifică activitatea editorială, gestionează materialele media și cozile de publicare și oferă redactorilor un proces clar de verificare." },
    ru: { heading: "Цифровые инструменты для редакций и медиа", description: "Планируйте выпуск материалов, ведите медиатеку и очередь публикаций, проверяйте статьи до выхода и отслеживайте результаты." }
  },
  travel: {
    en: { heading: "Digital systems for travel businesses", description: "Build travel catalogues from destination and availability data, keep offers up to date and monitor the sources your business depends on." },
    ro: { heading: "Sisteme digitale pentru companii din turism", description: "Construiește cataloage turistice din date despre destinații și disponibilitate, actualizează ofertele și monitorizează sursele folosite de echipă." },
    ru: { heading: "Цифровые системы для туристического бизнеса", description: "Собирайте каталоги направлений и предложений, обновляйте доступность и следите за источниками, от которых зависит актуальность данных." }
  },
  "local-business": {
    en: { heading: "Local search visibility for small businesses", description: "Connect service listings, reviews and location information with pages where nearby customers can find the right service and make an enquiry." },
    ro: { heading: "Vizibilitate în căutarea locală pentru firme", description: "Leagă fișele firmei, recenziile și informațiile despre locație de paginile unde clienții din apropiere găsesc serviciul potrivit și trimit o cerere." },
    ru: { heading: "Видимость малого бизнеса в локальном поиске", description: "Свяжите карточки компании, отзывы и данные о местоположении со страницами, на которых клиенты рядом могут найти услугу и оставить заявку." }
  },
  "saas-mvp": {
    en: { heading: "Digital systems for SaaS teams and MVPs", description: "Plan onboarding, user roles, data models and admin tools for the first usable release of a SaaS product, then test them with early users." },
    ro: { heading: "Sisteme digitale pentru produse SaaS și MVP", description: "Definește primii pași ai utilizatorului, rolurile, modelul de date și administrarea pentru prima versiune utilizabilă a unui produs SaaS." },
    ru: { heading: "Цифровые системы для SaaS и MVP", description: "Определите первые шаги пользователя, роли, модель данных и администрирование для первой рабочей версии SaaS-продукта." }
  },
  agencies: {
    en: { heading: "Digital workflows for agencies", description: "Give account teams and clients a shared view of work with client dashboards, white-label reports and repeatable content production workflows." },
    ro: { heading: "Fluxuri digitale pentru agenții", description: "Oferă echipelor și clienților o imagine comună asupra proiectelor, cu tablouri de bord, rapoarte sub marca agenției și fluxuri de producție de conținut." },
    ru: { heading: "Цифровые процессы для агентств", description: "Сведите работу с клиентами в понятный процесс с клиентскими кабинетами, отчётами под брендом агентства и повторяемым выпуском контента." }
  },
  "data-heavy-businesses": {
    en: { heading: "Data workflows for multi-source operations", description: "Organize data from many sources, resolve inconsistent records and deliver dependable alerts and reports to the teams that use them." },
    ro: { heading: "Fluxuri de lucru cu date din surse multiple", description: "Organizează datele din mai multe surse, corectează înregistrările neuniforme și transmite alerte și rapoarte echipelor care le folosesc." },
    ru: { heading: "Работа с данными из нескольких источников", description: "Организуйте сбор данных из разных источников, устраните расхождения в записях и передавайте рабочим командам надёжные оповещения и отчёты." }
  }
};

export function getProfileCopy(slug: string, locale: Locale) {
  return profileCopy[slug]?.[locale];
}
