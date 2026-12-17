import {localizePath, type Locale} from "@/data/i18n";
import retained from "./retained.json";

// Navigation only. Old landing pages, canonical URLs and direct links remain available.
const replacements:Record<string,string>={
 "/ru/systems/":"/ru/cases/",
 "/ru/systems/ai-media-production-system/":"/ru/programs/vidorix/",
 "/ru/systems/business-workflow-system/":"/ru/solutions/automate-lead-processing/",
 "/ru/systems/content-automation-workflows/":"/ru/programs/bella-desktop/",
 "/ru/systems/data-audit-ranking-systems/":"/ru/solutions/build-data-monitoring-system/",
 "/ru/systems/ecommerce-system/":"/ru/capabilities/ecommerce-systems/",
 "/ru/systems/wordpress-tools/":"/ru/capabilities/wordpress-api-integrations/",
 "/ru/capabilities/ai-automation/":"/ru/solutions/build-internal-tools/",
 "/ru/capabilities/data-systems-scraping/":"/ru/solutions/build-data-monitoring-system/",
 "/ru/capabilities/video-media-automation/":"/ru/programs/vidorix/",
 "/ru/solutions/generate-more-content/":"/ru/programs/bella-desktop/",
 "/ru/solutions/launch-digital-product/":"/ru/capabilities/web-product-development/",
 "/ru/solutions/scale-seo-infrastructure/":"/ru/capabilities/seo-content-infrastructure/",
 "/ru/solutions/upgrade-existing-website/":"/ru/capabilities/web-product-development/",
 "/ru/cases/content-systems/bella-desktop/":"/ru/programs/bella-desktop/",
 "/ru/cases/content-systems/pdfka-document-studio/":"/ru/programs/say-to-slides/",
 "/ru/cases/figma-design/fido/":"/ru/programs/fido/"
};
for(const target of Object.values(replacements)){
 if(!retained.includes(target))throw new Error("Unexpected RU navigation target "+target);
}
export function destination(path:string,locale:Locale){
 const href=localizePath(path,locale);
 return locale==="ru" ? replacements[href]??href : href;
}
