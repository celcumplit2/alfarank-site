import summaries from "@/ru/works/summaries.json";
import retained from "@/ru/retained.json";

const origin = "https://alfarank.com";
const languages = ["en", "ro", "ru"];
const url = (path:string,lang:string) => origin + (lang==="en" ? "" : "/"+lang) + path.slice(3);

export function GET() {
  const entries = retained.filter(path=>path!=="/ru/start-project/thank-you/").flatMap(path=>{
    const alternates = [...languages,"x-default"].map(lang =>
      '    <xhtml:link rel="alternate" hreflang="'+lang+'" href="'+url(path,lang==="x-default"?"en":lang)+'" />'
    ).join("\n");
    return languages.map(lang=>"  <url>\n    <loc>"+url(path,lang)+"</loc>\n"+alternates+"\n  </url>");
  });
  for (const slug of Object.keys(summaries)) entries.push("  <url><loc>"+origin+"/ru/cases/works/"+slug+"/</loc></url>");
  const xml = '<?xml version="1.0" encoding="UTF-8"?>\n'+
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n'+
    entries.join("\n")+'\n</urlset>';
  return new Response(xml,{headers:{"content-type":"application/xml; charset=utf-8"}});
}
