/* Legendary Artworks · SylphineSpirit — sito */
{
/* ====== I TUOI LINK ====== */
const DA_SHOP="https://www.deviantart.com/sylphinespirit/shop";
const DA_GALLERY="https://www.deviantart.com/sylphinespirit/gallery/103758757/legendary-artworks";
const DA_ALL="https://www.deviantart.com/sylphinespirit/gallery";
const NEW_COUNT=2; // quante delle ultime carte pubblicate mostrano il badge NEW
/* ========================= */
const GLOW=["#ff3fa4","#3fe0ff","#ffd84d","#9b6bff","#3fffb0","#ff7a3f"];
const RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
const $=id=>document.getElementById(id);
const pad=n=>String(n).padStart(3,"0");
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const today=()=>{const d=new Date();return`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`};
const days=s=>{const[y,m,d]=String(s).split("-").map(Number),t=new Date();return Math.round((new Date(t.getFullYear(),t.getMonth(),t.getDate())-new Date(y,m-1,d))/864e5)};
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const shuffle=l=>{l=[...l];for(let i=l.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[l[i],l[j]]=[l[j],l[i]]}return l};
const store={get:k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const okLink=u=>/^https:\/\//.test(u||"");
/* accetta anche link incollati senza https:// o con http:// */
const fixLink=u=>{u=String(u||"").trim().replace(/^<|>$/g,"");if(!u)return"";if(/^http:\/\//i.test(u))u="https://"+u.slice(7);if(!/^https:\/\//i.test(u)&&/^[\w-]+(\.[\w-]+)+(\/|$)/.test(u))u="https://"+u;return okLink(u)?u:null};
const COLORS=[["#ff3fa4","#4a0f4a"],["#9b6bff","#1c1050"],["#3fffb0","#0b3a3a"],["#3fe0ff","#0d2050"],["#ffb648","#5a1a10"],["#ff7a9c","#3a1046"],["#e8c36a","#3a2208"]];
const EMB=[ // simboli delle bustine
 `<svg viewBox="0 0 100 100"><rect x="30" y="18" width="40" height="58" rx="5" fill="#fff" opacity=".9" transform="rotate(-12 50 50)"/><rect x="34" y="24" width="40" height="58" rx="5" fill="#2a1257" stroke="#ffe7a6" stroke-width="3" transform="rotate(8 50 50)"/><path d="M54 40l3 10 10 3-10 3-3 10-3-10-10-3 10-3z" fill="#ffe7a6"/></svg>`,
 `<svg viewBox="0 0 100 100"><path d="M50 10 L72 70 H28Z" fill="#2a1257" stroke="#ffe7a6" stroke-width="3"/><ellipse cx="50" cy="72" rx="34" ry="9" fill="#2a1257" stroke="#ffe7a6" stroke-width="3"/><path d="M48 34l2-7 2 7 7 2-7 2-2 7-2-7-7-2z" fill="#ffe7a6"/></svg>`,
 `<svg viewBox="0 0 100 100" fill="#fff"><ellipse cx="50" cy="64" rx="18" ry="15"/><circle cx="28" cy="42" r="8"/><circle cx="42" cy="28" r="8"/><circle cx="58" cy="28" r="8"/><circle cx="72" cy="42" r="8"/></svg>`,
 `<svg viewBox="0 0 100 100"><path d="M50 12 L82 76 H18Z" fill="#ffffff22" stroke="#fff" stroke-width="3"/><path d="M50 12 L50 76" stroke="#fff" stroke-width="2"/><path d="M60 50 L96 40 M62 56 L96 56 M60 62 L96 72" stroke="#ff3fa4" stroke-width="4"/><path d="M4 48 L40 50" stroke="#fff" stroke-width="4"/></svg>`,
 `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="34" fill="#2a1257" stroke="#ffe7a6" stroke-width="4"/><path d="M50 26l6 17 18 1-14 11 5 18-15-10-15 10 5-18-14-11 18-1z" fill="#ffe7a6"/></svg>`,
 `<svg viewBox="0 0 100 100"><path d="M62 16a34 34 0 1 0 22 50a28 28 0 1 1-22-50z" fill="#ffe7a6"/><path d="M70 30l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="#fff"/></svg>`,
 `<svg viewBox="0 0 100 100"><g fill="none" stroke="#ffe7a6" stroke-width="3"><circle cx="50" cy="50" r="40"/><path d="M50 12 L83 70 L17 70Z M50 88 L17 30 L83 30Z"/></g><path d="M50 34l4 12 12 4-12 4-4 12-4-12-12-4 12-4z" fill="#fff"/></svg>`];
const SITE=Object.assign({cur:"$",price:10,collections:[]},window.SITE||{});
let A=(window.ARTWORKS||[]).map(a=>({...a}));const URLS={};
const src=a=>URLS[a.img]||a.img;
const newest=()=>new Set([...A].sort((x,y)=>String(y.date).localeCompare(String(x.date))||y.n-x.n).slice(0,NEW_COUNT).map(x=>x.n));
const isNew=a=>!a.sold&&newest().has(a.n);
const priceOf=a=>a.price!==undefined&&a.price!==""?a.price:SITE.price;
const money=a=>`${SITE.cur}${priceOf(a)}`;
const BSVG=`<svg viewBox="0 0 100 100"><g fill="none" stroke="#e8c36a" stroke-width="2"><circle cx="50" cy="50" r="44"/><path d="M50 8 L86 72 L14 72Z M50 92 L14 28 L86 28Z"/></g><path d="M50 30l4 16 16 4-16 4-4 16-4-16-16-4 16-4z" fill="#ffe7a6"/></svg>`;
$("daLink").href=DA_SHOP;$("heroShop").href=DA_SHOP;

/* ====== particelle ====== */
const fx=$("fx"),fc=fx.getContext("2d");let P=[],raf=0;
const em=$("embers"),ec=em.getContext("2d");
const fit=()=>{fx.width=innerWidth*devicePixelRatio;fx.height=innerHeight*devicePixelRatio;em.width=em.clientWidth*devicePixelRatio;em.height=em.clientHeight*devicePixelRatio};
function mid(el){const r=el.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]}
function burst(x,y,cols,n=30,pow=8){if(RM)return;for(let i=0;i<n;i++){const a=Math.random()*6.283,v=pow*(.35+Math.random());P.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-2,l:1,d:.015+Math.random()*.02,r:2+Math.random()*4,c:cols[i%cols.length],s:Math.random()<.5,g:.2})}if(!raf)raf=requestAnimationFrame(tick)}
function spark(o){P.push(o);if(!raf)raf=requestAnimationFrame(tick)}
function star(ctx,r){ctx.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,l=i%2?r*.35:r*1.7;ctx.lineTo(Math.cos(a)*l,Math.sin(a)*l)}ctx.fill()}
function tick(){const D=devicePixelRatio;fc.setTransform(1,0,0,1,0,0);fc.clearRect(0,0,fx.width,fx.height);P=P.filter(p=>p.l>0);
  for(const p of P){p.vx*=.98;p.vy+=p.g;p.x+=p.vx;p.y+=p.vy;p.l-=p.d;fc.setTransform(D,0,0,D,p.x*D,p.y*D);fc.globalAlpha=Math.max(0,p.l);fc.fillStyle=p.c;if(p.s)star(fc,p.r);else{fc.beginPath();fc.arc(0,0,p.r*.6,0,7);fc.fill()}}
  raf=P.length?requestAnimationFrame(tick):0}
