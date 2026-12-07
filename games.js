/* Legendary Artworks · Sala Giochi */
{
const L=window.LA,$=id=>document.getElementById(id);
const{shuffle,burst,mid,esc,BSVG,RM,store,sfx,pad,wait}=L;
const stage=$("stage"),hudEl=$("hud");
const GOLD=["#ffd84d","#fff","#ff3fa4","#3fe0ff","#9b6bff"];
const vib=ms=>{try{navigator.vibrate&&navigator.vibrate(ms)}catch(e){}};
const pool=()=>{const a=L.A(),av=a.filter(x=>!x.sold);return av.length>=8?av:a};
const imgOf=a=>esc(L.src(a));
const buyOf=a=>esc(L.okLink(a.link)?a.link:L.DA_GALLERY);

/* stili delle demo del tutorial */
document.head.insertAdjacentHTML("beforeend",`<style>
@keyframes dflip{0%,15%{transform:rotateY(0)}30%,75%{transform:rotateY(180deg)}90%,100%{transform:rotateY(0)}}
@keyframes dtap{0%,10%{transform:translate(0,30px);opacity:0}20%{opacity:1;transform:translate(0,0)}26%{transform:translate(0,0) scale(.85)}32%{transform:none}48%{transform:translate(84px,0)}54%{transform:translate(84px,0) scale(.85)}60%,85%{transform:translate(84px,0);opacity:1}100%{transform:translate(84px,30px);opacity:0}}
@keyframes dglow{0%,100%{box-shadow:0 0 0 3px #ffd84d,0 0 10px #ffd84d}50%{box-shadow:0 0 0 3px #ffd84d,0 0 34px #ffd84d}}
@keyframes dcombo{0%,20%{scale:0;opacity:0}35%{scale:1.3;opacity:1}50%,80%{scale:1;opacity:1}100%{opacity:0}}
@keyframes dsw1{0%,20%{translate:0}45%,70%{translate:140px -14px}95%,100%{translate:0}}
@keyframes dsw2{0%,20%{translate:0}45%,70%{translate:-140px 14px}95%,100%{translate:0}}
@keyframes dtile1{0%,25%{translate:0}45%,75%{translate:64px 0}95%,100%{translate:0}}
@keyframes dtile2{0%,25%{translate:0}45%,75%{translate:-64px 0}95%,100%{translate:0}}
@keyframes dheart{50%{scale:1.3}}
.dflip{animation:dflip 2.6s infinite;transform-style:preserve-3d}
.dflip .fc,.dflip .bc{position:absolute;inset:0;border-radius:5px;backface-visibility:hidden}
.dflip .bc{background:radial-gradient(circle,#6b3fd6,#2a1257 55%,#120827)}.dflip .fc{transform:rotateY(180deg);background:var(--img) center/cover}
.dgrid{position:absolute;left:50%;top:50%;translate:-50% -50%;display:grid;grid-template-columns:repeat(3,60px);gap:4px}
.dgrid i{width:60px;height:60px;border-radius:5px;background-image:var(--img);background-size:180px 180px;box-shadow:0 3px 8px #0007}
.sg{position:absolute;border-radius:10px;cursor:pointer;transform-style:preserve-3d;transition:filter .2s}
.sg .fa,.sg .ba{position:absolute;inset:0;border-radius:10px;backface-visibility:hidden;overflow:hidden}
.sg .ba{border:4px solid #2b1a10;box-shadow:inset 0 0 0 2px var(--gold),0 12px 24px #000a;background:radial-gradient(circle,#6b3fd6 0,#2a1257 40%,#120827 75%);display:grid;place-items:center;transform:rotateY(180deg)}
.sg .ba svg{width:58%}
.sg .fa{box-shadow:0 0 0 2px var(--gold),0 12px 24px #000a}.sg .fa img{width:100%;height:100%;object-fit:cover}
.sg .in3{position:absolute;inset:0;transform-style:preserve-3d;transition:transform .4s cubic-bezier(.3,1.4,.5,1)}
.sg.down .in3{transform:rotateY(180deg)}
.sg.target .fa{box-shadow:0 0 0 4px #ffd84d,0 0 36px #ffd84d}
.sg.live:hover{filter:brightness(1.2) drop-shadow(0 0 14px #e8c36a)}
.sg.right .fa{box-shadow:0 0 0 4px #3fffb0,0 0 40px #3fffb0}
.sg.wrong .fa{box-shadow:0 0 0 4px #ff2d4f,0 0 30px #ff2d4f}
.mgrid{position:absolute;left:50%;top:50%;translate:-50% -50%;display:grid;gap:8px}
.mc{position:relative;perspective:700px;cursor:pointer}
.mc .in2{position:absolute;inset:0;transform-style:preserve-3d;transition:transform .42s cubic-bezier(.3,1.4,.5,1)}
.mc.up .in2,.mc.ok .in2{transform:rotateY(180deg)}
.mc .f,.mc .b{position:absolute;inset:0;border-radius:9px;backface-visibility:hidden;overflow:hidden}
.mc .b{border:3px solid #2b1a10;box-shadow:inset 0 0 0 2px var(--gold),0 6px 14px #0009;background:radial-gradient(circle,#6b3fd6 0,#2a1257 40%,#120827 75%);display:grid;place-items:center;transition:filter .2s}
.mc:hover .b{filter:brightness(1.3)}.mc .b svg{width:56%}
.mc .f{transform:rotateY(180deg);box-shadow:0 0 0 2px var(--gold)}.mc .f img{width:100%;height:100%;object-fit:cover}
.mc.ok .f{box-shadow:0 0 0 3px #ffd84d,0 0 20px #ffd84d}
.mc.ok .f::after{content:"";position:absolute;inset:0;background:repeating-linear-gradient(115deg,#ff3fa4 0,#ffd84d 7%,#3fffb0 14%,#3fe0ff 21%,#9b6bff 28%,#ff3fa4 35%);background-size:300% 300%;mix-blend-mode:color-dodge;opacity:.35;animation:holo 3s linear infinite}
.mc.bad .in2{animation:shk .4s}
.mc.pop .in2{animation:mpop .5s cubic-bezier(.3,1.6,.5,1)}@keyframes mpop{40%{scale:1.18}}
.pzb{position:absolute;left:50%;top:50%;translate:-50% -50%;border-radius:12px;box-shadow:0 0 0 2px var(--gold),0 20px 40px #000a}
.tile{position:absolute;border-radius:4px;background-repeat:no-repeat;cursor:pointer;box-shadow:inset 0 0 0 1px #0008;transition:left .32s cubic-bezier(.3,1.4,.5,1),top .32s cubic-bezier(.3,1.4,.5,1),transform .2s,box-shadow .2s,filter .2s}
.tile:hover{filter:brightness(1.15)}
.tile.sel{z-index:3;transform:scale(1.1) rotate(-3deg);box-shadow:0 0 0 3px #ff3fa4,0 12px 26px #000a}
.tile.ok{box-shadow:inset 0 0 0 2px #ffd84d88}
.pzb.done .tile{box-shadow:none;border-radius:0}
.pzb .sweep{position:absolute;inset:0;border-radius:12px;pointer-events:none;background:linear-gradient(105deg,transparent 30%,#fff9 48%,#ffd84d88 52%,transparent 70%);background-size:250% 100%;background-position:150% 0;mix-blend-mode:overlay}
.pzb.done .sweep{animation:sweep 1.2s ease-out}@keyframes sweep{to{background-position:-50% 0}}
.peek{position:absolute;inset:0;border-radius:12px;background-size:cover;opacity:0;pointer-events:none;transition:opacity .3s;z-index:4}
.peek.on{opacity:.85}
.hint{position:absolute;right:10px;bottom:10px;z-index:5}
</style>`);

/* ---------- shell ---------- */
let cur=null,stopFns=[];
const later=(fn,ms)=>{const t=setTimeout(fn,ms);stopFns.push(()=>clearTimeout(t));return t};
const every=(fn,ms)=>{const t=setInterval(fn,ms);stopFns.push(()=>clearInterval(t));return t};
function stopAll(){stopFns.forEach(f=>f());stopFns=[];stage.onclick=null}
function hud(items){hudEl.innerHTML=items.map(([k,l,v])=>`<div><b id="h-${k}">${v}</b><span>${l}</span></div>`).join("");
  return(k,v,b)=>{const e=$("h-"+k);if(!e)return;e.textContent=v;if(b)L.pop(e,"bump")}}
function banner(t){const d=document.createElement("div");d.className="banner";d.textContent=t;stage.appendChild(d);setTimeout(()=>d.remove(),1350)}
function floatTxt(el,t,col){const s=stage.getBoundingClientRect(),r=el.getBoundingClientRect(),d=document.createElement("div");d.className="floatx";d.textContent=t;if(col)d.style.color=col;
  d.style.left=(r.left-s.left+r.width/2)+"px";d.style.top=(r.top-s.top+r.height/2)+"px";stage.appendChild(d);setTimeout(()=>d.remove(),900)}
function overlay(html){stage.querySelectorAll(".ov").forEach(o=>o.remove());const o=document.createElement("div");o.className="ov";o.innerHTML=html;stage.appendChild(o);return o}
const starsTxt=n=>[0,1,2].map(i=>i<n?"<b>★</b>":"★").join("");
function bestOf(g){let m=0;for(const lv of GAMES[g].levels)m=Math.max(m,(store.get(`la-best-${g}-${lv.id}`)||{}).stars||0);return m}

/* ---------- tutorial ---------- */
async function tutorial(g){
  const steps=GAMES[g].tut,pic=shuffle(pool()).slice(0,3);
  return new Promise(res=>{let i=0;
    const show=()=>{const s=steps[i],o=overlay(`<div class="tut" style="display:flex;flex-direction:column;align-items:center;gap:14px">
      <span class="stp">PASSO ${i+1} DI ${steps.length}</span><div class="demo" style="--img:url('${imgOf(pic[0])}')">${s.demo(pic)}</div>
      <h4>${s.h}</h4><p>${s.p}</p><div class="dots">${steps.map((_,k)=>`<i class="${k===i?"on":""}"></i>`).join("")}</div>
      <button class="big" id="tNext">${i<steps.length-1?"Avanti ›":"Ho capito!"}</button><button class="ghost" id="tSkip">Salta tutorial</button></div>`);
      o.classList.add("tutov");sfx.tap();
      $("tNext").onclick=()=>{const[x,y]=mid($("tNext"));burst(x,y,GOLD,16,5);if(i<steps.length-1){i++;show()}else{store.set("la-tut-"+g,1);res()}};
      $("tSkip").onclick=()=>{store.set("la-tut-"+g,1);res()}};
    show()})}

/* ---------- schermata iniziale & risultato ---------- */
function startScreen(g){
  stopAll();const G=GAMES[g];let lv=store.get("la-lv-"+g)||G.levels[0].id;
  hud(G.hudIdle);
  const o=overlay(`<h3>${G.title}</h3><p>${G.tag}</p><div class="stars" style="font-size:30px">${starsTxt(bestOf(g))}</div>
    <div class="lvls">${G.levels.map(l=>`<button data-l="${l.id}" class="${l.id===lv?"on":""}">${l.name}</button>`).join("")}</div>
    <button class="big" id="sGo">GIOCA</button><button class="ghost" id="sTut">Come si gioca</button>`);
  o.querySelectorAll("[data-l]").forEach(b=>b.onclick=()=>{lv=b.dataset.l;store.set("la-lv-"+g,lv);o.querySelectorAll("[data-l]").forEach(x=>x.classList.toggle("on",x===b));sfx.tap()});
  $("sGo").onclick=()=>{const[x,y]=mid($("sGo"));burst(x,y,GOLD,30,8);sfx.good();o.remove();G.play(G.levels.find(l=>l.id===lv))};
  $("sTut").onclick=()=>tutorial(g).then(()=>startScreen(g));
}
async function result(g,lv,{stars,score,unit,lines,picks}){
  stopAll();const key=`la-best-${g}-${lv.id}`,old=store.get(key),better=!old||GAMES[g].better(score,old.score);
  if(better)store.set(key,{score,stars:Math.max(stars,old?old.stars:0)});
  else if(stars>old.stars)store.set(key,{...old,stars});
  const o=overlay(`<div class="bigstars"><span>★</span><span>★</span><span>★</span></div>${better?'<span class="rec">★ Nuovo record!</span>':""}
    <h3>${stars===3?"Leggendario!":stars===2?"Ottimo duello!":stars===1?"Ben fatto!":"Riprova!"}</h3>
    <div class="score" id="rScore">0</div><p>${unit}</p>${lines?`<p>${lines}</p>`:""}
    ${picks&&picks.length?`<p style="font-size:14px">Ti piacciono? Sono in vendita:</p><div class="picks">${picks.map(a=>`<a href="${buyOf(a)}" title="#${pad(a.n)}"><img src="${imgOf(a)}" alt="Legendary Artwork #${pad(a.n)}"></a>`).join("")}</div>`:""}
    <button class="big" id="rAgain">Rigioca</button><button class="ghost" id="rMenu">Altri giochi</button>`);
  $("rAgain").onclick=()=>{sfx.tap();o.remove();GAMES[g].play(lv)};$("rMenu").onclick=()=>location.hash="gioca";
  const el=$("rScore"),t0=performance.now();const f=t=>{const k=Math.min(1,(t-t0)/900);el.textContent=Math.round(score*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f);
  sfx.win();vib([30,40,30]);
  const ss=o.querySelectorAll(".bigstars span");
  for(let i=0;i<stars;i++){await wait(380);ss[i].classList.add("on");sfx.star(i);const[x,y]=mid(ss[i]);burst(x,y,GOLD,24,7)}
  if(stars===3){const[x,y]=mid(stage);for(let i=0;i<4;i++)setTimeout(()=>burst(x+(Math.random()-.5)*300,y+(Math.random()-.5)*300,GOLD,40,12),i*160)}
}

/* ---------- MEMORY ---------- */
const memory={title:"Memory",tag:"Trova tutte le coppie con meno mosse possibili. Coppie di fila = combo!",
  levels:[{id:"e",name:"Facile",pairs:8,cols:4},{id:"m",name:"Medio",pairs:10,cols:4},{id:"h",name:"Difficile",pairs:12,cols:4}],
  hudIdle:[["a","mosse","0"],["b","coppie","0"],["c","combo","×0"]],better:(s,o)=>s>o,
  tut:[{h:"Gira due carte",p:"Tocca una carta per girarla, poi tocca la seconda.",demo:p=>`<div class="dc dflip" style="left:50px;--img:url('${imgOf(p[0])}')"><div class="bc"></div><div class="fc"></div></div><div class="dc dflip" style="left:134px;animation-delay:.35s;--img:url('${imgOf(p[0])}')"><div class="bc"></div><div class="fc"></div></div><span class="hand" style="left:60px;top:96px;animation:dtap 2.6s infinite">👆</span>`},
       {h:"Trova le coppie",p:"Se le carte sono uguali restano girate. Se sono diverse si rigirano: ricordati dove sono!",demo:p=>`<div class="dc f gl" style="left:62px;--img:url('${imgOf(p[1])}');animation:dglow 1.4s infinite"></div><div class="dc f gl" style="left:126px;--img:url('${imgOf(p[1])}');animation:dglow 1.4s .2s infinite"></div>`},
       {h:"Fai combo e stelle",p:"Coppie di fila danno combo e punti extra. Più punti fai, più stelle prendi!",demo:()=>`<div style="position:absolute;inset:0;display:grid;place-items:center"><div style="font:900 34px Cinzel,serif;color:#ffd84d;text-shadow:0 0 16px #ff3fa4;animation:dcombo 2s infinite">COMBO ×3</div></div><div style="position:absolute;bottom:14px;left:0;right:0;text-align:center;font-size:30px;color:#ffd84d;text-shadow:0 0 12px #ffb648">★★★</div>`}],
  play(lv){stopAll();stage.innerHTML="";
    const set=hud([["a","punti","0"],["b","mosse","0"],["c","combo","×0"]]);
    const pick=shuffle(pool()).slice(0,lv.pairs),deck=shuffle([...pick,...pick]),rows=Math.ceil(deck.length/lv.cols);
    const W=stage.clientWidth-24,H=stage.clientHeight-24,gap=8,cw=Math.min((W-gap*(lv.cols-1))/lv.cols,((H-gap*(rows-1))/rows)*.75),ch=cw/.75;
    const g=document.createElement("div");g.className="mgrid";g.style.gridTemplateColumns=`repeat(${lv.cols},${cw}px)`;g.style.gridAutoRows=ch+"px";
    g.innerHTML=deck.map((a,i)=>`<div class="mc up" data-i="${i}" role="button" aria-label="Carta"><div class="in2"><div class="b">${BSVG}</div><div class="f"><img src="${imgOf(a)}" alt=""></div></div></div>`).join("");
    stage.appendChild(g);
    if(!RM)[...g.children].forEach((c,i)=>c.animate([{transform:"translateY(-40px) scale(.5) rotate(-10deg)",opacity:0},{transform:"none",opacity:1}],{duration:420,delay:i*30,easing:"cubic-bezier(.2,1.5,.4,1)",fill:"backwards"}));
    let open=[],lock=true,moves=0,found=0,combo=0,score=0,best=0;
    banner("Memorizza!");
    later(()=>{[...g.children].forEach((c,i)=>later(()=>{c.classList.remove("up");if(i%3===0)sfx.flip()},i*25));later(()=>{lock=false;banner("Via!")},deck.length*25+300)},1700);
    g.onclick=e=>{const c=e.target.closest(".mc");if(!c||lock||c.classList.contains("up")||c.classList.contains("ok"))return;
      c.classList.add("up");sfx.flip();vib(8);open.push(c);if(open.length<2)return;
      moves++;set("b",moves,1);const[a,b]=open;open=[];
      if(deck[a.dataset.i].n===deck[b.dataset.i].n){combo++;found++;best=Math.max(best,combo);const pts=100*combo;score+=pts;
        later(()=>{for(const c of[a,b]){c.classList.remove("up");c.classList.add("ok","pop");const[x,y]=mid(c);burst(x,y,GOLD,12+combo*6,5+combo)}
          sfx.combo(combo);vib(20);floatTxt(b,`+${pts}`);if(combo>=2)later(()=>floatTxt(a,combo>=4?`LEGGENDARIO ×${combo}`:`COMBO ×${combo}`,"#ff8fd0"),150);
          set("a",score,1);set("c","×"+combo,1);
          if(found===lv.pairs)later(()=>{const eff=lv.pairs/moves,stars=eff>=.75?3:eff>=.55?2:1;result("memory",lv,{stars,score,unit:`punti · ${moves} mosse · combo max ×${best}`,picks:shuffle(pick).slice(0,3)})},700)},280);
      }else{combo=0;set("c","×0",1);lock=true;
        later(()=>{a.classList.add("bad");b.classList.add("bad");sfx.bad();vib(30)},520);
        later(()=>{for(const c of[a,b])c.classList.remove("up","bad");lock=false},900)}};
  }};

/* ---------- SEGUI LA CARTA ---------- */
const segui={title:"Segui la Carta",tag:"Una carta da seguire, tante da confondere. Quanti round riesci a superare?",
  levels:[{id:"n",name:"Normale",speed:1},{id:"t",name:"Turbo",speed:1.45}],
  hudIdle:[["a","round","0"],["b","vite","❤❤❤"],["c","serie","0"]],better:(s,o)=>s>o,
  tut:[{h:"Ricorda la carta",p:"All’inizio una carta brilla d’oro: è quella da seguire.",demo:p=>`<div class="dc f" style="left:28px;--img:url('${imgOf(p[1])}')"></div><div class="dc f gl" style="left:94px;--img:url('${imgOf(p[0])}');animation:dglow 1.2s infinite"></div><div class="dc f" style="left:160px;--img:url('${imgOf(p[2])}')"></div>`},
       {h:"Seguila con lo sguardo",p:"Le carte si girano e si mescolano, ogni round più veloci. Non perderla di vista!",demo:()=>`<div class="dc" style="left:28px;animation:dsw1 2s infinite ease-in-out"></div><div class="dc gl" style="left:94px"></div><div class="dc" style="left:160px;animation:dsw2 2s infinite ease-in-out"></div>`},
       {h:"Toccala!",p:"Quando si fermano, tocca quella giusta. Hai 3 vite: ogni errore ne costa una.",demo:p=>`<div class="dc" style="left:28px"></div><div class="dc f" style="left:94px;--img:url('${imgOf(p[0])}');box-shadow:0 0 0 3px #3fffb0,0 0 26px #3fffb0"></div><div class="dc" style="left:160px"></div><span class="hand" style="left:108px;top:110px">👆</span><div style="position:absolute;top:12px;left:0;right:0;text-align:center;font-size:22px;animation:dheart 1s infinite">❤❤❤</div>`}],
  play(lv){stopAll();stage.innerHTML="";
    const set=hud([["a","round","0"],["b","vite","❤❤❤"],["c","serie","0"]]);
    let round=0,lives=3,streak=0,cards=[],slots=[],target=0,live=false;
    const W=stage.clientWidth,H=stage.clientHeight;
    const lay=n=>{const cw=Math.min((W-20)/(n+.5),H*.34*.72),ch=cw/.72,gap=(W-cw*n)/(n+1);return{cw,ch,x:k=>gap+k*(cw+gap),y:(H-ch)/2}};
    async function next(){
      round++;set("a",round,1);live=false;stage.querySelectorAll(".sg").forEach(c=>c.remove());
      const n=round<4?3:round<8?4:5,ly=lay(n),pick=shuffle(pool()).slice(0,n);target=Math.floor(Math.random()*n);
      cards=pick.map((a,k)=>{const d=document.createElement("div");d.className="sg";d.style.width=ly.cw+"px";d.style.height=ly.ch+"px";d.style.left="0";d.style.top=ly.y+"px";d.style.transform=`translateX(${ly.x(k)}px)`;
        d.innerHTML=`<div class="in3"><div class="fa"><img src="${imgOf(a)}" alt=""></div><div class="ba">${BSVG}</div></div>`;d.dataset.k=k;stage.appendChild(d);return d});
      slots=cards.map((_,k)=>k);
      if(!RM)cards.forEach((c,k)=>c.animate([{opacity:0,translate:"0 -40px"},{opacity:1,translate:"0 0"}],{duration:380,delay:k*60,easing:"cubic-bezier(.2,1.5,.4,1)",fill:"backwards"}));
      banner(`Round ${round}`);await wait(900);if(cur!=="segui")return;
      cards[target].classList.add("target");sfx.good();floatTxt(cards[target],"Segui questa!","#ffd84d");await wait(1300);if(cur!=="segui")return;
      cards.forEach(c=>c.classList.add("down"));cards[target].classList.remove("target");sfx.flip();await wait(500);
      const swaps=3+round*1.4|0,dur=Math.max(150,(560-round*32)/lv.speed);
      for(let s=0;s<swaps;s++){if(cur!=="segui")return;let i=Math.floor(Math.random()*n),j=Math.floor(Math.random()*(n-1));if(j>=i)j++;
        const ci=slots.indexOf(i),cj=slots.indexOf(j);slots[ci]=j;slots[cj]=i;
        const lift=Math.min(ly.ch*.35,50);sfx.swap();
        await Promise.all([[ci,i,j,-lift],[cj,j,i,lift]].map(([c,from,to,up])=>cards[c].animate([{transform:`translateX(${ly.x(from)}px)`},{transform:`translateX(${(ly.x(from)+ly.x(to))/2}px) translateY(${up}px) scale(1.06)`},{transform:`translateX(${ly.x(to)}px)`}],{duration:dur,easing:"cubic-bezier(.45,0,.55,1)",fill:"forwards"}).finished));
        cards[ci].style.transform=`translateX(${ly.x(j)}px)`;cards[cj].style.transform=`translateX(${ly.x(i)}px)`}
      live=true;cards.forEach(c=>c.classList.add("live"));banner("Dov’è?");
    }
    stage.onclick=async e=>{const c=e.target.closest(".sg");if(!c||!live)return;live=false;cards.forEach(x=>x.classList.remove("live"));
      const k=+c.dataset.k;c.classList.remove("down");sfx.flip();await wait(350);
      if(k===target){streak++;set("c",streak,1);c.classList.add("right");const[x,y]=mid(c);burst(x,y,GOLD,30+streak*4,9);sfx.combo(Math.min(streak,4));vib(25);floatTxt(c,streak>=3?`SERIE ×${streak}!`:"Giusta!","#3fffb0");await wait(900)}
      else{streak=0;set("c",0,1);lives--;set("b","❤".repeat(lives)+"🖤".repeat(3-lives),1);c.classList.add("wrong");c.classList.add("shake");sfx.bad();vib([40,30,40]);
        await wait(350);cards[target].classList.remove("down");cards[target].classList.add("right");floatTxt(cards[target],"Era qui!","#ff8fa0");await wait(1100)}
      if(cur!=="segui")return;
      if(lives<=0){const sc=round-1,stars=sc>=12?3:sc>=7?2:sc>=3?1:0;result("segui",lv,{stars,score:sc,unit:"round superati",picks:shuffle(pool()).slice(0,3)})}
      else next()};
    next();
  }};

/* ---------- PUZZLE LEGGENDARIO ---------- */
const puzzle={title:"Puzzle Leggendario",tag:"Ricomponi l’artwork scambiando i pezzi. Meno mosse fai, più stelle prendi.",
  levels:[{id:"3",name:"3 × 3",n:3},{id:"4",name:"4 × 4",n:4},{id:"5",name:"5 × 5",n:5}],
  hudIdle:[["a","mosse","0"],["b","tempo","0:00"],["c","giusti","0"]],better:(s,o)=>s>o,
  tut:[{h:"Guarda l’artwork",p:"Per un attimo vedi l’immagine completa. Poi si rompe in pezzi mescolati.",demo:p=>`<div style="position:absolute;left:50%;top:50%;translate:-50% -50%;width:120px;height:140px;border-radius:8px;background:url('${imgOf(p[0])}') center/cover;box-shadow:0 0 0 2px #e8c36a,0 0 24px #e8c36a88"></div>`},
       {h:"Scambia i pezzi",p:"Tocca un pezzo, poi un altro: si scambiano di posto. Quelli giusti si illuminano d’oro.",demo:()=>`<div class="dgrid"><i style="background-position:0 0"></i><i style="background-position:-120px 0;animation:dtile2 2.4s infinite"></i><i style="background-position:-60px 0;animation:dtile1 2.4s infinite"></i><i style="background-position:0 -60px"></i><i style="background-position:-60px -60px"></i><i style="background-position:-120px -60px"></i></div>`},
       {h:"Ricomponi e vinci",p:"Quando tutti i pezzi sono al loro posto l’artwork si illumina. Meno mosse fai, più stelle prendi!",demo:p=>`<div style="position:absolute;left:50%;top:50%;translate:-50% -50%;width:110px;height:130px;border-radius:8px;background:url('${imgOf(p[0])}') center/cover;box-shadow:0 0 0 3px #ffd84d,0 0 30px #ffd84d;animation:dheart 1.4s infinite"></div><div style="position:absolute;bottom:8px;left:0;right:0;text-align:center;font-size:26px;color:#ffd84d;text-shadow:0 0 12px #ffb648">★★★</div>`}],
  play(lv){stopAll();stage.innerHTML="";
    const set=hud([["a","mosse","0"],["b","tempo","0:00"],["c","giusti","0"]]);
    const n=lv.n,art=shuffle(pool())[0],ar=(art.w||900)/(art.h||900);
    const SW=stage.clientWidth-28,SH=stage.clientHeight-80;let bw=SW,bh=bw/ar;if(bh>SH){bh=SH;bw=bh*ar}
    const b=document.createElement("div");b.className="pzb";b.style.width=bw+"px";b.style.height=bh+"px";
    b.innerHTML=`<div class="peek" style="background-image:url('${imgOf(art)}')"></div><div class="sweep"></div>`;stage.appendChild(b);
    const tw=bw/n,th=bh/n,N=n*n;let pos=[...Array(N).keys()];
    const tiles=pos.map(k=>{const t=document.createElement("div");t.className="tile";t.style.width=tw+"px";t.style.height=th+"px";
      t.style.backgroundImage=`url('${imgOf(art)}')`;t.style.backgroundSize=`${bw}px ${bh}px`;t.style.backgroundPosition=`${-(k%n)*tw}px ${-Math.floor(k/n)*th}px`;t.dataset.k=k;b.appendChild(t);return t});
    const place=()=>tiles.forEach((t,k)=>{const p=pos[k];t.style.left=(p%n)*tw+"px";t.style.top=Math.floor(p/n)*th+"px";t.classList.toggle("ok",p===k)});
    const correct=()=>pos.filter((p,k)=>p===k).length;
    place();b.querySelector(".peek").classList.add("on");
    let moves=0,sel=null,t0=0,lock=true;
    banner("Guarda bene!");
    later(()=>{b.querySelector(".peek").classList.remove("on");
      do{pos=shuffle(pos)}while(pos.filter((p,k)=>p===k).length>Math.max(1,n-2));
      sfx.whoosh();place();set("c",`${correct()}/${N}`);
      tiles.forEach(t=>t.animate([{transform:"scale(1.2) rotate(20deg)"},{transform:"none"}],{duration:450,easing:"cubic-bezier(.2,1.5,.4,1)"}));
      t0=Date.now();lock=false;every(()=>{const s=Math.floor((Date.now()-t0)/1000);set("b",`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`)},500)},1800);
    b.onclick=e=>{const t=e.target.closest(".tile");if(!t||lock)return;
      if(!sel){sel=t;t.classList.add("sel");sfx.tap();vib(6);return}
      if(sel===t){t.classList.remove("sel");sel=null;return}
      const a=+sel.dataset.k,c=+t.dataset.k;[pos[a],pos[c]]=[pos[c],pos[a]];sel.classList.remove("sel");sel=null;moves++;set("a",moves,1);
      const before=correct();place();sfx.swap();vib(10);
      for(const k of[a,c])if(pos[k]===k){later(()=>{const[x,y]=mid(tiles[k]);burst(x,y,GOLD,10,4);sfx.good()},300)}
      set("c",`${correct()}/${N}`,pos[a]===a||pos[c]===c);
      if(correct()===N){lock=true;later(()=>{b.classList.add("done");sfx.win();const[x,y]=mid(b);burst(x,y,GOLD,70,12);
        const sec=Math.floor((Date.now()-t0)/1000),min=N-1,eff=min/moves,stars=eff>=.8?3:eff>=.55?2:1,score=Math.max(10,Math.round(1000*eff*n-sec*2));
        later(()=>result("puzzle",lv,{stars,score,unit:`punti · ${moves} mosse · ${Math.floor(sec/60)}:${String(sec%60).padStart(2,"0")}`,lines:`Hai ricomposto la carta #${pad(art.n)}!`,picks:art.sold?[]:[art]}),1400)},350)}
    };
  }};

const GAMES={memory,segui,puzzle};
let snd=$("pSnd");const sndUI=()=>snd.textContent=L.getSnd()?"🔊":"🔇";sndUI();
snd.onclick=()=>{L.setSnd(!L.getSnd());sndUI();sfx.tap()};
$("pBack").onclick=()=>{location.hash="gioca"};
$("pHelp").onclick=()=>{if(!cur)return;const g=cur;stopAll();tutorial(g).then(()=>{if(cur===g)startScreen(g)})};

window.LAGames={show(name){
  if(name==="gioca"){cur=null;stopAll();document.querySelectorAll(".stars[data-g]").forEach(s=>s.innerHTML=starsTxt(bestOf(s.dataset.g)));
    document.querySelectorAll(".gtile").forEach((t,i)=>{if(!RM)t.animate([{transform:"translateY(50px) scale(.9)",opacity:0},{transform:"none",opacity:1}],{duration:550,delay:i*110,easing:"cubic-bezier(.2,1.4,.4,1)",fill:"backwards"})});return}
  if(!GAMES[name])return;cur=name;stopAll();stage.innerHTML="";$("pTitle").textContent=GAMES[name].title;hud(GAMES[name].hudIdle);
  requestAnimationFrame(()=>{if(!store.get("la-tut-"+name))tutorial(name).then(()=>{if(cur===name)startScreen(name)});else startScreen(name)});
}};
const h=location.hash.slice(1);if(h==="gioca"||GAMES[h])LAGames.show(h);
}
