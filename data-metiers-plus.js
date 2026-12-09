// Fiches métiers ambitieuses (bac +3 à bac +5 et plus) accessibles après un bac STMG.
// Salaires : ordres de grandeur bruts en début de carrière puis confirmé (sources : Apec, cabinets de recrutement, grilles de la fonction publique, 2026). Ils varient selon la région (souvent 10 à 15 % de moins qu'en Île-de-France), la taille de l'entreprise et la part variable.
(function(){
const M = window.ORIENT && window.ORIENT.metiers; if(!M) return;
M.forEach(m=>{ if(!m.cat) m.cat = /bac \+5|bac \+3 à bac \+5/i.test(m.niveau) ? "sup" : "court"; });
const A = (nom,img,niveau,voie,comp,sal,avenir,cat="sup") => M.push({nom,img,niveau:`${niveau}<br><span class="voie">🧭 Après STMG : ${voie}</span>`,comp,sal,avenir,cat});
A("Expert-comptable","1554224154-26032ffc0d07","Bac +8 (diplôme d'expertise comptable, après le DCG bac +3 et le DSCG bac +5)","BTS CG ou BUT GEA, puis DCG, DSCG et 3 ans de stage en cabinet ; ou DCG directement après le bac",
 "Maîtrise de la comptabilité, de la fiscalité et du droit, sens du conseil, gestion d'un portefeuille de clients, management d'équipe",
 "Collaborateur débutant en cabinet : ≈ 28 000 à 35 000 € brut/an selon la région ; expert-comptable associé : souvent plus de 80 000 €/an",
 "Profession réglementée très recherchée : de nombreux cabinets peinent à recruter. Le métier se tourne vers le conseil aux dirigeants (stratégie, financement, numérique).");
A("Auditeur financier / commissaire aux comptes","1460925895917-afdab827c52f","Bac +5 (master CCA, DSCG, école de commerce) ; bac +8 pour signer en tant que commissaire aux comptes","BUT GEA (parcours GC2F) puis master CCA ; prépa ECT puis école de commerce",
 "Rigueur, esprit critique, analyse des risques, aisance relationnelle, anglais, travail en équipe et en mission chez les clients",
 "Junior dans un grand cabinet : ≈ 42 000 à 48 000 € brut/an en Île-de-France, un peu moins en région ; manager après 6 à 8 ans : 60 000 à 75 000 €",
 "Excellent tremplin : beaucoup d'auditeurs deviennent ensuite contrôleurs de gestion, responsables financiers ou directeurs financiers. Les grands cabinets recrutent aussi à Marseille.");
A("Analyste financier / chargé d'affaires entreprises","1450101499163-c8848c66ca85","Bac +5 (master finance, banque, école de commerce)","BUT GEA puis master banque-finance ; prépa ECT puis école de commerce",
 "Analyse des bilans et des comptes de résultat, évaluation des risques, négociation, sens commercial, rigueur",
 "≈ 38 000 à 45 000 € brut/an en début de carrière (plus des primes) ; 55 000 à 75 000 € confirmé",
 "Les banques et les fonds d'investissement financent la transition écologique et les PME : besoin d'analystes capables d'évaluer ces nouveaux projets.");
A("Responsable administratif et financier (RAF), puis directeur financier","1551288049-bebda4e38f71","Bac +5 (DSCG, master CCA ou contrôle de gestion, école de commerce) et expérience","BUT GEA puis master ; ou DCG puis DSCG ; quelques années d'audit ou de contrôle de gestion",
 "Vision globale de l'entreprise (comptabilité, trésorerie, paie, juridique), management, pilotage, relation avec la banque et l'expert-comptable",
 "RAF de PME : ≈ 50 000 à 70 000 € brut/an ; directeur financier d'un grand groupe : souvent plus de 100 000 €",
 "Le « bras droit » du dirigeant : un poste clé dans les PME de la région, qui recrutent régulièrement.");
A("Conseiller en gestion de patrimoine","1556740738-b6a63e27c4df","Bac +5 (master gestion de patrimoine, banque-finance)","BUT GEA ou TC, puis licence pro ou master gestion de patrimoine (souvent en alternance)",
 "Connaissance de la fiscalité, de l'immobilier et des placements, sens du contact, confiance, éthique",
 "≈ 35 000 à 42 000 € brut/an en début de carrière, avec une part variable ; indépendant confirmé : très variable selon la clientèle",
 "La transmission des patrimoines entre générations crée de forts besoins de conseil. Profession encadrée par des règles strictes de protection des clients.");
A("Inspecteur des finances publiques","1450101499163-c8848c66ca85","Concours de catégorie A, ouvert avec une licence (bac +3), puis formation rémunérée à l'École nationale des finances publiques","BUT GEA ou TC, licence de droit, d'AES ou d'économie-gestion, puis concours (préparations possibles à l'université)",
 "Fiscalité, comptabilité, droit, rigueur, sens du service public, capacité à contrôler et à expliquer",
 "Fonctionnaire : ≈ 2 400 à 2 800 € net/mois primes comprises en début de carrière ; plus de 4 000 € net en fin de carrière selon le grade",
 "Missions variées (contrôle fiscal des entreprises, conseil aux collectivités, lutte contre la fraude), sécurité de l'emploi et possibilités de promotion interne.","public");
A("Attaché territorial (cadre d'une collectivité)","1497366216548-37526070297c","Concours de catégorie A de la fonction publique territoriale, ouvert avec une licence (bac +3)","BUT GACO, GEA ou Carrières juridiques, licence AES ou droit, puis concours ; master management public possible",
 "Gestion de projet, finances publiques, droit public, management, rédaction, sens de l'intérêt général",
 "Fonctionnaire : ≈ 2 300 à 2 800 € net/mois primes comprises en début de carrière, variable selon la collectivité",
 "Les communes, la Métropole Aix-Marseille-Provence, le Département et la Région recrutent des cadres pour piloter leurs projets (transports, écoles, développement économique).","public");
A("Responsable des ressources humaines / HR business partner","1521737604893-d14cc237f11d","Bac +5 (master RH, école de commerce)","BUT GEA parcours GPRH puis master RH en alternance",
 "Droit du travail, recrutement, gestion des compétences, dialogue social, écoute, discrétion, conduite du changement",
 "Chargé RH bac +5 : ≈ 33 000 à 38 000 € brut/an ; responsable RH confirmé : 50 000 à 70 000 €",
 "Fidéliser les salariés, attirer les jeunes, gérer le télétravail et l'IA : les RH deviennent stratégiques dans toutes les organisations.");
A("Consultant SIRH (systèmes d'information RH)","1551288049-bebda4e38f71","Bac +5 (master RH, MIAGE, école de commerce)","BUT GEA (GPRH) ou BTS SIO puis master",
 "Double compétence RH et informatique, paramétrage de logiciels de paie et de gestion des talents, gestion de projet",
 "≈ 36 000 à 42 000 € brut/an en début de carrière ; 50 000 à 65 000 € confirmé",
 "Métier en forte tension : toutes les entreprises digitalisent la paie, le recrutement et la formation.");
A("Chef de produit marketing","1556740738-b6a63e27c4df","Bac +5 (école de commerce, master marketing)","BUT TC puis master ou école de commerce (admissions parallèles) ; prépa ECT",
 "Analyse du marché, créativité, gestion de projet, chiffres (prix, marges, ventes), coordination avec la production et la communication",
 "≈ 36 000 à 42 000 € brut/an en début de carrière ; 50 000 à 65 000 € confirmé",
 "Les marques régionales (cosmétiques, alimentaire, tourisme) recherchent des profils capables d'allier données et créativité.");
A("Responsable e-commerce","1556761175-b413da4baf72","Bac +5 (master e-commerce, marketing digital, école de commerce)","BUT TC ou MMI puis master en alternance",
 "Gestion d'un site marchand, acquisition de trafic, analyse des données de vente, logistique, relation client",
 "≈ 36 000 à 42 000 € brut/an au départ ; 55 000 à 70 000 € confirmé",
 "Le commerce en ligne continue de progresser : même les petites marques ont besoin d'une stratégie numérique.");
A("Business developer / key account manager","1553413077-190dd305871c","Bac +3 à bac +5 (BUT TC, école de commerce)","BTS NDRC ou BUT TC, puis bachelor ou master en alternance",
 "Prospection, négociation, écoute, ténacité, sens du résultat, anglais",
 "≈ 32 000 à 40 000 € brut/an fixe + variable en début de carrière ; plus de 60 000 € pour un grand compte confirmé",
 "Profils très recherchés, notamment dans le numérique, l'industrie et le transport maritime. La rémunération dépend beaucoup des résultats.");
A("Acheteur (achats nationaux et internationaux)","1601597111158-2fceff292cdc","Bac +5 (master achats, école de commerce)","BUT TC ou MLT puis master achats en alternance",
 "Négociation, analyse des coûts, connaissance des fournisseurs, anglais, gestion des risques",
 "≈ 36 000 à 42 000 € brut/an en début de carrière ; 55 000 à 70 000 € confirmé",
 "Les achats sont devenus stratégiques (pénuries, hausse des prix, exigences environnementales sur les fournisseurs).");
A("Responsable import-export / commerce international","1601597111158-2fceff292cdc","Bac +3 à bac +5 (BTS CI puis licence ou master commerce international)","BTS CI ou BUT TC parcours business international, puis master",
 "Anglais et une deuxième langue, réglementation douanière, transport international, négociation interculturelle",
 "≈ 30 000 à 38 000 € brut/an en début de carrière ; 50 000 € et plus confirmé",
 "Avec son port et ses liens avec la Méditerranée et l'Afrique, Marseille est un territoire idéal pour ces métiers.");
A("Data analyst","1551288049-bebda4e38f71","Bac +3 à bac +5 (BUT puis master data, MIAGE, statistique, école de commerce)","BUT GEA, TC ou SD (science des données), puis master",
 "Tableur avancé, bases de données (SQL), visualisation, statistiques, sens des affaires pour traduire les chiffres en décisions",
 "≈ 40 000 à 45 000 € brut/an en début de carrière ; 55 000 € et plus confirmé",
 "Un des métiers les plus demandés : toutes les organisations veulent exploiter leurs données. L'IA change les outils mais renforce le besoin d'analystes.");
A("Chef de projet digital / product owner","1559027615-cd4628902d4a","Bac +5 (master MIAGE, management des SI, école de commerce)","BTS SIO, BUT MMI ou GEA puis master en alternance",
 "Gestion de projet agile, compréhension des besoins des utilisateurs, coordination entre développeurs et métiers, communication",
 "≈ 38 000 à 45 000 € brut/an au départ ; 55 000 à 70 000 € confirmé",
 "Les organisations publiques et privées multiplient les projets numériques (applications, sites, outils internes).");
A("Consultant en organisation et transformation","1552664730-d307ca884978","Bac +5 (école de commerce, master management)","Prépa ECT puis école de commerce ; BUT GEA ou TC puis admission parallèle",
 "Analyse, synthèse, aisance à l'oral, travail en équipe, maîtrise des outils de gestion et du numérique",
 "≈ 40 000 à 48 000 € brut/an en début de carrière dans un cabinet ; forte progression ensuite",
 "Les entreprises font appel aux consultants pour se transformer (numérique, RSE, réorganisation). Un métier exigeant qui fait progresser très vite.");
A("Responsable RSE (responsabilité sociétale)","1432888498266-38ffec3eaf0a","Bac +5 (master développement durable, management de la RSE, école de commerce)","BUT GEA ou TC puis master spécialisé",
 "Connaissance des enjeux climatiques et sociaux, réglementation, indicateurs extra-financiers, conduite du changement, pédagogie",
 "≈ 35 000 à 42 000 € brut/an pour un chargé de mission ; 55 000 à 75 000 € pour un responsable confirmé",
 "Les nouvelles obligations de reporting de durabilité créent de nombreux postes, notamment dans les grandes entreprises et leurs fournisseurs.");
A("Juriste d'entreprise","1497366216548-37526070297c","Bac +5 (master droit des affaires, droit social, droit du numérique)","Licence de droit (la série STMG prépare bien grâce au droit) ou BUT Carrières juridiques puis master",
 "Rédaction de contrats, veille juridique, conseil aux équipes, rigueur, argumentation",
 "≈ 35 000 à 42 000 € brut/an en début de carrière ; 55 000 à 75 000 € confirmé",
 "Protection des données, contrats internationaux, droit du travail : les entreprises ont besoin de juristes qui comprennent la gestion.");
A("Directeur d'agence bancaire","1450101499163-c8848c66ca85","Bac +3 à bac +5 (licence pro ou master banque) et expérience","BTS Banque ou BUT GEA / TC, conseiller bancaire, puis promotion interne",
 "Management d'équipe, objectifs commerciaux, analyse de risques, relation client, gestion de crise",
 "≈ 45 000 à 60 000 € brut/an selon la taille de l'agence, plus des primes",
 "Les agences se transforment (moins de passage, plus de conseil). La promotion interne reste une vraie voie d'ascension sociale.");
A("Directeur de structure de l'économie sociale et solidaire","1559027615-cd4628902d4a","Bac +5 (master ESS, management des organisations, gestion)","BUT Carrières sociales, GEA ou GACO, puis master ESS",
 "Gestion financière, recherche de financements, management de salariés et de bénévoles, sens de l'utilité sociale",
 "≈ 32 000 à 40 000 € brut/an au départ ; 45 000 à 60 000 € pour une structure importante",
 "Marseille compte de nombreuses associations, coopératives et entreprises d'insertion qui cherchent des gestionnaires engagés.");
A("Chargé de mission développement économique","1432888498266-38ffec3eaf0a","Bac +5 (master développement territorial, économie, management public)","BUT GACO ou GEA, licence d'économie-gestion puis master",
 "Connaissance des entreprises et du territoire, montage de projets, réseau, rédaction, financements publics",
 "≈ 30 000 à 38 000 € brut/an en début de carrière",
 "Les collectivités, la CCI et les agences de développement accompagnent l'implantation d'entreprises, la réindustrialisation et l'innovation (Euroméditerranée, zone de Fos).");
})();
