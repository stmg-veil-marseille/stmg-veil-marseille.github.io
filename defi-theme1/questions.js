// Défi STMG – Terminale MSGN – Révisions du thème 1 (chapitres 1 à 6, QG 1.1 à 1.5)
// c = indice de la bonne réponse (0 = rouge ▲, 1 = bleu ◆, 2 = jaune ●, 3 = vert ■)
export const QUIZ = {
  titre: "Révisions du thème 1 – Chapitres 1 à 6",
  duree: 20, // secondes par question
  chapitres: {
    1: "Connaître le marché",
    2: "Créer de la valeur",
    3: "Les ressources pour produire",
    4: "Organiser la production",
    5: "Le numérique et la production",
    6: "Un fonctionnement cohérent"
  },
  questions: [
    // Chapitre 1 – Connaître le marché
    { ch: 1, q: "Pour un producteur de kombucha, une marque d'eau pétillante qui répond au même besoin (se désaltérer) est un concurrent…",
      o: ["direct", "indirect", "prescripteur", "fournisseur"], c: 1,
      e: "Concurrence indirecte : un produit différent qui satisfait le même besoin. Concurrence directe : le même produit." },
    { ch: 1, q: "Une entreprise vend 30 000 bouteilles sur un marché de 600 000 bouteilles. Sa part de marché en volume est de…",
      o: ["2 %", "20 %", "5 %", "50 %"], c: 2,
      e: "Part de marché = ventes de l'entreprise ÷ ventes du marché × 100 = 30 000 ÷ 600 000 × 100 = 5 %." },
    { ch: 1, q: "Des réunions de groupe de 8 consommateurs pour comprendre leurs motivations et leurs freins : c'est une étude…",
      o: ["documentaire", "quantitative", "test", "qualitative"], c: 3,
      e: "Qualitative = le « pourquoi » (motivations, freins), sur un petit échantillon. La quantitative mesure le « combien »." },
    { ch: 1, q: "Bouteilles consignées, ingrédients locaux et moins de sucre pour tenir compte de l'intérêt de la société : c'est…",
      o: ["le marketing sociétal", "l'orientation produit", "l'orientation vente", "le marketing expérientiel"], c: 0,
      e: "Le marketing sociétal satisfait les clients en tenant compte de l'intérêt de la société et de l'environnement." },

    // Chapitre 2 – Créer de la valeur
    { ch: 2, q: "La valeur ajoutée se calcule ainsi :",
      o: ["CA − consommations en provenance des tiers", "Produits − charges", "Résultat net ÷ CA × 100", "Ressources stables − emplois stables"], c: 0,
      e: "VA = CA − consommations en provenance des tiers : la richesse créée par l'organisation elle-même." },
    { ch: 2, q: "Résultat net : 20 000 €. Chiffre d'affaires : 400 000 €. Le taux de profitabilité est de…",
      o: ["20 %", "2 %", "5 %", "50 %"], c: 2,
      e: "Profitabilité = résultat net ÷ CA × 100 = 20 000 ÷ 400 000 × 100 = 5 %." },
    { ch: 2, q: "Une application gratuite en version de base, avec des options payantes, suit le modèle…",
      o: ["de plateforme", "de l'abonnement", "publicitaire", "freemium"], c: 3,
      e: "Freemium : gratuit pour la version de base, payant pour les options." },
    { ch: 2, q: "La rentabilité financière rapporte le résultat net…",
      o: ["au chiffre d'affaires", "aux capitaux propres", "aux capitaux investis", "à la valeur ajoutée"], c: 1,
      e: "Rentabilité financière = résultat net ÷ capitaux propres × 100. Résultat net ÷ CA, c'est la profitabilité." },

    // Chapitre 3 – Les ressources pour produire
    { ch: 3, q: "Une marque connue et un savoir-faire sont des ressources…",
      o: ["tangibles", "intangibles", "financières", "d'exploitation"], c: 1,
      e: "Ressources intangibles (immatérielles), difficiles à imiter : source d'avantage concurrentiel durable." },
    { ch: 3, q: "Financer une machine par une location assortie d'une option d'achat, c'est…",
      o: ["l'affacturage", "l'autofinancement", "le crédit-bail", "une subvention"], c: 2,
      e: "Crédit-bail (leasing) : pas d'apport, souplesse, mais un coût total élevé." },
    { ch: 3, q: "FRNG = 80 000 € et BFR = 50 000 €. La trésorerie nette est de…",
      o: ["30 000 €", "130 000 €", "−30 000 €", "1,6"], c: 0,
      e: "TN = FRNG − BFR = 80 000 − 50 000 = 30 000 € : trésorerie positive, équilibre financier." },
    { ch: 3, q: "La GPEC consiste à…",
      o: ["calculer le coût complet des produits", "contrôler la qualité des produits", "fixer les prix de vente", "anticiper les besoins en emplois et en compétences"], c: 3,
      e: "Gestion prévisionnelle des emplois et des compétences : comparer les RH actuelles aux besoins futurs, puis recruter, former, faire évoluer." },

    // Chapitre 4 – Organiser la production
    { ch: 4, q: "Produire à partir de prévisions, puis stocker les produits, c'est travailler en…",
      o: ["flux poussés", "flux tendus", "juste-à-temps", "flux d'information"], c: 0,
      e: "Flux poussés : prévisions puis stock. Les flux tendus partent des commandes réelles (juste-à-temps)." },
    { ch: 4, q: "Un atelier fabrique 1 200 pièces en 300 heures de travail. Sa productivité horaire est de…",
      o: ["0,25 pièce par heure", "4 pièces par heure", "900 pièces", "360 000 pièces"], c: 1,
      e: "Productivité = production ÷ facteurs utilisés = 1 200 ÷ 300 = 4 pièces par heure." },
    { ch: 4, q: "La roue de Deming (PDCA : Plan, Do, Check, Act) est un outil…",
      o: ["de calcul des coûts", "de financement", "d'amélioration continue de la qualité", "de recrutement"], c: 2,
      e: "PDCA = démarche permanente de progrès, qui implique les salariés (amélioration continue)." },
    { ch: 4, q: "Un produit dégage une marge sur coût spécifique positive. L'entreprise a intérêt à…",
      o: ["le supprimer tout de suite", "doubler son prix", "le sous-traiter", "le garder : il aide à couvrir les charges communes"], c: 3,
      e: "Marge sur coût spécifique = CA − coût spécifique. Positive : le produit contribue à couvrir les charges communes." },

    // Chapitre 5 – Le numérique et la production
    { ch: 5, q: "Une maintenance déclenchée quand les données des capteurs annoncent une panne est…",
      o: ["curative", "prédictive", "préventive", "occasionnelle"], c: 1,
      e: "Curative = après la panne ; préventive = selon un calendrier ; prédictive = quand les données l'annoncent." },
    { ch: 5, q: "« 72 °C relevés sur la machine n° 3 » est…",
      o: ["une information", "une décision", "une donnée", "un workflow"], c: 2,
      e: "Mesure brute, non interprétée : une donnée. « La machine risque de surchauffer » serait une information." },
    { ch: 5, q: "Le PGI (ERP) se caractérise par…",
      o: ["une base de données unique partagée par tous les services", "des documents uniquement sur papier", "un logiciel par service, sans lien entre eux", "un réseau social pour les clients"], c: 0,
      e: "Le PGI repose sur une base de données unique : c'est l'interface entre la production et la gestion." },
    { ch: 5, q: "Lequel de ces éléments est une LIMITE de la transformation numérique ?",
      o: ["Une meilleure traçabilité", "Un pilotage en temps réel", "Moins d'arrêts machine", "Le risque de cyberattaque"], c: 3,
      e: "Les trois autres sont des apports. Coût, cybersécurité, dépendance aux prestataires, RGPD : ce sont des limites." },

    // Chapitre 6 – Un fonctionnement cohérent
    { ch: 6, q: "Fixer à une équipe un délai et un coût sans lui imposer la méthode, c'est la standardisation…",
      o: ["des procédés", "des résultats", "des qualifications", "des normes"], c: 1,
      e: "Standardisation des résultats : on fixe l'objectif, pas la méthode (Mintzberg)." },
    { ch: 6, q: "Tâches parcellisées, règles nombreuses et peu d'autonomie : c'est une organisation du travail…",
      o: ["souple", "décentralisée", "rigide", "par projet"], c: 2,
      e: "Organisation rigide (héritage du taylorisme). La souple mise sur la polyvalence et l'autonomie." },
    { ch: 6, q: "Dans une organisation décentralisée…",
      o: ["des décisions sont déléguées aux niveaux inférieurs", "toutes les décisions restent au sommet", "il n'y a plus de hiérarchie", "les salariés n'ont aucune autonomie"], c: 0,
      e: "Décentralisation : réactivité et motivation, mais risque d'incohérence." },
    { ch: 6, q: "Le lean management cherche avant tout à…",
      o: ["augmenter les stocks", "éliminer les gaspillages", "supprimer les contrôles qualité", "centraliser le pouvoir"], c: 1,
      e: "Lean (issu du toyotisme) : chasser les gaspillages en impliquant les salariés dans l'amélioration continue." }
  ]
};
