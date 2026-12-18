import { readFileSync } from "node:fs";
import { parse } from "parse5";

const read = path=>readFileSync(path,"utf8");
const retained = JSON.parse(read("src/ru/retained.json"));
const origin = "https://alfarank.com";
const langs=["en","ro","ru"];
const pathFor = (source,lang) => (lang==="en"?"":"/"+lang)+source.slice(3);
const routes=new Set(retained.flatMap(u=>langs.map(lang=>pathFor(u,lang))));
const failures=[];
if(routes.size!==108) throw Error("Expected 108 distinct routes");
const workPaths = Object.keys(JSON.parse(read("src/ru/works/summaries.json"))).map(slug=>"/ru/cases/works/"+slug+"/");
if(workPaths.length!==36) throw Error("Expected 36 Russian works");
for(const path of workPaths)routes.add(path);
const titles = new Set();
const signatures = new Map();
const anchors = new Map();
const links = [];
for(const source of [...retained,...workPaths]) for(const lang of workPaths.includes(source)?["ru"]:langs) {
  const path=pathFor(source,lang);
  const error = text=>failures.push(path+" "+text);
  const html=read("dist"+path+"index.html");
  const tree=parse(html);
  const title=html.match(/<title>([^<]+)<\/title>/)?.[1]?.trim();
  if(!title || titles.has(title)) error("empty or duplicate page title");
  titles.add(title);
  const elements=[];
  const text=[];
  const sharedShape=[];
  function collect(n, shared=true) {
    if(n.attrs?.some(a=>a.name==="data-ru-only")) shared=false;
    if (n.tagName==="style" || n.tagName==="script") return;
    if (n.nodeName==="#text") text.push(n.value.trim());
    if (shared && n.tagName) sharedShape.push(n.tagName);
    if (n.tagName) elements.push([n.tagName,Object.fromEntries(n.attrs.map(a=>[a.name,a.value]))]);
    for(const child of n.childNodes||[]) collect(child,shared);
  }
  collect(tree);
  if(lang!=="ru" && /data-comparison-answers=""[^>]*>[^<]*[а-яё]/i.test(html)) error("untranslated comparison data");
  const select=(tag,pred=()=>true)=>elements.filter(([name,attrs])=>name===tag&&pred(attrs)).map(([,attrs])=>attrs);
  const shape=sharedShape.join(" ");
  if (signatures.has(source)&&signatures.get(source)!==shape) error("different HTML structure");
  signatures.set(source,shape);
  if(select("html")[0]?.lang!==lang)error("invalid document language");
  if(select("h1").length!==1||select("title").length!==1||!select("meta",a=>a.name==="description")[0]?.content)error("missing SEO metadata or heading");
  if(select("link",a=>a.rel==="canonical")[0]?.href!==origin+path)error("wrong canonical");
  if(Boolean(select("meta",a=>a.name==="robots")[0]?.content?.includes("noindex"))!==source.endsWith("/thank-you/"))error("unexpected indexing policy");
  const locales=workPaths.includes(source)?["ru"]:langs;
  for(const code of [...locales,"x-default"]) {
    const target=pathFor(source,code==="x-default"?locales[0]:code);
    const alternate=select("link",a=>a.hreflang===code);
    if(alternate.length!==1||alternate[0].href!==origin+target)error("incorrect alternate "+code);
    if(code!=="x-default"&&select("a",a=>a.role==="listitem"&&a.href===target).length!==2)error("language menu "+code);
  }
  const leftovers=text.filter(s=>s!=="Русский"&&/[а-яё]/i.test(s));
  if(lang!=="ru"&&leftovers.length)error("untranslated text "+leftovers[0].slice(0,80));
  anchors.set(path,new Set(elements.map(([,a])=>a.id).filter(Boolean)));
  for(const a of select("a",a=>a.href && a.role!=="listitem")) {
    const dest=new URL(a.href,origin+path);
    if(dest.origin!==origin || /\.(?:pdf|zip|png|jpe?g|webp|mp4)$/i.test(dest.pathname))continue;
    if (/^\/(program-assets\/bella-editor-demo|series\/infographic-example)(\.(en|ro))?\.html$/.test(dest.pathname)) {
      if (!read("dist"+dest.pathname).includes('<html lang="'+lang+'"')) error("wrong example language "+a.href);
      continue;
    }
    if (!routes.has(dest.pathname))error("unexpected internal URL "+dest.pathname);
    else {
      const targetLang=dest.pathname.match(/^\/(ru|ro)\//)?.[1]??"en";
      const demoLink=source==="/ru/capabilities/seo-content-infrastructure/" && a.hreflang===targetLang && dest.pathname===pathFor("/ru/capabilities/ecommerce-systems/",targetLang);
      if(targetLang!==lang&&!demoLink)error("unexpected language "+a.href);
      if(dest.hash)links.push([path,dest.pathname,decodeURIComponent(dest.hash.slice(1))]);
    }
  }
  for(const a of select("input",a=>a.name==="locale"))if(a.value!==lang)error("form language");
  if(source==="/ru/"&&select("a",a=>a["data-task"]).length!==8)error("expected 8 offers");
  if(source==="/ru/cases/"&&select("article",a=>a["data-kind"]).length!==(lang==="ru"?53:17))error("incorrect project count");
  if(source==="/ru/alfa-pulse/"&&!select("a",a=>a.href==="/offers/alfa-pulse/alfa-pulse-offer-"+lang+".pdf").length)error("wrong PDF");
}
for(const [from,to,id] of links)if(!anchors.get(to)?.has(id)) failures.push(from+" missing target "+to+"#"+id);
for(const file of ["sitemap.xml","priority-sitemap.xml"]) {
  const urls=[...read("dist/"+file).matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
  const expected=[...routes].filter(path=>!path.endsWith("/thank-you/"));
  if(urls.length!==141 || !expected.every(path=>urls.includes(origin+path))) failures.push(file+" incorrect URL set");
}
if(failures.length)throw Error(failures.length+" public page errors\n"+failures.slice(0,20).join("\n"));
console.log("Verified all 144 public pages and both 141-URL sitemaps.");