function pop(el,cls="bump"){if(!el||RM)return;el.classList.remove(cls);void el.offsetWidth;el.classList.add(cls)}
const E=Array.from({length:70},()=>({x:Math.random(),y:Math.random(),v:.0006+Math.random()*.0016,r:.6+Math.random()*2.2,w:Math.random()*6.28,c:Math.random()<.6?"#e8c36a":Math.random()<.5?"#ff3fa4":"#3fe0ff"}));
function embers(){if(!$("vHome").hidden){const W=em.width,H=em.height;ec.clearRect(0,0,W,H);for(const e of E){e.y-=e.v;e.w+=.02;if(e.y<-.02){e.y=1.02;e.x=Math.random()}
  const x=(e.x+Math.sin(e.w)*.01)*W,y=e.y*H;ec.globalAlpha=.25+.6*Math.abs(Math.sin(e.w));ec.fillStyle=e.c;ec.beginPath();ec.arc(x,y,e.r*devicePixelRatio,0,7);ec.fill()}}
  if(!RM)requestAnimationFrame(embers)}
fit();addEventListener("resize",fit);embers();

/* ====== suoni (sintetizzati, niente file) ====== */
let AC,SND=store.get("la-snd")!==false;
function tone(f,t=0,dur=.12,type="triangle",vol=.06,slide){if(!SND)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();const n=AC.currentTime+t,o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,n);if(slide)o.frequency.exponentialRampToValueAtTime(slide,n+dur);g.gain.setValueAtTime(vol,n);g.gain.exponentialRampToValueAtTime(.0001,n+dur);o.connect(g).connect(AC.destination);o.start(n);o.stop(n+dur+.02)}catch(e){}}
const sfx={flip:()=>tone(520,0,.08,"triangle",.05,900),tap:()=>tone(660,0,.05,"square",.03),
  good:()=>{tone(660,0,.08);tone(990,.07,.14)},bad:()=>{tone(220,0,.18,"sawtooth",.04,140)},
  combo:n=>[0,1,2].forEach(i=>tone(660*Math.pow(1.25,i+n*.5),i*.06,.12,"square",.035)),
  win:()=>[523,659,784,1047,1319].forEach((f,i)=>tone(f,i*.09,.22,"square",.04)),
  star:i=>tone(880*Math.pow(1.2,i),0,.25,"triangle",.07),swap:()=>tone(380,0,.07,"triangle",.04,520),
  whoosh:()=>tone(200,0,.25,"sawtooth",.02,900),thud:()=>{tone(90,0,.25,"sine",.18,40);tone(160,0,.08,"square",.04)}};
const setSnd=v=>{SND=v;store.set("la-snd",v)};

