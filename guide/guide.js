const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const LAST=18,still=matchMedia("(prefers-reduced-motion: reduce)");
const box={get:(k,d)=>{try{return JSON.parse(sessionStorage.getItem(k))??d}catch{return d}},set:(k,v)=>{try{sessionStorage.setItem(k,JSON.stringify(v))}catch{}}};
let path=box.get("path",[]),flip;
const here=()=>document.getElementById(location.hash.slice(1)||"cover");
const num=el=>+(el?.id.match(/^p(\d+)$/)?.[1]||0);

function drawMap(){
  const now=path.at(-1);
  all(".map a").forEach(a=>{const n=+a.dataset.n;a.classList.toggle("been",path.includes(n));a.classList.toggle("here",n===now)});
  if(path.length)$("#trail").textContent=`Your path so far: ${path.join(", ")}.`;
}

function arrive(e){
  const el=here(),n=num(el);
  if(!el)return;
  if(el.id==="all"){document.title="Teach yourself something · unexpectED";scrollTo(0,0);return}
  if(n&&path.at(-1)!==n){path.push(n);path=path.slice(-40);box.set("path",path)}
  drawMap();
  const h=el.querySelector("h1,h2");
  document.title=n?`${n}. ${h.textContent} · unexpectED`:"Teach yourself something · unexpectED";
  if(!e)return;
  scrollTo(0,0);
  h.focus({preventScroll:true});
  const f=el.querySelector(".folio");
  clearInterval(flip);
  if(!f||still.matches)return;
  const from=num({id:(e.oldURL||"").split("#")[1]||""});
  let i=0;
  flip=setInterval(()=>{i++;f.textContent=Math.round(from+(n-from)*Math.min(1,i/9));if(i>=9){clearInterval(flip);f.textContent=n}},38);
}
addEventListener("hashchange",arrive);
arrive();

$("#turn").addEventListener("submit",e=>{
  e.preventDefault();
  const i=$("#to"),n=parseInt(i.value,10);
  if(n>=1&&n<=LAST){location.hash="p"+n;i.value="";i.blur();i.setCustomValidity("")}
  else{i.setCustomValidity(`This guide has pages 1 to ${LAST}.`);i.reportValidity()}
});
$("#to").addEventListener("input",e=>e.target.setCustomValidity(""));

const plan=$("#plan"),ASK=all("#plan label").map(l=>[l.firstChild.textContent.trim(),l.querySelector("input")]);
const saved=box.get("plan",{});
ASK.forEach(([,i])=>i.value=saved[i.name]||"");
plan.addEventListener("input",()=>box.set("plan",Object.fromEntries(new FormData(plan))));
plan.addEventListener("submit",e=>e.preventDefault());
$("#print").addEventListener("click",()=>{
  $("#sheet")?.remove();
  const s=document.createElement("div");
  s.id="sheet";
  const add=(t,x)=>{const n=document.createElement(t);n.textContent=x;s.append(n)};
  add("h1","A plan on one page");
  ASK.forEach(([q,i])=>{add("h2",q);add("p",i.value)});
  add("small","unexpected.quest/guide");
  document.body.append(s);
  document.body.classList.add("planning");
  print();
});
addEventListener("afterprint",()=>document.body.classList.remove("planning"));

