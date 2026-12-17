import type { Locale } from "@/data/i18n";

type Question = { question: string; answer: string };
type Answers = Record<Locale, readonly [Question, Question, ...Question[]]>;

const buyerQuestions: Partial<Record<string, Answers>> = {
  "web-product-development": {
    ru: [
      { question: "Смогу ли я сам добавить новую услугу?", answer: "Для услуг с одинаковой структурой подготовим шаблон. Вы заполните название, описание и цену, добавите фотографии и выберете язык. Перед передачей сайта проверим, что сотрудник может сам создать и опубликовать страницу." },
      { question: "Можно запустить сайт, пока готовы материалы только по одной услуге?", answer: "Да, если на странице уже есть условия, пример работы и способ оставить заявку. Остальные услуги добавим в меню по мере готовности. Так посетитель не попадёт из поиска в пустой раздел." },
      { question: "Когда можно назвать дату запуска?", answer: "После того как согласуем список страниц, языки, ответственных за материалы и внешние подключения. Для действующего сайта отдельно назначим время переноса и проверку форм после смены домена или сервера." }
    ],
    ro: [
      { question: "Cine actualizează site-ul după lansare?", answer: "Stabilim ce pagini, servicii sau produse poate edita echipa ta. La predare, editorul publică o înregistrare de probă în CMS. Agreăm de la început accesul, domeniul, găzduirea și felul în care oferim suport." },
      { question: "Putem începe cu câteva pagini?", answer: "Da. Prima versiune poate include serviciul principal, proiecte, contact și un formular. Agreăm înainte de dezvoltare materialele necesare la lansare și unde se vor adăuga ulterior catalogul sau versiunile lingvistice." },
      { question: "Cât durează realizarea unui site?", answer: "Stabilim termenul după ce definim prima versiune și verificăm ce texte, fotografii, traduceri și accesuri sunt disponibile. Dacă ai o dată de lansare, menționeaz-o în cerere. Putem stabili din timp ce pagini și funcții trebuie să fie gata atunci." }
    ],
    en: [
      { question: "Who can update the site after launch?", answer: "Agree what your team needs to edit. During handover, an editor publishes a sample entry in the CMS. Confirm accounts, the domain, hosting and the support arrangement before work starts." },
      { question: "Can we start with a small site?", answer: "Yes. A first release can cover one core service, examples of work, contact information and an enquiry form. Decide what content is needed for launch and where a catalogue or extra languages can be added." },
      { question: "How long does a website take to build?", answer: "We agree a schedule once we know what the first release needs and which copy, photos, translations and accounts are ready. Mention any launch date in your enquiry so we can agree which pages and features need to be live by then." }
    ]
  },
  "ecommerce-systems": {
    ru: [
      { question: "Что будет со ссылками на товары из рекламы и закладок?", answer: "Сохраняем действующие адреса, где это возможно. При изменении ссылки на товар настраиваем постоянное перенаправление на его новую карточку. Проверяем, что у покупателя открывается нужная модель на выбранном языке." },
      { question: "Можно начать с заказов по телефону и подключить оплату позже?", answer: "Да. Сначала покупатель отправляет корзину, а менеджер связывается с ним для подтверждения. После подключения платёжного сервиса проверим, что при повторной попытке оплаты сохраняется номер заказа." },
      { question: "Как продавать один товар в зале и на сайте?", answer: "Согласуем, где хранится доступное количество и в какой момент товар резервируется. Если касса передаёт продажи с задержкой, для последнего экземпляра можно запросить подтверждение менеджера до оплаты." }
    ],
    ro: [
      { question: "Ce se întâmplă cu adresele produselor când refacem magazinul?", answer: "Pregătim o hartă a adreselor înainte de migrare. Păstrăm URL-urile existente unde se poate. Dacă o adresă se schimbă, o redirecționăm către fișa corespunzătoare și verificăm legătura înainte de lansare." },
      { question: "Putem lansa magazinul înainte de plata online?", answer: "Da. Comanda poate ajunge la manager pentru confirmarea stocului, sumei și livrării. Pentru plata online, agreăm din timp furnizorul și testele. Termenul depinde și de activarea contului la furnizor." },
      { question: "Putem oferi ridicare în Chișinău și livrare în Moldova?", answer: "Da. Pentru ridicare stabilim punctele și programul, iar pentru livrare, zonele, tarifele și eventualele limite de dimensiune. Înainte de lansare facem câte o comandă de test pentru fiecare opțiune și verificăm totalul și datele care ajung la echipă." }
    ],
    en: [
      { question: "What happens to existing product URLs when we rebuild the store?", answer: "We map the addresses before migration. We keep working product URLs where possible. If an address changes, we redirect it to the matching product page and test the link before launch." },
      { question: "Can we launch before accepting online payments?", answer: "Yes. A staff member can confirm availability, the amount and delivery from a submitted order. For online payment, agree on the provider and test steps upfront. Activation also depends on the provider account being ready." },
      { question: "Can we offer both collection and delivery?", answer: "Yes. We agree collection points and opening hours, delivery zones and rates, and any size limits. Before launch we place one test order for each method and check the total and the details your team receives." }
    ]
  },
  "automate-lead-processing": {
    ru: [
      { question: "Можно оставить нашу CRM и изменить только обработку входящих?", answer: "Да, если она позволяет создавать обращения, назначать сотрудников и передавать нужные поля. Сначала проверяем эти действия на одной форме. Если чего-то не хватает, покажем, где потребуется доработка." },
      { question: "Как сохранить историю звонков при переносе базы?", answer: "Начнём с нескольких клиентов, у которых есть сделки, заметки и звонки. После пробного переноса сверим даты, авторов и связь каждого разговора со сделкой. Если старая система не выгружает часть истории, договоримся, как оставить к ней доступ." },
      { question: "Можно ли привязать оплату к конкретной заявке?", answer: "Да, когда заказ и платёж имеют общий номер или другую однозначную связь. Если один клиент оплачивает несколько заказов, совпадения телефона недостаточно. Платежи без номера лучше оставить на ручную сверку." }
    ],
    ro: [
      { question: "Trebuie să înlocuim CRM-ul existent?", answer: "Verificăm fluxul și integrările disponibile. Dacă sistemul are câmpurile, rolurile și API-ul potrivit, conectăm întâi un canal și testăm procesul. Luăm în calcul o interfață separată pentru operațiunile pe care CRM-ul actual nu le acoperă." },
      { question: "Cum transferăm baza veche de clienți?", answer: "Agreăm separat migrarea. Un eșantion anonimizat ne ajută să mapăm câmpurile și să definim regulile pentru duplicate. Înainte de importul complet, verificăm responsabilii, stările și datele necesare echipei." },
      { question: "Din ce canale putem trimite cereri în CRM?", answer: "Putem începe cu formularul de pe site sau cu e-mailul. Pentru mesagerie, reclame și telefonie verificăm întâi accesul și opțiunile serviciului folosit. Trimitem o cerere de test din fiecare canal conectat și verificăm în CRM sursa, datele de contact și responsabilul." }
    ],
    en: [
      { question: "Do we have to replace our current CRM?", answer: "Review the pipeline and the available integrations first. If the fields, roles and API are sufficient, connect one channel and test the workflow. Consider a dedicated interface for work the existing system cannot represent." },
      { question: "Can you move existing contacts?", answer: "Agree on migration as a distinct scope. An anonymised sample helps map fields and agree how to handle duplicates. Before the full import, check that ownership, status and records needed by staff are preserved." },
      { question: "Which enquiry channels can feed the CRM?", answer: "We can start with a website form or email. For messaging, ads or phone systems, we check access and what the provider supports first. For each connected channel, we send one test enquiry and verify the source, contact details and owner in the CRM." }
    ]
  },
  "build-internal-tools": {
    ru: [
      { question: "Можно ли продолжать работу в Excel во время внедрения?", answer: "Да. На время пробного запуска выбираем одну таблицу, в которой сотрудники продолжают вносить изменения. Согласуем время последней выгрузки и сверим строки, добавленные после первого импорта." },
      { question: "Кто увидит черновик до согласования?", answer: "Права зависят от роли и отдела. Например, сотрудник видит свои документы, руководитель — документы своего отдела, а клиент получает только утверждённый файл. Эти ограничения проверяем и при открытии документа по прямой ссылке." },
      { question: "Что произойдёт, если изменится шаблон прайса?", answer: "Если нужно регулярно менять логотип, подпись или порядок колонок, предусмотрим эти настройки в редакторе. Изменение формулы скидки или правил согласования потребует отдельной проверки на контрольном прайсе." }
    ],
    ro: [
      { question: "Ce informații sunt utile pentru estimare?", answer: "Arată un exemplu anonimizat din activitatea curentă: datele de intrare, decizia angajatului și rezultatul dorit. Precizează cine participă și ce sisteme trebuie păstrate. Exemplul este mai util decât o listă de ecrane." },
      { question: "Vor vedea angajații înregistrările altor roluri?", answer: "Stabilim regulile pe roluri și le testăm separat. Pe o copie de probă verificăm ce înregistrări și acțiuni sunt permise fiecărui rol. Agreăm cine poate exporta datele sau vedea istoricul." },
      { question: "Putem importa date din Excel sau Google Sheets?", answer: "Da. Începem cu o copie a tabelului și câteva rânduri reprezentative. Stabilim ce câmpuri, relații și stări păstrăm și cum tratăm valorile lipsă sau duplicatele. După importul de probă, comparăm numărul de înregistrări și verificăm manual câteva dintre ele în aplicație." }
    ],
    en: [
      { question: "What should we provide for an estimate?", answer: "Share one anonymised example: what comes in, what a staff member decides and what should come out. Name the people involved and the systems you need to keep. This tells us more than a list of screens." },
      { question: "Can staff see records owned by other roles?", answer: "Define access by role and test it separately. Verify visible records and permitted actions for each role in a test copy. Agree who can export records and see change history." },
      { question: "Can we move our data from Excel or Google Sheets?", answer: "Yes. Start with a copy of the spreadsheet and a few representative rows. Agree which fields, relationships and statuses to carry over and how to handle blanks and duplicates. After a trial import, compare record counts and check selected rows in the new application." }
    ]
  },
  "build-data-monitoring-system": {
    ru: [
      { question: "Можно ли получать одну сводку вместо десятков сообщений?", answer: "Да. Например, снижение цены на ключевой товар отправляем сразу, а остальные изменения объединяем в утренний отчёт. В нём указываем время проверки, прежнее и новое значения." },
      { question: "Как узнать, что сам мониторинг перестал работать?", answer: "Для каждого источника задаём срок, к которому ожидаем новую проверку. Если он прошёл, а результата нет, ответственный получает отдельное предупреждение о пропуске. Для контроля полного отказа проверку расписания нужно запускать независимо от сборщика." },
      { question: "Как быстро придёт сообщение о новой цене?", answer: "Если запрос уходит раз в час, изменение сразу после проверки может остаться незамеченным почти час. К этому времени прибавляется повторная проверка. Интервал выбираем с учётом того, как часто поставщик обновляет данные и сколько запросов разрешает." }
    ],
    ro: [
      { question: "Cum evităm alertele repetate?", answer: "Agreăm ce reprezintă același eveniment și când se poate retrimite. De exemplu, o poziție produce o alertă la trecerea pragului, iar următorul mesaj așteaptă o schimbare sau un interval stabilit." },
      { question: "Ce se întâmplă dacă sursa este indisponibilă?", answer: "O sursă indisponibilă trebuie deosebită de o verificare reușită fără schimbări. Definim starea, încercările ulterioare și condiția în care responsabilul trebuie anunțat." },
      { question: "Cât de repede vine alerta după o modificare?", answer: "Întârzierea depinde de frecvența verificărilor și de momentul în care sursa își actualizează datele. Agreăm intervalul necesar pentru fiecare sursă. În testul de acceptanță verificăm când sistemul a detectat schimbarea de probă și când a ajuns mesajul la destinatar." }
    ],
    en: [
      { question: "How do you prevent repeated alerts?", answer: "Agree on what makes an event the same and when it can be sent again. For example, alert on the first threshold crossing and wait for a change or an agreed interval before sending another message." },
      { question: "What happens when a source is unavailable?", answer: "A source failure should look different from a successful check with no changes. Define its status, retry behaviour and the point at which the responsible person should be notified." },
      { question: "How soon will I get an alert after a change?", answer: "The delay depends on how often we check and when the source updates its own data. Agree a suitable interval for each source. For acceptance, check when the system detected a test change and when the recipient received the message." }
    ]
  },
  "wordpress-api-integrations": {
    ru: [
      { question: "Как обновлять WordPress после установки плагина?", answer: "Сначала ставим обновление на копию сайта и повторяем основные действия редактора и менеджера. Если проблема возникла из-за версии PHP, темы или другой надстройки, её можно обнаружить до обновления рабочего сайта." },
      { question: "Для оценки нужен доступ администратора?", answer: "Обычно достаточно версий WordPress и PHP, названия формы и снимка экрана без данных клиентов. Если понадобится воспроизвести ошибку, начнём с тестовой копии и отдельной учётной записи с нужными правами." },
      { question: "Как избежать второй сделки, если CRM долго не отвечает?", answer: "У каждой отправки должен быть свой номер. Если ответ задержался, плагин сверяет этот номер с CRM до повторного создания сделки. Возможность такой проверки зависит от API вашей системы." }
    ],
    ro: [
      { question: "Va funcționa integrarea după actualizarea WordPress?", answer: "Agreăm versiunile WordPress, PHP și modulele relevante. Verificăm actualizarea pe o copie. Pentru versiunile majore viitoare, stabilim cine testează compatibilitatea și ce pași de revenire există." },
      { question: "Aveți nevoie de acces la site pentru estimare?", answer: "O descriere, versiunile, un exemplu anonimizat și documentația API sunt suficiente. Pentru dezvoltare agreăm o copie de test și accesul necesar. Parolele și cheile API nu sunt necesare în formular." },
      { question: "Putem trimite cererile din formularul WordPress existent către CRM?", answer: "Verificăm cum transmite formularul datele și ce câmpuri acceptă CRM-ul. Stabilim când se creează un contact și când se actualizează unul existent. Pe copia de test trimitem o cerere nouă și una repetată și verificăm unde este semnalată eroarea dacă CRM-ul nu răspunde." }
    ],
    en: [
      { question: "What happens after a WordPress update?", answer: "Document supported WordPress, PHP and plugin versions. Test updates on a staging copy. Agree who will verify compatibility with future major releases and how to roll back if a check fails." },
      { question: "Do you need production access for an estimate?", answer: "A description, version list, anonymised example and API documentation are enough. Agree on staging access for development. Passwords and API keys are not needed in the enquiry." },
      { question: "Can our existing WordPress form send enquiries to our CRM?", answer: "We check how the form passes on submissions and which fields your CRM accepts. Agree when to create a contact and when to update an existing one. On staging, test a new and a repeat submission and check where the error is reported if the CRM is unavailable." }
    ]
  },
  "seo-content-infrastructure": {
    ru: [
      { question: "Что получит разработчик по итогам аудита?", answer: "Для каждой ошибки укажем адрес, способ воспроизведения и ожидаемый результат. Если причина в шаблоне, покажем несколько затронутых страниц и контрольный адрес, на котором можно проверить исправление." },
      { question: "Как отличить проблему с переносом от сезонного снижения спроса?", answer: "Сравним группы страниц, у которых сменились адреса, с разделами без изменений. Отдельно посмотрим показы по тем же запросам и языкам за сопоставимые периоды. Если падение затронуло только перенесённые страницы, начнём с проверки переходов." },
      { question: "Почему после исправления страница ещё не появилась в Google?", answer: "Сначала выясним, успел ли поисковый робот повторно обойти страницу. Затем проверим, какой адрес Google выбрал основным. Даже технически доступная страница может остаться вне индекса, если повторяет другую по содержанию." }
    ],
    ro: [
      { question: "Ce primesc la finalul auditului SEO tehnic?", answer: "Agreăm tipurile de pagini. Pentru fiecare notăm problema, un URL de control, prioritatea și verificarea necesară după corecție. Implementarea poate fi estimată separat, în funcție de CMS și volum." },
      { question: "Cum verificăm dacă migrarea a mers conform planului?", answer: "Înainte de mutare fixăm harta adreselor și testăm un eșantion. După lansare reluăm verificarea redirecționărilor, legăturilor și limbilor, apoi urmărim erorile, indexarea și impresiile din Search Console." },
      { question: "De ce nu apare o pagină importantă în Google?", answer: "Pornim de la adresa exactă. În Search Console verificăm starea indexării și adresa canonică aleasă de Google. Testăm separat pagina live, accesul, redirecționările și legăturile din alte pagini. Pe baza acestor verificări stabilim ce corecție testăm prima." }
    ],
    en: [
      { question: "What do you deliver from a technical SEO audit?", answer: "Agree on page types. For each, record the issue, a check URL, priority and the way to retest the fix. Implementation can be estimated separately once the CMS constraints and scope are clear." },
      { question: "How do we check whether a migration went to plan?", answer: "Record the URL map and test a sample before cutover. After launch, recheck redirects, links and languages, then monitor errors, indexing and impressions for important page groups in Search Console." },
      { question: "Why is an important page missing from Google?", answer: "Start with the exact URL. In Search Console, check its indexing status and which URL Google selected as canonical. Separately test the live page, access, redirects and links from other pages. Use those checks to identify the first fix worth testing." }
    ]
  },
  "3d": {
    ru: [
      { question: "Какие исходники подойдут для оценки?", answer: "Для товара подойдут фотографии с нескольких сторон, размеры, варианты материалов или готовая CAD/3D-модель. Для тренажёра пришлите описание одного упражнения, правильный результат, допустимые ошибки и целевые устройства." },
      { question: "Что увидят посетители без поддержки WebGL?", answer: "Заранее согласуем запасной вариант: кадры, короткое видео или обычную галерею со ссылкой на товар или форму. На приёмке проверяем этот путь отдельно от интерактивной сцены." },
      { question: "Что мы получим для будущих правок сцены?", answer: "До оценки согласуем, нужны ли вам редактируемые модели, текстуры и исходный код или только готовая сборка для сайта. Отдельно фиксируем, кто сможет добавлять материалы и варианты после запуска и какие права передаются на сторонние модели." }
    ],
    ro: [
      { question: "Ce materiale sunt utile pentru estimare?", answer: "Pentru un produs ajută fotografiile din mai multe unghiuri, dimensiunile, variantele de material sau un model CAD/3D. Pentru instruire, trimite descrierea unui exercițiu, rezultatul corect, greșelile posibile și dispozitivele țintă." },
      { question: "Ce vede un vizitator fără WebGL?", answer: "Agreăm din timp o variantă accesibilă: imagini, un video scurt sau o galerie cu legătură spre produs ori formular. Testăm separat acest traseu." },
      { question: "Ce primim pentru modificările ulterioare ale scenei?", answer: "Înainte de estimare stabilim dacă ai nevoie de modelele editabile, texturi și codul sursă sau de versiunea gata de instalat pe site. Clarificăm cine va putea adăuga materiale și variante după lansare și ce drepturi permit licențele modelelor externe." }
    ],
    en: [
      { question: "What material helps you estimate a project?", answer: "For a product, share photos from several angles, dimensions, material variants or a CAD/3D model. For training, describe one exercise, the correct outcome, common mistakes and the target devices." },
      { question: "What can someone see without WebGL?", answer: "Agree on a fallback in advance: stills, a short video or a standard gallery that links to the product or enquiry. Test that path independently of the interactive scene." },
      { question: "What will we receive for future changes to the scene?", answer: "Before estimating, agree whether you need editable models, textures and source code or the build ready to publish on your site. Clarify who will be able to add materials and variants later, and which rights are available for third-party assets." }
    ]
  }
};

export function getServiceBuyerQuestions(slug: string, locale: Locale) {
  return buyerQuestions[slug]?.[locale];
}