/* ====== carte ====== */
function cardHTML(a,i,shown){
  const sq=a.h/a.w<1.1;
  return`<div class="tilt${shown?" shown":""}${a.sold?" isold":""}" tabindex="0" role="button" aria-label="Open Legendary Artwork #${pad(a.n)}${a.sold?", sold":""}" data-n="${a.n}" style="--glow:${GLOW[i%GLOW.length]}"><div class="flip">
    <div class="card${sq?" sqf":""}"><img src="${esc(src(a))}" alt="Legendary Artwork #${pad(a.n)}" loading="lazy" decoding="async" width="${+a.w||900}" height="${+a.h||900}">${sq?`<span class="lab">#${pad(a.n)}</span>`:""}${a.sold?`<span class="stamp${shown?"":" pend"}"><i>SOLD</i></span>`:isNew(a)?'<span class="newb">NEW</span>':""}<div class="holo"></div><div class="spark"></div><div class="glare"></div></div><div class="back">${BSVG}</div></div></div>`;
}
/* inclinazione a molla */
const LIVE=new Set();let springRaf=0;
function spring(){springRaf=0;for(const k of LIVE){const g=k.goal,v=k.v,p=k.p;let moving=false;
    for(const q of["rx","ry","x","y","s"]){const f=q==="s"?.12:.08;v[q]=(v[q]+(g[q]-p[q])*f)*.78;p[q]+=v[q];if(Math.abs(v[q])>.0005||Math.abs(g[q]-p[q])>.002)moving=true}
    const c=k.c.style;c.setProperty("--rx",p.rx+"deg");c.setProperty("--ry",p.ry+"deg");c.setProperty("--s",p.s);
    c.setProperty("--mx",p.x*100+"%");c.setProperty("--my",p.y*100+"%");c.setProperty("--hx",p.x*100+"%");c.setProperty("--hy",p.y*100+"%");
    if(!moving&&!k.on)LIVE.delete(k)}
  if(LIVE.size)springRaf=requestAnimationFrame(spring)}
function bind(t,sel=".card",scale=1.09){
  const c=t.querySelector(sel);if(RM||!c||t._b)return;t._b=1;
  const k={c,on:false,p:{rx:0,ry:0,x:.5,y:.5,s:1},v:{rx:0,ry:0,x:0,y:0,s:0},goal:{rx:0,ry:0,x:.5,y:.5,s:1}};
  const go=()=>{LIVE.add(k);if(!springRaf)springRaf=requestAnimationFrame(spring)};
  t.addEventListener("pointermove",e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
    if(x<-.15||x>1.15||y<-.15||y>1.15)return;
    if(!k.on){k.on=true;t.classList.add("act")}
    k.goal={rx:(.5-y)*28,ry:(x-.5)*28,x,y,s:t.closest(".lb")?1.02:scale};go()});
  t.addEventListener("pointerleave",()=>{k.on=false;t.classList.remove("act");k.goal={rx:0,ry:0,x:.5,y:.5,s:1};go()});
}
/* timbro SOLD che cade */
function stampDrop(t,big){const s=t.querySelector(".stamp");if(!s)return;
  if(RM){s.classList.remove("pend");return}
  s.classList.remove("pend","drop");void s.offsetWidth;s.classList.add("drop");
  const c=t.querySelector(".card");c.classList.remove("thud");void c.offsetWidth;c.classList.add("thud");
  setTimeout(()=>{const[x,y]=mid(s);burst(x,y,["#ff2d4f","#ffd84d","#fff","#ff8fa0"],big?44:22,big?10:6);if(big)sfx.thud()},430)}

/* ====== HOME ====== */
let ORDER=[],FAN=null,introDone,introReady=new Promise(r=>introDone=r);
const flipIO=new IntersectionObserver(es=>{
  const vis=es.filter(e=>e.isIntersecting).sort((a,b)=>a.boundingClientRect.top-b.boundingClientRect.top||a.boundingClientRect.left-b.boundingClientRect.left);
  vis.forEach((e,i)=>{const t=e.target;flipIO.unobserve(t);
    setTimeout(()=>{t.classList.add("shown");sfx.flip();if(!RM){const[x,y]=mid(t);burst(x,y,["#e8c36a","#fff","#ff3fa4"],10,4)}
      if(t.classList.contains("isold"))setTimeout(()=>stampDrop(t,false),650)},RM?0:i*110)})},{threshold:.3,rootMargin:"0px 0px -8% 0px"});
function render(){
  const nw=A.filter(a=>a.s==="new"&&(!$("onlyNew").checked||!a.sold)).sort((x,y)=>y.n-x.n),od=A.filter(a=>a.s!=="new"&&(!$("onlyOld").checked||!a.sold)).sort((x,y)=>x.n-y.n);
  ORDER=[...nw,...od];
  const done=render.did;
  const fill=(id,list)=>{$(id).innerHTML=list.length?list.map((a,i)=>cardHTML(a,i,done)).join(""):'<p style="color:var(--mut)">All sold out! Come back soon for new cards.</p>'};
  fill("gNew",nw);fill("gOld",od);
  if(!FAN||FAN.some(a=>!A.includes(a))){const allNew=A.filter(a=>a.s==="new");FAN=[...shuffle(allNew.filter(a=>!a.sold)),...shuffle(allNew.filter(a=>a.sold))].slice(0,3)}
  $("fan").innerHTML=[FAN[1],FAN[0],FAN[2]].filter(Boolean).map((a,i)=>cardHTML(a,i,true).replace('<div class="flip">','<div class="float"><div class="flip">').replace(/<\/div><\/div>$/,"</div></div></div>")).join("");
  document.querySelectorAll("#vHome .tilt").forEach(t=>bind(t));
  if(!done){render.did=true;introReady.then(()=>document.querySelectorAll(".grid .tilt").forEach(t=>flipIO.observe(t)))}
}
["onlyNew","onlyOld"].forEach(id=>$(id).onchange=()=>{render();const[x,y]=mid($(id).nextElementSibling);burst(x,y,["#ff3fa4","#fff","#e8c36a"],18,5);sfx.tap()});

