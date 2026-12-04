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

/* expandable details (services, projects) */
document.querySelectorAll(".tog").forEach(t=>t.addEventListener("click",()=>{const o=t.getAttribute("aria-expanded")!=="true";t.setAttribute("aria-expanded",String(o));document.getElementById(t.getAttribute("aria-controls")).classList.toggle("open",o)}));

/* current section in nav */
const navA=[...document.querySelectorAll(".links a")];
const secObs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){navA.forEach(a=>a.classList.toggle("cur",a.getAttribute("href")==="#"+e.target.id))}}),{rootMargin:"-45% 0px -50% 0px"});
navA.forEach(a=>{const el=document.querySelector(a.getAttribute("href"));if(el)secObs.observe(el)});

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

/* contact form: builds a structured lead and prepares a message for WhatsApp or email.
   CRM-ready: LEAD_ENDPOINT stays null, so nothing leaves the browser. To connect a CRM later,
   set it to a form endpoint, add that host to connect-src in the CSP and update privacy.html. */
const LEAD_ENDPOINT=null;
let text="";
const fsel=$("fs"),setInterest=v=>{if(!v)return;const o=[...fsel.options].find(x=>x.text===v);if(o)fsel.value=o.value};
document.querySelectorAll("[data-interest]").forEach(a=>a.addEventListener("click",()=>setInterest(a.dataset.interest)));
const lead=()=>{const v=id=>$(id).value.trim();return {name:v("fn"),company:v("fc"),position:v("fp"),email:v("fe"),country:v("fy"),industry:v("fi"),interest:fsel.value?fsel.options[fsel.selectedIndex].text:"General enquiry",description:v("fm"),source:location.href,created:new Date().toISOString()}};
$("f").addEventListener("submit",e=>{e.preventDefault();const L=lead();
  const bad=!L.name||!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(L.email)||!L.description;
  if(bad){$("msg").textContent="Please add your name, a valid business email and a short project description.";["wa","em","cp"].forEach(i=>$(i).style.display="none");$("out").classList.add("on");return}
  text=`Name: ${L.name}\nCompany: ${L.company||"-"}\nPosition: ${L.position||"-"}\nEmail: ${L.email}\nCountry: ${L.country||"-"}\nIndustry: ${L.industry||"-"}\nArea of interest: ${L.interest}\n\n${L.description}`;
  $("msg").textContent=text;$("wa").href="https://wa.me/96891996164?text="+encodeURIComponent(text);
  $("em").href="mailto:elahe.sharifie@gmail.com?subject="+encodeURIComponent(L.interest+" — "+L.name+(L.company?", "+L.company:""))+"&body="+encodeURIComponent(text);
  ["wa","em","cp"].forEach(i=>$(i).style.display="");$("cp").textContent="Copy text";$("out").classList.add("on");
  if(LEAD_ENDPOINT)fetch(LEAD_ENDPOINT,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(L)}).catch(()=>{})});
$("cp").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(text);$("cp").textContent="Copied"}catch(err){const r=document.createRange();r.selectNodeContents($("msg"));const g=getSelection();g.removeAllRanges();g.addRange(r)}});

/* case studies in a dialog */
const dlg=$("csdlg"),dbody=$("csbody");let opener=null;
document.querySelectorAll(".cs").forEach(b=>b.addEventListener("click",()=>{opener=b;dbody.replaceChildren($(b.dataset.cs).content.cloneNode(true));dbody.querySelector("h2").id="csttl";dlg.showModal();dlg.scrollTop=0;$("csx").focus()}));
$("csx").addEventListener("click",()=>dlg.close());
dlg.addEventListener("click",e=>{if(e.target===dlg)dlg.close()});
dlg.addEventListener("close",()=>{if(opener&&!dlg.dataset.go)opener.focus();delete dlg.dataset.go});
$("csgo").addEventListener("click",()=>{dlg.dataset.go=1;dlg.close();setInterest("Commercial & procurement projects")});

