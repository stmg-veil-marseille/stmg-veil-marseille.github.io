// Défi STMG – Terminale MSGN – Chapitres 4 (QG 1.3) et 5 (QG 1.4)
// c = indice de la bonne réponse (0 = rouge ▲, 1 = bleu ◆, 2 = jaune ●, 3 = vert ■)
export const QUIZ = {
  titre: "Chapitres 4 et 5 – Organiser la production & transformations numériques",
  duree: 20, // secondes par question
  questions: [
    { ch: 4, q: "Une robe de mariée réalisée sur mesure relève d'une production…",
      o: ["à l'unité", "en série", "en continu", "en flux poussé"], c: 0,
      e: "Produit unique et personnalisé : production à l'unité (coût et délai élevés)." },
    { ch: 4, q: "Un haut-fourneau qui fonctionne 24 h sur 24 parce que son arrêt coûterait trop cher : c'est une production…",
      o: ["à l'unité", "en discontinu", "en continu", "sur mesure"], c: 2,
      e: "Flux ininterrompu justifié par des équipements dont l'arrêt coûterait cher : production en continu." },
    { ch: 4, q: "Chez Toyota, le kanban est…",
      o: ["une norme internationale de qualité", "une étiquette qui demande à l'étape amont de produire ce qui a été retiré", "un robot d'assemblage", "un logiciel de paie"], c: 1,
      e: "L'aval vient chercher ce dont il a besoin ; l'amont ne fabrique que ce qui vient d'être retiré : flux tiré." },
    { ch: 4, q: "Dans un flux TIRÉ…",
      o: ["on produit à l'avance et on stocke", "le fournisseur décide des quantités", "on produit seulement la nuit", "c'est la demande du client qui déclenche la production"], c: 3,
      e: "Flux tiré = la demande de l'aval déclenche la production de l'amont (juste-à-temps). Produire à l'avance et stocker, c'est le flux poussé." },
    { ch: 4, q: "Le jidoka (avec l'andon) consiste à…",
      o: ["arrêter la ligne dès qu'une anomalie apparaît", "produire le plus vite possible", "sous-traiter le contrôle qualité", "augmenter les stocks de sécurité"], c: 0,
      e: "« Automatisation avec une touche humaine » : on arrête dès qu'une anomalie apparaît, l'andon alerte le responsable." },
    { ch: 4, q: "Des pièces défectueuses mises au rebut dans l'atelier, avant livraison : quel coût de la qualité ?",
      o: ["Coût de prévention", "Coût d'évaluation", "Coût de défaillance interne", "Coût de défaillance externe"], c: 2,
      e: "Défaut détecté AVANT la livraison au client : défaillance interne. Après la livraison (retour sous garantie), ce serait externe." },
    { ch: 5, q: "Une maintenance PRÉDICTIVE intervient…",
      o: ["après la panne", "selon un calendrier fixe", "quand les données des capteurs annoncent une panne", "uniquement pendant les vacances"], c: 2,
      e: "Curative = après la panne ; préventive = selon un calendrier ; prédictive = quand les données l'annoncent." },
    { ch: 5, q: "Le PGI (ERP) est un progiciel qui…",
      o: ["remplace tous les salariés", "intègre toutes les fonctions de gestion autour d'une base de données unique", "sert uniquement à envoyer des mails", "stocke les documents papier"], c: 1,
      e: "Une base de données unique partagée par tous les services : c'est l'interface entre production et gestion." },
    { ch: 5, q: "« 72 °C relevés par le capteur de la machine n° 3 » est…",
      o: ["une décision", "une information interprétée", "un workflow", "une donnée"], c: 3,
      e: "Mesure brute, non interprétée : une donnée. « La machine risque de surchauffer » serait une information." },
    { ch: 5, q: "La circulation automatique d'une demande d'intervention (créée, validée, puis envoyée au technicien) s'appelle…",
      o: ["un workflow", "l'open data", "le cloud computing", "la dématérialisation"], c: 0,
      e: "Workflow (flux de travaux) : circulation automatisée des tâches entre acteurs selon des règles prédéfinies." },
    { ch: 5, q: "Les heures d'arrêt machine passent de 40 h à 30 h par mois. Le taux d'évolution est de…",
      o: ["−10 %", "−25 %", "−33,3 %", "+25 %"], c: 1,
      e: "(30 − 40) / 40 × 100 = −25 %." },
    { ch: 5, q: "Lequel de ces éléments est une LIMITE (un risque) de la transformation numérique ?",
      o: ["Une meilleure traçabilité", "Des décisions en temps réel", "Une cyberattaque qui bloque la production", "Des tâches enrichies"], c: 2,
      e: "Les trois autres sont des apports. Cybersécurité, dépendance aux prestataires et coût de l'investissement sont des limites." }
  ]
};