/* ====== lightbox ====== */
let idx=0;
function openLb(n){idx=Math.max(0,ORDER.findIndex(a=>a.n===n));showLb(true)}
function showLb(first){const a=ORDER[idx];if(!a)return;
  $("lbCard").innerHTML=cardHTML(a,idx,true);$("lb").style.setProperty("--ar",a.w/a.h);
  $("lbN").textContent="#"+pad(a.n);const t=$("lbCard").firstElementChild;bind(t);
  const b=$("lbBuy");if(a.sold){b.textContent="Sold · see the others";b.href=DA_GALLERY;b.classList.add("off")}else{b.textContent=`Buy for ${money(a)} on DeviantArt`;b.href=okLink(a.link)?a.link:DA_GALLERY;b.classList.remove("off")}
  if(first){$("lb").classList.add("open");document.body.style.overflow="hidden";$("lbX").focus()}
  else if(!RM)t.animate([{transform:"translateX(40px) rotate(4deg)",opacity:0},{transform:"none",opacity:1}],{duration:350,easing:"cubic-bezier(.2,1.4,.4,1)"});
  sfx.whoosh();requestAnimationFrame(()=>{const[x,y]=mid(t);burst(x,y,["#e8c36a","#ff3fa4","#3fe0ff","#fff"],first?50:24,first?11:7)})}
function closeLb(){$("lb").classList.remove("open");document.body.style.overflow=""}
const step=d=>{idx=(idx+d+ORDER.length)%ORDER.length;showLb(false)};
document.addEventListener("click",e=>{const t=e.target.closest("#vHome .grid .tilt,#vHome .fan .tilt");if(t)setTimeout(()=>openLb(+t.dataset.n),120)});
document.addEventListener("keydown",e=>{
  if($("lb").classList.contains("open")){if(e.key==="Escape")closeLb();if(e.key==="ArrowRight")step(1);if(e.key==="ArrowLeft")step(-1);return}
  const t=e.target.closest&&e.target.closest("#vHome .tilt");if(t&&(e.key==="Enter"||e.key===" ")){e.preventDefault();openLb(+t.dataset.n)}});
$("lbX").onclick=closeLb;$("lbP").onclick=()=>step(-1);$("lbNx").onclick=()=>step(1);
$("lb").onclick=e=>{if(e.target===$("lb"))closeLb()};
$("lbBuy").onclick=e=>{const[x,y]=mid(e.currentTarget);burst(x,y,["#ffd84d","#fff","#ff3fa4"],30,8)};
let tx=0;$("lb").addEventListener("touchstart",e=>{tx=e.touches[0].clientX},{passive:true});
$("lb").addEventListener("touchend",e=>{const d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>60)step(d<0?1:-1)});

/* ====== COLLEZIONI ====== */
function packs(){
  const list=[...SITE.collections,{name:"Full gallery",sub:"on DeviantArt",url:DA_ALL,all:true}];
  $("packs").innerHTML=list.map((c,i)=>{const[a,b]=c.all?COLORS[6]:COLORS[i%6];return`<a class="pk" href="${esc(okLink(c.url)?c.url:DA_ALL)}"><div class="pack" style="--a:${a};--b:${b}">
    <span class="crimp t"></span><div class="win2">${c.cover?`<img src="${esc(URLS[c.cover]||c.cover)}" alt="">`:EMB[c.all?6:i%6]}</div>
    <div class="pinfo"><h3>${esc(c.name)}</h3><small>${esc(String(c.sub||"").replace(/adoptable$/,"adoptables").replace(/artwork$/,"artworks"))}</small></div><div class="holo"></div><div class="glare"></div><span class="crimp bt"></span></div><span class="open">See the collection ›</span></a>`}).join("");
  document.querySelectorAll(".pk").forEach((p,i)=>{bind(p,".pack",1.06);if(!RM)p.animate([{transform:"translateY(60px) rotate(-6deg)",opacity:0},{transform:"none",opacity:1}],{duration:600,delay:i*80,easing:"cubic-bezier(.2,1.4,.4,1)",fill:"backwards"})});
}
document.addEventListener("click",e=>{const p=e.target.closest(".pk");if(p){const[x,y]=mid(p);burst(x,y-80,["#fff","#ffd84d","#ff3fa4","#3fe0ff"],40,10);sfx.whoosh()}});

