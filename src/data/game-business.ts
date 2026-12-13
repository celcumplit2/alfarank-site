export const businessDemos = {
  banki: {
    ru: {
      title: "С упаковки — за второй покупкой",
      intro: "Представьте запуск линейки лимонадов. Покупатель сканирует QR-код на банке и проходит короткий уровень. За победу он получает скидку на другой вкус. Попробуйте финал такой акции с обеих сторон прилавка.",
      task: "Уровень пройден! Выберите вкус для следующей покупки",
      choices: ["Апельсин", "Лайм", "Вишня"],
      win: "Скидка 15% на одну банку",
      action: "Погасить на кассе",
      done: "Купон погашен",
      report: "Отчёт магазина",
      notes: ["Покупатель прошёл уровень. Какой вкус он выберет?", "Купон выдан. Покупки пока нет.", "Касса приняла код. В отчёте появилась покупка выбранного вкуса. Повторно этот код использовать нельзя."],
      details: [
        ["Где запустить", "На упаковке разместим ссылку на игру, а на дегустационной стойке — отдельный QR-код. Так можно сравнить, откуда приходят участники и где чаще возвращаются за покупкой."],
        ["Что подключить", "Для пилота хватит одного уровня и списка кодов, которые примет магазин. Для сети можно подключить кассы или программу лояльности, задать срок акции и лимит выдачи."],
        ["Как оценить результат", "Сравните число погашенных купонов с числом выданных по каждому каналу. Чтобы оценить прирост продаж с учётом скидки, сопоставьте маржу с похожими магазинами без акции."]
      ]
    },
    en: {
      title: "From a can to a repeat purchase",
      intro: "A drinks brand launches three flavours. A shopper scans the QR code on a can and beats a short level to earn a discount on another flavour. Try the last step as both shopper and cashier.",
      task: "Level complete! Pick your next flavour",
      choices: ["Orange", "Lime", "Cherry"],
      win: "15% off one can", action: "Redeem at checkout", done: "Coupon redeemed", report: "Store report",
      notes: ["Level complete. Which flavour will the shopper pick?", "Coupon issued. No purchase yet.", "The till accepted the code and recorded a purchase of this flavour. The code cannot be used again."],
      details: [
        ["Where to launch", "Give cans and tasting stands separate QR codes. Compare which channel brings people into the game and which brings them back for a purchase."],
        ["What to connect", "Pilot one level with a list of codes the shop can accept. For a chain we can integrate the tills or loyalty programme and set expiry dates and issue limits."],
        ["How to measure it", "Compare redemptions with issued coupons for each channel. Compare margins after discounts against similar stores without the campaign to estimate the incremental return."]
      ]
    },
    ro: {
      title: "De la o doză la o nouă cumpărătură",
      intro: "Un producător lansează trei limonade. Clientul scanează codul QR de pe doză și termină un nivel scurt ca să obțină o reducere la altă aromă. Încearcă finalul campaniei ca participant și apoi la casă.",
      task: "Ai terminat nivelul! Alege următoarea aromă",
      choices: ["Portocală", "Lămâie verde", "Vișine"],
      win: "15% reducere la o doză", action: "Aplică la casă", done: "Cupon folosit", report: "Raportul magazinului",
      notes: ["Nivel încheiat. Ce aromă va alege clientul?", "Cupon emis. Încă nu există o achiziție.", "Casa a acceptat codul și a înregistrat cumpărarea aromei alese. Codul nu mai poate fi folosit."],
      details: [
        ["Unde lansăm jocul", "Folosim coduri QR distincte pe doze și la standul de degustare. Putem compara câți participanți atrage fiecare canal și câți revin la cumpărături."],
        ["Ce conectăm", "Pentru test sunt suficiente un nivel și o listă de coduri acceptate de magazin. Pentru o rețea putem integra casele de marcat sau programul de fidelitate și stabili limite de emitere și termene de expirare."],
        ["Cum evaluăm rezultatul", "Calculăm ponderea cupoanelor folosite din totalul emis pe fiecare canal. Comparăm marja după reduceri cu cea a unor magazine similare fără campanie."]
      ]
    }
  },
  port07: {
    ru: {
      title: "Первая смена до выхода на склад",
      intro: "Допустим, на складе часто путают отправки. В учебной версии терминала новичок сверяет накладную с табло и выбирает ворота. Попробуйте ошибиться и исправить выбор. Посмотрите, что увидит наставник.",
      task: "Куда направить контейнер?",
      choices: ["Брашов", "Яссы", "Яссы"],
      win: "Маршрут выбран верно", action: "Следующий груз", done: "Смена завершена", report: "Отчёт наставника",
      notes: ["Сверьте город и время отправления. Выберите ворота.", "Другой город. Проверьте пункт назначения в накладной.", "Город совпадает, но рейс другой. Сверьте время отправления.", "Город и время совпали. Груз попадёт на нужный рейс."],
      details: [
        ["Какие ошибки отработать", "Начнём с ситуации, которую регулярно разбирает руководитель смены. Например, два рейса уходят в один город. На следующем уровне можно добавить замену ворот и обновление табло."],
        ["Как собрать пилот", "Понадобятся схема площадки, обезличенная накладная и правила распределения грузов. По ним мы воссоздадим участок в 3D, а наставник проверит задания и объяснения."],
        ["Что увидит руководитель", "В отчёте можно разделить ошибки по городу и времени, увидеть число повторных попыток. После обучения сравните долю верных решений с первого раза на новых заданиях и частоту пересортировки на складе."]
      ]
    },
    en: {
      title: "A first shift before entering the warehouse",
      intro: "A warehouse keeps mixing up dispatches. In this training terminal a new hire matches a waybill to the departures board. Try a wrong gate, correct it and see what the supervisor learns.",
      task: "Where should the container go?", choices: ["Brașov", "Iași", "Iași"],
      win: "Correct route", action: "Next shipment", done: "Shift complete", report: "Supervisor report",
      notes: ["Match the city and departure time. Choose a gate.", "Wrong city. Check the destination on the waybill.", "Right city, different departure. Check the time.", "Both city and time match. The shipment is on the right route."],
      details: [
        ["Which errors to practise", "Start with a situation the shift supervisor often sees, such as two departures to the same city. A later level could include a gate change and a live board update."],
        ["How to pilot it", "Provide a site plan, a redacted waybill and your routing rules. We model the work area in 3D and the supervisor reviews the tasks and feedback."],
        ["What the manager sees", "Separate destination errors from time errors and count retries. After training, compare first-try accuracy on new tasks and the rate of actual sorting errors."]
      ]
    },
    ro: {
      title: "Prima tură înainte de a intra în depozit",
      intro: "Într-un depozit se încurcă frecvent expedierile. În terminalul de instruire, noul angajat compară avizul cu panoul plecărilor. Încearcă o poartă greșită, corectează alegerea și vezi ce află instructorul.",
      task: "Unde trimiți containerul?", choices: ["Brașov", "Iași", "Iași"],
      win: "Traseu corect", action: "Următoarea expediere", done: "Tură încheiată", report: "Raportul instructorului",
      notes: ["Verifică orașul și ora plecării. Alege poarta.", "Oraș greșit. Verifică destinația din aviz.", "Orașul corespunde, dar cursa este alta. Verifică ora.", "Orașul și ora corespund. Marfa ajunge la cursa potrivită."],
      details: [
        ["Ce greșeli exersăm", "Începem cu o situație frecventă, de exemplu două curse spre același oraș. În nivelul următor putem schimba poarta și actualiza panoul."],
        ["Cum pregătim testul", "Avem nevoie de planul depozitului, un aviz anonimizat și regulile de repartizare. Modelăm zona în 3D, iar instructorul verifică exercițiile și explicațiile."],
        ["Ce vede managerul", "Separăm erorile de destinație de cele de oră și numărăm încercările repetate. După instruire comparăm reușitele din prima încercare la exerciții noi și frecvența greșelilor reale de sortare."]
      ]
    }
  }
};
