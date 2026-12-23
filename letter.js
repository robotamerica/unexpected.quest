const $=s=>document.querySelector(s);
const PLAN=[["question","My question"],["person","Someone who knows more than me"],["places","Where I'll look"],["make","What I'll make"],["show","Who I'll show, and when"]];
let plan={};
try{plan=JSON.parse(sessionStorage.getItem("plan"))||{}}catch{}
$("#withplan").hidden=!Object.values(plan).some(v=>v.trim());

document.addEventListener("click",e=>{
  const a=e.target.closest("[data-ask]");
  if(a)$(`[data-k="${a.dataset.ask}"]`).checked=true;
});

const letter=$("#letter"),said=$("#said"),to=()=>atob("a2V2aW4ubWF0dGhldy5yb3dlQGdtYWlsLmNvbQ==");
function write(){
  const d=new FormData(letter),t=d.getAll("topic"),p=d.get("plan")?PLAN.filter(([k])=>plan[k]?.trim()):[];
  return ["Hello Kevin,",
    t.length&&"I'd like help with: "+t.join(", ")+".",
    d.get("story").trim(),
    p.length&&"My plan so far:\n"+p.map(([k,q])=>`${q}: ${plan[k].trim()}`).join("\n"),
    d.get("name").trim()].filter(Boolean).join("\n\n");
}
letter.addEventListener("submit",e=>{
  e.preventDefault();
  location.href=`mailto:${to()}?subject=${encodeURIComponent("a letter from unexpected.quest")}&body=${encodeURIComponent(write())}`;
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