/* ====== schermate (router) ====== */
const VIEWS={home:"vHome",gioca:"vGioca",collezioni:"vColl",memory:"vPlay",segui:"vPlay",puzzle:"vPlay",story:"vStory"};
const HOMEPARTS=["top","nuove","classiche","info"];
/* English addresses in the URL bar (old ones still work) */
const ALIAS={play:"gioca",collections:"collezioni",follow:"segui",new:"nuove",first:"classiche"};
const hashName=()=>{const r=location.hash.slice(1);return ALIAS[r]||r};
window.LAhash=hashName;
let curView=null;
async function route(first){
  const h=hashName();if(h==="gestisci"){openAdmin();return}
  const name=VIEWS[h]?h:"home",v=VIEWS[name];
  const change=curView!==v||v==="vPlay";
  if(change&&!first&&!RM){const w=$("wipe");w.style.visibility="visible";sfx.whoosh();
    await w.animate([{translate:"100% 0"},{translate:"0 0"}],{duration:280,easing:"cubic-bezier(.6,0,.4,1)",fill:"forwards"}).finished}
  if(change){for(const id of new Set(Object.values(VIEWS)))$(id).hidden=id!==v;curView=v;window.scrollTo(0,0)}
  document.querySelectorAll("nav [data-v]").forEach(a=>a.classList.toggle("here",a.dataset.v===name||(a.dataset.v==="gioca"&&v==="vPlay")));
  if(v==="vColl"&&change)packs();
  if(v==="vGioca"||v==="vPlay")window.LAGames&&LAGames.show(name);
  if(v==="vStory"&&change)window.LAStory&&LAStory.show();
  if(v==="vGioca")document.querySelectorAll("[data-story-badge]").forEach(b=>b.hidden=!(window.LAStory&&LAStory.ready()));
  if(name==="home"&&HOMEPARTS.includes(h)&&h!=="top")requestAnimationFrame(()=>$(h).scrollIntoView({behavior:change?"auto":"smooth"}));
  if(change&&!first&&!RM){const w=$("wipe");await wait(120);await w.animate([{translate:"0 0"},{translate:"-100% 0"}],{duration:320,easing:"cubic-bezier(.6,0,.4,1)",fill:"forwards"}).finished;w.style.visibility="hidden"}
}
addEventListener("hashchange",()=>route(false));

/* ====== cursore: mini carta + mirino sugli artwork ====== */
if(matchMedia("(pointer:fine)").matches&&!RM){
  const cc=$("cc"),tr=$("trail"),tc=tr.getContext("2d");const T=[];
  let mx=-200,my=-200,px=-200,py=-200,lx=0,rot=0,hue=40,on=false,hot=false;
  const fitT=()=>{tr.width=innerWidth*devicePixelRatio;tr.height=innerHeight*devicePixelRatio};fitT();addEventListener("resize",fitT);
  document.body.classList.add("cc");
  addEventListener("pointermove",e=>{if(e.pointerType!=="mouse")return;mx=e.clientX;my=e.clientY;if(!on){px=mx;py=my;on=true}
    const t=e.target.closest?e.target:null,adm=t&&t.closest(".adm-p");
    const h2=!adm&&!!(t&&t.closest("a,button,label,select,.tilt,.pk,.mc,.tile,.sg,.sc-t"));
    if(h2&&!hot)for(let i=0;i<6;i++){const a=i/6*6.283;spark({x:mx,y:my,vx:Math.cos(a)*2.2,vy:Math.sin(a)*2.2,l:1,d:.05,r:2,c:"#ffe7a6",s:true,g:0})}
    hot=h2;cc.classList.toggle("hot",hot);cc.style.opacity=adm?0:"";
    if(!adm&&Math.random()<.3)spark({x:mx,y:my,vx:(Math.random()-.5)*1.2,vy:Math.random()*1.2,l:1,d:.035+Math.random()*.03,r:1.4+Math.random()*2.2,c:["#ffe7a6","#e8c36a","#fff","#ff8fd0"][Math.floor(Math.random()*4)],s:true,g:.03})},{passive:true});
  document.addEventListener("mouseleave",()=>cc.style.opacity=0);document.addEventListener("mouseenter",()=>cc.style.opacity="");
  addEventListener("pointerdown",e=>{cc.classList.add("down");if(e.target.closest&&e.target.closest(".adm-p"))return;
    const d=document.createElement("div");d.className="summon";d.style.left=mx+"px";d.style.top=my+"px";
    d.innerHTML=`<svg viewBox="0 0 100 100"><g fill="none" stroke="#ffd98a" stroke-width="2"><circle cx="50" cy="50" r="46"/><circle cx="50" cy="50" r="38" stroke-dasharray="3 5"/><path d="M50 6 L88 72 L12 72Z M50 94 L12 28 L88 28Z" stroke-width="1.5"/></g></svg>`;
    document.body.appendChild(d);d.animate([{transform:"scale(.15) rotate(0)",opacity:1},{transform:"scale(1.3) rotate(120deg)",opacity:0}],{duration:650,easing:"cubic-bezier(.2,.8,.3,1)"}).onfinish=()=>d.remove();
    burst(mx,my,["#e8c36a","#fff","#ff3fa4","#3fe0ff"],12,4)});
  addEventListener("pointerup",()=>cc.classList.remove("down"));
  (function loop(){
    px+=(mx-px)*.32;py+=(my-py)*.32;const v=mx-lx;lx=mx;rot+=((Math.max(-40,Math.min(40,v*2.2)))-rot)*.12;
    cc.style.transform=`translate(${px}px,${py}px) rotate(${rot}deg)`;
    if(on)T.push({x:px+5,y:py+8,l:1});
    const D=devicePixelRatio;tc.setTransform(D,0,0,D,0,0);tc.clearRect(0,0,innerWidth,innerHeight);tc.globalCompositeOperation="lighter";tc.lineCap="round";hue=(hue+1.2)%360;
    for(let i=1;i<T.length;i++){const a=T[i-1],b=T[i];tc.strokeStyle=`hsla(${(hue+i*6)%360},95%,68%,${b.l*.5})`;tc.lineWidth=b.l*6;tc.beginPath();tc.moveTo(a.x,a.y);tc.lineTo(b.x,b.y);tc.stroke()}
    for(const p of T)p.l-=.08;while(T.length&&T[0].l<=0)T.shift();
    requestAnimationFrame(loop)})();
}

