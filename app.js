(function(){
const $=s=>document.querySelector(s), app=()=>$("#app");
const IMG=(id,w=900,h=500)=>`https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&q=70&auto=format`;
const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
const store={get(k,d){try{const v=localStorage.getItem("stmgv_"+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem("stmgv_"+k,JSON.stringify(v))}catch(e){}}};
const NIV={T:{lab:"Terminale MSGN",long:"Terminale – Management, sciences de gestion et numérique",img:"1522202176988-66273c2fd55f",dl:"cours/terminale/"},
 M:{lab:"1re Management",long:"Première – Management",img:"1521737604893-d14cc237f11d",dl:"cours/premiere-management/"},
 S:{lab:"1re Sciences de gestion",long:"Première – Sciences de gestion et numérique",img:"1460925895917-afdab827c52f",dl:"cours/premiere-sgn/"}};
const CHIMG={T01:"1578916171728-46686eac8d58",T02:"1590283603385-17ffb3a7f29f",T03:"1554224155-6726b3ff858f",T04:"1589793463357-5fb813435467",T05:"1551288049-bebda4e38f71",T06:"1552664730-d307ca884978",T07:"1521737604893-d14cc237f11d",T08:"1563986768609-322da13575f3",T09:"1557804506-669a67965ba0",T10:"1600880292089-90a7e086ee0c",T11:"1580894908361-967195033215",T12:"1558494949-ef010cbdcc31",T13:"1494412574643-ff11b0a5c1c3",
 M01:"1529156069898-49953e39b3ac",M02:"1504384308090-c894fdcc538d",M03:"1507679799987-c73779587ccf",M04:"1611284446314-60a58ac0deb9",M05:"1450101499163-c8848c66ca85",M06:"1460925895917-afdab827c52f",M07:"1519389950473-47ba0277781c",M08:"1554224154-26032ffc0d07",M09:"1556761175-5973dc0f32e7",M10:"1544620347-c4fd4a3d5957",M11:"1559027615-cd4628902d4a",
 S01:"1522202176988-66273c2fd55f",S02:"1545173168-9f1947eebb7f",S03:"1498050108023-c5249f4df085",S04:"1517245386807-bb43f82c33c4",S05:"1606857521015-7f9fcf423740",S06:"1511381939415-e44015466834",S07:"1556740738-b6a63e27c4df",S08:"1488998427799-e3362cec87c3",S09:"1621280336935-ed7cae618aac"};
const CH=window.CHAPITRES||[]; const byId=id=>CH.find(c=>c.id===id);
const hero=(title,lead,img,crumb="",extra="")=>`<section class="hero sm"><div class="bgimg" style="background-image:url('${IMG(img,1600,600)}')"></div><div class="wrap">${crumb?`<div class="crumb">${crumb}</div>`:""}<h1>${title}</h1>${lead?`<p class="lead">${lead}</p>`:""}${extra}</div></section>`;
const setMenu=r=>document.querySelectorAll(".menu a").forEach(a=>a.classList.toggle("on",r.startsWith(a.dataset.r||"#x")));

// ---------- pages ----------
function home(){
 const nT=CH.filter(c=>c.niv==="T").length,nM=CH.filter(c=>c.niv==="M").length,nS=CH.filter(c=>c.niv==="S").length;
 const nQ=Object.values(window.QCM||{}).reduce((a,b)=>a+b.length,0)+CH.reduce((a,c)=>a+c.vf.length,0);
 return `<section class="hero"><div class="bgimg" style="background-image:url('${IMG("1576244348464-c7d393b6dfc0",1800,800)}')"></div><div class="wrap">
 <span class="pill">Lycée Simone Veil · Marseille · série STMG</span>
 <p class="credit">Site conçu par <b>Réda Bensaad</b>, professeur agrégé d'économie-gestion, pour les élèves de STMG du lycée Simone Veil et pour tout élève candidat au bac STMG.</p>
 <h1>Réussir en <em>sciences de gestion</em>,<br>de la 1re au bac… et après</h1>
 <p class="lead">Cours complets, fiches, activités corrigées, quiz, méthode du bac, sujets 2026 corrigés question par question et toutes les pistes d'orientation après un bac STMG.</p>
 <div class="row mt"><a class="btn gold" href="#/niveau/T">Terminale MSGN</a><a class="btn ghost" href="#/niveau/M">1re Management</a><a class="btn ghost" href="#/niveau/S">1re Sciences de gestion</a></div>
 <div class="stats"><div><b>${CH.length}</b><span>chapitres complets</span></div><div><b>${nQ}</b><span>questions de quiz</span></div><div><b>${(window.SUJETS||[]).length}</b><span>sujets 2026 corrigés</span></div><div><b>${(window.METHODE?.formules||[]).reduce((a,b)=>a+b.items.length,0)}</b><span>formules de gestion</span></div><div><b>${(window.ORIENT?.metiers||[]).length}</b><span>fiches métiers</span></div></div>
 </div></section>
 <section class="blk"><div class="wrap"><div class="eyebrow">Choisis ton niveau</div><h2>Trois programmes, un même objectif : comprendre les organisations</h2>
 <div class="grid g3 mt">${["T","M","S"].map(k=>`<a class="lvl" href="#/niveau/${k}" style="background-image:url('${IMG(NIV[k].img,800,500)}')"><span class="pill">${k==="T"?nT:k==="M"?nM:nS} chapitres</span><h3>${NIV[k].long}</h3><p>Fiches, cours, activités corrigées et quiz.</p></a>`).join("")}</div></div></section>
 <section class="blk alt"><div class="wrap"><div class="eyebrow">Préparer l'épreuve</div><h2>Le bac de MSGN : 4 heures, coefficient 16</h2>
 <div class="grid g4 mt">
 ${[["#/sujets","Sujets 2026 corrigés","Traite chaque question, puis découvre la méthode et le corrigé pas à pas.","1586528116311-ad8dd3c8310d"],["#/methode","Méthode du bac","Verbes de consigne, gestion du temps, synthèse : les clés pour maximiser tes points.","1434030216411-0b793f4b4173"],["#/formules","Formules de gestion","Tous les calculs à connaître, avec exemples et calculatrices interactives.","1554224155-6726b3ff858f"],["#/quiz","Quiz","Un quiz par chapitre et des quiz de révision sur tout le programme.","1513258496099-48168024aec0"]].map(([h,t,p,i])=>`<a class="card" href="${h}"><div class="ph" style="background-image:url('${IMG(i,600,300)}')"></div><div class="bd"><h3>${t}</h3><p>${p}</p></div></a>`).join("")}
 </div></div></section>
 <section class="blk" style="padding-bottom:0"><div class="wrap"><div class="eyebrow">Parcoursup 2027</div><h2>Le calendrier en un coup d'œil</h2>${window.PAGES_AV.psStrip()}<div class="row mt"><a class="btn pri" href="#/parcoursup">Le tutoriel Parcoursup complet</a><a class="btn gold" href="#/projet-motive">✍️ Rédiger mon projet motivé</a><a class="btn light" href="https://www.parcoursup.gouv.fr/calendrier" target="_blank" rel="noopener">Calendrier officiel ↗</a></div></div></section>
 <section class="blk" style="padding-bottom:0"><div class="wrap"><a class="card gohome" href="#/grand-oral"><div class="ph" style="background-image:url('${IMG("1557804506-669a67965ba0",900,500)}')"></div><div class="bd"><div class="eyebrow">Nouveau · Terminale</div><h2 style="margin:.1em 0 .3em">🎤 Le Grand oral en STMG</h2><p>Les règles du jeu 2027 (coefficient 12), la méthode minute par minute, un chrono d'entraînement, des questions de jury à tirer au sort et 44 pistes de problématiques de management, sciences de gestion et numérique ancrées dans des organisations de la région marseillaise.</p><span class="btn gold mt">Préparer mon Grand oral →</span></div></a></div></section>
 <section class="blk"><div class="wrap"><div class="grid g2" style="align-items:center"><div><div class="eyebrow">Et après le bac ?</div><h2>BUT, BTS, prépa ECT, licences… toutes les voies</h2><p>Les BUT GEA, TC, MLT, GACO de l'IUT d'Aix-Marseille et de Toulon, la prépa ECT du lycée Jean Perrin, une quinzaine de BTS, des parcours types et ${(window.ORIENT?.metiers||[]).length} fiches métiers avec niveau d'études, compétences, salaires et perspectives.</p><div class="row"><a class="btn pri" href="#/orientation">Explorer l'orientation</a><a class="btn gold" href="#/boussole">🧭 Ma boussole d'orientation</a><a class="btn light" href="#/parcoursup">Tutoriel Parcoursup</a></div></div>
 <div class="card"><div class="ph" style="height:300px;background-image:url('${IMG("1523240795612-9a054b0db644",900,600)}')"></div></div></div></div></section>`;
}
function niveau(k){
 const list=CH.filter(c=>c.niv===k).sort((a,b)=>a.n-b.n); const themes=[...new Set(list.map(c=>c.theme))];
 return hero(NIV[k].long,"Choisis un chapitre : fiche de cours, activités corrigées question par question, quiz et document Word à télécharger.",NIV[k].img,`<a href="#/">Accueil</a> › ${NIV[k].lab}`,`<div class="row mt"><a class="btn gold" href="#/quiz/niveau/${k}">🎯 Quiz de révision ${NIV[k].lab}</a><a class="btn ghost" href="#/progression">Progression type</a></div>`)+
 `<section class="blk"><div class="wrap">${themes.map(t=>{const cs=list.filter(c=>c.theme===t);return `<div class="eyebrow mt">Thème ${t}</div><h2>${esc(cs[0].themeTitre)}</h2><div class="grid g3 mt">${cs.map(c=>`<a class="card" href="#/chap/${c.id}"><div class="ph" style="background-image:url('${IMG(CHIMG[c.id]||NIV[k].img,600,300)}')"><span class="tag">Chapitre ${c.n} · ${esc(c.qg)}</span></div><div class="bd"><h3>${esc(c.titre)}</h3><p>${esc(c.notions.split(".").slice(0,2).join(".")).slice(0,140)}…</p></div></a>`).join("")}</div>`}).join("")}</div></section>`;
}
function chap(id,tab="fiche"){
 const c=byId(id); if(!c) return home(); const k=c.niv;
 const list=CH.filter(x=>x.niv===k).sort((a,b)=>a.n-b.n), i=list.indexOf(c), prev=list[i-1], next=list[i+1];
 const tabs=[["fiche","📌 Fiche"],["cours","📖 Cours complet"],["activites","✍️ Activités corrigées"],["quiz","🎯 Quiz"]];
 let body="";
 if(tab==="fiche") body=`<div class="prose"><div class="pb">❓ ${esc(c.pb)}</div><h3>Notions clés du programme</h3><div class="chips">${c.notions.split(/\.\s*|;\s*/).filter(x=>x.trim().length>2).map(n=>`<span class="chip">${esc(n.trim())}</span>`).join("")}</div><h3>Capacités attendues</h3><p>${esc(c.capa)}</p><h3>À retenir</h3>${c.retenir}${c.conclusion?`<div class="note sun"><b>En conclusion</b>${esc(c.conclusion)}</div>`:""}<h3>Je vérifie (vrai ou faux ?)</h3>${c.vf.map((v,j)=>`<div class="q"><div class="qh"><span class="n">${"abcde"[j]}</span>${esc(v[0])}</div><div class="row mt"><button class="btn sm light" data-rev="vf${j}">Voir la réponse</button></div><div class="ans" id="vf${j}"><div class="lab">${v[1]?"VRAI":"FAUX"}</div>${esc(v[2])}</div></div>`).join("")}<div class="row mt"><a class="btn light" href="${NIV[k].dl}${c.file}" download>⬇️ Télécharger le chapitre (Word)</a></div></div>`;
 if(tab==="cours") body=`<div class="prose"><div class="pb">❓ ${esc(c.pb)}</div>${c.cours}<h3>À retenir</h3>${c.retenir}${c.conclusion?`<div class="note sun"><b>Conclusion</b>${esc(c.conclusion)}</div>`:""}</div>`;
 if(tab==="activites"){
  const all=c.parts.flatMap(p=>p.qs).length+1;
  body=`<div class="note teal"><b>Mode entraînement</b>Lis les documents, rédige ta réponse dans le cadre (elle est gardée sur cet appareil), puis affiche le corrigé. Séance prévue : 1 h 40.</div>
  <div class="tw"><table><tr><th>Durée</th><th>Étape</th><th>Supports</th></tr>${c.deroule.map(r=>`<tr>${r.map(x=>`<td>${esc(x)}</td>`).join("")}</tr>`).join("")}</table></div>
  ${c.parts.map(p=>`<h2 class="mt">${esc(p.h)}</h2>${p.docs.map((d,j)=>`<div class="doc"><div class="dt">📄 ${esc(d.titre)}</div>${d.html}<div class="src">${esc(d.src)}</div></div>`).join("")}${p.qs.map(q=>qBlock(c.id,q.n,q.q,q.tag,q.a,q.t,null,q.opt)).join("")}`).join("")}
  <h2 class="mt">Synthèse</h2>${qBlock(c.id,c.synth.n,c.synth.q,"Évaluer",c.synth.a,null,"Plan conseillé : introduction (contexte + problématique), 2 ou 3 arguments illustrés par le cas, une nuance, une conclusion.")}`;
 }
 if(tab==="quiz") body=`<div id="quizbox"></div>`;
 setTimeout(()=>{ if(tab==="quiz") runQuiz("#quizbox",quizFor(c),`Quiz – ${c.titre}`,"q_"+c.id); },0);
 return hero(`Chapitre ${c.n} – ${esc(c.titre)}`,esc(c.qg)+" · "+esc(c.themeTitre),CHIMG[c.id]||NIV[k].img,`<a href="#/">Accueil</a> › <a href="#/niveau/${k}">${NIV[k].lab}</a> › Chapitre ${c.n}`)+
 `<section class="blk"><div class="wrap"><div class="tabs">${tabs.map(([t,l])=>`<button class="${t===tab?"on":""}" data-go="#/chap/${c.id}/${t}">${l}</button>`).join("")}</div>${body}
 <div class="row mt" style="justify-content:space-between">${prev?`<a class="btn light" href="#/chap/${prev.id}">← Chapitre ${prev.n}</a>`:"<span></span>"}${next?`<a class="btn pri" href="#/chap/${next.id}">Chapitre ${next.n} →</a>`:""}</div></div></section>`;
}
function qBlock(key,n,q,tag,a,table,meth,opt){
 const id=`${key}_${n}`.replace(/\W/g,"_"), saved=store.get("rep_"+id,"");
 return `<div class="q"><div class="qh"><span class="n">${n}</span>${opt?"★ ":""}${esc(q)}${tag?`<span class="tg">${esc(tag)}</span>`:""}</div>${table||""}
 <textarea data-save="${id}" placeholder="Rédige ta réponse ici…">${esc(saved)}</textarea>
 <div class="row mt">${meth?`<button class="btn sm light" data-rev="m_${id}">💡 Méthode</button>`:""}<button class="btn sm ok" data-rev="a_${id}">✅ Voir le corrigé</button></div>
 ${meth?`<div class="ans meth" id="m_${id}"><div class="lab">Méthode</div>${meth}</div>`:""}<div class="ans" id="a_${id}"><div class="lab">Corrigé</div>${a}</div></div>`;
}
// ---------- quiz ----------
function quizFor(c){const qs=(window.QCM[c.id]||[]).map(x=>({q:x[0],o:x[1],c:x[2],e:x[3]}));c.vf.forEach(v=>qs.push({q:"Vrai ou faux : "+v[0],o:["Vrai","Faux"],c:v[1]?0:1,e:v[2]}));return qs}
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function runQuiz(sel,qs,title,key){
 const box=$(sel); if(!box) return; let i=0,score=0,errs=[];
 const draw=()=>{
  if(i>=qs.length){const best=store.get(key,0),pct=Math.round(score/qs.length*100);if(pct>best)store.set(key,pct);
   box.innerHTML=`<div class="prose quiz center"><p class="score">${score}/${qs.length}</p><p><b>${pct>=80?"Excellent ! Tu maîtrises ce chapitre.":pct>=50?"Bien ! Relis la fiche pour consolider.":"Relis la fiche et le cours, puis recommence."}</b></p><p class="mut">Meilleur score enregistré : ${Math.max(best,pct)} %</p>${errs.length?`<div style="text-align:left"><h3>Je revois mes erreurs</h3>${errs.map(e=>`<div class="q"><div class="qh">${esc(e.q)}</div><p>✅ <b>${esc(e.o[e.c])}</b> – ${esc(e.e)}</p></div>`).join("")}</div>`:""}<button class="btn pri" id="qz-again">Recommencer</button></div>`;
   $("#qz-again").onclick=()=>{qs=shuffle(qs);i=0;score=0;errs=[];draw()};return}
  const q=qs[i];
  box.innerHTML=`<div class="prose quiz"><div class="row" style="justify-content:space-between"><b>${esc(title)}</b><span class="mut">Question ${i+1}/${qs.length} · score ${score}</span></div><div class="prog"><i style="width:${i/qs.length*100}%"></i></div><h3 style="border:0">${esc(q.q)}</h3>${q.o.map((o,j)=>`<button class="opt" data-j="${j}">${esc(o)}</button>`).join("")}<div id="qz-fb"></div></div>`;
  box.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{const j=+b.dataset.j;box.querySelectorAll(".opt").forEach(x=>{x.disabled=true;if(+x.dataset.j===q.c)x.classList.add("good")});
   if(j===q.c)score++;else{b.classList.add("bad");errs.push(q)}
   $("#qz-fb").innerHTML=`<div class="fb"><b>${j===q.c?"✅ Bonne réponse !":"❌ Pas tout à fait."}</b> ${esc(q.e)}</div><div class="row mt"><button class="btn pri" id="qz-next">${i+1<qs.length?"Question suivante →":"Voir mon score"}</button></div>`;
   $("#qz-next").onclick=()=>{i++;draw()}});
 };
 qs=shuffle(qs); draw();
}
function quizHome(){
 return hero("Quiz","Un quiz par chapitre (QCM + vrai/faux) et des quiz de révision tirés au hasard sur tout un programme. Ton meilleur score est gardé sur cet appareil.","1513258496099-48168024aec0",`<a href="#/">Accueil</a> › Quiz`)+
 `<section class="blk"><div class="wrap"><div class="grid g3">${["T","M","S"].map(k=>`<a class="lvl" href="#/quiz/niveau/${k}" style="background-image:url('${IMG(NIV[k].img,700,400)}')"><span class="pill">20 questions au hasard</span><h3>Révision ${NIV[k].lab}</h3><p>Tout le programme mélangé</p></a>`).join("")}</div>
 <a class="btn gold mt" href="#/quiz/niveau/ALL">🏆 Grand quiz STMG (30 questions, tous niveaux)</a>
 ${["T","M","S"].map(k=>`<h2 class="mt">${NIV[k].long}</h2><div class="grid g3">${CH.filter(c=>c.niv===k).sort((a,b)=>a.n-b.n).map(c=>{const b=store.get("q_"+c.id,null);return `<a class="card pad" href="#/chap/${c.id}/quiz"><b>Chapitre ${c.n}</b><p class="small" style="margin:.3em 0">${esc(c.titre)}</p><span class="chip">${b===null?"Pas encore fait":"Meilleur score : "+b+" %"}</span></a>`}).join("")}</div>`).join("")}</div></section>`;
}
function quizNiveau(k){
 const pool=CH.filter(c=>k==="ALL"||c.niv===k).flatMap(c=>quizFor(c).map(q=>({...q,e:q.e+" (Chapitre "+c.n+" – "+NIV[c.niv].lab+")"})));
 const n=k==="ALL"?30:20; setTimeout(()=>runQuiz("#quizbox",shuffle(pool).slice(0,n),k==="ALL"?"Grand quiz STMG":"Révision "+NIV[k].lab,"qn_"+k),0);
 return hero(k==="ALL"?"Grand quiz STMG":"Quiz de révision – "+NIV[k].lab,`${n} questions tirées au hasard parmi ${pool.length}. Recharge la page pour un nouveau tirage.`,k==="ALL"?"1513258496099-48168024aec0":NIV[k].img,`<a href="#/">Accueil</a> › <a href="#/quiz">Quiz</a>`)+`<section class="blk"><div class="wrap"><div id="quizbox"></div></div></section>`;
}
// ---------- sujets ----------
function sujets(){
 return hero("Sujets du bac 2026 corrigés","Les 7 sujets officiels de management, sciences de gestion et numérique de la session 2026. Pour chacun : le sujet en PDF et un corrigé rédigé pour ce site, question par question, avec la méthode.","1586528116311-ad8dd3c8310d",`<a href="#/">Accueil</a> › Sujets`)+
 `<section class="blk"><div class="wrap"><div class="note coral"><b>⚠️ Prends du recul sur ces corrigés</b>Les corrigés proposés sur ce site sont <b>des propositions, perfectibles</b>, rédigées pour t'aider à t'entraîner : ce ne sont pas les corrigés officiels. D'autres réponses, d'autres exemples ou d'autres plans peuvent être tout aussi justes, voire meilleurs. Compare, critique, discute-en avec ton professeur : c'est ainsi que tu progresses.</div><div class="note sun"><b>Comment travailler un sujet ?</b>Ouvre le sujet en PDF, lis le contexte et les documents, puis traite chaque question dans le cadre prévu. Clique sur « Méthode » si tu bloques, puis compare avec le corrigé. Tu peux aussi activer le <b>mode pas à pas</b> : les questions s'affichent une par une. Ces corrigés sont des propositions rédigées pour le site ; ce ne sont pas les corrigés officiels.</div>
 <div class="grid g3 mt">${window.SUJETS.map(s=>`<a class="card" href="#/sujet/${s.id}"><div class="ph" style="background-image:url('${IMG(s.img,600,300)}')"><span class="tag">${esc(s.lieu)}</span></div><div class="bd"><h3>${esc(s.titre)}</h3><p>${esc(s.pitch)}</p></div></a>`).join("")}</div></div></section>`;
}
function sujet(id,mode){
 const s=window.SUJETS.find(x=>x.id===id); if(!s) return sujets();
 const qs=s.dossiers.flatMap(d=>d.qs.map(q=>({...q,d})));
 let body="";
 if(mode==="pas"){
  let i=Math.min(store.get("pas_"+id,0),qs.length-1); const q=qs[i];
  body=`<div class="prog"><i style="width:${(i+1)/qs.length*100}%"></i></div><p class="mut">Question ${i+1} sur ${qs.length} · ${esc(q.d.t)} (${q.d.pts} points – ${esc(q.d.docs)})</p>${sqBlock(id,q)}
  <div class="row mt" style="justify-content:space-between"><button class="btn light" data-pas="${i-1}" ${i===0?"disabled":""}>← Question précédente</button><button class="btn pri" data-pas="${i+1}" ${i===qs.length-1?"disabled":""}>Question suivante →</button></div>`;
  setTimeout(()=>document.querySelectorAll("[data-pas]").forEach(b=>b.onclick=()=>{store.set("pas_"+id,+b.dataset.pas);render()}),0);
 } else body=s.dossiers.map(d=>`<h2 class="mt">${esc(d.t)} <span class="chip">${d.pts} points</span></h2><p class="mut">${esc(d.docs)}</p>${d.qs.map(q=>sqBlock(id,q)).join("")}`).join("");
 return hero(esc(s.titre),esc(s.pitch),s.img,`<a href="#/">Accueil</a> › <a href="#/sujets">Sujets</a> › ${esc(s.lieu)}`,`<div class="row mt"><a class="btn gold" href="${s.pdf}" target="_blank" rel="noopener">📄 Ouvrir le sujet officiel (PDF)</a></div>`)+
 `<section class="blk"><div class="wrap"><div class="note coral"><b>⚠️ Prends du recul sur ces corrigés</b>Le corrigé de ce sujet sont <b>des propositions, perfectibles</b>, rédigées pour t'aider à t'entraîner : ce ne sont pas les corrigés officiels. D'autres réponses, d'autres exemples ou d'autres plans peuvent être tout aussi justes, voire meilleurs. Compare, critique, discute-en avec ton professeur : c'est ainsi que tu progresses.</div><div class="prose"><h3>Le contexte</h3><p>${esc(s.contexte)}</p><div class="pb">❓ ${esc(s.pb)}</div><div class="tw"><table><tr><th>Dossier</th><th>Barème</th></tr>${s.dossiers.map(d=>`<tr><td>${esc(d.t)}</td><td>${d.pts} / 100</td></tr>`).join("")}</table></div></div>
 <div class="tabs mt"><button class="${mode!=="pas"?"on":""}" data-go="#/sujet/${id}">📋 Toutes les questions</button><button class="${mode==="pas"?"on":""}" data-go="#/sujet/${id}/pas">👣 Mode pas à pas</button></div>${body}</div></section>`;
}
function sqBlock(sid,q){
 const id=("s_"+sid+"_"+q.n).replace(/\W/g,"_"), saved=store.get("rep_"+id,"");
 return `<div class="q"><div class="qh"><span class="n">${q.n}</span>${esc(q.q)}</div><textarea data-save="${id}" placeholder="Rédige ta réponse ici avant de regarder le corrigé…">${esc(saved)}</textarea>
 <div class="row mt"><button class="btn sm light" data-rev="m_${id}">💡 Méthode</button><button class="btn sm ok" data-rev="a_${id}">✅ Voir le corrigé</button></div>
 <div class="ans meth" id="m_${id}"><div class="lab">Décryptage et méthode</div>${q.m}</div><div class="ans" id="a_${id}"><div class="lab">Proposition de corrigé</div>${q.a}</div></div>`;
}
// ---------- méthode, formules, progression ----------
function methode(){
 const M=window.METHODE;
 return hero("Méthode du bac MSGN","Comprendre l'épreuve, décrypter les consignes, structurer ses réponses et réussir la question de synthèse.","1434030216411-0b793f4b4173",`<a href="#/">Accueil</a> › Méthode`)+
 `<section class="blk"><div class="wrap"><div class="toc"><a href="#/methode" data-anchor="m1">L'épreuve</a><a href="#/methode" data-anchor="m2">Les verbes de consigne</a><a href="#/methode" data-anchor="m3">Décrypter et maximiser ses points</a><a href="#/formules">Formules de calcul</a></div>
 <div class="prose" id="m1"><h3>L'épreuve écrite</h3>${M.epreuve}</div>
 <div class="prose mt" id="m2"><h3>Les verbes de consigne : ce que le correcteur attend</h3><div class="tw"><table><tr><th>Verbe</th><th>Ce qu'il signifie</th><th>Comment répondre</th></tr>${M.verbes.map(v=>`<tr><td class="k">${v[0]}</td><td>${v[1]}</td><td>${v[2]}</td></tr>`).join("")}</table></div></div>
 <div class="prose mt" id="m3">${M.decryptage}</div></div></section>`;
}
function formules(){
 const M=window.METHODE;
 return hero("Formules de calcul de gestion","Toutes les formules du programme de 1re et de terminale, avec un exemple tiré des sujets, et des calculatrices pour t'entraîner.","1554224155-6726b3ff858f",`<a href="#/">Accueil</a> › Formules`)+
 `<section class="blk"><div class="wrap"><div class="note"><b>La règle d'or</b>Au bac : formule → calcul détaillé → résultat avec l'unité → phrase d'interprétation. Le détail rapporte des points même si le résultat final est faux.</div>
 ${M.formules.map(g=>`<div class="prose mt"><h3>${g.cat}</h3><div class="tw"><table><tr><th>Indicateur</th><th>Formule</th><th>Exemple</th></tr>${g.items.map(f=>`<tr><td class="k">${f[0]}</td><td>${f[1]}</td><td>${f[2]}</td></tr>`).join("")}</table></div></div>`).join("")}
 <h2 class="mt">Calculatrices d'entraînement</h2><div class="grid g3">
 <div class="card pad calc"><h4>Taux d'évolution</h4><label>Valeur de départ<input type="number" id="c1a" value="7.7"></label><label>Valeur d'arrivée<input type="number" id="c1b" value="15"></label><div class="res" id="c1r"></div></div>
 <div class="card pad calc"><h4>Seuil de rentabilité</h4><label>Prix de vente unitaire<input type="number" id="c2p" value="12"></label><label>Coût variable unitaire<input type="number" id="c2v" value="4"></label><label>Charges fixes<input type="number" id="c2f" value="6400"></label><div class="res" id="c2r"></div></div>
 <div class="card pad calc"><h4>Équilibre financier</h4><label>Ressources stables<input type="number" id="c3rs" value="400000"></label><label>Emplois stables<input type="number" id="c3es" value="320000"></label><label>Actif circulant (stocks + créances)<input type="number" id="c3ac" value="50000"></label><label>Passif circulant (dettes d'exploitation)<input type="number" id="c3pc" value="70000"></label><div class="res" id="c3r"></div></div>
 </div></div></section>`;
}
function calcInit(){
 const f=n=>n.toLocaleString("fr-FR",{maximumFractionDigits:2}), v=id=>parseFloat(($("#"+id)||{}).value)||0;
 const up=()=>{ if(!$("#c1r")) return;
  const a=v("c1a"),b=v("c1b"); $("#c1r").textContent=a?`(${f(b)} − ${f(a)}) / ${f(a)} × 100 = ${b>=a?"+":""}${f((b-a)/a*100)} %`:"Saisis une valeur de départ";
  const m=v("c2p")-v("c2v"); $("#c2r").innerHTML=m>0?`MCV unitaire = ${f(m)} €<br>SR = ${f(v("c2f"))} / ${f(m)} = ${f(Math.ceil(v("c2f")/m))} unités<br>soit ${f(Math.ceil(v("c2f")/m)*v("c2p"))} € de CA`:"Le prix doit dépasser le coût variable";
  const fr=v("c3rs")-v("c3es"),bf=v("c3ac")-v("c3pc"); $("#c3r").innerHTML=`FRNG = ${f(fr)} €<br>BFR = ${f(bf)} €<br>TN = ${f(fr-bf)} € → ${fr-bf>=0?"trésorerie positive":"trésorerie négative : dépendance aux banques"}`;};
 document.querySelectorAll(".calc input").forEach(i=>i.oninput=up); up();
}
function progression(){
 const P=window.METHODE.progression;
 return hero("Progression type","Une proposition de répartition des chapitres sur l'année, pour chaque niveau.","1488998427799-e3362cec87c3",`<a href="#/">Accueil</a> › Progression`)+
 `<section class="blk"><div class="wrap">${Object.entries(P).map(([n,rows])=>`<div class="prose mt"><h3>${n}</h3><div class="tw"><table><tr><th>Période</th><th>Chapitres</th><th>Temps forts</th></tr>${rows.map(r=>`<tr><td class="k">${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join("")}</table></div></div>`).join("")}
 <div class="note sun mt"><b>Conseil de travail</b>Après chaque chapitre : relis la fiche, fais le quiz jusqu'à obtenir au moins 80 %, puis traite une question d'un sujet de bac qui porte sur ce chapitre.</div></div></section>`;
}
// ---------- orientation ----------
function orientation(){
 const O=window.ORIENT;
 return hero("Orientation après un bac STMG","BUT, BTS, classes préparatoires, licences, écoles : toutes les possibilités, avec les formations proches de Marseille et des parcours types.","1523240795612-9a054b0db644",`<a href="#/">Accueil</a> › Orientation`,`<div class="row mt"><a class="btn gold" href="#/boussole">🧭 Ma boussole d'orientation</a><a class="btn ghost" href="#/parcoursup">🔎 Tutoriel Parcoursup 2027</a><a class="btn ghost" href="#/metiers">Fiches métiers</a></div>`)+
 `<section class="blk"><div class="wrap"><div class="toc"><a href="#/orientation" data-anchor="o-but">BUT</a><a href="#/orientation" data-anchor="o-bts">BTS</a><a href="#/orientation" data-anchor="o-prepa">Prépa ECT</a><a href="#/orientation" data-anchor="o-autres">Autres voies et réorientation</a><a href="#/orientation" data-anchor="o-parcours">Parcours types</a></div>
 <div class="note"><b>À savoir</b>Les informations (lieux, parcours) sont données à titre indicatif : vérifie-les chaque année sur Parcoursup, sur le site des établissements et lors des journées portes ouvertes (souvent fin janvier – début février). Les BUT sont des diplômes en 3 ans (grade de licence), souvent possibles en alternance à partir de la 2e année.</div>
 <h2 id="o-but" class="mt">Les BUT (bachelors universitaires de technologie)</h2><div class="grid g2">${O.but.map(b=>`<div class="card"><div class="ph" style="background-image:url('${IMG(b.img,700,300)}')"><span class="tag">${b.sigle}</span></div><div class="bd"><h3>${b.sigle} – ${b.nom}</h3><p>${b.pour}</p><h4 class="mt">Parcours</h4><ul class="small">${b.parcours.map(p=>`<li>${p}</li>`).join("")}</ul><p class="small"><b>Où ?</b> ${b.lieux}</p><p class="small"><b>Après ?</b> ${b.apres}</p></div></div>`).join("")}</div>
 <h2 id="o-bts" class="mt">Les BTS (2 ans, en lycée ou en alternance)</h2><div class="grid g3">${O.bts.map(b=>`<div class="card pad"><span class="chip">${b.sigle}</span><h3 style="font-size:18px">${b.nom}</h3><p class="small">${b.desc}</p><p class="small mut"><b>Métiers :</b> ${b.metiers}</p></div>`).join("")}</div>
 <h2 id="o-prepa" class="mt">${O.prepa.titre}</h2><div class="grid g2" style="align-items:center"><div class="prose"><p>${O.prepa.txt}</p><p>${O.prepa.lieux}</p><div class="note sun"><b>Le bon profil</b>${O.prepa.conseil}</div></div><div class="card"><div class="ph" style="height:320px;background-image:url('${IMG("1481627834876-b7833e8f5570",800,600)}')"></div></div></div>
 <h2 id="o-autres" class="mt">Les autres voies… et se réorienter</h2><div class="grid g3">${O.autres.map(a=>`<div class="card pad"><h3 style="font-size:18px">${a.t}</h3><p class="small">${a.d}</p></div>`).join("")}</div>
 <h2 id="o-parcours" class="mt">Parcours types</h2><div class="grid g2">${O.parcours.map(p=>`<div class="card pad"><h3 style="font-size:19px">${p.t}</h3><div class="path">${p.etapes.map(e=>`<span>${e}</span>`).join("<i>→</i>")}</div><p class="small"><b>Métiers visés :</b> ${p.metiers}</p></div>`).join("")}</div>
 </div></section>`;
}
function metiers(){
 const O=window.ORIENT;
 return hero("Fiches métiers","Niveau d'études, compétences, salaires indicatifs et perspectives : des métiers accessibles après un bac STMG, y compris les nouveaux débouchés.","1552664730-d307ca884978",`<a href="#/">Accueil</a> › <a href="#/orientation">Orientation</a> › Métiers`)+
 `<section class="blk"><div class="wrap"><div class="note"><b>Salaires</b>Fourchettes indicatives, en euros bruts (mensuels ou annuels selon la fiche), qui varient selon la région (souvent 10 à 15 % de moins qu'en Île-de-France), l'entreprise et l'expérience. Pour la fonction publique, montants nets primes comprises. Sources pour approfondir : Onisep, Apec, France Travail, sites des concours.</div>
 <div class="row" id="met-f"><button class="btn sm pri" data-c="ALL">Tous les métiers (${O.metiers.length})</button><button class="btn sm light" data-c="court">Bac +2 à bac +3</button><button class="btn sm light" data-c="sup">Ambitieux : bac +3 à bac +5 et plus</button><button class="btn sm light" data-c="public">Fonction publique (concours)</button></div>
 <div class="grid g3 mt">${O.metiers.map(m=>`<div class="card met" data-cat="${m.cat||"court"}"><div class="ph" style="background-image:url('${IMG(m.img,600,300)}')"></div><div class="bd"><h3>${m.nom}</h3><dl><dt>🎓 Niveau d'études</dt><dd>${m.niveau}</dd><dt>🛠️ Compétences</dt><dd>${m.comp}</dd><dt>💶 Salaire</dt><dd>${m.sal}</dd><dt>🚀 Perspectives</dt><dd>${m.avenir}</dd></dl></div></div>`).join("")}</div></div></section>`;
}
// ---------- router ----------
function route(){
 const h=location.hash||"#/", p=h.replace(/^#\//,"").split("/");
 let html;
 switch(p[0]){
  case "":html=home();break;
  case "niveau":html=niveau(p[1]||"T");break;
  case "chap":html=chap(p[1],p[2]||"fiche");break;
  case "quiz":html=p[1]==="niveau"?quizNiveau(p[2]||"T"):quizHome();break;
  case "sujets":html=sujets();break;
  case "sujet":html=sujet(p[1],p[2]);break;
  case "methode":html=methode();break;
  case "formules":html=formules();break;
  case "progression":html=progression();break;
  case "orientation":html=orientation();break;
  case "metiers":html=metiers();setTimeout(()=>document.querySelectorAll("#met-f [data-c]").forEach(b=>b.onclick=()=>{const c=b.dataset.c;document.querySelectorAll("#met-f [data-c]").forEach(x=>x.className="btn sm "+(x===b?"pri":"light"));document.querySelectorAll(".card.met").forEach(e=>e.style.display=(c==="ALL"||e.dataset.cat===c)?"":"none")}),0);break;
  case "boussole":html=window.PAGES_AV.boussole();break;
  case "parcoursup":html=window.PAGES_AV.parcoursup();break;
  case "projet-motive":html=window.PAGES_PFM.page(p[1]);break;
  case "grand-oral":html=window.PAGES_AV.grandOral();break;
  case "etlv":{const X=window.PAGES_ETLV;html=!p[1]?X.etlv():p[1]==="lexique"?X.lexique():p[1]==="outils"?X.outils():p[1]==="entrainement"?X.entrainement():p[1]==="debats"?X.debats():X.theme(p[1]);break;}
  default:html=home();
 }
 return html;
}
let lastHash="";
function render(){
 app().innerHTML=route(); setMenu(location.hash||"#/");
 if(location.hash!==lastHash){window.scrollTo(0,0);lastHash=location.hash}
 $(".menu").classList.remove("open");
 document.querySelectorAll("[data-rev]").forEach(b=>b.onclick=()=>{const e=document.getElementById(b.dataset.rev);if(e){e.classList.toggle("show")}});
 document.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>{location.hash=b.dataset.go});
 document.querySelectorAll("[data-save]").forEach(t=>t.oninput=()=>store.set("rep_"+t.dataset.save,t.value));
 document.querySelectorAll("[data-anchor]").forEach(a=>a.onclick=e=>{e.preventDefault();const t=document.getElementById(a.dataset.anchor);if(t)t.scrollIntoView({behavior:"smooth"})});
 calcInit();
}
window.addEventListener("hashchange",render);
document.addEventListener("DOMContentLoaded",()=>{$(".burger").onclick=()=>$(".menu").classList.toggle("open");render()});
window.render=render;
})();