/* counters: the final value is already in the HTML; animate only when it scrolls into view */
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cio.unobserve(e.target);if(RM)return;const el=e.target,to=+el.dataset.to,t0=performance.now();
  const step=t=>{const k=Math.min(1,(t-t0)/1300);el.textContent=Math.round(to*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(step)};el.textContent="0";requestAnimationFrame(step)}),{threshold:.6});
document.querySelectorAll(".cnt").forEach(el=>cio.observe(el));

/* market map legend */
const dmap=document.querySelector(".dmap"),lbtn=[...document.querySelectorAll(".mleg button")];let pin="";
const hl=r=>{dmap.setAttribute("class","dmap"+(r?" hl hl-"+r:""))};
lbtn.forEach(b=>{b.addEventListener("click",()=>{pin=pin===b.dataset.r?"":b.dataset.r;lbtn.forEach(x=>x.setAttribute("aria-pressed",String(x.dataset.r===pin)));hl(pin)});
  b.addEventListener("pointerenter",()=>hl(b.dataset.r));b.addEventListener("pointerleave",()=>hl(pin))});

/* value chain tabs (arrow keys move between links) */
const tabs=[...document.querySelectorAll(".cflow [role=tab]")];
const sel=t=>{tabs.forEach(x=>{const on=x===t;x.setAttribute("aria-selected",String(on));x.tabIndex=on?0:-1;$(x.getAttribute("aria-controls")).hidden=!on})};
tabs.forEach((t,i)=>{t.addEventListener("click",()=>sel(t));t.addEventListener("keydown",e=>{const d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(e.key==="Home"||e.key==="End"||d){e.preventDefault();const n=e.key==="Home"?0:e.key==="End"?tabs.length-1:(i+d+tabs.length)%tabs.length;sel(tabs[n]);tabs[n].focus()}})});

/* scroll-linked: progress bar, method line, career timeline, parallax */
const prog=$("prog"),mflow=$("mflow"),mline=$("mline"),steps=[...mflow.querySelectorAll(".step")],
tlw=$("tlw"),tlfill=$("tlfill"),tis=[...tlw.querySelectorAll(".ti")],
pars=[...document.querySelectorAll(".tile .media img")],heroImg=document.querySelector(".hero .bg");
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
let tick=false;
function onScroll(){tick=false;const y=scrollY,vh=innerHeight,max=document.documentElement.scrollHeight-vh;
  prog.style.transform=`scaleX(${max>0?y/max:0})`;
  const r=mflow.getBoundingClientRect();const p=RM?1:clamp((vh*.78-r.top)/(r.height*.9+vh*.15),0,1);
  mline.style.setProperty("--p",p.toFixed(3));steps.forEach((s,i)=>s.classList.toggle("on",RM||p>=i/steps.length+.02));
  const t=tlw.getBoundingClientRect();tlfill.style.transform=`scaleY(${RM?1:clamp((vh*.6-t.top)/t.height,0,1)})`;
  tis.forEach(el=>{const b=el.getBoundingClientRect();el.classList.toggle("on",RM||b.top<vh*.6)});
  if(!RM&&!mob){pars.forEach(img=>{const b=img.parentElement.getBoundingClientRect();if(b.bottom<0||b.top>vh)return;img.style.setProperty("--py",((b.top+b.height/2-vh/2)/vh*-38).toFixed(1)+"px")});
    if(y<vh)heroImg.style.transform=`translateY(${(y*.18).toFixed(1)}px)`}
}
addEventListener("scroll",()=>{if(!tick){tick=true;requestAnimationFrame(onScroll)}},{passive:true});addEventListener("resize",onScroll);onScroll();

/* card hover light */
document.querySelectorAll(".svc,.eng").forEach(c=>c.addEventListener("pointermove",e=>{const b=c.getBoundingClientRect();c.style.setProperty("--mx",(e.clientX-b.left)+"px");c.style.setProperty("--my",(e.clientY-b.top)+"px")}));

