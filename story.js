/* The Legendary Chronicle — a daily story that writes itself, forever */
{
const L=window.LA,$=id=>document.getElementById(id);
const{shuffle,burst,mid,esc,RM,store,sfx,pad,wait}=L;
const GOLD=["#ffd84d","#fff","#ff3fa4","#3fe0ff","#9b6bff"];

/* ---------- the cast (new cards get a generated identity automatically) ---------- */
const CAST={
1:["Zephyros","the Gale Lancer","knight","Wind"],2:["Auramane","the Sunforged Dragoon","knight","Light"],3:["Voltaurus","the Thunder Behemoth","beast","Thunder"],
4:["Astryx","the Starlight Wyvern","beast","Cosmic"],5:["Seraphion","the Celestial Lion","beast","Light"],6:["Pyrrhos","the Eclipse Phoenix","beast","Fire"],
7:["Crimsonfang","the Ruby Serpent","beast","Fire"],8:["Verdantis","the Thornwing Drake","beast","Nature"],9:["Solenne","the Dawn Seraph Dragon","beast","Light"],
10:["Grimhald","the Iron Halberdier","knight","Earth"],11:["Malgrath","the Abyssal Wyrm Lord","beast","Dark"],12:["Aurelion","the Clockwork Archer","knight","Light"],
13:["Tidecoil","the Deep Leviathan","beast","Water"],14:["Noctavia","the Moonmoth Sentinel","knight","Dark"],15:["Umbryss","the Void Harpy","spirit","Dark"],
16:["Chronos","the Time Vanguard","knight","Thunder"],17:["Magmaroth","the Molten Titan","beast","Fire"],18:["Thornguard","the Emerald Swordsman","knight","Earth"],
19:["Vespera","the Scarlet Hornet","rogue","Fire"],20:["Obscurion","the Dark Paladin","knight","Dark"],21:["Aldric","the Hooded Wanderer","rogue","Light"],
22:["Aurumax","the Golden Dragon","beast","Light"],23:["Sahira","the Desert Sorceress","mage","Earth"],24:["Rubyscale","the Twin-Serpent Wyrm","beast","Water"],
25:["Lord Gearwick","the Cannon Gentleman","rogue","Thunder"],26:["Rosethorn","the Skull Doll Witch","mage","Dark"],27:["Nocturnyx","the Violet Hydra","beast","Dark"],
28:["Fern","the Leafwind Archer","rogue","Nature"],29:["Lilith","the Shadow Bride","mage","Dark"],30:["Grizzleheart","the Iron Berserker","knight","Earth"],
31:["Elowen","the Spirit Priestess","mage","Light"],32:["Vylra","the Mandrake Queen","spirit","Nature"],33:["Rosalind","the Blossom Witch","mage","Nature"],
34:["Mei","the Golden Chain Monk","rogue","Thunder"]};
const ELEMS=["Fire","Water","Wind","Earth","Light","Dark","Thunder","Nature","Cosmic"];
const ECOL={Fire:"#ff7a3f",Water:"#3fa8ff",Wind:"#3fffb0",Earth:"#c99a5a",Light:"#ffe38a",Dark:"#9b6bff",Thunder:"#ffd84d",Nature:"#6fe07a",Cosmic:"#ff8fd0"};
const BEATS={Fire:"Nature",Nature:"Water",Water:"Fire",Light:"Dark",Dark:"Light",Thunder:"Water",Wind:"Earth",Earth:"Thunder",Cosmic:"Dark"};

/* ---------- seeded randomness ---------- */
const hash=s=>{let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0};
function rng(seed){let a=hash(seed);return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const pick=(r,l)=>l[Math.floor(r()*l.length)];
const fill=(s,o)=>s.replace(/\{(\w+)\}/g,(_,k)=>o[k]!==undefined?o[k]:"");
const today=()=>{const d=new Date();return`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`};
const dayDiff=(a,b)=>Math.round((new Date(b+"T12:00")-new Date(a+"T12:00"))/864e5);

function who(a){
  if(a.cname){const[n,...t]=String(a.cname).split(",");const r=rng("c"+a.n);return{n:n.trim(),t:(t.join(",").trim()||"the Unknown Legend"),role:(CAST[a.n]||[])[2]||pick(r,["knight","mage","rogue","beast","spirit"]),el:(CAST[a.n]||[])[3]||pick(r,ELEMS)}}
  if(CAST[a.n]){const[n,t,role,el]=CAST[a.n];return{n,t,role,el}}
  const r=rng("gen"+a.n),A=["Ae","Vor","Lys","Kai","Mor","Sel","Thal","Ny","Ery","Zan","Ori","Cael","Riv","Ish"],B=["dra","nix","wyn","thas","riel","vane","mora","lith","ros","quil","dros","sia"];
  const el=pick(r,ELEMS),role=pick(r,["knight","mage","rogue","beast","spirit"]);
  const T={knight:["Blade","Sentinel","Vanguard","Templar"],mage:["Sorceress","Oracle","Spellweaver","Enchanter"],rogue:["Wanderer","Trickster","Huntress","Rogue"],beast:["Wyrm","Behemoth","Chimera","Drake"],spirit:["Wraith","Spirit","Phantom","Specter"]};
  const adj={Fire:"Ember",Water:"Tide",Wind:"Gale",Earth:"Stone",Light:"Radiant",Dark:"Shadow",Thunder:"Storm",Nature:"Verdant",Cosmic:"Astral"}[el];
  return{n:pick(r,A)+pick(r,B),t:`the ${adj} ${pick(r,T[role])}`,role,el}}

/* ---------- the writing ---------- */
const LOCS=[
 {n:"the Whispering Wilds",c:["#0f3a2a","#06140f"],d:["Ancient trees lean close, murmuring secrets in a language older than cards.","Fireflies drift between roots as tall as towers. Something watches from the moss."]},
 {n:"the Starfall Observatory",c:["#1c1a5a","#070720"],d:["Broken telescopes point at a sky that is falling, one slow star at a time.","Star-maps cover every wall, and one of them is still being drawn by an invisible hand."]},
 {n:"the Sunken Cathedral",c:["#0d3550","#04101c"],d:["Bells ring underwater. Stained glass glows with light that comes from below.","Pews float in the flooded nave, and candles burn without air."]},
 {n:"the Ember Wastes",c:["#5a1a0a","#1a0604"],d:["The ground cracks and breathes fire. Ash falls like snow that never melts.","Lava rivers carve runes into the land, spelling a name nobody dares to read."]},
 {n:"the Frostveil Peaks",c:["#2a4a6a","#0a1420"],d:["Wind howls through ice shaped like frozen dragons.","Every footstep echoes for miles across glaciers older than memory."]},
 {n:"the Clockwork Bazaar",c:["#4a3510","#140e04"],d:["Brass stalls tick and whir. Merchants sell hours, secrets and slightly used luck.","Gears the size of houses turn overhead, keeping a city's heart beating."]},
 {n:"the Moonlit Graveyard",c:["#2a1a4a","#0a0614"],d:["Tombstones glow faintly. Some of the names are still being carved.","Mist curls around crooked crosses, and the moon seems a little too close."]},
 {n:"the Crystal Caverns",c:["#1a3a5a","#060c18"],d:["Every crystal hums a different note. Together they sing a warning.","Your reflection follows you through the crystals, half a step too late."]},
 {n:"the Sky Citadel",c:["#3a4a8a","#0c1030"],d:["Floating islands drift around a castle chained to the clouds.","Banners snap in a wind that blows upward, toward a door in the sky."]},
 {n:"the Sandstorm Ruins",c:["#6a4a1a","#1c1206"],d:["Half-buried statues raise their hands as if to stop the storm.","The sand shifts to reveal a stairway, then hides it again, teasing."]},
 {n:"the Blossom Shrine",c:["#6a1a4a","#1c0614"],d:["Petals fall upward around a shrine where wishes are tied with silk ribbons.","A bell chimes on its own each time a petal touches the water."]},
 {n:"the Abyssal Harbor",c:["#0a2a3a","#02080c"],d:["Ghost ships creak at the docks, waiting for passengers who never arrive.","Black waves whisper your name each time they reach the shore."]}];
const TADJ=["Silent","Burning","Forgotten","Shattered","Hidden","Crimson","Endless","Golden","Hollow","Wandering","Frozen","Last"];
const TNOUN=["Oath","Crown","Gate","Lantern","Promise","Storm","Mirror","Requiem","Melody","Ember","Tide","Echo"];
const OPEN={
 beast:["A roar shakes the air. {n}, {t}, lands before you in a storm of {ec} light.","The ground trembles. {n}, {t}, rises from the shadows, eyes blazing.","Wings blot out the sky. {n}, {t}, circles once and lands, blocking your path."],
 knight:["Steel rings out. {n}, {t}, stands guard, weapon lowered but ready.","A figure in armour turns toward you: {n}, {t}. “Halt, traveller.”","{n}, {t}, kneels at a ruined banner, then rises as you approach."],
 mage:["Runes spin in the air around {n}, {t}, who smiles as if expecting you.","A circle of light flares. {n}, {t}, steps out of it mid-sentence.","{n}, {t}, is arguing with a floating book. The book seems to be winning."],
 rogue:["Someone drops from above: {n}, {t}, grinning. “You’re not who I was waiting for.”","{n}, {t}, leans against a wall, tossing a coin that never seems to land.","A blade stops an inch from your nose. {n}, {t}, laughs and puts it away."],
 spirit:["The air goes cold. {n}, {t}, drifts out of the mist, humming a lullaby.","Shadows twist into a shape: {n}, {t}, watching you with endless eyes.","Petals and ashes swirl together, and {n}, {t}, appears among them."]};
const AGAIN={beast:"{n} recognises your scent and lowers its head in greeting.",knight:"{n} salutes you. “Back again, friend? Good.”",mage:"{n} waves. “I hoped the stars would bring you back.”",rogue:"{n} smirks. “You again. I was starting to miss you.”",spirit:"{n} hums your name softly. “You returned.”"};
const OLDFRIEND="Between you and {n} there is no need for words anymore. Your bond glows like a shared flame.";
const APPROACH={
 help:{k:"Kindness",l:{beast:"Tend to its wounded wing",knight:"Offer to share your rations",mage:"Help gather the scattered spell pages",rogue:"Cover them from their pursuers",spirit:"Light a lantern for the lost soul"}},
 dare:{k:"Courage",l:{beast:"Stand your ground and meet its gaze",knight:"Challenge them to a friendly duel",mage:"Test your will against their magic",rogue:"Race them to the hidden treasure",spirit:"Refuse to be frightened"}},
 talk:{k:"Wisdom",l:{beast:"Speak softly and offer your hand",knight:"Ask about the oath they swore",mage:"Ask what the stars are warning",rogue:"Bargain for a secret",spirit:"Ask what binds them to this place"}}};
const RES={
 help:{ok:["{n} accepts your help. Something warm passes between you.","Your kindness surprises {n}. “Few would have stopped for me.”","{n} watches you work in silence, then smiles. A bond is born."],
       no:["{n} pulls away, wary. Maybe next time.","Your help comes a moment too late. {n} nods, but stays distant.","You trip over a root. {n} laughs, which is something, at least."]},
 dare:{ok:["You do not flinch. {n} grins: “Finally, someone with fire!”","Your clash lights up the sky. When the dust settles, {n} offers a hand.","{n} steps back, impressed. “You’ll do, traveller. You’ll do.”"],
       no:["{n} knocks you flat with one move. “Come back stronger.”","You stumble. {n} shakes their head, but there’s a hint of a smile.","Your courage holds, your footing doesn’t. {n} helps you up."]},
 talk:{ok:["{n} listens, and tells you something no one else knows.","Your words reach {n} like a key in a lock. “Stay a while.”","{n} laughs for the first time in a long time. You talk until the stars move."],
       no:["{n} answers in riddles you can’t follow. Not today.","The silence stretches. {n} turns away, but glances back once.","You say the wrong thing. {n} sighs: “You’re young. You’ll learn.”"]}};
const EVENTS=[
 {d:"A sealed chest hums with trapped lightning.",o:[["Pry it open","Courage","Sparks fly, but the lid gives way. Inside: {relic}!","The chest zaps you and slams shut. Ouch."],["Read the runes on the lid","Wisdom","The runes unlock with a sigh. Inside: {relic}!","The runes rearrange themselves to spell NOPE."]]},
 {d:"A lost fox spirit follows you, whimpering.",o:[["Feed it","Kindness","The fox curls up beside you, then leaves you {relic}.","The fox steals your snack and vanishes. Fair."],["Follow it","Courage","It leads you to a hidden hollow holding {relic}!","It leads you in circles until you’re dizzy."]]},
 {d:"A fortune-teller’s cards lie spread on a stone, unattended.",o:[["Turn the top card","Courage","The card glows and becomes {relic}!","The card is blank. Then it winks at you. Unsettling."],["Read the spread","Wisdom","The spread reveals a path to {relic}!","The cards tell you to mind your own business."]]},
 {d:"A bridge of light flickers over a bottomless gap.",o:[["Sprint across","Courage","You make it! On the far side lies {relic}.","The bridge blinks out. You scramble back just in time."],["Wait for its rhythm","Wisdom","You cross with perfect timing and find {relic}.","You wait so long the bridge goes to sleep."]]},
 {d:"A wounded messenger owl drops a sealed letter at your feet.",o:[["Heal the owl","Kindness","The owl recovers and gifts you {relic}.","The owl flaps off, offended by your bandaging skills."],["Open the letter","Wisdom","The letter holds a map to {relic}!","The letter reads: “Do not open.” Too late."]]},
 {d:"An old merchant offers a trade: one memory for one treasure.",o:[["Make the trade","Courage","You forget your least favourite song and gain {relic}.","You forget why you came. Then remember. Nothing gained."],["Haggle","Wisdom","You talk your way into {relic} for free!","The merchant laughs and disappears in a puff of glitter."]]},
 {d:"A mirror shows a version of you that is already famous.",o:[["Talk to your reflection","Wisdom","Your reflection hands you {relic} through the glass.","Your reflection just shrugs. Rude."],["Smash the mirror","Courage","Inside the shards you find {relic}.","Seven years of mildly bad luck. Probably."]]},
 {d:"Children of the village are trying to fly a kite made of a dragon scale.",o:[["Help them","Kindness","The kite soars! They thank you with {relic}.","The kite tangles in a tree. Everyone sighs together."],["Show them a trick","Courage","Your trick makes them cheer, and they gift you {relic}.","Your trick fails spectacularly. They love it anyway."]]}];
const RELICS=["a Feather of Dawn","a Moon-Glass Marble","a Thunder Seed","an Ember Locket","a Star-Map Fragment","a Whispering Shell","a Clockwork Beetle","a Frost Rose","a Lucky Card Sleeve","a Phoenix Ash Vial","a Crystal Bell","a Sandglass of Echoes","a Silver Dice","a Petal Charm","a Dragon Tooth Pendant","an Inkless Quill"];
const GUARD={i:["The air grows heavy. {n}, {t}, guardian of this place, bars the way to {art}.","A shard of {art} glows behind {n}, {t}. “Only the worthy pass.”","{n}, {t}, awakens. Behind them, a fragment of {art} pulses like a heartbeat."],
 ok:["You and {ally} strike as one! {n} bows and steps aside. The shard is yours.","{ally}’s power and your resolve shine together. {n} yields: “Go, legend-to-be.”","With {ally} at your side, the guardian’s defence shatters. A new shard joins your collection!"],
 no:["{n} is too strong today. {ally} pulls you to safety. “Tomorrow,” they promise.","The guardian’s power overwhelms you both. The shard flickers out of reach… for now.","{n} raises a hand: “Not yet. Come back tomorrow, stronger.”"]};
const SEASONS=["the Shattered Crown","the Seven Star Seals","the Moonlit Grimoire","the Heart of the Phoenix","the Clockwork Sun","the Abyssal Pearl","the Crown of Thorns","the Last Starlight","the Frozen Requiem","the Golden Dawn"];
const HOOK=["Far away, {v} senses the shard you carry, and smiles.","That night you dream of {v}, waiting at the end of the road.","A cold wind carries a whisper: “{v} is coming.”","The stars shift. Somewhere, {v} counts your shards: {s} of 7.","Your shards hum in the dark, pulling you toward {v}."];

/* ---------- state ---------- */
const KEY="la-chronicle";
const S0=()=>({seed:Math.floor(Math.random()*1e9),season:0,shards:0,day:0,last:null,streak:0,bonds:{},met:{},relics:[],traits:{Courage:0,Wisdom:0,Kindness:0},log:[],cur:null,seasonsWon:0});
let S=Object.assign(S0(),store.get(KEY)||{});const save=()=>store.set(KEY,S);
const cards=()=>L.A();
const cardByN=n=>cards().find(a=>a.n===n);
const VILLAIN_POOL=[11,20,17,27,29,15,26,3,22,13];
function season(){const pool=VILLAIN_POOL.filter(n=>cardByN(n));const all=cards();const vn=pool.length?pool[S.season%pool.length]:all[S.season%all.length].n;return{art:SEASONS[S.season%SEASONS.length],vn,v:who(cardByN(vn)||all[0])}}

/* build today's chapter (deterministic per player per day) */
function buildChapter(){
  const d=today(),r=rng(S.seed+"|"+d+"|"+S.season+"|"+S.shards),all=cards(),se=season();
  const finale=S.shards>=7;
  const loc=pick(r,LOCS),title=finale?`The Legend of ${se.art}`:`The ${pick(r,TADJ)} ${pick(r,TNOUN)}`;
  const pool=shuffle(all.filter(a=>a.n!==se.vn)).sort(()=>r()-.5);
  const [e1,e2,g]=[pool[0],pool[1],pool[2]||pool[0]];
  const ev=pick(r,EVENTS),relic=pick(r,RELICS);
  return{d,loc:LOCS.indexOf(loc),title,num:S.day+1,finale,e1:e1.n,e2:e2.n,g:g.n,ev:EVENTS.indexOf(ev),relic,step:0,res:{},bless:0};
}

/* ---------- UI helpers ---------- */
const stage=()=>$("stStage");
let typing=null;
async function type(el,text){
  if(typing)typing.skip=true;const job={skip:false};typing=job;el.textContent="";
  if(RM){el.textContent=text;return}
  for(let i=0;i<text.length;i++){if(job.skip){el.textContent=text;break}el.textContent=text.slice(0,i+1);await wait(text[i]==="."||text[i]==="!"?90:18)}
  if(typing===job)typing=null}
function bgFor(loc){const c=LOCS[loc].c;$("vStory").style.setProperty("--b1",c[0]);$("vStory").style.setProperty("--b2",c[1])}
function portrait(a,big){const w=who(a);return`<div class="tilt stp shown${a.sold?" isold":""}" data-n="${a.n}" style="--glow:${ECOL[w.el]}"><div class="flip"><div class="card${a.h/a.w<1.1?" sqf":""}"><img src="${esc(L.src(a))}" alt="${esc(w.n)}">${a.sold?'<span class="stamp"><i>SOLD</i></span>':""}<div class="holo"></div><div class="spark"></div><div class="glare"></div></div></div></div>
  <div class="nameplate"><b>${esc(w.n)}</b><span>${esc(w.t)}</span><em style="--c:${ECOL[w.el]}">${w.el}</em></div>`}
function scene({card,text,choices,label}){
  const st=stage();st.innerHTML=`<div class="sc-l">${card?portrait(card):`<div class="locart">✦</div>`}</div>
    <div class="sc-r"><div class="sc-lab">${label||""}</div><p class="sc-t" id="scT"></p><div class="sc-ch" id="scCh"></div></div>`;
  st.querySelectorAll(".stp").forEach(t=>L.bind(t));
  if(!RM)st.animate([{opacity:0,transform:"translateY(14px)"},{opacity:1,transform:"none"}],{duration:420,easing:"cubic-bezier(.2,1.3,.4,1)"});
  const t=$("scT");type(t,text).then(()=>{$("scCh").innerHTML=choices.map((c,i)=>`<button class="choice" data-i="${i}">${c.icon?`<span>${c.icon}</span>`:""}${esc(c.l)}${c.k?`<small>${c.k}</small>`:""}</button>`).join("");
    if(!RM)[...$("scCh").children].forEach((b,i)=>b.animate([{opacity:0,transform:"translateX(20px)"},{opacity:1,transform:"none"}],{duration:300,delay:i*80,easing:"ease-out",fill:"backwards"}))});
  t.onclick=()=>{if(typing)typing.skip=true};
  return new Promise(res=>{$("scCh").onclick=e=>{const b=e.target.closest(".choice");if(!b)return;sfx.tap();const[x,y]=mid(b);burst(x,y,GOLD,14,5);res(+b.dataset.i)}});
}
/* animated d20 roll */
async function roll(bonus,dc,label){
  const r=Math.floor(Math.random()*20)+1,tot=r+bonus,ok=r===20||(r!==1&&tot>=dc);
  const o=document.createElement("div");o.className="dice";o.innerHTML=`<div class="d20"><b>?</b></div><p>${esc(label)} · need ${dc}+${bonus?` · bonus +${bonus}`:""}</p>`;stage().appendChild(o);
  const b=o.querySelector("b"),d=o.querySelector(".d20");
  for(let i=0;i<14&&!RM;i++){b.textContent=1+Math.floor(Math.random()*20);sfx.swap();await wait(40+i*12)}
  b.textContent=r;d.classList.add(ok?"win":"lose");if(ok){sfx.good();const[x,y]=mid(d);burst(x,y,GOLD,r===20?60:30,r===20?12:8)}else sfx.bad();
  o.insertAdjacentHTML("beforeend",`<h4 class="${ok?"g":"b"}">${r===20?"CRITICAL!":r===1?"FUMBLE!":ok?`${tot} — Success!`:`${tot} — Failed`}</h4>`);
  await wait(1100);o.classList.add("out");await wait(250);o.remove();return ok}
const bondOf=n=>S.bonds[n]||0;
function addBond(n,v){S.bonds[n]=Math.min(5,bondOf(n)+v);S.met[n]=1}
function hearts(n){const b=bondOf(n);return"❤".repeat(b)+"♡".repeat(5-b)}

/* ---------- chapter flow ---------- */
async function play(){
  const C=S.cur;bgFor(C.loc);const se=season(),loc=LOCS[C.loc],R=rng(S.seed+C.d+"txt");
  hud();
  if(C.step===0){
    await titleCard(C);
    await scene({text:`${fill(pick(R,loc.d),{})} You have arrived at ${loc.n}.`,label:loc.n,choices:[{l:"Venture forth",icon:"➜"}]});C.step=1;save()}
  if(C.finale){await finale(C,se);return}
  for(const [st,key] of [[1,"e1"],[3,"e2"]]){
    if(C.step===st){const a=cardByN(C[key])||cards()[0],w=who(a),wr=rng(S.seed+C.d+key);
      let text=fill(pick(wr,OPEN[w.role]),{n:w.n,t:w.t,ec:w.el.toLowerCase()});
      if(bondOf(a.n)>=3)text+=" "+fill(OLDFRIEND,{n:w.n});else if(bondOf(a.n)>=1)text+=" "+fill(AGAIN[w.role],{n:w.n});
      const keys=["help","dare","talk"],icons={help:"✋",dare:"⚔",talk:"💬"};
      const i=await scene({card:a,label:`Encounter · ${hearts(a.n)}`,text,choices:keys.map(k=>({l:APPROACH[k].l[w.role],k:APPROACH[k].k,icon:icons[k]}))});
      const k=keys[i],trait=APPROACH[k].k,bonus=Math.min(6,S.traits[trait])+bondOf(a.n)+C.bless+(S.streak>=3?1:0);
      const ok=await roll(bonus,11,trait);
      if(ok){addBond(a.n,1);S.traits[trait]++;floatMsg(`+1 ${trait} · ❤ ${w.n}`)}else S.met[a.n]=1;
      C.res[key]=ok;C.step=st+1;save();hud();
      await scene({card:a,label:ok?"Bond strengthened ❤":"Not this time",text:fill(pick(wr,RES[k][ok?"ok":"no"]),{n:w.n}),choices:[{l:"Continue",icon:"➜"}]})}
    if(C.step===2&&st===1){const ev=EVENTS[C.ev];
      const i=await scene({label:"A strange discovery",text:ev.d,choices:ev.o.map(o=>({l:o[0],k:o[1],icon:"✦"}))});
      const o=ev.o[i],ok=await roll(Math.min(6,S.traits[o[1]])+(S.streak>=3?1:0),10,o[1]);
      if(ok){S.relics.unshift({r:C.relic,d:C.d});C.bless=2;floatMsg(`Found ${C.relic}! +2 to today’s rolls`)}
      C.res.ev=ok;C.step=3;save();hud();
      await scene({label:ok?"Treasure!":"Oh well",text:fill(ok?o[2]:o[3],{relic:C.relic}),choices:[{l:"Continue",icon:"➜"}]})}
  }
  if(C.step===4){const g=cardByN(C.g)||cards()[0],w=who(g),gr=rng(S.seed+C.d+"g");
    await scene({card:g,label:`Guardian · ${w.el}`,text:fill(pick(gr,GUARD.i),{n:w.n,t:w.t,art:se.art}),choices:[{l:"Call an ally",icon:"✦"}]});
    const ally=await chooseAlly(g,w);const aw=who(ally),adv=BEATS[aw.el]===w.el?3:0;
    const ok=await roll(bondOf(ally.n)+C.bless+adv+(S.streak>=3?1:0),13,`${aw.n}${adv?" · element advantage +3":""}`);
    if(ok){S.shards++;addBond(ally.n,1)}C.res.g=ok;C.step=5;save();hud();
    await scene({card:ok?ally:g,label:ok?`Shard of ${se.art} obtained!`:"The guardian holds",text:fill(pick(gr,GUARD[ok?"ok":"no"]),{n:w.n,ally:aw.n}),choices:[{l:"End the chapter",icon:"✦"}]});
    if(ok&&!RM){const[x,y]=mid(stage());for(let i=0;i<4;i++)setTimeout(()=>burst(x+(Math.random()-.5)*300,y+(Math.random()-.5)*200,GOLD,40,11),i*150);L.sfx.win()}}
  if(C.step===5)endChapter(C);
}
function allies(exclude,max=3){const ids=Object.keys(S.bonds).map(Number).filter(n=>bondOf(n)>0&&cardByN(n)&&n!==exclude).sort((a,b)=>bondOf(b)-bondOf(a));
  if(ids.length<3){for(const k of ["e1","e2"]){const n=S.cur[k];if(!ids.includes(n)&&n!==exclude&&cardByN(n))ids.push(n)}}
  return ids.slice(0,max).map(cardByN)}
async function chooseAlly(g,w,list){
  const al=list||allies(g.n);const st=stage();
  st.innerHTML=`<div class="allypick"><div class="sc-lab">Choose your ally against ${esc(w.n)} (${w.el})</div><div class="allies">${al.map(a=>{const x=who(a),adv=BEATS[x.el]===w.el;return`<button class="ally" data-n="${a.n}"><img src="${esc(L.src(a))}" alt=""><b>${esc(x.n)}</b><span>${hearts(a.n)}</span><em style="--c:${ECOL[x.el]}">${x.el}${adv?" ▲":""}</em></button>`}).join("")}</div><p class="hint2">▲ = element advantage. Stronger bonds give bigger bonuses.</p></div>`;
  if(!RM)st.querySelectorAll(".ally").forEach((b,i)=>b.animate([{opacity:0,transform:"translateY(30px) rotate(-6deg)"},{opacity:1,transform:"none"}],{duration:450,delay:i*110,easing:"cubic-bezier(.2,1.5,.4,1)",fill:"backwards"}));
  return new Promise(res=>st.querySelector(".allies").onclick=e=>{const b=e.target.closest(".ally");if(!b)return;sfx.good();const[x,y]=mid(b);burst(x,y,GOLD,26,8);res(cardByN(+b.dataset.n))});
}
async function finale(C,se){
  const v=cardByN(se.vn)||cards()[0],w=who(v);
  if(C.step===1){await scene({card:v,label:"The Legendary Duel",text:`Seven shards blaze in your hands and the sky splits open. ${w.n}, ${w.t}, descends to claim ${se.art}. “So, you are the one who has been gathering my shards.”`,choices:[{l:"Face them together with your allies",icon:"⚔"}]});C.step=2;C.wins=0;C.round=0;save()}
  while(C.step===2&&C.round<3){
    const al=allies(v.n,8).filter(a=>!(C.used||[]).includes(a.n));const ally=al.length?await chooseAlly(v,w,al):(cardByN(C.e1)||cards()[0]);
    const aw=who(ally),adv=BEATS[aw.el]===w.el?3:0;C.used=[...(C.used||[]),ally.n];
    const ok=await roll(bondOf(ally.n)+adv+(S.streak>=3?1:0)+Math.floor(S.relics.length/4),14,`Round ${C.round+1} · ${aw.n}`);
    C.round++;if(ok)C.wins++;save();
    await scene({card:ok?ally:v,label:`Round ${C.round} of 3 · ${C.wins} won`,text:ok?`${aw.n} unleashes everything. ${w.n} staggers!`:`${w.n} laughs and sweeps ${aw.n} aside.`,choices:[{l:C.round<3?"Next round":"See the outcome",icon:"➜"}]});
  }
  const won=C.wins>=2;
  if(won){S.seasonsWon++;S.season++;S.shards=0;if(!RM){const[x,y]=mid(stage());for(let i=0;i<8;i++)setTimeout(()=>burst(x+(Math.random()-.5)*500,y+(Math.random()-.5)*300,GOLD,50,13),i*140)}L.sfx.win()}
  else S.shards=6;
  C.res.final=won;C.step=5;save();
  await scene({card:won?v:v,label:won?"SEASON COMPLETE":"Defeat… for now",text:won?`${w.n} falls to one knee. “Then the legend is yours.” ${se.art.replace(/^./,c=>c.toUpperCase())} is restored. But as it shines, a new darkness stirs far away… A new season begins tomorrow.`:`${w.n} shatters one of your shards and vanishes into the storm. You still hold six. Tomorrow, you will try again.`,choices:[{l:"End the chapter",icon:"✦"}]});
  endChapter(C);
}
function floatMsg(t){const d=document.createElement("div");d.className="stmsg";d.textContent=t;stage().appendChild(d);setTimeout(()=>d.remove(),2200)}
async function titleCard(C){const st=stage(),se=season();
  st.innerHTML=`<div class="titlecard"><span>Chapter ${C.num}${C.finale?" · Finale":""}</span><h2>${esc(C.title)}</h2><p>Season ${S.season+1}: ${esc(se.art)}</p></div>`;
  L.sfx.whoosh();if(!RM){const[x,y]=mid(st);burst(x,y,GOLD,40,10)}await wait(RM?600:2200)}
function endChapter(C){
  if(!C.done){C.done=true;const d=today();S.streak=S.last&&dayDiff(S.last,d)===1?S.streak+1:(S.last===d?S.streak:1);S.last=d;S.day++;
    S.log.unshift({d,t:C.title,res:C.res});S.log=S.log.slice(0,60);save()}
  const se=season(),R=rng(S.seed+C.d+"hook"),feat=[C.e1,C.e2].map(cardByN).filter(a=>a&&!a.sold);
  stage().innerHTML=`<div class="endcard"><span class="sc-lab">Chapter ${C.num} complete</span><h2>${esc(C.title)}</h2>
    <div class="shards">${Array.from({length:7},(_,i)=>`<i class="${i<S.shards?"on":""}"></i>`).join("")}</div><p>${S.shards}/7 shards of ${esc(se.art)}</p>
    <p class="hook">${esc(fill(pick(R,HOOK),{v:se.v.n,s:S.shards}))}</p>
    <div class="streak">🔥 ${S.streak} day${S.streak===1?"":"s"} in a row${S.streak>=3?" · +1 to every roll!":" · reach 3 for a bonus"}</div>
    <div class="next">Next chapter in <b id="cd">--:--:--</b></div>
    ${feat.length?`<p class="sml">Fell for someone today? They can be yours:</p><div class="picks">${feat.map(a=>`<a href="${esc(L.okLink(a.link)?a.link:L.DA_GALLERY)}"><img src="${esc(L.src(a))}" alt=""><span>${esc(who(a).n)}</span></a>`).join("")}</div>`:""}
    <button class="big" id="toGrim">Open the Grimoire</button></div>`;
  $("toGrim").onclick=()=>grimoire();countdown();hud();
}
let cdT=0;function countdown(){clearInterval(cdT);const f=()=>{const e=$("cd");if(!e){clearInterval(cdT);return}const n=new Date(),m=new Date(n.getFullYear(),n.getMonth(),n.getDate()+1),s=Math.max(0,Math.floor((m-n)/1000));
  e.textContent=`${String(Math.floor(s/3600)).padStart(2,"0")}:${String(Math.floor(s%3600/60)).padStart(2,"0")}:${String(s%60).padStart(2,"0")}`;if(s===0){clearInterval(cdT);start()}};f();cdT=setInterval(f,1000)}
function hud(){const se=season();$("stHud").innerHTML=`<span>🔥 ${S.streak}</span><span class="sh">${Array.from({length:7},(_,i)=>`<i class="${i<S.shards?"on":""}"></i>`).join("")}</span><span>📖 ${Object.keys(S.met).length}</span><span>✦ ${S.relics.length}</span>`;
  $("stSeason").textContent=`Season ${S.season+1} · ${se.art.replace(/^./,c=>c.toUpperCase())}`}

/* ---------- grimoire ---------- */
function grimoire(){
  const all=cards().slice().sort((a,b)=>a.n-b.n),met=all.filter(a=>S.met[a.n]);
  stage().innerHTML=`<div class="grim"><div class="gh"><h2>The Grimoire</h2><p>${met.length}/${all.length} legends met · ${S.seasonsWon} season${S.seasonsWon===1?"":"s"} won</p></div>
   <div class="ggrid">${all.map(a=>{const w=who(a),m=S.met[a.n];return m?`<button class="gc" data-n="${a.n}"><img src="${esc(L.src(a))}" alt=""><b>${esc(w.n)}</b><span>${hearts(a.n)}</span></button>`:`<div class="gc locked"><div>?</div><b>???</b><span>Not met yet</span></div>`}).join("")}</div>
   <h3>Relics</h3><p class="sml">${S.relics.length?S.relics.slice(0,30).map(r=>esc(r.r)).join(" · "):"None yet. Explore to find some!"}</p>
   <div class="trait">Courage ${S.traits.Courage} · Wisdom ${S.traits.Wisdom} · Kindness ${S.traits.Kindness}</div>
   <button class="ghost" id="grBack">Back</button></div>`;
  $("grBack").onclick=()=>start();
  stage().querySelector(".ggrid").onclick=e=>{const b=e.target.closest(".gc[data-n]");if(!b)return;const a=cardByN(+b.dataset.n),w=who(a);sfx.flip();
    stage().innerHTML=`<div class="sc-l">${portrait(a)}</div><div class="sc-r"><div class="sc-lab">${hearts(a.n)} · Bond ${bondOf(a.n)}/5</div><p class="sc-t">${esc(w.n)}, ${esc(w.t)}. A ${w.role==="beast"?"mighty creature":w.role} of ${w.el}. ${bondOf(a.n)>=3?"You share a deep bond.":"Meet them more often to grow your bond."}</p>
      <div class="sc-ch">${a.sold?`<span class="sml">This legend already has an owner.</span>`:`<a class="choice" href="${esc(L.okLink(a.link)?a.link:L.DA_GALLERY)}"><span>🛒</span>Adopt ${esc(w.n)} for ${esc(L.money(a))}</a>`}<button class="choice" id="gb2"><span>‹</span>Back to the Grimoire</button></div></div>`;
    stage().querySelectorAll(".stp").forEach(t=>L.bind(t));$("gb2").onclick=grimoire};
}

/* ---------- start ---------- */
function start(){
  if(!cards().length){stage().innerHTML="<p>No cards yet.</p>";return}
  const d=today();hud();
  if(S.cur&&S.cur.d===d){if(S.cur.done){endChapter(S.cur);return}play();return}
  if(S.cur&&!S.cur.done&&S.cur.d!==d){S.cur=null}
  if(S.last===d&&!S.cur){endChapter({num:S.day,title:(S.log[0]||{}).t||"Today’s chapter",res:{},done:true,d,e1:0,e2:0});return}
  const C=buildChapter();
  stage().innerHTML=`<div class="titlecard intro"><span>${S.day?`Day ${S.day+1}`:"A new legend begins"}</span><h2>${S.day?"A new chapter awaits":"The Legendary Chronicle"}</h2>
    <p>${S.day?`Season ${S.season+1}: ${esc(season().art)} · ${S.shards}/7 shards`:"Every day, a new chapter. Meet the legends of the cards, make your choices, gather 7 shards and face the final duel."}</p>
    <button class="big" id="stGo">${S.day?"Begin today’s chapter":"Begin your legend"}</button>${S.day?`<button class="ghost" id="stGrim">Grimoire</button>`:""}</div>`;
  $("stGo").onclick=()=>{S.cur=C;save();play()};if($("stGrim"))$("stGrim").onclick=grimoire;
}
window.LAStory={show:start,ready:()=>{const d=today();return S.last!==d}};
document.querySelectorAll("[data-story-badge]").forEach(b=>b.hidden=!window.LAStory.ready());
if(location.hash==="#story")start();
}
