/* Justification with optimal line breaking (Knuth–Plass, via tex-linebreak; no hyphenation).
   Every paragraph is broken into lines that spread the spare space evenly, then justified.
   If a paragraph would still open wide word gaps (very narrow boxes), it is set flush-left; in card
   grids that decision is made for the whole group, so neighbouring cards share one alignment. */
(function(){const TL=window.texLineBreak_lib;const SEL="p,dd,.pbody li,.refs li",LIM=.6,G=".pgrid,.sgrid,.igrid,.cases,.mflow,.egrid,.cflow,.chain,.pgr,.ingrid";const root=document.documentElement;
function gaps(e){const w=e.clientWidth;if(!w)return false;const cs=getComputedStyle(e),fs=parseFloat(cs.fontSize),cw=w-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight);
 const r=document.createRange();r.selectNodeContents(e);const lines={};for(const q of r.getClientRects()){if(!q.width)continue;const k=Math.round(q.top/4);const L=lines[k]||(lines[k]={l:q.left,r:q.right});L.l=Math.min(L.l,q.left);L.r=Math.max(L.r,q.right)}
 const ks=Object.keys(lines).map(Number).sort((a,b)=>a-b);ks.pop();
 for(const k of ks){const lw=lines[k].r-lines[k].l,sp=Math.max(1,Math.round(lw/(fs*3))-1);if((cw-lw)/sp/fs>LIM)return true}return false}
function fit(){const all=[...document.querySelectorAll(SEL)];
 all.forEach(e=>{if(e.dataset.tl){try{TL.unjustifyContent(e)}catch(x){}delete e.dataset.tl}e.style.whiteSpace="";e.style.width="";e.classList.remove("rag")});
 const els=all.filter(e=>e.clientWidth>0&&getComputedStyle(e).textAlign==="justify");
 const ws=els.map(e=>e.getBoundingClientRect().width);els.forEach((e,i)=>e.style.width=ws[i]+"px");
 if(TL){try{TL.justifyContent(els);els.forEach(e=>e.dataset.tl=1)}catch(x){}}
 const bad=new Set(),groups=new Map();els.forEach(e=>{if(e.scrollWidth>e.clientWidth+2)bad.add(e)});
 root.classList.add("jm");
 for(const e of els){const g=e.closest(G);if(g){const gg=groups.get(g)||{};groups.set(g,gg);const c=e.tagName+"."+e.className;(gg[c]=gg[c]||[]).push(e)}if(gaps(e))bad.add(e)}
 root.classList.remove("jm");
 for(const gg of groups.values())for(const l of Object.values(gg))if(l.some(e=>bad.has(e)))l.forEach(e=>bad.add(e));
 bad.forEach(e=>{if(e.dataset.tl){try{TL.unjustifyContent(e)}catch(x){}delete e.dataset.tl}e.style.whiteSpace="";e.style.width="";e.classList.add("rag")});return bad.size}
window.esFit=fit;let t,lw=innerWidth;const go=()=>{if(innerWidth===lw)return;lw=innerWidth;clearTimeout(t);t=setTimeout(fit,150)};
(document.fonts?document.fonts.ready:Promise.resolve()).then(fit);addEventListener("resize",go);
document.addEventListener("click",e=>{if(e.target.closest(".tog,.cs,details summary,.flt button,#more,[role=tab]"))setTimeout(fit,80)});})();
