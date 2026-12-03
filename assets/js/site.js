(()=>{
const H=document.documentElement,mq=matchMedia("(prefers-reduced-motion:reduce)");
let RM=mq.matches;if(RM)H.classList.add("rm");
const fine=matchMedia("(hover:hover) and (pointer:fine)").matches;
let mob=innerWidth<860;
const $=id=>document.getElementById(id);
requestAnimationFrame(()=>document.body.classList.add("ready"));

/* reveal on scroll */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{rootMargin:"0px 0px -10% 0px",threshold:.06});
document.querySelectorAll(".rv").forEach(el=>io.observe(el));
setTimeout(()=>document.querySelectorAll(".rv:not(.in)").forEach(el=>{const r=el.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)el.classList.add("in")}),1600);

/* mobile menu */
const bg=$("burger"),mm=$("mm");
const closeMM=()=>{mm.hidden=true;bg.setAttribute("aria-expanded","false");document.body.style.overflow=""};
bg.addEventListener("click",()=>{const o=mm.hidden;mm.hidden=!o;bg.setAttribute("aria-expanded",String(o));document.body.style.overflow=o?"hidden":""});
mm.querySelectorAll("a").forEach(a=>a.addEventListener("click",closeMM));
addEventListener("keydown",e=>{if(e.key==="Escape"&&!mm.hidden)closeMM()});
addEventListener("resize",()=>{mob=innerWidth<860;if(innerWidth>1020&&!mm.hidden)closeMM()});

/* engagements: tabs */
const tabs=[...document.querySelectorAll('.elist [role=tab]')];
const sel=t=>{tabs.forEach(x=>{const on=x===t;x.setAttribute("aria-selected",String(on));x.tabIndex=on?0:-1;$(x.getAttribute("aria-controls")).hidden=!on})};
tabs.forEach((t,i)=>{t.addEventListener("click",()=>sel(t));t.addEventListener("keydown",e=>{let j=null;if(e.key==="ArrowDown"||e.key==="ArrowRight")j=(i+1)%tabs.length;if(e.key==="ArrowUp"||e.key==="ArrowLeft")j=(i-1+tabs.length)%tabs.length;if(j!==null){e.preventDefault();tabs[j].focus();sel(tabs[j])}})});

/* selected work: filter + show all */
const LIM=9;let FL="all",EXP=false;const cases=[...document.querySelectorAll(".case")],more=$("more"),fb=[...document.querySelectorAll(".flt button")];
function applyF(){cases.forEach(c=>{const show=FL==="all"?(EXP||+c.dataset.i<LIM):c.dataset.k===FL;c.classList.toggle("off",!show)});
  more.parentElement.hidden=FL!=="all";more.textContent=EXP?"Show fewer projects":`Show all ${cases.length} projects`}
fb.forEach(b=>b.addEventListener("click",()=>{FL=b.dataset.f;fb.forEach(x=>x.setAttribute("aria-pressed",String(x===b)));applyF()}));
more.addEventListener("click",()=>{EXP=!EXP;applyF();if(!EXP)$("work").scrollIntoView({behavior:RM?"auto":"smooth"})});
applyF();

/* newsletter: opens an email the visitor sends */
$("sf").addEventListener("submit",e=>{e.preventDefault();const v=$("se").value.trim();
  if(/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)){location.href="mailto:elahe.sharifie@gmail.com?subject="+encodeURIComponent("Subscribe — The Commercial Brief")+"&body="+encodeURIComponent("Please add "+v+" to The Commercial Brief.");$("sfm").textContent="Your email app will open with a short sign-up request. Send it and you are on the list."}
  else $("sfm").textContent="Please enter a valid email address."});

/* contact form: prepares a message for WhatsApp or email */
let text="";
$("f").addEventListener("submit",e=>{e.preventDefault();const v=id=>$(id).value.trim();
  if(!v("fn")||!v("fe")||!v("fm")){$("msg").textContent="Please add your name, a contact detail and a short description.";["wa","em","cp"].forEach(i=>$(i).style.display="none");$("out").classList.add("on");return}
  const s=$("fs");text=`Name: ${v("fn")}\nCompany: ${v("fc")||"-"}\nContact: ${v("fe")}\nArea: ${s.options[s.selectedIndex].text}\nDetails: ${v("fm")}`;
  $("msg").textContent=text;$("wa").href="https://wa.me/96891996164?text="+encodeURIComponent(text);
  $("em").href="mailto:elahe.sharifie@gmail.com?subject="+encodeURIComponent("Project brief — "+v("fn"))+"&body="+encodeURIComponent(text);
  ["wa","em","cp"].forEach(i=>$(i).style.display="");$("cp").textContent="Copy text";$("out").classList.add("on")});
$("cp").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(text);$("cp").textContent="Copied"}catch(err){const r=document.createRange();r.selectNodeContents($("msg"));const g=getSelection();g.removeAllRanges();g.addRange(r)}});

