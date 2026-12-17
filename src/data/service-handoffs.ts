import type { Locale } from "@/data/i18n";

type Handoff = {
  path: string;
  copy: Record<Locale, readonly [context: string, link: string]>;
};

const serviceHandoffs: Partial<Record<string, Handoff>> = {
  "web-product-development": {
    path: "/capabilities/ecommerce-systems/",
    copy: {
      ru: ["Нужна корзина, в которой покупатель сразу видит итоговую сумму?", "Посмотрите, как рассчитывается заказ в магазине."],
      ro: ["Dacă vizitatorul trebuie să plaseze comanda în coș și să aleagă plata sau livrarea,", "vezi dezvoltarea magazinelor online."],
      en: ["If customers need to order through a cart and choose payment or delivery,", "see online store development."]
    }
  },
  "ecommerce-systems": {
    path: "/solutions/automate-lead-processing/",
    copy: {
      ru: ["После оформления заказа важно вовремя связаться с покупателем.", "Как назначить менеджера и срок звонка в CRM?"],
      ro: ["Dacă magazinul primește deja comenzi și trebuie să repartizezi solicitările între responsabili,", "vezi automatizarea vânzărilor în CRM."],
      en: ["If your store already accepts orders and the sales team needs to assign incoming enquiries,", "see CRM and sales automation."]
    }
  },
  "automate-lead-processing": {
    path: "/solutions/build-internal-tools/",
    copy: {
      ru: ["Сделку можно вести в CRM. Для совместной подготовки смет и документов", "разрабатываем приложения для команды."],
      ro: ["Pentru documente și aprobări interne în afara procesului de vânzare,", "vezi dezvoltarea aplicațiilor interne."],
      en: ["For documents and approvals outside the sales pipeline,", "see internal application development."]
    }
  },
  "build-internal-tools": {
    path: "/solutions/automate-lead-processing/",
    copy: {
      ru: ["Кто перезвонит клиенту после отправки предложения?", "Посмотрите, как распределяются задачи в CRM."],
      ro: ["Dacă principala problemă este preluarea cererilor și urmărirea următorului contact cu clientul,", "vezi automatizarea vânzărilor în CRM."],
      en: ["If the main job is handling new sales enquiries and keeping track of the next contact,", "see CRM and sales automation."]
    }
  },
  "wordpress-api-integrations": {
    path: "/capabilities/web-product-development/",
    copy: {
      ru: ["Если посетители не доходят до формы, стоит проверить саму страницу.", "Как спроектировать сайт с записью на услугу?"],
      ro: ["Dacă integrarea face parte din proiectarea și construirea unui site nou,", "vezi dezvoltarea site-urilor web."],
      en: ["If the integration is part of designing and building an entirely new site,", "see website development."]
    }
  },
  "seo-content-infrastructure": {
    path: "/solutions/scale-seo-infrastructure/",
    copy: {
      ru: ["При переезде сайта важно сохранить и работу форм.", "Посмотрите, как переносим сайт с заявками и языковыми версиями."],
      ro: ["Dacă muți un catalog mare și trebuie să stabilești reguli pentru filtre și adresele vechi,", "vezi planificarea migrării SEO."],
      en: ["If you are moving a large catalogue and need rules for filters and old URLs,", "see SEO migration planning."]
    }
  }
};

export function getServiceHandoff(slug: string, locale: Locale) {
  const handoff = serviceHandoffs[slug];
  if (!handoff) return undefined;
  const [context, link] = handoff.copy[locale];
  const path = locale === "ru" && slug === "seo-content-infrastructure" ? "/capabilities/web-product-development/" : handoff.path;
  return { path, context, link };
}