/* ====== schermata d'ingresso (rapidissima) ====== */
(async()=>{
  const el=$("intro");let seen=null;try{seen=sessionStorage.getItem("la-intro")}catch(e){}
  const h=hashName();
  if(RM||seen||(VIEWS[h]&&h!=="home")||h==="gestisci"){el.remove();introDone();return}
  try{sessionStorage.setItem("la-intro","1")}catch(e){}
  fx.style.zIndex=101;
  const deck=$("deck"),N=9;deck.innerHTML=Array.from({length:N},()=>`<div class="ib">${BSVG}</div>`).join("");
  let done=false;const finish=()=>{if(done)return;done=true;el.classList.add("out");setTimeout(()=>{el.remove();fx.style.zIndex="";introDone()},450)};
  el.addEventListener("click",finish);$("skip").remove();
  const cs=[...deck.children];
  el.querySelector(".flash").animate([{opacity:0},{opacity:.9},{opacity:0}],{duration:600});
  el.querySelector("h1").animate([{opacity:0,transform:"scale(.6)"},{opacity:1,transform:"scale(1.06)"},{opacity:1,transform:"none"}],{duration:500,easing:"cubic-bezier(.2,1.5,.4,1)",fill:"forwards"});
  const[x,y]=mid(deck);burst(x,y,["#e8c36a","#fff6d8","#ff3fa4","#3fe0ff"],80,14);
  cs.forEach((c,i)=>{const k=i-(N-1)/2,a=k/(N/2)*Math.PI*.7-Math.PI/2;c.animate([{transform:"none"},{transform:`translate(${k*26}px,${Math.abs(k)*7-16}px) rotate(${k*12}deg)`,offset:.35},{transform:`translate(${Math.cos(a)*900}px,${Math.sin(a)*700+300}px) rotate(${k*60}deg) scale(1.3)`,opacity:0}],{duration:900,easing:"cubic-bezier(.3,.9,.6,1)",fill:"forwards"})});
  await wait(700);finish();
})();

/* ====== GESTISCI (solo per te): salva direttamente su GitHub ====== */
const amsg=t=>{$("aMsg").textContent=t};
let GH=store.get("la-gh")||{};const shas={};
const b64=async blob=>new Promise(r=>{const f=new FileReader();f.onload=()=>r(String(f.result).split(",")[1]);f.readAsDataURL(blob)});
const api=(path,opt={})=>fetch(`https://api.github.com/repos/${encodeURIComponent(GH.owner)}/${encodeURIComponent(GH.repo)}${path}`,{...opt,headers:{Authorization:"Bearer "+GH.token,Accept:"application/vnd.github+json",...(opt.headers||{})}});
async function ghSha(p){if(shas[p]!==undefined)return shas[p];const r=await api(`/contents/${p}?ref=${encodeURIComponent(GH.branch||"main")}`);if(r.status===404)return shas[p]=null;if(!r.ok)throw new Error(r.status);const j=await r.json();return shas[p]=j.sha}
let Q=Promise.resolve();
const ghPut=(p,blob,msg)=>Q=Q.then(async()=>{const sha=await ghSha(p),body={message:msg,content:await b64(blob),branch:GH.branch||"main"};if(sha)body.sha=sha;
  let r=await api(`/contents/${p}`,{method:"PUT",body:JSON.stringify(body)});
  if(r.status===409||r.status===422){delete shas[p];const s2=await ghSha(p);if(s2)body.sha=s2;r=await api(`/contents/${p}`,{method:"PUT",body:JSON.stringify(body)})}
  if(!r.ok)throw new Error(r.status);const j=await r.json();shas[p]=j.content.sha});
const logged=()=>!!(GH.ok&&GH.token);
function adminUI(){$("aLogin").hidden=logged();document.querySelectorAll(".adm-s.need").forEach(s=>s.hidden=!logged());
  $("aWho").textContent=logged()?`✓ Collegata a ${GH.owner}/${GH.repo}`:"";$("aOut").hidden=!logged();if(logged())aList()}
function openAdmin(){$("admin").hidden=false;$("gOwner").value=GH.owner||"";$("gRepo").value=GH.repo||"";adminUI()}
function closeAdmin(){$("admin").hidden=true;if(location.hash==="#gestisci")location.hash="home"}
$("admX").onclick=closeAdmin;
$("aIn").onclick=async()=>{
  GH={owner:$("gOwner").value.trim(),repo:$("gRepo").value.trim(),token:$("gTok").value.trim(),branch:"main"};
  if(!GH.owner||!GH.repo||!GH.token){amsg("Compila tutti e tre i campi.");return}
  amsg("Controllo…");
  try{const r=await api("");if(!r.ok)throw new Error(r.status);const j=await r.json();
    if(!j.permissions||!j.permissions.push){amsg("Questa chiave non può modificare il repository.");return}
    GH.branch=j.default_branch||"main";GH.ok=true;store.set("la-gh",GH);$("gTok").value="";
    const[x,y]=mid($("aIn"));burst(x,y,["#e8c36a","#fff","#3fffb0"],30,7);amsg("Benvenuta! Ora puoi modificare il sito.");adminUI();
  }catch(e){GH.ok=false;amsg(String(e.message)==="401"?"Chiave non valida.":String(e.message)==="404"?"Repository non trovato: controlla nome utente e nome.":"Non riesco a collegarmi. Apri il sito pubblicato (non l’anteprima) e riprova.")}};
