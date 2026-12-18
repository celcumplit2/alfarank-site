import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { parse, serialize } from "parse5";

import ts from "typescript";
import { createHash } from "node:crypto";
import { dirname } from "node:path";

const generated = new Map();
function translateScript(source, translate) {
  const file = ts.createSourceFile("demo.js",source,ts.ScriptTarget.Latest,true,ts.ScriptKind.JS);
  const edits=[];
  function scan(node) {
    if ((ts.isStringLiteralLike(node) || ts.isTemplateHead(node) || ts.isTemplateMiddle(node) || ts.isTemplateTail(node)) && /[а-яё]/i.test(node.text)) {
      const text=translate(node.text);
      const original=node.getText(file);
      if (ts.isStringLiteral(node)) {
        edits.push([node.getStart(file),node.end,JSON.stringify(text).replaceAll("<","\\u003c")]);
      } else {
        const escaped=text.replaceAll("\\","\\\\").replaceAll(token, "\\"+token).replaceAll("$"+"{","\\$"+"{");
        edits.push([node.getStart(file),node.end,original[0]+escaped+original.slice(original.endsWith("{")?-2:-1)]);
      }
    }
    ts.forEachChild(node,scan);
  }
  const token=String.fromCharCode(96);
  scan(file);
  for(const [start,end,value] of edits.reverse()) source=source.slice(0,start)+value+source.slice(end);
  return source;
}

function demoAsset(src,lang,translate) {
  const key=lang+src;
  if (!generated.has(key)) {
    const result=translateScript(read("dist"+src),translate);
    const hash=createHash("sha256").update(result).digest("hex").slice(0,12);
    const path=src.slice(0,-3)+"."+lang+"."+hash+".js";
    mkdirSync(dirname("dist"+path),{recursive:true});
    writeFileSync("dist"+path,result);
    generated.set(key,path);
  }
  return generated.get(key);
}

const read = path => readFileSync(path, "utf8");
const copy = JSON.parse(read("src/data/public-copy.json"));
const retained = JSON.parse(read("src/ru/retained.json"));
const workCopy = JSON.parse(read("src/data/work-copy.json"));
const workPaths = Object.keys(JSON.parse(read("src/ru/works/summaries.json"))).map(slug=>"/ru/cases/works/"+slug+"/");
retained.push(...workPaths);
const languages = { en:"English", ro:"Română", ru:"Русский" };
const pathFor = (source, lang) => (lang === "en" ? "" : "/"+lang) + source.slice(3);
const origin = "https://alfarank.com";