/* magnetic buttons + cursor spotlight (desktop with mouse only) */
if(fine){
  document.querySelectorAll(".mag").forEach(b=>{b.addEventListener("pointermove",e=>{if(RM)return;const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)/r.width*10}px,${(e.clientY-r.top-r.height/2)/r.height*8}px)`});b.addEventListener("pointerleave",()=>b.style.transform="")});
  const sp=$("spot");addEventListener("pointermove",e=>{sp.style.setProperty("--cx",e.clientX+"px");sp.style.setProperty("--cy",e.clientY+"px")},{passive:true});
}

/* hero: fine particle network, paused when off-screen or hidden */
(function(){const cv=$("net"),cx=cv.getContext("2d");let W,Hh,on=true,raf,pts=[],pulses=[];const N=mob?16:30,D=mob?170:270;
  function size(){const dpr=Math.min(devicePixelRatio||1,1.5);W=cv.clientWidth;Hh=cv.clientHeight;cv.width=W*dpr;cv.height=Hh*dpr;cx.setTransform(dpr,0,0,dpr,0,0);
    const X0=mob?0:.4;pts=Array.from({length:N},()=>({x:W*(X0+Math.random()*(1-X0)),y:Math.random()*Hh*.82,vx:(Math.random()-.5)*.07,vy:(Math.random()-.5)*.05,r:Math.random()*1.4+.9,ring:Math.random()<.35,tw:Math.random()*6.28}))}
  function frame(t){cx.clearRect(0,0,W,Hh);
    if(!RM)for(const p of pts){p.x+=p.vx;p.y+=p.vy;if(p.x<W*(mob?0:.4))p.vx=Math.abs(p.vx);if(p.x>W)p.vx=-Math.abs(p.vx);if(p.y<0)p.vy=Math.abs(p.vy);if(p.y>Hh*.82)p.vy=-Math.abs(p.vy)}
    for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++){const a=pts[i],b=pts[j],d=Math.hypot(a.x-b.x,a.y-b.y);if(d<D){cx.strokeStyle=`rgba(190,205,220,${((1-d/D)*.2).toFixed(3)})`;cx.lineWidth=.7;cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(b.x,b.y);cx.stroke()}}
    for(const p of pts){const al=(.45+.3*Math.sin(t/1100+p.tw)).toFixed(2);cx.fillStyle=`rgba(232,220,195,${al})`;cx.beginPath();cx.arc(p.x,p.y,p.r,0,6.283);cx.fill();if(p.ring){cx.strokeStyle=`rgba(197,163,106,${(al*.5).toFixed(2)})`;cx.lineWidth=.8;cx.beginPath();cx.arc(p.x,p.y,p.r+4.5,0,6.283);cx.stroke()}}
    if(!RM&&Math.random()<.012&&pulses.length<2){const a=pts[Math.random()*N|0],b=pts.find(q=>q!==a&&Math.hypot(q.x-a.x,q.y-a.y)<D);if(b)pulses.push({a,b,k:0})}
    pulses=pulses.filter(u=>{u.k+=.012;const x=u.a.x+(u.b.x-u.a.x)*u.k,y=u.a.y+(u.b.y-u.a.y)*u.k;const g=cx.createRadialGradient(x,y,0,x,y,10);g.addColorStop(0,"rgba(255,226,170,.9)");g.addColorStop(1,"rgba(255,226,170,0)");cx.fillStyle=g;cx.beginPath();cx.arc(x,y,10,0,6.283);cx.fill();return u.k<1});
    if(on&&!RM&&!document.hidden)raf=requestAnimationFrame(frame)}
  size();addEventListener("resize",()=>{size();frame(performance.now())});frame(0);
  new IntersectionObserver(es=>{on=es[0].isIntersecting;cancelAnimationFrame(raf);if(on)raf=requestAnimationFrame(frame)}).observe(cv);
  document.addEventListener("visibilitychange",()=>{cancelAnimationFrame(raf);if(!document.hidden&&on)raf=requestAnimationFrame(frame)});
})();
mq.addEventListener("change",e=>{RM=e.matches;H.classList.toggle("rm",RM)});
})();
