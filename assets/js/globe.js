{
const H=document.documentElement;
const fail=()=>H.classList.add("nogl");
let rd=null;
if(!window.THREE)fail();else{try{rd=new THREE.WebGLRenderer({canvas:document.getElementById("gl"),antialias:true,alpha:true,powerPreference:"high-performance"})}catch(e){fail()}}
if(rd){
const R=THREE,mob=matchMedia("(max-width:780px)").matches,still=matchMedia("(prefers-reduced-motion:reduce)").matches;
rd.setPixelRatio(Math.min(devicePixelRatio||1,mob?1.5:1.8));
rd.setClearColor(0x000000,0);
const scene=new R.Scene(),cam=new R.PerspectiveCamera(36,1,.1,100);cam.position.set(0,0,8);
const world=new R.Group(),tilt=new R.Group(),spin=new R.Group();
scene.add(world);world.add(tilt);tilt.add(spin);tilt.rotation.x=.52;
const N=mob?2800:6000,pos=new Float32Array(N*3),ga=Math.PI*(3-Math.sqrt(5));
for(let i=0;i<N;i++){const y=1-(i/(N-1))*2,r=Math.sqrt(1-y*y),th=ga*i;pos[i*3]=Math.cos(th)*r;pos[i*3+1]=y;pos[i*3+2]=Math.sin(th)*r}
const dg=new R.BufferGeometry();dg.setAttribute("position",new R.BufferAttribute(pos,3));
const dots=new R.Points(dg,new R.PointsMaterial({color:0x8fdcd2,size:mob?.02:.015,transparent:true,opacity:.6,depthWrite:false}));
dots.renderOrder=2;spin.add(dots);
const core=new R.Mesh(new R.SphereGeometry(.982,64,64),new R.MeshBasicMaterial({color:0x061619}));core.renderOrder=1;spin.add(core);
for(let k=-2;k<=2;k++){const la=k*30*Math.PI/180,rr=Math.cos(la),c=new R.EllipseCurve(0,0,rr,rr,0,Math.PI*2);const g=new R.BufferGeometry().setFromPoints(c.getPoints(120).map(p=>new R.Vector3(p.x,Math.sin(la),p.y)));const l=new R.Line(g,new R.LineBasicMaterial({color:0x7fd1c8,transparent:true,opacity:k?0.07:.14}));l.renderOrder=2;spin.add(l)}
const glowM=new R.ShaderMaterial({uniforms:{c:{value:new R.Color(0x3fbcae)},k:{value:1}},vertexShader:"varying vec3 n;void main(){n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform vec3 c;uniform float k;varying vec3 n;void main(){float i=pow(clamp(-n.z,0.,1.),3.)*1.5*k;gl_FragColor=vec4(c*i,i);}",side:R.BackSide,blending:R.AdditiveBlending,transparent:true,depthWrite:false});
const glow=new R.Mesh(new R.SphereGeometry(1.28,64,64),glowM);world.add(glow);
const v3=(la,lo,r)=>{const p=(90-la)*Math.PI/180,t=(lo+180)*Math.PI/180;return new R.Vector3(-r*Math.sin(p)*Math.cos(t),r*Math.cos(p),r*Math.sin(p)*Math.sin(t))};
const HUB=[["teh",38,44],["mct",22,58],["dxb",48,16],["ist",28,100],["eu",-4,112],["sha",-24,30],["h6",42,-20],["h7",8,76],["h8",58,64]];
const hubs={},lay=document.getElementById("lbl");
HUB.forEach(([k,la,lo])=>{const p=v3(la,lo,1.004);const m=new R.Mesh(new R.SphereGeometry(k==="teh"?.03:.022,16,16),new R.MeshBasicMaterial({color:0xffc29a,transparent:true}));m.position.copy(p);m.renderOrder=3;spin.add(m);
const ring=new R.Mesh(new R.RingGeometry(.035,.05,40),new R.MeshBasicMaterial({color:0xec8a50,transparent:true,side:R.DoubleSide,depthWrite:false}));ring.position.copy(p);ring.lookAt(p.clone().multiplyScalar(2));ring.renderOrder=3;spin.add(ring);
const s=document.createElement("span");hubs[k]={p,m,ring,s,dy:k==="mct"?10:-26}});
const ROUT=[["teh","mct"],["teh","dxb"],["dxb","h6"],["mct","h7"],["h7","ist"],["ist","eu"],["mct","sha"],["teh","h8"],["h8","ist"],["dxb","sha"]];
const arcs=ROUT.map(([a,b],i)=>{const A=hubs[a].p,B=hubs[b].p,d=A.distanceTo(B),M=A.clone().add(B).normalize().multiplyScalar(1+d*.42);const cur=new R.QuadraticBezierCurve3(A,M,B),pts=cur.getPoints(90);
const base=new R.Line(new R.BufferGeometry().setFromPoints(pts),new R.LineBasicMaterial({color:0xec8a50,transparent:true,opacity:.28}));
const cg=new R.BufferGeometry().setFromPoints(pts),comet=new R.Line(cg,new R.LineBasicMaterial({color:0xffc29a,transparent:true,opacity:1}));
const head=new R.Mesh(new R.SphereGeometry(.014,10,10),new R.MeshBasicMaterial({color:0xffffff,transparent:true}));
[base,comet,head].forEach(o=>{o.renderOrder=3;spin.add(o)});return{cur,cg,head,base,comet,off:i*.29,sp:.16+(i%3)*.035}});
const DN=mob?350:900,dp=new Float32Array(DN*3);for(let i=0;i<DN;i++){dp[i*3]=(Math.random()-.5)*18;dp[i*3+1]=(Math.random()-.5)*12;dp[i*3+2]=(Math.random()-.5)*8-2}
const dgeo=new R.BufferGeometry();dgeo.setAttribute("position",new R.BufferAttribute(dp,3));
const dust=new R.Points(dgeo,new R.PointsMaterial({color:0xf0b58e,size:.026,transparent:true,opacity:.32,depthWrite:false}));scene.add(dust);
const anchors=[...document.querySelectorAll("[data-globe]")];
const st={x:0,y:0,s:1,o:1},tg={x:0,y:0,s:1,o:1};let W=1,Hh=1,first=true,lang="";
function size(){W=innerWidth;Hh=innerHeight;rd.setSize(W,Hh,false);cam.aspect=W/Hh;cam.updateProjectionMatrix()}
size();addEventListener("resize",size);
function aim(){
const vh=2*Math.tan(cam.fov*Math.PI/360)*cam.position.z,vw=vh*cam.aspect;let best=null,bd=1e9;
for(const a of anchors){const r=a.getBoundingClientRect();if(r.bottom<Hh*.08||r.top>Hh*.92)continue;const d=Math.abs(r.top+r.height/2-Hh/2);if(d<bd){bd=d;best=[a,r]}}
if(best){const[a,r]=best,sz=Math.min(r.width,r.height),dy=parseFloat(a.dataset.dy||0)*sz;tg.x=((r.left+r.width/2)/W-.5)*vw;tg.y=-((r.top+r.height/2+dy)/Hh-.5)*vh;tg.s=(sz/2/Hh)*vh/1.18*parseFloat(a.dataset.s||1);tg.o=1}
else{const rtl=H.dir==="rtl";tg.x=(rtl?-1:1)*vw*(mob?.18:.3);tg.y=-vh*.05;tg.s=vh*(mob?.36:.42);tg.o=.2}
if(first){Object.assign(st,tg);first=false}}
const tmp=new R.Vector3(),cp=new R.Vector3();let t=0,last=performance.now(),scr=0;
function frame(now){
requestAnimationFrame(frame);
if(document.hidden)return;
const dt=Math.min(.05,(now-last)/1000);last=now;if(!still)t+=dt;
aim();const e=still?1:1-Math.pow(.0025,dt);
for(const k of["x","y","s","o"])st[k]+=(tg[k]-st[k])*e;
scr+=((scrollY||0)-scr)*e;
world.position.set(st.x,st.y,0);world.scale.setScalar(st.s);
spin.rotation.y=-2.5+Math.sin(t*.12)*.22+Math.sin(scr*.0006)*.25;
tilt.rotation.x=.5+Math.sin(t*.09)*.04;
dots.material.opacity=.6*st.o+.08;glowM.uniforms.k.value=.35+.65*st.o;
dust.position.y=scr*.0016;dust.rotation.y=t*.01;
for(const a of arcs){const ph=(t*a.sp+a.off)%1.35,k=Math.min(1,ph)*90|0;a.cg.setDrawRange(Math.max(0,k-16),Math.min(k,16));a.head.visible=ph<1&&st.o>.45;a.head.position.copy(a.cur.getPoint(Math.min(ph,1)));const q=st.o*st.o;a.base.material.opacity=.28*q;a.comet.material.opacity=q;a.head.material.opacity=q}
for(const k in hubs){const h=hubs[k],sc=1+.6*((t*.8+k.length*.3)%1);h.ring.scale.setScalar(sc);h.ring.material.opacity=(1-((t*.8+k.length*.3)%1))*st.o*st.o;h.m.material.opacity=Math.max(0,(st.o-.25)/.75);h.m.visible=h.ring.visible=st.o>.45}
rd.render(scene,cam);
const L2=H.lang;if(L2!==lang){lang=L2;for(const k in hubs)hubs[k].s.textContent=window.ES_LBL?window.ES_LBL[lang==="fa"?"fa":"en"][k]:k}
world.updateMatrixWorld();cam.getWorldDirection(cp);
for(const k in hubs){const h=hubs[k];h.m.getWorldPosition(tmp);const n=tmp.clone().sub(world.position).normalize();const face=-n.dot(cp);const pr=tmp.clone().project(cam);
const x=(pr.x+1)/2*W,y=(1-pr.y)/2*Hh;h.s.style.transform=`translate(${(x+10).toFixed(1)}px,${(y+h.dy).toFixed(1)}px)`;h.s.style.opacity=(face>.25&&st.o>.7&&st.s>.9)?1:0}
}
requestAnimationFrame(frame);
}
}