function render(html, source, lang) {
  const work=workPaths.includes(source);
  const catalog=work||source==="/ru/cases/"||source==="/ru/start-project/";
  const missing = new Set();
  const t = value => {
    const key = value.trim();
    if (source.endsWith("/thank-you/") && key==="Project Request Received | AlfaRank") {
      return {en:key,ro:"Solicitarea de proiect a fost primită | AlfaRank",ru:"Заявка на проект получена | AlfaRank"}[lang];
    }
    if (lang === "ru" || !/[а-яё]/i.test(key)) return value;
    const result = ((catalog && workCopy[key]) || copy[key] || workCopy[key])?.[lang === "en" ? 0 : 1];
    if (!result) {
      missing.add(key);
      return value;
    }
    return value.replace(key, () => result);
  };
  const local = value => value.replace(/^(https:\/\/alfarank\.com)?\/ru\//, (_,host) => (host || "") + pathFor("/ru/",lang));
  const tree = parse(html, {scriptingEnabled:false});
  function visit(n) {
    const attr = key => n.attrs?.find(a=>a.name===key)?.value;
    if (n.tagName === "style") return;
    if (n.tagName === "script") {
      const src=n.attrs.find(a=>a.name==="src");
      if (src && lang!=="ru" && /^\/(?:series\/(?:programs|workshops)|program-assets\/(?:bella|chess|chess-hero|chess-program|fido-1))\.js$/.test(src.value)) {
        src.value=demoAsset(src.value,lang,t);
      }
      const content = n.childNodes[0];
      if (!content) return;
      if (attr("id")==="alfarank-translations" && lang!=="ru") content.value = "{}";
      if (attr("type")==="module" && lang!=="ru") {
        content.value=content.value.replaceAll("Найдено проектов — ",lang==="en"?"Projects found — ":"Proiecte găsite — ")
          .replaceAll("Совпадений нет. Снимите один из фильтров.",lang==="en"?"No matches. Remove one of the filters.":"Niciun rezultat. Eliminați un filtru.");
      }
      if (lang!=="ru" && ((work && attr("type")==="module") || content.value.includes("[data-audit-verify]") || source.endsWith(".html") || (source==="/ru/programs/say-to-slides/" && content.value.includes("const briefs =")))) {
        content.value=translateScript(content.value,t).replaceAll('lang="ru"','lang="'+lang+'"');
      }
      if (attr("type")==="application/ld+json" || attr("id")==="bella-compare-data" || attr("data-comparison-answers")!==undefined) {
        const json = JSON.parse(content.value, (key,v)=>typeof v!=="string" ? v : key==="inLanguage" ? lang : local(t(v)));
        content.value = JSON.stringify(json).replaceAll("<","\\u003c");
      }
      return;
    }
    if (n.nodeName==="#text") {
      n.value = t(n.value);
      return;
    }
    if (n.tagName==="link" && attr("rel")==="alternate") return;
    if (attr("class")==="language-switcher__menu") return;
    for (const a of n.attrs || []) {
      if (a.name==="lang" && a.value==="ru") a.value=lang;
      if (a.name==="value" && attr("name")==="locale") a.value=lang;
      if (attr("property")==="og:locale" && a.name==="content") a.value={en:"en_US",ro:"ro_MD",ru:"ru_MD"}[lang];
      if (["href","action","value","content"].includes(a.name)) a.value=local(a.value);
      if (lang!=="ru" && a.value==="https://mobilamoldova.md/ru/catalog") a.value="https://mobilamoldova.md/ro/catalog";
      if (lang!=="ru" && a.value.startsWith("/series-media/pulse-source/")) a.value=a.value.replace("pulse-source/","pulse-source/"+lang+"/");
      if (lang!=="ru" && /^\/series-media\/infographic-example\.(webp|png)$/.test(a.value)) a.value=a.value.replace("example.","example."+lang+".");
      if (source==="/ru/alfa-pulse/" || source==="/ru/programs/say-to-slides/") a.value=a.value.replace(/(alfa-pulse-(?:cover|offer)-)ru\./,"$1"+lang+".");
      if (lang!=="ru" && ["/program-assets/bella-editor-demo.html","/series/infographic-example.html"].includes(a.value)) {
        const asset=a.value;
        a.value=asset.replace(".html","."+lang+".html");
        if (!generated.has(a.value)) {
          const translated=render(read("dist"+asset),asset,lang);
          writeFileSync("dist"+a.value,translated);
          generated.set(a.value,true);
        }
      }
      if(work && a.name==="data-values") a.value=JSON.stringify(JSON.parse(a.value).map(t));
      else a.value=t(a.value);
    }
    for(const child of n.childNodes||[]) visit(child);
    if (n.content) visit(n.content);
  }
  visit(tree);
  if (missing.size) throw Error(source+" "+lang+" missing "+missing.size+" translations: "+[...missing].slice(0,3).join(" / "));
  const alternates = [...Object.keys(languages),"x-default"].map(code =>
    '<link rel="alternate" hreflang="'+code+'" href="'+origin+pathFor(source,code==="x-default"?"en":code)+'">').join("");
  const menu = Object.entries(languages).map(([code,name])=>
    '<a href="'+pathFor(source,code)+'" role="listitem"'+(code===lang?' class="active" aria-current="true"':'')+'><span>'+code.toUpperCase()+'</span> <small>'+name+'</small></a>').join("");
  return serialize(tree)
    .replace(/(?:<link rel="alternate" hreflang="[^"]+" href="[^"]+">\s*)+/,alternates)
    .replace(/(<div class="language-switcher__menu" role="list">)[\s\S]*?<\/div>/g, (_,head)=>head+menu+"</div>")
    .replace(/<span>RU<\/span> <span class="language-switcher__chevron"/g,'<span>'+lang.toUpperCase()+'</span> <span class="language-switcher__chevron"');
}

for(const source of process.argv.length>2 ? process.argv.slice(2) : retained) {
  if (!retained.includes(source)) throw Error("Unexpected source "+source);
  const html=read("dist"+source+"index.html");
  for(const lang of Object.keys(languages)) {
    const folder="dist"+pathFor(source,lang);
    const result=render(html,source,lang);
    mkdirSync(folder,{recursive:true});
    writeFileSync(folder+"index.html",result);
  }
}