/* scroll-linked: progress bar, method line, career timeline, parallax */
const prog=$("prog"),mflow=$("mflow"),mline=$("mline"),steps=[...mflow.querySelectorAll(".step")],
tlw=$("tlw"),tlfill=$("tlfill"),tis=[...tlw.querySelectorAll(".ti")],tvImgs=[...document.querySelectorAll("#tvis img")],
pars=[...document.querySelectorAll(".card .media img,.tile .media img")],heroImg=document.querySelector(".hero .bg");
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
let tick=false;
function onScroll(){tick=false;const y=scrollY,vh=innerHeight,max=document.documentElement.scrollHeight-vh;
  prog.style.transform=`scaleX(${max>0?y/max:0})`;
  const r=mflow.getBoundingClientRect();const p=RM?1:clamp((vh*.78-r.top)/(r.height*.9+vh*.15),0,1);
  mline.style.setProperty("--p",p.toFixed(3));steps.forEach((s,i)=>s.classList.toggle("on",RM||p>=i/steps.length+.02));
  const t=tlw.getBoundingClientRect();tlfill.style.transform=`scaleY(${RM?1:clamp((vh*.6-t.top)/t.height,0,1)})`;
  let act=0;tis.forEach((el,i)=>{const b=el.getBoundingClientRect();el.classList.toggle("on",RM||b.top<vh*.6);if(b.top<vh*.55)act=i});
  tvImgs.forEach((im,i)=>im.classList.toggle("on",i===act));
  if(!RM&&!mob){pars.forEach(img=>{const b=img.parentElement.getBoundingClientRect();if(b.bottom<0||b.top>vh)return;img.style.setProperty("--py",((b.top+b.height/2-vh/2)/vh*-38).toFixed(1)+"px")});
    if(y<vh)heroImg.style.transform=`translateY(${(y*.18).toFixed(1)}px)`}
}
addEventListener("scroll",()=>{if(!tick){tick=true;requestAnimationFrame(onScroll)}},{passive:true});addEventListener("resize",onScroll);onScroll();

/* card hover light */
document.querySelectorAll(".card,.wcard").forEach(c=>c.addEventListener("pointermove",e=>{const b=c.getBoundingClientRect();c.style.setProperty("--mx",(e.clientX-b.left)+"px");c.style.setProperty("--my",(e.clientY-b.top)+"px")}));

/* magnetic buttons + cursor spotlight (desktop with mouse only) */
if(fine){
  document.querySelectorAll(".mag").forEach(b=>{b.addEventListener("pointermove",e=>{if(RM)return;const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)/r.width*10}px,${(e.clientY-r.top-r.height/2)/r.height*8}px)`});b.addEventListener("pointerleave",()=>b.style.transform="")});
  const sp=$("spot");addEventListener("pointermove",e=>{sp.style.setProperty("--cx",e.clientX+"px");sp.style.setProperty("--cy",e.clientY+"px")},{passive:true});
}

/* hero: fine particle network, paused when off-screen or hidden */
(function(){const cv=$("net"),cx=cv.getContext("2d");let W,Hh,on=true,raf,pts=[],pulses=[];const N=mob?42:90,D=mob?110:150;
  function size(){const dpr=Math.min(devicePixelRatio||1,1.5);W=cv.clientWidth;Hh=cv.clientHeight;cv.width=W*dpr;cv.height=Hh*dpr;cx.setTransform(dpr,0,0,dpr,0,0);
    pts=Array.from({length:N},()=>({x:Math.random()*W,y:Math.random()*Hh,vx:(Math.random()-.5)*.12,vy:(Math.random()-.5)*.08,r:Math.random()*1.3+.3,tw:Math.random()*6.28}))}
  function frame(t){cx.clearRect(0,0,W,Hh);
    if(!RM)for(const p of pts){p.x+=p.vx;p.y+=p.vy;if(p.x<0)p.x=W;if(p.x>W)p.x=0;if(p.y<0)p.y=Hh;if(p.y>Hh)p.y=0}
    for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++){const a=pts[i],b=pts[j],d=Math.hypot(a.x-b.x,a.y-b.y);if(d<D){cx.strokeStyle=`rgba(197,163,106,${((1-d/D)*.22*(a.x/W*.6+.4)).toFixed(3)})`;cx.lineWidth=.6;cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(b.x,b.y);cx.stroke()}}
    for(const p of pts){cx.fillStyle=`rgba(232,212,170,${(.35+.35*Math.sin(t/900+p.tw)).toFixed(2)})`;cx.beginPath();cx.arc(p.x,p.y,p.r,0,6.283);cx.fill()}
    if(!RM&&Math.random()<.02&&pulses.length<3){const a=pts[Math.random()*N|0],b=pts.find(q=>q!==a&&Math.hypot(q.x-a.x,q.y-a.y)<D);if(b)pulses.push({a,b,k:0})}
    pulses=pulses.filter(u=>{u.k+=.012;const x=u.a.x+(u.b.x-u.a.x)*u.k,y=u.a.y+(u.b.y-u.a.y)*u.k;const g=cx.createRadialGradient(x,y,0,x,y,10);g.addColorStop(0,"rgba(255,226,170,.9)");g.addColorStop(1,"rgba(255,226,170,0)");cx.fillStyle=g;cx.beginPath();cx.arc(x,y,10,0,6.283);cx.fill();return u.k<1});
    if(on&&!RM&&!document.hidden)raf=requestAnimationFrame(frame)}
  size();addEventListener("resize",()=>{size();frame(performance.now())});frame(0);
  new IntersectionObserver(es=>{on=es[0].isIntersecting;cancelAnimationFrame(raf);if(on)raf=requestAnimationFrame(frame)}).observe(cv);
  document.addEventListener("visibilitychange",()=>{cancelAnimationFrame(raf);if(!document.hidden&&on)raf=requestAnimationFrame(frame)});
})();
mq.addEventListener("change",e=>{RM=e.matches;H.classList.toggle("rm",RM)});
})();
