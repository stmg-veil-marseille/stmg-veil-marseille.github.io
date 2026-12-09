// Boussole d'orientation, tutoriel Parcoursup et Grand Oral – STMG Veil Marseille
// Dates et règles vérifiées en décembre 2026 (Parcoursup 2027, note de service Grand oral du bac technologique, BO spécial n° 4 du 17 septembre 2026).
(function(){

// =================== BOUSSOLE D'ORIENTATION ===================
const DIMS = {
 chiffres:{t:"Gestion, chiffres et finance",ico:"📊",col:"#2b3a8f",
  txt:"Tu aimes que les choses soient justes, tu te sens à l'aise avec les calculs et tu aimes comprendre comment une organisation gagne (ou perd) de l'argent. La spécialité Gestion et finance est faite pour toi.",
  form:[["BUT GEA (parcours GC2F ou CG2P)","#/orientation"],["BTS CG – Comptabilité et gestion","#/orientation"],["DCG (diplôme de comptabilité et de gestion)","#/orientation"],["BTS Banque","#/orientation"],["Prépa ECT (Jean Perrin)","#/orientation"]],
  met:["Comptable","Contrôleur de gestion","Gestionnaire de paie","Conseiller bancaire"],
  q:["Est-ce que j'aime le travail minutieux, même quand il est répétitif ?","Est-ce que je me vois expert(e) d'un domaine précis ?"]},
 commerce:{t:"Commerce, vente et entrepreneuriat",ico:"🤝",col:"#e4572e",
  txt:"Tu aimes convaincre, négocier, relever des défis et voir des résultats concrets. Le contact client et l'esprit d'entreprise te motivent : la spécialité Mercatique et le commerce t'iront bien.",
  form:[["BUT TC – Techniques de commercialisation","#/orientation"],["BTS MCO – Management commercial opérationnel","#/orientation"],["BTS NDRC – Négociation et digitalisation de la relation client","#/orientation"],["Bachelors et écoles de commerce post-bac","#/orientation"]],
  met:["Manager de rayon / de magasin","Commercial / chargé d'affaires","Entrepreneur / créateur d'entreprise"],
  q:["Est-ce que j'accepte d'avoir des objectifs chiffrés à atteindre ?","Est-ce que le terrain me plaît plus que le bureau ?"]},
 humain:{t:"Ressources humaines et management",ico:"👥",col:"#0f7c78",
  txt:"Tu t'intéresses aux autres, à ce qui les motive, à la façon de faire travailler une équipe ensemble. Les métiers des ressources humaines et du management (spécialité RHC) te correspondent.",
  form:[["BUT GEA parcours GPRH (ressources humaines)","#/orientation"],["BTS SAM – Support à l'action managériale","#/orientation"],["BTS GPME – Gestion de la PME","#/orientation"],["Licence AES ou gestion puis master RH","#/orientation"]],
  met:["Chargé de recrutement / RH","Gestionnaire de paie","Assistant de direction / office manager"],
  q:["Est-ce que je sais rester neutre et discret(ète) ?","Est-ce que j'aime organiser le travail des autres ?"]},
 numerique:{t:"Numérique, données et systèmes d'information",ico:"💻",col:"#6a4fb3",
  txt:"Les outils numériques, les données et l'automatisation t'attirent. Tu aimes comprendre comment fonctionne un logiciel et l'améliorer. La spécialité Systèmes d'information de gestion (SIG) t'ouvre des métiers très demandés.",
  form:[["BTS SIO – Services informatiques aux organisations","#/orientation"],["BUT MMI – Métiers du multimédia et de l'internet","#/orientation"],["BUT TC parcours marketing digital","#/orientation"],["Écoles du numérique (ex. La Plateforme_ à Marseille)","#/orientation"]],
  met:["Chargé de marketing digital","Métiers émergents de la gestion"],
  q:["Est-ce que j'aime chercher l'erreur dans un fichier ou une application ?","Est-ce que je suis prêt(e) à me former toute ma vie aux nouveaux outils ?"]},
 logistique:{t:"Logistique, transport et organisation",ico:"🚢",col:"#1368ce",
  txt:"Tu aimes que tout s'enchaîne, planifier, résoudre des problèmes concrets. À Marseille, avec le port, l'aéroport et les plateformes logistiques, les métiers de la supply chain recrutent beaucoup.",
  form:[["BUT MLT – Management de la logistique et des transports","#/orientation"],["BTS GTLA – Gestion des transports et logistique associée","#/orientation"],["Licences pro logistique (après un BTS ou un BUT)","#/orientation"]],
  met:["Responsable logistique / supply chain"],
  q:["Est-ce que je garde mon calme quand tout doit être prêt en même temps ?","Est-ce que des horaires décalés me font peur ?"]},
 social:{t:"Social, santé et accompagnement",ico:"🫶",col:"#d14d8a",
  txt:"Tu as envie d'être utile, d'aider les personnes et de travailler pour le bien commun. Les formations du social et du paramédical accueillent de nombreux bacheliers STMG.",
  form:[["BTS ESF – Économie sociale familiale","#/orientation"],["BTS SP3S – Services et prestations des secteurs sanitaire et social","#/orientation"],["BUT Carrières sociales","#/orientation"],["Formations sociales et paramédicales (diplômes d'État)","#/orientation"]],
  met:["Conseiller en économie sociale familiale"],
  q:["Est-ce que je supporte des situations humaines difficiles ?","Est-ce que je préfère être utile plutôt que bien payé(e), ou les deux ?"]},
 com:{t:"Communication, création et événementiel",ico:"🎨",col:"#d89e00",
  txt:"Tu as des idées, tu aimes créer des contenus, raconter une histoire, organiser un événement. La communication et le marketing te tendent les bras.",
  form:[["BTS Communication","#/orientation"],["BUT Information-communication","#/orientation"],["BUT MMI","#/orientation"],["BUT TC (parcours marque et événementiel selon les IUT)","#/orientation"]],
  met:["Chargé de communication","Chargé de marketing digital"],
  q:["Est-ce que j'accepte que mes idées soient critiquées et refaites ?","Est-ce que je sais tenir un délai serré ?"]},
 inter:{t:"International, langues et tourisme",ico:"🌍",col:"#26890c",
  txt:"Tu aimes les langues, les autres cultures et l'idée de travailler avec le monde entier. Marseille, porte de la Méditerranée, est un bon point de départ.",
  form:[["BTS CI – Commerce international","#/orientation"],["BUT TC parcours business international","#/orientation"],["BTS Tourisme","#/orientation"],["Licence LEA (langues étrangères appliquées)","#/orientation"]],
  met:["Commercial / chargé d'affaires","Responsable logistique / supply chain"],
  q:["Est-ce que je suis prêt(e) à partir un semestre ou un stage à l'étranger ?","Quel est mon vrai niveau en anglais, et comment le faire progresser ?"]},
 droit:{t:"Droit, administration et service public",ico:"⚖️",col:"#41536a",
  txt:"Tu aimes les règles claires, la justice, le fonctionnement des institutions. Le droit et la fonction publique (concours) offrent de nombreuses voies après un bac STMG.",
  form:[["BUT Carrières juridiques","#/orientation"],["Licence de droit ou AES","#/orientation"],["Prépa aux concours administratifs, IEP","#/orientation"],["BTS Collaborateur juriste notarial","#/orientation"]],
  met:["Assistant de direction / office manager"],
  q:["Est-ce que j'aime lire des textes longs et précis ?","Est-ce que je me vois travailler pour l'État, une collectivité ou un hôpital ?"]}
};

const BQ = [
 {q:"Dans un projet de groupe, tu prends naturellement le rôle de…",o:[
  ["celui ou celle qui tient le budget et vérifie les comptes",{chiffres:2}],["celui ou celle qui présente le projet et convainc",{commerce:2,com:1}],
  ["celui ou celle qui veille à ce que tout le monde s'entende",{humain:2,social:1}],["celui ou celle qui fait le planning et répartit les tâches",{logistique:2,humain:1}]]},
 {q:"Un samedi libre, tu préfères…",o:[
  ["créer des vidéos ou animer un compte sur les réseaux",{com:2,numerique:1}],["donner un coup de main dans une association",{social:2,humain:1}],
  ["revendre des affaires en ligne ou monter un petit business",{commerce:2,chiffres:1}],["installer, configurer ou réparer un ordinateur ou une appli",{numerique:2}]]},
 {q:"La matière qui te motive le plus en STMG :",o:[
  ["sciences de gestion et calculs",{chiffres:2}],["langues vivantes",{inter:2}],["droit et économie",{droit:2}],["management",{humain:1,commerce:1,logistique:1}]]},
 {q:"Ton travail idéal se passe surtout…",o:[
  ["au bureau, avec des dossiers et des tableaux",{chiffres:1,droit:1,humain:1}],["sur le terrain, au contact des clients",{commerce:2}],
  ["entre plusieurs pays et plusieurs langues",{inter:2,logistique:1}],["auprès de personnes que tu accompagnes",{social:2,humain:1}]]},
 {q:"Qu'est-ce qui te rendrait le plus fier ou fière ?",o:[
  ["une entreprise qui s'améliore grâce à tes analyses",{chiffres:2,numerique:1}],["une campagne de pub dont tout le monde parle",{com:2,commerce:1}],
  ["une personne que tu as aidée à trouver un emploi ou une solution",{humain:1,social:2}],["un conteneur livré à temps à l'autre bout du monde",{logistique:2,inter:1}]]},
 {q:"Face à un problème, ton premier réflexe :",o:[
  ["chercher des données et calculer",{chiffres:1,numerique:2}],["chercher la règle : qu'est-ce qui est permis ?",{droit:2}],
  ["en parler et négocier une solution",{commerce:1,humain:2}],["faire un schéma et un plan d'action",{logistique:2}]]},
 {q:"Le port de Marseille-Fos, ça t'évoque d'abord…",o:[
  ["des bateaux et des marchandises du monde entier",{inter:1,logistique:2}],["des milliers d'emplois et de métiers",{humain:2}],
  ["du commerce, de l'argent, de la croissance",{commerce:1,chiffres:1}],["des règles à respecter pour l'environnement et la sécurité",{droit:2,social:1}]]},
 {q:"Les réseaux sociaux, pour toi, c'est surtout…",o:[
  ["un moyen de vendre et de faire connaître une marque",{commerce:1,com:2}],["une montagne de données à analyser",{numerique:2,chiffres:1}],
  ["un espace pour créer et s'exprimer",{com:2}],["un risque pour la vie privée qu'il faut encadrer",{droit:2,numerique:1}]]},
 {q:"Ce que tu supportes le moins :",o:[
  ["le désordre et l'imprévu",{logistique:1,chiffres:1}],["l'injustice",{droit:2,social:1}],
  ["la routine, faire tous les jours la même chose",{commerce:1,com:1,inter:1}],["rester seul(e) derrière un écran toute la journée",{humain:1,social:1,commerce:1}]]},
 {q:"Ton petit job d'été idéal :",o:[
  ["vendeur ou vendeuse en boutique",{commerce:2}],["animateur ou animatrice en centre de loisirs",{social:2,humain:1}],
  ["préparateur ou préparatrice de commandes",{logistique:2}],["accueil dans une mairie ou une administration",{droit:2,humain:1}]]},
 {q:"Tu cliques en premier sur un article qui parle…",o:[
  ["des salaires, de la bourse ou des prix",{chiffres:2}],["d'une nouvelle intelligence artificielle",{numerique:2}],
  ["d'une marque qui cartonne chez les jeunes",{commerce:1,com:2}],["d'un pays que tu rêves de visiter",{inter:2}]]},
 {q:"Dans dix ans, tu te vois plutôt…",o:[
  ["à la tête de ta propre entreprise",{commerce:2,chiffres:1}],["à manager une équipe",{humain:2,logistique:1}],
  ["à travailler pour l'intérêt général (service public, association)",{droit:1,social:2}],["à travailler à l'étranger ou avec l'étranger",{inter:2}]]},
 {q:"La qualité que tes proches te reconnaissent :",o:[
  ["la rigueur",{chiffres:1,droit:1,logistique:1}],["la créativité",{com:2}],["l'écoute",{social:1,humain:2}],["la débrouillardise avec la technologie",{numerique:2}]]},
 {q:"L'outil avec lequel tu te sens le plus à l'aise :",o:[
  ["un tableur (Excel, Calc)",{chiffres:2,numerique:1}],["un logiciel de création graphique ou vidéo",{com:2}],
  ["ton téléphone, pour appeler et convaincre",{commerce:2}],["un agenda, une carte, un planning",{logistique:2}]]}
];

const SQ = [
 {q:"Tu apprends le mieux…",k:"app",o:[["en faisant, en situation réelle","alt"],["en classe, avec des profs qui te suivent de près","bts"],["en autonomie, avec des cours en amphi","univ"],["avec beaucoup de travail et des défis","prepa"]]},
 {q:"Combien d'années d'études envisages-tu après le bac ?",k:"duree",o:[["2 ans, puis travailler","2"],["3 ans (BUT, licence, bachelor)","3"],["5 ans ou plus (master, école)","5"],["je ne sais pas encore","?"]]},
 {q:"Être payé(e) pendant tes études grâce à l'alternance ?",k:"alt",o:[["oui, c'est mon objectif","oui"],["pourquoi pas","peut-être"],["non, je préfère être étudiant(e) à temps plein","non"],["je ne sais pas ce que c'est","?"]]},
 {q:"Quitter Marseille pour tes études ?",k:"mob",o:[["non, je reste près de chez moi","local"],["oui, dans la région (Aix, Toulon, Avignon…)","region"],["oui, partout en France","france"],["oui, et même à l'étranger","monde"]]}
];

const STYLE_TXT = {
 alt:"Tu apprends en faisant : <b>l'alternance</b> (BTS, BUT ou licence pro en apprentissage) te permet d'alterner école et entreprise, d'être payé(e) et d'acquérir de l'expérience. Pense à chercher ton entreprise très tôt (dès février).",
 bts:"Tu as besoin d'un cadre : le <b>BTS</b> (en lycée, classes de 30 à 35 élèves) ou le <b>BUT</b> (à l'IUT, travaux dirigés en petits groupes) te conviennent mieux qu'un amphi de 300 personnes.",
 univ:"Tu es autonome : l'<b>université</b> (licences) peut te convenir, mais attention, il faut beaucoup d'organisation personnelle. Un BUT reste une très bonne porte d'entrée.",
 prepa:"Tu aimes les défis : la <b>prépa ECT</b> (réservée aux bacheliers technologiques, au lycée Jean Perrin à Marseille) prépare aux grandes écoles de commerce. Le DCG est aussi un parcours exigeant."
};
const DUREE_TXT = {"2":"Un BTS (2 ans) permet de travailler vite, et de poursuivre plus tard en licence pro ou en bachelor si tu le souhaites.","3":"Le BUT (3 ans, grade de licence) est la formation la plus adaptée aux bacheliers STMG : une partie des places leur est réservée.","5":"Pour un master ou une école, la prépa ECT, le DCG ou un BUT puis un master sont des chemins solides.","?":"Pas de panique : un BTS ou un BUT te laissent toutes les portes ouvertes (travailler ou continuer)."};
const MOB_TXT = {local:"Bonne nouvelle : Marseille et Aix comptent de nombreux BTS (lycées publics), les IUT d'Aix-Marseille (Aix, Marseille Saint-Jérôme…) et Aix-Marseille Université.",region:"En élargissant à la région (Aix, Toulon, Avignon, Gap…), tu multiplies tes chances : ajoute plusieurs établissements pour une même formation.",france:"Être mobile augmente tes chances d'admission. Regarde les aides : bourse sur critères sociaux, logement Crous, aide à la mobilité Parcoursup.",monde:"Pense aux formations avec un semestre à l'étranger (BUT TC international, BTS CI, Erasmus+), et travaille ton anglais dès maintenant."};

// =================== PARCOURSUP 2027 ===================
const PS_CAL = [
 ["Octobre 2026 → janvier 2027","Je m'informe","Salons, journées portes ouvertes, échanges avec ton professeur principal et la psychologue de l'Éducation nationale."],
 ["Jeudi 17 décembre 2026","Ouverture du site","Le moteur de recherche des formations pour la rentrée 2027 est en ligne : tu peux explorer, comparer et mettre en favoris."],
 ["Lundi 18 janvier 2027","Inscription","Tu crées ton dossier (adresse mail valide, INE indiqué sur tes bulletins) et tu commences à ajouter tes vœux."],
 ["Jeudi 11 mars 2027 (23 h 59)","Dernier jour pour formuler tes vœux","Après cette date, plus de nouveau vœu (sauf formations en apprentissage)."],
 ["Jeudi 1er avril 2027 (23 h 59)","Dernier jour pour confirmer","Tu complètes ton dossier (projet de formation motivé, activités et centres d'intérêt) et tu confirmes CHAQUE vœu. Un vœu non confirmé est perdu."],
 ["Mardi 1er juin 2027","Premières réponses","Tu reçois les réponses et tu réponds dans les délais affichés. Les délais sont suspendus pendant les épreuves écrites du bac."],
 ["Du 4 au 7 juin 2027","Classement des vœux en attente","Tu classes par ordre de préférence les vœux pour lesquels tu es encore en attente."],
 ["Jeudi 10 juin 2027","Phase complémentaire","Si tu n'as aucune proposition, tu peux formuler de nouveaux vœux dans les formations qui ont encore des places (jusqu'au 9 septembre)."],
 ["Samedi 10 juillet 2027","Fin de la phase principale","Pense à faire ton inscription administrative dans l'établissement choisi dans les délais indiqués."]
];
const PS_STEPS = [
 ["🔎","Ouvre le moteur de recherche","Va sur <b>parcoursup.gouv.fr</b> et clique sur « Rechercher une formation ». Pas besoin de compte pour explorer (à partir du 17 décembre 2026 pour la rentrée 2027)."],
 ["⌨️","Tape un mot-clé précis","Par exemple « BUT GEA », « BTS MCO », « commerce international », « logistique ». Évite les recherches trop vagues comme « gestion » qui donnent des centaines de résultats."],
 ["🎛️","Filtre les résultats","Choisis le type de formation, la zone géographique (Marseille, Bouches-du-Rhône, Provence-Alpes-Côte d'Azur), l'apprentissage, le statut public ou privé. Utilise la carte pour voir ce qui est proche de chez toi."],
 ["📄","Lis la fiche de la formation en entier","Regarde : le contenu et l'organisation des études, les <b>attendus</b> (ce que la formation attend des candidats), les <b>critères d'examen des dossiers</b>, les <b>chiffres clés</b> (nombre de places, taux d'accès, part des bacheliers technologiques admis l'an dernier), les débouchés, les frais et les dates de portes ouvertes."],
 ["⭐","Mets en favoris et compare","Ajoute les formations qui t'intéressent à tes favoris. Note dans le tableau ci-dessous ce qui te plaît et ce qui t'inquiète pour chacune."],
 ["🏫","Va voir sur place","Les journées portes ouvertes (souvent fin janvier – début février) et les « immersions » permettent de poser des questions aux étudiants. C'est aussi une matière pour ton projet de formation motivé."],
 ["✍️","Rédige ton projet de formation motivé","Pour chaque vœu, un texte court (1 500 caractères au maximum) : pourquoi cette formation, en quoi ton parcours STMG te prépare, ce que tu as fait pour te renseigner. Personnalise-le : les jurys repèrent les copier-coller."],
 ["✅","Formule, puis confirme tes vœux","Jusqu'à 10 vœux (et des sous-vœux pour certaines formations), plus 10 vœux en apprentissage. Diversifie : formations sélectives et moins sélectives, plusieurs établissements. Puis confirme chaque vœu avant le 1er avril."]
];
const PS_REP = [
 ["OUI","Tu es admis(e). Formation sélective (BTS, BUT, prépa, écoles) : la réponse est « oui » ou « non »."],
 ["OUI-SI","Licence à l'université : tu es admis(e) si tu acceptes un parcours d'accompagnement (remise à niveau, tutorat)."],
 ["EN ATTENTE","Pas encore de place : ta position dans la liste d'attente s'affiche et évolue chaque jour."],
 ["NON","Formation sélective uniquement : ta candidature n'est pas retenue. Tes autres vœux restent actifs."]
];
const PS_LINKS = [
 ["Parcoursup","https://www.parcoursup.gouv.fr","Le site officiel : moteur de recherche, calendrier, inscription. Numéro vert : 0 800 400 070."],
 ["Onisep","https://www.onisep.fr","Fiches formations et métiers, guides gratuits sur les études après le bac."],
 ["Mon orientation en ligne","https://www.monorientationenligne.fr","Des conseillers de l'Onisep répondent à tes questions par chat, mail ou téléphone."],
 ["IUT d'Aix-Marseille","https://iut.univ-amu.fr","Les BUT GEA, TC, MLT, GACO… et les dates de portes ouvertes."],
 ["Bourses et logement étudiant","https://www.etudiant.gouv.fr","Demande de bourse et de logement Crous (dossier social étudiant), aides aux étudiants."],
 ["1 jeune 1 solution","https://www.1jeune1solution.gouv.fr","Offres d'alternance et d'apprentissage, aides pour les jeunes."]
];

// =================== GRAND ORAL ===================
const GO_RULES = [
 ["📅","Quand ?","Du lundi 21 juin au vendredi 2 juillet 2027 (épreuves de remplacement début septembre)."],
 ["⚖️","Combien ça compte ?","Coefficient 12 sur 100 en voie technologique à partir de la session 2027 (14 auparavant). Note sur 20, qui ne se rattrape pas au second groupe."],
 ["❓","Deux questions","Tu prépares deux questions avec tes professeurs, en lien avec la spécialité MSGN et l'étude ou le projet mené dans ton enseignement spécifique (GF, RHC, mercatique ou SIG). Le droit-économie et le programme de 1re peuvent être mobilisés."],
 ["🖊️","Une feuille signée","Tes deux questions figurent sur une feuille signée par tes professeurs de spécialité et le chef d'établissement. Le jury choisit l'une des deux."],
 ["⏱️","20 + 10 + 10","20 minutes de préparation, puis 10 minutes d'exposé debout, puis 10 minutes d'échange avec le jury (assis ou debout, au choix)."],
 ["📝","Le support","Tu peux préparer un support papier (plan, mots-clés, schéma) pendant la préparation et t'en servir ; tu peux le montrer, pas le remettre. Pas de numérique ni de calculatrice ; tu peux utiliser le tableau."],
 ["👩‍🏫","Le jury","Deux professeurs qui ne sont pas les tiens : l'un enseigne la spécialité sur laquelle porte la question, l'autre peut enseigner n'importe quelle matière (il ne connaît pas forcément la gestion !)."],
 ["🎯","Ce qui est évalué","Cinq critères : la qualité orale, la prise de parole en continu, la qualité des connaissances, l'interaction avec le jury, la construction de l'argumentation. La question elle-même n'est pas notée."]
];
const GO_GRID = [
 ["Qualité orale","Voix audible, débit maîtrisé, regard vers le jury, posture debout stable, vocabulaire précis.","Lire ses notes, parler trop vite, garder les yeux sur sa feuille."],
 ["Prise de parole en continu","Tenir les 10 minutes sans s'arrêter, avec des transitions, sans réciter par cœur.","S'arrêter au bout de 4 minutes ou réciter un texte appris mot à mot."],
 ["Qualité des connaissances","Utiliser les notions du programme MSGN avec justesse et les appliquer à l'organisation choisie.","Rester dans les généralités, oublier les notions, faire des erreurs de définition."],
 ["Interaction avec le jury","Écouter la question jusqu'au bout, reformuler, demander une précision, assumer « je ne sais pas, mais je pense que… ».","Répondre à côté, se braquer, répondre par oui ou non."],
 ["Argumentation","Une problématique, un plan clair annoncé, des arguments illustrés par des exemples précis, une réponse nuancée.","Une suite d'informations sans fil directeur ni réponse à la question posée."]
];
const GO_PLAN = [
 ["0:00","Accroche (30 s)","Un chiffre, une image, une anecdote liée à l'organisation. Ex. « Chaque jour, des centaines de conteneurs passent par le port de Marseille-Fos sans qu'aucun papier ne circule. »"],
 ["0:30","Ta question et pourquoi tu l'as choisie (1 min)","Le lien avec ton enseignement spécifique, ton projet, ton orientation. Définis les mots-clés de la question."],
 ["1:30","Annonce du plan (20 s)","« Je montrerai d'abord que…, puis je verrai les limites… »"],
 ["2:00","Première partie (3 min 30)","Deux ou trois arguments, chacun avec une notion du programme et un exemple précis de l'organisation."],
 ["5:30","Deuxième partie (3 min 30)","Les limites, les conditions, l'autre point de vue. C'est ce qui montre que tu réfléchis."],
 ["9:00","Conclusion (1 min)","Une réponse claire à la question, puis une ouverture (vers ton orientation, un autre secteur, l'avenir)."]
];
const GO_JURY = [
 "Pourquoi avez-vous choisi cette organisation plutôt qu'une autre ?",
 "Pouvez-vous définir précisément ce que vous entendez par « performance » ?",
 "Votre réponse serait-elle la même pour une petite entreprise du quartier ?",
 "Quelles sont vos sources ? Comment savez-vous que ces informations sont fiables ?",
 "Quel est le point de vue des salariés (ou des clients, des habitants) sur cette décision ?",
 "Si vous étiez le dirigeant, que feriez-vous différemment ?",
 "Quel lien faites-vous avec votre projet d'études après le bac ?",
 "Vous avez parlé de numérique : quels sont les risques pour les données personnelles ?",
 "Cette organisation a-t-elle un intérêt à être implantée à Marseille ?",
 "Pouvez-vous donner un exemple concret de ce que vous venez d'affirmer ?",
 "Qu'est-ce qui pourrait remettre en cause votre conclusion ?",
 "Quelle notion de droit ou d'économie pourrait compléter votre analyse ?",
 "Comment mesureriez-vous la réussite de cette stratégie ? Avec quel indicateur ?",
 "En quoi cette question est-elle d'actualité ?"
];
// Pistes de questions ancrées dans la région marseillaise
// es : GF = gestion et finance, RHC = ressources humaines et communication, MER = mercatique, SIG = systèmes d'information de gestion, COM = partie commune
const GO_IDEAS = [
 {org:"Grand port maritime de Marseille-Fos",type:"Établissement public",ico:"🚢",es:["SIG","COM"],
  q:"Le numérique rend-il le port de Marseille-Fos plus compétitif ?",
  notions:"Transformation numérique, système d'information, flux physiques et d'information, dématérialisation, performance (QG 1.4 de terminale).",
  axes:["Les apports : suivi des marchandises en temps réel, dématérialisation des formalités, délais réduits, coordination des acteurs (transporteurs, douane, logisticiens).","Les limites : cybersécurité, dépendance aux systèmes, coût, compétences à développer, concurrence des autres ports européens."],
  sources:"Site du port de Marseille-Fos, rapports d'activité, presse régionale (La Provence, Made in Marseille)."},
 {org:"CMA CGM",type:"Entreprise (siège à Marseille)",ico:"🏢",es:["COM","RHC"],
  q:"Un géant du transport maritime peut-il concilier croissance et réduction de son impact environnemental ?",
  notions:"Responsabilité sociétale (RSE), parties prenantes, stratégie, performance globale, investissement.",
  axes:["Les choix engagés : navires à motorisations moins polluantes, communication sur les engagements, attentes des clients et des investisseurs.","Les tensions : coût des investissements, croissance du volume transporté, risque d'écoblanchiment, regard des habitants et des associations."],
  sources:"Site et rapport RSE du groupe, articles de presse, données de l'Ademe sur le transport."},
 {org:"RTM (transports de la Métropole)",type:"Service public",ico:"🚇",es:["GF","COM"],
  q:"Un service public de transport doit-il être rentable ?",
  notions:"Organisation publique, intérêt général, financement (recettes, subventions), performance, satisfaction des usagers.",
  axes:["La logique du service public : continuité, accès pour tous, tarifs sociaux, réduction de la voiture en ville.","La logique de maîtrise des coûts : billetterie numérique, lutte contre la fraude, choix d'investissement (lignes, tramway)."],
  sources:"Sites de la RTM et de la Métropole Aix-Marseille-Provence, débats publics, presse locale."},
 {org:"Olympique de Marseille",type:"Entreprise (club sportif)",ico:"⚽",es:["MER","SIG"],
  q:"Comment un club de football fidélise-t-il ses supporters à l'ère du numérique ?",
  notions:"Relation client, fidélisation, marque, communication digitale, données clients, communauté.",
  axes:["Les leviers : application, réseaux sociaux, billetterie en ligne, produits dérivés, identité marseillaise très forte.","Les limites : dépendance aux résultats sportifs, protection des données (RGPD), prix des places, relation avec les associations de supporters."],
  sources:"Site et réseaux sociaux du club, articles de presse économique sur le sport."},
 {org:"Airbus Helicopters (Marignane)",type:"Grande entreprise industrielle",ico:"🚁",es:["RHC","COM"],
  q:"Comment une grande entreprise industrielle attire-t-elle et garde-t-elle les compétences dont elle a besoin ?",
  notions:"Gestion des compétences, recrutement, formation, alternance, marque employeur, motivation.",
  axes:["Les outils : apprentissage, partenariats avec les écoles et les IUT, formation continue, rémunération et avantages.","Les difficultés : métiers en tension, concurrence entre employeurs, évolution rapide des technologies."],
  sources:"Site carrières de l'entreprise, offres d'alternance, presse régionale."},
 {org:"AP-HM (hôpitaux publics de Marseille)",type:"Organisation publique",ico:"🏥",es:["SIG","RHC"],
  q:"Le numérique améliore-t-il le travail des soignants et la prise en charge des patients ?",
  notions:"Système d'information, dossier patient, données sensibles, organisation du travail, conduite du changement.",
  axes:["Les apports : prise de rendez-vous en ligne, partage d'informations entre services, réduction des erreurs.","Les risques et conditions : cyberattaques (plusieurs hôpitaux français ont été touchés), formation du personnel, charge de travail, confidentialité."],
  sources:"Site de l'AP-HM, CNIL, articles sur la cybersécurité à l'hôpital."},
 {org:"Une savonnerie marseillaise",type:"PME artisanale",ico:"🧼",es:["MER","GF"],
  q:"Le « fabriqué à Marseille » est-il un avantage concurrentiel pour une savonnerie ?",
  notions:"Avantage concurrentiel, différenciation, marque, positionnement, prix, mode de production (à l'unité, en série).",
  axes:["L'atout : savoir-faire traditionnel, authenticité, tourisme, attente de produits locaux et naturels.","Les menaces : contrefaçons et « faux » savons de Marseille, prix plus élevés, concurrence des grandes marques."],
  sources:"Sites des savonneries (visites possibles), articles sur la protection du savon de Marseille."},
 {org:"L'Occitane en Provence (Manosque)",type:"Entreprise de cosmétiques",ico:"🌿",es:["MER","COM"],
  q:"L'image de la Provence et l'engagement environnemental sont-ils des leviers de performance ?",
  notions:"Marque, communication, RSE, chaîne de valeur, parties prenantes (producteurs locaux).",
  axes:["Les leviers : ancrage territorial, filières de plantes locales, emballages, communication sur l'origine.","Les limites : production mondiale, coûts, risque d'écart entre discours et pratiques."],
  sources:"Site et rapport RSE de l'entreprise, presse."},
 {org:"Une ressourcerie ou une association d'Emmaüs",type:"Association (économie sociale et solidaire)",ico:"♻️",es:["GF","COM"],
  q:"Une association de l'économie sociale et solidaire peut-elle être performante sans chercher le profit ?",
  notions:"Organisation à but non lucratif, finalité sociale, ressources (dons, ventes, subventions), indicateurs de performance non financiers, bénévolat.",
  axes:["Une performance différente : emplois d'insertion, tonnes d'objets réemployés, lien social.","Les défis : équilibre financier, dépendance aux subventions, gestion des bénévoles."],
  sources:"Rencontre avec l'association, son site, rapports d'activité."},
 {org:"Une start-up d'Aix-Marseille French Tech",type:"Jeune entreprise innovante",ico:"🚀",es:["GF"],
  q:"Comment une start-up marseillaise peut-elle financer sa croissance ?",
  notions:"Besoin de financement, capitaux propres, emprunt, levée de fonds, subventions et prêts d'honneur, risque.",
  axes:["Les solutions : apports des fondateurs, prêts d'honneur, Bpifrance, investisseurs (business angels), financement participatif.","Les contreparties : perte d'une partie du contrôle, coût, pression sur la rentabilité, risque d'échec."],
  sources:"Site d'Aix-Marseille French Tech, incubateurs, presse économique régionale."},
 {org:"Marseille, carrefour des câbles sous-marins et des data centers",type:"Territoire numérique",ico:"🌐",es:["SIG","COM"],
  q:"Quels enjeux les data centers représentent-ils pour les organisations et le territoire marseillais ?",
  notions:"Infrastructures numériques, cloud computing, stockage des données, impact environnemental du numérique, attractivité.",
  axes:["Les opportunités : rapidité des connexions, attractivité pour les entreprises du numérique, emplois.","Les tensions : consommation d'électricité et d'eau, usage du foncier, réactions des habitants."],
  sources:"Articles de presse sur les data centers marseillais, rapports de l'Ademe sur le numérique."},
 {org:"Une boulangerie ou un commerce de quartier",type:"TPE",ico:"🥖",es:["GF","MER"],
  q:"Un commerce de quartier peut-il résister aux grandes enseignes et aux plateformes de livraison ?",
  notions:"Seuil de rentabilité, marge, coûts fixes et variables, relation client de proximité, digitalisation (click and collect, réseaux sociaux).",
  axes:["Les atouts : proximité, qualité, fidélité, réseaux sociaux à faible coût.","Les contraintes : hausse des prix de l'énergie et des matières premières, horaires, concurrence sur les prix."],
  sources:"Entretien avec un commerçant de ton quartier (idéal pour le jury !), chambre de métiers et de l'artisanat."},
 {org:"Métropole Aix-Marseille-Provence (zone à faibles émissions)",type:"Collectivité territoriale",ico:"🏛️",es:["RHC","COM"],
  q:"Comment une collectivité peut-elle conduire un changement qui contraint les habitants et les entreprises ?",
  notions:"Organisation publique, intérêt général, conduite du changement, communication, parties prenantes, résistance au changement.",
  axes:["Les outils : concertation, communication, aides financières, calendrier progressif.","Les résistances : coût pour les ménages modestes et les artisans, sentiment d'injustice, contrôle difficile."],
  sources:"Site de la Métropole, presse locale, débats publics."},
 {org:"Une entreprise de services à Euroméditerranée",type:"Entreprise tertiaire",ico:"🏙️",es:["RHC","SIG"],
  q:"Le télétravail est-il un progrès pour les salariés et pour l'organisation ?",
  notions:"Organisation du travail, motivation, cohésion, outils collaboratifs, droit à la déconnexion, performance.",
  axes:["Les apports : moins de transports, autonomie, attractivité de l'employeur, économies de bureaux.","Les limites : isolement, frontière vie pro / vie perso, management à distance, sécurité des données."],
  sources:"Enquêtes de l'INSEE et de la Dares, témoignages de salariés, accords d'entreprise."}
];
const GO_EXAMPLE = {
 q:"La numérisation du port de Marseille-Fos renforce-t-elle sa compétitivité ou le rend-elle plus vulnérable ?",
 es:"Systèmes d'information de gestion",
 intro:"« Imaginez un conteneur qui arrive de Shanghai : avant même qu'il touche le quai, la douane, le transporteur et l'entrepôt savent déjà ce qu'il contient et où il va. » Le port de Marseille-Fos est le premier port de France. J'ai choisi cette question parce que je suis en SIG et que je souhaite poursuivre en BUT MLT : la logistique et les données sont au cœur de mon projet. Être « compétitif », c'est attirer plus de marchandises que les ports concurrents (Gênes, Barcelone, Anvers) grâce à des délais, des coûts et une fiabilité meilleurs.",
 plan:[["I. Le numérique est un levier de compétitivité",["A. Il accélère les flux : les formalités sont dématérialisées et les informations partagées entre tous les acteurs du port (notion : système d'information inter-organisationnel).","B. Il rend les décisions plus rapides et plus fiables : suivi en temps réel, données sur les escales, prévision de l'activité (notion : donnée → information → décision)."]],
  ["II. … mais il crée de nouvelles vulnérabilités",["A. La sécurité du système d'information est vitale : une cyberattaque peut bloquer tout un port (exemples de ports et d'armateurs attaqués dans le monde).","B. Le numérique ne suffit pas : la compétitivité dépend aussi des infrastructures (rail, fleuve), du climat social et des compétences des salariés à former."]]],
 conclu:"Le numérique rend le port plus compétitif, mais aussi plus vulnérable : sa compétitivité dépend désormais de la sécurité de son système d'information et accompagné d'investissements humains et matériels. C'est ce qui m'attire dans les métiers de la logistique : ils mêlent terrain et données. Ouverture : demain, l'intelligence artificielle pourra-t-elle piloter seule les escales ?",
 jury:["Qu'est-ce qu'un système d'information inter-organisationnel ? Donnez un exemple.","Pourquoi un port peut-il être une cible pour les pirates informatiques ?","Que pensent les dockers de cette numérisation ?","Comment mesureriez-vous la compétitivité d'un port ? Avec quel indicateur ?"]
};
const GO_PLANNING = [
 ["Décembre – janvier","Choisis tes deux pistes avec tes professeurs de MSGN ; lis la presse locale ; repère des organisations."],
 ["Février","Formule tes deux questions (problématiques) ; commence une fiche de sources ; contacte une organisation si possible."],
 ["Mars – avril","Construis les plans détaillés ; prépare un schéma clé pour chaque question ; premiers entraînements à l'oral en classe."],
 ["Mai","Entraîne-toi en conditions réelles (chrono, jury de camarades) ; travaille tes réponses aux questions difficiles."],
 ["Juin","Relis tes fiches, révise les notions ; dors bien la veille ; arrive en avance avec ta convocation et ta feuille de questions signée."]
];
const GO_TIPS = [
 ["❌","Réciter un texte appris par cœur : le jury le voit immédiatement, et tu perds le fil à la moindre question."],
 ["❌","Choisir une question fermée (réponse oui / non évidente) ou trop large (« le numérique dans les entreprises »)."],
 ["❌","Oublier les notions du programme : c'est un oral de spécialité, pas un exposé de culture générale."],
 ["❌","Écrire toute ta présentation pendant les 20 minutes de préparation : note seulement ton plan, tes mots-clés et un schéma."],
 ["✅","Ancrer ta question dans une organisation réelle et proche : tu pourras donner des exemples précis… et le jury sera curieux."],
 ["✅","T'entraîner devant ta famille ou tes amis qui ne connaissent pas la gestion : le second membre du jury non plus."],
 ["✅","Préparer 5 ou 6 questions que le jury risque de te poser, et y répondre à voix haute."],
 ["✅","Relier ta question à ton projet d'orientation : c'est souvent la première question de l'échange."]
];
const GO_LINKS = [
 ["Présentation officielle du Grand oral (éduscol)","https://eduscol.education.gouv.fr/5661/presentation-du-grand-oral"],
 ["Les petits tutos du Grand oral (Lumni)","https://www.lumni.fr"],
 ["Réussir au lycée – ministère de l'Éducation nationale","https://www.education.gouv.fr/reussir-au-lycee"]
];

window.AVENIR = {DIMS,BQ,SQ,STYLE_TXT,DUREE_TXT,MOB_TXT,PS_CAL,PS_STEPS,PS_REP,PS_LINKS,GO_RULES,GO_GRID,GO_PLAN,GO_JURY,GO_IDEAS,GO_EXAMPLE,GO_PLANNING,GO_TIPS,GO_LINKS};
})();
