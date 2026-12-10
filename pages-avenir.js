// Pages : Boussole d'orientation, Parcoursup, Grand Oral
(function(){
const A = window.AVENIR;
const IMG=(id,w=900,h=500)=>`https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&q=70&auto=format`;
const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
const store={get(k,d){try{const v=localStorage.getItem("stmgv_"+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem("stmgv_"+k,JSON.stringify(v))}catch(e){}}};
const hero=(title,lead,img,crumb="",extra="")=>`<section class="hero sm"><div class="bgimg" style="background-image:url('${IMG(img,1600,600)}')"></div><div class="wrap">${crumb?`<div class="crumb">${crumb}</div>`:""}<h1>${title}</h1>${lead?`<p class="lead">${lead}</p>`:""}${extra}</div></section>`;
const $=s=>document.querySelector(s);
const metierNames = () => (window.ORIENT?.metiers||[]).map(m=>m.nom);

// ===================== BOUSSOLE =====================
function boussole(){
 setTimeout(bInit,0);
 return hero("Ma boussole d'orientation","18 questions pour mieux te connaître : ce qui te motive, ta façon d'apprendre, tes envies. À la fin, des domaines qui te ressemblent, des formations et des métiers à explorer… et des questions à te poser.","1523240795612-9a054b0db644",`<a href="#/">Accueil</a> › <a href="#/orientation">Orientation</a> › Boussole`)+
 `<section class="blk"><div class="wrap"><div class="note sun"><b>Ce n'est pas un verdict</b>Aucun test ne peut décider à ta place. La boussole sert à ouvrir des pistes et à préparer une discussion avec ton professeur principal, la psychologue de l'Éducation nationale ou ta famille. Réponds spontanément : il n'y a pas de bonne ou de mauvaise réponse. Tes réponses restent sur ton appareil.</div><div id="bbox"></div></div></section>`;
}
let bState=null;
function bInit(){
 const saved=store.get("boussole",null);
 if(saved && saved.done){bState=saved;return bResult()}
 bState={i:0,sc:{},st:{},done:false}; bDraw();
}
function bDraw(){
 const box=$("#bbox"); if(!box) return;
 const total=A.BQ.length+A.SQ.length, i=bState.i;
 const isStyle=i>=A.BQ.length, Q=isStyle?A.SQ[i-A.BQ.length]:A.BQ[i];
 box.innerHTML=`<div class="prose quiz bous"><div class="row" style="justify-content:space-between"><b>${isStyle?"🧭 Partie 2 – Ta façon d'apprendre":"🔎 Partie 1 – Qui es-tu ?"}</b><span class="mut">Question ${i+1}/${total}</span></div>
 <div class="prog"><i style="width:${i/total*100}%"></i></div><h3 style="border:0">${esc(Q.q)}</h3>
 ${Q.o.map((o,j)=>`<button class="opt" data-j="${j}">${esc(o[0])}</button>`).join("")}
 ${i>0?`<div class="row mt"><button class="btn sm light" id="b-back">← Question précédente</button></div>`:""}</div>`;
 box.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{
  const o=Q.o[+b.dataset.j];
  bState.hist=(bState.hist||[]); bState.hist.push(JSON.stringify({sc:bState.sc,st:bState.st}));
  if(isStyle) bState.st[Q.k]=o[1];
  else for(const [d,v] of Object.entries(o[1])) bState.sc[d]=(bState.sc[d]||0)+v;
  bState.i++;
  if(bState.i>=total){bState.done=true;bState.date=new Date().toLocaleDateString("fr-FR");delete bState.hist;store.set("boussole",bState);bResult();$("#bbox").scrollIntoView({behavior:"smooth"})}
  else bDraw();
 });
 const bb=$("#b-back"); if(bb) bb.onclick=()=>{const h=JSON.parse(bState.hist.pop());bState.sc=h.sc;bState.st=h.st;bState.i--;bDraw()};
}
function bResult(){
 const box=$("#bbox"); if(!box) return;
 // score en % du maximum possible pour chaque domaine
 const max={}; A.BQ.forEach(q=>{const m={};q.o.forEach(o=>{for(const[d,v] of Object.entries(o[1]))m[d]=Math.max(m[d]||0,v)});for(const[d,v] of Object.entries(m))max[d]=(max[d]||0)+v});
 const pct=Object.keys(A.DIMS).map(d=>({d,p:Math.round(100*(bState.sc[d]||0)/(max[d]||1))})).sort((a,b)=>b.p-a.p);
 const top=pct.slice(0,3), st=bState.st, known=metierNames();
 const journal=store.get("boussole_journal",{});
 box.innerHTML=`<div class="prose bous">
  <div class="row" style="justify-content:space-between;align-items:center"><h3 style="margin:0;border:0">🧭 Ton profil${bState.date?` <span class="mut" style="font-size:15px;font-weight:700">(${esc(bState.date)})</span>`:""}</h3><button class="btn sm light" id="b-redo">Refaire la boussole</button></div>
  <div class="bars mt">${pct.map(x=>`<div class="bar"><span>${A.DIMS[x.d].ico} ${A.DIMS[x.d].t}</span><div><i style="width:${x.p}%;background:${A.DIMS[x.d].col}"></i></div><b>${x.p} %</b></div>`).join("")}</div>
 </div>
 <h2 class="mt">Tes trois domaines les plus proches</h2>
 <div class="grid g3">${top.map((x,k)=>{const D=A.DIMS[x.d];return `<div class="card pad dimc" style="border-top:6px solid ${D.col}"><div class="dimico">${D.ico}</div><span class="chip">${k+1}${k?"e":"er"} domaine · ${x.p} %</span><h3 style="font-size:19px">${D.t}</h3><p class="small">${D.txt}</p>
  <h4>Formations à explorer</h4><ul class="small">${D.form.map(f=>`<li><a href="${f[1]}">${esc(f[0])}</a></li>`).join("")}</ul>
  <h4>Métiers</h4><div class="chips">${D.met.map(m=>known.includes(m)?`<a class="chip" href="#/metiers">${esc(m)}</a>`:`<span class="chip">${esc(m)}</span>`).join("")}</div>
  <h4>Questions à te poser</h4><ul class="small">${D.q.map(q=>`<li>${esc(q)}</li>`).join("")}</ul></div>`}).join("")}</div>
 <h2 class="mt">Ta façon d'apprendre et d'étudier</h2>
 <div class="grid g2"><div class="note teal" style="margin:0"><b>🎓 Le type d'études qui te convient</b>${A.STYLE_TXT[st.app]||""}<br><br>${A.DUREE_TXT[st.duree]||""}</div>
 <div class="note" style="margin:0"><b>📍 Où étudier ?</b>${A.MOB_TXT[st.mob]||""}${st.alt==="oui"||st.alt==="peut-être"?"<br><br><b>Alternance :</b> sur Parcoursup, tu peux ajouter jusqu'à 10 vœux en apprentissage en plus de tes 10 vœux. Commence à chercher une entreprise dès l'hiver.":st.alt==="?"?"<br><br><b>L'alternance, c'est quoi ?</b> Un contrat de travail : tu es salarié(e) d'une entreprise et tu suis ta formation à côté. Tes études sont gratuites et tu reçois un salaire.":""}</div></div>
 <h2 class="mt">✍️ Je fais le point sur moi</h2>
 <div class="prose"><p class="mut">Ces notes restent sur ton appareil. Elles t'aideront à rédiger ton projet de formation motivé sur Parcoursup et à préparer le Grand oral.</p>
 ${[["fier","Une expérience dont je suis fier ou fière (stage, job, association, sport, projet de classe) et ce qu'elle dit de moi :"],["aime","Ce que j'aime vraiment faire, même quand personne ne me le demande :"],["eviter","Ce que je ne veux pas dans mon futur travail :"],["questions","Les questions qu'il me reste (à poser à mon professeur principal, à la psychologue de l'Éducation nationale, lors d'une journée portes ouvertes) :"]].map(([k,l])=>`<label class="jl">${l}</label><textarea class="jt" data-jk="${k}" placeholder="Écris ici…">${esc(journal[k]||"")}</textarea>`).join("")}</div>
 <div class="row mt"><a class="btn pri" href="#/parcoursup">🔎 Chercher mes formations sur Parcoursup (tutoriel)</a><a class="btn light" href="#/orientation">Toutes les formations après STMG</a><a class="btn light" href="#/metiers">Fiches métiers</a></div>`;
 $("#b-redo").onclick=()=>{store.set("boussole",null);bState={i:0,sc:{},st:{},done:false};bDraw()};
 box.querySelectorAll(".jt").forEach(t=>t.oninput=()=>{const j=store.get("boussole_journal",{});j[t.dataset.jk]=t.value;store.set("boussole_journal",j)});
}

// ===================== PARCOURSUP =====================
function parcoursup(){
 setTimeout(psInit,0);
 const tracker=store.get("ps_tracker",[]);
 return hero("Parcoursup 2027 : le tutoriel","Le calendrier, comment chercher une formation pas à pas, lire une fiche, construire tes vœux et comprendre les réponses.","1434030216411-0b793f4b4173",`<a href="#/">Accueil</a> › <a href="#/orientation">Orientation</a> › Parcoursup`,`<div class="row mt"><a class="btn gold" href="https://www.parcoursup.gouv.fr" target="_blank" rel="noopener">Ouvrir Parcoursup ↗</a><a class="btn ghost" href="#/boussole">🧭 Faire ma boussole d'orientation</a></div>`)+
 `<section class="blk"><div class="wrap">
 <div class="toc"><a href="#/parcoursup" data-anchor="p-cal">Calendrier</a><a href="#/parcoursup" data-anchor="p-tuto">Chercher une formation</a><a href="#/parcoursup" data-anchor="p-suivi">Mon tableau de suivi</a><a href="#/parcoursup" data-anchor="p-rep">Les réponses</a><a href="#/parcoursup" data-anchor="p-liens">Liens utiles</a><a href="#/projet-motive">✍️ Projet motivé</a></div>
 <h2 id="p-cal">📅 Le calendrier 2026-2027</h2>${psStrip()}
 <div class="tl">${A.PS_CAL.map(c=>`<div class="tli"><div class="tld">${c[0]}</div><div class="tlc"><b>${c[1]}</b><p class="small">${c[2]}</p></div></div>`).join("")}</div>
 <div class="note coral"><b>Les deux dates à ne pas rater</b>Le <b>11 mars 2027</b> pour formuler tes vœux et le <b>1er avril 2027</b> pour compléter ton dossier et confirmer chaque vœu. Note-les dès maintenant dans ton téléphone.</div>
 <h2 id="p-tuto" class="mt">🔎 Chercher une formation pas à pas</h2>
 <div class="grid g2">${A.PS_STEPS.map((s,i)=>`<div class="card pad step"><div class="stn">${i+1}</div><h3 style="font-size:18px">${s[0]} ${s[1]}</h3><p class="small">${s[2]}</p></div>`).join("")}</div>
 <div class="note teal"><b>Exemple : je cherche un BUT GEA près de Marseille</b>Je tape « BUT GEA » → je filtre sur « Provence-Alpes-Côte d'Azur » → je compare l'IUT d'Aix-Marseille (sites d'Aix et de Marseille) et l'IUT de Toulon → dans chaque fiche, je regarde le parcours proposé, le nombre de places, la part de bacheliers technologiques admis et la date des portes ouvertes → je mets les fiches en favoris. Au BUT, une partie des places est réservée aux bacheliers technologiques : c'est un vrai atout pour toi.</div>
 <div class="grid g2 mt">
  <div class="prose"><h3>Construire une bonne liste de vœux</h3><ul>
   <li><b>Diversifie</b> : mélange des formations très demandées et d'autres plus accessibles, plusieurs établissements pour une même formation.</li>
   <li><b>Sois cohérent(e)</b> sans tout mettre dans le même panier : BUT + BTS + une licence, par exemple.</li>
   <li><b>Pas de classement</b> : tes vœux ne sont pas classés au départ, les formations ne voient pas tes autres choix.</li>
   <li><b>Pense à l'apprentissage</b> : jusqu'à 10 vœux supplémentaires.</li>
   <li><b>Ne mets pas de vœu « pour faire plaisir »</b> : uniquement des formations où tu irais vraiment.</li></ul></div>
  <div class="prose"><h3>Le projet de formation motivé</h3><p class="small">Demandé <b>uniquement par les formations qui en ont besoin</b> (regarde chaque fiche) : 1 500 caractères au maximum, soit 10 à 15 lignes. Une structure simple :</p><ol class="small">
   <li><b>Pourquoi cette formation ?</b> Ce qui t'attire précisément (un cours, un parcours, l'alternance, un débouché).</li>
   <li><b>Pourquoi toi ?</b> Ce que la série STMG t'a apporté (ton enseignement spécifique, un projet, une étude), tes qualités avec un exemple.</li>
   <li><b>Comment t'es-tu renseigné(e) ?</b> Portes ouvertes, échange avec des étudiants, immersion, salon.</li>
   <li><b>Et après ?</b> Le métier ou la poursuite d'études que tu vises.</li></ol>
   <p class="small mut">Astuce : rédige d'abord dans un document, fais-le relire par un professeur, puis colle-le dans Parcoursup. Les notes de ta boussole d'orientation peuvent t'aider.</p><a class="btn sm gold" href="#/projet-motive">✍️ Méthode, exemples et assistant de rédaction</a><p class="small mut">La rubrique obligatoire « Autres projets » : <a href="#/projet-motive/autres">ce qu'il faut répondre</a>.</p></div>
 </div>
 <h2 id="p-suivi" class="mt">📋 Mon tableau de suivi</h2>
 <p class="mut">Note ici les formations qui t'intéressent. Le tableau reste enregistré sur ton appareil.</p>
 <div class="prose tw"><table class="pst"><thead><tr><th>Formation et établissement</th><th>Ville</th><th>Portes ouvertes</th><th>Ce qui me plaît</th><th>Mes doutes</th><th>Statut</th><th></th></tr></thead><tbody id="ps-rows"></tbody></table>
 <div class="row mt"><button class="btn sm pri" id="ps-add">+ Ajouter une formation</button><button class="btn sm light" id="ps-print">🖨️ Imprimer</button></div></div>
 <h2 id="p-rep" class="mt">📬 Comprendre les réponses (à partir du 1er juin 2027)</h2>
 <div class="grid g4">${A.PS_REP.map(r=>`<div class="card pad"><span class="chip">${r[0]}</span><p class="small mt">${r[1]}</p></div>`).join("")}</div>
 <div class="note"><b>Les règles d'or de la phase d'admission</b>Réponds à chaque proposition avant la date limite affichée, sinon elle est perdue. Tu ne peux garder qu'une seule proposition acceptée à la fois, mais tu peux la garder tout en restant en attente sur d'autres vœux. Du 4 au 7 juin 2027, tu classes tes vœux encore en attente. Regarde ton dossier tous les jours et active les notifications de l'application Parcoursup.</div>
 <h2 id="p-liens" class="mt">🔗 Liens utiles</h2>
 <div class="grid g3">${A.PS_LINKS.map(l=>`<a class="card pad" href="${l[1]}" target="_blank" rel="noopener"><h3 style="font-size:18px">${esc(l[0])} ↗</h3><p class="small">${esc(l[2])}</p></a>`).join("")}</div>
 <p class="small mut mt">Dates vérifiées sur le calendrier officiel Parcoursup 2026-2027 publié par le ministère (décembre 2026). En cas de doute, c'est toujours le site Parcoursup qui fait foi.</p>
 </div></section>`;
}
function psInit(){
 const tb=$("#ps-rows"); if(!tb) return;
 const ST=["À explorer","Favori","Vœu formulé","Vœu confirmé"];
 const draw=()=>{const rows=store.get("ps_tracker",[]);
  if(!rows.length) rows.push({});
  tb.innerHTML=rows.map((r,i)=>`<tr>${["f","v","jpo","plus","moins"].map(k=>`<td><input data-i="${i}" data-k="${k}" value="${esc(r[k]||"")}"></td>`).join("")}<td><select data-i="${i}" data-k="s">${ST.map(s=>`<option ${r.s===s?"selected":""}>${s}</option>`).join("")}</select></td><td><button class="btn sm light" data-del="${i}" title="Supprimer">✕</button></td></tr>`).join("");
  tb.querySelectorAll("input,select").forEach(e=>e.oninput=e.onchange=()=>{const rs=store.get("ps_tracker",[]);while(rs.length<=+e.dataset.i)rs.push({});rs[+e.dataset.i][e.dataset.k]=e.value;store.set("ps_tracker",rs)});
  tb.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{const rs=store.get("ps_tracker",[]);rs.splice(+b.dataset.del,1);store.set("ps_tracker",rs);draw()});
 };
 draw();
 $("#ps-add").onclick=()=>{const rs=store.get("ps_tracker",[]);if(!rs.length)rs.push({});rs.push({});store.set("ps_tracker",rs);draw()};
 $("#ps-print").onclick=()=>window.print();
}

// ===================== GRAND ORAL =====================
function grandOral(){
 setTimeout(goInit,0);
 const E=A.GO_EXAMPLE;
 return hero("Le Grand oral en STMG","Les règles du jeu 2027, la méthode minute par minute, un chrono d'entraînement et des pistes de questions de management, sciences de gestion et numérique ancrées dans des organisations de la région marseillaise.","1557804506-669a67965ba0",`<a href="#/">Accueil</a> › Grand oral`,`<div class="row mt"><a class="btn gold" href="#/grand-oral" data-anchor="g-chrono">⏱️ M'entraîner avec le chrono</a><a class="btn ghost" href="#/grand-oral" data-anchor="g-idees">💡 Pistes de questions à Marseille</a></div>`)+
 `<section class="blk"><div class="wrap">
 <div class="toc"><a href="#/grand-oral" data-anchor="g-regles">Les règles</a><a href="#/grand-oral" data-anchor="g-deroule">Le déroulé</a><a href="#/grand-oral" data-anchor="g-question">Construire sa question</a><a href="#/grand-oral" data-anchor="g-plan">Les 10 minutes</a><a href="#/grand-oral" data-anchor="g-jury">L'échange</a><a href="#/grand-oral" data-anchor="g-grille">La grille</a><a href="#/grand-oral" data-anchor="g-idees">Pistes à Marseille</a><a href="#/grand-oral" data-anchor="g-exemple">Un exemple complet</a><a href="#/grand-oral" data-anchor="g-chrono">Chrono</a><a href="#/grand-oral" data-anchor="g-planning">Planning</a></div>
 <h2 id="g-regles">📜 Les règles du jeu (session 2027)</h2>
 <div class="grid g4">${A.GO_RULES.map(r=>`<div class="card pad"><div class="dimico">${r[0]}</div><h3 style="font-size:17px">${r[1]}</h3><p class="small">${r[2]}</p></div>`).join("")}</div>
 <div class="note sun"><b>Ce qui change en 2027</b>Le coefficient passe de 14 à 12 en voie technologique. Le format reste le même : 20 minutes de préparation, 10 minutes d'exposé, 10 minutes d'échange. Ta feuille avec tes deux questions, signée par tes professeurs et le chef d'établissement, est indispensable le jour de l'épreuve.</div>

 <h2 id="g-deroule" class="mt">⏳ Le déroulé le jour J</h2>
 <div class="steps3"><div class="s3" style="background:#e9ecfb"><b>20 min</b><span>Préparation</span><p class="small">Le jury a choisi l'une de tes deux questions. Tu prépares ton plan, tes mots-clés et éventuellement un schéma sur la feuille fournie.</p></div><div class="s3" style="background:#fff6e0"><b>10 min</b><span>Exposé debout</span><p class="small">Tu présentes ta question, pourquoi tu l'as choisie, et tu y réponds. Le jury ne t'interrompt pas.</p></div><div class="s3" style="background:#e3f4f2"><b>10 min</b><span>Échange</span><p class="small">Le jury te pose des questions pour préciser, approfondir, élargir. Il peut porter sur tout le programme de la spécialité.</p></div></div>

 <h2 id="g-question" class="mt">🎯 Construire une bonne question</h2>
 <div class="grid g2"><div class="prose"><h3>Les 5 critères d'une bonne question</h3><ol>
  <li><b>Elle est ouverte</b> : on ne peut pas répondre par « oui » ou « non » sans argumenter (« Comment… ? », « Dans quelle mesure… ? », « … est-il… ? » avec un vrai débat).</li>
  <li><b>Elle s'appuie sur le programme</b> de MSGN : une ou plusieurs notions précises (performance, RSE, système d'information, fidélisation…).</li>
  <li><b>Elle est liée à ton enseignement spécifique</b> (GF, RHC, mercatique ou SIG) et à l'étude ou au projet mené dans l'année.</li>
  <li><b>Elle porte sur une organisation réelle</b> que tu peux documenter : idéalement proche de toi, à Marseille ou dans la région.</li>
  <li><b>Elle a un enjeu actuel</b> : numérique, environnement, emploi, territoire… Le jury doit avoir envie d'entendre ta réponse.</li></ol></div>
 <div class="prose"><h3>Avant / après : de la question plate à la vraie problématique</h3>
  <div class="ba"><span class="bad">Évidente</span> Le numérique aide-t-il le port de Marseille-Fos ?<br><span class="good">Problématique</span> La numérisation du port de Marseille-Fos renforce-t-elle sa compétitivité ou le rend-elle plus vulnérable ?</div>
  <div class="ba"><span class="bad">Descriptive</span> Comment l'OM fidélise-t-il ses supporters ?<br><span class="good">Problématique</span> Un club de football peut-il être à la fois une entreprise rentable et une institution populaire au service de son territoire ?</div>
  <div class="ba"><span class="bad">Réponse attendue</span> L'environnement est-il important pour CMA CGM ?<br><span class="good">Problématique</span> Un armateur peut-il investir massivement dans la décarbonation sans perdre sa compétitivité face à des concurrents moins exigeants ?</div>
  <div class="ba"><span class="bad">Trop large</span> Le télétravail dans les entreprises.<br><span class="good">Problématique</span> Le télétravail améliore-t-il vraiment la performance d'une organisation, ou seulement le bien-être de ses salariés ?</div></div></div>
 <div class="prose mt"><h3>🎯 6 techniques pour une problématique dont la réponse n'est pas évidente</h3><div class="grid g3 techs">
  <div><b>1. Opposer deux objectifs</b><p class="small">« … peut-il concilier A et B ? » — rentabilité et mission sociale, croissance et environnement, qualité et prix bas.</p></div>
  <div><b>2. Montrer un paradoxe</b><p class="small">« … renforce-t-il X ou crée-t-il un nouveau risque ? » — le même outil a des effets opposés.</p></div>
  <div><b>3. Poser un dilemme de décideur</b><p class="small">« Faut-il… au risque de… ? » — augmenter ses prix au risque de perdre des clients.</p></div>
  <div><b>4. Interroger les conditions</b><p class="small">« À quelles conditions… ? » — oblige à chercher ce qui fait réussir ou échouer une décision.</p></div>
  <div><b>5. Questionner une idée reçue</b><p class="small">« … est-il vraiment… ? » — la gratuité des transports, l'IA qui supprime les emplois.</p></div>
  <div><b>6. Croiser les parties prenantes</b><p class="small">« … au bénéfice de qui ? » — salariés, clients, habitants, actionnaires n'ont pas les mêmes intérêts.</p></div></div>
  <p class="small mut">Le test : si tu peux répondre en une phrase sans hésiter, ce n'est pas encore une problématique. Une bonne problématique te pousse à dire « oui, mais… » ou « cela dépend de… ».</p></div>
 <div class="prose mt"><h3>🛠️ Mon atelier de question</h3><p class="small mut">Remplis les cases : ta question se construit automatiquement. Tes réponses sont enregistrées sur ton appareil.</p>
  <div class="grid g3"><div><label class="jl">Organisation choisie</label><input class="gi" id="ga-org" placeholder="ex. la RTM"></div><div><label class="jl">Notion du programme</label><input class="gi" id="ga-not" placeholder="ex. la performance"></div><div><label class="jl">Enjeu ou débat</label><input class="gi" id="ga-enj" placeholder="ex. service public et rentabilité"></div></div>
  <div class="note" id="ga-out" style="margin-bottom:0"></div>
  <div class="checks mt">${["Ma question est ouverte (elle appelle un débat)","Je peux citer au moins 3 notions du programme de MSGN","Elle est liée à mon enseignement spécifique","J'ai au moins 3 sources fiables et récentes","Je peux donner des exemples chiffrés ou précis","Je sais expliquer pourquoi je l'ai choisie (lien avec mon orientation)"].map((c,i)=>`<label><input type="checkbox" data-ck="${i}"> ${c}</label>`).join("")}</div></div>

 <h2 id="g-plan" class="mt">🗣️ Réussir tes 10 minutes</h2>
 <div class="tl">${A.GO_PLAN.map(p=>`<div class="tli"><div class="tld">${p[0]}</div><div class="tlc"><b>${p[1]}</b><p class="small">${p[2]}</p></div></div>`).join("")}</div>
 <div class="grid g2 mt"><div class="note teal" style="margin:0"><b>Pendant les 20 minutes de préparation</b>N'écris pas ton texte ! Note : ton accroche, la définition des mots-clés, ton plan avec 2 ou 3 mots par argument, tes exemples et un schéma simple (le jury peut le regarder). Garde 2 minutes pour relire ton plan à voix basse.</div>
 <div class="note sun" style="margin:0"><b>À l'oral</b>Parle plus lentement que d'habitude, regarde les deux membres du jury, utilise des mots de liaison (« d'abord », « cependant », « c'est pourquoi »). Annonce clairement ton plan et ta réponse finale.</div></div>

 <h2 id="g-jury" class="mt">💬 L'échange avec le jury</h2>
 <div class="grid g2"><div class="prose"><h3>Questions fréquentes du jury</h3><ul class="small">${A.GO_JURY.map(q=>`<li>${esc(q)}</li>`).join("")}</ul></div>
 <div class="prose"><h3>Comment bien répondre</h3><ul class="small">
  <li><b>Écoute la question jusqu'au bout</b>, prends 2 secondes pour réfléchir.</li>
  <li><b>Reformule</b> si besoin : « Si je comprends bien, vous me demandez si… »</li>
  <li><b>Réponds directement</b>, puis justifie avec une notion et un exemple.</li>
  <li><b>Tu ne sais pas ?</b> Dis-le honnêtement et propose une piste : « Je n'ai pas étudié ce point, mais je pense que… parce que… »</li>
  <li><b>Le jury te contredit ?</b> C'est un test : garde ton calme, nuance ou défends ton point de vue avec des arguments.</li></ul>
  <button class="btn sm pri mt" id="g-rand">🎲 Tirer une question du jury au hasard</button><div class="note" id="g-randq" style="display:none"></div></div></div>

 <h2 id="g-grille" class="mt">📊 La grille d'évaluation, critère par critère</h2>
 <div class="prose tw"><table class="gt"><thead><tr><th>Critère</th><th>Ce que le jury attend</th><th>À éviter</th></tr></thead><tbody>${A.GO_GRID.map(g=>`<tr><td><b>${g[0]}</b></td><td>${g[1]}</td><td>${g[2]}</td></tr>`).join("")}</tbody></table>
 <p class="small mut">D'après la grille indicative officielle : le jury apprécie un niveau global de maîtrise sur ces cinq critères et attribue une note unique sur 20.</p></div>

 <h2 id="g-idees" class="mt">💡 ${A.GO_IDEAS.length} pistes de problématiques ancrées dans la région marseillaise</h2>
 <p>Chaque piste repose sur une <b>tension réelle</b> : la réponse n'est pas évidente, c'est ce qui rend ton oral intéressant. Ce sont des points de départ : adapte-les avec tes professeurs, cherche des informations récentes et vérifie chaque chiffre que tu cites.</p>
 <div class="row" id="g-filter"><b class="small" style="align-self:center">Enseignement :</b><button class="btn sm pri" data-f="ALL">Tous</button><button class="btn sm light" data-f="GF">Gestion et finance</button><button class="btn sm light" data-f="RHC">RH et communication</button><button class="btn sm light" data-f="MER">Mercatique</button><button class="btn sm light" data-f="SIG">Systèmes d'information</button></div>
 <div class="row mt" id="g-filter2"><b class="small" style="align-self:center">Organisation :</b><button class="btn sm pri" data-t="ALL">Toutes</button><button class="btn sm light" data-t="E">Entreprises</button><button class="btn sm light" data-t="P">Organisations publiques</button><button class="btn sm light" data-t="S">Associations et ESS</button></div>
 <div class="grid g2 mt" id="g-ideas">${A.GO_IDEAS.map((x,i)=>`<div class="card pad idea" data-es="${x.es.join(" ")}" data-ty="${x.ty||""}"><div class="row" style="justify-content:space-between;align-items:flex-start"><div><span class="dimico" style="font-size:26px">${x.ico}</span> <b>${esc(x.org)}</b><div class="small mut">${{E:"Entreprise",P:"Organisation publique",S:"Association / ESS"}[x.ty]||esc(x.type||"")}</div></div><div class="chips">${x.es.map(e=>`<span class="chip">${{GF:"GF",RHC:"RHC",MER:"Mercatique",SIG:"SIG",COM:"Tronc commun"}[e]}</span>`).join("")}</div></div>
  <h3 style="font-size:18px;margin-top:10px">« ${esc(x.q)} »</h3>
  ${x.tension?`<p class="small tens">⚖️ <b>La tension :</b> ${esc(x.tension)}</p>`:""}
  <p class="small"><b>Notions mobilisables :</b> ${esc(x.notions)}</p>
  <button class="btn sm light" data-rev="gi${i}">Voir les pistes d'argumentation</button>
  <div class="ans" id="gi${i}"><div class="lab">Pistes (à approfondir et à sourcer)</div><ul class="small axes">${x.axes.map((a,k)=>`<li class="ax${k}">${esc(a)}</li>`).join("")}</ul><p class="small"><b>Où chercher :</b> ${esc(x.sources)}</p></div></div>`).join("")}</div>
 <p class="small mut" id="g-count"></p>

 <h2 id="g-exemple" class="mt">📝 Un exemple complet</h2>
 <div class="prose"><span class="chip">Enseignement spécifique : ${esc(E.es)}</span><h3 style="margin-top:12px">« ${esc(E.q)} »</h3>
  <h4>Introduction (environ 1 min 30)</h4><p><i>${esc(E.intro)}</i></p><p class="small">Annonce du plan : « Je montrerai d'abord que le numérique est un levier de compétitivité, puis qu'il crée de nouvelles vulnérabilités. »</p>
  ${E.plan.map(p=>`<h4>${esc(p[0])}</h4><ul>${p[1].map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`).join("")}
  <h4>Conclusion</h4><p><i>${esc(E.conclu)}</i></p>
  <h4>Questions probables du jury</h4><ul class="small">${E.jury.map(q=>`<li>${esc(q)}</li>`).join("")}</ul>
  <p class="small mut">Avant de reprendre cet exemple, mets à jour les informations sur le port (rapport d'activité, presse récente) et ajoute des chiffres précis et sourcés.</p></div>

 <h2 id="g-chrono" class="mt">⏱️ Chrono d'entraînement</h2>
 <div class="prose chrono"><div class="row" style="justify-content:center;gap:10px;flex-wrap:wrap">${[["prep","Préparation 20 min",1200],["expo","Exposé 10 min",600],["echange","Échange 10 min",600]].map(c=>`<button class="btn light" data-ph="${c[0]}" data-s="${c[2]}">${c[1]}</button>`).join("")}</div>
  <div class="clock" id="g-clock">20:00</div><div class="center mut" id="g-phase">Choisis une phase, puis lance le chrono.</div>
  <div class="row" style="justify-content:center;margin-top:12px"><button class="btn pri" id="g-start">▶ Démarrer</button><button class="btn light" id="g-reset">↺ Remettre à zéro</button></div>
  <p class="small mut center mt">Conseil : enregistre-toi avec ton téléphone pendant l'exposé, puis réécoute-toi. Pendant l'échange, demande à quelqu'un de tirer des questions au hasard avec le bouton plus haut.</p></div>

 <h2 id="g-planning" class="mt">🗓️ Mon planning de préparation</h2>
 <div class="tl">${A.GO_PLANNING.map(p=>`<div class="tli"><div class="tld">${p[0]}</div><div class="tlc"><p class="small" style="margin:0">${p[1]}</p></div></div>`).join("")}</div>
 <h2 class="mt">✅ ❌ Les bons réflexes</h2>
 <div class="grid g2">${A.GO_TIPS.map(t=>`<div class="card pad tip"><span>${t[0]}</span> ${esc(t[1])}</div>`).join("")}</div>
 <h2 class="mt">🔗 Pour aller plus loin</h2>
 <div class="grid g3">${A.GO_LINKS.map(l=>`<a class="card pad" href="${l[1]}" target="_blank" rel="noopener"><h3 style="font-size:17px">${esc(l[0])} ↗</h3></a>`).join("")}</div>
 <p class="small mut mt">Règles vérifiées en décembre 2026 (note de service du Grand oral du baccalauréat technologique, BO spécial n° 4 du 17 septembre 2026, et FAQ éduscol). Tes professeurs te donneront les consignes précises de ton lycée.</p>
 </div></section>`;
}
let gTimer=null,gLeft=1200,gPhase="prep";
function goInit(){
 const fmt=s=>`${String(Math.floor(s/60)).padStart(2,"0")}:${String(s%60).padStart(2,"0")}`;
 const clock=$("#g-clock"); if(!clock) return;
 const PH={prep:"Préparation : plan, mots-clés, schéma. Ne rédige pas tout !",expo:"Exposé debout : accroche, question, plan, deux parties, conclusion.",echange:"Échange : écoute, reformule, réponds, justifie."};
 const show=()=>{clock.textContent=fmt(gLeft);clock.classList.toggle("low",gLeft<=60&&!!gTimer)};
 document.querySelectorAll("[data-ph]").forEach(b=>b.onclick=()=>{clearInterval(gTimer);gTimer=null;gPhase=b.dataset.ph;gLeft=+b.dataset.s;$("#g-phase").textContent=PH[gPhase];$("#g-start").textContent="▶ Démarrer";document.querySelectorAll("[data-ph]").forEach(x=>x.className="btn "+(x===b?"pri":"light"));show()});
 $("#g-start").onclick=()=>{if(gTimer){clearInterval(gTimer);gTimer=null;$("#g-start").textContent="▶ Reprendre";return}
  $("#g-start").textContent="⏸ Pause";gTimer=setInterval(()=>{gLeft--;show();if(gLeft<=0){clearInterval(gTimer);gTimer=null;$("#g-start").textContent="▶ Démarrer";$("#g-phase").textContent="⏰ Temps écoulé !";try{navigator.vibrate&&navigator.vibrate(400)}catch(e){}}},1000)};
 $("#g-reset").onclick=()=>{clearInterval(gTimer);gTimer=null;gLeft={prep:1200,expo:600,echange:600}[gPhase];$("#g-start").textContent="▶ Démarrer";show()};
 show();
 // tirage de questions du jury
 $("#g-rand").onclick=()=>{const q=A.GO_JURY[Math.floor(Math.random()*A.GO_JURY.length)];const d=$("#g-randq");d.style.display="block";d.textContent="🎤 "+q};
 // filtres
 let fES="ALL",fTY="ALL";
 const applyF=()=>{let n=0;document.querySelectorAll("#g-ideas .idea").forEach(c=>{const ok=(fES==="ALL"||c.dataset.es.split(" ").includes(fES))&&(fTY==="ALL"||c.dataset.ty===fTY);c.style.display=ok?"":"none";if(ok)n++});const gc=$("#g-count");if(gc)gc.textContent=n+" piste"+(n>1?"s":"")+" affichée"+(n>1?"s":"")};
 document.querySelectorAll("#g-filter [data-f]").forEach(b=>b.onclick=()=>{fES=b.dataset.f;document.querySelectorAll("#g-filter [data-f]").forEach(x=>x.className="btn sm "+(x===b?"pri":"light"));applyF()});
 document.querySelectorAll("#g-filter2 [data-t]").forEach(b=>b.onclick=()=>{fTY=b.dataset.t;document.querySelectorAll("#g-filter2 [data-t]").forEach(x=>x.className="btn sm "+(x===b?"pri":"light"));applyF()});
 applyF();
 // atelier de question
 const sv=store.get("go_atelier",{});
 const ids=["org","not","enj"]; ids.forEach(k=>{const e=$("#ga-"+k);e.value=sv[k]||"";e.oninput=()=>{const s=store.get("go_atelier",{});s[k]=e.value;store.set("go_atelier",s);gen()}});
 document.querySelectorAll("[data-ck]").forEach(c=>{c.checked=!!(sv.ck||{})[c.dataset.ck];c.onchange=()=>{const s=store.get("go_atelier",{});s.ck=s.ck||{};s.ck[c.dataset.ck]=c.checked;store.set("go_atelier",s)}});
 function gen(){const o=$("#ga-org").value.trim(),n=$("#ga-not").value.trim(),e=$("#ga-enj").value.trim(),out=$("#ga-out");
  if(!o||!n){out.innerHTML="<b>Ta question</b>Indique au moins une organisation et une notion du programme.";return}
  const N=n.charAt(0).toLowerCase()+n.slice(1),O=o;
  const Nc=N.charAt(0).toUpperCase()+N.slice(1);
  out.innerHTML=`<b>Quelques formulations possibles (à retravailler avec ton professeur)</b><ul class="small" style="margin:0">
   <li>Dans quelle mesure ${esc(N)} est un enjeu pour ${esc(O)}${e?` face à ${esc(e)}`:""} ?</li>
   <li>Comment améliorer ${esc(N)} chez ${esc(O)}${e?` en tenant compte de ${esc(e)}`:""} ?</li>
   <li>${esc(Nc)} : une priorité pour ${esc(O)}${e?` malgré ${esc(e)}`:""} ?</li></ul>`}
 gen();
}

function psStrip(){
 const D=[["17 déc.","Ouverture du site",Date.UTC(2026,11,16,23,0)],["18 janv.","Inscription et vœux",Date.UTC(2027,0,17,23,0)],["11 mars","Fin des vœux",Date.UTC(2027,2,11,22,59)],["1er avril","Confirmation",Date.UTC(2027,3,1,21,59)],["1er juin","Premières réponses",Date.UTC(2027,4,31,22,0)],["4-7 juin","Classement des vœux en attente",Date.UTC(2027,5,3,22,0)],["10 juin","Phase complémentaire",Date.UTC(2027,5,9,22,0)],["10 juillet","Fin de la phase principale",Date.UTC(2027,6,9,22,0)]];
 const now=Date.now(), nx=D.findIndex(d=>d[2]>now);
 return `<div class="psstrip">${D.map((d,i)=>`<div class="pss ${i<nx||nx<0?"past":i===nx?"next":""}"><b>${d[0]}</b><span>${d[1]}</span>${i===nx?`<em>dans ${Math.ceil((d[2]-now)/86400000)} j</em>`:""}</div>`).join("")}</div>`;
}
window.PAGES_AV={boussole,parcoursup,grandOral,psStrip};
})();
