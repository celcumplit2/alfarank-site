import assert from "node:assert/strict";
import {readFileSync, existsSync} from "node:fs";

const read = file => readFileSync(file,"utf8");
const config = JSON.parse(read("dist/_routes.json"));
const pages = JSON.parse(read("src/ru/retained.json"));
const matches = (rule, path) => rule.endsWith("*") ? path.startsWith(rule.slice(0,-1)) : path === rule;
const invokes = path => config.include.some(r=>matches(r,path)) && !config.exclude.some(r=>matches(r,path));
assert.equal(config.version,1);
assert(config.include.length + config.exclude.length <= 100);
assert.deepEqual(config,JSON.parse(read("public/_routes.json")));

// The root also serves du.alfarank.com and saltedge.alfarank.com.
for(const path of ["/","/index.html","/drone-universe/","/game.js","/api/start-project","/api/private-access","/api/sales/session","/api/sales/export","/api/saltedge/runtime"]) {
  assert(invokes(path),path);
}
const workPaths = Object.keys(JSON.parse(read("src/ru/works/summaries.json"))).map(slug=>"/ru/cases/works/"+slug+"/");
if(workPaths.length!==36) throw Error("Expected 36 Russian works");
const translatedWorks=workPaths.flatMap(path=>[path,path.slice(3),"/ro"+path.slice(3)]);
for(const path of translatedWorks){assert(existsSync("dist"+path+"index.html"),path);assert(!invokes(path),path)}
let total=translatedWorks.length;
for(const prefix of ["","/ro","/ru"]){
  for(const source of pages){
    const path=prefix+source.slice(3);
    assert(existsSync("dist"+path+"index.html"),path);
    assert.equal(invokes(path),path==="/",path);
    if(path!=="/") total++;
  }
  for(const suffix of ["","/","/noviq-launch/","/noviq-launch/index.html"]){
    const path=prefix+"/projects"+suffix;
    assert(invokes(path),path);
  }
}
const redirects=new Map(read("dist/_redirects").trim().split(/\r?\n/).map(line=>{
  const [from,to,status]=line.split(/\s+/);
  return [from,{to,status}];
}));
let bypass=0;
for(const [from,{to,status}] of redirects){
  if(invokes(from)) continue;
  assert.equal(status,"301",from);
  assert(!redirects.has(to.split("#")[0]),from);
  assert(existsSync("dist"+to.split("#")[0]+"index.html"),from);
  bypass++;
}
console.log("Static public pages:",total,"Static redirect rules checked:",bypass);
