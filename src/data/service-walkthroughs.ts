import indexableCases from "@/data/indexable-cases.json";
import type { Locale } from "@/data/i18n";

type CasePath = keyof typeof indexableCases;
type Frame = {
  image: string;
  width: number;
  height: number;
  project: CasePath;
  title: string;
  description: string;
  alt: string;
  topic?: string;
  keyFields?: { label: string; fields: readonly (readonly [string, string])[] };
};
type FrameCopy = Pick<Frame, "title" | "description" | "alt" | "topic" | "keyFields">;
type Copy = Record<Locale, readonly [FrameCopy, FrameCopy]>;

const shop = "/cases/commerce-systems/mobila-moldova/";
const sales = "/cases/workflow-systems/sales-tracker/";
const reper = "/cases/workflow-systems/real-estate-crm/";

const shopCopy: Copy = {
  ru: [
    {
      title: "Выбор товара",
      description: "На примере шкафа BRICO можно сверить размеры и цену перед добавлением в корзину.",
      alt: "Карточка шкафа BRICO в Mobila Moldova с ценой, фотографией и кнопкой добавления в корзину",
      topic: "Каталог с карточками товаров, наличием и корзиной",
      keyFields: { label: "Что видно в карточке товара", fields: [["Товар", "Шкаф BRICO"], ["Наличие", "В наличии"], ["Действие", "Добавить в корзину"]] }
    },
    {
      title: "Расчёт заказа",
      description: "Второй пример — стол. Покупатель видит, как сборка и доставка меняют итоговую сумму, а менеджер подтверждает заказ по телефону.",
      alt: "Пример заявки Mobila Moldova с выбором доставки, сборки и итоговой суммой",
      topic: "Оформление заказа с доставкой и подтверждением менеджером",
      keyFields: { label: "Что происходит при оформлении заявки", fields: [["Сборка", "По выбору"], ["Оплата", "При получении"], ["Подтверждение", "Звонок менеджера"]] }
    }
  ],
  ro: [
    {
      title: "Alegerea produsului",
      description: "Cumpărătorul vede prețul și condițiile de comandă direct în fișa produsului.",
      alt: "Fișa dulapului BRICO în Mobila Moldova, cu imagine, preț și butonul de adăugare în coș",
      topic: "Catalog cu fișe de produs, disponibilitate și coș",
      keyFields: { label: "Ce afișează fișa produsului", fields: [["Produs", "Dulap BRICO"], ["Stoc în captură", "Disponibil"], ["Acțiune", "Adaugă în coș"]] }
    },
    {
      title: "Livrare și cerere",
      description: "Un alt produs ilustrează cum magazinul primește cererea și confirmă totalul cu clientul.",
      alt: "Exemplu de cerere Mobila Moldova cu livrare, montaj și suma totală",
      topic: "Comenzi cu livrare și confirmare de către echipă",
      keyFields: { label: "Ce se întâmplă la trimiterea cererii", fields: [["Livrare", "Montaj opțional"], ["Plată", "La primire"], ["Confirmare", "Apel de la magazin"]] }
    }
  ],
  en: [
    {
      title: "Choose a product",
      description: "The product page shows the price and order terms before the item goes into the basket.",
      alt: "Mobila Moldova’s BRICO wardrobe page with a photo, price and add-to-basket button",
      topic: "Product catalogue with availability and a basket",
      keyFields: { label: "What the product page shows", fields: [["Product", "BRICO wardrobe"], ["Stock when pictured", "In stock"], ["Action", "Add to basket"]] }
    },
    {
      title: "Delivery and enquiry",
      description: "A different product shows how the store takes the enquiry and agrees the final amount with the buyer.",
      alt: "Mobila Moldova enquiry example showing delivery, assembly and the order total",
      topic: "Order enquiries with delivery and staff confirmation",
      keyFields: { label: "What happens at checkout", fields: [["Delivery", "Optional assembly"], ["Payment", "On receipt"], ["Confirmation", "Call from the store"]] }
    }
  ]
};

