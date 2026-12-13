import catalog from "@/assets/products/portfolio/catalog.webp";
import mobilaMoldova from "@/assets/products/portfolio/mobila-moldova.webp";
import salesTracker from "@/assets/products/portfolio/sales-tracker.webp";
import realEstateCrm from "@/assets/products/portfolio/real-estate-crm.webp";
import moldstudEditorialRelease from "@/assets/products/portfolio/moldstud-editorial-release.webp";
import langLocalization from "@/assets/products/portfolio/lang-localization.webp";
import checontaiContentChecker from "@/assets/products/portfolio/checontai-content-checker.webp";
import anomalyTicket from "@/assets/products/portfolio/anomaly-ticket.webp";
import expiredDomainsMonitor from "@/assets/products/portfolio/expired-domains-monitor.webp";
import bellaDesktop from "@/assets/products/portfolio/bella-desktop.webp";
import pdfkaDocumentStudio from "@/assets/products/portfolio/pdfka-document-studio.webp";
import fido from "@/assets/products/portfolio/fido.webp";
import banki from "@/assets/products/portfolio/banki.jpg";
import port07 from "@/assets/products/portfolio/port07.jpg";
import terraReturn from "@/assets/products/portfolio/terra-return.webp";

export const portfolioIllustrations = {
  "catalog": { image: catalog, alt: "Единая мастерская с витриной, документами, редактором и игровой колонией" },
  "mobila-moldova": { image: mobilaMoldova, alt: "Мебельная витрина, где выбранный диван уже едет к стойке оформления" },
  "sales-tracker": { image: salesTracker, alt: "Карточка следующего контакта рядом с телефоном и ежедневником" },
  "real-estate-crm": { image: realEstateCrm, alt: "Модель дома рядом с открытым досье объекта, ключом и календарём показов" },
  "moldstud-editorial-release": { image: moldstudEditorialRelease, alt: "Макет статьи и две рамки предпросмотра на редакторском столе" },
  "lang-localization": { image: langLocalization, alt: "Общий словарь, от которого расходятся несколько вариантов страницы" },
  "checontai-content-checker": { image: checontaiContentChecker, alt: "Увеличительное стекло выделяет фрагмент на листе редакторской проверки" },
  "anomaly-ticket": { image: anomalyTicket, alt: "Самолёт и единственный низкий тариф на линии повторной проверки" },
  "expired-domains-monitor": { image: expiredDomainsMonitor, alt: "Проверенные записи проходят через сортировочную станцию к сводке на телефоне" },
  "bella-desktop": { image: bellaDesktop, alt: "Блоки страницы на монтажном столе и предпросмотр в двух размерах" },
  "pdfka-document-studio": { image: pdfkaDocumentStudio, alt: "Отдельно закреплённые страницы для согласования и собранный документ" },
  "fido": { image: fido, alt: "Две версии интерфейса рядом, с одним отличием в рабочей зоне объектива" },
  banki: { image: banki, alt: "Игровой стол с препятствиями и синей фишкой перед ударом" },
  port07: { image: port07, alt: "Терминал с портовым краном и контейнерами" },
  "terra-return": { image: terraReturn, alt: "Модель колонии с добычей, переработкой и хранилищем на одной платформе" }
};

export type PortfolioIllustration = Exclude<keyof typeof portfolioIllustrations, "catalog">;

type Capture = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
};

export const livePortfolioCaptures: Readonly<Partial<Record<PortfolioIllustration | "reper", Capture>>> = {
  reper: {
    src: "/images/cases/portfolio/reper-catalog.jpg",
    width: 1425,
    height: 941,
    alt: "Каталог Reper с поиском, фильтрами и карточками недвижимости",
    caption: "Публичный каталог Reper. Посетитель уточняет параметры и сравнивает найденные объекты."
  },
  "mobila-moldova": {
    src: "/images/cases/portfolio/mobila-product.jpg",
    width: 1425,
    height: 950,
    alt: "Карточка шкафа BRICO в Mobila Moldova с фото, наличием, ценой и кнопкой заказа",
    caption: "Карточка шкафа BRICO на публичном сайте. Цена, наличие и условия заявки видны до перехода в корзину."
  },
  "terra-return": {
    src: "/images/cases/portfolio/terra-guest-colony.jpg",
    width: 1440,
    height: 960,
    alt: "Карта Terra Return с базой, зданиями, ресурсами и подсказкой в гостевой сессии",
    caption: "Гостевая колония Terra Return. Карта, запасы и первая задача по сбору ресурсов открыты одновременно."
  },
  "anomaly-ticket": {
    src: "/images/cases/portfolio/anomaly-verified-fares.jpg",
    width: 1425,
    height: 950,
    alt: "Anomaly Ticket со сводкой сканирования и карточками перепроверенных тарифов",
    caption: "Публичный выпуск Anomaly Ticket. Под сводкой показаны предложения, прошедшие повторную проверку."
  },
  "checontai-content-checker": {
    src: "/images/cases/portfolio/checontai-editor.jpg",
    width: 1280,
    height: 900,
    alt: "Панель ChecontAI в редакторе WordPress с оценкой и её разбивкой",
    caption: "Кадр из официальной галереи плагина. Редактор видит оценку, признаки и статус проверки в WordPress."
  }
};
