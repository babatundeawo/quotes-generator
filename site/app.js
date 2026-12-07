(()=>{
const Q=window.QUOTES,$=id=>document.getElementById(id),root=document.documentElement;
const rm=matchMedia("(prefers-reduced-motion: reduce)").matches;
let bag=[],last=-1,tt;
function toast(m){const t=$("toast");t.textContent=m;t.classList.add("on");clearTimeout(tt);tt=setTimeout(()=>t.classList.remove("on"),1800)}
function pick(){
  if(!bag.length){bag=Q.map((_,i)=>i).sort(()=>Math.random()-.5);if(bag.length>1&&bag[bag.length-1]===last)bag.unshift(bag.pop())}
  last=bag.pop();return Q[last];
}
function show(){
  const [t,a]=pick(),c=$("card");
  c.classList.add("out");
  setTimeout(()=>{
    $("text").textContent=t;$("by").textContent=a;
    root.style.setProperty("--h",200+Math.floor(Math.random()*130));
    c.classList.remove("out");
  },rm?0:200);
}
const line=()=>"“"+$("text").textContent+"” — "+$("by").textContent;
$("new").addEventListener("click",show);
$("copy").addEventListener("click",async()=>{
  try{await navigator.clipboard.writeText(line());toast("Copied")}catch(e){toast("Couldn’t copy")}
});
if(navigator.share){const s=$("share");s.hidden=false;s.addEventListener("click",()=>navigator.share({text:line()}).catch(()=>{}))}
$("theme").addEventListener("click",()=>{
  const n=root.dataset.theme==="dark"?"light":"dark";root.dataset.theme=n;
  try{localStorage.setItem("theme",n)}catch(e){}
});
document.addEventListener("keydown",e=>{
  if(e.ctrlKey||e.metaKey||e.altKey||e.target.closest("button,a"))return;
  if(e.key==="n"||e.key==="N"||e.code==="Space"){e.preventDefault();show()}
});
let dp;
addEventListener("beforeinstallprompt",e=>{e.preventDefault();dp=e;$("install").hidden=false});
$("install").addEventListener("click",async()=>{if(!dp)return;dp.prompt();await dp.userChoice;dp=null;$("install").hidden=true});
addEventListener("appinstalled",()=>{$("install").hidden=true});
const ios=/iphone|ipad|ipod/i.test(navigator.userAgent),standalone=matchMedia("(display-mode: standalone)").matches||navigator.standalone;
if(ios&&!standalone)$("ios").hidden=false;
show();
if("serviceWorker"in navigator)addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));
})();
