import type { Locale } from "@/data/i18n";

type Scenario = { name: string; action?: string; firstStep: string; check: string };
type LocalGuide = { prompt: string; scenarios: readonly [Scenario, Scenario] };

const guides: Partial<Record<string, Record<Locale, LocalGuide>>> = {
  "web-product-development": {
    ru: {
      prompt: "Новый сайт или переезд со старого?",
      scenarios: [
        { name: "Первый сайт компании", firstStep: "У компании уже есть услуги и примеры работ, но клиенты просят прислать описание и цены в мессенджер.", check: "Соберём на одной странице условия, примеры и запись на консультацию. По вопросам первых посетителей станет понятно, какие услуги вынести в отдельные разделы.", action: "Обсудить первый сайт" },
        { name: "Перенос действующего сайта", firstStep: "Клиенты приходят из поиска и по старым ссылкам. При переходе на новую платформу важно сохранить эти точки входа.", check: "Составим карту переноса, настроим переходы со старых адресов и проверим заявки до и после переключения домена.", action: "Спланировать перенос" }
      ]
    },
    ro: {
      prompt: "De unde pornim cu site-ul tău?",
      scenarios: [
        { name: "Lansăm un site nou", firstStep: "Pornim de la serviciile prioritare, întrebările clienților și proiectele relevante. Schițăm structura paginilor și primul traseu până la cerere.", check: "Testăm pe telefon că vizitatorul găsește serviciul, vede un proiect și trimite o cerere de test. Echipa verifică dacă poate actualiza pagina în CMS." },
        { name: "Migrăm un site existent", firstStep: "Inventariem adresele, limbile, linkurile primite și formularele. Stabilim ce pagini păstrăm, comasăm sau redirecționăm.", check: "Testăm redirecționările 301, versiunile lingvistice și livrarea cererilor. Agreăm mutarea pe domeniul de producție și verificarea de după lansare." }
      ]
    },
    en: {
      prompt: "Where are we starting from?",
      scenarios: [
        { name: "Build a new website", firstStep: "Share your priority services, common customer questions and relevant work. We use them to map the pages and prototype a route to an enquiry.", check: "On a phone, a visitor can find the service, open a case study and send a test enquiry. Your team checks that it can update a page in the CMS." },
        { name: "Migrate an existing website", firstStep: "Inventory current URLs, languages, inbound links and forms. Agree which pages to retain, consolidate or redirect.", check: "Check the 301 map, language counterparts and form delivery. Agree the domain cutover and post-launch checks." }
      ]
    }
  },
  "ecommerce-systems": {
    ru: {
      prompt: "Когда покупатель узнает окончательную сумму?",
      scenarios: [
        { name: "После звонка менеджера", firstStep: "Стоимость зависит от замера, комплектации или условий подъёма. До звонка можно показать цену товара и отдельно обозначить, что требует расчёта.", check: "В заявке будут выбранный вариант и вопросы для уточнения. Менеджер согласует сумму до оплаты.", action: "Настроить заказ со звонком" },
        { name: "Сразу в корзине", firstStep: "У товара есть цена, а стоимость услуг можно рассчитать по адресу и параметрам заказа. Покупатель готов заплатить на сайте.", check: "Свяжем корзину с платёжным сервисом и складом. Проверим, как возвращается резерв при отмене и что видит клиент после отказа банка.", action: "Обсудить онлайн-оплату" }
      ]
    },
    ro: {
      prompt: "Cum vrei să finalizeze clientul comanda?",
      scenarios: [
        { name: "Comandă confirmată de manager", firstStep: "Pornim de la o categorie și câteva fișe de produs. Clientul trimite comanda din coș, iar managerul confirmă stocul, livrarea și suma.", check: "În comanda de probă coincid codul, varianta și cantitatea. Clientul știe când va primi confirmarea și în ce moment plătește." },
        { name: "Plată online și integrare cu gestiunea", firstStep: "Stabilim furnizorul de plăți, condițiile de livrare și sursa stocului. Pentru 1C sau alt sistem, verificăm schimbul de date pe un eșantion de produse și comenzi.", check: "În mediul de test verificăm plata reușită, plata refuzată, anularea, stocul și starea comenzii. Agreăm ce se întâmplă când sincronizarea eșuează." }
      ]
    },
    en: {
      prompt: "How should people place an order?",
      scenarios: [
        { name: "Basket with staff confirmation", firstStep: "Start with a category and a sample of products. The customer sends an order request from the basket, and staff confirm availability, delivery and the total.", check: "The test request has the right SKU, variant and quantity. The buyer understands when the order is confirmed and when payment is due." },
        { name: "Online payment and stock integration", firstStep: "Agree on the payment provider, delivery rules and inventory source. If the store needs an ERP or 1C, check the exchange format against sample products and orders first.", check: "Test successful and failed payments, cancellation, stock and order states in the test environment. Agree how the store should handle a sync failure." }
      ]
    }
  },
  "automate-lead-processing": {
    ru: {
      prompt: "Где прерывается работа с клиентом?",
      scenarios: [
        { name: "Заявки приходится переносить вручную", firstStep: "Менеджер копирует телефон и комментарий из письма в CRM. Источник обращения теряется, а при повторной отправке появляются дубли.", check: "Подключим форму напрямую. В карточке сохранятся выбранная услуга и источник, а повторная отправка с тем же номером не создаст вторую сделку.", action: "Подключить сайт к CRM" },
        { name: "После звонка никто не ведёт сделку", firstStep: "Обращение уже в CRM, но после разговора неясно, кто отправит предложение и в какой день нужно связаться с клиентом.", check: "Настроим сроки, назначение сотрудников и список просроченных задач. Руководитель сможет увидеть сделки без следующего действия.", action: "Настроить работу отдела" }
      ]
    },
    ro: {
      prompt: "Ce vrei să schimbi în lucrul cu cererile?",
      scenarios: [
        { name: "Conectăm site-ul la CRM-ul existent", firstStep: "Începem cu un formular. Mapăm câmpurile și etapele, păstrăm sursa, repartizăm cererea și stabilim cum recunoaștem contactele repetate.", check: "Cererea intră în fluxul corect, revenirea clientului urmează regula stabilită, iar responsabilul vede acțiunea următoare." },
        { name: "Definim un flux de vânzări adaptat echipei", firstStep: "Folosim o oportunitate reală ca model pentru etape, acces și acțiunile neacoperite. Verificăm dacă putem extinde CRM-ul sau este nevoie de o interfață dedicată.", check: "Parcurgem traseul de la cerere până la transferul contactului. Testăm termenul depășit, schimbarea responsabilului și accesul echipei la date." }
      ]
    },
    en: {
      prompt: "What needs to change in your lead workflow?",
      scenarios: [
        { name: "Connect your forms to an existing CRM", firstStep: "Start with one form. Map fields and stages, retain the source, assign an owner and decide how to handle a repeat contact.", check: "A new enquiry reaches the intended pipeline, a repeat follows the agreed rule, and the owner can see the next action." },
        { name: "Build a sales workflow around your process", firstStep: "Walk through a real opportunity: stages, access and tasks the current system cannot handle. Check whether to extend the CRM or give the team a dedicated interface.", check: "Rehearse the route from enquiry to handover. Test overdue follow-up, reassignment and whether staff can only access the records they need." }
      ]
    }
  },
  "build-internal-tools": {
    ru: {
      prompt: "Где команде нужна общая версия данных?",
      scenarios: [
        { name: "Вместо нескольких копий таблицы", firstStep: "Отделы ведут списки отдельно. Одна и та же запись расходится по нескольким файлам, и перед отчётом приходится сверять правки.", check: "Перенесём записи в общий реестр. Для каждой строки будут видны источник, автор изменения и время последнего обновления.", action: "Обсудить общий реестр" },
        { name: "При согласовании документов", firstStep: "Прайс или предложение проходит через нескольких сотрудников. Комментарии остаются в переписке, и клиенту легко отправить старый файл.", check: "Свяжем замечания с версией документа. Перед выгрузкой сотрудник увидит, какой вариант согласован и кто его утвердил.", action: "Настроить согласование" }
      ]
    },
    ro: {
      prompt: "Ce activitate manuală vrei să muți într-un instrument intern?",
      scenarios: [
        { name: "Registru comun în locul tabelelor trimise", firstStep: "Dăm fiecărei înregistrări un identificator și stabilim câmpurile editabile și accesul operatorului și al coordonatorului.", check: "Verificăm erorile la import, drepturile de editare și exportul în formatul convenit." },
        { name: "Verificarea și emiterea documentelor", firstStep: "Lucrăm pe exemple anonimizate și stabilim șablonul, versiunile și cine verifică o corecție înainte de emitere.", check: "Parcurgem un caz obișnuit și o excepție, de la fișierul de intrare până la export. Verificăm istoricul și cine a modificat documentul." }
      ]
    },
    en: {
      prompt: "Which manual task should the tool take over?",
      scenarios: [
        { name: "A shared register instead of passing sheets around", firstStep: "Give each record a stable identifier. Agree editable fields, import format and the difference between operator and manager access.", check: "An import shows errors by row. The operator can edit permitted fields and export the agreed view." },
        { name: "Review and release documents", firstStep: "Use anonymised samples to define templates, versions, and who checks a correction before release.", check: "Run one normal item and one exception from intake to export. Confirm the team can find the final version and trace who changed it." }
      ]
    }
  },
  "build-data-monitoring-system": {
    ru: {
      prompt: "Когда нужно вмешательство сотрудника?",
      scenarios: [
        { name: "Появилось выгодное предложение", firstStep: "Закупщик ждёт снижения цены или поступления редкой позиции. Ему важны конкретное изменение и время, пока предложение доступно.", check: "После повторной проверки отправим прежнюю и новую цену, время и ссылку. Одну и ту же находку исключим из следующей сводки.", action: "Настроить оповещения" },
        { name: "Выгрузка выглядит неполной", firstStep: "Вместо нескольких тысяч строк пришло несколько десятков. Автоматическая загрузка такого файла может обнулить остатки на витрине.", check: "Зададим допустимое отклонение. При превышении порога остановим импорт, сохраним последнюю принятую версию и уведомим ответственного.", action: "Проверять выгрузки" }
      ]
    },
    ro: {
      prompt: "La ce schimbare vrei să reacționezi?",
      scenarios: [
        { name: "Urmărim prețuri și înregistrări noi", firstStep: "Alegem o sursă accesibilă, stabilim cheia de identificare și definim pragul și contextul alertei.", check: "Testăm pe date istorice. Schimbarea produce o alertă cu sursă, iar un rezultat neschimbat nu trimite din nou același mesaj." },
        { name: "Verificăm datele înainte de prelucrare", firstStep: "Stabilim cum recunoaștem o lipsă, un duplicat sau un import eșuat, când repetăm verificarea și cine primește sarcina.", check: "Folosim un set de probă cu erori. Separăm sursa indisponibilă de rezultatul zero și verificăm destinatarul alertei." }
      ]
    },
    en: {
      prompt: "Which change should your team act on?",
      scenarios: [
        { name: "Track prices or newly available records", firstStep: "Start with a permitted source, define record identity and agree the threshold and context of an alert.", check: "Run historical examples. A real change alerts with a source link; an unchanged record does not send another alert." },
        { name: "Validate data before a team uses it", firstStep: "Define a missing value, a duplicate or a failed import. Decide when to retry and who owns the exceptions.", check: "Run a deliberately imperfect sample. Separate a failed source from a genuine zero result and verify the recipient of the alert." }
      ]
    }
  },
  "wordpress-api-integrations": {
    ru: {
      prompt: "Где должна работать новая функция?",
      scenarios: [
        { name: "В редакторе WordPress", firstStep: "Автору нужно заметить повтор до публикации, увидеть фрагмент в контексте и решить, стоит ли менять текст.", check: "Добавим подсказку рядом с записью. Редактор сможет вернуться к исходному абзацу и сохранить статью без автоматической замены.", action: "Обсудить редактор" },
        { name: "Между формой сайта и CRM", firstStep: "Посетитель выбрал филиал, а заявку получил общий отдел. Разные названия филиалов в форме и CRM мешают распределять обращения.", check: "Свяжем каждый вариант с кодом филиала в CRM. Для неизвестного кода согласуем отдельную очередь, чтобы заявку увидел оператор.", action: "Подключить форму к CRM" }
      ]
    },
    ro: {
      prompt: "Ce funcție îți lipsește în WordPress?",
      scenarios: [
        { name: "Un instrument nou în administrare", firstStep: "Definim acțiunea editorului, rolurile și formularul. Înainte să alegem soluția verificăm versiunile WordPress și PHP și modulele instalate.", check: "Testăm rolurile și salvarea pe o copie de probă. Agreăm pașii de instalare și revenire dacă actualizarea nu trece testele." },
        { name: "Schimb de date cu un serviciu extern", firstStep: "Verificăm contractul API pe exemple anonimizate. Stabilim câmpurile obligatorii, repetările, jurnalul de erori și accesul.", check: "Testăm transmiterea reușită, timeout-ul și răspunsul cu eroare. O repetare nu trebuie să creeze un duplicat." }
      ]
    },
    en: {
      prompt: "What is missing from your WordPress setup?",
      scenarios: [
        { name: "Add a tool to the admin area", firstStep: "Describe the editor's action, roles and fields. Check the WordPress and PHP versions and existing plugins before choosing how to extend the site.", check: "Test permissions and data saves on a staging copy. Agree the install and rollback steps before updating production." },
        { name: "Exchange data with an external service", firstStep: "Review the API contract with anonymised samples. Agree required fields, retries, logging and who manages access.", check: "Test success, timeout and error responses using test credentials. Verify a retry does not create a duplicate." }
      ]
    }
  },
  "seo-content-infrastructure": {
    ru: {
      prompt: "Что изменилось на сайте?",
      scenarios: [
        { name: "Каталог вырос, а часть товаров не находится", firstStep: "Один товар доступен по нескольким ссылкам. Фильтры создают новые адреса, и в поиске появляется страница с неподходящей подборкой.", check: "Сопоставим выдачу, внутренние ссылки и основные адреса страниц. Отметим полезные подборки и дубли, которые создаёт шаблон.", action: "Разобрать каталог" },
        { name: "Сменились адреса или добавился язык", firstStep: "После переезда старая ссылка ведёт на главную или выбор румынского языка сбрасывает посетителя в начало каталога.", check: "Для старых адресов подготовим таблицу переходов. Для переводов проверим соответствие страниц и ссылки в обе стороны.", action: "Проверить перенос" }
      ]
    },
    ro: {
      prompt: "Ce trebuie verificat acum în căutare?",
      scenarios: [
        { name: "Audit tehnic pentru un catalog mare", firstStep: "Pornim de la sitemap, un eșantion din Search Console și pagini de același tip. Verificăm adresele filtrate, paginarea, etichetele canonice și legăturile interne.", check: "Primești corecții grupate pe tipuri de pagini și o metodă de verificare pentru fiecare regulă. Impresiile și clicurile se urmăresc după implementare." },
        { name: "Migrare sau lansarea unor limbi noi", firstStep: "Inventariem paginile, intrările importante din căutare și perechile lingvistice. Pregătim redirecționările și regulile de indexare.", check: "Înainte de lansare verificăm un eșantion de adrese, redirecționări și echivalențe între limbi. După lansare urmărim erorile și evoluția pe grupuri." }
      ]
    },
    en: {
      prompt: "What needs checking in search right now?",
      scenarios: [
        { name: "Audit a large catalogue", firstStep: "Start with a sitemap, a Search Console sample and pages from a shared template. Compare filter URLs, pagination, canonicals and internal discovery.", check: "Get fixes grouped by page type and a way to test each rule on representative URLs. Measure impressions and clicks separately after implementation." },
        { name: "Migrate a site or launch new languages", firstStep: "Inventory the existing pages, important search entry points and language pairs. Agree the redirects and indexing rules for the new structure.", check: "Check a set of destinations, redirects and language counterparts before launch. Monitor errors and performance by page group afterwards." }
      ]
    }
  },
  "3d": {
    ru: {
      prompt: "Какое действие человек должен выполнить в 3D?",
      scenarios: [
        { name: "Рассмотреть и настроить товар", firstStep: "Начинаем с одной модели и таблицы вариантов. Решаем, какие цвета, ткани и размеры может менять покупатель и нужно ли передать выбор в корзину или заявку.", check: "На телефоне открываем товар, меняем два параметра и проверяем данные, полученные менеджером. Проверяем статичную карточку на устройстве без WebGL." },
        { name: "Пройти тренировку или игровой сценарий", firstStep: "Выбираем один эпизод и понятную задачу. Фиксируем управление, правильный результат, ошибки и то, что должен увидеть инструктор или игрок.", check: "Тестовый участник проходит эпизод на согласованном устройстве. Разбираем, понятно ли управление и сохраняется ли предусмотренный результат." }
      ]
    },
    ro: {
      prompt: "Ce trebuie să poată face utilizatorul în 3D?",
      scenarios: [
        { name: "Explorează și configurează un produs", firstStep: "Pornim de la un model și de la tabelul de variante. Stabilim ce poate schimba cumpărătorul și ce alegere trebuie să apară în coș sau în cerere.", check: "Pe telefon schimbăm doi parametri și verificăm datele primite de echipă. Testăm fișa statică pe un dispozitiv fără WebGL." },
        { name: "Parcurge un scenariu de instruire sau de joc", firstStep: "Alegem un episod și o sarcină. Stabilim comenzile, rezultatul corect, greșelile posibile și informațiile pe care trebuie să le vadă utilizatorul sau instructorul.", check: "Un participant parcurge episodul pe dispozitivul convenit. Verificăm dacă înțelege comenzile și dacă rezultatul se păstrează conform cerinței." }
      ]
    },
    en: {
      prompt: "What should the person do in 3D?",
      scenarios: [
        { name: "Explore and configure a product", firstStep: "Start with one model and a table of choices. Decide which materials and dimensions shoppers can change and what should pass to the basket or enquiry.", check: "Change two options on a phone and verify what the team receives. Check that the static product page works on a device without WebGL." },
        { name: "Complete a training exercise or game sequence", firstStep: "Choose one episode and a task. Agree controls, expected outcomes, possible mistakes and what the instructor or player should see.", check: "A test participant completes the episode on an agreed device. Check that the controls are understandable and the required outcome is recorded." }
      ]
    }
  }
};

export function getServiceDecisionGuide(slug: string, locale: Locale) {
  return guides[slug]?.[locale];
}
