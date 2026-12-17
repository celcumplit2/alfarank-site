import {localizePath, type Locale} from "@/data/i18n";
import redirects from "./redirects.json";
const replacements:Record<string,string>=redirects;
export function destination(path:string,locale:Locale){
 const href=localizePath(path,locale);
 return locale==="ru" ? replacements[href]??href : href;
}