$("aOut").onclick=()=>{GH={owner:GH.owner,repo:GH.repo};store.set("la-gh",GH);amsg("Sei uscita.");adminUI()};
const dataBlob=()=>new Blob(["// Dati del sito. Il pannello Gestisci aggiorna questo file da solo.\nwindow.SITE="+JSON.stringify(SITE)+";\nwindow.ARTWORKS="+JSON.stringify(A).replace(/\},\{/g,"},\n{")+";\n"],{type:"text/javascript"});
let saveT=0;
function saveData(){if(!logged())return;amsg("Salvataggio…");clearTimeout(saveT);saveT=setTimeout(async()=>{
  try{await ghPut("artworks.js",dataBlob(),"Aggiorna carte");amsg("✓ Pubblicato! Online tra 1-2 minuti.")}catch(e){amsg("Salvataggio non riuscito ("+e.message+"). Riprova tra poco.")}},1200)}
$("aDl").onclick=()=>{const a=document.createElement("a");a.href=URL.createObjectURL(dataBlob());a.download="artworks.js";document.body.appendChild(a);a.click();a.remove()};
async function toImg(file,max=900){
  const bmp=await createImageBitmap(file),k=Math.min(1,max/bmp.width,1400/bmp.height),w=Math.round(bmp.width*k),h=Math.round(bmp.height*k);
  const c=document.createElement("canvas");c.width=w;c.height=h;c.getContext("2d").drawImage(bmp,0,0,w,h);
  let b=await new Promise(r=>c.toBlob(r,"image/webp",.85));if(!b||b.type!=="image/webp")b=await new Promise(r=>c.toBlob(r,"image/jpeg",.88));
  return{b,w,h,ext:b.type==="image/webp"?"webp":"jpg"}}
async function addFiles(files){if(!logged())return;
  for(const f of files){if(!f.type.startsWith("image/"))continue;
    try{amsg("Carico "+f.name+"…");const{b,w,h,ext}=await toImg(f),n=Math.max(0,...A.map(a=>a.n))+1,img=`img/${pad(n)}.${ext}`;
      await ghPut(img,b,`Nuova carta #${pad(n)}`);URLS[img]=URL.createObjectURL(b);
      A.push({n,s:$("aSer").value,img,w,h,date:today(),link:fixLink($("aLink").value)||"",sold:false});
      const[x,y]=mid($("aDrop"));burst(x,y,["#e8c36a","#ff3fa4","#3fe0ff","#fff"],40,9);
    }catch(e){amsg("Non riesco a caricare "+f.name+" ("+e.message+")")}}
  $("aLink").value="";saveData();render();aList()}
$("aFile").onchange=e=>{addFiles([...e.target.files]);e.target.value=""};
const dz=$("aDrop");["dragenter","dragover"].forEach(t=>dz.addEventListener(t,e=>{e.preventDefault();dz.classList.add("ov2")}));
["dragleave","drop"].forEach(t=>dz.addEventListener(t,e=>{e.preventDefault();dz.classList.remove("ov2")}));
dz.addEventListener("drop",e=>addFiles([...e.dataTransfer.files]));
function aList(){
  $("aList").innerHTML=[...A].sort((x,y)=>y.n-x.n).map(a=>`<div class="ai" data-n="${a.n}"><img src="${esc(src(a))}" alt="" loading="lazy"><div><b>#${pad(a.n)}</b> <span class="am">${esc(a.date)}</span>
    <div class="ac"><select data-f="s"><option value="new"${a.s==="new"?" selected":""}>Nuova</option><option value="old"${a.s!=="new"?" selected":""}>Prima</option></select>
    <button class="sb${a.sold?" on":""}" data-f="sold">${a.sold?"SOLD ✓":"Segna venduta"}</button><button data-f="del" title="Togli dal sito">🗑</button>
    <input data-f="price" class="pr" type="number" min="0" step="0.5" value="${esc(a.price??"")}" placeholder="${esc(SITE.price)}" aria-label="Prezzo">
    <input data-f="link" value="${esc(a.link||"")}" placeholder="Link DeviantArt della carta"></div></div></div>`).join("");
  $("sCur").value=SITE.cur;$("sPrice").value=SITE.price;$("sCf").value=SITE.cf||"";
  const LG=SITE.legal||{};$("lName").value=LG.name||"";$("lMail").value=LG.email||"";$("lPiva").value=LG.piva||"";
  $("sColl").innerHTML=SITE.collections.map((c,i)=>`<div class="sc"><span>${esc(c.name)}</span><input type="number" min="0" data-k="${i}" value="${esc((String(c.sub||"").match(/\d+/)||[""])[0])}" aria-label="Numero di pezzi" title="Quanti pezzi ci sono"><input data-c="${i}" value="${esc(c.url||"")}" placeholder="Link della cartella"><label>${c.cover?"✓ Cover":"🖼 Cover"}<input type="file" accept="image/*" data-cv="${i}" hidden></label></div>`).join("")}
