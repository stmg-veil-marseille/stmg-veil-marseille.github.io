// Rubrique ETLV : thèmes, activités et labo de prononciation (écoute + répétition contrôlée)
(function(){
const E = window.ETLV;
const AUD = "etlv/audio/";
const IMG=(id,w=900,h=500)=>`https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&q=70&auto=format`;
const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
const store={get(k,d){try{const v=localStorage.getItem("stmgv_"+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem("stmgv_"+k,JSON.stringify(v))}catch(e){}}};
const hero=(title,lead,img,crumb="",extra="")=>`<section class="hero sm"><div class="bgimg" style="background-image:url('${IMG(img,1600,600)}')"></div><div class="wrap">${crumb?`<div class="crumb">${crumb}</div>`:""}<h1>${title}</h1>${lead?`<p class="lead">${lead}</p>`:""}${extra}</div></section>`;
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;

// ---------- lecture audio ----------
let player = null;
function play(id, slow){
  try{ if(player){player.pause()} player = new Audio(AUD+id+".mp3"); player.playbackRate = slow?0.8:1; if("preservesPitch" in player) player.preservesPitch = true; player.play(); }catch(e){}
}

// ---------- comparaison de la phrase dite et de la phrase modèle ----------
const CONTR = {"i'm":"i am","you're":"you are","we're":"we are","they're":"they are","it's":"it is","that's":"that is","don't":"do not","doesn't":"does not","didn't":"did not","can't":"cannot","won't":"will not","isn't":"is not","aren't":"are not","i'd":"i would","i'll":"i will","let's":"let us","there's":"there is","what's":"what is"};
function words(s){
  s = s.toLowerCase().replace(/[’']/g,"'").replace(/-/g," ").replace(/[^a-z0-9' ]+/g," ")
       .replace(/isation/g,"ization").replace(/ise\b/g,"ize").replace(/ised\b/g,"ized").replace(/our\b/g,"or").replace(/centre/g,"center").replace(/programme/g,"program").replace(/\be mail/g,"email");
  return s.split(/\s+/).filter(Boolean).flatMap(w=>(CONTR[w]||w).split(" ")).map(w=>w.replace(/'s$/,"").replace(/'/g,""));
}
function compare(target, said){
  const T = words(target), S0 = words(said), TS = new Set(T), S = [];
  for(let k=0;k<S0.length;k++){ if(k+1<S0.length && !TS.has(S0[k]) && TS.has(S0[k]+S0[k+1])){ S.push(S0[k]+S0[k+1]); k++; } else S.push(S0[k]); }
  const n=T.length, m=S.length, dp=[...Array(n+1)].map(()=>new Array(m+1).fill(0));
  for(let i=n-1;i>=0;i--) for(let j=m-1;j>=0;j--) dp[i][j] = T[i]===S[j] ? dp[i+1][j+1]+1 : Math.max(dp[i+1][j], dp[i][j+1]);
  const ok = new Array(n).fill(false); let i=0,j=0;
  while(i<n && j<m){ if(T[i]===S[j]){ok[i]=true;i++;j++} else if(dp[i+1][j]>=dp[i][j+1]) i++; else j++; }
  return { pct: n?Math.round(100*ok.filter(Boolean).length/n):0, ok, T };
}
function colorize(target, ok){
  // affiche la phrase mot à mot, en vert les mots reconnus, en rouge les autres
  const raw = target.split(/\s+/); let k=0;
  return raw.map(w=>{ const n = words(w).length || 0; const good = n ? ok.slice(k,k+n).every(Boolean) : true; k+=n; return `<span class="${good?"wok":"wko"}">${esc(w)}</span>`; }).join(" ");
}

// ---------- bloc « écoute et répète » ----------
function sayBlock(text, id, extra=""){
  const best = store.get("etlv_"+id, null);
  return `<div class="say" data-id="${id}" data-text="${esc(text)}">
    <div class="say-t">${esc(text)}</div>${extra}
    <div class="row say-b"><button class="btn sm pri" data-play="${id}">🔊 Écouter</button><button class="btn sm light" data-slow="${id}">🐢 Lentement</button><button class="btn sm gold" data-rec="${id}">🎙️ À toi de répéter</button>${best!==null?`<span class="chip best">Meilleur score : ${best} %</span>`:""}</div>
    <div class="say-r"></div></div>`;
}
let activeRec = null;
function listen(block){
  const id = block.dataset.id, text = block.dataset.text, out = block.querySelector(".say-r"), btn = block.querySelector("[data-rec]");
  if(activeRec){ try{activeRec.abort()}catch(e){} activeRec=null; }
  if(!SR) return recordFallback(block);
  const rec = new SR(); activeRec = rec;
  rec.lang = "en-US"; rec.interimResults = false; rec.maxAlternatives = 4; rec.continuous = false;
  btn.disabled = true; btn.textContent = "🔴 Je t'écoute… parle !";
  out.innerHTML = `<div class="fbk wait">Dis la phrase à voix haute, clairement.</div>`;
  let got = false;
  rec.onresult = ev => {
    got = true;
    const alts = [...ev.results[0]].map(a=>a.transcript);
    let best = null; for(const a of alts){ const c = compare(text, a); if(!best || c.pct>best.pct) best = {...c, said:a}; }
    const prev = store.get("etlv_"+id, 0); if(best.pct>prev) store.set("etlv_"+id, best.pct);
    const lvl = best.pct>=90 ? ["ok","🌟 Excellent ! Ta prononciation est très claire."] : best.pct>=70 ? ["mid","👍 Très bien ! Réécoute les mots en rouge et réessaie."] : ["ko","🔁 Pas encore : écoute le modèle lentement, puis répète mot à mot."];
    out.innerHTML = `<div class="fbk ${lvl[0]}"><div class="score">${best.pct} %</div><div><b>${lvl[1]}</b><div class="small mt0">${colorize(text, best.ok)}</div><div class="small mut">La machine a compris : « ${esc(best.said)} »</div></div></div>`;
    const ch = block.querySelector(".best"); const b2 = Math.max(prev,best.pct);
    if(ch) ch.textContent = "Meilleur score : "+b2+" %"; else block.querySelector(".say-b").insertAdjacentHTML("beforeend",`<span class="chip best">Meilleur score : ${b2} %</span>`);
    updateProgress();
  };
  rec.onerror = ev => {
    got = true;
    const msg = ev.error==="not-allowed"||ev.error==="service-not-allowed" ? "Autorise l'accès au micro dans ton navigateur (icône 🔒 ou paramètres), puis réessaie."
      : ev.error==="no-speech" ? "Je n'ai rien entendu. Approche le téléphone de ta bouche et parle un peu plus fort."
      : ev.error==="network" ? "La reconnaissance vocale a besoin d'une connexion internet."
      : "La reconnaissance vocale n'a pas fonctionné ("+ev.error+"). Réessaie.";
    out.innerHTML = `<div class="fbk ko"><b>${msg}</b></div>`;
  };
  rec.onend = () => { btn.disabled = false; btn.textContent = "🎙️ Réessayer"; activeRec = null;
    if(!got) out.innerHTML = `<div class="fbk ko"><b>Je n'ai rien entendu. Réessaie en parlant juste après avoir appuyé.</b></div>`; };
  try{ rec.start(); }catch(e){ btn.disabled=false; btn.textContent="🎙️ À toi de répéter"; }
}
// Navigateur sans reconnaissance vocale (ex. Firefox) : on s'enregistre et on compare à l'oreille
async function recordFallback(block){
  const out = block.querySelector(".say-r"), btn = block.querySelector("[data-rec]"), id = block.dataset.id;
  if(!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder){ out.innerHTML = `<div class="fbk ko"><b>Ton navigateur ne permet pas d'utiliser le micro. Essaie avec Chrome ou Safari.</b></div>`; return; }
  try{
    const stream = await navigator.mediaDevices.getUserMedia({audio:true});
    const mr = new MediaRecorder(stream), chunks=[];
    mr.ondataavailable = e=>chunks.push(e.data);
    mr.onstop = ()=>{ stream.getTracks().forEach(t=>t.stop()); const url = URL.createObjectURL(new Blob(chunks));
      out.innerHTML = `<div class="fbk mid"><div><b>Compare ta voix avec le modèle :</b><div class="row mt0"><button class="btn sm light" data-me>▶ Ma voix</button><button class="btn sm light" data-model>🔊 Le modèle</button></div><div class="small mut">Ton navigateur ne sait pas noter automatiquement : utilise Chrome (Android, ordinateur) ou Safari (iPhone) pour obtenir un score.</div></div></div>`;
      out.querySelector("[data-me]").onclick=()=>new Audio(url).play(); out.querySelector("[data-model]").onclick=()=>play(id);
      btn.disabled=false; btn.textContent="🎙️ Réessayer"; };
    mr.start(); btn.disabled=true; btn.textContent="🔴 J'enregistre (5 s)…";
    out.innerHTML = `<div class="fbk wait">Dis la phrase maintenant.</div>`;
    setTimeout(()=>mr.state!=="inactive"&&mr.stop(), 5000);
  }catch(e){ out.innerHTML = `<div class="fbk ko"><b>Autorise l'accès au micro pour t'enregistrer.</b></div>`; }
}

function updateProgress(){
  document.querySelectorAll("[data-prog]").forEach(el=>{
    const T = E.themes.find(t=>t.id===el.dataset.prog); if(!T) return;
    const n = T.say.filter(s=>store.get("etlv_"+s[1],0)>=80).length;
    el.textContent = `${n}/${T.say.length} phrases réussies`;
  });
}

function bind(){
  document.querySelectorAll("[data-play]").forEach(b=>b.onclick=()=>play(b.dataset.play));
  document.querySelectorAll("[data-slow]").forEach(b=>b.onclick=()=>play(b.dataset.slow,true));
  document.querySelectorAll("[data-rec]").forEach(b=>b.onclick=()=>listen(b.closest(".say")));
  document.querySelectorAll("[data-word]").forEach(b=>b.onclick=()=>play(b.dataset.word));
  document.querySelectorAll("[data-flip]").forEach(b=>b.onclick=()=>b.classList.toggle("on"));
  updateProgress();
  const sv=store.get("etlv_self",{});
  document.querySelectorAll("[data-self]").forEach(c=>{c.checked=!!sv[c.dataset.self];c.onchange=()=>{const v=store.get("etlv_self",{});v[c.dataset.self]=c.checked;store.set("etlv_self",v);selfRes()}});
  selfRes();
}
function selfRes(){const el=document.getElementById("self-res");if(!el)return;const n=document.querySelectorAll("[data-self]:checked").length,t=document.querySelectorAll("[data-self]").length;el.textContent=`${n}/${t} : `+(n>=9?"tu as le profil d'un niveau B2 à l'oral 🎉":n>=6?"tu es en bonne voie vers le B2, continue avec la salle d'entraînement":"commence par le lexique et la boîte à outils, puis les tâches B1");}

// ---------- pages ----------
const MIC_NOTE = `<div class="note teal"><b>🎧 Comment ça marche ?</b>1. Écoute la phrase (en vitesse normale ou lentement). 2. Appuie sur « À toi de répéter » et dis-la à voix haute. 3. Le site compare ce que tu as dit à la phrase modèle : les mots bien prononcés s'affichent en vert, ceux à retravailler en rouge. Vise au moins 80 %.<br><span class="small">Fonctionne avec Chrome (Android, ordinateur) et Safari (iPhone) ; autorise l'accès au micro. La reconnaissance vocale est faite par ton navigateur : ce site n'enregistre pas ta voix. La machine peut se tromper (bruit, accent) : ton professeur reste le meilleur juge ! Les voix des modèles sont des voix de synthèse.</span></div>`;

function etlv(){
  setTimeout(bind,0);
  return hero("ETLV – Management in English","L'enseignement technologique en langue vivante : des thèmes reliés à ton programme de management, du vocabulaire à écouter, des activités et un labo de prononciation pour t'entraîner à parler anglais.","1521737604893-d14cc237f11d",`<a href="#/">Accueil</a> › ETLV`,`<div class="row mt"><a class="btn gold" href="#/etlv" data-anchor="e-themes">Choisir un thème</a><a class="btn ghost" href="#/etlv" data-anchor="e-oral">Préparer l'oral</a></div>`)+
  `<section class="blk"><div class="wrap">
  <div class="grid g2" style="align-items:start"><div class="prose"><h3>C'est quoi, l'ETLV ?</h3><ul>
    <li><b>1 heure par semaine</b> en 1re et en terminale STMG, prise sur l'horaire de langues vivantes, dans ta langue vivante A (ici l'anglais).</li>
    <li>Un cours <b>co-animé</b> par ton professeur d'anglais et ton professeur d'économie-gestion.</li>
    <li>Il s'appuie sur le programme de <b>management</b> en 1re et de <b>management, sciences de gestion et numérique</b> en terminale : tu parles en anglais de ce que tu étudies en cours de gestion.</li>
    <li>Objectif : le <b>niveau B2</b> en fin de terminale. L'ETLV compte dans l'évaluation de ta langue vivante, à l'oral : ton professeur t'en précisera les modalités.</li></ul></div>
  ${MIC_NOTE}</div>
  <h2 class="mt">🎯 Ton parcours vers le niveau B2</h2>
  <div class="grid g4">${E.levels.map((l,i)=>`<div class="card pad lvl lv${i}"><span class="chip">${l[0]}</span><h3 style="font-size:18px;margin:.4em 0 .2em">${esc(l[1])}</h3><p class="small">${esc(l[2])}</p><ul class="small">${l[3].map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>`).join("")}</div>
  <h2 class="mt">🧰 Les outils pour progresser</h2>
  <div class="grid g4">
   <a class="card pad etc" href="#/etlv/lexique"><div class="dimico">📖</div><h3 style="font-size:18px">Lexique d'économie-gestion</h3><p class="small">${E.glossary.reduce((a,g)=>a+g.items.length,0)} mots à écouter, classés par domaine, avec un mode quiz.</p></a>
   <a class="card pad etc" href="#/etlv/outils"><div class="dimico">🔧</div><h3 style="font-size:18px">Boîte à outils B2</h3><p class="small">Les structures qui font passer au B2 : contraste, cause, hypothèse, nuance. À écouter et à répéter.</p></a>
   <a class="card pad etc" href="#/etlv/entrainement"><div class="dimico">🏋️</div><h3 style="font-size:18px">Salle d'entraînement</h3><p class="small">${E.tasks.length} tâches orales de l'A2 au B2, avec chrono, enregistrement de ta voix et grille B2.</p></a>
   <a class="card pad etc" href="#/etlv/debats"><div class="dimico">⚔️</div><h3 style="font-size:18px">Sujets de débat</h3><p class="small">${E.debates.length} sujets tirés au sort, liés au programme et à Marseille, avec 1 minute de préparation.</p></a>
  </div>
  <h2 id="e-themes" class="mt">📚 Les thèmes</h2>
  <div class="grid g3">${E.themes.map(t=>`<a class="card pad etc" href="#/etlv/${t.id}"><div class="dimico">${t.ico}</div><h3 style="font-size:19px;margin:.3em 0 .1em">${esc(t.t)}</h3><div class="small mut">${esc(t.fr)}</div><p class="small">${esc(t.intro)}</p><div class="chips"><span class="chip">${esc(t.prog)}</span><span class="chip ok" data-prog="${t.id}"></span></div></a>`).join("")}</div>
  <h2 class="mt">🗣️ Les phrases clés pour présenter et débattre</h2>
  <div class="grid g2">${E.phrases.map(p=>`<div class="prose"><h3>${esc(p.t)}</h3>${p.items.map(x=>sayBlock(x[0],x[1])).join("")}</div>`).join("")}</div>
  <h2 id="e-oral" class="mt">🎤 Préparer l'oral : questions possibles et réponses modèles</h2>
  <p>Écoute la question, réponds à voix haute avec tes propres mots, puis compare avec la réponse modèle. Tu peux aussi répéter la réponse modèle pour travailler ta prononciation.</p>
  <div class="grid g2">${E.exam.map(x=>`<div class="prose exq"><div class="row" style="align-items:center"><button class="btn sm light" data-play="${x[2]}">🔊</button><b style="font-size:17px">${esc(x[0])}</b></div>${sayBlock(x[1],x[3],"")}</div>`).join("")}</div>
  <div class="grid g2 mt"><div class="note sun" style="margin:0"><b>Réussir l'oral d'ETLV</b>Prépare une présentation de 2 à 3 minutes sur une organisation étudiée en classe (de préférence de la région). Utilise les phrases de signposting, du vocabulaire précis de gestion et donne ton opinion. Ne récite pas : parle avec tes notes.</div>
  <div class="note" style="margin:0"><b>S'entraîner tous les jours, 5 minutes</b>Une phrase le matin, une phrase le soir. Écoute des podcasts courts en anglais, regarde tes séries en version originale avec sous-titres anglais, et lis l'actualité des entreprises en anglais.</div></div>
  <h2 class="mt">✅ Suis-je prêt(e) pour le B2 ? (auto-évaluation)</h2>
  <div class="prose checks2">${E.self.map((x,i)=>`<label><input type="checkbox" data-self="${i}"> ${esc(x)}</label>`).join("")}<p class="small mut" id="self-res"></p></div>
  </div></section>`;
}

function theme(id){
  const t = E.themes.find(x=>x.id===id); if(!t) return etlv();
  setTimeout(bind,0);
  const i = E.themes.indexOf(t), prev = E.themes[i-1], next = E.themes[i+1];
  return hero(`${t.ico} ${esc(t.t)}`,`${esc(t.fr)} · ${esc(t.prog)}`,"1521737604893-d14cc237f11d",`<a href="#/">Accueil</a> › <a href="#/etlv">ETLV</a> › ${esc(t.t)}`)+
  `<section class="blk"><div class="wrap">
  <p class="lead2">${esc(t.intro)}</p>
  <h2>1. 🔤 Key vocabulary</h2><p class="small mut">Clique sur une carte pour entendre le mot et voir sa traduction.</p>
  <div class="grid g4 vocab">${t.vocab.map(v=>`<button class="vcard" data-flip data-word="${v[2]}"><span class="en">🔊 ${esc(v[0])}</span><span class="fr">${esc(v[1])}</span></button>`).join("")}</div>
  <h2 class="mt">2. 🎙️ Listen and repeat <span class="chip ok" data-prog="${t.id}" style="font-size:14px;vertical-align:middle"></span></h2>
  ${MIC_NOTE}
  <div class="grid g2">${t.say.map(s=>`<div class="prose" style="padding:16px 18px">${sayBlock(s[0],s[1])}</div>`).join("")}</div>
  <h2 class="mt">3. 🧩 Activities</h2>
  <div class="grid g2">${t.act.map((a,k)=>`<div class="card pad"><span class="chip">Activity ${k+1}</span><h3 style="font-size:19px">${esc(a[0])}</h3><p>${esc(a[1])}</p></div>`).join("")}</div>
  <div class="row mt" style="justify-content:space-between">${prev?`<a class="btn light" href="#/etlv/${prev.id}">← ${esc(prev.t)}</a>`:`<a class="btn light" href="#/etlv">← Tous les thèmes</a>`}${next?`<a class="btn pri" href="#/etlv/${next.id}">${esc(next.t)} →</a>`:`<a class="btn pri" href="#/etlv">Tous les thèmes</a>`}</div>
  </div></section>`;
}


// ---------- Lexique ----------
function lexique(){
  setTimeout(()=>{bind();lexInit()},0);
  return hero("📖 Business vocabulary","Le lexique d'économie-gestion en anglais : écoute chaque mot, puis teste-toi avec le mode quiz.","1554224154-26032ffc0d07",`<a href="#/">Accueil</a> › <a href="#/etlv">ETLV</a> › Lexique`)+
  `<section class="blk"><div class="wrap">
  <div class="row"><input class="gi" id="lx-q" placeholder="🔎 Chercher un mot (anglais ou français)…" style="max-width:420px"><button class="btn sm gold" id="lx-quiz">🎲 Mode quiz (10 mots)</button></div>
  <div class="row mt" id="lx-dom"><button class="btn sm pri" data-d="ALL">Tous les domaines</button>${E.glossary.map((g,i)=>`<button class="btn sm light" data-d="${i}">${esc(g.t.split(" – ")[0])}</button>`).join("")}</div>
  <div id="lx-zone" class="mt"></div>
  ${E.glossary.map((g,i)=>`<div class="lxg" data-g="${i}"><h2 class="mt">${esc(g.t)}</h2><div class="prose tw"><table class="lx"><tbody>${g.items.map(x=>`<tr data-s="${esc((x[0]+" "+x[1]).toLowerCase())}"><td><button class="btn sm light" data-word="${x[2]}" title="Écouter">🔊</button></td><td><b>${esc(x[0])}</b></td><td>${esc(x[1])}</td></tr>`).join("")}</tbody></table></div></div>`).join("")}
  </div></section>`;
}
function lexInit(){
  const q=document.getElementById("lx-q"); if(!q) return;
  let dom="ALL";
  const apply=()=>{const v=q.value.trim().toLowerCase();document.querySelectorAll(".lxg").forEach(g=>{const okD=dom==="ALL"||g.dataset.g===dom;let n=0;g.querySelectorAll("tr").forEach(r=>{const ok=!v||r.dataset.s.includes(v);r.style.display=ok?"":"none";if(ok)n++});g.style.display=okD&&n?"":"none"})};
  q.oninput=apply;
  document.querySelectorAll("#lx-dom [data-d]").forEach(b=>b.onclick=()=>{dom=b.dataset.d;document.querySelectorAll("#lx-dom [data-d]").forEach(x=>x.className="btn sm "+(x===b?"pri":"light"));apply()});
  document.getElementById("lx-quiz").onclick=()=>{
    const pool=E.glossary.filter((g,i)=>dom==="ALL"||String(i)===dom).flatMap(g=>g.items);
    const items=[...pool].sort(()=>Math.random()-.5).slice(0,10); let k=0,score=0; const z=document.getElementById("lx-zone");
    const show=()=>{ if(k>=items.length){z.innerHTML=`<div class="note teal"><b>Quiz terminé : ${score}/${items.length}</b>${score>=8?"Excellent ! Ton vocabulaire est solide.":score>=5?"Bien ! Révise les mots ratés et recommence.":"Continue à t'entraîner : écoute les mots du domaine puis relance le quiz."}</div>`;return}
      const it=items[k], dir=Math.random()<.5;
      z.innerHTML=`<div class="prose quizlx"><div class="row" style="justify-content:space-between"><b>Mot ${k+1}/${items.length}</b><span class="mut">Score : ${score}</span></div>
       <p class="small mut">${dir?"Comment dit-on en anglais ?":"Que signifie ce mot en français ?"}</p><div class="say-t">${esc(dir?it[1]:it[0])}</div>
       <div class="row"><button class="btn sm pri" id="lq-show">Voir la réponse</button>${dir?"":`<button class="btn sm light" data-word="${it[2]}">🔊 Écouter</button>`}</div><div id="lq-ans"></div></div>`;
      z.querySelectorAll("[data-word]").forEach(b=>b.onclick=()=>play(b.dataset.word));
      document.getElementById("lq-show").onclick=()=>{play(it[2]);document.getElementById("lq-ans").innerHTML=`<div class="fbk mid"><div><b>${esc(it[0])}</b> = ${esc(it[1])}<div class="row mt0"><button class="btn sm pri" id="lq-ok">✔ Je savais</button><button class="btn sm light" id="lq-ko">✘ Je ne savais pas</button></div></div></div>`;
        document.getElementById("lq-ok").onclick=()=>{score++;k++;show()};document.getElementById("lq-ko").onclick=()=>{k++;show()}};
    };
    show(); z.scrollIntoView({behavior:"smooth",block:"center"});
  };
}

// ---------- Boîte à outils B2 ----------
function outils(){
  setTimeout(bind,0);
  return hero("🔧 Boîte à outils B2","Les structures qui font la différence entre le B1 et le B2. Écoute chaque exemple, répète-le, puis réutilise la structure dans tes propres phrases.","1434030216411-0b793f4b4173",`<a href="#/">Accueil</a> › <a href="#/etlv">ETLV</a> › Boîte à outils B2`)+
  `<section class="blk"><div class="wrap">${MIC_NOTE}
  <div class="grid g2">${E.toolbox.map(g=>`<div class="prose"><h3>${esc(g.t)}</h3>${g.items.map(x=>sayBlock(x[1],x[2],`<div class="small"><span class="chip">${esc(x[0])}</span></div>`)).join("")}</div>`).join("")}</div>
  <div class="note sun mt"><b>Défi B2</b>Choisis une organisation étudiée en cours. Écris 6 phrases sur elle, une par catégorie (contraste, cause, hypothèse, nuance, interaction, données), puis dis-les à voix haute sans les lire.</div>
  </div></section>`;
}

// ---------- Salle d'entraînement ----------
const B2GRID=["J'ai tenu le temps sans m'arrêter longtemps","Mon propos était organisé (introduction, étapes, conclusion)","J'ai utilisé du vocabulaire précis de gestion","J'ai utilisé des connecteurs variés","J'ai donné des exemples précis","J'ai nuancé ou fait une hypothèse"];
function entrainement(){
  setTimeout(()=>{bind();trInit()},0);
  return hero("🏋️ Salle d'entraînement à l'oral","Des tâches de production orale de l'A2 au B2 : lis la situation, prépare-toi une minute, lance le chrono, enregistre-toi, réécoute-toi et évalue-toi.","1552664730-d307ca884978",`<a href="#/">Accueil</a> › <a href="#/etlv">ETLV</a> › Entraînement`)+
  `<section class="blk"><div class="wrap">
  <div class="note teal"><b>La méthode</b>1. Lis la situation et les consignes. 2. Prépare-toi 1 minute (quelques mots-clés seulement). 3. Lance l'enregistrement et parle pendant le temps indiqué. 4. Réécoute-toi et coche la grille. 5. Recommence en visant une case de plus. <span class="small">L'enregistrement reste sur ton téléphone : rien n'est envoyé.</span></div>
  <div class="row" id="tr-f"><button class="btn sm pri" data-l="ALL">Tous les niveaux</button>${["A2","B1","B1+","B2"].map(l=>`<button class="btn sm light" data-l="${l}">${l}</button>`).join("")}</div>
  <div class="grid g2 mt">${E.tasks.map((t,i)=>`<div class="card pad task" data-lv="${t.lv}">
    <div class="row" style="justify-content:space-between"><span class="chip lvc">${t.lv}</span><span class="chip">${esc(t.type)} · ${Math.round(t.time/60*10)/10} min</span></div>
    <h3 style="font-size:19px;margin:.5em 0 .2em">${esc(t.t)}</h3><p class="small"><b>Situation :</b> ${esc(t.sit)}</p>
    <ol class="small">${t.do.map(x=>`<li>${esc(x)}</li>`).join("")}</ol>
    <div class="small"><b>Language toolbox :</b> ${t.tool.map(x=>`<span class="chip tl2">${esc(x)}</span>`).join(" ")}</div>
    <div class="row mt"><button class="btn sm gold" data-tr="${i}">🎙️ M'enregistrer (${t.time} s)</button>${t.audio?`<button class="btn sm light" data-play="${t.audio}">🔊 Écouter une réponse modèle</button><button class="btn sm light" data-rev="tmx${i}">📄 Lire la réponse modèle</button>`:""}</div>
    ${t.model?`<div class="ans" id="tmx${i}"><div class="lab">Model answer (${t.lv})</div><p class="small">${esc(t.model)}</p></div>`:""}
    <div class="tr-out" id="tro${i}"></div></div>`).join("")}</div>
  </div></section>`;
}
let trRec=null;
function trInit(){
  document.querySelectorAll("#tr-f [data-l]").forEach(b=>b.onclick=()=>{const l=b.dataset.l;document.querySelectorAll("#tr-f [data-l]").forEach(x=>x.className="btn sm "+(x===b?"pri":"light"));document.querySelectorAll(".task").forEach(c=>c.style.display=(l==="ALL"||c.dataset.lv===l)?"":"none")});
  document.querySelectorAll("[data-rev]").forEach(b=>b.onclick=()=>{const el=document.getElementById(b.dataset.rev);if(el)el.classList.toggle("show")});
  document.querySelectorAll("[data-tr]").forEach(b=>b.onclick=async()=>{
    const i=+b.dataset.tr,t=E.tasks[i],out=document.getElementById("tro"+i);
    if(trRec&&trRec.state!=="inactive"){trRec.stop();return}
    if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder){out.innerHTML=`<div class="fbk ko"><b>Ton navigateur ne permet pas l'enregistrement. Utilise le chrono et parle à voix haute.</b></div>`;return}
    let stream; try{stream=await navigator.mediaDevices.getUserMedia({audio:true})}catch(e){out.innerHTML=`<div class="fbk ko"><b>Autorise l'accès au micro pour t'enregistrer.</b></div>`;return}
    const mr=new MediaRecorder(stream),chunks=[];trRec=mr;let left=t.time;
    mr.ondataavailable=e=>chunks.push(e.data);
    const tm=setInterval(()=>{left--;b.textContent=`⏹ Arrêter (${left} s)`;if(left<=0&&mr.state!=="inactive")mr.stop()},1000);
    mr.onstop=()=>{clearInterval(tm);stream.getTracks().forEach(x=>x.stop());const url=URL.createObjectURL(new Blob(chunks));b.textContent=`🎙️ Recommencer (${t.time} s)`;
      out.innerHTML=`<div class="fbk mid"><div style="width:100%"><b>Réécoute-toi et coche ce que tu as réussi :</b><div class="row mt0"><audio controls src="${url}"></audio></div><div class="grid2c">${B2GRID.map((g,k)=>`<label class="small"><input type="checkbox" data-g="${k}"> ${g}</label>`).join("")}</div><div class="small mut" data-gres></div></div></div>`;
      out.querySelectorAll("[data-g]").forEach(c=>c.onchange=()=>{const n=out.querySelectorAll("[data-g]:checked").length;out.querySelector("[data-gres]").textContent=n>=5?"🌟 Niveau B2 en vue ! Essaie une tâche plus difficile.":n>=3?"👍 Bon niveau B1. Ajoute des connecteurs et une hypothèse pour viser le B2.":"🔁 Recommence en suivant la language toolbox."})};
    mr.start();b.textContent=`⏹ Arrêter (${left} s)`;out.innerHTML=`<div class="fbk wait">🔴 Enregistrement en cours… parle !</div>`;
  });
}

// ---------- Débats ----------
function debats(){
  setTimeout(()=>{bind();dbInit()},0);
  return hero("⚔️ Debate club","Des sujets de débat liés à ton programme de management et à Marseille. Tire un sujet au sort, prépare-toi une minute, puis défends ton point de vue.","1556761175-b413da4baf72",`<a href="#/">Accueil</a> › <a href="#/etlv">ETLV</a> › Débats`)+
  `<section class="blk"><div class="wrap">
  <div class="prose center"><button class="btn gold" id="db-draw">🎲 Tirer un sujet au sort</button><div id="db-zone"></div></div>
  <h2 class="mt">Tous les sujets</h2>
  <div class="grid g2">${E.debates.map(d=>`<div class="card pad row" style="align-items:center;flex-wrap:nowrap"><button class="btn sm light" data-play="${d[1]}">🔊</button><b>${esc(d[0])}</b></div>`).join("")}</div>
  <div class="note sun mt"><b>Comment débattre au niveau B2</b>Annonce ta position, donne deux arguments avec un exemple chacun, reconnais un argument adverse (« I see your point, but… »), puis propose une solution ou un compromis (« provided that… », « it depends on… »). Les expressions sont dans la <a href="#/etlv/outils">boîte à outils B2</a>.</div>
  </div></section>`;
}
function dbInit(){
  const b=document.getElementById("db-draw"); if(!b) return; let tm=null;
  b.onclick=()=>{const d=E.debates[Math.floor(Math.random()*E.debates.length)];clearInterval(tm);let left=60;const z=document.getElementById("db-zone");
    z.innerHTML=`<div class="say-t" style="font-size:22px;margin-top:14px">${esc(d[0])}</div><div class="clock" id="db-c" style="font-family:Fraunces,serif;font-size:56px;color:var(--navy)">1:00</div><p class="small mut">Préparation : note 3 mots-clés. Ensuite, parle 2 minutes !</p>`;
    play(d[1]);tm=setInterval(()=>{left--;const c=document.getElementById("db-c");if(!c){clearInterval(tm);return}c.textContent=left>0?`0:${String(left).padStart(2,"0")}`:"🎤 À toi !";if(left<=0)clearInterval(tm)},1000)};
}

window.PAGES_ETLV = { etlv, theme, lexique, outils, entrainement, debats };
})();
