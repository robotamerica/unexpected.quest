const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const LAST=25,still=matchMedia("(prefers-reduced-motion: reduce)");
const box={get:(k,d)=>{try{return JSON.parse(sessionStorage.getItem(k))??d}catch{return d}},set:(k,v)=>{try{sessionStorage.setItem(k,JSON.stringify(v))}catch{}}};
let path=box.get("path",[]),flip;
const here=()=>document.getElementById(location.hash.slice(1)||"cover");
const num=el=>+(el?.id.match(/^p(\d+)$/)?.[1]||0);

function drawMap(){
  const now=path.at(-1);
  all(".map a").forEach(a=>{const n=+a.dataset.n;a.classList.toggle("been",path.includes(n));a.classList.toggle("here",n===now)});
  if(path.length)$("#trail").textContent=`Your path so far: ${path.join(", ")}. You can reach the letter from almost anywhere.`;
}

function arrive(e){
  const el=here(),n=num(el);
  if(!el)return;
  if(n&&path.at(-1)!==n){path.push(n);path=path.slice(-40);box.set("path",path)}
  drawMap();
  const h=el.querySelector("h1,h2");
  document.title=n?`${n}. ${h.textContent} · unexpectED`:"unexpectED: education by design";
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

document.addEventListener("click",e=>{
  const a=e.target.closest("[data-ask]");
  if(a){const t=$(`[data-k="${a.dataset.ask}"]`);if(t)t.checked=true}
});

$("#turn").addEventListener("submit",e=>{
  e.preventDefault();
  const i=$("#to"),n=parseInt(i.value,10);
  if(n>=1&&n<=LAST){location.hash="p"+n;i.value="";i.blur();i.setCustomValidity("")}
  else{i.setCustomValidity(`This book has pages 1 to ${LAST}.`);i.reportValidity()}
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
  add("small","unexpected.quest, page 6");
  document.body.append(s);
  document.body.classList.add("planning");
  print();
});
addEventListener("afterprint",()=>document.body.classList.remove("planning"));

const letter=$("#letter"),said=$("#said"),to=()=>atob("a2V2aW4ubWF0dGhldy5yb3dlQGdtYWlsLmNvbQ==");
function write(){
  const d=new FormData(letter),t=d.getAll("topic"),p=ASK.filter(([,i])=>i.value.trim());
  const who=[[8,"I came in with a child."],[15,"I teach."],[21,"I run a school or an organisation."],[11,"I'm the learner."]].filter(([n])=>path.includes(n)).map(x=>x[1]);
  return ["Hello Kevin,",
    who.length===1&&who[0],
    t.length&&"I'd like help with: "+t.join(", ")+".",
    d.get("story").trim(),
    p.length&&"My plan so far:\n"+p.map(([q,i])=>`${q}: ${i.value.trim()}`).join("\n"),
    path.length>1&&`I got here by way of pages ${path.filter(n=>n!==25).slice(-15).join(", ")}.`,
    d.get("name").trim()].filter(Boolean).join("\n\n");
}
letter.addEventListener("submit",e=>{
  e.preventDefault();
  location.href=`mailto:${to()}?subject=${encodeURIComponent("a letter from page 25")}&body=${encodeURIComponent(write())}`;
  said.textContent="Your email app should open with the letter in it. If it doesn't, copy the letter instead.";
});
$("#copy").addEventListener("click",async()=>{
  try{await navigator.clipboard.writeText(write());said.textContent="Copied. Press \u201cshow the address\u201d to see where to send it."}
  catch{said.textContent="Your browser wouldn't let me copy that. Try opening it as an email."}
});
$("#addr").addEventListener("click",()=>{
  const a=document.createElement("a");
  a.href="mailto:"+to();
  a.textContent=to();
  said.replaceChildren(a);
});
