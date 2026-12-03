(()=>{
const H=document.documentElement;if(matchMedia("(prefers-reduced-motion:reduce)").matches)H.classList.add("rm");
const $=id=>document.getElementById(id);
const bg=$("burger"),mm=$("mm");
const closeMM=()=>{mm.hidden=true;bg.setAttribute("aria-expanded","false");document.body.style.overflow=""};
bg.addEventListener("click",()=>{const o=mm.hidden;mm.hidden=!o;bg.setAttribute("aria-expanded",String(o));document.body.style.overflow=o?"hidden":""});
mm.querySelectorAll("a").forEach(a=>a.addEventListener("click",closeMM));
addEventListener("keydown",e=>{if(e.key==="Escape"&&!mm.hidden)closeMM()});
const prog=$("prog");let t=false;
const up=()=>{t=false;const m=document.documentElement.scrollHeight-innerHeight;prog.style.transform=`scaleX(${m>0?scrollY/m:0})`};
addEventListener("scroll",()=>{if(!t){t=true;requestAnimationFrame(up)}},{passive:true});up();
document.querySelectorAll(".rv").forEach(e=>e.classList.add("in"));
})();
