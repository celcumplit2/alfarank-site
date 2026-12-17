import { createCipheriv, createDecipheriv, randomBytes } from "node:crypto";
import { readFileSync,writeFileSync,mkdirSync,readdirSync } from "node:fs";
import { dirname } from "node:path";
import { newsDestination } from "../src/ru/news-destination.mjs";

const read=p=>readFileSync(p,"utf8");
const legacy=JSON.parse(read("src/ru/redirects.json"));
const news=JSON.parse(read("src/ru/legacy-news.json"));
const rules=new Map();
function rule(path, target, status=301) {
  if (rules.has(path) && rules.get(path)!==target+" "+status) throw Error("Duplicate route "+path);
  rules.set(path,target+" "+status);
}
for(const row of read("public/_redirects").trim().split(/\r?\n/)){
  const [path,target,status]=row.split(/\s+/);
  rule(path,target==="/industries/local-business/"?legacy["/ru"+target].slice(3):target,status);
}
const key=randomBytes(32);
let count=0;
for(const prefix of ["","/ro","/ru"]){
  const paths=new Set([...Object.keys(legacy).map(x=>x.slice(3)),...news]);
  for(const path of paths){
    const target=newsDestination(path) || legacy["/ru"+path]?.slice(3);
    if(!target || !target.startsWith("/") || paths.has(target.split("#")[0]))throw Error("Invalid redirect "+path);
    for(const from of [path,path.slice(0,-1),path+"index.html"])rule(prefix+from,prefix+target);
  }

  // No presentation HTML is published as a readable static asset. Only the
  // authenticated middleware can open a document from the matching build.
  const root=prefix+"/projects/";
  rule(root.slice(0,-1),prefix+"/access/",302);
  for(const file of readdirSync("dist"+root,{recursive:true})){
    if(!file.endsWith("index.html"))continue;
    const path=root+file.replaceAll("\\","/").slice(0,-10);
    const input="dist"+path+"index.html";
    const source=readFileSync(input);
    const iv=randomBytes(12);
    const cipher=createCipheriv("aes-256-gcm",key,iv);
    cipher.setAAD(Buffer.from(path));
    const encrypted=Buffer.concat([cipher.update(source),cipher.final()]);
    const tag=cipher.getAuthTag();
    const dest="dist/sealed"+path+"page.bin";
    mkdirSync(dirname(dest),{recursive:true});
    writeFileSync(dest,Buffer.concat([iv,encrypted,tag]));
    const verify=createDecipheriv("aes-256-gcm",key,iv);
    verify.setAAD(Buffer.from(path));
    verify.setAuthTag(tag);
    if(!Buffer.concat([verify.update(encrypted),verify.final()]).equals(source))throw Error("Private page verification failed");
    writeFileSync(input,'<!doctype html><meta name="robots" content="noindex,nofollow"><meta http-equiv="refresh" content="0;url='+prefix+'/access/"><a href="'+prefix+'/access/">AlfaRank</a>');
    count++;
  }
}
if(count===0||rules.size>2000)throw Error("Invalid routing configuration");
mkdirSync(".astro",{recursive:true});
writeFileSync(".astro/private-release.json",JSON.stringify(key.toString("base64")));
const redirects=[...rules].map(([path,dest])=>path+" "+dest);
for(const prefix of ["","/ro","/ru"])redirects.push(prefix+"/projects/* "+prefix+"/access/ 302");
writeFileSync("dist/_redirects",redirects.join("\n")+"\n");
console.log("Verified "+count+" protected documents and "+rules.size+" static fallback routes.");
