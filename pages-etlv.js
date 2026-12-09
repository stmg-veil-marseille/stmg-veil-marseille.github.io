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
}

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
  <h2 id="e-themes" class="mt">📚 Les thèmes</h2>
  <div class="grid g3">${E.themes.map(t=>`<a class="card pad etc" href="#/etlv/${t.id}"><div class="dimico">${t.ico}</div><h3 style="font-size:19px;margin:.3em 0 .1em">${esc(t.t)}</h3><div class="small mut">${esc(t.fr)}</div><p class="small">${esc(t.intro)}</p><div class="chips"><span class="chip">${esc(t.prog)}</span><span class="chip ok" data-prog="${t.id}"></span></div></a>`).join("")}</div>
  <h2 class="mt">🗣️ Les phrases clés pour présenter et débattre</h2>
  <div class="grid g2">${E.phrases.map(p=>`<div class="prose"><h3>${esc(p.t)}</h3>${p.items.map(x=>sayBlock(x[0],x[1])).join("")}</div>`).join("")}</div>
  <h2 id="e-oral" class="mt">🎤 Préparer l'oral : questions possibles et réponses modèles</h2>
  <p>Écoute la question, réponds à voix haute avec tes propres mots, puis compare avec la réponse modèle. Tu peux aussi répéter la réponse modèle pour travailler ta prononciation.</p>
  <div class="grid g2">${E.exam.map(x=>`<div class="prose exq"><div class="row" style="align-items:center"><button class="btn sm light" data-play="${x[2]}">🔊</button><b style="font-size:17px">${esc(x[0])}</b></div>${sayBlock(x[1],x[3],"")}</div>`).join("")}</div>
  <div class="grid g2 mt"><div class="note sun" style="margin:0"><b>Réussir l'oral d'ETLV</b>Prépare une présentation de 2 à 3 minutes sur une organisation étudiée en classe (de préférence de la région). Utilise les phrases de signposting, du vocabulaire précis de gestion et donne ton opinion. Ne récite pas : parle avec tes notes.</div>
  <div class="note" style="margin:0"><b>S'entraîner tous les jours, 5 minutes</b>Une phrase le matin, une phrase le soir. Écoute des podcasts courts en anglais, regarde tes séries en version originale avec sous-titres anglais, et lis l'actualité des entreprises en anglais.</div></div>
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

window.PAGES_ETLV = { etlv, theme };
})();
