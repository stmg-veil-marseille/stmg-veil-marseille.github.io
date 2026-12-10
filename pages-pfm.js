// Page : projet de formation motivé (lettre de motivation Parcoursup) et rubrique « Autres projets »
(function(){
const IMG=(id,w=900,h=500)=>`https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&q=70&auto=format`;
const esc=s=>String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
const store={get(k,d){try{const v=localStorage.getItem("stmgv_"+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem("stmgv_"+k,JSON.stringify(v))}catch(e){}}};
const hero=(title,lead,img,crumb="",extra="")=>`<section class="hero sm"><div class="bgimg" style="background-image:url('${IMG(img,1600,600)}')"></div><div class="wrap">${crumb?`<div class="crumb">${crumb}</div>`:""}<h1>${title}</h1>${lead?`<p class="lead">${lead}</p>`:""}${extra}</div></section>`;
const $=s=>document.querySelector(s);
const MAX=1500;

// ---------- données ----------
// {masculin|féminin} : accordé selon la réponse de l'élève
const SPE={
 GF:{lab:"gestion et finance",l:"En gestion et finance, j'ai appris à lire un bilan et un compte de résultat, à calculer des coûts et à raisonner sur la rentabilité d'une décision.",c:"En gestion et finance, j'ai appris à analyser des documents comptables et à calculer des coûts."},
 RHC:{lab:"ressources humaines et communication",l:"En ressources humaines et communication, j'ai découvert le recrutement, la motivation au travail et l'importance d'une communication adaptée à chaque public.",c:"En ressources humaines et communication, j'ai découvert le recrutement et la motivation au travail."},
 MER:{lab:"mercatique",l:"En mercatique, j'ai appris à analyser un marché, à comprendre le comportement du consommateur et à construire une offre adaptée à une cible.",c:"En mercatique, j'ai appris à analyser un marché et le comportement du consommateur."},
 SIG:{lab:"systèmes d'information de gestion",l:"En systèmes d'information de gestion, j'ai appris à organiser des données, à utiliser un tableur et une base de données et à mesurer le rôle du numérique dans les décisions.",c:"En systèmes d'information de gestion, j'ai appris à organiser et exploiter des données."}
};
const F={
 butgea:{lab:"BUT GEA – Gestion des entreprises et des administrations",nom:"le BUT Gestion des entreprises et des administrations",fem:0,en:"en BUT GEA",
  att:["la polyvalence du programme, qui mêle comptabilité, finance, ressources humaines et droit","la possibilité de choisir un parcours en 2e année, par exemple le contrôle de gestion ou la gestion des ressources humaines","l'équilibre entre les cours, les projets tutorés et les stages","la possibilité de poursuivre en alternance à partir de la 2e année"],
  met:["devenir {contrôleur|contrôleuse} de gestion","travailler dans les ressources humaines, par exemple comme {gestionnaire|gestionnaire} de paie","poursuivre en master de comptabilité, contrôle, audit","préparer ensuite le DCG pour m'orienter vers l'expertise comptable","créer un jour ma propre entreprise"]},
 buttc:{lab:"BUT TC – Techniques de commercialisation",nom:"le BUT Techniques de commercialisation",fem:0,en:"en BUT TC",
  att:["la place donnée à la négociation et à la relation client","les cours de marketing et d'études de marché, que j'ai découverts en STMG","les projets concrets menés pour de vraies entreprises","le choix d'un parcours en 2e année, par exemple le marketing digital ou le business international","les stages et la possibilité d'alternance"],
  met:["travailler dans la vente et la relation client","travailler dans le marketing digital","organiser des événements pour des marques","travailler dans le commerce international","intégrer ensuite une école de commerce en admission parallèle"]},
 butgaco:{lab:"BUT GACO – Gestion administrative et commerciale des organisations",nom:"le BUT Gestion administrative et commerciale des organisations",fem:0,en:"en BUT GACO",
  att:["la vision globale du fonctionnement d'une PME, entre gestion administrative et action commerciale","la polyvalence de la formation, qui ouvre beaucoup de portes","le travail en mode projet","les stages et la possibilité d'alternance"],
  met:["occuper un poste polyvalent de gestion dans une PME","travailler dans la gestion de projets culturels ou sportifs","reprendre ou créer une entreprise","poursuivre en master"]},
 butmlt:{lab:"BUT MLT – Management de la logistique et des transports",nom:"le BUT Management de la logistique et des transports",fem:0,en:"en BUT MLT",
  att:["la découverte de toute la chaîne logistique, de l'entrepôt au client final","l'importance du transport et du commerce international dans une ville portuaire comme Marseille","les outils numériques de pilotage des flux","les stages et la possibilité d'alternance"],
  met:["travailler dans la logistique portuaire, à Marseille-Fos par exemple","organiser des transports de marchandises en France et à l'international","évoluer vers des fonctions d'encadrement en logistique","poursuivre en master supply chain"]},
 btscg:{lab:"BTS CG – Comptabilité et gestion",nom:"le BTS Comptabilité et gestion",fem:0,en:"en BTS",
  att:["le côté concret de la formation, centrée sur la comptabilité, la paie et la fiscalité","les stages en cabinet comptable ou en service comptable","l'utilisation de logiciels comptables professionnels","la possibilité de travailler rapidement ou de poursuivre mes études"],
  met:["devenir {comptable|comptable} en entreprise ou en cabinet","préparer ensuite le DCG","travailler dans la gestion de la paie","poursuivre en licence professionnelle"]},
 btsmco:{lab:"BTS MCO – Management commercial opérationnel",nom:"le BTS Management commercial opérationnel",fem:0,en:"en BTS",
  att:["la gestion complète d'une unité commerciale, de l'animation de l'offre au management d'une équipe","le temps passé en entreprise, qui permet d'apprendre sur le terrain","le contact quotidien avec la clientèle","la possibilité de suivre la formation en alternance"],
  met:["devenir {manager|manager} d'un point de vente","devenir {chef|cheffe} de rayon puis {directeur|directrice} de magasin","poursuivre en bachelor ou en licence professionnelle de commerce","ouvrir un jour mon propre commerce"]},
 btsndrc:{lab:"BTS NDRC – Négociation et digitalisation de la relation client",nom:"le BTS Négociation et digitalisation de la relation client",fem:0,en:"en BTS",
  att:["la négociation et la prospection de nouveaux clients","la place du digital dans la relation client, des réseaux sociaux au commerce en ligne","l'autonomie laissée aux étudiants en entreprise","la possibilité de suivre la formation en alternance"],
  met:["devenir {commercial|commerciale} sur le terrain","devenir {chargé|chargée} de clientèle","travailler dans le e-commerce","poursuivre en bachelor de commerce"]},
 btsgpme:{lab:"BTS GPME – Gestion de la PME",nom:"le BTS Gestion de la PME",fem:0,en:"en BTS",
  att:["le rôle de bras droit du dirigeant d'une petite entreprise","la polyvalence : relation client, gestion du personnel, gestion des risques","les stages en petite et moyenne entreprise"],
  met:["devenir {assistant|assistante} de direction dans une PME","évoluer vers un poste de {responsable administratif|responsable administrative}","reprendre ou créer une entreprise"]},
 btssam:{lab:"BTS SAM – Support à l'action managériale",nom:"le BTS Support à l'action managériale",fem:0,en:"en BTS",
  att:["l'organisation et la coordination au service d'une équipe","la gestion de projets et d'événements","la dimension internationale, avec deux langues vivantes"],
  met:["devenir {assistant|assistante} de manager","travailler comme office manager","poursuivre en licence professionnelle"]},
 btsci:{lab:"BTS CI – Commerce international",nom:"le BTS Commerce international",fem:0,en:"en BTS",
  att:["les échanges internationaux et la prospection de marchés étrangers","la pratique intensive de deux langues vivantes","le stage à l'étranger"],
  met:["devenir {assistant|assistante} export","travailler dans le transport international","poursuivre en école de commerce"]},
 btstour:{lab:"BTS Tourisme",nom:"le BTS Tourisme",fem:0,en:"en BTS",
  att:["la découverte des métiers du tourisme dans une région très touristique","la relation client et la conception de séjours","la place des langues vivantes"],
  met:["devenir {conseiller|conseillère} en voyages","travailler dans un office de tourisme","travailler dans l'hôtellerie ou l'événementiel"]},
 btsbanque:{lab:"BTS Banque – Conseiller de clientèle (particuliers)",nom:"le BTS Banque, conseiller de clientèle",fem:0,en:"en BTS",
  att:["le conseil aux clients particuliers, du compte bancaire au crédit","l'alternance, très présente dans cette formation","la découverte des produits bancaires et d'assurance"],
  met:["devenir {conseiller|conseillère} de clientèle en agence bancaire","évoluer vers le conseil en patrimoine","poursuivre en licence professionnelle banque"]},
 btssio:{lab:"BTS SIO – Services informatiques aux organisations",nom:"le BTS Services informatiques aux organisations",fem:0,en:"en BTS",
  att:["le développement d'applications ou l'administration de réseaux, selon l'option","la place du numérique dans toutes les organisations","les projets concrets menés en équipe"],
  met:["devenir {développeur|développeuse} d'applications","devenir {technicien|technicienne} systèmes et réseaux","poursuivre en licence ou en école d'informatique"]},
 dcg:{lab:"DCG – Diplôme de comptabilité et de gestion",nom:"le DCG",fem:0,en:"en DCG",
  att:["un programme exigeant qui couvre la comptabilité, le droit, la finance et le management","la reconnaissance du diplôme, qui vaut grade de licence","la première étape vers l'expertise comptable"],
  met:["poursuivre en DSCG puis vers l'expertise comptable","devenir {auditeur|auditrice} ou {contrôleur|contrôleuse} de gestion","travailler en cabinet d'expertise comptable"]},
 ect:{lab:"CPGE ECT – prépa économique et commerciale, voie technologique",nom:"la classe préparatoire ECT",fem:1,en:"en prépa",
  att:["la préparation aux concours des écoles de commerce, avec des places réservées aux bacheliers technologiques","l'exigence et la culture générale que la prépa permet d'acquérir","l'encadrement en petits effectifs et le suivi personnalisé","le prolongement direct de mes cours de management et d'économie-droit"],
  met:["intégrer une grande école de commerce","travailler ensuite dans le conseil, la finance ou le marketing","exercer des responsabilités de management"]},
 liceg:{lab:"Licence Économie et gestion",nom:"la licence Économie et gestion",fem:1,en:"en licence",
  att:["l'approfondissement de l'économie et de la gestion","la progressivité des choix de spécialisation","l'autonomie qu'apprend l'université"],
  met:["poursuivre en master de gestion","préparer un concours de la fonction publique","travailler dans la finance ou le contrôle de gestion"]},
 licaes:{lab:"Licence AES – Administration économique et sociale",nom:"la licence Administration économique et sociale",fem:1,en:"en licence",
  att:["la pluridisciplinarité : droit, économie, gestion et sciences sociales","la continuité avec les matières de la série STMG","la préparation aux métiers de l'administration et des ressources humaines"],
  met:["préparer un concours de la fonction publique","travailler dans les ressources humaines","poursuivre en master"]},
 licdroit:{lab:"Licence de droit",nom:"la licence de droit",fem:1,en:"en licence",
  att:["la découverte du droit civil, constitutionnel et pénal","le prolongement de mes cours de droit en STMG","l'exigence du raisonnement juridique"],
  met:["devenir {juriste|juriste} en entreprise","préparer un concours de la fonction publique","poursuivre en master de droit"]},
 ecole:{lab:"Bachelor ou école de commerce post-bac",nom:"votre programme",fem:0,en:"dans cette formation",
  att:["les stages et l'expérience à l'international","la pédagogie par projets","la spécialisation progressive"],
  met:["travailler dans le marketing ou le commerce","travailler à l'international","créer un jour mon entreprise"]},
 autre:{lab:"Autre formation (je l'écris moi-même)",nom:"cette formation",fem:1,en:"dans cette formation",att:[],met:[]}
};
const STMG_CHIPS=["l'étude de gestion de 1re","le calcul du seuil de rentabilité","l'analyse d'un bilan","la fidélisation de la clientèle","la motivation des salariés","la protection des données personnelles","la responsabilité sociétale des entreprises","la préparation de mon Grand oral"];
const EXP_CHIPS=["un stage d'observation en entreprise","un job d'été","un engagement bénévole dans une association","la pratique d'un sport en club","mon rôle de {délégué|déléguée} de classe","l'aide que j'apporte dans le commerce de ma famille","du baby-sitting régulier"];
const APP_CHIPS=["à travailler en équipe","à m'adapter à des personnes très différentes","à gérer mon temps","à prendre la parole devant un groupe","à respecter des consignes précises","à garder mon calme dans l'urgence"];
const QUAL=["{rigoureux|rigoureuse}","{organisé|organisée}","{curieux|curieuse}","{persévérant|persévérante}","autonome","à l'aise à l'oral","à l'aise avec les chiffres","à l'aise avec les outils numériques","{créatif|créative}","{sérieux|sérieuse}","dynamique","à l'écoute des autres"];
const DEM=[["jpo","je me suis {rendu|rendue} aux journées portes ouvertes"],["etu","j'ai échangé avec des étudiants de la formation"],["imm","j'ai participé à une journée d'immersion"],["fiche","j'ai étudié la fiche Parcoursup et le site de l'établissement"],["salon","je suis {allé|allée} à un salon de l'orientation"],["pro","j'ai rencontré des professionnels du secteur"]];

// ---------- état ----------
let S=store.get("pfm",{});
const save=()=>store.set("pfm",S);
const g=s=>String(s).replace(/\{([^|}]*)\|([^}]*)\}/g,(m,a,b)=>S.genre==="f"?b:a);
const list=a=>a.length<2?(a[0]||""):a.some(x=>x.includes(","))?a.slice(0,-1).join(", ")+", ainsi que "+a[a.length-1]:a.slice(0,-1).join(", ")+" et "+a[a.length-1];
const cap=s=>s?s.charAt(0).toUpperCase()+s.slice(1):s;
const trimDot=s=>String(s||"").trim().replace(/[.;\s]+$/,"");
const lower1=s=>{s=trimDot(s);return /^(J'|Je |Mes |Mon |Ma |Le |La |Les |L'|Un |Une |Des |Du |Que |Qu'|Il |Elle |On |Depuis |Grâce |En |Au |Aux |Dans |Pendant |Lors )/.test(s)?s.charAt(0).toLowerCase()+s.slice(1):s};
let seed=store.get("pfm_seed",0);
const pick=(arr,k)=>arr[(seed+k)%arr.length];

function build(){
 const f=F[S.type]; if(!f) return {err:"Choisis d'abord la formation visée (question 1)."};
 if(!S.genre) return {err:"Indique comment accorder ta lettre (question 1) : au féminin ou au masculin."};
 if(!S.spe) return {err:"Indique ton enseignement spécifique (question 3)."};
 const court=!!S.court;
 let nom=S.type==="autre"?trimDot(S.nomLibre):f.nom;
 if(S.type==="autre"&&!nom) return {err:"Écris le nom de la formation visée (question 1)."};
 if(S.type==="ecole"&&S.nomLibre) nom=trimDot(S.nomLibre);
 const fem=S.type==="autre"?(/^(la|une)\s/i.test(nom)?1:0):f.fem;
 const etab=trimDot(S.etab);
 const nomE=nom+(etab?` ${fem?"proposée":"proposé"} par ${etab}`:"")+(S.alt?" en apprentissage":"");
 const att=[...(S.att||[]),trimDot(S.attLibre)].filter(Boolean).map(lower1);
 const en=f.en, P=[];
 // 1. Accroche
 const spe=SPE[S.spe].lab;
 const a=att.length?list(att):"";
 const p1=[
  `Élève de terminale STMG (enseignement spécifique ${spe}), je souhaite intégrer ${nomE}.`+(a?` Ce qui m'attire particulièrement, c'est ${a}.`:""),
  `Actuellement en terminale STMG, spécialité ${spe}, je présente ma candidature à ${nomE}.`+(a?g(` Je suis particulièrement {attiré|attirée} par ${a}.`):""),
  `Je souhaite rejoindre ${nomE} à la rentrée 2027.`+(a?g(` Élève de terminale STMG (${spe}), je suis {attiré|attirée} par ${a}.`):` Je suis en terminale STMG, spécialité ${spe}.`)];
 P.push(pick(p1,0).replace(/à le /g,"au ").replace(/à les /g,"aux ").replace(/de le /g,"du "));
 // 2. STMG
 let p2=court?SPE[S.spe].c:SPE[S.spe].l;
 const st=[...(S.stmg||[]),trimDot(S.stmgLibre)].filter(Boolean).map(lower1);
 if(st.length) p2+=` J'ai particulièrement aimé travailler sur ${list(st)}`+(S.stmgPourquoi?` : ${lower1(S.stmgPourquoi)}.`:".");
 if(!court) p2+=pick([` Ces bases me seront directement utiles ${en}.`,` Je sais que ces acquis me serviront ${en}.`,""],1);
 P.push(p2);
 // 3. Expérience et qualités
 let p3="";
 const ex=[...(S.exp||[]).map(g),trimDot(S.expLibre)].filter(Boolean).map(lower1);
 const ap=[...(S.app||[]),trimDot(S.appLibre)].filter(Boolean).map(lower1);
 if(ex.length){
  p3+=pick(["J'ai aussi une première expérience concrète grâce à ","En dehors du lycée, j'ai acquis de l'expérience grâce à ","Je me suis également construit{|e} grâce à "].map(g),2)+list(ex);
  p3+=ap.length?`, qui m'${ex.length>1?"ont":"a"} appris ${list(ap)}.`:".";
 }
 const q=(S.qual||[]).map(g);
 if(q.length){
  const preuve=trimDot(S.preuve);
  p3+=(p3?" ":"")+`Je suis ${list(q)}`+(preuve?` : ${lower1(preuve)}.`:`, des qualités utiles ${en}.`);
 }
 if(p3) P.push(p3);
 // 4. Démarches
 const dm=DEM.filter(d=>(S.dem||[]).includes(d[0])).map(d=>g(d[1]));
 if(dm.length||S.demLibre){
  let p4="";
  if(dm.length) p4=pick(["Pour vérifier que cette formation me correspond, ","Pour mieux connaître la formation, ","Avant de faire ce choix, "],4)+list(dm)+".";
  if(S.demLibre&&!(court&&dm.length)) p4+=(p4?" ":"")+pick(["J'y ai notamment appris ","J'ai ainsi découvert "],5)+lower1(S.demLibre)+".";
  P.push(p4);
 }
 // 5. Alternance / point à expliquer
 let p5="";
 if(S.alt) p5+="La formation en apprentissage me permettra de mettre immédiatement mes cours en pratique en entreprise"+(S.altLibre?` ; ${lower1(S.altLibre)}.`:".");
 if(S.faible) p5+=(p5?" ":"")+`Je sais que ${lower1(S.faible)}`+(S.action?`, mais ${lower1(S.action)}.`:".");
 if(p5) P.push(p5);
 // 6. Projet + conclusion
 const pr=trimDot(S.projetLibre)||(S.projet?g(S.projet):"");
 let p6=pr?pick([`À plus long terme, je souhaite ${lower1(pr)}.`,`Mon objectif est ensuite de ${lower1(pr)}.`,`Après cette formation, j'aimerais ${lower1(pr)}.`],6):"";
 if(!court) p6+=(p6?" ":"")+g(pick(["{Motivé|Motivée} et {prêt|prête} à m'investir pleinement, je serais très {heureux|heureuse} de rejoindre votre formation.","Je suis {convaincu|convaincue} que cette formation correspond à mon projet, et je m'y investirai avec sérieux.","Rejoindre votre formation serait pour moi une étape décisive, et je suis {prêt|prête} à fournir le travail nécessaire."],7));
 if(p6) P.push(p6);
 return {txt:P.map(p=>p.replace(/\s+/g," ").replace(/ ([.,])/g,"$1").replace(/\.\./g,".").trim()).filter(Boolean).join("\n\n")};
}

// ---------- rendu ----------
const TABS=[["methode","🧭 La méthode"],["exemples","📄 Exemples commentés"],["assistant","✍️ Mon assistant de rédaction"],["autres","📌 Autres projets"]];
function page(tab){
 tab=TABS.some(t=>t[0]===tab)?tab:"methode";
 let body=tab==="methode"?methode():tab==="exemples"?exemples():tab==="assistant"?assistant():autres();
 if(tab==="assistant") setTimeout(aInit,0);
 if(tab==="autres") setTimeout(oInit,0);
 if(tab==="methode") setTimeout(mInit,0);
 return hero("Mon projet de formation motivé","La « lettre de motivation » de Parcoursup : la méthode, des exemples commentés pour des élèves de STMG, un assistant qui t'aide à trouver tes idées et te propose un premier jet… et tout sur la rubrique « Autres projets ».","1488998427799-e3362cec87c3",`<a href="#/">Accueil</a> › <a href="#/parcoursup">Parcoursup</a> › Projet motivé`,`<div class="row mt"><a class="btn gold" href="#/projet-motive/assistant">✍️ Rédiger ma lettre avec l'assistant</a><a class="btn ghost" href="#/parcoursup">Le tutoriel Parcoursup</a></div>`)+
 `<section class="blk"><div class="wrap"><div class="tabs">${TABS.map(([t,l])=>`<button class="${t===tab?"on":""}" data-go="#/projet-motive/${t}">${l}</button>`).join("")}</div>${body}</div></section>`;
}

function methode(){
 const crit=store.get("pfm_grille",[]);
 const G=["Ma lettre fait moins de 1 500 caractères, espaces compris.","Le nom exact de la formation (et de l'établissement) apparaît.","J'explique ce qui m'attire précisément, avec un élément que j'ai trouvé sur la fiche ou aux portes ouvertes.","Je relie la formation à ce que j'ai appris en STMG (enseignement spécifique, notion, étude, projet).","Chaque qualité que je cite est prouvée par un exemple.","Je montre comment je me suis renseigné(e).","J'indique mon projet après la formation, même s'il n'est pas définitif.","Il n'y a aucune phrase qui pourrait être copiée telle quelle dans la lettre d'un autre élève.","Je n'ai copié aucun modèle trouvé sur Internet.","J'ai fait relire ma lettre (orthographe, clarté) par un professeur ou un proche."];
 return `<div class="note coral"><b>D'abord : est-ce qu'on te la demande ?</b>Depuis la session 2026, Parcoursup ne demande la lettre de motivation (le « projet de formation motivé ») <b>que pour les formations qui en ont besoin</b>. Ouvre chaque fiche formation : si un projet motivé est demandé, il est obligatoire pour confirmer ce vœu avant le <b>jeudi 1er avril 2027 à 23 h 59</b>. Les formations sélectives (BTS, BUT, prépas, écoles) le demandent souvent : il compte vraiment dans l'examen de ton dossier.</div>
 <div class="grid g4">${[["📏","1 500 caractères","Espaces compris, soit 10 à 15 lignes. Quelques formations (certaines prépas, les IFSI) acceptent un texte plus long : c'est indiqué sur la fiche."],["🎯","Un texte par vœu","Chaque formation reçoit uniquement la lettre écrite pour elle. Une lettre « passe-partout » se repère tout de suite."],["🔒","Un texte simple","Pas de mise en forme, pas d'en-tête, pas d'adresse. Une formule d'appel n'est pas nécessaire : chaque caractère compte."],["🗓️","Avant le 1er avril 2027","Tu peux formuler tes vœux jusqu'au 11 mars, puis compléter et confirmer jusqu'au 1er avril. N'attends pas la dernière semaine."]].map(r=>`<div class="card pad"><div class="dimico">${r[0]}</div><h3 style="font-size:17px">${r[1]}</h3><p class="small">${r[2]}</p></div>`).join("")}</div>

 <h2 class="mt">Le plan en 4 temps</h2>
 <div class="grid g2">${[["1","Pourquoi cette formation ?","Ce qui t'attire précisément : un enseignement, un parcours, les stages, l'alternance, un projet tutoré. Montre que tu as lu la fiche et que tu sais ce qu'on y fait."],["2","Pourquoi toi ?","Ce que la série STMG t'a apporté (ton enseignement spécifique, une notion, l'étude de gestion de 1re, le Grand oral) et tes qualités, chacune prouvée par un exemple : stage, job, sport, association, rôle de délégué."],["3","Comment t'es-tu renseigné(e) ?","Portes ouvertes, échange avec des étudiants, immersion, salon, fiche Parcoursup. Dis ce que tu y as appris : c'est la preuve que ton choix est réfléchi."],["4","Et après ?","Le métier ou la poursuite d'études que tu vises. Tu as le droit d'hésiter : dis plutôt quels domaines t'attirent."]].map(s=>`<div class="card pad step"><div class="stn">${s[0]}</div><h3 style="font-size:18px">${s[1]}</h3><p class="small">${s[2]}</p></div>`).join("")}</div>
 <div class="note teal"><b>Le secret : du concret</b>Une formation lit des centaines de lettres. Celle qu'on retient contient <b>des faits</b> : un chiffre, un nom de projet, une expérience, une rencontre. « J'ai calculé le seuil de rentabilité d'un food-truck en 1re » dit bien plus que « j'aime la gestion ».</div>

 <h2 class="mt">Avant / après : 5 phrases à transformer</h2>
 <div class="prose">${[["Je suis très motivé par votre formation qui est très intéressante.","Ce qui m'attire dans le BUT TC, ce sont les projets menés pour de vraies entreprises : je veux apprendre en faisant."],["Depuis toute petite, je suis passionnée par la gestion.","C'est en calculant le seuil de rentabilité d'un food-truck en 1re que j'ai compris que la gestion m'intéressait vraiment."],["Je suis sérieux, motivé, dynamique, rigoureux, organisé et autonome.","Je suis rigoureux : depuis un an, je tiens seul le planning des matchs et des transports de mon club de handball."],["Votre BTS m'intéresse car il est proche de chez moi.","Le BTS NDRC m'attire parce qu'il donne une grande place au digital dans la relation client, que j'ai découvert en mercatique."],["Madame, Monsieur, je me permets de vous adresser ma candidature pour votre formation.","Élève de terminale STMG (mercatique), je souhaite intégrer le BTS MCO en apprentissage. (Va droit au but : 70 caractères économisés.)"]].map(r=>`<div class="ba"><span class="bad">À éviter</span>${esc(r[0])}<br><span class="good">Mieux</span>${esc(r[1])}</div>`).join("")}</div>

 <h2 class="mt">Les erreurs qui coûtent cher</h2>
 <div class="grid g3">${[["Copier un modèle d'Internet","Les formations connaissent ces modèles par cœur. Inspire-toi de la structure, jamais des phrases."],["Se tromper de formation","Garder le nom d'une autre formation après un copier-coller est l'erreur la plus fréquente… et la plus éliminatoire."],["Parler de soi sans parler de la formation","« Je suis motivé » ne suffit pas : dis motivé par quoi, dans cette formation-là."],["Raconter sa vie","Une expérience = une phrase + ce qu'elle t'a appris. Le détail va dans la rubrique « Activités et centres d'intérêt »."],["Les fautes","Rédige dans un traitement de texte, utilise le correcteur, fais relire. Une lettre sans faute montre ton sérieux."],["Écrire « élève » au lieu de « étudiant »","Dans le supérieur, tu seras étudiant(e) ; et on parle de « formation », pas de « classe »."]].map(r=>`<div class="card pad"><h3 style="font-size:17px">❌ ${r[0]}</h3><p class="small">${r[1]}</p></div>`).join("")}</div>

 <h2 class="mt">✅ Ma grille de relecture</h2>
 <div class="prose checks2" id="pfm-grille">${G.map((c,i)=>`<label><input type="checkbox" data-gi="${i}" ${crit.includes(i)?"checked":""}> ${esc(c)}</label>`).join("")}<p class="mut small mt" id="pfm-gs"></p></div>
 <div class="note sun"><b>Et la rubrique « Activités et centres d'intérêt » ?</b>Elle est facultative, mais c'est l'endroit idéal pour détailler tes expériences (job, bénévolat, sport, engagement, séjour à l'étranger) : elle est la même pour tous tes vœux. Ta lettre peut alors rester courte et ciblée sur la formation.</div>
 <div class="row mt"><a class="btn pri" href="#/projet-motive/exemples">Voir des exemples commentés →</a><a class="btn gold" href="#/projet-motive/assistant">✍️ Passer à l'assistant</a></div>`;
}
function mInit(){
 const box=$("#pfm-grille"); if(!box) return;
 const up=()=>{const c=[...box.querySelectorAll("input")].filter(i=>i.checked).map(i=>+i.dataset.gi);store.set("pfm_grille",c);$("#pfm-gs").textContent=`${c.length}/10 critères validés`+(c.length===10?" : ta lettre est prête à être collée dans Parcoursup !":".")};
 box.querySelectorAll("input").forEach(i=>i.onchange=up); up();
}

const EX=[
 {t:"BUT GEA",who:"Inès, terminale STMG gestion et finance",img:"1554224155-6726b3ff858f",
  txt:"Élève de terminale STMG, enseignement spécifique gestion et finance, je souhaite intégrer le BUT Gestion des entreprises et des administrations de l'IUT d'Aix-Marseille. Ce qui m'attire, c'est la polyvalence de la formation et la possibilité de choisir en 2e année le parcours contrôle de gestion et pilotage de la performance.\n\nEn gestion et finance, j'ai appris à analyser un bilan et à calculer un seuil de rentabilité. J'ai particulièrement aimé l'étude menée en classe sur une boulangerie : j'ai compris que les chiffres servent à prendre des décisions, pas seulement à les constater.\n\nDepuis deux ans, je tiens la caisse le samedi dans l'épicerie de mon oncle. Cette expérience m'a rendue rigoureuse et fiable : je dois justifier chaque écart de caisse en fin de journée.\n\nAux journées portes ouvertes, j'ai échangé avec deux étudiantes de 2e année qui m'ont expliqué le rythme des projets tutorés et l'importance du travail régulier. Cette rencontre m'a confortée dans mon choix.\n\nMes résultats en mathématiques sont encore fragiles, mais je fais chaque semaine des exercices de calcul de gestion et ma moyenne progresse depuis le deuxième trimestre.\n\nÀ terme, je souhaite devenir contrôleuse de gestion dans une entreprise de la région. Motivée et organisée, je suis prête à m'investir pleinement dans votre formation.",
  pq:["Le parcours visé en 2e année montre qu'elle a lu la fiche de la formation.","Une notion de STMG précise (le seuil de rentabilité) et ce qu'elle en a compris.","Une seule qualité, prouvée par une expérience très concrète (les écarts de caisse).","Un point faible assumé, accompagné d'une action et d'un progrès.","Un métier visé cohérent avec le parcours choisi."]},
 {t:"BTS MCO en apprentissage",who:"Yanis, terminale STMG mercatique",img:"1556740738-b6a63e27c4df",
  txt:"Actuellement en terminale STMG, spécialité mercatique, je présente ma candidature au BTS Management commercial opérationnel en apprentissage. Je veux apprendre le métier de manager de point de vente sur le terrain, au contact des clients et d'une équipe.\n\nLa mercatique m'a appris à analyser le comportement du consommateur et à réfléchir à l'aménagement d'un magasin. Pour mon Grand oral, je travaille sur la question : « Le magasin physique a-t-il encore un avenir face au commerce en ligne ? ». Ce sujet rejoint directement le programme du BTS.\n\nDepuis l'été dernier, je suis employé polyvalent dans un supermarché le week-end. J'y ai appris à mettre en rayon, à renseigner les clients et à rester efficace aux heures d'affluence. Mon responsable m'a confié le suivi d'un rayon pendant ses congés, ce qui m'a donné envie d'aller plus loin.\n\nAu salon de l'apprentissage, j'ai rencontré deux apprentis de la formation. J'ai déjà envoyé une dizaine de candidatures à des enseignes de Marseille et d'Aubagne, et deux entretiens sont prévus.\n\nDynamique et persévérant, je souhaite devenir chef de rayon puis directeur de magasin. Je suis convaincu que l'alternance est la meilleure voie pour y parvenir.",
  pq:["L'objectif est posé dès la 2e phrase : le métier visé et le choix de l'alternance.","Le lien avec le Grand oral montre un intérêt réel et durable pour le commerce.","L'expérience est racontée avec des tâches précises et une responsabilité confiée.","Pour l'apprentissage, il prouve qu'il a déjà commencé à chercher une entreprise : c'est décisif.","Les qualités sont peu nombreuses et appuyées sur ce qui précède."]},
 {t:"Prépa ECT",who:"Léa, terminale STMG ressources humaines et communication",img:"1481627834876-b7833e8f5570",
  txt:"Élève de terminale STMG, spécialité ressources humaines et communication, je candidate à la classe préparatoire ECT de votre lycée. Mon objectif est d'intégrer une école de commerce, et la prépa est pour moi la voie la plus formatrice pour y parvenir.\n\nLe management et l'économie-droit sont mes matières préférées : j'aime comprendre comment les entreprises décident, et en débattre. En ressources humaines, j'ai mené une étude sur la qualité de vie au travail dans une clinique marseillaise, qui m'a appris à conduire un entretien et à présenter des résultats à l'oral.\n\nJe sais que la prépa demande un travail intense et je m'y prépare : chaque semaine, je lis un article de presse économique que je résume dans un carnet, et mes résultats sont réguliers dans toutes les matières.\n\nJ'ai assisté à un cours en première année d'ECT et j'ai échangé avec une ancienne élève, aujourd'hui en école de commerce, qui m'a décrit le rythme des colles et l'entraide entre élèves. Cette rencontre m'a convaincue.\n\nCurieuse, persévérante et à l'aise à l'oral grâce à mon rôle de déléguée, j'aimerais travailler plus tard dans le conseil en ressources humaines. Je suis prête à fournir tout le travail nécessaire pour réussir les concours.",
  pq:["Elle montre qu'elle connaît les exigences de la prépa et prouve qu'elle s'y prépare déjà (le carnet de presse).","L'étude réalisée en RHC montre des compétences utiles en prépa : enquêter, synthétiser, s'exprimer.","L'échange avec une ancienne élève donne des détails vrais (les colles, l'entraide).","Le projet professionnel reste ouvert, mais cohérent avec son enseignement spécifique."]}
];
function exemples(){
 return `<div class="note sun"><b>Ces lettres sont des exemples, pas des modèles à copier</b>Les élèves sont imaginaires. Observe <b>comment</b> chaque lettre est construite, puis écris la tienne avec tes propres expériences : une formation repère tout de suite un texte recopié.</div>
 ${EX.map((e,i)=>`<div class="grid g2 mt" style="align-items:start"><div class="prose"><div class="row" style="justify-content:space-between"><h3 style="margin:0;border:0">${esc(e.t)}</h3><span class="chip">${e.txt.length} caractères</span></div><p class="mut small">${esc(e.who)}</p>${e.txt.split("\n\n").map(p=>`<p>${esc(p)}</p>`).join("")}</div>
 <div><div class="card"><div class="ph" style="background-image:url('${IMG(e.img,700,300)}')"></div><div class="bd"><h3>Pourquoi ça marche</h3><ul class="small">${e.pq.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div></div></div></div>`).join("")}
 <div class="row mt"><a class="btn gold" href="#/projet-motive/assistant">✍️ À moi : rédiger ma lettre avec l'assistant</a></div>`;
}

// ---------- assistant ----------
function chipRow(key,arr,max){
 const sel=S[key]||[];
 return `<div class="chips pchips" data-key="${key}" data-max="${max||99}">${arr.map(v=>`<button type="button" class="pchip ${sel.includes(v)?"on":""}" data-v="${esc(v)}">${esc(g(v))}</button>`).join("")}</div>`;
}
function field(key,ph,big){return big?`<textarea class="jt" data-f="${key}" placeholder="${esc(ph)}">${esc(S[key]||"")}</textarea>`:`<input class="gi" data-f="${key}" placeholder="${esc(ph)}" value="${esc(S[key]||"")}">`}
function aQuestions(){
 const f=F[S.type];
 const N=(n,t,help)=>`<div class="q"><div class="qh"><span class="n">${n}</span>${t}</div>${help?`<p class="small mut" style="margin:.4em 0">${help}</p>`:""}`;
 return `
 ${N(1,"Quelle formation vises-tu ?","Une lettre = un vœu. Pour un autre vœu, enregistre ta lettre, change la formation et régénère.")}
  <div class="grid2c"><label class="small"><b>Formation</b><select class="gi" data-f="type"><option value="">— Choisis —</option>${Object.entries(F).map(([k,v])=>`<option value="${k}" ${S.type===k?"selected":""}>${esc(v.lab)}</option>`).join("")}</select></label>
  <label class="small"><b>Établissement</b> (avec l'article : « l'IUT d'Aix-Marseille », « le lycée … »)${field("etab","ex. : l'IUT d'Aix-Marseille")}</label></div>
  ${S.type==="autre"||S.type==="ecole"?`<label class="small"><b>Nom de la formation</b> (avec l'article : « la licence … », « le bachelor … »)${field("nomLibre","ex. : le bachelor Marketing et commerce")}</label>`:""}
  <div class="row mt small"><label><input type="checkbox" data-f="alt" ${S.alt?"checked":""}> Je candidate en apprentissage (alternance)</label>
  <span>Accorder ma lettre :</span><label><input type="radio" name="pg" data-f="genre" value="f" ${S.genre==="f"?"checked":""}> au féminin</label><label><input type="radio" name="pg" data-f="genre" value="m" ${S.genre==="m"?"checked":""}> au masculin</label></div></div>
 ${N(2,"Qu'est-ce qui t'attire précisément dans cette formation ?","Clique sur une ou deux idées, ou écris la tienne (en commençant par « la », « le », « les »…). Une idée trouvée sur la fiche Parcoursup ou aux portes ouvertes vaut de l'or.")}
  ${f&&f.att.length?chipRow("att",f.att,2):`<p class="small mut">${f?"Écris ton idée ci-dessous.":"Choisis d'abord la formation pour voir des idées."}</p>`}${field("attLibre","Mon idée : ex. « le parcours contrôle de gestion proposé en 2e année »")}</div>
 ${N(3,"Ce que la série STMG t'a apporté","Ton enseignement spécifique de terminale, puis un thème, une étude ou un projet qui t'a plu.")}
  <div class="row small">${Object.entries(SPE).map(([k,v])=>`<label><input type="radio" name="ps" data-f="spe" value="${k}" ${S.spe===k?"checked":""}> ${esc(v.lab)}</label>`).join("")}</div>
  <p class="small" style="margin:.6em 0 .3em"><b>Un thème ou un projet de STMG qui t'a plu</b> (1 ou 2)</p>${chipRow("stmg",STMG_CHIPS,2)}${field("stmgLibre","Ou le tien : ex. « l'étude sur la boulangerie de mon quartier »")}
  <p class="small" style="margin:.6em 0 .3em"><b>Ce que tu en as retenu</b> (facultatif)</p>${field("stmgPourquoi","ex. : j'ai compris que les chiffres servent à prendre des décisions")}</div>
 ${N(4,"Une expérience qui te ressemble","Stage, job, bénévolat, sport, rôle de délégué(e), aide dans un commerce familial… et ce qu'elle t'a appris.")}
  ${chipRow("exp",EXP_CHIPS,2)}${field("expLibre","Ou la tienne : ex. « un job d'été au service client d'une agence de voyages »")}
  <p class="small" style="margin:.6em 0 .3em"><b>Elle m'a appris…</b></p>${chipRow("app",APP_CHIPS,2)}${field("appLibre","Ou écris : ex. « à expliquer calmement une facture à un client mécontent »")}</div>
 ${N(5,"Tes qualités (3 au maximum)… et la preuve","Une qualité sans exemple ne convainc pas. L'exemple est le plus important.")}
  ${chipRow("qual",QUAL,3)}${field("preuve","Un exemple qui le prouve : ex. « depuis un an, je tiens seul le planning de mon club de handball »")}</div>
 ${N(6,"Comment t'es-tu renseigné(e) ?","Coche ce que tu as vraiment fait (ou que tu feras avant le 1er avril : il y a des portes ouvertes de janvier à mars).")}
  <div class="checks">${DEM.map(d=>`<label><input type="checkbox" data-dem="${d[0]}" ${(S.dem||[]).includes(d[0])?"checked":""}> ${esc(cap(g(d[1])))}</label>`).join("")}</div>
  ${field("demLibre","Ce que tu y as appris : ex. « que les étudiants mènent un projet pour une association dès le premier semestre »")}</div>
 ${N(7,"Et après ?","Un métier, un domaine ou une poursuite d'études. Tu as le droit d'hésiter.")}
  ${f&&f.met.length?`<div class="chips pchips" data-key="projet1">${f.met.map(v=>`<button type="button" class="pchip ${S.projet===v?"on":""}" data-v="${esc(v)}">${esc(g(v))}</button>`).join("")}</div>`:""}${field("projetLibre","Ou le tien : ex. « travailler dans la gestion d'un club sportif professionnel »")}</div>
 ${S.alt?`${N(8,"Spécial apprentissage : où en es-tu de ta recherche d'entreprise ?","Les formations en alternance veulent savoir si tu as commencé à chercher.")}${field("altLibre","ex. : j'ai déjà envoyé huit candidatures à des agences bancaires de Marseille")}</div>`:""}
 ${N(S.alt?9:8,"Un point de ton dossier à expliquer ? (facultatif)","Une matière plus faible, des absences, un changement d'orientation : mieux vaut l'expliquer en une phrase et montrer que tu réagis.")}
  <div class="grid2c">${field("faible","ex. : mes résultats en mathématiques sont encore fragiles")}${field("action","ex. : je fais des exercices chaque semaine et ma moyenne progresse")}</div></div>`;
}
function assistant(){
 return `<div class="note teal"><b>Comment ça marche ?</b>Réponds aux questions : clique sur les idées proposées ou écris les tiennes. Clique ensuite sur <b>« Rédiger ma lettre »</b> : l'assistant assemble tes réponses en un premier jet. <b>C'est un brouillon</b> : relis-le, réécris-le avec tes mots, ajoute des détails vrais. Tes réponses restent uniquement sur cet appareil.</div>
 <div class="grid g2 pfm-grid" style="align-items:start"><div id="pfm-q">${aQuestions()}</div>
 <div class="pfm-side"><div class="prose"><h3 style="margin-top:0">📝 Ma lettre</h3>
  <div class="row"><button class="btn pri" id="pfm-gen">✍️ Rédiger ma lettre</button><button class="btn sm light" id="pfm-var">🔀 Autre formulation</button><label class="small"><input type="checkbox" id="pfm-court" ${S.court?"checked":""}> version courte</label></div>
  <div id="pfm-err"></div>
  <textarea id="pfm-txt" class="jt" style="min-height:360px;margin-top:12px" placeholder="Ta lettre apparaîtra ici. Tu peux ensuite la modifier directement.">${esc(S.texte||"")}</textarea>
  <div class="pfm-count" id="pfm-cnt"></div>
  <div class="row mt"><button class="btn sm ok" id="pfm-copy">📋 Copier</button><button class="btn sm light" id="pfm-save">💾 Enregistrer dans mes lettres</button><button class="btn sm light" id="pfm-dl">⬇️ Télécharger (.txt)</button></div>
  <div id="pfm-tips" class="small mt"></div></div>
  <div class="prose mt"><h3 style="margin-top:0">📚 Mes lettres enregistrées</h3><div id="pfm-list"></div></div></div></div>`;
}
function aInit(){
 const q=$("#pfm-q"); if(!q) return;
 const bind=()=>{
  q.querySelectorAll("[data-f]").forEach(e=>{
   const ev=e.tagName==="SELECT"||e.type==="checkbox"||e.type==="radio"?"onchange":"oninput";
   e[ev]=()=>{const k=e.dataset.f;S[k]=e.type==="checkbox"?e.checked:e.value;save();
    if(k==="type"){S.att=[];S.projet="";save();redraw()} else if(k==="alt"||k==="genre") redraw();};
  });
  q.querySelectorAll(".pchips").forEach(row=>row.querySelectorAll(".pchip").forEach(b=>b.onclick=()=>{
   const key=row.dataset.key,v=b.dataset.v;
   if(key==="projet1"){S.projet=S.projet===v?"":v;save();row.querySelectorAll(".pchip").forEach(x=>x.classList.toggle("on",x.dataset.v===S.projet));return}
   let a=S[key]||[];const max=+row.dataset.max;
   if(a.includes(v)) a=a.filter(x=>x!==v); else {a.push(v);if(a.length>max)a.shift()}
   S[key]=a;save();row.querySelectorAll(".pchip").forEach(x=>x.classList.toggle("on",a.includes(x.dataset.v)));
  }));
  q.querySelectorAll("[data-dem]").forEach(c=>c.onchange=()=>{S.dem=[...q.querySelectorAll("[data-dem]")].filter(x=>x.checked).map(x=>x.dataset.dem);save()});
 };
 const redraw=()=>{const y=window.scrollY;q.innerHTML=aQuestions();bind();window.scrollTo(0,y)};
 bind();
 const ta=$("#pfm-txt");
 const count=()=>{const n=ta.value.length,c=$("#pfm-cnt");
  c.className="pfm-count "+(n>MAX?"ko":n>1300?"mid":"ok");
  c.innerHTML=`<b>${n}</b> / ${MAX} caractères (espaces compris)`+(n>MAX?` · <b>${n-MAX} de trop</b> : coche « version courte » ou raccourcis une phrase.`:n&&n<700?" · un peu court : ajoute un exemple concret.":"");
  S.texte=ta.value;save(); tips();};
 const tips=()=>{const t=ta.value,w=[];
  if(!t){$("#pfm-tips").innerHTML="";return}
  if(/\[|\{|…\s*$/.test(t)) w.push("Il reste un passage à compléter.");
  if(F[S.type]&&S.type!=="autre"&&!S.etab) w.push("Ajoute le nom de l'établissement (question 1) : la lettre paraîtra plus personnelle.");
  if(!(S.preuve||"").trim()&&(S.qual||[]).length) w.push("Tes qualités n'ont pas encore d'exemple (question 5).");
  if(!(S.demLibre||"").trim()) w.push("Dis ce que tu as appris en te renseignant (question 6) : c'est souvent ce qui fait la différence.");
  if(/très motivée?|passionnée? depuis/i.test(t)) w.push("Évite les formules toutes faites (« très motivé », « passionné depuis toujours »).");
  $("#pfm-tips").innerHTML=w.length?`<div class="note sun" style="margin:0"><b>Pour aller plus loin</b><ul style="margin:0;padding-left:20px">${w.map(x=>`<li>${x}</li>`).join("")}</ul></div>`:`<div class="note teal" style="margin:0"><b>Bonne base !</b>Relis-la à voix haute, remplace chaque phrase qui sonne « générique » par un fait vrai, puis vérifie-la avec la <a href="#/projet-motive/methode">grille de relecture</a>.</div>`;};
 const gen=()=>{const r=build();
  if(r.err){$("#pfm-err").innerHTML=`<div class="note coral" style="margin:10px 0 0"><b>Il manque une information</b>${r.err}</div>`;return}
  $("#pfm-err").innerHTML="";
  if(ta.value&&S.texteGen!==ta.value&&!confirm("Tu as modifié ta lettre. La remplacer par une nouvelle version ?")) return;
  ta.value=r.txt;S.texteGen=r.txt;count();};
 $("#pfm-gen").onclick=gen;
 $("#pfm-var").onclick=()=>{seed=(seed+1)%997;store.set("pfm_seed",seed);gen()};
 $("#pfm-court").onchange=e=>{S.court=e.target.checked;save();if(S.texte===S.texteGen||!S.texte)gen()};
 ta.oninput=count;
 $("#pfm-copy").onclick=()=>{ta.select();try{navigator.clipboard.writeText(ta.value).then(()=>flash("Copié !"),()=>{document.execCommand("copy");flash("Copié !")})}catch(e){document.execCommand("copy");flash("Copié !")}};
 const titre=()=>(F[S.type]?(S.type==="autre"||S.type==="ecole")&&S.nomLibre?trimDot(S.nomLibre):F[S.type].lab.split(" – ")[0]:"Ma lettre")+(S.etab?" – "+trimDot(S.etab):"")+(S.alt?" (apprentissage)":"");
 $("#pfm-dl").onclick=()=>{const b=new Blob([ta.value],{type:"text/plain;charset=utf-8"}),a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=("Projet motive - "+titre()).replace(/[^\wÀ-ÿ\- ]+/g,"").trim()+".txt";a.click()};
 $("#pfm-save").onclick=()=>{if(!ta.value.trim())return;const L=store.get("pfm_lettres",[]),t=titre(),i=L.findIndex(x=>x.t===t),o={t,txt:ta.value,d:new Date().toLocaleDateString("fr-FR")};if(i>=0)L[i]=o;else L.push(o);store.set("pfm_lettres",L);drawList();flash("Enregistrée !")};
 const flash=m=>{const c=$("#pfm-cnt");const o=c.innerHTML;c.innerHTML=`<b>✅ ${m}</b>`;setTimeout(count,1200)};
 const drawList=()=>{const L=store.get("pfm_lettres",[]),el=$("#pfm-list");
  el.innerHTML=L.length?L.map((x,i)=>`<div class="ba"><b>${esc(x.t)}</b> <span class="mut small">· ${x.txt.length} car. · ${esc(x.d)}</span><div class="row" style="margin-top:6px"><button class="btn sm light" data-ld="${i}">Ouvrir</button><button class="btn sm light" data-dl="${i}">✕ Supprimer</button></div></div>`).join(""):`<p class="small mut">Aucune lettre enregistrée. Tu peux en garder une par vœu.</p>`;
  el.querySelectorAll("[data-ld]").forEach(b=>b.onclick=()=>{ta.value=L[+b.dataset.ld].txt;S.texteGen=null;count();ta.scrollIntoView({behavior:"smooth",block:"center"})});
  el.querySelectorAll("[data-dl]").forEach(b=>b.onclick=()=>{if(!confirm("Supprimer cette lettre ?"))return;L.splice(+b.dataset.dl,1);store.set("pfm_lettres",L);drawList()});};
 drawList(); count();
}

// ---------- autres projets ----------
const SIT=[["Je candidate aussi à une école (commerce, art, etc.) qui recrute en dehors de Parcoursup.",1],["Je cherche un contrat d'apprentissage pour une formation qui n'est pas sur Parcoursup.",1],["J'envisage d'étudier à l'étranger.",1],["Je pense à un service civique, une année de césure ou un séjour à l'étranger.",2],["Je pourrais chercher un emploi directement après le bac.",2],["J'ai un projet de création d'entreprise.",2],["Je n'ai aucun projet en dehors de mes vœux Parcoursup.",0]];
function autres(){
 const st=store.get("pfm_autres",[]);
 return `<div class="note coral"><b>Ce qui a changé : plus de texte à rédiger</b>Jusqu'en 2025, la rubrique « Ma préférence » demandait un texte de 1 500 caractères. Depuis la session 2026, elle s'appelle <b>« Autres projets »</b> et se résume à <b>deux questions auxquelles on répond par oui ou non</b>. Elle reste <b>obligatoire</b> : sans elle, tes vœux ne peuvent pas être confirmés. Date limite : <b>jeudi 1er avril 2027, 23 h 59</b>. Vérifie en janvier, sur ton dossier, que le format n'a pas encore changé.</div>
 <div class="grid g2"><div class="prose"><h3>Les deux questions (session 2026)</h3><ol><li><b>As-tu candidaté, ou penses-tu candidater, à des formations en dehors de Parcoursup ?</b></li><li><b>As-tu un projet personnel ou professionnel pour la rentrée qui ne passe pas par une formation de Parcoursup ?</b> (un emploi, un service civique, un séjour à l'étranger…)</li></ol>
 <h3>À quoi servent tes réponses ?</h3><ul><li>Elles sont <b>confidentielles</b> : les formations auxquelles tu candidates ne les voient pas. Répondre « oui » ne te pénalise donc jamais.</li><li>Elles aident les services académiques à t'accompagner si tu n'as pas de proposition en juin, notamment la commission d'accès à l'enseignement supérieur (CAES).</li><li>Si tu n'as aucun autre projet, tu réponds simplement « non » aux deux questions… mais tu dois répondre.</li></ul></div>
 <div class="prose"><h3>🧩 Que dois-je répondre ?</h3><p class="small mut">Coche les situations qui te concernent.</p><div class="checks2" id="pfm-sit">${SIT.map((s,i)=>`<label><input type="checkbox" data-si="${i}" ${st.includes(i)?"checked":""}> ${esc(s[0])}</label>`).join("")}</div><div id="pfm-sitr" class="mt"></div></div></div>
 <h2 class="mt">💭 Mes préférences… pour moi</h2>
 <div class="grid g2" style="align-items:start"><div class="prose"><p>Tu n'écris plus de texte de préférences pour Parcoursup, mais <b>réfléchir à tes préférences reste indispensable</b> :</p><ul><li>du <b>4 au 7 juin 2027</b>, tu devras <b>classer tes vœux encore en attente</b> ;</li><li>dès le 1er juin, tu devras accepter ou refuser vite les propositions ;</li><li>c'est aussi ce que ton professeur principal te demandera au conseil de classe.</li></ul><p class="small mut">Note ici ton classement et tes raisons. Ce texte reste sur ton appareil.</p></div>
 <div class="prose"><label class="jl">Mon vœu préféré, et pourquoi :</label><textarea class="jt" data-pref="top" placeholder="ex. : le BUT GEA à Marseille, pour le parcours contrôle de gestion et parce que je peux rester chez mes parents">${esc((store.get("pfm_pref",{}).top)||"")}</textarea>
 <label class="jl">Mon classement de vœux (du préféré au moins préféré) :</label><textarea class="jt" data-pref="ordre" placeholder="1. …&#10;2. …&#10;3. …">${esc((store.get("pfm_pref",{}).ordre)||"")}</textarea>
 <label class="jl">Mon plan B si je n'ai pas de proposition :</label><textarea class="jt" data-pref="planb" placeholder="ex. : phase complémentaire, BTS en alternance, service civique…">${esc((store.get("pfm_pref",{}).planb)||"")}</textarea></div></div>
 <div class="row mt"><a class="btn pri" href="#/parcoursup">← Le tutoriel Parcoursup</a><a class="btn gold" href="#/projet-motive/assistant">✍️ Rédiger mes projets motivés</a></div>`;
}
function oInit(){
 const box=$("#pfm-sit"); if(!box) return;
 const up=()=>{const c=[...box.querySelectorAll("input")].filter(i=>i.checked).map(i=>+i.dataset.si);store.set("pfm_autres",c);
  const q1=c.some(i=>SIT[i][1]===1),q2=c.some(i=>SIT[i][1]===2),none=c.includes(6);
  $("#pfm-sitr").innerHTML=!c.length?"":none&&(q1||q2)?`<div class="note coral" style="margin:0">Tu as coché « aucun projet » et une autre situation : vérifie tes réponses.</div>`:
  `<div class="note teal" style="margin:0"><b>Tes réponses</b>Question 1 (formations hors Parcoursup) : <b>${q1?"OUI":"NON"}</b><br>Question 2 (projet personnel ou professionnel) : <b>${q2?"OUI":"NON"}</b>${q1||q2?`<br><span class="small">Rappel : ces réponses ne sont pas transmises aux formations.</span>`:""}</div>`};
 box.querySelectorAll("input").forEach(i=>i.onchange=up); up();
 document.querySelectorAll("[data-pref]").forEach(t=>t.oninput=()=>{const p=store.get("pfm_pref",{});p[t.dataset.pref]=t.value;store.set("pfm_pref",p)});
}

window.PAGES_PFM={page};
})();