const crmCopy: Copy = {
  ru: [
    {
      title: "Заявки и следующий контакт",
      description: "В Sales Tracker менеджер открывает список дел. Для этой заявки перед звонком нужно подготовить смету.",
      alt: "Рабочий список Sales Tracker с тестовыми записями, стадиями и следующими действиями",
      topic: "Настройка заявок и следующих контактов",
      keyFields: { label: "Одна запись из тестового списка", fields: [["Источник", "Сайт"], ["Стадия", "На связи"], ["Следующее действие", "Подготовить смету"]] }
    },
    {
      title: "Работа с объектами",
      description: "CRM для недвижимости. Агент открывает реестр объектов и выбирает предложение для клиента.",
      alt: "REPER CRM с реестром объектов и рабочим меню агентства",
      topic: "CRM для объектов, заявок и показов",
      keyFields: { label: "Как устроена работа с объектами", fields: [["Поиск", "Реестр объектов"], ["Фильтры", "По статусу и агенту"], ["Следующий шаг", "Лиды и календарь показов"]] }
    }
  ],
  ro: [
    {
      title: "Cereri și următoarea acțiune",
      description: "Sales Tracker. Captură din lista de clienți cu date de test.",
      alt: "Lista de lucru Sales Tracker cu înregistrări de test, etape și acțiuni următoare",
      topic: "Configurarea cererilor și a contactelor ulterioare",
      keyFields: { label: "O înregistrare din lista de test", fields: [["Sursă", "Site web"], ["Etapă", "În contact"], ["Următoarea acțiune", "Pregătirea devizului"]] }
    },
    {
      title: "Lucrul cu proprietățile",
      description: "REPER CRM. Captura arată registrul și meniul agentului.",
      alt: "REPER CRM cu registrul de proprietăți și meniul agenției",
      topic: "CRM pentru proprietăți, cereri și vizionări",
      keyFields: { label: "Cum lucrăm cu proprietățile", fields: [["Căutare", "Registrul de proprietăți"], ["Filtre", "După stare și agent"], ["Pasul următor", "Cereri și calendarul vizionărilor"]] }
    }
  ],
  en: [
    {
      title: "Enquiries and follow-up",
      description: "Sales Tracker client list with test data.",
      alt: "Sales Tracker work list with sample records, sales stages and next actions",
      topic: "Set up enquiries and sales follow-ups",
      keyFields: { label: "One record from the test list", fields: [["Source", "Website"], ["Stage", "In contact"], ["Next action", "Prepare an estimate"]] }
    },
    {
      title: "Property workflow",
      description: "REPER CRM. The screenshot shows the property register and the agent’s menu.",
      alt: "REPER CRM with the property register and agency navigation",
      topic: "CRM for properties, enquiries and viewings",
      keyFields: { label: "How the property workflow is organised", fields: [["Search", "Property register"], ["Filters", "By status and agent"], ["Next step", "Leads and viewing calendar"]] }
    }
  ]
};

export function getServiceWalkthrough(slug: string, locale: Locale) {
  if (slug === "ecommerce-systems") {
    return {
      variant: "store",
      label: "Mobila Moldova",
      frames: [
        { image: "/images/cases/portfolio/mobila-product.jpg", width: 1425, height: 950, project: shop, ...shopCopy[locale][0] },
        { image: "/images/cases/portfolio/mobila-checkout-pilot.jpg", width: 1140, height: 1100, project: shop, ...shopCopy[locale][1] }
      ] satisfies Frame[]
    };
  }

  if (slug === "automate-lead-processing") {
    return {
      variant: "crm",
      label: { ru: "Две CRM в работе", ro: "Două CRM-uri în lucru", en: "Two CRM workflows" }[locale],
      frames: [
        { image: indexableCases[sales].image, width: 1500, height: 950, project: sales, ...crmCopy[locale][0] },
        { image: indexableCases[reper].image, width: 1600, height: 1200, project: reper, ...crmCopy[locale][1] }
      ] satisfies Frame[]
    };
  }
}