["lName","lMail","lPiva"].forEach(id=>$(id).onchange=()=>{const v=$(id).value.trim();SITE.legal=SITE.legal||{};
  if(id==="lMail"&&v&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)){amsg("Questa email non sembra valida.");return}
  if(id==="lPiva"&&v&&!/^(IT)?\d{11}$/i.test(v.replace(/\s/g,""))){amsg("La partita IVA italiana ha 11 cifre.");return}
  SITE.legal[{lName:"name",lMail:"email",lPiva:"piva"}[id]]=id==="lPiva"?v.replace(/\s/g,"").toUpperCase():v;
  const d=new Date();SITE.legal.updated=d.toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"});saveData();legalFooter();amsg("✓ Dati legali salvati.")});
$("sCf").onchange=()=>{const v=$("sCf").value.trim(),m=v.match(/"token"\s*:\s*"([a-f0-9]+)"/i)||v.match(/^([a-f0-9]{20,})$/i);
  if(v&&!m){amsg("Incolla il codice che ti dà Cloudflare (contiene \"token\").");return}SITE.cf=m?m[1]:"";$("sCf").value=SITE.cf;saveData();amsg(SITE.cf?"✓ Statistiche attivate! Le vedrai su Cloudflare.":"Statistiche disattivate.")};
$("sCur").onchange=()=>{SITE.cur=$("sCur").value.trim()||"$";saveData();render();aList()};
$("sPrice").onchange=()=>{SITE.price=$("sPrice").value===""?10:+$("sPrice").value;saveData();render();aList()};
$("sColl").addEventListener("change",async e=>{const el=e.target;
  if(el.dataset.k!==undefined){const c=SITE.collections[+el.dataset.k],unit=String(c.sub||"adoptable").replace(/^\s*\d+\s*/,"")||"adoptable";
    c.sub=el.value===""?unit:`${+el.value} ${unit}`;saveData();if(!$("vColl").hidden)packs();amsg("✓ "+c.name+": "+c.sub);return}
  if(el.dataset.c!==undefined){const u=fixLink(el.value);if(u===null){amsg("Questo link non sembra valido: copialo dalla barra degli indirizzi di DeviantArt.");return}
    SITE.collections[+el.dataset.c].url=u;el.value=u;saveData();if(!$("vColl").hidden)packs();if(u)amsg("✓ Link di "+SITE.collections[+el.dataset.c].name+" salvato.")}
  if(el.dataset.cv!==undefined&&el.files[0]){const i=+el.dataset.cv;try{amsg("Carico la copertina…");const{b,ext}=await toImg(el.files[0],600),p=`img/coll-${i+1}.${ext}`;
    await ghPut(p,b,"Copertina collezione");URLS[p]=URL.createObjectURL(b);SITE.collections[i].cover=p;saveData();aList()}catch(err){amsg("Non riesco a caricare l’immagine.")}}});
$("aList").addEventListener("change",e=>{const el=e.target,a=A.find(x=>x.n===+el.closest(".ai").dataset.n);if(!a)return;
  if(el.dataset.f==="s")a.s=el.value;if(el.dataset.f==="link"){const u=fixLink(el.value);if(u===null){amsg("Questo link non sembra valido: copialo dalla barra degli indirizzi di DeviantArt.");return}a.link=u;el.value=u}if(el.dataset.f==="price"){if(el.value==="")delete a.price;else a.price=+el.value}saveData();render()});
$("aList").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const a=A.find(x=>x.n===+b.closest(".ai").dataset.n);if(!a)return;
  if(b.dataset.f==="del"){if(!b.dataset.arm){b.dataset.arm=1;b.textContent="Sicura?";setTimeout(()=>{b.textContent="🗑";delete b.dataset.arm},2500);return}A=A.filter(x=>x!==a)}
  if(b.dataset.f==="sold")a.sold=!a.sold;
  saveData();render();aList();
  if(b.dataset.f==="sold"&&a.sold){const t=document.querySelector(`#vHome .grid .tilt[data-n="${a.n}"]`);if(t){t.scrollIntoView({block:"center",behavior:"smooth"});setTimeout(()=>stampDrop(t,true),500)}}});

/* piè di pagina con i dati legali (P.IVA in home se presente) */
function legalFooter(){const L=SITE.legal||{},f=$("ftOwner");if(!f)return;f.textContent=`© ${new Date().getFullYear()} ${L.name?L.name+" · ":""}SylphineSpirit · Legendary Artworks${L.piva?" · P.IVA "+L.piva:""}`}
legalFooter();

/* statistiche visite (Cloudflare Web Analytics, senza cookie). Le tue visite non vengono contate. */
if(SITE.cf&&/^[a-f0-9]+$/i.test(SITE.cf)&&!(store.get("la-gh")||{}).ok&&location.protocol==="https:"){const sc=document.createElement("script");sc.defer=true;sc.src="https://static.cloudflareinsights.com/beacon.min.js";sc.setAttribute("data-cf-beacon",JSON.stringify({token:SITE.cf}));document.head.appendChild(sc)}

/* condiviso con i giochi */
window.LA={A:()=>A,src,shuffle,burst,spark,mid,pop,okLink,DA_GALLERY,pad,esc,BSVG,RM,store,sfx,setSnd,getSnd:()=>SND,money,wait,bind};
render();route(true);
}
