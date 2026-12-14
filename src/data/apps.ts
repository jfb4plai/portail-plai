import type { AppItem } from '../types';

const apps: AppItem[] = [
  {
    id: 'planbot',
    audience: 'enseignant + élève',
    name: 'PlanBot',
    description: "Jeu de rééducation des fonctions exécutives : planification, inhibition, mémoire de travail, métacognition. Pour logopèdes, psychomotriciens et enseignants spécialisés FWB. 6 niveaux progressifs, 11 paramètres cliniques configurables.",
    url: 'https://planbot-plai.vercel.app',
    emoji: '🤖',
    category: 'Fonctions exécutives',
    status: 'disponible',
    color: 'indigo',
    section: 'sensibilisation',
    guide: {
      scientific: {
        summary:
          "PlanBot repose sur les modèles neurocognitifs des fonctions exécutives (FE) : planification, inhibition, mémoire de travail et flexibilité cognitive. Le jeu combine deux paradigmes validés — résolution de labyrinthe planifiée (FE de planification) et paradigme Go/No-Go adapté au feu tricolore (FE d'inhibition) — et intègre des outils de suivi clinique : détection des persévérations, estimation de confiance (métacognition), verbalisation de séquence et mode exécution directe (impulsivité motrice).",
        references: [
          {
            citation: 'Diamond, A. (2013). Executive Functions. Annual Review of Psychology, 64, 135–168. Réel, hors corpus RISS.',
            content:
              "Les fonctions exécutives comprennent l'inhibition, la mémoire de travail et la flexibilité cognitive. Ces trois composantes, et celles qui en dérivent (planification, résolution de problèmes), sont indispensables à la réussite scolaire et au développement personnel.",
          },
          {
            id: 'tel-04717319',
            citation:
              'Abou Assi, K. (2022). Implication des fonctions exécutives dans les activités de codage et de robotique : un effet de réciprocité ? Thèse, Université de Rouen Normandie.',
            content:
              "Les activités de codage et de robotique mobilisent intensément les FE (planification séquentielle, inhibition des erreurs, mise à jour en MDT). L'entraînement par ces activités améliore en retour les performances exécutives mesurées.",
          },
          {
            id: 'tel-04496182',
            citation:
              "Rezende, G. (2022). Entraînement au contrôle inhibiteur et méditation de pleine conscience : une approche multi-niveaux et développementale. Thèse, Université Paris Cité.",
            content:
              "Les paradigmes de réponse temporisée (Stop Signal, Go/No-Go) constituent des outils valides pour l'entraînement et la rééducation du contrôle inhibiteur chez l'enfant et l'adolescent. Le feu tricolore de PlanBot s'inscrit dans cette famille de paradigmes.",
          },
          {
            id: 'tel-01259986',
            citation:
              "Moreno Torres, M. (2014). La relation gestes-parole dans la planification de la résolution du problème de la Tour de Hanoï chez des enfants, adolescents et adultes colombiens. Thèse, Université de Toulouse.",
            content:
              "La Tour de Hanoï est le paradigme classique de planification optimale par séquences — même structure cognitive que PlanBot (trouver le chemin le plus court). L'indicateur de chemin optimal (+2 pts bonus) s'ancre dans ce paradigme.",
          },
          {
            id: 'dumas-02180844',
            citation:
              "de Lepineau, J. (2018). Étude de l'hypothèse d'une fatigabilité cognitive excessive comme substrat de l'impulsivité chez les adultes avec TDAH. Mémoire, Université de Bordeaux.",
            content:
              "La persévération — persistance dans un schéma cognitif erroné — est associée au déficit d'inhibition dans le TDAH. PlanBot détecte automatiquement les séquences en échec répétées et les signale au thérapeute via un compteur.",
          },
          {
            id: 'hal-04457436',
            citation:
              "Allix, P., Lubin, A., Lanoë, C., & Rossi, S. (2023). Connais-toi toi-même : une perspective globale de la métacognition. Psychologie Française, 68(3), 451–469.",
            content:
              "Les jugements d'estimation de confiance ('est-ce que je suis sûr de ma réponse ?') constituent un indicateur fiable du monitoring métacognitif. PlanBot sollicite ce jugement après chaque planification, avant l'exécution.",
          },
          {
            id: 'dumas-00905984',
            citation:
              "Carre, E. & de Casas, C. (2013). La verbalisation des procédures favorise-t-elle l'autorégulation des élèves ? Mémoire ESPE.",
            content:
              "Verbaliser une procédure améliore l'autorégulation — ce qui est exactement la logique du mode verbalisation dans PlanBot : nommer à voix haute le chemin planifié avant de valider.",
          },
          {
            id: 'dumas-01592161',
            citation:
              "Brouilliard Rouseau, L. (2017). Joindre le geste… Intérêt de la psychomotricité dans la prise en charge des troubles des fonctions exécutives : tentative d'élaboration d'un test psychomoteur évaluant les capacités d'inhibition chez l'enfant. Mémoire, Université de Bordeaux.",
            content:
              "Faire verbaliser avant de se lancer réduit l'impulsivité motrice et cognitive. PlanBot distingue un mode planification préalable d'un mode exécution directe (⚡) permettant d'observer et de travailler l'impulsivité chez l'enfant.",
          },
        ],
      },
      howto: {
        steps: [
          {
            title: 'Se connecter',
            items: [
              "Un compte est requis pour accéder à PlanBot et sauvegarder les séances.",
              "Créer un compte ou se connecter sur la page d'accueil de l'application.",
              "Le tableau de bord et l'historique des séances sont liés au compte connecté.",
            ],
          },
          {
            title: 'Configurer la session',
            items: [
              "Entrer le prénom du joueur et choisir le groupe d'âge (6 ans / 7–10 ans / 11–13 ans).",
              'Choisir le niveau de départ (1 = planification seule, 6 = toutes FE combinées).',
              "Ouvrir « Réglages thérapeute » pour personnaliser :",
              "→ Feu tricolore : mode (off / fixe / aléatoire), tempo (lent/moyen/rapide), durée orange.",
              "→ Timer de planification : pression temporelle fixe ou aléatoire pour travailler l'impulsivité.",
              "→ Masquage temporel : la grille se cache après X secondes (entraînement de la MDT).",
              "→ Direction désactivée : une flèche inaccessible (contrainte de flexibilité).",
              "→ Verbalisation : bannière rappelant de lire le chemin à voix haute avant de valider.",
              "→ Mode exécution directe ⚡ : le robot se déplace case par case sans planification préalable.",
            ],
          },
          {
            title: 'Phase 1 — Planifier le chemin',
            items: [
              "Le robot 🤖 doit rejoindre l'étoile ⭐ en évitant les murs 🧱.",
              'Construire une séquence de commandes (↑ ↓ ← →) avec les boutons directionnels.',
              "Aux niveaux 3–4 : ramasser la ou les clés 🔑 dans l'ordre avant l'étoile.",
              'Groupe 11-13 ans, niveaux 5–6 uniquement : le modificateur 🔀 inverse gauche et droite après passage.',
              "Cliquer « Valider » pour vérifier le chemin. Un indice oriente la révision en cas d'erreur.",
              "Badge ⭐ Optimal visible : si la séquence atteint l'étoile avec le minimum de commandes → +2 pts bonus.",
              "Badge 🔁 Persévération : PlanBot détecte et compte les séquences en échec identiques soumises plusieurs fois.",
              "En mode exécution directe ⚡ : chaque bouton déplace immédiatement le robot — pas de séquence à construire.",
            ],
          },
          {
            title: 'Estimation de confiance (métacognition)',
            items: [
              "Après validation réussie, l'enfant évalue sa confiance : 😟 / 😐 / 🙂 / 💪.",
              "Cette étape sollicite le monitoring métacognitif : 'Est-ce que je suis sûr que mon chemin va fonctionner ?'",
              "Le rating est sauvegardé et consultable dans le tableau de bord.",
            ],
          },
          {
            title: 'Phase 2 — Exécuter au feu tricolore',
            items: [
              "La séquence validée s'exécute commande par commande.",
              'Attendre le feu vert 🟢, puis appuyer sur le bouton pour avancer le robot.',
              'Appuyer trop tôt (rouge/orange) ou trop tard (fenêtre expirée) coûte 1 point.',
              "Tempo configurable : lent (3–5 s de vert), moyen (2–3 s), rapide (1–2 s) — durées tirées aléatoirement pour chaque déplacement afin de rendre le rythme imprévisible.",
              "En mode « Désactivé », le feu est absent : appuyer librement.",
            ],
          },
          {
            title: 'Tableau de bord',
            items: [
              "Accessible via le bouton 📊 depuis l'écran de profil.",
              "Historique par joueur : score, essais de planification, persévérations, confiance, précision au feu tricolore.",
              'Ajouter ou modifier une note clinique directement dans le tableau.',
            ],
          },
        ],
        tip: "Débuter niveau 1, feu désactivé, aucune contrainte. Introduire le timer de planification (30 s fixe) au niveau 2 pour observer l'impulsivité. Activer la verbalisation dès qu'une persévération est détectée. Utiliser le mode exécution directe ⚡ en séance initiale pour évaluer le profil spontané de l'enfant.",
      },
    },
  },
  {
    id: 'flashfwb',
    audience: 'enseignant + élève',
    name: 'FlashPLAI',
    description: "Flashcards interactives pour la mémorisation. Création de decks par l'enseignant (saisie, import Markdown ou CSV, image, pictogrammes ARASAAC, audio, brouillon IA à relire), révision par système Leitner (3 boîtes, espacement optionnel) pour les élèves — sans compte, avec un code de classe ou un QR code, un prénom ou un code élève anonyme. Mode « Lecture facilitée » (Arial, interligne agrandi). Formules mathématiques saisies visuellement, sans syntaxe à apprendre. Impression recto-verso (8 cartes par page), code de classe à durée de validité réglable, installation sur l'appareil. Éditeur de paquet en onglets (Cartes, Réglages, Importer, Partager), avec cartes repliables pour les longs paquets. Suivi en deux onglets : une ligne par élève, dépliable pour voir les cartes à revoir et « presque », et la liste des cartes difficiles. Quand l'enseignant modifie une carte déjà travaillée, il choisit s'il remet sa progression à zéro (changement de sens) ou la conserve (simple correction) ; la progression d'une carte supprimée disparaît avec elle. Import intelligent : réimporter une question déjà présente met sa réponse à jour sans doublon ni perte de progression ; modèle Excel et CSV téléchargeables (cellules multilignes et CSV Excel en ANSI acceptés). Utilisable hors ligne par l'élève : les cartes sont copiées sur l'appareil à la première entrée en ligne, les réponses sont envoyées à la reconnexion (la plus récente gagne) et l'enseignant voit la date de dernière synchronisation ; bouton « Préparer pour le hors ligne » (images, formules). La première entrée avec un code de classe se fait en ligne. Accueil à deux entrées (« Je suis enseignant·e » / « Je suis élève »).",
    url: 'https://flashfwb.vercel.app',
    emoji: '🃏',
    category: 'Mémorisation',
    status: 'disponible',
    color: 'indigo',
    section: 'applications',
    guide: {
      scientific: {
        summary: "FlashPLAI s'appuie sur deux principes validés par les sciences cognitives : le rappel actif (l'élève cherche la réponse avant de retourner la carte) et l'auto-évaluation immédiate (À revoir / Presque / Je sais). Sa réponse range la carte dans l'une des 3 boîtes de Leitner ; par défaut, une session présente d'abord les cartes à revoir. Par défaut, l'application ne planifie pas les révisions dans le temps. Une option par paquet les espace (« Presque » après 1 jour, « Maîtrisé » après 3 jours, « A revoir » toujours proposée) : ces délais sont des repères simples, pas des valeurs issues d'une étude. Sans l'option, c'est l'enseignant qui répartit les sessions sur plusieurs jours.",
        references: [
          {
            id: 'tel-03216648',
            citation: "Choffin, B. (2021). Algorithmes d'espacement adaptatif de l'apprentissage pour l'optimisation de la maîtrise à long terme de composantes de connaissance.",
            content: "La répétition espacée améliore significativement la mémorisation à long terme par rapport à une révision « massée » en une seule session — c'est l'effet d'espacement (spacing effect). Les algorithmes adaptatifs ajustent l'intervalle de révision selon les performances de l'apprenant. FlashPLAI reprend le rangement en boîtes de Leitner ; son option d'espacement n'est qu'une approximation simple de ce principe, sans algorithme adaptatif.",
          },
          {
            id: 'dumas-03775591',
            citation: 'Gayraud-Simon, N. (2022). Les apports des sciences cognitives à la mémorisation en classe de collège.',
            content: "La relecture est la stratégie de mémorisation préférée des élèves, mais ce mémoire la range parmi les méthodes chronophages et peu efficaces. Il s'appuie sur l'effet test (Roediger et Karpicke) : se forcer à retrouver l'information consolide mieux la mémoire à long terme que la relire.",
          },
          {
            id: 'dumas-04842736',
            citation: 'Lacombe, A. (2024). Utilisation de flashcard sous forme de schéma fonctionnel en situation d\'apprentissage : étude d\'une approche combinée dans le processus de mémorisation à long terme.',
            content: "L'étude associe flashcards et schéma fonctionnel et y voit un double effet de test : rappel par les flashcards, puis vérification du schéma construit. Dans FlashPLAI, chaque face d'une carte peut recevoir une image.",
          },
        ],
      },
      howto: {
        steps: [
          {
            title: 'Créer un deck',
            items: [
              "Sur l'accueil, choisissez « Je suis enseignant·e », puis connectez-vous ou créez un compte → \"Nouveau deck\"",
              "Donnez un nom (ex. : Tables de multiplication — 7×)",
              "L'éditeur a quatre onglets : « Cartes » (saisie), « Réglages » (langues, voix, ordre Leitner, espacement ; un résumé reste visible sous le nom), « Importer » et « Partager ». La barre « Sauvegarder / Réviser » reste en bas de l'écran",
              "Onglet « Cartes » : recto (question/terme) + verso (réponse/définition). Au-delà de 8 cartes, elles s'affichent repliées (question et réponse sur une ligne, ⚠ si incomplète) ; un clic les déplie, et « Tout replier / Tout déplier » agit sur l'ensemble",
              "Enrichissez chaque face avec une image (upload ou recherche ARASAAC) ou un enregistrement audio",
              "Pour une formule (fraction, exposant, racine), cliquez « ∑ Formule » sur la carte : l'éditeur visuel et son clavier mathématique évitent d'apprendre une syntaxe. Le signe $ est réservé aux formules : écrivez les prix avec €",
              "Onglet « Partager » → « Imprimer les cartes » : feuilles A4 recto-verso, 8 cartes par page, pour les élèves sans écran",
              "Onglet « Importer » → « Claude » (ou Markdown, CSV) : indiquez le niveau et ce que vous avez vu en classe, collez le prompt dans votre IA, puis relisez et adaptez chaque carte avant de sauvegarder",
            ],
          },
          {
            title: 'Partager avec les élèves',
            items: [
              "Onglet « Partager » → « Code de classe et QR code » : le paquet est sauvegardé s'il est nouveau, puis un code et un QR code sont générés",
              "Les élèves choisissent « Je suis élève » (ou scannent le QR code), entrent leur prénom (ou un code élève) et le code de classe — aucun compte nécessaire",
              "Pour ne stocker aucun prénom : dans la fenêtre du code de classe, « Utiliser des codes élèves » imprime une liste E01, E02… à distribuer ; vous seul gardez la correspondance",
              "Dans la même fenêtre, « Durée de validité du code » permet de fixer une fin (1 semaine, 1 mois, fin d'année scolaire) et de prolonger le même code ensuite",
              "Ils pratiquent en mode auto-évaluation (À revoir / Presque / Je sais) — le système Leitner répartit les cartes en 3 boîtes",
              "Sur un appareil partagé, les prénoms déjà utilisés sont proposés en un clic et peuvent être effacés de l'appareil ; l'application peut s'installer comme une application, mais les paquets demandent une connexion",
            ],
          },
          {
            title: 'Suivi',
            items: [
              "« Voir les résultats » (onglet « Partager » de l'éditeur, ou « Résultats » sur l'accueil) : onglet « Élèves », une ligne par élève avec la répartition Leitner (À revoir / Presque / Maîtrisé) ; un clic sur la ligne affiche les cartes concernées",
              "Onglet « Cartes difficiles » : les cartes qu'au moins la moitié des élèves laissent en boîte « À revoir », un bon point de départ pour une remédiation en classe",
              "Réactivez un deck en fin de séquence pour ancrer les apprentissages",
            ],
          },
        ],
        tip: "Privilégiez des sessions courtes et fréquentes (5 min / jour) plutôt qu'une longue session hebdomadaire. L'audio est particulièrement utile pour les élèves DYS ou allophones.",
      },
    },
  },
  {
    id: 'picto-lecture',
    audience: 'enseignant',
    name: 'Picto Lecture',
    description: 'Deux usages : convertir un texte en pictogrammes (simplification inspirée du FALC, export PDF et Word) ou composer un TLA (tableau de langage assisté), à imprimer ou à utiliser sur tablette avec la voix.',
    url: 'https://picto-lecture.vercel.app',
    emoji: '🖼️',
    logo: '/logo-picto-lecture.svg',
    category: 'Lecture',
    status: 'disponible',
    color: 'purple',
    section: 'applications',
    guide: {
      scientific: {
        summary: "Picto Lecture s'inscrit dans la tradition de la Communication Alternative et Augmentée (CAA) en rendant le texte accessible par le canal visuel. L'association texte + pictogramme active un double encodage (verbal et visuel) qui renforce la compréhension et la mémorisation — bénéfice validé pour les élèves avec TSA, retard de langage ou difficultés de lecture.",
        references: [
          {
            id: 'dumas-02972128',
            citation: "Chasseur, L. (2020). ÉvalCom : évaluation de l'acceptabilité et l'utilisabilité des outils de CAA par tableaux de pictogrammes.",
            content: "Les outils CAA par pictogrammes améliorent l'accès au sens pour les élèves à besoins spécifiques, à condition d'être intégrés dans une pratique régulière et contextualisée.",
          },
          {
            id: 'dumas-03695978',
            citation: 'Ferreira, C. (2021). Un outil novateur au service des compétences en langage oral chez les plus jeunes élèves : les tableaux de langage assisté.',
            content: "Le recours aux pictogrammes en lecture partagée développe les compétences langagières orales dès la maternelle, y compris pour des élèves sans troubles déclarés.",
          },
          {
            id: 'dumas-04390420',
            citation: 'Fouré, L. (2023). Influence des Tableaux de Langage Assisté sur les compétences pronominales chez des enfants présentant un TSA.',
            content: "L'image-symbole (pictogramme) constitue un pont cognitif entre le langage oral et le sens, particulièrement bénéfique pour les élèves présentant un TSA ou un retard de langage.",
          },
          {
            id: 'tel-04807443',
            citation: 'Balssa, F. (2024). Facile à Lire et à Comprendre (FALC) et école inclusive : questionnements et applications des règles FALC en école élémentaire.',
            content: "Le FALC officiel exige une relecture participative par une personne porteuse de déficience intellectuelle. Picto Lecture s'inspire de règles FALC pour une simplification syntaxique ponctuelle (phrases courtes, une idée par phrase), sans se substituer à une traduction FALC certifiée — l'exposition à des phrases de complexité croissante reste nécessaire à l'apprentissage de la lecture.",
          },
        ],
      },
      howto: {
        steps: [
          {
            title: 'Mode Histoire : préparer un texte',
            items: [
              'Connectez-vous → "Nouvelle histoire"',
              'Donnez un titre au texte',
              'Tapez ou collez votre texte — ou importez un fichier .docx / .txt',
            ],
          },
          {
            title: 'Simplifier le texte (optionnel)',
            items: [
              'Cliquez "Simplifier (inspiré du FALC) avant génération" si la syntaxe elle-même fait obstacle (déficience intellectuelle, dyslexie sévère, allophone)',
              'Le texte simplifié reste éditable — relisez et ajustez avant de continuer',
              "Ce n'est pas du FALC certifié : à réserver aux cas ponctuels, pas à utiliser pour chaque histoire",
            ],
          },
          {
            title: 'Configurer la conversion',
            items: [
              'Dans le panneau Paramètres, choisissez la langue (français/anglais)',
              'Cochez les catégories à pictogrammiser : Noms, Verbes, Adjectifs',
              'Ajoutez des listes de mots personnalisés (expressions multi-mots supportées : ex. "Père Noël")',
              'Activez "Masquer le texte sous les pictogrammes" pour les exercices oraux ou dictées',
            ],
          },
          {
            title: 'Valider le résultat',
            items: [
              'Cliquez "Générer les pictogrammes"',
              'Les mots en orange sont ambigus → cliquez pour choisir un pictogramme alternatif',
              'Cliquez sur n\'importe quel mot pour lui ajouter / modifier / retirer un pictogramme',
            ],
          },
          {
            title: 'Exporter',
            items: [
              'PDF → impression directe pour la classe',
              'Word (.docx) → document éditable, images intégrées dans le texte, idéal pour travail élève',
              'Sauvegarder → retrouver l\'histoire depuis n\'importe quel appareil',
            ],
          },
          {
            title: 'Mode Tableau (TLA) : composer le tableau',
            items: [
              'Choisissez l\'onglet "Tableau (TLA)", puis une banque d\'images : ARASAAC, Sclera, Mulberry ou Consignes PLAI (une seule par tableau)',
              'Réglez la grille : 1 à 6 pictos par ligne, 1 à 8 lignes',
              'Écrivez un mot par ligne (ou partez d\'un modèle), puis "Remplir la grille"',
              'Cliquez sur chaque case marquée "à vérifier" pour confirmer ou changer l\'image et choisir sa couleur',
              'Sclera, Mulberry et Consignes PLAI ne couvrent pas tous les mots : l\'app indique combien restent sans image',
            ],
          },
          {
            title: 'Imprimer le tableau',
            items: [
              'Orientation automatique, portrait ou paysage ; la taille approximative des pictos s\'affiche avant impression',
              'Ajoutez un titre, un texte de pied de page et une date, sans nom d\'élève',
              '"Imprimer ou enregistrer en PDF" : logo PLAI et crédit de la banque inclus',
              '"Enregistrer" range le tableau dans votre compte sous son titre ; "Mes tableaux" permet de le rouvrir, le copier ou le supprimer',
            ],
          },
          {
            title: 'Faire parler le tableau',
            items: [
              'Dans une case, "Écouter" lit le mot avec la voix Charline (français de Belgique)',
              'Mot mal prononcé : corrigez le champ "Prononciation" (« fisse » pour « fils »), le texte affiché ne change pas',
              'Vitesse au choix : 100, 75 ou 50 %',
              'Écoutez chaque case avant de la proposer aux élèves ; la voix demande une connexion internet',
            ],
          },
          {
            title: 'Mode tablette (facultatif)',
            items: [
              'Sur la tablette, connectez-vous, ouvrez le tableau dans "Mes tableaux", puis touchez "Mode tablette"',
              'Plein écran : chaque case touchée est prononcée',
              'Pour sortir, touchez deux fois "Quitter"',
              'Sur iPad, "Accès guidé" (réglages d\'accessibilité) empêche de quitter l\'app',
            ],
          },
          {
            title: 'Banque Consignes PLAI (admins)',
            items: [
              'Les admins désignés voient "Admin : gérer la banque Consignes" sous le tableau',
              'Une image par consigne (PNG, JPEG, WebP ou SVG, carrée sur fond blanc) ; le nom du fichier propose le mot',
              'Cochez la validation, puis publiez : l\'image devient disponible pour tous les utilisateurs',
              'Jamais de photo d\'élève : les images sont accessibles à toute personne qui a leur adresse',
            ],
          },
        ],
        tip: "Créez des listes de mots personnalisés pour le vocabulaire spécifique de vos élèves (prénoms, lieux familiers, vocabulaire de classe). Le mode 'masquer le texte' transforme l'activité en exercice d'expression orale guidée par les images.",
      },
    },
  },
  {
    id: 'definifwb',
    audience: 'enseignant + élève',
    name: 'DéfiniFWB',
    description: 'Séances interactives de vocabulaire pour TBI. Six modes de jeu, import CSV/PDF, pictogrammes ARASAAC, QR code élève.',
    url: 'https://definifwb.vercel.app',
    emoji: '📖',
    category: 'Vocabulaire',
    status: 'disponible',
    color: 'purple',
    section: 'applications',
    guide: {
      scientific: {
        summary: "DéfiniFWB transforme une leçon de vocabulaire traditionnelle (frontale, passive) en activité collective interactive, conforme aux recommandations sur l'usage pédagogique du TBI. L'efficacité du TBI dépend du mode d'usage : un usage partagé et participatif, où les élèves sont acteurs, produit des gains d'apprentissage que l'usage frontal ne génère pas.",
        references: [
          {
            id: 'tel-04137370',
            citation: "Redouani, A. (2022). L'impact de l'usage pédagogique du Tableau Blanc Interactif (TBI) sur l'engagement scolaire des élèves.",
            content: "L'usage du TBI en classe augmente significativement l'engagement comportemental et cognitif des élèves, à condition que l'outil soit intégré dans une démarche participative.",
          },
          {
            id: 'dumas-03933008',
            citation: 'Grondin, O. (2019). Apprendre et enseigner autrement avec le tableau interactif.',
            content: "Le TBI n'améliore les apprentissages que lorsqu'il génère de l'interaction entre élèves et entre élèves et contenu — pas en usage purement frontal.",
          },
          {
            id: 'dumas-01938967',
            citation: "Hesto, J. (2018). L'impact du TBI sur la motivation et la réussite scolaire.",
            content: "La motivation intrinsèque est renforcée quand l'élève est acteur — ce que les modes de jeu de DéfiniFWB visent explicitement.",
          },
        ],
      },
      howto: {
        steps: [
          {
            title: 'Créer une séance',
            items: [
              'Connectez-vous → "Nouvelle séance"',
              'Entrez votre liste de mots : saisie manuelle, import CSV ou PDF',
              'Pour chaque mot : définition, image optionnelle, pictogramme ARASAAC',
            ],
          },
          {
            title: 'Choisir le mode de jeu',
            items: [
              '6 modes disponibles : Mot cliquable, Clavier guidé, Relier, Retrouver le mot, Quiz flash, Indice progressif',
              'Projetez l\'application sur le TBI ou partagez l\'URL via QR code',
            ],
          },
          {
            title: 'Lancer avec les élèves',
            items: [
              'Mode TBI : activité collective projetée, l\'enseignant anime',
              'Mode élève : les élèves accèdent à la séance depuis leur tablette via QR code ou URL',
            ],
          },
          {
            title: 'Après la séance',
            items: [
              'Consultez les statistiques de consultation par mot (nombre de fois qu\'un mot a été cliqué/consulté)',
              'Réutilisez la séance lors d\'une prochaine séquence',
            ],
          },
        ],
        tip: "Utilisez le mode TBI pour une activité collective, puis activez le mode élève (QR code) pour une consolidation autonome sur tablette.",
      },
    },
  },
  {
    id: 'droite-graduee',
    audience: 'enseignant + élève',
    name: 'Droite Graduée',
    description: "Activités interactives sur la droite graduée, à projeter sur un TBI ou à faire sur l'écran d'un élève. Estimation, apprentissage multi-droites et mix. Configurations sauvegardées par l'enseignant.",
    url: 'https://droite-graduee.vercel.app',
    emoji: '📏',
    category: 'Numération',
    status: 'disponible',
    color: 'blue',
    section: 'applications',
    guide: {
      scientific: {
        summary: "Droite Graduée propose le placement de nombres sur une droite graduée. La recherche francophone du corpus RISS à ce sujet est nuancée : des textes distinguent la ligne numérique mentale, la droite numérique et la droite graduée, un texte critique la place donnée au placement des nombres, et un mémoire d'orthophonie étudie un jeu sur la ligne numérique. Aucun de ces textes ne démontre l'efficacité de cette application elle-même.",
        references: [
          {
            id: 'hal-05519479',
            citation: 'Fanjat, J. & Roditi, E. (2025). Interrogations didactiques à propos de la ligne numérique mentale.',
            content: "Les auteurs distinguent trois objets : la ligne numérique mentale (objet de la psychologie cognitive), la droite numérique (objet mathématique) et la droite graduée (représentation utilisée dans les activités mathématiques et l'enseignement). Ils se demandent si la ligne numérique mentale doit devenir un objet d'enseignement. Ils relèvent aussi que la tâche d'évaluation nationale française de 2022, sur une droite graduée d'unité en unité de 0 à 10, peut se résoudre en comptant les graduations.",
          },
          {
            id: 'hal-05188689',
            citation: 'Hirsch, M. & Roditi, E. (2023). Quand les neurosciences analysent les apprentissages et en tirent des conséquences pour l\'enseignement.',
            content: "Analyse critique de deux recherches de neurosciences cognitives, dont celle du Conseil scientifique de l'Éducation nationale (2022) qui vise à montrer l'importance du placement des nombres sur la droite. Du point de vue didactique, les auteurs écrivent que placer un nombre sur la droite est un critère parmi d'autres de la connaissance des nombres, mais pas davantage, et ils discutent la validité de plusieurs questions du test.",
          },
          {
            id: 'dumas-04098715',
            citation: 'Vignali, J. (2022). Effets du jeu sur le développement de la ligne numérique mentale.',
            content: "Mémoire d'orthophonie : l'autrice crée un jeu mathématique et étudie ses effets sur la représentation de la ligne numérique mentale dans des classes de CP, en le comparant à un jeu phonologique, sur six semaines. Les résultats sont à consulter dans le mémoire.",
          },
        ],
      },
      howto: {
        steps: [
          {
            title: 'Configurer une activité',
            items: [
              'Connectez-vous → configurez vos paramètres (plage numérique, graduation, affichage)',
              'Définissez la plage numérique (ex. : 0–10, 0–100)',
              'Choisissez le type d\'activité : ① Estimation, ② Apprentissage multi-droites, ③ Mix',
              'Activité ① : choisissez le « Mode de la droite ». « Compter » numérote toutes les graduations (l\'élève peut compter les traits) ; « Estimer » n\'affiche que le début et la fin, ou le début, le milieu et la fin.',
              'Colonne de gauche, « Affichage » : « Un élève sur son appareil » ou « Projection TBI » (le bouton devient « Lancer sur TBI »). Ce choix est mémorisé sur l\'appareil.',
              'Activité ② : la « Consigne affichée » s\'écrit en haut de l\'écran élève ; aucun contrôle automatique ne la vérifie.',
            ],
          },
          {
            title: 'Utiliser en classe',
            items: [
              'Cliquez sur « Lancer pour l\'élève » ou « Lancer sur TBI » (selon l\'affichage choisi). L\'adresse de l\'application n\'ouvre pas d\'accès élève : elle ouvre la connexion enseignant.',
              'Projection TBI : plein écran, pièces et numéros agrandis (×1,6), « Valider » devient « Montrer la bonne position » ; l\'enseignant commente à l\'oral et rien n\'est noté. Retour enseignant sans confirmation.',
              'Un élève sur son appareil : il place la pièce (glisser, cliquer sur la droite ou flèches du clavier) puis valide ; « Mode enseignant » demande une confirmation.',
              'Sur une droite très serrée (pas imposé à 1 sur 0→1000, par exemple), les traits et les numéros sont espacés automatiquement ; la droite l\'écrit (« 1 numéro sur 5 »).',
              'Le bouton « Aa Lecture facilitée » (en bas à droite) passe l\'écran en Arial, agrandit le texte de 12,5 % et aère les lignes. Il se retient sur l\'appareil et disparaît pendant l\'activité élève.',
              'La page d\'accueil de l\'application présente les trois activités et renvoie vers ce mode d\'emploi. Une fois connecté, le bouton « Accueil » de l\'en-tête la rouvre ; « Retour à la configuration » ramène aux réglages. Ce bouton est caché pendant l\'activité élève.',
              'Variez les plages d\'une séance à l\'autre.',
            ],
          },
          {
            title: 'Sauvegarder et partager',
            items: [
              'Nommez et sauvegardez vos configurations → réutilisables d\'une séance à l\'autre',
              'Exportez vos configs en JSON pour les partager avec des collègues ou les importer sur un autre appareil',
            ],
          },
        ],
        tip: "Toutes les graduations numérotées permettent de compter les traits ; seules les extrémités (ou un repère au milieu) obligent à estimer. Le mode se choisit selon l'objectif de la séance.",
      },
    },
  },
  {
    id: 'dictation',
    audience: 'enseignant + élève',
    name: 'Dictée Interactive',
    description: "Séances de dictée interactives avec code d'accès élève. Mode clavier ou lettres mélangées, résultats en temps réel pour l'enseignant.",
    url: 'https://plai-french-interactive-dictation.vercel.app',
    emoji: '✍️',
    category: 'Orthographe',
    status: 'disponible',
    color: 'purple',
    section: 'applications',
    guide: {
      scientific: {
        summary: "Dictée Interactive répond aux trois conditions scientifiquement validées : pratique active de l'orthographe + feedback immédiat + réduction de l'anxiété liée à l'erreur (le numérique dédramatise).",
        references: [
          {
            id: 'tel-00979303',
            citation: "Pérez, M. (2013). L'apprentissage de l'orthographe lors de la dictée et la copie de mots manuscrits : effets des tâches et processus sous-jacents.",
            content: "La dictée reste une des modalités les plus efficaces pour l'apprentissage de l'orthographe lexicale — à condition que l'erreur soit traitée, pas seulement sanctionnée.",
          },
          {
            id: 'tel-00801214',
            citation: "Borchardt, G. (2012). L'influence des connaissances graphotactiques sur l'acquisition de l'orthographe lexicale.",
            content: "Le feedback immédiat après chaque erreur améliore significativement les performances lors d'évaluations différées — sans feedback, l'erreur se consolide.",
          },
          {
            id: 'dumas-02430370',
            citation: 'Massé, J. (2019). Usage du numérique en classe et effets sur la mobilisation chez les élèves de SEGPA.',
            content: "La dictée numérique avec correction immédiate augmente la mobilisation des élèves en difficulté — le numérique dédramatise l'erreur là où l'outil papier génère souvent blocage et démotivation.",
          },
        ],
      },
      howto: {
        steps: [
          {
            title: 'Créer une séance',
            items: [
              'Connectez-vous → "Nouvelle séance"',
              'Donnez un titre (ex. : Dictée semaine 12 — mots en -tion)',
              'Entrez votre liste de mots (une par ligne)',
            ],
          },
          {
            title: 'Configurer les options',
            items: [
              'Mode clavier : l\'élève tape le mot librement',
              'Mode lettres mélangées (par défaut) : l\'élève remet les lettres dans l\'ordre (plus accessible)',
              'Lettres parasites : des lettres supplémentaires s\'ajoutent pour corser l\'exercice',
              'Lettres pré-remplies : certaines lettres sont déjà placées (aide pour les élèves en difficulté)',
              'Image par mot : associez une illustration à chaque mot (indice visuel)',
              'Mode prononciation : le mot est lu à voix haute (synthèse vocale)',
            ],
          },
          {
            title: 'Lancer la séance',
            items: [
              'Un code d\'accès est généré → écrivez-le au tableau ou partagez le lien',
              'Les élèves accèdent sans compte depuis n\'importe quel appareil',
              'Suivez les résultats en temps réel sur votre tableau de bord',
            ],
          },
          {
            title: 'Analyser les résultats',
            items: [
              'Résultats par élève et par mot après la séance',
              'Identifiez les mots systématiquement ratés → reprise ciblée',
              'Dupliquez la séance pour créer une version différenciée (options différentes, même liste)',
            ],
          },
        ],
        tip: "Combinez les options pour différencier : mode lettres mélangées + lettres pré-remplies + image pour les élèves dyslexiques, mode clavier + lettres parasites pour les plus avancés — même liste de mots, modalités adaptées.",
      },
    },
  },
  {
    id: 'lexiactif',
    audience: 'enseignant + élève',
    name: 'LexiActif',
    description: "Roue de lettres pour reconstituer des mots : structure orthographique et rappel lexical. Listes créées par l'enseignant en français, néerlandais/flamand, anglais ou allemand. Lettres distractrices et indices optionnels, lien/QR code de partage élève sans compte, suivi mot par mot.",
    url: 'https://lexi-actif.vercel.app',
    emoji: '🔤',
    category: 'Orthographe',
    status: 'disponible',
    color: 'purple',
    section: 'applications',
    guide: {
      scientific: {
        summary:
          "LexiActif distingue deux mécanismes selon que les lettres distractrices sont activées ou non. Sans distracteurs, la roue ne contient que les lettres du mot : l'élève retrouve seulement leur ordre, un travail proche des régularités graphotactiques (Pérez, 2013 ; Pacton, Fayol & Perruchet, cités dans ce travail). Avec distracteurs, l'élève doit aussi identifier lesquelles appartiennent réellement au mot — plus proche d'un rappel en mémoire orthographique lexicale, où la trace du mot se construit par traitement simultané des séquences visuelle et phonologique (Chaves, 2012 ; Chaves, Bosse & Largy, 2010). En cas d'erreur, la rétroaction est qualifiée (nombre de lettres bien placées, jamais lesquelles), conformément aux recommandations sur la rétroaction formative (Rey & Feyfant, 2014). Le score, les indices monnayés et le classement relèvent de la ludification — des éléments de jeu ajoutés à une tâche orthographique classique (Monterrat, 2015 ; Monterrat, Lavoué, George & Desmarais, 2017) — LexiActif est un outil pédagogique ludifié, pas un jeu au sens plein (pas de monde ni de narration), une nuance utile pour le situer correctement dans une séquence.",
        references: [
          {
            id: 'tel-00728785',
            citation:
              "Chaves, N. (2012). Rôle du traitement visuel simultané dans l'acquisition des connaissances orthographiques lexicales. Thèse, Université de Toulouse.",
            content:
              "Le traitement visuel simultané intervient dans l'acquisition de l'orthographe lexicale, indépendamment de la mémoire de travail visuo-spatiale — la base théorique du mode distracteurs de LexiActif, qui vise ce traitement simultané plutôt qu'un simple ordonnancement.",
          },
          {
            id: 'hal-00825972',
            citation:
              'Chaves, N., Bosse, M.-L. & Largy, P. (2010). Le traitement visuel est-il impliqué dans l\'acquisition de l\'orthographe lexicale ?',
            content:
              "Une trace-mot se construit quand les séquences orthographique et phonologique d'un mot sont traitées simultanément. C'est ce que vise l'association reconstitution visuelle (roue) + prononciation immédiate (🔊) dans LexiActif.",
          },
          {
            id: 'tel-00979303',
            citation:
              "Pérez, M. (2013). L'apprentissage de l'orthographe lors de la dictée et la copie de mots manuscrits : effets des tâches et processus sous-jacents. Thèse, Université de Toulouse.",
            content:
              "Sans lettres distractrices, reconstituer l'ordre des lettres d'un mot déjà fourni relève de l'apprentissage implicite des régularités graphotactiques (Pacton, Fayol & Perruchet, cités dans ce travail) — un exercice distinct, mais complémentaire, du rappel lexical complet.",
          },
          {
            id: 'ensl-01576226',
            citation: 'Rey, O. & Feyfant, A. (2014). Évaluer pour (mieux) faire apprendre. Dossier de veille IFÉ.',
            content:
              "La rétroaction n'a d'effet formatif que si elle est orientée vers la tâche et le processus, pas seulement une note. LexiActif applique ce principe : un mot faux affiche « N lettres sur M bien placées », jamais un simple « faux ».",
          },
          {
            id: 'tel-01255382',
            citation:
              "Monterrat, B. (2015). Un système de ludification adaptative d'environnements d'apprentissage fondé sur les profils de joueur des apprenants. Thèse, INSA Lyon.",
            content:
              "Un environnement d'apprentissage ludifié (score, indices, distracteurs) est un objet distinct d'un jeu sérieux — LexiActif est nommé et pensé comme tel : un outil pédagogique ludifié, pas un jeu au sens plein.",
          },
          {
            id: 'hal-01643166',
            citation:
              "Monterrat, B., Lavoué, E., George, S. & Desmarais, M. (2017). Les effets d'une ludification adaptative sur l'engagement des apprenants.",
            content:
              "La ludification peut réduire l'amotivation, mais son effet sur l'engagement dépend des mécaniques choisies — d'où l'activation optionnelle (pas systématique) des distracteurs et indices dans LexiActif, laissée au jugement de l'enseignant selon l'objectif de la séance.",
          },
        ],
      },
      howto: {
        steps: [
          {
            title: 'Créer une liste de mots',
            items: [
              'Connectez-vous → section "Listes de mots" → donnez un nom et collez vos mots (un par ligne).',
              "Choisissez la langue de la liste (français, néerlandais/flamand, anglais, allemand) : elle détermine la prononciation (synthèse vocale) et les lettres distractrices proposées — l'interface de l'app reste en français quelle que soit la langue choisie.",
              "Un mot de plus de 10 lettres déclenche un avertissement de lisibilité sur la roue, sans jamais être rejeté silencieusement.",
            ],
          },
          {
            title: 'Régler la difficulté',
            items: [
              "Ordre aléatoire des mots (désactivé par défaut) : dans l'ordre respecté, placez les mots les plus courts/familiers en premier pour une difficulté progressive.",
              'Lettres distractrices (ⓘ pourquoi ?) : +1 ou +2 lettres en plus dans la roue — bascule entre travail sur l\'ordre séquentiel et rappel lexical plus exigeant (voir le résumé scientifique).',
              'Indices disponibles pour l\'élève : bouton 💡 en jeu, révèle la lettre suivante contre 5 points.',
            ],
          },
          {
            title: 'Partager avec les élèves',
            items: [
              'Bouton "Jouer" : test rapide depuis votre propre session enseignant.',
              'Bouton "Partager" : génère un lien et un QR code dédiés à cette liste — l\'élève y accède sans jamais voir votre tableau de bord, quel que soit l\'appareil ou le moment.',
              'Élèves gérés dans la section "Élèves" : toujours un code anonyme, jamais un prénom.',
            ],
          },
          {
            title: 'Suivre la progression',
            items: [
              'Onglet "Progression" par liste : score et mots réussis par élève.',
              '"Voir le détail" affiche les mots réussis et les mots restants — particulièrement utile avec l\'ordre aléatoire, pour savoir précisément où en est chaque élève.',
            ],
          },
        ],
        tip: "Pour une liste en langue étrangère, encouragez l'élève à cliquer 🔊 dès qu'il trouve le mot : c'est le seul repère de prononciation native de l'exercice. Combinez distracteurs + indices pour une langue qui démarre, désactivez les deux pour consolider une liste déjà connue.",
      },
    },
  },
  {
    id: 'atelier-dyslexie',
    audience: 'enseignant',
    name: 'Atelier Dyslexie',
    description: "Simulation de lecture dyslexique. Plonge l'enseignant dans les chaussures d'un élève porteur de dyslexie pour faire émerger — de l'intérieur — les aménagements universels.",
    url: 'https://atelier-dyslexie-plai.vercel.app',
    emoji: '🧠',
    category: 'Dyslexie',
    status: 'disponible',
    color: 'purple',
    section: 'sensibilisation',
    browserNote: 'Recommandé dans Microsoft Edge : voix neuronales (fr-BE) disponibles + surlignage mot par mot synchronisé avec la lecture audio.',
    guide: {
      scientific: {
        summary: "L'Atelier Dyslexie exploite l'expérience vécue comme levier de formation : en vivant eux-mêmes la désorganisation de la lecture dyslexique, les enseignants construisent une compréhension incarnée de la difficulté — et font émerger spontanément les aménagements pertinents. Note : les confusions b/d/p/q simulées sont d'origine phonologique, non visuelle (difficulté d'association graphème-phonème) — la simulation reste pédagogiquement valide pour développer l'empathie.",
        references: [
          {
            id: 'dumas-04304754',
            citation: "Deleuze, C. (2023). Troubles spécifiques des apprentissages : création d'une action de sensibilisation à destination des enseignants en école élémentaire.",
            content: "Les enseignants sont souvent peu sensibilisés aux troubles Dys, alors qu'ils en sont en demande. Une action de sensibilisation auprès de 53 enseignants montre « une nette amélioration des connaissances [...] et sur leur sentiment de compétence » pour accompagner les élèves concernés.",
          },
          {
            id: 'dumas-03279190',
            citation: "Adrian, S. (2021). Dimension psychoaffective des enfants présentant des troubles des apprentissages et effets de la sensibilisation par la simulation en classe en ergothérapie.",
            content: "L'expérience scolaire des enfants avec troubles des apprentissages est décrite comme « plutôt traumatisante, provoquant des niveaux de détresse et de douleur psychique ». La simulation permet aux enseignants de comprendre cette réalité de l'intérieur — bien au-delà d'un exposé théorique.",
          },
          {
            id: 'hal-03962468',
            citation: "Coffin, M., Goulet, C. & Piquard-Kipffer, A. (2023). L'accessibilité numérique au service des étudiants dyslexiques.",
            content: "« La modification de la typographie permet d'accéder plus facilement au sens d'un texte (interligne, police sans empattement, espaces interlettres et intermots augmentés). L'outil de synthèse vocale [...] permet de gagner du temps et de la fatigue en lecture. »",
          },
        ],
      },
      howto: {
        steps: [
          {
            title: 'Mise en situation',
            items: [
              "Collez ou importez un texte (.txt ou .docx)",
              "Activez les effets dyslexie : mélange de lettres, décalages verticaux, confusions b/d/p/q (symétrie)",
              "Essayez de lire — ressentez la charge cognitive et la fatigue visuelle",
              "Utilisez 'Afficher l'original' pour comparer avec et sans effets",
            ],
          },
          {
            title: 'Explorer les aménagements',
            items: [
              "Modifiez la police (Arial recommandée, Comic Sans, French Script MT pour simuler l'illisibilité, Times New Roman avec empattement)",
              "Ajustez taille, interligne, espacement des lettres et espacement des mots",
              "Testez les fonds colorés (crème, bleu ciel, vert tableau…)",
              "Activez la colorisation un mot sur deux (bicolor) — personnalisez les deux couleurs",
              "Associez une image au texte comme indice visuel de compréhension",
            ],
          },
          {
            title: 'Utiliser la lecture audio',
            items: [
              "Lancez le TTS — le mot lu est surligné en temps réel dans le texte",
              "Choisissez une voix naturelle (Edge recommandé pour voix neuronales fr-BE)",
              "Faites le lien : si la compréhension est l'objectif, l'audio compense le décodage",
            ],
          },
          {
            title: 'Débat pédagogique',
            items: [
              "Échangez : quels aménagements avez-vous spontanément cherchés ?",
              "Conclusion : ces aménagements sont universels — ils aident tous les élèves",
              "Étape suivante : appliquer ces réglages aux documents de classe",
            ],
          },
        ],
        tip: "Utilisez cet atelier en formation ou en réunion d'équipe : 5 minutes de simulation génèrent plus de compréhension que 1h d'exposé sur la dyslexie.",
      },
    },
  },
  {
    id: 'chaussures-de-maya',
    audience: 'enseignant',
    name: 'Atelier Maya',
    description: "Activité de sensibilisation : placez des chiffres mayas sur une droite graduée. Les enseignants vivent l'expérience d'un élève dyscalculique privé de la représentation habituelle du nombre.",
    url: 'https://atelier-maya.vercel.app',
    emoji: '🏺',
    category: 'Dyscalculie',
    status: 'disponible',
    color: 'blue',
    section: 'sensibilisation',
    guide: {
      scientific: {
        summary: "Cette activité place les enseignants dans la peau d'un élève dyscalculique en remplaçant les chiffres arabes par des glyphes mayas — une désorientation contrôlée qui révèle le rapport anxiogène au nombre. Le chronomètre visible amplifie la pression temporelle caractéristique des situations scolaires évaluées.",
        references: [
          {
            id: 'dumas-05241399',
            citation: "Favodon, A. & Wasielewski, B. (2025). Le jeu mathématique comme outil évaluatif pour réduire l'anxiété des élèves.",
            content: "L'anxiété mathématique « envahit la mémoire de travail et laisse peu de place à l'activité cognitive réelle » — un cercle vicieux que cette activité permet aux enseignants de vivre de l'intérieur.",
          },
          {
            id: 'dumas-04161650',
            citation: "Ginésy, M. (2023). Anxiété mathématique : apport de la sophrologie chez l'adolescent présentant un trouble des apprentissages mathématiques. Étude d'un cas clinique.",
            content: "La détérioration des processus cognitifs par l'anxiété mathématique — notamment de la mémoire de travail — majore les difficultés, particulièrement chez les élèves à besoins spécifiques.",
          },
          {
            id: 'dumas-03285680',
            citation: "Sayegh, M. (2021). Intérêt d'un entraînement autour de la ligne numérique avec apport de stratégies explicites chez des sujets présentant un trouble des apprentissages mathématiques.",
            content: "L'entraînement au placement sur droite numérique améliore le sens du nombre chez les élèves présentant des troubles de la cognition mathématique.",
          },
        ],
      },
      howto: {
        steps: [
          {
            title: "Configurer l'activité",
            items: [
              'Choisissez le nombre de cartes (2 à 8)',
              'Entrez les valeurs librement : nombres négatifs, positifs, ou expressions (4-8, 2*5…)',
              'Bouton "Surprise !" pour des valeurs aléatoires',
              'Activez/désactivez : chronomètre, aide (indice), validation, mode partagé',
            ],
          },
          {
            title: "Lancer l'activité",
            items: [
              "Cliquez \"Lancer l'activité\" — la droite graduée s'adapte automatiquement aux valeurs",
              'Faites glisser les cartes mayas sur la droite (souris ou tactile)',
              'Le triangle sous chaque carte indique la position précise',
              'Le chronomètre tourne — la pression temporelle est intentionnelle',
            ],
          },
          {
            title: 'Valider et débriefing',
            items: [
              '"Vérifier" : les cartes correctes se verrouillent en vert, les incorrectes reviennent au pool',
              'La tâche se termine quand toutes les cartes sont vertes',
              'Le bouton "?" sur chaque carte révèle la valeur en chiffre arabe (3 sec) — usage tracé',
              "Le bilan affiche : temps, nb de vérifications, nb d'aides demandées → matière à débat pédagogique",
            ],
          },
        ],
        tip: "En mode partagé, l'activité devient collégiale : l'animateur projette l'écran et le groupe décide ensemble. En mode solo, chaque participant vit l'expérience individuellement. Comparez les bilans pour alimenter la discussion sur le vécu dyscalculique.",
      },
    },
  },
  {
    id: 'dyscalc-lisible',
    audience: 'enseignant',
    name: 'DyscalcLisible',
    description: "Complément pratique à la sensibilisation dyscalculie : redécoupe visuellement un ou plusieurs énoncés (unités de sens, données séparées de la question) sans jamais toucher aux nombres. Met en application immédiate, à l'échelle d'un cahier d'exercices, un geste qu'un enseignant sensibilisé maîtrise déjà à la main.",
    url: 'https://dyscalc-lisible.vercel.app',
    emoji: '🧮',
    category: 'Dyscalculie',
    status: 'disponible',
    color: 'blue',
    section: 'sensibilisation',
    guide: {
      scientific: {
        summary:
          "DyscalcLisible met en pratique immédiate ce qu'une sensibilisation à la dyscalculie donne à voir : la première difficulté d'un énoncé mathématique est souvent une difficulté de repérage/lecture, distincte du raisonnement mathématique lui-même. L'outil redécoupe visuellement l'énoncé — sans jamais toucher aux nombres, aux unités ou aux opérations — un geste qu'un enseignant sensibilisé sait déjà faire à la main ; l'app en accélère simplement l'application sur plusieurs exercices à la fois.",
        references: [
          {
            id: 'dumas-01549091',
            citation:
              'Le Cam, B. & Toussaint, É. (2017). Le raisonnement logique : sa place dans les apprentissages et son impact sur la réussite : handicap, difficultés scolaires et mathématiques. Mémoire, ESPE Saint-Germain-en-Laye.',
            content:
              "La résolution de problèmes mobilise à la fois la compréhension de l'énoncé (lecture, extraction des données) et le raisonnement logico-mathématique — deux compétences dissociables. Un élève peut échouer sur la première sans trouble du raisonnement lui-même, ce qui justifie un travail ciblé sur la lisibilité de l'énoncé, distinct du travail sur le calcul.",
          },
          {
            id: 'dumas-03993984',
            citation:
              "Boiteault, O. & Percheminier, C. (2022). Aider les élèves dans la résolution de problèmes : développer des compétences pour schématiser. Mémoire.",
            content:
              "Face à un énoncé complexe, l'élève est en surcharge cognitive (Sweller) : redécouper ou schématiser permet de fixer les informations perçues pour libérer la mémoire de travail. La schématisation doit viser l'autonomie de l'élève, pas une dépendance — cohérent avec le garde-fou de l'app, qui ne résout jamais l'exercice à sa place.",
          },
        ],
      },
      howto: {
        steps: [
          {
            title: 'Avant d\'ouvrir l\'outil',
            items: [
              "Outil pensé en complément d'une sensibilisation dyscalculie (ex. Atelier Maya) — pas comme solution indispensable en soi.",
              "Ce que l'outil redécoupe visuellement, un enseignant sensibilisé sait déjà le faire à la main : l'app fait gagner du temps sur plusieurs exercices, elle ne débloque pas un geste hors de portée.",
            ],
          },
          {
            title: 'Reformater un ou plusieurs exercices',
            items: [
              "Choisir le niveau (fondamental ou secondaire) — calibre la finesse du découpage pour tout le lot.",
              "Coller le premier énoncé, préciser le type de problème si utile (partage, comparaison...).",
              '« + Ajouter un exercice » pour traiter tout un cahier d\'un coup — chaque exercice est numéroté et reformaté séparément.',
              '« Reformater » lance un appel indépendant par exercice : une erreur sur l\'un n\'affecte pas les autres.',
            ],
          },
          {
            title: 'Relire et valider (split 80/20)',
            items: [
              "Chaque proposition s'affiche dans une zone éditable, à côté de l'énoncé original toujours visible.",
              "Ajuster avec son contexte de classe avant impression — l'IA ne modifie jamais un nombre, une unité ou une opération, mais elle ne connaît pas les élèves.",
              "Régénérer un exercice isolé si le découpage ne convient pas, sans relancer tout le lot.",
            ],
          },
          {
            title: 'Imprimer',
            items: [
              "Export PDF/impression avec numérotation conservée, énoncé original et version reformatée côte à côte.",
            ],
          },
        ],
        tip: "Idéal en suivi d'une sensibilisation dyscalculie (Atelier Maya) : montrer le geste de redécoupage en formation, puis l'appliquer en 2 minutes sur les exercices de la semaine plutôt qu'à la main un par un.",
      },
    },
  },
  {
    id: 'retroactif',
    audience: 'enseignant + élève',
    name: 'RetroActif',
    description: "Constructeur de rétroaction structurée (Carless & Boud). Logigramme interactif, suivi par élève, dialogue apprenant, bibliothèque. IA 80/20 : l'enseignant personnalise, jamais de rétroaction automatique. Connexion directe depuis Corpus Actif.",
    url: 'https://retroactif.jfb4plai.com',
    emoji: '🔁',
    category: 'Rétroaction',
    status: 'disponible',
    color: 'green',
    section: 'sensibilisation',
    guide: {
      scientific: {
        summary:
          "RetroActif repose sur le modèle en 4 dimensions de Carless & Boud (2018) : Dispositions, Conception, Littératie, Appropriation. Sans maîtrise de ces 4 dimensions, même la rétroaction la plus pertinente reste lettre morte pour l'élève. Le Constructeur 80/20 garantit que l'IA propose une base ancrée dans les données de l'élève — l'enseignant imprime sa patte sur les 100%. La rétroaction n'a d'effet que si elle est orientée vers la tâche et le processus (niveaux 2 et 3 de Hattie & Timperley, 2007), précise, émotionnellement accessible et actionnée par l'élève.",
        references: [
          {
            citation:
              "Virouleau, A., Peyroche, G. & Lopo, T. (2025). La rétroaction audio, une modalité d'évaluation plus efficace ? Un cas d'utilisation en contrôle continu de mathématiques. Colloque QPES 2025. [RISS : hal-05348650]",
            content:
              "La rétroaction descriptive (orientée processus et autorégulation) génère des effets positifs significatifs sur la précision perçue, l'utilité et les émotions de l'apprenant — inspiration et détermination — par rapport à la rétroaction évaluative (note seule). C'est exactement ce que vise le Constructeur RetroActif.",
          },
          {
            citation:
              "Soubre, V. et al. (2023). L'évaluation en tant que soutien d'apprentissage. Synergies France n° 17. [RISS : hal-04621117]",
            content:
              "L'évaluation-soutien d'apprentissage met à disposition des ressources visant à améliorer la réussite : perception accrue des objectifs, gestion de l'erreur, régulations aux moments-clés. Pour l'enseignant, la posture de l'ami-critique — qui encourage un retour réflexif — est la fonction dans laquelle son professionnalisme peut se révéler.",
          },
          {
            citation:
              "Altinsoy, M. (2025). Les évaluations scolaires comme levier d'autorégulation et de développement des compétences métacognitives au cycle 3. [RISS : dumas-05324645]",
            content:
              "L'évaluation formative opère quand l'élève dispose de critères transparents et peut s'autoévaluer avant soumission. RetroActif rend explicites les critères dans chaque rétroaction générée, posant les bases de cette autorégulation.",
          },
        ],
      },
      howto: {
        steps: [
          {
            title: 'Se connecter',
            items: [
              "Depuis RetroActif directement : créer un compte ou se connecter.",
              "Depuis Corpus Actif : utiliser le bouton « Envoyer vers RetroActif » — les données de l'élève (code, espace, points forts, difficultés, niveau, matière) sont pré-remplies automatiquement via le pont handoff.",
              "La connexion Corpus Actif évite toute ressaisie et garantit que la rétroaction s'ancre dans les productions réelles de l'élève.",
            ],
          },
          {
            title: 'Module 1 — Atelier (logigramme)',
            items: [
              "Explorer le logigramme interactif des 4 dimensions Carless & Boud.",
              "Identifier où se situe votre pratique actuelle de rétroaction.",
              "Utiliser comme support de formation ou d'auto-évaluation professionnelle.",
            ],
          },
          {
            title: 'Module 6 — Constructeur 80/20 (le cœur)',
            items: [
              "Saisir ou vérifier le code élève, la matière, le niveau et les points forts / difficultés.",
              "Cliquer « Générer » — l'IA (Claude Haiku) produit une base de rétroaction structurée.",
              "Personnaliser : reformuler avec votre vocabulaire habituel, ajuster le ton, ajouter ce que vous seul savez de cet élève.",
              "Valider et enregistrer — la rétroaction est archivée dans le suivi de l'élève.",
            ],
          },
          {
            title: 'Modules complémentaires',
            items: [
              "Module 2 — Suivi : historique des rétroactions par élève, génération de bulletins.",
              "Module 3 — Dialogue apprenant : l'élève répond à la rétroaction, l'enseignant voit les réactions.",
              "Module 4 — Bibliothèque : exemples de rétroactions et archive personnelle.",
              "Module 5 — Progression : visualiser l'évolution de l'élève sur les 4 dimensions.",
            ],
          },
        ],
        tip: "Commencez par le Module 1 (logigramme) en réunion d'équipe pour identifier collectivement les angles morts de vos pratiques de rétroaction — avant d'utiliser le Constructeur en solo.",
      },
    },
  },
  {
    id: 'glissement',
    audience: 'enseignant',
    name: "Glissement à l'IA",
    description: "Fiction interactive sur la délégation cognitive à l'IA. On confie ses tâches à Pl'ai — et on glisse. 15 mécanismes sourcés en psychologie cognitive. 3 actes, 3 fins. Mode facilitation pour formateurs.",
    url: 'https://glissement-plai.vercel.app',
    emoji: '🫧',
    category: 'IA & cognition',
    status: 'disponible',
    color: 'amber',
    section: 'sensibilisation',
    guide: {
      scientific: {
        summary: "Glissement fait vivre la délégation cognitive : chaque tâche confiée à Pl'ai diminue les capacités humaines (agentivité, créativité, curiosité, effort). Les 15 projets du jeu sont adossés à des mécanismes documentés en psychologie cognitive — tous vérifiés dans le corpus RISS.",
        references: [
          {
            id: 'hal-05421232',
            citation: "Lakel, A. (2025). Ne dites plus LLM : Larges Discours Models (LDM) et Agent Discursif Artificiel (ADA) ?",
            content: "Introduit le concept de « dette cognitive » : le déficit cumulatif en capacités de raisonnement critique résultant de la délégation systématique des tâches cognitives à l'IA. C'est exactement le mécanisme que Glissement fait vivre.",
          },
          {
            id: 'hal-04013223',
            citation: "Romero, M. et al. (2023). Enseigner et apprendre à l'ère de l'intelligence artificielle.",
            content: "Ouvrage collectif avec contributeurs FWB (Patricia Corieri, Julie Henry). Cadre de référence pour penser l'agentivité face aux outils IA en contexte éducatif francophone.",
          },
          {
            id: 'edutice-00000081',
            citation: "Tricot, A. (1998). Charge cognitive et apprentissage. Revue de Psychologie de l'Éducation, 3, 37–64.",
            content: "La répétition d'une tâche déléguée réduit l'activation cérébrale associée. Cet effet est réversible si la pratique reprend, mais le délai de récupération augmente avec la durée d'interruption.",
          },
          {
            citation: "Sparrow, B., Liu, J. & Wegner, D. M. (2011). Google effects on memory. Science, 333(6043). Réel, hors corpus RISS.",
            content: "Quand on sait qu'une information sera accessible numériquement, les taux de mémorisation diminuent — on retient l'emplacement plutôt que le contenu. Dans Glissement, c'est le projet « Mémoire augmentée ».",
          },
        ],
      },
      howto: {
        steps: [
          {
            title: 'Découvrir le jeu (20-30 min)',
            items: [
              "Ouvrez le jeu — vous êtes à la page 47 d'un carnet bleu",
              "Pl'ai propose des tâches : acceptez (⟳ Pl'ai agit) ou écrivez vous-même (✎ J'écris)",
              "Observez vos jauges : Agentivité, Créativité, Curiosité, Effort",
              "Activez des projets permanents — chacun a un coût et une source scientifique",
              "3 fins possibles selon vos choix : optimisation, reconquête ou équilibre",
            ],
          },
          {
            title: 'Utiliser en formation (mode facilitation)',
            items: [
              "Ouvrez jeu.html?fac=1 — panneau de contrôle en bas d'écran",
              "Montrez les 3 actes (Assistance → Substitution → Obsolescence)",
              "Déclenchez manuellement les seuils narratifs pour illustrer chaque étape",
              "Utilisez le panneau Sources pour afficher les 15 notes pédagogiques",
              "Terminez par une fin au choix et lancez le débat",
            ],
          },
          {
            title: 'Débat pédagogique',
            items: [
              "Quelles tâches avez-vous déléguées en premier ? Pourquoi ?",
              "À quel moment avez-vous remarqué le glissement ?",
              "Lien avec le quotidien : quelles tâches déléguez-vous déjà à l'IA ?",
              "Référentiels FWB : compétences FMTTN 4.2, 5.3, 5.4",
            ],
          },
        ],
        tip: "En formation IFC/IFPC : projetez le mode facilitation et jouez collectivement. 20 minutes de jeu + 10 minutes de débat suffisent pour ancrer la réflexion sur la délégation cognitive.",
      },
    },
  },
  {
    id: 'laboucle',
    audience: 'enseignant + élève',
    name: 'La Boucle',
    description: "Fiction interactive sur la littératie à la rétroaction. Alex reçoit une copie corrigée — et doit apprendre à fermer la boucle entre les remarques de l'enseignant et une vraie progression. 3 fins. Mode facilitation pour formateurs.",
    url: 'https://laboucle-plai.vercel.app',
    emoji: '🔄',
    category: 'Rétroaction',
    status: 'disponible',
    color: 'green',
    section: 'sensibilisation',
    guide: {
      scientific: {
        summary: "La Boucle fait vivre l'incapacité à utiliser la rétroaction — avant d'expliquer pourquoi. Elle repose sur le modèle en 4 dimensions de Carless & Boud (2018) : Dispositions, Conception, Littératie, Appropriation. Sans maîtrise de ces 4 dimensions, même la rétroaction la plus pertinente reste lettre morte.",
        references: [
          {
            id: 'hal-04646895',
            citation: "Calone, A. & Lafontaine, D. (2023). L'impact des différents types de feedbacks en contexte de classe.",
            content: "Le feedback n'opère que s'il est orienté vers la tâche et le processus — pas vers la note ou la personne. Cette distinction, que La Boucle fait vivre dans la Remarque 2, est centrale à la littératie à la rétroaction.",
          },
          {
            id: 'dumas-05324645',
            citation: "Altinsoy, M. (2025). Les évaluations scolaires comme levier d'autorégulation et de développement des compétences métacognitives au cycle 3.",
            content: "L'évaluation formative opère quand l'élève dispose de critères transparents et peut s'autoévaluer avant soumission. C'est exactement la compétence que construit Alex dans le chemin vers la Fin C.",
          },
          {
            id: 'W4225545444',
            citation: "Brault Foisy, L.-M. (2022). Mieux comprendre les mécanismes cérébraux d'apprentissage pour faciliter la réussite scolaire des élèves.",
            content: "La rétroaction n'a d'effet neurologique que si elle est activement traitée. L'évitement (Fin A) est rationnel à court terme — et dévastateur à long terme. La Boucle le fait ressentir plutôt qu'expliquer.",
          },
        ],
      },
      howto: {
        steps: [
          {
            title: 'Mise en situation',
            items: [
              "Jouez seul(e) d'abord — sans le mode facilitation",
              "Repérez à quel moment vos choix ressemblent à ceux de vos élèves",
              "Notez quelle fin vous avez obtenue et pourquoi",
            ],
          },
          {
            title: 'En formation ou en réunion d\'équipe',
            items: [
              "Faites jouer le groupe en mode élève (URL sans ?fac=1)",
              "Comparez les fins obtenues et les choix qui y ont mené",
              "Basculez en mode facilitation (?fac=1) pour décoder les mécanismes",
            ],
          },
          {
            title: 'Débat pédagogique',
            items: [
              "Quels choix avez-vous faits instinctivement ? Pourquoi ?",
              "À quel moment Alex aurait eu besoin d'un enseignement explicite ?",
              "Quand enseignez-vous explicitement la littératie à la rétroaction ?",
              "Lien FWB : compétences transversales, socles de compétences, APC",
            ],
          },
        ],
        tip: "Le mode facilitation (?fac=1 dans l'URL) révèle les mécanismes scientifiques à chaque moment clé — idéal pour un débriefing en formation d'enseignants.",
      },
    },
  },
  {
    id: 'systeme-solaire',
    audience: 'enseignant + élève',
    name: 'Système Solaire',
    description: "Visualisation interactive des tailles relatives et des révolutions planétaires. Isolez ou comparez des planètes, zoomez, réglez la vitesse ou projetez l'animation sur une durée choisie (jusqu'à 10 ans). Idéal pour ancrer les proportions et les durées de révolution.",
    url: 'https://systeme-solaire-plai.vercel.app',
    emoji: '🪐',
    category: 'Sciences',
    status: 'disponible',
    color: 'teal',
    guide: {
      scientific: {
        summary: "La visualisation dynamique des proportions planétaires mobilise la pensée spatiale et la mémoire à long terme. Voir les tailles relatives et les révolutions en temps réel ancre des représentations que le texte seul ne peut pas construire.",
        references: [
          {
            id: 'hal-03481844',
            citation: "Rollinde, E. (2021). L'Astronomie pour l'éducation dans l'espace francophone.",
            content: "L'enseignement du système solaire gagne à s'appuyer sur des activités visuelles et dynamiques : séances sur les planètes telluriques et gazeuses, leurs proportions et leurs positions relatives ancrent des représentations que le texte seul ne peut construire.",
          },
          {
            id: 'dumas-01804357',
            citation: "Kpodar, J.-L. (2017). Effets des instructions de pertinence spécifiques et des attitudes environnementales sur les apprentissages avec des animations dans le cadre de l'éducation au développement durable.",
            content: "Le guidage attentionnel dans une animation permet de réduire la charge cognitive extrinsèque (Sweller). Pour le système solaire, l'affichage progressif des noms, orbites et vitesses remplit ce rôle : chaque option libère des ressources pour la compréhension conceptuelle.",
          },
          {
            id: 'hal-04180240',
            citation: "Puma, S. & Tricot, A. (2021). Prendre en compte la mémoire de travail lors de la conception de situations d'apprentissage scolaire. A.N.A.E., 171, 217–225.",
            content: "La théorie de la charge cognitive identifie trois charges à gérer : intrinsèque (la matière), extrinsèque (conception non optimale du support) et utile (transfert vers la mémoire à long terme). L'affichage progressif des options dans le Système Solaire réduit la charge extrinsèque et libère des ressources pour la compréhension.",
          },
        ],
      },
      howto: {
        steps: [
          {
            title: 'Découvrir les tailles relatives',
            items: [
              "Lancez l'animation → observez la différence de taille entre planètes telluriques et géantes gazeuses",
              "Activez « Tailles réelles (Terre = 1) » pour voir les vraies proportions — et pourquoi la vue par défaut les compresse (sinon Jupiter et Saturne écrasent tout l'écran)",
              "Utilisez le zoom pour mieux voir les petites planètes intérieures",
            ],
          },
          {
            title: 'Isoler ou comparer des planètes',
            items: [
              "Décochez les planètes non concernées dans la colonne de gauche pour isoler une seule planète (exercice ciblé)",
              "Comparez deux planètes seules — ex. Terre et Mars pour discuter de la durée de leur année respective",
              "« Toutes » remet l'affichage complet en un clic",
            ],
          },
          {
            title: 'Explorer les révolutions',
            items: [
              "Activez les orbites pour visualiser les trajectoires",
              "Observez la vitesse relative : Mercure tourne bien plus vite que Neptune",
              "Réglez la vitesse (×1 = temps réel simulé, ×10 = accéléré) pour rendre les révolutions perceptibles",
            ],
          },
          {
            title: 'Se projeter dans le temps',
            items: [
              "Fixez une durée (ex. 200 jours, ou 3 ans + 20 jours) dans « Durée fixée » et lancez : la lecture se met en pause automatiquement au terme choisi",
              "Comparez la position des planètes avant/après pour discuter des révolutions à différentes échelles de temps",
            ],
          },
          {
            title: 'Exploiter en classe',
            items: [
              "Posez la question : combien de fois la Terre tourne-t-elle pendant une révolution de Neptune ?",
              "Survolez chaque planète (et le Soleil) : l'infobulle affiche les vraies proportions à côté de celles montrées à l'écran — bon point de départ pour discuter des choix de représentation en vulgarisation scientifique",
              "Laissez les élèves explorer librement — le temps réel ancre les durées mieux qu'un tableau",
            ],
          },
        ],
        tip: "Projetez l'animation en temps réel (vitesse ×1) pendant une séquence : les élèves voient concrètement ce que signifie « une année sur Neptune dure 165 ans terrestres ». Pour aller plus vite, utilisez « Durée fixée » et comparez directement deux instants choisis.",
      },
    },
  },
  {
    id: 'fractions-visuelles',
    audience: 'enseignant + élève',
    name: 'Fractions — Représentations',
    description: "Visualisez une fraction sous 4 formes : disque, barre, droite numérique, collection. Idéal pour ancrer le sens de la fraction avant toute opération.",
    url: 'https://fractions-visuelles-plai.vercel.app',
    emoji: '🔵',
    category: 'Mathématiques',
    status: 'disponible',
    color: 'blue',
    guide: {
      scientific: {
        summary: "La compréhension des fractions nécessite de multiplier les registres de représentation : aucune représentation seule ne suffit à révéler toutes les caractéristiques de l'objet mathématique.",
        references: [
          {
            id: 'hal-05166265',
            citation: "Nguala, J.-B., Guillon, C. & Di Beta, M. (2025). De la fraction partage à la fraction nombre : étude des conditions de transfert et des effets d'un dispositif de formation à Mayotte.",
            content: "Chaque changement de représentation est important : il permet à chaque registre de mettre en évidence une partie des caractéristiques de l'objet fraction. Plusieurs conversions sont nécessaires pour en espérer une connaissance totale.",
          },
          {
            id: 'dumas-03695946',
            citation: "Fanet, H. (2021). Ritualiser la représentation des fractions au cycle 3.",
            content: "Ritualiser plusieurs représentations (bande, disque, droite, ensemble) développe la capacité à identifier et produire différentes formes d'une même fraction, compétence clé pour les élèves en difficulté.",
          },
          {
            id: 'hal-05123050',
            citation: "Ledan, L. (2025). Quelles conditions pour une conceptualisation des fractions dans le manuel français « La méthode de Singapour » en CE1-CE2 ?",
            content: "La méthode Singapour associe systématiquement l'écriture chiffrée à une représentation imagée et à la position sur une droite graduée — trois registres mobilisés simultanément pour ancrer le concept.",
          },
        ],
      },
      howto: {
        steps: [
          {
            title: 'Explorer le sens de la fraction',
            items: [
              "Entrez une fraction simple (ex. 3/4) — observez les 4 représentations",
              "Changez le dénominateur : comment la représentation en disque évolue-t-elle ?",
              "Comparez 1/2, 2/4, 4/8 : sont-elles identiques sur la droite numérique ?",
            ],
          },
          {
            title: 'Travailler avec les élèves',
            items: [
              "Montrez la même fraction sous 2 représentations différentes : demandez aux élèves ce qui change",
              "Activez 'Valeur décimale' pour relier fraction et écriture décimale",
              "Utilisez la collection pour les fractions d'un groupe (ex. 3/5 des élèves)",
            ],
          },
        ],
        tip: "Pour les élèves dyscalculiques, la droite numérique ancre la fraction comme 'position' plutôt que comme 'partage' — changement de registre souvent libérateur.",
      },
    },
  },
  {
    id: 'fractions-operations',
    audience: 'enseignant + élève',
    name: 'Fractions — Opérations',
    description: "Calculs sur les fractions (+, −, ×, ÷) décomposés étape par étape avec représentations visuelles. Chaque étape est expliquée et illustrée.",
    url: 'https://fractions-operations-plai.vercel.app',
    emoji: '➗',
    category: 'Mathématiques',
    status: 'disponible',
    color: 'blue',
    guide: {
      scientific: {
        summary: "Rendre visibles les étapes intermédiaires d'une opération sur les fractions permet à l'élève d'identifier précisément l'obstacle et de construire un raisonnement procédural solide.",
        references: [
          {
            id: 'dumas-03948596',
            citation: "Duveau, M. (2022). La place et le rôle de l'erreur dans l'enseignement et l'apprentissage des fractions simples en CM1.",
            content: "L'erreur dans l'apprentissage des fractions est une étape normale : rendre visible chaque étape de calcul permet à l'élève d'identifier précisément où se situe l'obstacle et de le corriger.",
          },
          {
            id: 'dumas-01373176',
            citation: "Morisse, A. (2016). Validation d'épreuves d'évaluation de la numération au sein d'une batterie informatisée (Examath) visant à évaluer les troubles de la cognition mathématique.",
            content: "La batterie Examath identifie les profils de difficultés dans la cognition mathématique, dont la numération et la compréhension des fractions. La maîtrise de la fraction ordinaire y figure comme étape diagnostique préalable à celle des fractions décimales.",
          },
          {
            id: 'hal-05166265',
            citation: "Nguala, J.-B., Guillon, C. & Di Beta, M. (2025). De la fraction partage à la fraction nombre : étude des conditions de transfert et des effets d'un dispositif de formation à Mayotte.",
            content: "Le passage de la fraction-partage à la fraction-nombre est une rupture conceptuelle majeure. Visualiser les opérations comme transformations de quantités (barres) soutient ce passage.",
          },
        ],
      },
      howto: {
        steps: [
          {
            title: 'Découvrir les opérations',
            items: [
              "Entrez deux fractions et choisissez une opération (+, −, ×, ÷)",
              "Cliquez sur = CALCULER et suivez les étapes visuelles",
              "Identifiez l'étape clé : pour + et −, c'est la réduction au même dénominateur",
            ],
          },
          {
            title: 'Utiliser en remédiation',
            items: [
              "Montrez l'étape de simplification : l'élève voit pourquoi on peut réduire",
              "Pour la division : l'étape 'on inverse !' est souvent celle qui bloque — la visualiser aide",
              "Comparez addition et multiplication : pourquoi le résultat est-il plus petit avec ×?",
            ],
          },
        ],
        tip: "L'outil est particulièrement utile pour les élèves qui 'appliquent la règle sans comprendre' : les barres visuelles donnent du sens à chaque étape procédurale.",
      },
    },
  },
  {
    id: 'puissances',
    audience: 'enseignant + élève',
    name: 'Puissances — Règles de calcul',
    description: "Règles des puissances (produit, quotient, puissance d'une puissance, exposant nul/négatif) avec logigramme aide-mémoire, exercices interactifs et clavier TBI.",
    url: 'https://puissances-plai.vercel.app',
    emoji: '🔢',
    category: 'Mathématiques',
    status: 'disponible',
    color: 'blue',
    guide: {
      scientific: {
        summary: "Les erreurs sur les règles des puissances sont souvent liées à une incompréhension de la signification des exposants. Un support visuel procédural (logigramme) réduit la charge cognitive et ancre les règles avant leur automatisation.",
        references: [
          {
            id: 'W4313042527',
            citation: "Loretan, C., Weiss, L. & Müller, A. (2018). Quelle est la place du raisonnement semi-quantitatif (RSQ) dans l'enseignement des sciences. Revue de Mathématiques pour l'école, 229, 15–21.",
            content: "Les puissances de 10 et la notation scientifique sont enseignées mais peu de séquences concrètes font appel au raisonnement semi-quantitatif. Un outillage visuel explicite est nécessaire.",
          },
          {
            id: 'hal-00190165',
            citation: "Croset, M.-C. (2006). Vers une modélisation épistémique de l'apprenant. Cas du développement et réduction d'expressions algébriques.",
            content: "L'analyse des erreurs stables des élèves en algèbre révèle des connaissances implicites qui résistent à l'enseignement. Identifier ces obstacles avant d'introduire les règles de calcul sur les puissances permet de cibler précisément ce qui bloque.",
          },
          {
            id: 'dumas-00760968',
            citation: "Varinot, A. (2012). La médiation pédagogique au service de la métacognition.",
            content: "Le schéma visuel au tableau et l'explicitation de la procédure par l'élève anticipent la surcharge cognitive et renforcent la métacognition sur les règles de calcul.",
          },
        ],
      },
      howto: {
        steps: [
          {
            title: 'Utiliser en classe (TBI)',
            items: [
              "Affichez le logigramme aide-mémoire pour guider le choix de la règle à appliquer",
              "Sélectionnez le type de règle (produit, quotient, puissance…) pour cibler la difficulté",
              "Les élèves saisissent leur réponse avec exposants via le clavier TBI",
            ],
          },
          {
            title: 'Mode Enseignant',
            items: [
              "Accédez aux justificatifs scientifiques RISS depuis le panneau enseignant",
              "Ajustez le type d'exercice et le nombre de questions selon le niveau",
              "Le score et la progression sont visibles en temps réel sur TBI",
            ],
          },
        ],
        tip: "Commencez par le logigramme avant les exercices : nommer la règle avant de l'appliquer réduit les erreurs de surcharge procédurale.",
      },
    },
  },
  {
    id: 'complements-puissances',
    audience: 'enseignant + élève',
    name: 'Compléments des Puissances de 10',
    description: "Calcul mental des compléments à une puissance de 10. Abaque coloré par rang, addition posée rang par rang, clavier TBI. Exemple résolu optionnel pour l'enseignant.",
    url: 'https://complements-puissances-plai.vercel.app',
    emoji: '🔟',
    category: 'Mathématiques',
    status: 'disponible',
    color: 'blue',
    guide: {
      scientific: {
        summary: "L'ancrage visuel positionnel rang par rang réduit la charge cognitive et soutient l'automatisation des compléments — particulièrement efficace pour les élèves dyscalculiques.",
        references: [
          {
            id: 'dumas-04485606',
            citation: "Quiterio, L. (2023). L'utilisation du boulier pour les élèves dyscalculiques.",
            content: "Le boulier/abaque crée des automatismes de manipulation mentale en passant par la manipulation physique et visuelle. Recommandé comme outil de médiation pour les élèves dyscalculiques.",
          },
          {
            id: 'dumas-02939068',
            citation: "Oesinger, F. (2020). Enseigner plus explicitement permet-il de lutter contre les malentendus scolaires ?",
            content: "L'explicitation du raisonnement rang par rang réduit la charge cognitive extrinsèque et libère la mémoire de travail pour l'activité de calcul elle-même.",
          },
          {
            id: 'hal-03186638',
            citation: "Millon Faure, K. & Gombert, A. (2021). Analyse d'une situation en mathématiques pour une élève dyscalculique. Méthodologie pour la conception d'adaptations pédagogiques et didactiques.",
            content: "Pour les élèves dyscalculiques, visualiser l'algorithme positionnel colonne par colonne est un étayage essentiel avant l'automatisation des faits numériques.",
          },
        ],
      },
      howto: {
        steps: [
          {
            title: 'Utiliser en classe (TBI)',
            items: [
              "Sélectionnez la puissance de 10 cible (10¹ à 10⁶) selon le niveau",
              "L'abaque coloré décompose le nombre rang par rang avec l'addition posée",
              "Les élèves tapent leur réponse sur le clavier TBI et valident",
            ],
          },
          {
            title: 'Mode Enseignant',
            items: [
              "Activez 'Exemple résolu' pour afficher un exemple complet à gauche",
              "Ajustez la puissance, activez les décimales, fixez l'objectif d'exercices",
              "Le score et la barre de progression suivent l'avancement en temps réel",
            ],
          },
        ],
        tip: "Commencez sans l'exemple résolu pour évaluer les acquis, puis activez-le en remédiation pour rendre le raisonnement positionnel explicite.",
      },
    },
  },
  {
    id: 'grammaire-3d',
    audience: 'enseignant + élève',
    name: 'Grammaire 3D Interactive',
    description: "Analyse de phrase en Grammaire 3D (FWB) : assiettes colorées (fonctions), formes géométriques (nature), pictogrammes ARASAAC (sémantique), manipulations syntaxiques (déplacement, effacement, substitution). Mode TBI. Sauvegarde de scènes par enseignant, accessible sur tout appareil. Initie et corrige la manipulation en classe — ne remplace pas la manipulation physique par les élèves.",
    url: 'https://grammaire-3d-plai.vercel.app',
    emoji: '🍽️',
    category: 'Français',
    status: 'disponible',
    color: 'purple',
    devBanner: false,
    guide: {
      scientific: {
        summary: "L'approche manipulatoire de la Grammaire 3D (assiettes + formes géométriques) réduit la charge cognitive déclarative et favorise l'identification fonctionnelle des groupes syntaxiques — particulièrement efficace pour les élèves dyslexiques et TDAH.",
        references: [
          {
            citation: "Lechat, L. (2020). L'enseignement des manipulations syntaxiques au cycle 4. DUMAS.",
            content: "La progression déplacement→effacement→substitution→encadrement structure l'acquisition des fonctions syntaxiques. Le support visuel (assiettes) réduit la charge procédurale.",
          },
          {
            citation: "Boulanger, C. (2018). Observer, manipuler, classer : faire de la grammaire autrement. DUMAS.",
            content: "L'activité de manipulation sur les groupes fonctionnels est plus efficace qu'un enseignement déclaratif pour les élèves en difficulté (dyslexie, TDAH). Canal visuel + kinesthésique.",
          },
          {
            citation: "Monneret, P. & Poli, F. (2022). La grammaire du français du CP à la 6e. HAL.",
            content: "Les critères de manipulation (effacement, déplacement, remplacement) sont les seuls outils fiables d'identification des groupes syntaxiques, supérieurs à la définition sémantique traditionnelle.",
          },
        ],
      },
      howto: {
        steps: [
          {
            title: 'Utiliser en classe (TBI)',
            items: [
              "Tapez une phrase complète → les mots apparaissent automatiquement avec leur pictogramme ARASAAC",
              "Sélectionnez un ou plusieurs mots → assignez une assiette (fonction syntaxique)",
              "Cliquez sur un mot → assignez sa nature (forme géométrique noire)",
            ],
          },
          {
            title: 'Manipulations 3D',
            items: [
              "🏄 Déplacement : identifie visuellement les compléments de phrase mobiles (assiette verte)",
              "✂️ Effacement : montre qu'un groupe peut disparaître sans briser la phrase",
              "🔄 Substitution : invite à remplacer un groupe par un pronom",
            ],
          },
          {
            title: 'Mode Enseignant',
            items: [
              "Activez/désactivez les pictogrammes ARASAAC, les symboles de nature, les manipulations",
              "Glissez une image personnalisée sur un token pour remplacer le pictogramme ARASAAC",
              "Double-cliquez sur un pictogramme pour choisir parmi les alternatives ARASAAC",
            ],
          },
        ],
        tip: "Commencez par les assiettes (syntaxe) avant les formes géométriques (nature) : identifier la fonction d'un groupe précède l'analyse morphologique de ses constituants.",
      },
    },
  },
  {
    id: 'abaque-unites',
    audience: 'enseignant + élève',
    name: 'Abaque des Unités',
    description: "Conversions d'unités (longueur, masse, volume, surface) sur abaque interactif. Relation ×10 visible entre cases, flèches de direction, pont dm³=L. Exercices générés avec clavier TBI.",
    url: 'https://abaque-unites-plai.vercel.app',
    emoji: '📏',
    category: 'Mathématiques',
    status: 'disponible',
    color: 'blue',
    guide: {
      scientific: {
        summary: "L'abaque des unités sans affichage explicite des relations multiplicatives crée des malentendus durables. La relation ×10 (ou ×1000 pour les volumes cubiques) doit être visible dans la structure même de l'outil.",
        references: [
          {
            id: 'dumas-04582690',
            citation: "Renault, K. (2023). Rôle et place de l'abaque dans l'enseignement de la numération en cycle 2.",
            content: "L'abaque sans affichage explicite des relations entre unités crée des malentendus. La relation multiplicative doit être rendue visible dans chaque cellule.",
          },
          {
            citation: "Roditi, E. (2002). La multiplication des nombres décimaux en sixième. Recherche en Didactique des Mathématiques, 23(2), 183–216. Réel, hors corpus RISS.",
            content: "Il importe de comprendre la règle du déplacement de la virgule — pas seulement l'appliquer mécaniquement. Distinguer ×10, ×100 et ×1000 selon les catégories d'unités.",
          },
          {
            id: 'hal-01995387',
            citation: "Andreucci, C. & Mercier, A. (2005). Le volume : un exemple d'approche didactique d'un problème récurrent.",
            content: "Le rapport litre/m³ est toujours de 1 à 1000 — erreur classique d'appliquer ×10 aux unités cubiques. Le pont dm³=L doit être enseigné comme équivalence fondamentale.",
          },
        ],
      },
      howto: {
        steps: [
          {
            title: 'Utiliser en classe (TBI)',
            items: [
              "Sélectionnez la catégorie (longueur, masse, volume capacité, volume cubique)",
              "Choisissez les unités de départ et d'arrivée — l'abaque colore le chemin",
              "Les élèves saisissent leur réponse au clavier TBI et valident",
            ],
          },
          {
            title: 'Mode Enseignant',
            items: [
              "Activez 'Varier les unités' pour changer la paire à chaque exercice (consolidation)",
              "Affichez ou masquez le pont dm³=L selon la phase d'apprentissage",
              "Filtrez les catégories disponibles selon le niveau de la classe",
            ],
          },
        ],
        tip: "Commencez par Volume capacité (×10) puis Volume cubique (×1000) en montrant le pont dm³=L : le conflit cognitif entre les deux abaques ancre la distinction durablement.",
      },
    },
  },
  // PLAI-Quiz
  {
    id: 'plai-quiz',
    audience: 'enseignant + élève',
    name: 'PLAI-Quiz',
    description: "Quiz formatif pour la classe inclusive, sans compte ni installation côté élève : les élèves rejoignent par QR code, code à six chiffres ou mode papier (façon Plickers). Tiers-temps, chrono masquable, lecture vocale des questions. Tableau de bord : questions ratées par plus de la moitié de la classe et demandes d'aide discrètes (bouton SOS).",
    url: 'https://plai-quiz.vercel.app',
    emoji: '🎯',
    category: 'Évaluation formative',
    status: 'disponible',
    color: 'green',
    guide: {
      scientific: {
        summary: "PLAI-Quiz s'appuie sur l'effet test (testing effect) : le fait de se rappeler activement une information consolide la trace mémorielle bien plus efficacement que la relecture passive. Combiné à un feedback immédiat et à des adaptations d'accessibilité, le quiz formatif devient un outil de différenciation à part entière.",
        references: [
          {
            id: 'W4389335350',
            citation: "McMullin, S. & Masson, S. (2023). La récupération en mémoire et l'espacement. Neuroeducation.",
            content: "La récupération active en mémoire (testing effect) renforce durablement les apprentissages. Chaque tentative de rappel, même infructueuse, contribue à consolider la trace mémorielle — ce qui justifie le recours régulier au quiz en classe.",
          },
          {
            id: 'dumas-03052674',
            citation: "Keller, J. (2020). Évaluation d'une stratégie d'apprentissage par récupération chez des adolescents avec TDAH : une étude observationnelle.",
            content: "L'apprentissage par récupération (quiz, tests d'entraînement) produit de meilleurs résultats en mémorisation à long terme que l'apprentissage passif, y compris pour les élèves présentant un TDAH — ce qui en fait un outil inclusif particulièrement pertinent.",
          },
          {
            id: 'dumas-05327442',
            citation: "Romeyer-Dherbey, E. (2025). L'impact des feedbacks sur la motivation des élèves en Éducation Physique et Sportive.",
            content: "Dans le contexte de l'EPS, les rétroactions immédiates favorisent l'apprentissage, notamment chez les élèves débutants. Ce principe de feedback immédiat, documenté en EPS, est transposé ici à la correction instantanée proposée par PLAI-Quiz.",
          },
          {
            id: 'dumas-04032213',
            citation: "Capel Malo, E. et al. (2020). Le numérique au service de l'école inclusive.",
            content: "Le numérique peut être au cœur d'un enseignement différencié à condition que les outils soient conçus pour s'adapter aux besoins spécifiques des élèves. PLAI-Quiz intègre tiers-temps, lecture vocale (TTS) et polices accessibles (OpenDyslexic, Luciole) dans cette perspective.",
          },
        ],
      },
      howto: {
        steps: [
          {
            title: 'Créer un quiz',
            items: [
              'Connectez-vous → "Nouveau quiz"',
              'Donnez un titre et choisissez le profil : Fondamental ou Secondaire',
              'Ajoutez vos questions manuellement ou importez un fichier CSV (format Live Quiz : Question;BonneRéponse;Fausse1;Fausse2;Fausse3;Durée)',
              'Chaque question peut avoir une image, une durée personnalisée et un feedback explicatif',
            ],
          },
          {
            title: 'Lancer une session',
            items: [
              'Cliquez sur "▶ Lancer" depuis votre liste de quiz',
              'Choisissez le mode : Digital (QR code + code à 6 chiffres) ou Papier (style Plickers)',
              'Activez les options inclusives si besoin : tiers-temps (+33%), masquer le chrono, lecture vocale des questions',
              'Projetez le QR code ou dictez le code à 6 chiffres aux élèves',
            ],
          },
          {
            title: 'Consulter les résultats',
            items: [
              'Tableau de bord → visualisez les résultats par élève et par question',
              'Les questions avec moins de 50% de réussite sont signalées ⚠️',
              'Les demandes de SOS (bouton ?) sont comptabilisées par élève pour cibler la rétroaction',
              'Export imprimable disponible pour archivage ou communication aux parents',
            ],
          },
        ],
        tip: "Le bouton SOS (?) permet à l'élève de signaler discrètement qu'il est en difficulté sans interrompre la classe. Consultez ces signalements après la session pour cibler votre rétroaction.",
      },
    },
  },
  {
    id: 'transcripteur-plai',
    audience: 'enseignant',
    name: 'Transcripteur PLAI',
    description: "Convertit audio et vidéo en texte (MP3, M4A, MP4…). 100 % local — aucune donnée envoyée. Export TXT, Word, PDF, SRT. Fonctionne sur clé USB ou installation locale.",
    url: 'http://localhost:8000',
    emoji: '🎙️',
    category: 'Transcription',
    status: 'disponible',
    color: 'teal',
    browserNote: "Avant d'utiliser : branchez la clé USB PLAI (ou ouvrez le dossier Transcripteur PLAI sur votre PC) → double-cliquez LANCER.bat → une fenêtre noire s'ouvre → revenez ici et cliquez Ouvrir. À refaire à chaque utilisation.",
    guide: {
      scientific: {
        summary: "La transcription automatique locale réduit la charge cognitive liée à la prise de notes et rend accessibles les contenus oraux aux élèves ayant des troubles « dys » ou un TDAH. Traitement 100 % local : aucune donnée audio transmise à un tiers (RGPD).",
        references: [
          {
            id: 'hal-05450529',
            citation: "Fliti, A. & Avarello, V. (2025). Modèles Génératifs et Accès au Savoir pour les Personnes en Situation de Handicap : défis, opportunités et implications.",
            content: "Les modèles de reconnaissance vocale (dont Whisper) offrent un potentiel d'accessibilité majeur pour les personnes en situation de handicap — sous réserve d'un traitement local garantissant la confidentialité des données.",
          },
          {
            id: 'hal-05249093',
            citation: "Jean-Baptiste, P. (2025). L'IA en action : écouter comme une machine.",
            content: "La transcription automatique de cours et de réunions permet une relecture différée et une mise en texte que les élèves ayant des difficultés grapho-motrices ou attentionnelles ne peuvent produire seuls.",
          },
          {
            id: 'dumas-04562654',
            citation: "Fournier, M. (2024). Les adaptations pédagogiques de l'enseignant pour les élèves ayant des troubles « dys ».",
            content: "Fournir un support écrit issu d'un oral (cours, consigne, témoignage) est une adaptation reconnue pour les élèves avec TSLA ou TDAH — elle réduit la surcharge de la mémoire de travail.",
          },
        ],
      },
      howto: {
        steps: [
          {
            title: "① Démarrer l'application (à faire à chaque utilisation)",
            items: [
              "Branchez la clé USB PLAI sur votre PC — ou ouvrez le dossier Transcripteur PLAI",
              "Double-cliquez sur le fichier LANCER.bat (icône d'engrenage ou fichier .bat)",
              "Une fenêtre noire s'ouvre : c'est normal, ne la fermez pas — elle fait tourner l'app",
              "Votre navigateur s'ouvre automatiquement. Sinon, tapez : localhost:8000",
              "Premier démarrage uniquement : attendre ~10 s le temps que le modèle se charge",
            ],
          },
          {
            title: "② Transcrire un fichier audio ou vidéo",
            items: [
              "Glissez votre fichier dans la zone pointillée, ou cliquez « Parcourir »",
              "Formats acceptés : MP3, M4A, WAV, MP4, MKV, MOV… jusqu'à 500 MB",
              "Choisissez la langue (Français par défaut) et cliquez « Transcrire »",
              "Patience : comptez ~20-40 min pour 60 min d'audio selon votre PC",
            ],
          },
          {
            title: "③ Récupérer la transcription",
            items: [
              "Le texte apparaît à l'écran dès la fin",
              "Choisissez le format : Word (.docx) pour modifier, PDF pour imprimer, TXT pour copier",
              "Cliquez « Télécharger » — le fichier se retrouve dans votre dossier Téléchargements",
              "Vos données audio sont supprimées immédiatement — rien n'est conservé",
            ],
          },
          {
            title: "④ Quitter l'application",
            items: [
              "Fermez l'onglet du navigateur",
              "Fermez la fenêtre noire (ou appuyez Ctrl+C dedans)",
              "Retirez la clé USB si utilisée",
            ],
          },
        ],
        tip: "Idéal pour transcrire des cours magistraux, conseils de classe, témoignages ou réunions d'équipe — et rendre ces contenus accessibles aux élèves en difficulté de lecture ou de prise de notes.",
      },
    },
  },
  {
    id: 'mathipulatifs',
    audience: 'enseignant + élève',
    name: 'Mathipulatifs PLAI',
    description:
      "6 manipulables mathématiques interactifs pour la classe inclusive : blocs base 10, droite numérique, fractions, réglettes Cuisenaire, cadres à 10, grille des 100. Profils élèves adaptatifs (dyscalculie, TDAH, dyslexie). Galerie FWB partagée entre enseignants.",
    url: 'https://mathipulatifs-plai.vercel.app',
    emoji: '🧮',
    category: 'Manipulables mathématiques',
    status: 'disponible',
    devBanner: true,
    color: 'blue',
    section: 'applications',
    guide: {
      scientific: {
        summary:
          "Mathipulatifs PLAI repose sur le triptyque manipulation–verbalisation–abstraction, socle de l'enseignement explicite en mathématiques (Jolivel, 2023). Les manipulables virtuels permettent d'externaliser le raisonnement — l'élève agit sur des représentations concrètes avant de progresser vers l'abstraction symbolique. Cette progression est particulièrement bénéfique pour les élèves présentant une dyscalculie, un TDAH ou une dyslexie, pour qui la charge cognitive de l'écriture mathématique classique constitue un frein majeur (Bergeron & Barallobres, 2021). L'usage des TICE dans ce contexte améliore l'autonomie et l'estime de soi des élèves dys (Najjar, 2015), tandis que l'enseignement explicite structuré réduit l'anxiété mathématique (Ochsenbein, 2024). La barre d'accessibilité (police OpenDyslexic, grand texte, mode focus, audio TTS) réduit la charge cognitive extrinsèque pour maximiser la ressource cognitive disponible pour l'apprentissage mathématique.",
        references: [
          {
            id: 'dumas-04324162',
            citation:
              'Jolivel, P. (2023). La manipulation en mathématiques.',
            content:
              "Le triptyque manipulation–verbalisation–abstraction constitue l'une des 21 mesures de Villani & Torossian (2018) pour réussir en mathématiques. La manipulation doit être placée au bon moment du processus d'apprentissage (phase d'acquisition) et s'inscrire dans un cadre d'enseignement explicite : modelage, pratique guidée, pratique autonome. Elle libère l'élève de la tâche graphique et lui permet d'utiliser un canal sensoriel privilégié.",
          },
          {
            id: 'W4410891703',
            citation:
              "Bergeron, L. & Barallobres, G. (2021). Processus d'abstraction et difficultés d'apprentissage en mathématiques : quelques repères théoriques.",
            content:
              "Rester dans le concret matériel sans remonter vers l'abstrait structurant éloigne paradoxalement l'élève de l'activité mathématique. Les manipulables doivent accompagner la montée vers l'abstraction symbolique, pas s'y substituer. Le passage explicite concret → semi-concret → abstrait est indispensable, notamment pour les élèves en difficulté.",
          },
          {
            id: 'dumas-03790385',
            citation:
              'Dubar, H. (2022). La manipulation en grandeurs et mesures au cycle 3.',
            content:
              "Il est important de séparer les temps d'apprentissage et de marquer explicitement les moments de passage du concret à l'abstrait, laissant les élèves s'éloigner peu à peu du matériel. La manipulation seule ne suffit pas : c'est le va-et-vient guidé entre les représentations qui construit la compréhension.",
          },
          {
            id: 'tel-01358006',
            citation:
              "Najjar, N. (2015). L'impact de l'usage des TICE sur l'apprentissage des enfants et jeunes dyslexiques, dysorthographiques et dyscalculiques : l'autonomie et l'estime de soi. Thèse de doctorat.",
            content:
              "Les outils numériques interactifs améliorent significativement l'autonomie et l'estime de soi des élèves dys. L'appropriation progressive de l'outil, disponible à tout moment, permet un travail dans l'univers de travail habituel de l'élève, réduisant l'écart ressenti avec les pairs.",
          },
          {
            id: 'dumas-04794253',
            citation:
              "Ochsenbein, J. (2024). Favoriser la motivation et réduire l'anxiété en mathématiques dans les réseaux d'éducation prioritaires : l'enseignement explicite peut-il être une solution ?",
            content:
              "L'enseignement explicite réduit l'anxiété mathématique en rendant transparents les objectifs, les critères de réussite et les étapes de résolution. Une étude au primaire (Baker et al., 2002) montre son efficacité centrée sur l'enseignant. En REP, cette approche structure l'environnement cognitif et affectif.",
          },
        ],
      },
      howto: {
        steps: [
          {
            title: "Explorer sans compte (mode démo)",
            items: [
              "Sur la page d'accueil, cliquer « Essayer » sous le manipulable choisi.",
              "Aucune inscription requise — accès immédiat pour tester en classe.",
              "Activer le profil élève adapté (dyscalculie / TDAH / dyslexie) via la barre d'accessibilité.",
            ],
          },
          {
            title: "Créer un compte enseignant",
            items: [
              "Cliquer « Accéder à l'espace enseignant » → « Créer un compte ».",
              "Renseigner nom, école (optionnel), niveau (primaire / secondaire / les deux).",
              "Connexion sécurisée via Supabase Auth — aucune donnée élève nominative stockée.",
            ],
          },
          {
            title: "Créer et modifier un exercice",
            items: [
              "Tableau de bord → « + Créer un exercice ».",
              "Donner un titre et une consigne (lue à voix haute si l'élève active l'audio).",
              "Choisir parmi les 6 manipulables et paramétrer : cible, cadres, couleurs, multiples…",
              "Valider → un lien unique (token) est généré. Modifiable à tout moment — le lien reste inchangé.",
            ],
          },
          {
            title: "Partager dans la Galerie FWB",
            items: [
              "Tableau de bord → « 🏫 Partager » sur un exercice.",
              "Indiquer le niveau (P1–P6, S1–S7) et une courte description pédagogique.",
              "L'exercice devient visible dans la galerie /galerie — les collègues peuvent le copier et l'adapter.",
            ],
          },
          {
            title: "Consulter les résultats",
            items: [
              "Tableau de bord → « 📊 Résultats » sur chaque exercice.",
              "Détail par élève : prénom, résultat correct/incorrect, durée.",
              "Exporter en PDF pour une trace imprimable.",
            ],
          },
        ],
        tip: "Privilégier la progression CPA : d'abord manipulation libre (Concret), puis demander à l'élève de dessiner ce qu'il a construit (Pictural), enfin écrire la notation mathématique (Abstrait). Cette progression est particulièrement efficace pour les élèves dyscalculiques.",
      },
    },
  },
  {
    id: 'dialogue-audio',
    audience: 'enseignant',
    name: 'Dialogue Audio',
    description: "Génère des dialogues audio multivoix (2 à 4 locuteurs) via l'assistant IA contextuel. Langues : NL, FR, FR(BE), DE, EN, ES, IT — voix génératives IA — profils de personnages — QR code imprimable intégré.",
    url: 'https://dialogue-audio-plai.vercel.app',
    emoji: '🎙️',
    category: 'Langues',
    status: 'disponible',
    color: 'purple',
    devBanner: true,
    guide: {
      scientific: {
        summary: "Deux axes scientifiques fondent l'usage de cet outil : l'efficacité des dialogues audio pour l'acquisition en LVE, et l'importance de contextualiser l'apprentissage dans le domaine professionnel de l'élève. Dix références vérifiées dans le corpus RISS (522 627 articles scientifiques francophones).",
        references: [
          {
            citation: "Évrard, J. (2017) — corpus RISS dumas-01760327",
            content: "L'écoute orientée vers la production (listening-as-acquisition) favorise l'ancrage lexical et phonologique, distinctement de la simple écoute-compréhension — fonde l'usage de dialogues audio à réécouter.",
          },
          {
            citation: "Bazelaire, E. (2012) — corpus RISS dumas-00765301",
            content: "Exposer l'oreille à des sonorités et rythmes nouveaux est une priorité de l'enseignement des LVE — légitime la répétition de dialogues audio à voix distinctes.",
          },
          {
            citation: "Forest, D. & Gruson, B. (2011) — corpus RISS hal-04050423",
            content: "Les activités de pré-écoute et post-écoute autour d'un document sonore structurent les transactions didactiques en classe de langue — cadre directement applicable aux dialogues générés.",
          },
          {
            citation: "Bidenti, G. (2024) — corpus RISS dumas-04828505",
            content: "Les obstacles prosodiques (rythme, intonation) freinent la compréhension orale en L2 ; l'entraînement répété à l'écoute de dialogues structurés permet de les réduire progressivement.",
          },
          {
            citation: "Jouannaud, M.-P. (2021) — corpus RISS tel-03235381",
            content: "Une exposition sonore structurée et répétée améliore l'acquisition du lexique en L2 — valide l'usage de dialogues audio différenciés par niveau et par locuteur.",
          },
          {
            citation: "Payet, A. (2022) — corpus RISS dumas-03984644",
            content: "Utiliser la contextualisation couplée à la perspective actionnelle en lycée professionnel est un moyen efficient de mobiliser les apprenants — valide l'ancrage des dialogues dans la filière métier (cuisine, coiffure, service…).",
          },
          {
            citation: "Sowa, M. (2022) — corpus RISS W4225401879",
            content: "L'ancrage dans le domaine professionnel réel rend le curriculum plus opérationnel et l'apprentissage plus signifiant pour l'élève de l'enseignement secondaire professionnel.",
          },
          {
            citation: "Desaivres, T. & Davoli, G. (2025) — corpus RISS dumas-05216415",
            content: "L'intérêt attribué par l'élève à une tâche et son ancrage situationnel sont des leviers directs de motivation intrinsèque en langue étrangère — justifie les dialogues situés dans un contexte professionnel familier.",
          },
          {
            citation: "Eucat, L., Khadraoui, S. & Dahman, K. (2023) — corpus RISS dumas-04676095",
            content: "La dimension concrète et contextualisée des productions est un levier de motivation spécifique aux élèves de lycée professionnel — renforce l'effet du dialogue ancré dans le métier de l'élève.",
          },
          {
            citation: "Leglinel Conti, G. (2021) — corpus RISS dumas-03699714",
            content: "Intégrer la dimension professionnelle dans un cours de langue étrangère a un effet positif sur l'engagement et la valorisation des compétences — fonde l'usage du générateur de scripts par filière et par métier.",
          },
        ],
      },
      howto: {
        steps: [
          {
            title: "1. Choisir la langue et les locuteurs",
            items: [
              "Sélectionnez la langue cible : néerlandais (BE), néerlandais (NL), français, français (Belgique), allemand, anglais (UK), espagnol, italien.",
              "8 voix génératives IA (4 féminines + 4 masculines) — personnalité, âge, rôle, registre émotionnel configurables.",
              "Choisissez 2 à 4 locuteurs (A, B, C, D) et configurez le profil de chaque personnage.",
              "Ajoutez une ambiance sonore (café, bureau, rue…) pour contextualiser le dialogue.",
            ],
          },
          {
            title: "2. Préparer le script — 3 options",
            items: [
              '✨ Option A — Génération IA (recommandée) : ouvrez le panneau coloré en étape 3, remplissez le niveau, le domaine, le sujet et le nombre de répliques. Le script est généré directement dans la langue cible et reste éditable. Max 10 générations/heure.',
              "Option B — Traduction : rédigez le script en français (format A:/B:), puis cliquez \"Traduire\" pour obtenir une version dans la langue cible via DeepL. Option disponible dans la limite du crédit — en cas de dépassement, contactez le Pôle.",
              'Option C — Saisie manuelle ou import Word : chaque ligne DOIT commencer par "A: texte" ou "B: texte". Les lignes sans préfixe sont ignorées. Rafraîchissez la page pour réinitialiser.',
              "Le prévisualiseur coloré affiche le script par locuteur en temps réel avec une estimation de durée.",
            ],
          },
          {
            title: "3. Générer et distribuer",
            items: [
              "Cliquez \"Générer le dialogue audio\" (60–120 secondes selon la longueur). ⚠ Max ~30 répliques par génération recommandé.",
              "Écoutez via le lecteur intégré, téléchargez le MP3, copiez le lien.",
              "Imprimez ou intégrez le QR code (600×600 px) sur vos fiches papier. L'audio est disponible ~10 minutes après génération (délai Internet Archive).",
              "Les élèves scannent le QR code avec leur smartphone pour écouter directement.",
            ],
          },
        ],
        tip: "Réserve d'usage : l'outil est en développement actif. Limite : 500 générations/jour pour l'ensemble des utilisateurs des écoles coopérantes. L'audio est stocké sur Internet Archive (accès public permanent). Ne pas utiliser pour des contenus sensibles ou confidentiels.",
      },
    },
  },
  {
    id: 'claude101',
    audience: 'enseignant',
    name: 'Claude l\'assistant pédagogique',
    description: 'Guide progressif en 5 niveaux : des premières conversations à l\'automatisation. Exemples ancrés dans le quotidien des enseignants FWB, zéro jargon technique.',
    url: '/claude101-fwb.html',
    emoji: '📚',
    category: 'Guide',
    status: 'disponible',
    color: 'teal',
    section: 'claude',
  },
  {
    id: 'claude-parametrer',
    audience: 'enseignant',
    name: 'Paramétrer Claude',
    description: 'Mode d\'emploi pour configurer Claude : choisir le bon modèle, rédiger ses instructions système, gérer les projets et la mémoire. Pour un usage professionnel ancré dans ton contexte d\'enseignant.',
    url: '/guide-parametrer-claude-plai.html',
    emoji: '⚙️',
    category: 'Guide',
    status: 'disponible',
    color: 'teal',
    section: 'claude',
  },
  {
    id: 'claude-parametrer-primaire',
    audience: 'enseignant',
    name: 'Paramétrer Claude pas à pas (primaire)',
    description: "Accompagnement avec captures d'écran pour renseigner « Instructions pour Claude » : profil des élèves, école, outils, manuels, pédagogie. Modèles à compléter, variante immersion, règle « ne rien deviner ».",
    url: '/guide-parametrer-claude-primaire.html',
    emoji: '🏫',
    category: 'Guide',
    status: 'disponible',
    color: 'teal',
    section: 'claude',
  },
  {
    id: 'claude-parametrer-secondaire',
    audience: 'enseignant',
    name: 'Paramétrer Claude pas à pas (secondaire)',
    description: "Accompagnement avec captures d'écran pour renseigner « Instructions pour Claude » : classes, discipline, cadre FWB, outils, manuels, pédagogie. Modèles à compléter, règle « ne rien deviner ».",
    url: '/guide-parametrer-claude-secondaire.html',
    emoji: '🎓',
    category: 'Guide',
    status: 'disponible',
    color: 'teal',
    section: 'claude',
  },
  {
    id: 'claude-parametrer-agents',
    name: 'Paramétrer Claude pour les agents du Pôle',
    description: "Pas à pas pour renseigner « Instructions pour Claude » : Claude ne devine rien (il pose la question ou liste ses hypothèses) et ne cite que des sources vérifiées. Un socle permanent et un skill par tâche : comptes rendus, PIA, réunions d'intégration, AU/AR, outils.",
    url: '/guide-parametrer-claude-agents-pole.html',
    emoji: '🧭',
    category: 'Guide',
    status: 'disponible',
    color: 'teal',
    section: 'claude',
  },
  {
    id: 'claude-quota',
    audience: 'enseignant',
    name: 'Économiser son quota Claude',
    description: "Mode d'emploi des habitudes qui font durer le quota : un sujet par conversation, documents dans un Projet, tout dans un seul message. Avec un rappel sur les données d'élèves.",
    url: '/guide-economiser-quota-claude.html',
    emoji: '🔋',
    category: 'Guide',
    status: 'disponible',
    color: 'teal',
    section: 'claude',
  },
  {
    id: 'claude-design',
    audience: 'enseignant',
    name: 'Claude Design',
    description: 'Mode d\'emploi pour créer des visuels professionnels (affiches, decks, pages web) sans toucher à du code. Scénarios concrets pour le fondamental et le secondaire FWB.',
    url: '/guide-claude-design-enseignants-fwb.html',
    emoji: '🎨',
    category: 'Guide',
    status: 'disponible',
    color: 'teal',
    section: 'claude',
  },
  {
    id: 'claude-skills',
    audience: 'enseignant',
    name: 'Claude Skills',
    description: 'Mode d\'emploi pour activer et utiliser les Skills Claude : des commandes pédagogiques contextualisées pour le terrain PLAI (simplification, évaluation adaptée, FALC, quiz iPad...).',
    url: '/guide-skills-claude-plai.html',
    emoji: '⚡',
    category: 'Guide',
    status: 'disponible',
    color: 'teal',
    section: 'claude',
  },
  {
    id: 'skills4profs',
    audience: 'enseignant',
    name: 'Skills4profs — 3 skills prêts à installer',
    description: "Guide pas à pas pour installer 3 skills PLAI sur votre propre compte Claude.ai gratuit : plan de séance FWB, séance différenciée en 3 niveaux, rubrique qualité d'output. RGPD, 4 étapes d'installation, exemples concrets.",
    url: '/guide-skills4profs-plai.html',
    emoji: '⚡',
    category: 'Guide',
    status: 'disponible',
    color: 'teal',
    section: 'claude',
    guide: {
      scientific: {
        summary:
          "Les 3 skills Skills4profs s'appuient sur trois piliers de la recherche en pédagogie : la structuration explicite d'une séance (taxonomie de Bloom, enseignement explicite), la différenciation par paliers sans réduction des exigences (ZPD, UDL/CUA), et la rétroaction formative pour fiabiliser la production IA avant usage en classe (Hattie & Timperley, Black & Wiliam).",
        references: [
          {
            citation: 'Bloom, B. S. & Krathwohl, D. R. (2001). A Taxonomy for Learning, Teaching, and Assessing — taxonomie révisée des objectifs pédagogiques.',
            content:
              "Les 6 niveaux cognitifs révisés (mémoriser → créer) structurent la formulation d'objectifs observables. Le skill /plan-seance-fwb s'en sert pour exiger un verbe d'action mesurable dans chaque objectif de séance.",
          },
          {
            citation: 'Rosenshine, B. (2012). Principles of Instruction. American Educator. Réel, hors corpus RISS.',
            content:
              "Les principes d'enseignement explicite (petits pas, vérification de la compréhension, pratique guidée puis autonome) inspirent la structuration en 5 phases temporisées du skill /plan-seance-fwb et la vérification de compréhension du skill /rubrique-qualite-output.",
          },
          {
            citation: 'Vygotsky, L. S. (1978). Mind in Society — Zone Proximale de Développement. [RISS : dumas-02418837]',
            content:
              "L'étayage dans la ZPD justifie la logique des 3 niveaux du skill /seance-differenciee : chaque palier reste dans une zone d'apprentissage accessible avec soutien, sans jamais réduire l'objectif de compétence visé.",
          },
          {
            citation: 'Tomlinson, C. A. (1999/2014). The Differentiated Classroom. Réel, hors corpus RISS.',
            content:
              "Le principe central — différencier la forme sans réduire le fond — structure les 3 versions (A/B/C) produites par /seance-differenciee : même objectif de compétence, accès et niveau d'approfondissement différents.",
          },
          {
            citation: "Rose, D. H. & Meyer, A. (2002). Teaching Every Student in the Digital Age — UDL / CUA. [RISS : 1121570ar]",
            content:
              "La Conception Universelle de l'Apprentissage — base des Aménagements Universels FWB — fonde la version A (accès sécurisé, AU intégrés) générée par /seance-differenciee.",
          },
          {
            citation: 'Black, P. & Wiliam, D. (1998/2009). Assessment and Classroom Learning / Developing the theory of formative assessment. [RISS : 1113588ar]',
            content:
              "L'évaluation formative n'a d'effet que si l'apprenant dispose de critères transparents. Le skill /rubrique-qualite-output applique ce principe à la production de l'enseignant lui-même : critères explicites, score justifié, verdict actionnable avant tout usage en classe.",
          },
          {
            citation: 'Hattie, J. & Timperley, H. (2007). The Power of Feedback. Review of Educational Research. [RISS : hal-05348650]',
            content:
              "Un feedback efficace répond à 3 questions (Où vais-je ? Où en suis-je ? Comment progresser ?). Le skill /rubrique-qualite-output structure son verdict 🟢/🟠/🔴 et ses corrections concrètes selon ce modèle.",
          },
        ],
      },
      howto: {
        steps: [
          {
            title: 'Créer un compte et un Projet Claude.ai',
            items: [
              "claude.ai → « Commencer gratuitement » → inscription email ou Google, pas de carte bancaire.",
              "Juste après l'inscription : Paramètres → Confidentialité → désactiver « Améliorer Claude pour tous ».",
              "Barre de gauche → « Projets » → « + Nouveau projet » → nommer (ex. « Skills pédagogiques PLAI »).",
            ],
          },
          {
            title: 'Installer un skill',
            items: [
              "Ouvrir le lien SKILL.md du skill choisi sur github.com/jfb4plai/Skills4profs.",
              "Copier tout le contenu → « Modifier les instructions du projet » → coller → « Enregistrer ».",
              "Répéter pour chaque skill souhaité, séparés par une ligne vide et un titre « SKILL : nom-du-skill ».",
            ],
          },
          {
            title: 'Utiliser les 3 skills',
            items: [
              "/plan-seance-fwb — « /plan » ou « prépare-moi une séance sur [sujet] pour [niveau] » → plan en 5 phases temporisées.",
              "/seance-differenciee — « différencie », « /diff », « 3 niveaux » → 3 versions A/B/C sur le même objectif de compétence.",
              "/rubrique-qualite-output — « /qualite » + [output d'un autre skill collé] → score, verdict 🟢/🟠/🔴, corrections.",
            ],
          },
          {
            title: 'RGPD — à chaque utilisation',
            items: [
              "Aucune donnée d'élève identifiable (nom, date de naissance, établissement) : utiliser « Élève A » ou un prénom fictif.",
              "Relire systématiquement avant distribution aux élèves — vérifier l'alignement sur enseignement.be.",
            ],
          },
        ],
        tip: "Commencez par /plan-seance-fwb sur une séance que vous préparez déjà cette semaine — c'est le skill le plus rapide à valider dans votre propre pratique avant d'installer les deux autres.",
      },
    },
  },
  {
    id: 'import-skill-partage',
    audience: 'enseignant',
    name: 'Importer un skill partagé',
    description: 'Mode d\'emploi pour activer un fichier .skill reçu d\'un collègue : procédure d\'import, vérifications de sécurité et checklist avant activation.',
    url: '/guide-import-skill-partage.html',
    emoji: '📥',
    category: 'Guide',
    status: 'disponible',
    color: 'teal',
    section: 'claude',
  },
  {
    id: 'bien-ecrire-claude',
    audience: 'enseignant',
    name: 'Bien écrire à Claude',
    description: 'Guide pratique pour formuler des prompts efficaces dans Claude : structure d\'une bonne demande, exemples par type de tâche pédagogique, erreurs fréquentes et astuces PLAI.',
    url: '/guide-bien-ecrire-claude-plai.html',
    emoji: '✍️',
    category: 'Guide',
    status: 'disponible',
    color: 'teal',
    section: 'claude',
  },
  {
    id: 'claude-explique-collegue',
    audience: 'enseignant',
    name: "Claude expliqué à un·e collègue qui a peur de l'IA",
    description: "Guide de mise en route pour dédramatiser l'IA auprès d'un·e collègue réticent·e : ce que Claude fait et ne fait pas, un premier prompt en 3 phrases, les hallucinations, pourquoi l'usage reste un choix. Adapté d'une idée de Ruben Hassid, ancré secondaire + besoins spécifiques FWB.",
    url: '/guide-claude-explique-collegue-plai.html',
    emoji: '🫱',
    category: 'Guide',
    status: 'disponible',
    color: 'teal',
    section: 'claude',
  },
  {
    id: 'ia-enseignants-plai',
    audience: 'enseignant',
    name: 'Quelle IA pour quoi faire ?',
    description: 'Portraits de 5 IA (Gemini, ChatGPT, Claude, Kimi, DeepSeek) ancrés dans le contexte FWB : forces, angles morts, prompts qui fonctionnent, combinaisons multi-IA. Choisir le bon outil pour chaque tâche pédagogique.',
    url: '/guide-ia-enseignants-plai.html',
    emoji: '🧭',
    category: 'Guide',
    status: 'disponible',
    color: 'teal',
    section: 'ia',
  },
  {
    id: 'ia-fatalite',
    audience: 'enseignant',
    name: "L'IA à l'école : la mauvaise question d'abord",
    description: "Tribune personnelle sur l'ordre dans lequel poser les questions sur l'IA en classe — légitimité pédagogique d'abord, souveraineté du fournisseur ensuite. Une opinion assumée, pas une vérité établie : l'auteur invite au débat.",
    url: '/ia-fatalite.html',
    emoji: '💬',
    category: 'Tribune',
    status: 'disponible',
    color: 'teal',
    section: 'ia',
  },
  {
    id: 'claude-cowork',
    audience: 'enseignant',
    name: 'Claude Cowork — Automatiser ses tâches',
    description: 'Créer des workflows qui automatisent les tâches répétitives (ranger des copies, préparer des comptes rendus, trier des fichiers) avec Claude Cowork. Aucun code requis — tu décris en français, Claude exécute.',
    url: '/guide-cowork-automatismes-plai.html',
    emoji: '🤖',
    category: 'Guide',
    status: 'disponible',
    color: 'teal',
    section: 'claude',
  },
  {
    id: 'claude-code-guide',
    audience: 'enseignant',
    name: 'Claude Code — Construire ses outils pédagogiques',
    description: 'De l\'idée à l\'URL en production sans être développeur. Galerie de 12 apps pédagogiques avec profils RGPD, trilogie claude-workspace/GitHub/Vercel, tutoriel fil rouge QCM generator et extension Supabase.',
    url: '/guide-claude-code-plai.html',
    emoji: '🛠️',
    category: 'Guide',
    status: 'disponible',
    color: 'teal',
    section: 'claude-code',
  },
  {
    id: 'superpowers-guide',
    audience: 'enseignant',
    name: 'Donner des supers pouvoirs à Claude Code',
    description: 'Comprendre et installer le plugin Superpowers : pourquoi Claude Code a besoin de discipline, ce que le plugin garantit concrètement, les 14 commandes disponibles et le guide d\'installation Windows testé.',
    url: '/superpowers-guide.html',
    emoji: '🚀',
    category: 'Guide',
    status: 'disponible',
    color: 'teal',
    section: 'claude-code',
  },
  {
    id: 'jev-guide',
    audience: 'enseignant',
    name: 'Jev (TypeSafe) — Trier sans rédiger',
    description: "Comprendre Jev, le modèle qui renvoie un choix et un niveau de certitude au lieu d'un texte : ce qu'il peut apporter à vos applications et à la validation par RISS, ses limites (anglais, données), l'appel du skill et le bon moment pour la clé API.",
    url: '/guide-jev-plai.html',
    emoji: '🎯',
    category: 'Guide',
    status: 'disponible',
    color: 'teal',
    section: 'claude-code',
    isNew: true,
  },
  {
    id: 'ytdl-plai',
    audience: 'enseignant',
    name: 'YT-DL PLAI',
    emoji: '📥',
    category: 'Outil local',
    description: 'Télécharge des vidéos YouTube en MP4 et extrait les transcripts — sans publicité, sans connexion en classe. S\'installe sur l\'ordinateur, s\'ouvre dans le navigateur. Windows uniquement.',
    url: 'http://localhost:7890',
    status: 'en-développement',
    devBanner: true,
    color: 'teal',
    section: 'utilitaires',
    browserNote: 'Application locale à installer sur chaque ordinateur. Consulter le guide 📖 pour l\'installation pas à pas.',
    guide: {
      howto: {
        steps: [
          {
            title: 'Télécharger et installer (une seule fois, ~2 minutes)',
            items: [
              'Télécharger le fichier d\'installation : https://github.com/jfb4plai/ytdl-plai/releases/latest/download/YT-DL-PLAI-Setup.exe',
              'Double-cliquer sur le fichier téléchargé.',
              'Windows affiche un avertissement bleu : "Windows a protégé votre ordinateur" — c\'est normal pour tout logiciel non commercial.',
              'Cliquer sur "Informations complémentaires" (lien gris, en bas du message).',
              'Cliquer sur "Exécuter quand même".',
              'L\'installateur s\'ouvre : cliquer 3 fois sur "Suivant" puis "Installer".',
              'Un raccourci "YT-DL PLAI" apparaît sur le Bureau.',
            ],
          },
          {
            title: 'Lancer l\'application',
            items: [
              'Double-cliquer sur l\'icône "YT-DL PLAI" sur le Bureau.',
              'Une petite fenêtre noire s\'ouvre — c\'est normal, ne pas la fermer, c\'est le moteur de l\'app.',
              'Le navigateur (Chrome, Firefox…) s\'ouvre automatiquement sur la page de l\'outil.',
              'Si le navigateur ne s\'ouvre pas : taper manuellement "localhost:7890" dans la barre d\'adresse.',
            ],
          },
          {
            title: 'Télécharger une vidéo YouTube en MP4',
            items: [
              'Aller sur YouTube et copier l\'adresse de la vidéo (la barre en haut du navigateur).',
              'Coller l\'adresse dans le champ "URL YouTube" de l\'application.',
              'Cliquer sur "Télécharger MP4 1080p".',
              'Une barre de progression apparaît avec la vitesse et le temps restant.',
              'Quand c\'est terminé, un message vert confirme : la vidéo est dans le dossier "Téléchargements" de l\'ordinateur.',
            ],
          },
          {
            title: 'Extraire le texte d\'une vidéo (transcript)',
            items: [
              'Cliquer sur l\'onglet "Transcript" (en haut de la carte).',
              'Coller l\'URL YouTube dans le champ.',
              'Cliquer "Extraire le transcript".',
              'Le texte de la vidéo s\'affiche — uniquement si la vidéo possède des sous-titres (automatiques ou manuels).',
              'Cliquer "Copier" pour l\'utiliser dans un document, ou "Télécharger .txt" pour le sauvegarder.',
            ],
          },
          {
            title: 'Fermer l\'application',
            items: [
              'En bas de la page de l\'outil, cliquer sur "Arrêter l\'application".',
              'Confirmer. La fenêtre noire se ferme automatiquement.',
              'Alternative : fermer la petite fenêtre noire directement.',
            ],
          },
        ],
        tip: 'Téléchargez les vidéos la veille au soir depuis chez vous : elles seront disponibles le lendemain en classe, même sans connexion internet. Idéal pour les écoles avec réseau instable.',
      },
      scientific: {
        summary:
          'L\'accès asynchrone et hors-ligne aux ressources vidéo soutient l\'autonomie des apprenants, réduit la charge cognitive liée aux interruptions techniques et s\'inscrit dans les principes de la classe inversée. Éliminer les publicités supprime une source de distraction extrinsèque documentée comme nuisible à la concentration des élèves à besoins spécifiques.',
        references: [
          {
            id: 'halshs-03762352',
            citation:
              'Carminatti, N., Charalampopoulou, C., & Carnus, M.-F. (2021). Quelle présence pour accompagner l\'apprentissage à distance ? Questions Vives. DOI: 10.4000/questionsvives.6083',
            content:
              'En mode asynchrone formel, l\'enseignant propose des ressources pouvant être consultées à tout moment (en temps différé), laissant à chacun la capacité d\'organiser son apprentissage en autonomie, librement et à son propre rythme.',
          },
          {
            id: 'dumas-04355318',
            citation:
              'Grover, D. (2023). La classe inversée et l\'enseignement-apprentissage de la grammaire à l\'Alliance Française de Delhi. Mémoire, Sciences humaines et sociales.',
            content:
              'La capsule vidéo constitue un support pédagogique central de la pédagogie inversée : consultée hors classe, elle libère le temps présentiel pour les activités d\'interaction, de pratique et de remédiation.',
          },
          {
            id: 'dumas-01867157',
            citation:
              'Martin, W. (2018). Création de supports audiovisuels en odontologie pédiatrique. Mémoire, Sciences du Vivant.',
            content:
              'La ressource vidéo a pour but d\'amorcer une discussion accompagnée d\'une réflexion en classe. Cette méthode d\'enseignement découle du constructivisme pédagogique : l\'apprenant construit son savoir à partir d\'une expérience médiatisée avant la mise en commun.',
          },
        ],
      },
    },
  },
  {
    id: 'diffactif',
    audience: 'enseignant',
    name: 'DiffActif',
    description: "Différenciation pédagogique par Aménagements Universels (AUs) : importe une feuille existante (PDF, Word, photo ou scan), l'IA la lit sous forme structurée sans jamais compléter une réponse, puis la mise en page AU est calculée par le code (numérotation, sauts de page, espaces-réponse). Relecture obligatoire : les passages douteux sont signalés et le document reste éditable avant export. Variantes par profil (DYS, TDAH, HPI, allophone, décrocheur) via IA (split 80/20), pictogrammes vérifiés, export Word, séquences différenciées, suivi de la progression. Codes anonymes. 8 références RISS vérifiées.",
    url: 'https://diffactif.vercel.app',
    emoji: '🧩',
    category: 'Différenciation',
    status: 'en-développement',
    color: 'orange',
    devBanner: true,
    guide: {
      scientific: {
        summary:
          "DiffActif opérationnalise la Conception Universelle de l'Apprentissage (CUA/UDL) en contexte FWB : ses 5 modules couvrent les 3 principes CAST (représentation, action/expression, engagement). L'IA génère des variantes différenciées selon le profil de l'élève (DYS, TDAH, HPI, allophone, décrocheur), en laissant 20% de décision à l'enseignant. Toutes les stratégies-clés proposées par profil sont ancrées dans des recherches du corpus RISS (522 627 articles scientifiques francophones). Les codes anonymes garantissent la conformité RGPD.",
        references: [
          {
            citation: "Rusconi, L. (2025). La conception universelle de l'apprentissage (CUA) dans la formation des enseignants. [RISS : W4414205903]",
            content:
              "Le cadre CUA/CAST préconise une inclusion pédagogique dès la conception des activités, selon trois principes : varier les formes de représentation, les modalités d'action/expression et les leviers d'engagement. DiffActif structure ses modules et sa génération IA autour de ces trois axes.",
          },
          {
            citation: "Alvarez, L. (2024). La conception universelle de l'apprentissage. [RISS : W4402615917]",
            content:
              "La CUA part du constat que la variabilité des apprenants est la norme, non l'exception. Concevoir d'emblée pour la diversité est plus efficace que d'adapter a posteriori pour chaque cas individuel.",
          },
          {
            citation: "Mahi Haddad, S. & Beaud, M. (2025). L'IA au service de la différenciation pédagogique dans l'enseignement des mathématiques. [RISS : dumas-05106961]",
            content:
              "L'IA générative permet une différenciation immédiate et individualisée sans surcharge pour l'enseignant, à condition de maintenir le jugement professionnel de celui-ci dans la boucle — ce que DiffActif formalise par le split 80% IA / 20% enseignant.",
          },
          {
            citation: "Fournier, M. (2024). Les adaptations pédagogiques de l'enseignant pour les élèves ayant des troubles « dys ». [RISS : dumas-04562654]",
            content:
              "Les stratégies d'adaptation efficaces pour les élèves DYS portent sur la forme des supports (typographie, interligne), la formulation des consignes (verbe d'action, phrases courtes) et les modalités de production (oral, numérique). Ces stratégies structurent les profils DYS de DiffActif.",
          },
          {
            citation: "Goetchel, E-M. (2025). Diversité des profils, unité dans l'apprentissage : la différenciation pédagogique. [RISS : dumas-05353601]",
            content:
              "La différenciation pédagogique efficace s'évalue selon cinq dimensions : adaptation du contenu, des processus, des productions, de l'environnement et des pratiques inclusives. Le Module 5 de DiffActif (Progression) reprend cette grille d'auto-évaluation.",
          },
          {
            citation: "Huau, A., Jover, M. & Roussey, J-Y. (2017). Difficultés associées et scolarisation des enfants dyslexiques. [RISS : hal-01792683]",
            content:
              "La dyslexie s'accompagne fréquemment de comorbidités (dysorthographie, dyscalculie, TDAH) qui complexifient le profil de l'élève. DiffActif permet de combiner plusieurs profils pour un même élève et de générer des variantes adaptées à ce profil composite.",
          },
        ],
      },
      howto: {
        steps: [
          {
            title: "1. Cartographier la classe",
            items: [
              "Connectez-vous avec votre compte PLAI (partagé avec les autres apps).",
              "Allez dans 'Profils' et créez vos élèves avec un code anonyme (ex. : A1, B3, Élève12).",
              "Pour chaque élève, sélectionnez un ou plusieurs profils de besoins : dyslexie, dyscalculie, dyspraxie, TDAH, allophone, décrocheur, HPI.",
              "Les stratégies-clés associées à chaque profil s'affichent automatiquement — elles guideront la génération IA.",
            ],
          },
          {
            title: "2. Adapter une activité",
            items: [
              "Allez dans 'Adapter' et importez une activité existante : PDF, Word, photo ou scan (10 Mo maximum). Vous pouvez aussi coller le texte.",
              "Relisez le document AU produit : les passages douteux sont signalés, et le texte reste modifiable avant export.",
              "Sélectionnez les profils cibles et la matière.",
              "Cliquez 'Générer' — l'IA produit une variante par profil en 10 à 20 secondes.",
              "Chaque variante reste modifiable : le 20% enseignant s'applique ici — ajustez selon ce que vous savez de vos élèves.",
              "Exportez les variantes en DOCX, prêtes à imprimer ou à partager.",
            ],
          },
          {
            title: "3. Planifier une séquence CUA",
            items: [
              "Allez dans 'Séquence' pour structurer une séquence complète selon les 3 principes CUA.",
              "Pour chaque séance, renseignez les objectifs, les modalités de représentation, d'action/expression et d'engagement.",
              "La séquence peut être exportée en DOCX ou partagée avec l'équipe pédagogique.",
            ],
          },
          {
            title: "4. Bibliothèque et suivi de progression",
            items: [
              "La bibliothèque propose des exemples concrets validés par la recherche RISS, filtrables par profil et par niveau FWB.",
              "Le module Progression propose une grille d'auto-évaluation en 5 dimensions pour suivre l'évolution de votre pratique différenciée dans le temps.",
            ],
          },
        ],
        tip: "Commencez par adapter une seule activité pour un seul profil — le résultat sera plus précis et plus utile qu'une différenciation tous profils d'un coup. Une fois à l'aise avec le module Adapter, la Séquence CUA devient un outil de planification trimestrielle puissant.",
      },
    },
  },
  // ProgressActif
  {
    id: 'progressactif',
    audience: 'enseignant',
    name: 'ProgressActif',
    description: "Différencie un exercice en 3 niveaux (soutien/cible/dépassement) ancrés sur les attendus officiels du tronc commun FWB — maths et français, P1 à P6. La génération se fait en 3 étapes validées : l'IA propose d'abord le cadrage (quel attendu du référentiel ancre chaque niveau, quel levier de différenciation), l'enseignant l'édite et le valide, puis les énoncés et la grille d'évaluation sont générés dessus — le cadrage didactique ne peut pas être contourné. Une vérification a priori signale si l'exercice source ou un palier voisin s'écarte de l'année déclarée. Split 80/20 : chaque zone reste éditable avant export (Word, fiche imprimable au format Aménagements Universels, ou markdown). Complémentaire à DiffActif : ProgressActif ajuste la difficulté par attendu, DiffActif ajuste la forme par profil (DYS, TDAH...). 3 références RISS vérifiées.",
    url: 'https://progress-actif.vercel.app',
    emoji: '🪜',
    category: 'Différenciation',
    status: 'en-développement',
    color: 'teal',
    devBanner: true,
    guide: {
      scientific: {
        summary:
          "ProgressActif ancre chaque niveau de différenciation sur un attendu précis du tronc commun FWB, pas sur une difficulté supposée : la traçabilité (quel attendu justifie ce niveau) est vérifiable par l'enseignant à chaque génération. La génération IA reste soumise au split 80/20 — la médiation enseignante est la condition de l'efficacité d'une différenciation générée par IA, pas une option. ProgressActif ne propose pas d'aménagement DYS générique : les troubles d'apprentissage relèvent de mécanismes cognitifs distincts, et cette fonction reste le rôle de DiffActif. La vérification/estimation intégrée aux niveaux avancés s'appuie sur des travaux montrant que cette compétence profite en priorité aux élèves en difficulté, pas seulement aux plus rapides.",
        references: [
          {
            citation: "Mahi Haddad, S. & Beaud, M. (2025). L'IA au service de la différenciation pédagogique dans l'enseignement des mathématiques. [RISS : dumas-05106961]",
            content:
              "Une différenciation en 3 niveaux générée par IA améliore la réussite et l'engagement des élèves en difficulté, à condition que l'enseignant reste dans la boucle — ce que ProgressActif formalise par sa zone d'édition obligatoire avant tout export.",
          },
          {
            citation: "Barrouillet, P., Billard, C. et al. (2007). Dyslexie, dysorthographie, dyscalculie : bilan des données scientifiques. [RISS : hal-01570674]",
            content:
              "Les troubles d'apprentissage relèvent de mécanismes cognitifs distincts (langagier, numérique...) : un aménagement de forme unique ne peut pas convenir à tous. C'est pourquoi ProgressActif renvoie vers DiffActif pour l'aménagement par profil, plutôt que d'en proposer un générique.",
          },
          {
            citation: "Meyer, S. (2015). L'estimation numérique dans les apprentissages mathématiques. [RISS : tel-01179168]",
            content:
              "L'estimation numérique est un processus fondamental dont l'entraînement réduit les inégalités socio-économiques en mathématiques. ProgressActif l'intègre dès le niveau soutien quand le référentiel le permet, plutôt que de la réserver au dépassement.",
          },
        ],
      },
      howto: {
        steps: [
          {
            title: "1. Choisir la matière et l'année",
            items: [
              "Sélectionnez Maths ou Français, puis l'année de la classe pour laquelle l'exercice a été conçu (P1 à P6).",
              "Choisissez le champ ou la rubrique du référentiel, puis le sous-point ou l'item exact que l'exercice mobilise.",
            ],
          },
          {
            title: "2. Valider le cadrage",
            items: [
              "Collez le texte de l'exercice source — aucune donnée d'élève.",
              "« Générer le cadrage » : l'IA propose, pour chaque niveau, l'attendu du référentiel sur lequel il s'ancre et le levier de différenciation. Une alerte signale si l'exercice — ou un palier voisin — s'écarte de l'attendu de l'année déclarée.",
              "Ajustez : changez l'attendu de référence (menu déroulant limité aux attendus réels des années voisines), reformulez un levier avec le vocabulaire de vos élèves. C'est ce cadrage qui pilote la rédaction — impossible de générer les énoncés sans l'avoir vu.",
            ],
          },
          {
            title: "3. Générer les énoncés, puis la grille",
            items: [
              "« Valider le cadrage → générer les énoncés » : les 3 énoncés sont rédigés sur la base du cadrage validé.",
              "« Valider les énoncés → générer la grille » : une grille d'évaluation est dérivée de l'attendu cible.",
              "Chaque zone (cadrage, énoncés, grille) reste éditable indépendamment. Modifier le cadrage efface les étapes suivantes — rien n'est perdu en silence.",
            ],
          },
          {
            title: "4. Exporter",
            items: [
              "Téléchargez en Word ; imprimez la fiche au format Aménagements Universels (Arial 12, structure claire, sauts de page propres) ; ou téléchargez en markdown (.md) pour recoller dans Word, un LMS ou vos notes.",
            ],
          },
        ],
        tip: "Si vous partez d'une feuille scannée, passez d'abord par DiffActif pour obtenir sa version en Aménagements Universels — c'est elle qui sert de base ici, pas le scan brut.",
      },
    },
  },
  // ActiActif
  {
    id: 'actiactif',
    audience: 'enseignant',
    name: 'ActiActif',
    description: "Générateur d'activités différenciées à partir de votre corpus. Collez votre leçon ou importez un fichier (PDF, DOCX, image) — l'IA génère en un clic une activité pédagogique adaptée au besoin actuel de l'élève et à la fonction visée (découverte, entraînement, remédiation, évaluation). 8 types d'activités : QCM, Vrai/Faux, texte à trous, questions ouvertes, mise en ordre, appariement, résumé guidé, production guidée. Split 80/20 : l'IA propose, vous éditez. Export .docx. Pas de compte requis.",
    url: 'https://acti-actif.vercel.app',
    emoji: '✏️',
    category: 'Différenciation',
    status: 'en-développement',
    color: 'orange',
    devBanner: true,
    guide: {
      scientific: {
        summary:
          "ActiActif génère des activités différenciées à partir du corpus de l'enseignant, ancrées dans le besoin actuel de l'élève — pas dans une catégorie diagnostique. Ce renversement (besoin → ajustement, plutôt que diagnostic → adaptation) s'inscrit dans la logique CUA (Conception Universelle de l'Apprentissage) : réduire les obstacles dès la conception, pour tous. Les 8 types d'activités proposés sont validés par des recherches du corpus RISS (522 627 articles scientifiques francophones). La distinction est explicite dans l'interface : les références valident le type d'activité — pas la génération IA elle-même. Le split 80/20 garantit que l'enseignant reste décideur sur le contenu final.",
        references: [
          {
            citation: "Mahi Haddad, S. & Beaud, M. (2025). L'IA au service de la différenciation pédagogique dans l'enseignement des mathématiques en CE1. [RISS : dumas-05106961]",
            content:
              "Valide l'usage du QCM et du Vrai/Faux en différenciation pédagogique. L'étude montre que la génération d'exercices différenciés par IA réduit la charge de préparation sans réduire l'efficacité pédagogique, à condition de maintenir le jugement professionnel dans la boucle.",
          },
          {
            citation: "Cai, B. & al. (2025). L'IA générative au service de l'éducation : entre opportunités et défis. [RISS : hal-05328870]",
            content:
              "Valide la génération automatique d'exercices de complétion (texte à trous) par IA. La référence distingue explicitement la génération d'activités (validée) de la correction automatique (plus nuancée) — distinction qu'ActiActif opérationnalise par son éditeur inline post-génération.",
          },
          {
            citation: "Tabuenca, C. (2021). L'évaluation formative et la différenciation pédagogique dans l'enseignement des langues. [RISS : dumas-03373267]",
            content:
              "Valide les questions ouvertes et la production guidée en différenciation. L'évaluation formative est plus efficace quand les activités proposées correspondent à la zone proximale de développement de l'élève — ce qu'ActiActif vise par le champ 'besoin actuel'.",
          },
          {
            citation: "Rusconi, L. (2025). La conception universelle de l'apprentissage (CUA) dans la formation des enseignants. [RISS : W4414205903]",
            content:
              "Valide les activités de mise en ordre et d'appariement dans un cadre CUA. Le principe de flexibilité des modalités d'action/expression préconise de varier les formats d'activités pour réduire les obstacles — ce qu'ActiActif formalise par ses 8 types.",
          },
          {
            citation: "Thomazet, S. & Mérini, C. (2017). Différenciation pédagogique et hétérogénéité des élèves. [RISS : dumas-01753333]",
            content:
              "Valide le résumé guidé comme outil de différenciation pour les élèves en difficulté. Fournir un cadre structurant réduit la charge cognitive et permet à l'élève de se concentrer sur le sens plutôt que sur la forme.",
          },
        ],
      },
      howto: {
        steps: [
          {
            title: "1. Préparer le corpus",
            items: [
              "Collez directement votre leçon ou texte support dans la zone 'Corpus'.",
              "Ou importez un fichier PDF, DOCX ou image — le texte est extrait automatiquement.",
              "Un avertissement s'affiche si le corpus dépasse 3 000 mots (risque de troncature dans le prompt).",
            ],
          },
          {
            title: "2. Décrire l'élève",
            items: [
              "Renseignez le champ 'Qu'est-ce que cet élève ne sait pas encore faire ?' — c'est le champ le plus important.",
              "Cochez les caractéristiques complémentaires si pertinent (DYS, TDAH, allophone…).",
              "Ajoutez en texte libre ce que vous seul savez : contexte, progrès récents, blocages.",
            ],
          },
          {
            title: "3. Choisir et paramétrer",
            items: [
              "Sélectionnez un type d'activité selon la fonction pédagogique visée (pas seulement le format).",
              "Ajustez la fonction (découverte / entraînement / remédiation / évaluation), la difficulté et la longueur.",
              "Cliquez 'Générer'.",
            ],
          },
          {
            title: "4. Éditer et exporter",
            items: [
              "Le résultat est directement éditable — c'est votre point de départ, pas votre copie finale.",
              "Ajoutez une note personnelle confidentielle (imprimée en bas du .docx).",
              "Exportez en .docx et sauvegardez dans Google Drive ou OneDrive.",
            ],
          },
        ],
        tip: "Commencez par décrire le besoin de l'élève avant de choisir le type d'activité — ce champ structure toute la génération. Une activité de remédiation sur un obstacle précis sera toujours plus utile qu'une activité 'standard' bien formatée.",
      },
    },
  },
  // CorpusActif
  {
    id: 'corpusactif',
    audience: 'enseignant + élève',
    name: 'CorpusActif',
    description: "NotebookLM pour l'enseignant. Socrate pour l'apprenant. Créez des espaces IA bridés par vos ressources documentaires (dépôt local ou lien de partage OneDrive) : l'IA ne répond qu'à partir de votre corpus. Mode socratique avec mémoire inter-sessions : Claude guide par questions, se souvient des sessions précédentes et adapte son rythme (Rapide / Standard / Patient). Suivi de l'acquisition par notion : le tableau de bord signale les notions à réaborder — dont celles acquises par aucun élève — avec vue classe (thermomètre par notion), vue par élève pour l'accompagnement PLAI (obstacles fonctionnels + acquisition individuelle), questions bloquées classées par fréquence, et export CSV / impression pour le conseil de classe ou le PIA. Curriculum généré depuis vos documents : l'IA dégage l'ossature (chapitres et concepts), vous cochez et éditez avant de valider — un curriculum non vide débloque les bilans de session (rappel de progression, carte des notions, message personnalisé). Chaque concept peut être marqué essentiel ou complémentaire, pour orienter l'ordre du parcours et l'alerte de remédiation. Côté élève : parcours guidé par notions, barre de progression et valorisation pour soutenir l'envie d'apprendre. Défi de consolidation : à la fin d'un parcours socratique, l'apprenant peut se tester par un QCM court sur les notions vues — auto-corrigé, feedback immédiat, sans score ni classement ; le tableau de bord montre le taux de réussite par notion, signal distinct de l'acquisition en parcours. Templates de curriculum réutilisables. Connexion directe vers RetroActif (remédiation) et FlashFWB (révision espacée). Accès élèves par QR code, sans compte. Codes anonymes RGPD.",
    url: 'https://corpus-actif.vercel.app',
    emoji: '📚',
    category: 'IA pédagogique',
    status: 'en-développement',
    color: 'amber',
    devBanner: true,
    guide: {
      scientific: {
        summary: "CorpusActif repose sur cinq principes validés par la recherche. La génération augmentée par récupération (RAG) ancre chaque réponse dans les documents de l'enseignant, éliminant les hallucinations et garantissant la cohérence pédagogique. Le mode socratique s'inscrit dans la tradition du guidage par questionnement : l'IA ne donne pas la réponse — elle accompagne l'apprenant vers elle par une progression en trois niveaux (relances configurables → indice → réponse valorisante), avec mémoire des sessions précédentes pour éviter les redites et construire sur les acquis. Le signal de compréhension (« Utile / Pas clair ») s'appuie sur les principes de la rétroaction formative : l'enseignant dispose d'une mesure directe de l'utilité perçue par chaque apprenant, sans attendre une évaluation formelle. Le défi de consolidation — QCM optionnel en fin de parcours — mobilise l'effet de test : la récupération active en mémoire est l'un des leviers les mieux documentés pour la rétention à long terme. Il est proposé, jamais imposé (l'autonomie perçue soutient l'engagement), et n'affiche ni point ni classement pour éviter que l'objectif ne glisse de l'apprentissage vers l'accumulation de récompenses. Enfin, la connexion avec RetroActif (remédiation ciblée) et FlashFWB (révision espacée Leitner) ferme la boucle pédagogique : diagnostic → rétroaction → consolidation. Toutes les références sont vérifiées dans le corpus RISS (522 627 articles scientifiques francophones).",
        references: [
          {
            id: 'W4410332612',
            citation: "Miladi, F., Psyché, V., Diattara, A., El Mawas, N. & Lemire, D. (2025). Conception et évaluation d'un agent conversationnel enrichi par la génération augmentée par récupération : effet sur l'acquisition des connaissances des personnes apprenantes, l'utilisabilité perçue et l'expérience d'interaction. Revue internationale des technologies en pédagogie universitaire, 22(1). DOI: 10.18162/ritpu-2025-v22n1-08",
            content: "Un agent conversationnel basé sur GPT-4 et le RAG améliore significativement l'acquisition des connaissances des apprenants par rapport à un LLM non augmenté. La RAG ancre les réponses dans des sources validées et réduit les hallucinations — fondement direct de l'architecture de CorpusActif.",
          },
          {
            id: 'hal-05536445',
            citation: "Grangeret, N. (2026). Hallucinations émotionnelles dans l'interaction humain-IA : vers un cadre théorique pour analyser la projection anthropomorphique sur les modèles de langage conversationnels. Sciences humaines et sociales ; Sciences cognitives.",
            content: "Les LLM produisent des affirmations factuellement incorrectes avec une assurance stylistique qui ne reflète pas leur fiabilité réelle. Le bridage par corpus documentaire (RAG) est une réponse directe à ce risque — l'IA ne peut répondre qu'avec ce que l'enseignant a validé.",
          },
          {
            id: 'dumas-05106961',
            citation: "Mahi Haddad, S. & Beaud, M. (2025). L'intelligence artificielle au service de la différenciation pédagogique dans l'enseignement des mathématiques : expérimentation de ChatGPT dans une classe de CE1 en contexte REP.",
            content: "L'intégration de l'IA dans la différenciation pédagogique requiert un cadrage fort : formation des enseignants, ressources adaptées et dispositif contrôlé. CorpusActif répond à cette exigence en laissant l'enseignant définir le corpus et les paramètres de réponse.",
          },
          {
            id: 'W4311494431',
            citation: "Connac, S. & Robbes, B. (2022). Est-il nécessaire de douter pour apprendre ? Schweizerische Zeitschrift für Bildungswissenschaften, 44(3). DOI: 10.24452/sjer.44.3.4",
            content: "Le questionnement personnel — distinct de la maïeutique socratique pure — est au cœur de la construction des savoirs. Le mode socratique de CorpusActif s'inscrit dans cette logique : l'IA ne réveille pas un savoir dormant, elle pousse l'apprenant à formuler ce qu'il comprend déjà partiellement.",
          },
          {
            id: 'hal-00922977',
            citation: "Quintin, J.-J. (2013). L'autonomie en question(s). Sciences humaines et sociales.",
            content: "L'autonomie de l'apprenant est indissociable de la zone proximale de développement (Vygotski) : l'outil doit conduire les actions vers les résultats visés, pas les substituer. Le mode socratique de CorpusActif vise exactement ce guidage progressif — l'IA s'efface quand l'apprenant avance.",
          },
          {
            id: 'dumas-02150322',
            citation: "Bezin, L. (2018). Le rôle des outils numériques dans la phase d'apprentissage chez les élèves ayant des troubles cognitifs.",
            content: "La théorie de la charge cognitive (Tricot, Sweller) montre que les outils numériques adaptés réduisent la surcharge chez les élèves avec troubles. CorpusActif limite la charge en circonscrivant le corpus : l'élève ne cherche pas dans l'immensité d'Internet, mais dans ce que son enseignant a préparé.",
          },
          {
            id: 'hal-00699802',
            citation: "Luengo, V. (2009). Les rétroactions épistémiques dans les Environnements Informatiques pour l'Apprentissage Humain. Informatique ; Sciences humaines et sociales.",
            content: "Les EIAH produisent des rétroactions dont l'objectif premier est de faire avancer la connaissance de l'apprenant, pas seulement de corriger une réponse. Le signal « Utile / Pas clair » de CorpusActif s'inscrit dans cette logique : il donne à l'enseignant une mesure directe de l'utilité perçue de chaque réponse, fondement d'une régulation pédagogique plus fine.",
          },
          {
            id: 'hal-01177846',
            citation: "Mandin, S., Guin, N. & Lefevre, M. (2015). Modèle de personnalisation de l'apprentissage pour un EIAH fondé sur un référentiel de compétences. Informatique.",
            content: "Le cycle diagnostic–approfondissement–remédiation est au cœur des EIAH adaptatifs : identifier les lacunes, les creuser, puis les traiter. CorpusActif ferme ce cycle en un clic via le handoff vers RetroActif : le diagnostic issu du chat socratique (acquis, blocages, synthèse) devient le point de départ de la rétroaction individualisée.",
          },
          {
            id: 'tel-03216648',
            citation: "Choffin, B. (2021). Algorithmes d'espacement adaptatif de l'apprentissage pour l'optimisation de la maîtrise à long terme de composantes de connaissance. Thèse de doctorat, Université Paris-Saclay.",
            content: "La répétition espacée adaptative optimise la maîtrise à long terme en planifiant les révisions selon la courbe de l'oubli. La connexion CorpusActif → FlashFWB matérialise ce principe : les concepts bloquants identifiés en session socratique deviennent des cartes Leitner, révisées au bon moment selon la progression de chaque apprenant.",
          },
          {
            id: 'W4410983326',
            citation: "Tremblay, C., Miklohoun, S. & Poëllhuber, B. (2025). Recension des usages d'IAg pour offrir de la rétroaction en enseignement supérieur. Sciences de l'éducation.",
            content: "L'IA générative peut produire des rétroactions formatives efficaces à condition de s'inscrire dans un cadre d'étayage progressif (scaffolding) : l'IA intervient au niveau de la zone proximale de développement et s'efface quand l'apprenant progresse. C'est exactement la logique de la séquence relances → indice → réponse du mode socratique de CorpusActif.",
          },
          {
            id: 'dumas-03522911',
            citation: "Affene, N. (2021). Les cartes mémoires : évaluation de la satisfaction et de l'utilité d'une méthode pédagogique efficace. Sciences du vivant, Université de Bordeaux.",
            content: "Les flashcards associées à la révision active et à la répétition espacée (algorithme Anki/Leitner) produisent des effets significatifs sur la rétention à long terme. CorpusActif génère automatiquement ce deck depuis les questions bloquantes réelles des apprenants, garantissant que les cartes portent sur ce qui a effectivement résisté à la compréhension.",
          },
          {
            id: 'tel-02461323',
            citation: "Latimier, A. (2019). Optimisation de l'apprentissage par récupération en mémoire pour promouvoir la rétention à long terme de nouvelles connaissances. Thèse de doctorat, sciences cognitives.",
            content: "L'apprentissage par récupération en mémoire (effet de test) est l'un des effets les plus étudiés en psychologie de l'apprentissage : se tester sur une connaissance, plutôt que la relire, en améliore nettement la rétention durable. Le défi de consolidation de CorpusActif applique ce principe en fin de parcours socratique, en pondérant les questions vers les notions restées fragiles.",
          },
          {
            id: 'hal-02166286',
            citation: "Gernigon, C. (1998). Motivation et préparation à la performance sportive. Sciences humaines et sociales ; sciences cognitives.",
            content: "Une récompense extrinsèque continue (points, badges, classements) risque de déplacer l'objectif de l'apprentissage vers l'accumulation de la récompense (effet de surjustification). Le défi de consolidation ne comptabilise aucun score visible et ne compare pas les apprenants : le bilan est purement factuel (« X sur N », notions à revoir).",
          },
        ],
      },
      howto: {
        steps: [
          {
            title: 'Créer un espace et uploader vos documents',
            items: [
              "Sur corpus-actif.vercel.app, créez un compte enseignant ou connectez-vous (compte PLAI partagé avec les autres apps).",
              "Cliquez « Créer un espace » — nommez-le avec le sujet pédagogique : ex. 'La photosynthèse', 'Les fractions CE2'. Ce nom est affiché à vos apprenants.",
              "Dans l'onglet Documents, uploadez vos fichiers (.pdf, .docx, .txt — max 10 MB) par dépôt local ou via un lien de partage OneDrive (réglé sur « Tout le monde peut afficher »). L'indexation est automatique : les documents sont découpés et vectorisés.",
              "Patientez quelques secondes. Un message confirme le nombre de fragments créés.",
            ],
          },
          {
            title: 'Configurer le comportement de l\'IA',
            items: [
              "Hors-base : choisissez comment l'IA répond aux questions hors corpus — Strict (refus), Partiel (réponse limitée avec avertissement), Ouvert (réponse libre signalée).",
              "Seuil de similarité : choisissez un preset selon la matière — Vocabulaire (0.80, correspondance quasi-exacte), Compréhension (0.55, reformulations acceptées), Exploration (0.35, associations larges).",
              "Mode pédagogique : Direct (réponse immédiate) ou Socratique (guidage par questions). En mode Socratique, choisissez le rythme d'accompagnement : Rapide (3 relances avant indice, pour drill et vocabulaire), Standard (5 relances, usage général), Patient (7 relances, exploration et raisonnement complexe).",
              "Contexte pédagogique (optionnel) : renseignez niveau et matière pour enrichir le handoff vers RetroActif.",
            ],
          },
          {
            title: 'Définir le curriculum (mode socratique)',
            items: [
              "Onglet Curriculum → « Générer depuis les documents » : l'IA dégage une ossature (chapitres optionnels → concepts + définitions) à partir de vos fichiers indexés, affichée dans un panneau brouillon.",
              "Cochez ce que vous gardez, éditez les définitions, déplacez un concept d'un chapitre à l'autre, puis « Ajouter au curriculum ». Votre curriculum existant n'est pas écrasé — les concepts s'ajoutent, groupés par chapitre.",
              "Chaque concept porte une priorité, Essentiel par défaut : repassez-le en Complémentaire pour qu'il soit proposé après les essentiels dans le parcours de l'apprenant et pèse moins dans l'alerte de remédiation du tableau de bord. Cela ne change ni la rigueur ni le niveau d'exigence des questions posées sur ce concept.",
              "Vous pouvez aussi tout saisir à la main, ou importer un modèle de curriculum sauvegardé.",
              "Un curriculum non vide débloque automatiquement les bilans de session socratiques : rappel de progression à l'ouverture, carte des notions et message personnalisé en fin de parcours.",
              "Ce qui reste hors de votre contrôle : c'est l'IA qui décide, au fil de l'échange, qu'une notion est acquise — ce critère n'est pas paramétrable. Et sans curriculum défini, les notions proposées à l'apprenant sont extraites automatiquement des documents par l'IA, sans que vous en choisissiez le contenu ni l'ordre.",
            ],
          },
          {
            title: 'Générer les QR codes',
            items: [
              "Onglet Codes & QR → générez des codes anonymes pour vos apprenants (ex. E01, E02 ou M01 pour maths). La correspondance code ↔ élève reste dans votre registre de classe.",
              "Cliquez sur un code → Générer QR. Un QR code s'affiche avec l'URL directe.",
              "Imprimez un QR individuel par élève, ou utilisez le QR Code commun à afficher au tableau (les élèves saisissent leur code à l'arrivée).",
              "Durée de validité configurable (30 jours par défaut). Révocation possible depuis la liste des QR codes actifs.",
            ],
          },
          {
            title: 'L\'apprenant utilise le chat',
            items: [
              "L'apprenant scanne le QR code → arrive directement dans le chat (ou saisit son code anonyme si QR commun).",
              "Le message d'accueil lui rappelle le sujet de l'espace.",
              "En mode Direct : il pose ses questions, l'IA répond uniquement à partir des documents uploadés, avec indication des sources et du nombre de fragments consultés. Un signal « ✓ Utile / ✗ Pas clair » s'affiche après chaque réponse.",
              "En mode Socratique : l'IA guide par questions. Après le seuil configuré (3, 5 ou 7 relances) sans progression → indice. Après 2 nouveaux blocages → réponse complète valorisant les acquis. Claude se souvient des sessions précédentes sur cet espace : il ne repose pas les mêmes questions de base.",
              "En fin de parcours (curriculum défini) : après le message de clôture, l'apprenant peut choisir de lancer un défi de consolidation — un QCM court sur les notions vues, plus de questions sur celles restées fragiles. Correction et explication immédiates par question, puis un bilan factuel (« X sur N », notions à revoir). Aucun point, aucun classement. Il peut aussi décliner.",
            ],
          },
          {
            title: 'Consulter le tableau de bord',
            items: [
              "Onglet Tableau de bord → vue agrégée : questions totales, taux hors-base, apprenants actifs.",
              "Section « Questions bloquées » : liste des questions ayant systématiquement déclenché un indice, classées par fréquence. Ce sont les points durs de votre corpus — signal direct pour enrichir vos ressources ou adapter votre enseignement.",
              "Section « Notions à réaborder en classe » (en tête) : les notions acquises par aucun élève — ou par moins que le seuil que vous fixez — sont signalées d'emblée. Le point à reprendre collectivement, sans éplucher chaque élève.",
              "Suivi d'acquisition par notion : vue classe (thermomètre maîtrisée / avec indice / en cours / jamais abordée) et matrice notion × élève. Les concepts essentiels apparaissent en premier, les complémentaires sont repérables par leur étiquette « (complémentaire) ». La fiche par apprenant croise ses obstacles fonctionnels et ses notions acquises — pour l'accompagnement PLAI individuel.",
              "Section « Défi de consolidation » : taux de réussite au QCM post-parcours, par notion (agrégat classe). Signal distinct de l'acquisition socratique — une notion « acquise » au parcours mais souvent ratée ici n'est pas encore consolidée.",
              "Export CSV / Imprimer (codes anonymes) : sortez le suivi pour le conseil de classe ou le PIA.",
              "Vue par code anonyme : questions posées, blocages identifiés, taux « Utile ». Les questions hors-base révèlent ce que vos apprenants cherchent et ne trouvent pas.",
              "Bouton « → RetroActif » : en un clic, génère un diagnostic (acquis, blocages, synthèse Claude) et ouvre RetroActif Module6 pré-rempli pour construire la rétroaction individualisée.",
              "Bouton « Créer le deck FlashFWB » (dans les paramètres de l'espace) : génère un deck de cartes mémoire Leitner à partir du curriculum, des questions bloquantes et des termes-clés du corpus. Les mises à jour ajoutent des cartes sans effacer la progression Leitner.",
            ],
          },
        ],
        tip: "Commencez par un espace test avec un document simple (une page de cours). Testez vous-même le chat avant de le proposer aux élèves. Le mode Socratique est plus efficace avec des documents qui expliquent des concepts — pas seulement des listes de faits. La boucle complète (chat socratique → RetroActif → FlashFWB) se met en place naturellement après 2-3 sessions par apprenant.",
      },
    },
  },
  {
    id: 'utilactif',
    audience: 'enseignant + élève',
    name: 'UtilActif',
    description: "Suite de 6 utilitaires de classe pour TBI — Timer TDAH, Dés multiformat, Roue de tirage, Afficheur de consigne, Grille de nombres, Gestionnaire de tours. Un profil de classe adapte automatiquement tous les outils (DYS, TDAH, contraste, taille).",
    url: 'https://util-actif.vercel.app',
    emoji: '🧰',
    category: 'Utilitaires de classe',
    status: 'disponible',
    color: 'teal',
    section: 'utilitaires',
    devBanner: true,
    guide: {
      scientific: {
        summary: "UtilActif repose sur deux principes validés : (1) la réduction de la charge cognitive extrinsèque — un profil de classe unique évite la reconfiguration répétée et libère l'attention de l'enseignant pour l'acte pédagogique ; (2) les signaux visuels renforcés (barre de progression, indicateurs colorés) compensent les déficits d'autorégulation temporelle et attentionnelle chez les élèves TDAH. L'usage du TBI comme surface partagée maximise l'engagement collectif à condition que les zones tactiles soient suffisamment grandes (72px minimum) et que les interactions ne soient pas hover-dépendantes.",
        references: [
          {
            id: 'tel-04137370',
            citation: "Redouani, A. (2022). L'impact de l'usage pédagogique du Tableau Blanc Interactif (TBI) sur l'engagement scolaire des élèves.",
            content: "L'usage du TBI en classe augmente significativement l'engagement comportemental et cognitif des élèves, à condition que l'outil soit intégré dans une démarche participative et que les zones interactives soient accessibles au toucher.",
          },
          {
            id: 'dumas-03052674',
            citation: "Keller, J. (2020). Évaluation d'une stratégie d'apprentissage par récupération chez des adolescents avec TDAH : une étude observationnelle.",
            content: "Les élèves TDAH bénéficient de signaux visuels extrinsèques (retour coloré, progression temporelle visible) pour compenser les déficits d'autorégulation. Les minuteurs avec barre de progression colorée vert→orange→rouge répondent à ce besoin documenté.",
          },
          {
            id: 'hal-03962468',
            citation: "Coffin, M., Goulet, C. & Piquard-Kipffer, A. (2023). L'accessibilité numérique au service des étudiants dyslexiques.",
            content: "La modification de la typographie (interligne augmenté, police sans empattement, espaces interlettres et intermots augmentés) permet d'accéder plus facilement au sens d'un texte. UtilActif applique ces principes automatiquement via le profil DYS : police Arial, interligne 1.8.",
          },
        ],
      },
      howto: {
        steps: [
          {
            title: 'Configurer le profil de classe',
            items: [
              "Première visite → remplissez le nom de la classe, le niveau, l'année scolaire",
              "Activez les options d'accessibilité : Mode DYS (Arial, interligne), Mode TDAH (signaux visuels renforcés), Contraste élevé, Animations réduites, Taille du texte",
              "Ajoutez les prénoms ou codes anonymes de vos élèves (utilisés par la Roue et le Gestionnaire de tours)",
              "Sauvegardez — le profil est chargé automatiquement à chaque visite",
            ],
          },
          {
            title: 'Utiliser les 6 utilitaires',
            items: [
              "⏱ Timer : choisissez une durée (1, 2, 5, 10, 15, 20 min) ou saisissez la vôtre. En mode TDAH : barre verte→orange→rouge + flash visuel à l'expiration",
              "🎲 Dés : lancez 1 à 4 dés. Chaque face affiche les points, le chiffre et le mot. En mode DYS : espacement augmenté",
              "🎡 Roue : tirage au sort parmi vos élèves. Historique des 5 derniers tirages visible",
              "📋 Afficheur de consigne : collez une consigne → plein écran. Bouton 'Simplifier' : phrases longues découpées, connecteurs complexes remplacés. En mode DYS : Arial + interligne 1.8",
              "🔢 Grille de nombres : grilles 1-50, 1-100, 1-200. Clic = surlignage. En mode DYS : surbrillance de ligne au survol",
              "🗣️ Tours de parole : file d'attente depuis vos élèves, mode aléatoire ou manuel. En mode TDAH : chrono par élève visible en grand",
            ],
          },
          {
            title: 'Modifier le profil en cours de séance',
            items: [
              "L'icône ⚙️ (coin de l'écran) ouvre ClassSetup sans quitter l'outil actif",
              "Modifiez accessibilité ou liste d'élèves → les changements s'appliquent immédiatement",
            ],
          },
        ],
        tip: "Configurez le profil une seule fois en début d'année scolaire. Les 6 outils s'adaptent automatiquement — pas besoin de reconfigurer à chaque utilisation. Idéal pour TBI : toutes les zones interactives font 72px minimum.",
      },
    },
  },
  {
    id: 'socraactif',
    audience: 'enseignant + élève',
    name: 'SocraActif',
    description: "Remédiation socratique en mathématiques. L'IA classifie l'erreur (faute / erreur de technique / erreur de technologie — taxonomie RISS) avant d'engager un dialogue socratique multi-tours. L'enseignant fixe le point de rupture, le type d'étayage et le seuil. Mode autonomie (code élève) et mode projection (tableau collectif). Palette de symboles mathématiques intégrée.",
    url: 'https://socra-actif.vercel.app',
    emoji: '🧭',
    category: 'Remédiation',
    status: 'en-développement',
    color: 'blue',
    section: 'applications',
    devBanner: true,
    guide: {
      scientific: {
        summary:
          "SocraActif repose sur une taxonomie des erreurs à 3 niveaux issue de la didactique des mathématiques (Fouchet-Isambard & Millon Faure, 2025 — RISS hal-05361521) : la faute (inattention, non reproductible), l'erreur de technique (procédure mal appliquée de façon systématique) et l'erreur de technologie (concept sous-jacent incompris). Cette distinction — héritée de la TAD de Chevallard — est essentielle : une même réponse incorrecte peut relever de causes radicalement différentes et appeler des remédiations opposées. Le dialogue socratique est déclenché uniquement pour les erreurs de processus (technique ou technologie), avec un niveau d'étayage configurable (explicite ou inductif). Le seuil de validation est laissé à la discrétion de l'enseignant (défaut : 70 %) — une adaptation aux réalités du terrain FWB, le seuil de 80 % de Bloom étant documenté mais absent du corpus RISS et potentiellement inadapté au public avec besoins spécifiques.",
        references: [
          {
            id: 'hal-05361521',
            citation:
              'Fouchet-Isambard, A. & Millon Faure, K. (2025). Feedback adaptatif et taxonomie des erreurs en mathématiques. HAL.',
            content:
              "Distingue faute (écart ponctuel, non reproductible), erreur de technique (procédure erronée appliquée systématiquement) et erreur de technologie (concept sous-jacent incompris). Cette taxonomie est le cœur du moteur de classification de SocraActif.",
          },
          {
            id: 'hal-04925060',
            citation:
              'Fanton-Bayrou, C. & Lafont, L. (2023). Étayage contingent et guidage dans les situations d\'apprentissage. HAL.',
            content:
              "L'étayage contingent — adapter le degré d'aide à l'état réel de l'apprenant — est plus efficace qu'un guidage uniforme. SocraActif propose deux niveaux d'étayage configurables par l'enseignant : explicite (guidage vers la micro-étape suivante) et inductif (question ouverte).",
          },
          {
            id: 'tel-01737805',
            citation:
              'Schwartz, C. (2017). Mémoire procédurale et apprentissage des mathématiques chez les élèves dyscalculiques. Thèse, Université de Lorraine.',
            content:
              "La distinction procédure / concept est particulièrement saillante pour les élèves avec troubles de la cognition mathématique : un élève dyscalculique peut maîtriser une procédure sans en comprendre le sens — ou l'inverse. SocraActif rend cette distinction opérationnelle pour l'enseignant.",
          },
          {
            id: 'dumas-04390536',
            citation:
              'Hofseth, C. (2022). Remédiation comme nouvelle médiation : ancrage dans la théorie des situations didactiques de Brousseau. DUMAS.',
            content:
              "La remédiation n'est pas une répétition à l'identique mais une re-médiation : une nouvelle mise en scène didactique qui crée les conditions d'un obstacle franchissable. Le dialogue socratique de SocraActif vise précisément à recréer cette situation sans donner la réponse.",
          },
        ],
      },
      howto: {
        steps: [
          {
            title: 'Créer un parcours (enseignant)',
            items: [
              "Créer un compte ou se connecter → 'Nouveau parcours' : titre, matière, mode (autonomie ou projection), seuil de validation, blocage (strict ou souple), nombre de tours socratiques (2–6).",
              "Ajouter des étapes : énoncé + résultat attendu + étapes clés de procédure.",
              "Pour chaque étape, renseigner le champ obligatoire '20%' : le point de rupture typique (ex. : 'Les élèves oublient de réduire au même dénominateur avant d'additionner').",
              "Optionnel : erreurs de distraction fréquentes, indice explicite, hypothèse sur le type d'erreur, niveau d'étayage.",
              "Générer le code de session → distribuer aux élèves sur papier (code anonyme, pas de compte nécessaire).",
            ],
          },
          {
            title: 'Mode autonomie (élève)',
            items: [
              "L'élève saisit son code anonyme + le code de session → accède au parcours.",
              "Soumet sa réponse → l'IA classifie : faute (nudge léger, retente), technique ou technologie (dialogue socratique), correct (validation).",
              "Le dialogue socratique pose une question à la fois, sans jamais donner la réponse directement.",
              "Après N tours sans succès → indice (rédigé par l'enseignant ou généré par l'IA).",
              "Mode strict : l'étape suivante est bloquée jusqu'à résolution. Mode souple : avertissement, l'élève peut continuer.",
            ],
          },
          {
            title: 'Mode projection (tableau collectif)',
            items: [
              "Afficher le parcours sur le tableau via l'URL + code de session.",
              "L'enseignant saisit une réponse représentative d'un élève → l'IA classifie discrètement (panneau enseignant en bas à droite).",
              "La question socratique s'affiche en grand pour la classe.",
              "L'enseignant pilote les tours : 'Tour suivant' / 'Dévoiler l'indice'. Aucun compte élève requis.",
            ],
          },
        ],
        tip: "Le champ 'point de rupture' est la clé du split 80/20 : plus il est précis et ancré dans vos élèves réels (ex. : 'Ils multiplient les deux numérateurs mais oublient de multiplier les dénominateurs'), plus les questions socratiques générées seront pertinentes. Un point de rupture vague produit un dialogue générique.",
      },
    },
  },
  {
    id: 'volubilactif',
    audience: 'enseignant + élève',
    name: 'VolubilActif',
    description:
      "Dictée vocale 100 % locale : l'élève parle, le texte s'insère dans n'importe quelle application (Word, navigateur, messagerie). Outil de compensation dysgraphie/dyslexie — la voix ne quitte jamais l'ordinateur, aucun compte, aucun abonnement. Windows et Mac. Adaptation PLAI de Volubil-IA (A.-C. Le Dain).",
    url: 'https://github.com/jfb4plai/VolubilActif/releases/latest',
    emoji: '🎙️',
    category: 'Dictée vocale',
    status: 'disponible',
    isNew: true,
    color: 'purple',
    section: 'utilitaires',
    browserNote:
      "Application à installer (Windows / Mac Apple Silicon), pas une web-app. Windows affichera un avertissement « application non signée » : la procédure de déblocage pas à pas est dans le mode d'emploi (README du lien).",
    guide: {
      scientific: {
        summary:
          "La dictée vocale est une aide technique documentée pour les troubles du langage écrit : elle contourne le geste graphique et l'obstacle orthographique pour libérer l'expression des idées. C'est un outil de compensation (pas de remédiation) qui relève des aménagements raisonnables en FWB. Deux points de vigilance issus de la recherche : le sous-usage du matériel par les élèves équipés (l'accompagnement fait la différence), et la baisse de précision de la reconnaissance sur les voix d'enfants — d'où le choix du modèle « Turbo » et le test préalable avec l'élève.",
        references: [
          {
            id: 'hal-01842212',
            citation:
              "Chaufournais, M. & Koquert, A. (2014). L'utilisation des logiciels de compensation dans la prise en charge de l'expression écrite d'adolescents porteurs de troubles spécifiques du langage écrit.",
            content:
              "La dictée vocale — analyse de la parole transcrite en texte numérique — figure parmi les outils de compensation de référence pour l'expression écrite des adolescents porteurs de troubles spécifiques du langage écrit, aux côtés des logiciels de retour vocal.",
          },
          {
            id: 'dumas-05497857',
            citation:
              "Davodeau, C. (2023). Apports et limites de l'outil informatique comme moyen de compensation pour les élèves de 8 à 14 ans présentant un trouble spécifique du langage écrit.",
            content:
              "L'outil informatique reste un bon outil de compensation de la dysgraphie mais pas de la dysorthographie — et la surcharge cognitive peut affecter les capacités attentionnelles des élèves TSLA. D'où l'importance d'expliciter ce que l'outil compense (le geste, pas l'orthographe apprise).",
          },
          {
            id: 'tel-01449610',
            citation:
              "Daspet, V. (2016). Lire et écrire avec des outils informatiques : le tissage d'un projet de compensation pour des adolescents dyslexiques.",
            content:
              "Les élèves qui n'utilisent pas du tout leur matériel de compensation ont majoritairement un logiciel de reconnaissance vocale. Le sous-usage est le premier risque : l'appropriation accompagnée compte plus que l'équipement.",
          },
          {
            id: 'tel-01989866',
            citation:
              "Laurent, M. (2017). Recherche et développement du Logiciel Intelligent de Cartographie Inversée, pour l'aide à la compréhension de texte par un public dyslexique.",
            content:
              "La dictée vocale est suffisamment performante pour être utilisée dans un contexte d'examen scolaire (87 % d'exactitude de reconnaissance des mots prononcés) et permet de gommer les inégalités entre les élèves.",
          },
          {
            id: 'hal-02798545',
            citation:
              "Gelin, L., Daniel, M., Pellegrini, T. & Pinquier, J. (2020). Reconnaissance de phones fondée sur du Transfer Learning pour des enfants apprenants lecteurs en environnement de classe.",
            content:
              "Les différences morphologiques et phonologiques des voix d'enfants sont les principales causes des faibles performances des systèmes de reconnaissance automatique de la parole. Tester l'outil avec l'élève avant d'en faire un outil du quotidien.",
          },
        ],
      },
      howto: {
        steps: [
          {
            title: 'Installer',
            items: [
              "Télécharger l'installateur depuis la page GitHub (bouton Ouvrir) : fichier .exe (Windows) ou .dmg (Mac Apple Silicon).",
              "Windows bloquera l'application non signée : « Conserver quand même », puis « Informations complémentaires » → « Exécuter quand même ».",
              "Sur un parc scolaire géré, demander l'installation au technicien (droits administrateur requis).",
              "Mises à jour : l'application les cherche au lancement puis toutes les 4 heures. Pour ne pas attendre, relancer l'application ou cliquer sur « Rechercher une mise à jour » dans la page À propos (à partir de la version 1.8.3).",
            ],
          },
          {
            title: 'Premier lancement',
            items: [
              "Choisir le mode de nettoyage : Simple (recommandé en classe, aucune dépendance) ou Amélioré (machine personnelle avec Ollama).",
              "Choisir le modèle de transcription : Turbo (574 Mo) conseillé pour un élève — voix jeune, accent et bruit pardonnent moins.",
              "Le téléchargement du modèle se fait une seule fois. Ensuite, plus rien ne transite par internet.",
            ],
          },
          {
            title: 'Dicter',
            items: [
              "Placer le curseur là où le texte doit s'écrire (Word, formulaire, mail...).",
              "Appuyer sur le raccourci, parler, appuyer à nouveau : le texte s'insère (ou maintenir la touche enfoncée si ce mode est activé dans les réglages).",
              "Dicter la ponctuation : « virgule » → , · « point » → . · « point d'interrogation » → ? · « point d'exclamation » → ! · « deux points » → : · « point-virgule » → ; · « à la ligne » → saut de ligne · « nouveau paragraphe » → double saut de ligne · « ouvrez/fermez les guillemets » → « ». Fonctionne même en mode examen, sans IA.",
              "Exemple réel, dicté à voix haute puis inséré dans Word : « La vérité n'est pas toujours simple à trouver, point, à la ligne, je suis certain que nous pouvons encore améliorer l'application, point, nouveau paragraphe, à demain, point. » Résultat : une première phrase, la deuxième phrase sur la ligne suivante, puis une ligne vide avant « À demain. ». « À la ligne » et « nouveau paragraphe » sont pris en compte dans tous les modes (Simple, Amélioré et examen) à partir de la version 1.8.5.",
              "Après chaque dictée, le bouton « Corriger » reste 10 secondes : l'élève relit et garde la main sur son texte.",
              "Enregistrement limité à 5 minutes en continu (coupure automatique) : c'est un outil de dictée courte, pas un enregistreur de réunion. Aucune reconnaissance des différents locuteurs : une seule voix à la fois.",
            ],
          },
          {
            title: 'Préparer le vocabulaire de la classe',
            items: [
              "Onglet Dictionnaire : ajouter les mots techniques et noms propres que la reconnaissance déforme, un par un via le formulaire.",
              "Plus rapide pour une longue liste : préparer le vocabulaire directement dans Excel ou Google Sheets, sans jamais ouvrir VolubilActif au préalable — une ligne par mot (le mot correct, puis ses erreurs de transcription connues séparées par des virgules), enregistré au format CSV, puis « Charger un fichier de vocabulaire » dans l'app.",
              "Autre option : « Enregistrer dans un fichier » depuis VolubilActif et le distribuer aux élèves (mail, clé USB...). Dans tous les cas, charger un fichier fusionne avec le dictionnaire existant, sans jamais rien écraser.",
              "Chaque correction d'élève peut enrichir son dictionnaire en un clic.",
            ],
          },
          {
            title: 'Réglages pour la classe',
            items: [
              "Mode privé : sur un ordinateur partagé, aucune dictée n'est conservée sur la machine.",
              "Mode examen : transcription brute sans passage par un modèle d'IA — l'outil compense le geste d'écriture, pas la rédaction. La ponctuation dictée (« à la ligne », « nouveau paragraphe »…) reste active ; en revanche rien n'est ajouté automatiquement : ni ponctuation, ni retour en arrière (« en fait non »), ni correction d'homophones.",
              "Prénom ou code personnel : utiliser un code (EL07) sur machine partagée.",
            ],
          },
        ],
        tip: "Avant d'en faire un outil du quotidien, tester 15 minutes avec l'élève dans un endroit calme, avec le modèle Turbo et si possible un micro-casque. La dictée expose le texte à voix haute : prévoir un espace adapté (local à part, coin calme), jamais une première fois devant toute la classe.",
      },
    },
  },
  {
    id: 'anonymiseur-fwb',
    audience: 'enseignant',
    name: 'Anonymiseur FWB',
    description: "Protégez les données personnelles de vos élèves avant d'utiliser une IA. Deux versions : navigateur (texte collé, aucune installation) pour les enseignants — application locale complète (PDF, Word, OCR) pour les collaborateurs du Pôle. Traitement 100% local ou dans votre navigateur, aucune donnée transmise.",
    url: '/anonymiseur-fwb.html',
    emoji: '🔒',
    category: 'Protection des données',
    status: 'en-développement',
    devBanner: true,
    color: 'teal',
    section: 'utilitaires',
    guide: {
      scientific: {
        summary:
          "Les documents pédagogiques (diagnostics, PIA, rapports d'observation) contiennent des données personnelles sensibles soumises au RGPD (UE) 2016/679. L'anonymisation préalable à tout traitement par un service IA externe est la mesure de protection la plus robuste : un texte dont on ne peut plus raisonnablement identifier la personne concernée sort du champ d'application du règlement (Considérant 26). Les données pédagogiques méritent d'être traitées avec le même niveau de précaution que les données de santé.",
        references: [
          {
            citation:
              'RGPD (UE) 2016/679, Considérant 26 — Principes relatifs aux données à caractère personnel. Réel, hors corpus RISS (référence légale).',
            content:
              "« Les principes relatifs à la protection des données ne devraient pas s'appliquer aux informations anonymes, c'est-à-dire aux informations ne concernant pas une personne physique identifiée ou identifiable, ni aux données à caractère personnel rendues anonymes de telle manière que la personne concernée ne soit plus identifiable. »",
          },
          {
            id: 'hal-04766842',
            citation:
              'Froidevaux, C., Ganascia, J.-G. & Kirchner, C. (2024). Anonymisation des données : enjeux d\'éthique pour la recherche scientifique. INRIA/CERNA. [RISS : hal-04766842]',
            content:
              "Les données pédagogiques méritent d'être considérées comme des données sensibles au sens du RGPD, à l'instar des données de santé. L'anonymisation préalable à tout traitement externe est la mesure de protection la plus robuste disponible à ce jour. L'article distingue anonymisation (irréversible, hors RGPD) et pseudonymisation (réversible, toujours dans le champ du RGPD) — distinction fondamentale pour les enseignants qui utilisent des outils IA.",
          },
        ],
      },
      howto: {
        steps: [
          {
            title: 'Version navigateur (enseignants)',
            items: [
              "Ouvrir l'Anonymiseur FWB depuis le portail — aucune installation requise.",
              "Choisir le niveau de protection : Niveau 1 (pour IA), Niveau 2 (partage entre collègues), Niveau 3 (documents médicaux).",
              "Copier-coller le texte de votre document Word, email ou rapport d'observation.",
              "Cliquer 'Anonymiser maintenant' — le traitement se fait entièrement dans votre navigateur.",
              "Vérifier le résultat dans l'onglet 'Vérification visuelle' — les remplacements sont surlignés.",
              "Copier ou télécharger le texte anonymisé (TXT ou Markdown) avant de l'utiliser avec une IA.",
            ],
          },
          {
            title: 'Version application locale (collaborateurs du Pôle)',
            items: [
              "Contacter le référent numérique PLAI pour recevoir le fichier d'installation.",
              "Lancer installer.bat — détection automatique de Python, installation des dépendances, création du raccourci bureau.",
              "Utiliser le raccourci 'Anonymiseur FWB' sur le bureau pour lancer l'application.",
              "L'application gère les PDF, les fichiers Word (.docx) et le texte collé avec détection NLP avancée.",
              "Utiliser update.bat pour mettre à jour les dépendances si une nouvelle version est disponible.",
            ],
          },
        ],
        tip: "Vérifiez TOUJOURS le résultat de l'anonymisation avant de coller le texte dans une IA. Certains noms peu courants ou orthographes atypiques peuvent ne pas être détectés — parcourez l'onglet 'Vérification visuelle' et corrigez manuellement si nécessaire. Ne chargez que des documents déjà anonymisés dans Cowork ou tout autre outil PLAI en ligne.",
      },
    },
  },
  {
    id: 'juryactif',
    audience: 'enseignant + élève',
    name: 'JuryActif',
    description: "Simule une défense orale de TFE CESS. Le jury IA lit le document réel de l'élève et pose des questions stratégiques (paternité, compréhension, maîtrise, pièges). Rapport d'accompagnement exportable pour les équipes PAR et d'intégration. 3 modes : A (élève seul), B (enseignant + élève), C (banque de questions pour l'enseignant).",
    url: 'https://jury-actif.vercel.app',
    emoji: '⚖',
    category: 'Évaluation',
    status: 'disponible',
    color: 'green',
    section: 'applications',
    isNew: true,
    guide: {
      scientific: {
        summary:
          "JuryActif repose sur trois constats de la recherche. Premièrement, l'usage de l'IA générative crée une zone d'ombre autour de la paternité des travaux : Zollinger (2024) montre que 55 % des étudiants déclarent utiliser un modèle d'IA au moins occasionnellement, et que 76 % des enseignants estiment que cette utilisation pour les devoirs est problématique. Une défense orale fondée sur le document réel de l'élève reste le test de paternité le plus robuste. Deuxièmement, l'évaluation formative par simulation (questions stratégiques sur le contenu) révèle les lacunes de compréhension mieux qu'un examen écrit — Soubre et al. (2023) montrent que l'évaluation-soutien d'apprentissage met à disposition des ressources visant à améliorer la réussite à travers la gestion de l'erreur et les régulations aux moments-clés. Troisièmement, le rapport d'accompagnement produit par JuryActif est conçu pour les équipes PAR et d'intégration : des signaux factuels (sans jugement moral), des extraits de transcription, et des pistes d'investigation pour l'entretien. L'outil ne se substitue pas au jury officiel — il prépare l'élève et outille l'accompagnant.",
        references: [
          {
            citation:
              "Zollinger, A. (2024). L'utilisation académique d'IA générative : vers une réponse juridique ou éthique? DOI: 10.56240/irafpa.cm.v2n1/zol. [RISS : W4408043741]",
            content:
              "55% des étudiants déclarent utiliser un modèle d'IA générative au moins occasionnellement pour leurs travaux académiques, et 76% des enseignants jugent cette utilisation problématique pour les devoirs. La défense orale fondée sur le document réel reste le test de paternité le plus fiable — c'est exactement le cœur de JuryActif.",
          },
          {
            citation:
              "Soubre, V. et al. (2023). L'évaluation en tant que soutien d'apprentissage. Synergies France n° 17. DOI: 10.5281/zenodo.12506545. [RISS : hal-04621117]",
            content:
              "L'évaluation-soutien d'apprentissage met à disposition des ressources visant à améliorer la réussite : perception des objectifs, gestion de l'erreur, régulations aux moments-clés. Pour l'enseignant, la posture de l'ami-critique — qui encourage un retour réflexif — est la fonction dans laquelle son professionnalisme peut se révéler. JuryActif simule exactement cette posture : des questions qui poussent l'élève à expliciter, défendre, nuancer.",
          },
          {
            citation:
              "Bossoto, A. (2024). Perception de l'utilisation de l'Intelligence Artificielle par les enseignants : cas de ChatGPT. Université Marien Ngouabi. [RISS : hal-05090033]",
            content:
              "L'abus de l'IA expose les étudiants à une forme de dépendance qui compromet le développement de leurs compétences propres. Disposer d'un outil de vérification par la défense orale — ancré dans le document de l'élève et non dans un détecteur de probabilité — est une réponse pédagogique plus robuste que les détecteurs automatiques.",
          },
        ],
      },
      howto: {
        steps: [
          {
            title: 'Mode A — Élève seul (entraînement autonome)',
            items: [
              "L'élève ouvre JuryActif et télécharge son TFE (PDF) ou colle le texte.",
              "Il configure la durée (15, 25 ou 40 min) et l'intensité (standard ou approfondi).",
              "Le jury IA lit le document, génère des questions stratégiques et les pose une à une.",
              "L'élève répond à l'écrit — le temps de réflexion avant réponse est mesuré (signal de maîtrise).",
              "À la fin, un rapport est généré : 4 dimensions (paternité, compréhension, maîtrise, pièges) avec extraits de transcription.",
            ],
          },
          {
            title: 'Mode B — Enseignant + élève (session guidée)',
            items: [
              "L'enseignant configure la session et reste présent via le Panneau Enseignant (panneau latéral discret).",
              "Le panneau affiche le type de question prévu et permet d'injecter une question personnalisée, de passer une question, ou d'annoter une réponse pour le rapport.",
              "L'enseignant peut interrompre, orienter, ou noter ses observations sans que l'élève voit le panneau.",
              "Le rapport final intègre les annotations de l'enseignant — direct au PAR ou à l'équipe d'intégration.",
            ],
          },
          {
            title: 'Mode C — Banque de questions (enseignant seul)',
            items: [
              "L'enseignant télécharge le TFE sans lancer de défense.",
              "JuryActif génère 12 questions stratégiques réparties selon la séquence optimale (compréhension d'abord, pièges au milieu, maîtrise en fin).",
              "L'enseignant peut tout copier en un clic pour préparer une défense orale classique, un jury collégial, ou une grille d'observation.",
            ],
          },
          {
            title: 'Rapport et partage',
            items: [
              "Le rapport affiche les signaux (alerte / partiel / ok) pour les 4 dimensions et des extraits de transcription commentés.",
              "L'enseignant peut éditer les observations globales avant d'enregistrer (split 80/20 : IA propose, enseignant valide).",
              "Un lien de partage anonymisé permet de transmettre le rapport à l'accompagnant PAR ou à l'équipe d'intégration, sans compte requis pour la lecture.",
              "Export PDF disponible pour les dossiers d'accompagnement.",
            ],
          },
        ],
        tip: "Utilisez JuryActif 1 à 2 semaines avant la défense officielle — pas la veille. L'objectif n'est pas la note, c'est d'identifier les angles morts de la préparation : les passages que l'élève a copiés sans les comprendre, les arguments qu'il ne peut pas défendre, les pièges classiques de son sujet. Le rapport est une boussole pour l'accompagnant, pas une sanction.",
      },
    },
  },
  {
    id: 'mathactif',
    audience: 'enseignant',
    name: 'MathActif',
    description:
      "Transforme un document Word de maths (S3–S6 FWB) en version avec Aménagements Universels : police Arial, interlignes élargis, numérotation complète, zones de travail, mise en page respiration. Un seul fichier redistribuable à toute la classe.",
    url: 'https://math-actif.vercel.app/adapter',
    emoji: '📐',
    category: 'Mathématiques',
    status: 'en-développement',
    color: 'blue',
    devBanner: true,
    section: 'applications',
    guide: {
      scientific: {
        summary:
          "MathActif applique automatiquement les aménagements universels (AU) validés pour les élèves présentant une dyscalculie, une dyslexie ou un TDAH : police sans empattement, interlignes élargis, espacement augmenté, zones de travail explicites. Ces adaptations typographiques et structurelles réduisent la charge cognitive extrinsèque et libèrent des ressources pour l'activité mathématique elle-même. Produire un seul document redistribuable à toute la classe concrétise le principe CUA (Conception Universelle de l'Apprentissage) : ce qui bénéficie aux élèves DYS bénéficie à tous.",
        references: [
          {
            id: 'dumas-01302521',
            citation:
              'Klein, V. (2010). Influence de la typographie sur l\'aisance de lecture d\'une population d\'enfants dyslexiques.',
            content:
              "Une police sans empattement (type Arial), un corps augmenté et un interligne élargi réduisent significativement les erreurs de lecture chez les élèves dyslexiques. Ces critères microtypographiques sont directement transposés dans les documents générés par MathActif.",
          },
          {
            id: 'hal-01842446',
            citation:
              "Gisonna, A. & Gras-Crapart, E. (2014). Partenariat entre les orthophonistes et les enseignants du secondaire : vers un aménagement pédagogique réussi.",
            content:
              "Les élèves DYS identifient comme prioritaires l'adaptation des supports (taille, police, couleurs) et la réduction de la quantité d'écriture requise. Les enseignants du secondaire expriment un besoin fort d'outils leur permettant de produire ces adaptations sans surcharge de travail.",
          },
          {
            id: 'W4402615789',
            citation:
              'Rusconi, L. & Gäng-Pacifico, D. (2024). Universal Design for Learning Observation – Measurement Tool.',
            content:
              "La Conception Universelle de l'Apprentissage (CUA) offre un cadre pour améliorer l'accès de l'ensemble des élèves — pas seulement ceux en difficulté. Un document adapté dès sa conception est plus efficace qu'une adaptation individuelle a posteriori.",
          },
          {
            id: 'dumas-04562654',
            citation:
              "Fournier, M. (2024). Les adaptations pédagogiques de l'enseignant pour les élèves ayant des troubles « dys ».",
            content:
              "L'adaptation des supports écrits (police, espacement, quantité d'écriture) est l'une des pratiques les plus fréquemment citées par les enseignants pour accompagner les élèves DYS — et l'une des plus chronophages à produire manuellement.",
          },
        ],
      },
      howto: {
        steps: [
          {
            title: 'Importer le document',
            items: [
              "Connectez-vous → glissez votre fichier Word (.docx) ou image de feuille dans la zone d'import",
              "MathActif extrait le texte et les formules mathématiques (OCR si image)",
              "Vérifiez l'aperçu du texte extrait — corrigez si nécessaire avant de continuer",
            ],
          },
          {
            title: 'Renseigner le contexte',
            items: [
              "Indiquez le chapitre (ex. : intégrales, dérivées, 2e degré, trigonométrie…)",
              "Choisissez le niveau (S3–S6) — ajuste les formules de rappel proposées",
              "Activez « Section Méthode garantie » si le chapitre comporte un template de méthode disponible",
            ],
          },
          {
            title: 'Générer les Aménagements Universels',
            items: [
              "Cliquez « Générer » — l'IA (Claude Haiku) applique les AU : numérotation complète, zones de travail (3 lignes ___), mise en page respiration, [RAPPEL] de formules",
              "Relisez la version générée dans l'aperçu — modifiez si nécessaire (zone éditable)",
              "Le résultat est votre point de départ, pas une version finale automatique",
            ],
          },
          {
            title: 'Exporter',
            items: [
              "Cliquez « Exporter Word » → téléchargement d'un .docx redistribuable",
              "Le document applique : police Arial, corps 13, interligne 1,5, espacement inter-paragraphe, formules Word natif (OMML)",
              "Distribuez ce fichier à toute la classe — un seul document pour tous les profils",
            ],
          },
        ],
        tip: "Commencez par un exercice court pour vérifier la qualité de l'extraction OCR avant de traiter un document complet. La section Méthode garantie (template fixe) évite toute variation de l'IA sur les étapes clés — activez-la systématiquement pour les chapitres couverts.",
      },
    },
  },
  {
    id: 'immersactif',
    audience: 'enseignant',
    name: 'ImmersActif',
    description:
      "Sensibilisation TSA pour équipes éducatives. Trois scènes (sensoriel, consignes implicites, imprévisibilité) en posture « approcher pour ajuster » — jamais « vivre comme ». Micro-débriefings, fiche synthèse 80/20 imprimable.",
    url: 'https://immersactif.vercel.app',
    emoji: '🎚️',
    category: 'TSA',
    status: 'disponible',
    color: 'indigo',
    section: 'sensibilisation',
    isNew: true,
    guide: {
      scientific: {
        summary:
          "ImmersActif refuse la simulation incarnée (« vivre comme un élève TSA ») : les simulations de handicap mal cadrées induisent de la pitié plutôt qu'un changement de pratique. L'app fait plutôt approcher des situations (surcharge sensorielle, implicites de consignes, imprévisibilité) pour faire émerger des ajustements concrets de la pratique enseignante. Chaque scène se conclut par un micro-débriefing distinguant ce que le participant a vécu de ce que vit l'élève, et la fiche synthèse impose la personnalisation avant impression (split 80/20).",
        references: [
          {
            id: 'tel-03795280',
            citation:
              "Schuhl, J. (2020). Réduire la stigmatisation de la maladie mentale : du contact imaginé au contact incarné. Thèse, Psychologie.",
            content:
              "Les actions de sensibilisation par simulation de handicap (surdité, dyslexie, trouble moteur) peuvent accroître le sentiment de pitié plutôt que l'empathie utile. D'où la posture d'ImmersActif : approcher des situations pour ajuster sa pratique, jamais prétendre vivre le trouble.",
          },
          {
            id: 'dumas-03279190',
            citation:
              "Adrian, S. (2021). Dimension psychoaffective des enfants présentant des troubles des apprentissages et effets de la sensibilisation par la simulation en classe en ergothérapie.",
            content:
              "La sensibilisation expérientielle permet aux enseignants de comprendre de l'intérieur une réalité scolaire souvent décrite comme éprouvante — bien au-delà d'un exposé théorique — à condition d'un cadrage éthique strict.",
          },
          {
            id: 'hal-02388518',
            citation:
              "Aubineau, M. (2019). Inclusion scolaire des adolescents présentant une condition du spectre autistique et prise en compte de leur point de vue : un état des lieux.",
            content:
              "La prise en compte du point de vue des élèves TSA eux-mêmes est indispensable pour penser leur inclusion au secondaire. Les cartes de lecture d'ImmersActif sont ancrées dans ce vécu documenté, pas dans des stéréotypes.",
          },
        ],
      },
      howto: {
        steps: [
          {
            title: 'Mode Découverte (une matinée narrative)',
            items: [
              "Choisissez le niveau : fondamental ou secondaire (chaque scène a sa variante).",
              "Les trois scènes s'enchaînent : sensoriel, consignes implicites, imprévisibilité.",
              "La jauge d'énergie ne remonte jamais — c'est le point clé du débriefing.",
              "Après chaque scène : micro-débriefing (ce que vous venez de vivre / ce que vit l'élève / ce que vous pouvez ajuster) avec gestes concrets à cocher.",
            ],
          },
          {
            title: 'Mode Animateur (formation)',
            items: [
              "Accès direct à chaque scène, pour construire votre déroulé de formation.",
              "Le volet social est en lecture seule — jamais simulé, pour éviter la caricature.",
            ],
          },
          {
            title: 'Fiche synthèse 80/20',
            items: [
              "L'app propose une fiche de gestes d'ajustement — l'enseignant reformule avec ses mots.",
              "L'impression est bloquée tant qu'aucun geste n'est personnalisé : pas de fiche générique.",
            ],
          },
        ],
        tip: "En formation d'équipe : mode Découverte projeté collectivement (30 min), puis chacun personnalise sa fiche individuellement. La jauge d'énergie qui ne remonte pas est le meilleur déclencheur de débat sur la fatigue cumulative des élèves TSA.",
      },
    },
  },
  {
    id: 'entiers-relatifs',
    audience: 'enseignant + élève',
    name: 'Entiers Relatifs',
    description:
      "Addition et soustraction d'entiers relatifs sur droite numérique interactive, avec remédiation socratique en cas d'erreur et tableau de bord enseignant en temps réel.",
    url: 'https://entiers-plai.vercel.app',
    emoji: '🌡️',
    category: 'Mathématiques',
    status: 'disponible',
    color: 'blue',
    section: 'applications',
    isNew: true,
    guide: {
      scientific: {
        summary:
          "Entiers Relatifs combine trois appuis validés : la droite numérique comme représentation fondamentale du nombre (y compris négatif), des feedbacks adaptés au type d'erreur plutôt qu'un simple correct/incorrect, et un guidage progressif qui questionne l'élève au lieu de donner la réponse (remédiation socratique). La représentation visuelle est particulièrement indispensable pour les élèves présentant des troubles de la cognition mathématique.",
        references: [
          {
            id: 'hal-05188689',
            citation:
              "Hirsch, M. & Roditi, E. (2023). Quand les neurosciences analysent les apprentissages et en tirent des conséquences pour l'enseignement.",
            content:
              "Le placement des nombres sur la droite numérique est fondamental et déterminant pour leur apprentissage — y compris pour l'extension aux nombres négatifs, où la droite donne un support spatial au signe.",
          },
          {
            id: 'hal-01570674',
            citation:
              "Barrouillet, P. et al. (2007). Dyslexie, dysorthographie, dyscalculie : bilan des données scientifiques. Expertise collective Inserm.",
            content:
              "Le bilan Inserm documente les troubles de l'apprentissage de l'arithmétique et l'importance des supports de représentation du nombre pour les élèves présentant une dyscalculie : la représentation visuelle n'est pas un luxe, c'est un accès.",
          },
          {
            id: 'hal-05361521',
            citation:
              "Fouchet-Isambard, K. & Millon Faure, K. (2025). Élaboration d'une typologie des erreurs en mathématiques pour concevoir des feedbacks adaptatifs.",
            content:
              "Un feedback efficace dans un environnement numérique d'apprentissage se conçoit à partir d'une typologie des erreurs : chaque famille d'erreur appelle une rétroaction différente. C'est le principe de la remédiation socratique d'Entiers Relatifs, qui questionne l'erreur au lieu de la corriger.",
          },
        ],
      },
      howto: {
        steps: [
          {
            title: 'Configurer une activité',
            items: [
              "Connectez-vous → choisissez le type d'opérations (additions, soustractions, mixte) et la plage numérique.",
              "Partagez l'accès aux élèves (URL ou code) — pas de compte élève requis.",
            ],
          },
          {
            title: 'Côté élève',
            items: [
              "L'élève résout l'opération en se déplaçant sur la droite numérique interactive.",
              "En cas d'erreur, la remédiation socratique pose une question ciblée selon le type d'erreur — elle ne donne jamais la réponse.",
            ],
          },
          {
            title: 'Côté enseignant',
            items: [
              "Le tableau de bord temps réel montre la progression et les types d'erreurs de chaque élève.",
              "Repérez les erreurs récurrentes (signe, sens du déplacement, passage par zéro) pour cibler la reprise collective.",
            ],
          },
        ],
        tip: "Commencez par des additions de nombres positifs sur la droite pour installer le geste, puis introduisez les négatifs. Le passage par zéro est l'obstacle le plus fréquent — le tableau de bord vous le montrera.",
      },
    },
  },
  {
    id: 'lireactif',
    audience: 'enseignant + élève',
    name: 'LireActif',
    description:
      "Entraînement à la fluence de lecture par présentation sérielle (RSVP), réglages individualisés par profil élève, testable sans compte en mode découverte. Accès élève par jeton, export PDF des réglages.",
    url: 'https://lire-actif.vercel.app',
    emoji: '👓',
    category: 'Lecture',
    status: 'en-développement',
    color: 'purple',
    section: 'applications',
    devBanner: true,
  },
  {
    id: 'rituactif',
    audience: 'enseignant + élève',
    name: 'RituActif',
    description:
      "Générateur de supports visuels pour ritualiser le quotidien de classe (séquentiels, emplois du temps, grilles TLA / mémo-consigne) et planches de communication alternative où l'élève compose lui-même une courte phrase en pictogrammes, dite par synthèse vocale. Simplification de consigne inspirée du FALC en amont, validation humaine obligatoire de chaque pictogramme. Codes élève anonymes.",
    url: 'https://rituactif.vercel.app',
    emoji: '📋',
    category: 'Ritualisation',
    status: 'disponible',
    color: 'teal',
    section: 'applications',
    guide: {
      scientific: {
        summary:
          "RituActif s'appuie sur quatre piliers validés : la ritualisation par supports visuels (emploi du temps, séquentiels) qui structure le temps et réduit l'anxiété face à l'implicite ; la primauté du canal visuel chez l'élève TSA, qui justifie le pictogramme comme entrée par défaut et le texte comme réglage optionnel ; l'allègement de la mémoire de travail par décomposition d'une consigne complexe en étapes courtes, inspirée des règles FALC ; et le tableau de langage assisté (TLA) comme grille de communication thématique ou mémo-consigne permanent. Un seul moteur d'items validés par l'enseignant alimente les trois rendus (séquentiel, emploi du temps, grille) — jamais de sélection automatique du pictogramme. Un mode expressif complète l'ensemble : l'élève compose lui-même une phrase courte en pictogrammes organisés par catégorie grammaticale (code couleur Fitzgerald), sans correction automatique de la grammaire par l'IA — la littérature CAA situe la progression syntaxique dans la modélisation humaine de l'enseignant, pas dans une réécriture logicielle de l'énoncé de l'élève.",
        references: [
          {
            id: 'dumas-01927713',
            citation: "Barany, M. & Charbonnier, C. (2018). Inclusion d'un élève avec des troubles du spectre autistique. Mémoire, ESPE.",
            content: "La mise en place d'un emploi du temps visuel des différentes activités de la journée permet de ritualiser les activités et de les matérialiser — le principe fondateur du moteur RituActif : une planche = une séquence d'items visuels ordonnée dans le temps.",
          },
          {
            id: 'dumas-01521287',
            citation: "Caroulle, A. (2010). Mise en place et expérimentation d'une méthode d'apprentissage de la lecture spécifiquement adaptée aux enfants avec autisme. Mémoire.",
            content: "L'utilisation préférentielle du canal visuel pour extraire l'information est une caractéristique cognitive communément admise chez l'enfant autiste. RituActif en tire la conséquence directe : le pictogramme est l'entrée par défaut, le texte un réglage optionnel superposable.",
          },
          {
            id: 'dumas-04541014',
            citation: "Denorme, M. (2023). Accompagner des élèves en Unité d'Enseignement Externalisée et présentant des difficultés mnésiques dans l'acquisition de compétences en français. Écrit professionnel CAPPEI.",
            content: "Décomposer une consigne complexe en étapes courtes associées à des pictogrammes allège la mémoire de travail et rend l'activité davantage autonome — la même logique que l'assistant de simplification inspiré du FALC de RituActif, qui découpe une consigne longue en étapes validées une à une par l'enseignant.",
          },
          {
            id: 'tel-04807443',
            citation: "Balssa, F. (2024). Facile à Lire et à Comprendre (FALC) et école inclusive : questionnements et applications des règles FALC en école élémentaire. Thèse, Université de Bordeaux.",
            content: "Le FALC officiel exige une relecture participative par une personne porteuse de déficience intellectuelle. RituActif s'inspire de règles FALC pour découper une consigne en étapes courtes, sans se substituer à une traduction FALC certifiée — d'où le bandeau de réserve affiché à chaque usage.",
          },
          {
            id: 'dumas-05065053',
            citation: "Lopez, L. (2024). Mise en place d'outils de communication alternative et améliorée (CAA) pour enfants non oralisants ou peu oralisants porteurs d'une déficience visuelle. Mémoire d'orthophonie.",
            content: "Les tableaux de langage assisté (TLA) sont des grilles de communication à base de pictogrammes, organisées sur une seule page, destinées à une activité ou un contexte spécifique. C'est exactement le rendu grille de RituActif, utilisable en planche de communication thématique ou en mémo-consigne permanent.",
          },
          {
            id: 'dumas-03696073',
            citation: "Gaufrès Schotté, Y. (2021). Un outil novateur au secours des compétences en langage oral chez des élèves de classe préélémentaire : le tableau de langage assisté (TLA). Mémoire.",
            content: "Justifie le choix des catégories fixes du mode expressif « Je m'exprime » : le code couleur Fitzgerald (catégorisation des mots par fonction grammaticale — personnes, actions, descriptifs, petits mots sociaux, objets/lieux, sentiments) plutôt qu'une taxonomie inventée.",
          },
          {
            id: 'dumas-04390420',
            citation: "Fouré, L. (2023). Influence des Tableaux de Langage Assisté sur les compétences pronominales : étude de cas auprès d'enfants présentant un trouble du spectre autistique. Mémoire d'orthophonie.",
            content: "Les tableaux de langage assisté organisés pour respecter l'ordre naturel de la phrase favorisent le développement syntaxique — pourquoi la bande de phrase du mode expressif concatène dans l'ordre de composition, sans réordonnancement ni correction grammaticale automatique.",
          },
          {
            id: 'hal-04544863',
            citation: "da Silva-Genest, C. & Masson, C. (2024). Langage et communication dans les troubles du spectre de l'autisme.",
            content: "Confirme le motif standard de communication alternative et augmentée (CAA) — grille de pictogrammes par catégorie surmontée d'une bande de phrase — repris tel quel dans le mode expressif de RituActif.",
          },
        ],
      },
      howto: {
        steps: [
          {
            title: 'Créer une planche',
            items: [
              'Connectez-vous → « Nouvelle planche »',
              'Nommez la planche et choisissez le rendu cible : séquentiel court, emploi du temps, ou grille (TLA / mémo-consigne)',
              'Choisissez le rattachement : classe générique (ex. « Retour de récré ») ou élève à code anonyme (ex. « Élève-7 »)',
            ],
          },
          {
            title: 'Simplifier une consigne (optionnel, inspiré du FALC)',
            items: [
              'Collez une consigne longue → cliquez « Simplifier »',
              "L'IA propose un découpage en étapes courtes, une idée par phrase — le résultat reste dans une zone éditable",
              "Validez, corrigez ou réordonnez avant de continuer : rien n'est enregistré sans votre validation",
              'Étape à sauter si vous préférez taper vos étapes directement',
            ],
          },
          {
            title: 'Construire les items',
            items: [
              'Pour chaque étape : tapez le libellé → RituActif propose 3 à 6 pictogrammes ARASAAC',
              'Validez le pictogramme par clic — jamais de sélection automatique',
              "Si aucun picto ne convient : uploadez une image perso ou composez un pictogramme à partir d'éléments ARASAAC (utile pour « souligne », « relie »…)",
              "Renseignez l'horaire si le rendu emploi du temps le nécessite",
              "Réglez l'affichage du texte sous le picto : hérité du réglage global, ou ajusté item par item pour cibler un travail lexical précis",
            ],
          },
          {
            title: 'Générer et utiliser',
            items: [
              'Réordonnez par glisser-déposer (séquentiel/emploi du temps) ou positionnez dans la grille',
              "Exportez en PDF/PNG pour l'impression",
              "À l'écran : cases à cocher de progression (séquentiel/emploi du temps) ou pictos cliquables avec audio, sans notion de progression (grille)",
              'La planche est sauvegardée automatiquement dans votre compte',
            ],
          },
          {
            title: 'Planche de communication (mode expressif « Je m\'exprime »)',
            items: [
              'Depuis le tableau de bord, section « Communication » : entrez un code élève anonyme → une planche vide (6 catégories) est créée',
              "Remplissez chaque catégorie (Personnes, Actions, Descriptifs, Petits mots sociaux, Objets/lieux, Sentiments) avec des pictogrammes ARASAAC ou une image perso, comme pour une planche classique",
              "Cliquez « Vue élève » : un bandeau RGPD s'affiche une seule fois par planche — les phrases composées peuvent contenir des informations sensibles, conservées jusqu'à la fin de l'année scolaire, visibles par vous seul",
              "L'élève touche jusqu'à 4 pictos pour composer une phrase courte : chaque tap est dit à voix haute individuellement",
              "« Dire la phrase » lit la phrase complète et vide la bande — aucune correction grammaticale automatique : la phrase reste exactement celle composée par l'élève (voir ancrage scientifique)",
            ],
          },
        ],
        tip: "Pour le mémo-consigne (rendu grille), construisez une planche une fois en début d'année avec les verbes de consigne récurrents (souligne, entoure, relie, colorie…) et réutilisez-la toute l'année — c'est le principe du TLA appliqué à la compréhension des consignes d'exercice, pas seulement à la communication.",
      },
    },
  },
  {
    id: 'narrateur-dys',
    audience: 'élève',
    name: 'Narration DYS',
    description:
      "Lecture à voix haute de n'importe quel texte (jusqu'à 3 000 caractères) en 8 langues dont le français de Belgique. Pour élèves DYS, allophones ou toute situation où l'audio compense le décodage.",
    url: 'https://narrateur-dys-plai.vercel.app',
    emoji: '🔊',
    category: 'Lecture audio',
    status: 'en-développement',
    color: 'purple',
    section: 'utilitaires',
    devBanner: true,
  },
  {
    id: 'accessactif',
    audience: 'enseignant',
    name: 'AccessActif',
    description:
      "Suivi des aménagements raisonnables par élève : checklists d'AR par enseignant, définitions de référence, tableau de bord d'équipe. Accès enseignant par lien-jeton, codes élèves anonymes.",
    url: 'https://access-actif.vercel.app',
    emoji: '📋',
    category: 'Aménagements raisonnables',
    status: 'en-développement',
    color: 'orange',
    section: 'applications',
    devBanner: true,
  },
  {
    id: 'feedback-adapt',
    audience: 'enseignant + élève',
    name: 'Feed-Back Adapt',
    description:
      "Remédiation mathématique par feedback immédiat : chaque mauvaise réponse porte un type d'erreur et un obstacle pré-encodés (typologie de Brousseau), l'IA formule la rétroaction — le diagnostic reste humain. Items trilingues FR/NL/EN, accès élève par code anonyme.",
    url: 'https://feed-back-adapt.vercel.app',
    emoji: '📈',
    category: 'Remédiation maths',
    status: 'en-développement',
    color: 'blue',
    section: 'applications',
    devBanner: true,
  },
  {
    id: 'dans-la-peau',
    audience: 'enseignant',
    name: 'Dans la peau · PLAI',
    description:
      "Sensibilisation aux Aménagements Universels et Raisonnables : trois épreuves chronométrées (lecture, consignes, calcul) vécues avec et sans aménagement, cinq objections de salle des profs à démonter, un tri AU/AR de 15 situations et une carte d'engagement personnalisée pour tester un AU dès cette semaine.",
    url: 'https://dans-la-peau-plai.vercel.app',
    emoji: '🎭',
    category: 'AU / AR',
    status: 'disponible',
    color: 'orange',
    section: 'sensibilisation',
    isNew: true,
    guide: {
      scientific: {
        summary:
          "L'app distingue deux logiques souvent confondues : l'Aménagement Universel (offert à toute la classe, d'office, sans condition d'accès — logique CUA) et l'Aménagement Raisonnable (réponse à un besoin individuel attesté, encadré par le décret FWB du 7/12/2017). Les trois épreuves vécues montrent que l'aménagement ne fait jamais disparaître le trouble — il change seulement le support. Le tri final est volontairement mélangé et contient des situations pièges (un AU né d'un besoin individuel puis généralisé, un AR formulé au pluriel sans prénom) pour empêcher de répondre juste sans avoir compris le critère réel : la condition d'accès, pas la formulation de surface.",
        references: [
          {
            id: 'dumas-03361167',
            citation:
              "Anné, M. (2021). La conception universelle de l'apprentissage comme pédagogie inclusive dans le cadre de la lecture de consignes.",
            content:
              "La lisibilité d'un support implique une police sans empattement (Arial, Verdana ou Helvetica) en caractères de taille 12 minimum, interligne 1,5 — ces critères facilitent la lecture chez tous les élèves, pas seulement ceux à besoins spécifiques.",
          },
          {
            id: 'dumas-01491336',
            citation:
              "Fauquembergue, P. (2016). Quelles adaptations pédagogiques peut-on mettre en place pour les élèves dyslexiques ?",
            content:
              "Les polycopiés aérés, avec une police adaptée, aident le regard de l'élève dyslexique sans le stigmatiser lorsqu'ils sont distribués à toute la classe.",
          },
          {
            id: 'dumas-03008164',
            citation:
              "Lachgar, J. (2020). Dyslexie : la place de l'orthoptie dans la prise en charge.",
            content:
              "Un déficit des capacités visuo-attentionnelles est une des origines documentées des troubles dyslexiques — ce qui justifie d'agir sur le support visuel (police, espacement) plutôt que sur l'élève.",
          },
          {
            id: 'W4414205903',
            citation:
              "Rusconi, L. (2025). La Conception Universelle de l'Apprentissage (CUA) dans la formation des enseignants. Thèse, Université de Fribourg.",
            content:
              "La formation à la CUA agit sur le Profil de l'Enseignant Inclusif via trois réseaux : représentation, action/expression, engagement — offrir plusieurs moyens d'accès dès la conception du cours, pour tous.",
          },
          {
            id: 'dumas-04903104',
            citation:
              "Bourgeois, C. (2024). École inclusive et TDAH.",
            content:
              "La structuration du temps et des tâches (plan de leçon affiché, étapes cochées) améliore l'engagement comportemental des élèves TDAH — un aménagement de structuration profite à toute la classe.",
          },
          {
            id: 'tel-01735371',
            citation:
              "Puma, S. (2016). Optimisation des apprentissages : modèles et mesures de la charge cognitive. Thèse, Université Toulouse Jean Jaurès.",
            content:
              "La théorie de la charge cognitive montre qu'un exemple résolu avant une série d'exercices réduit la charge extrinsèque et libère des ressources pour l'apprentissage réel.",
          },
          {
            id: 'W4413909670',
            citation:
              "Latini, N., Lampugnani, G., Rusconi, L. & Pasqualotto, A. (2025). Inclusion et Troubles spécifiques des Apprentissages.",
            content:
              "Les enseignants du secondaire II appliquent globalement bien les mesures de compensation, mais regrettent des procédures perçues comme mécaniques et peu ancrées dans l'observation de l'élève — d'où l'intérêt d'un aménagement raisonnable planifié et documenté plutôt qu'attribué à distance.",
          },
        ],
      },
      howto: {
        steps: [
          {
            title: 'Vivez-le (3 épreuves chronométrées)',
            items: [
              "Lire avec des lettres qui bougent, décoder une consigne-mur, calculer sous distraction — chaque épreuve se joue d'abord sans aménagement, puis avec.",
              "Le trouble simulé reste identique dans les deux versions : seul le support change (police, mise en page, structuration).",
              'Épreuve 3 : changement de posture, d\'un trouble de la lecture vers un profil TDAH — pour éviter de réduire "l\'aménagement" à la seule dyslexie.',
            ],
          },
          {
            title: 'La salle des profs (objections)',
            items: [
              "Cinq objections entendues en équipe (\"c'est de la triche\", \"ça nivelle par le bas\"...) à trier : choisissez votre réplique, la recherche RISS arbitre.",
            ],
          },
          {
            title: 'AU ou AR ? (le tri)',
            items: [
              '15 situations de classe mélangées aléatoirement à chaque partie — impossible de répondre juste en alternant sans lire.',
              "Certaines situations sont des pièges volontaires : un aménagement né d'un besoin individuel mais généralisé sans condition (AU), un aménagement conditionné à une attestation mais formulé au pluriel sans prénom (AR).",
            ],
          },
          {
            title: 'Mon premier pas (engagement)',
            items: [
              "Choisissez UN aménagement universel à tester cette semaine, dans votre classe.",
              "Le contexte de classe (minimum 20 caractères, vos mots) est obligatoire avant de générer la carte imprimable — split 80/20.",
            ],
          },
        ],
        tip: "Utilisez 'Vivez-le' en ouverture de réunion d'équipe (8 min), puis enchaînez sur le tri AU/AR en collectif avant de demander à chacun de repartir avec sa propre carte d'engagement — la personnalisation individuelle vient après la compréhension collective.",
      },
    },
  },
  {
    id: 'focusactif',
    audience: 'élève',
    name: 'FocusActif',
    description:
      "Outil utilisé directement par l'élève, en autonomie — pas une séance animée par un adulte. Filtrage par contexte de vie (école, maison, devoirs...), une seule tâche affichée à la fois, décomposition en sous-étapes. Toute action se corrige : renommer, supprimer, annuler un « Fait » accidentel, sans minuteur. Rappels par raccourcis relatifs (+15 min, ce soir, demain matin) ou heure précise. Pictogramme ARASAAC optionnel par tâche, activé ou non par l'élève lui-même. Mode sans compte (données sur l'appareil) ou avec compte (synchronisé entre appareils). Codes anonymes, pas de nom d'élève stocké.",
    url: 'https://focusactif.vercel.app',
    emoji: '🎯',
    category: 'Fonctions exécutives',
    status: 'disponible',
    color: 'indigo',
    section: 'applications',
    isNew: true,
    guide: {
      scientific: {
        summary:
          "FocusActif s'appuie sur la remédiation des fonctions exécutives chez les élèves avec TDAH ou TSA : la littérature valide un protocole informatisé de remédiation cognitive des fonctions exécutives chez l'enfant TDA/H, et des programmes structurés de type CRT/RECOS/RC2S pour la flexibilité, la planification et l'organisation en autisme. FocusActif transpose ce principe — un support numérique qui réduit la charge cognitive en ne montrant qu'une seule tâche à la fois, filtrée par contexte — dans un outil d'usage quotidien plutôt qu'un protocole de séance. Le pictogramme optionnel par tâche s'inscrit dans la même logique que l'emploi du temps visuel structuré (approche TEACCH) : un support visuel que l'élève active lui-même, jamais imposé. Complémentaire à PlanBot (jeu de remédiation en séance clinique) : FocusActif couvre l'auto-organisation au quotidien, pas l'entraînement structuré. Aucune étude propre n'a validé cet outil spécifique ; les références ci-dessous valident le terrain (bénéfice d'un support numérique structurant pour des fonctions exécutives déficitaires, et d'un support visuel optionnel), pas l'application elle-même.",
        references: [
          {
            id: 'dumas-01302572',
            citation:
              "Minary, K. (2010). Remédiation cognitive des fonctions exécutives chez l'enfant avec TDA/H : étude contrôlée d'un protocole informatisé. Mémoire d'orthophonie, Université Victor Segalen - Bordeaux 2.",
            content:
              "Étude contrôlée d'un protocole informatisé de remédiation cognitive des fonctions exécutives chez l'enfant TDA/H — précédent direct pour un outil numérique visant les mêmes fonctions (planification, inhibition, organisation) chez ce public. Le protocole utilise aussi le renforcement positif immédiat pour soutenir la motivation — logique reprise par la bannière d'annulation d'un « Fait » sans pression temporelle.",
          },
          {
            id: 'hal-04457967',
            citation:
              "Grandgeorge, M. & Hausberger, M. (2022). Éthologie animale et humaine. Apports de l'éthologie dans la compréhension des TSA. Bulletin scientifique de l'Arapi, 49, 17-25.",
            content:
              "Mentionne les programmes structurés CRT/RECOS/RC2S de remédiation cognitive et psychosociale (flexibilité, planification, organisation, interactions sociales) déployés en autisme — le terrain que FocusActif vise à outiller au quotidien, pas en séance de remédiation dédiée.",
          },
          {
            id: 'dumas-02393649',
            citation:
              "Boudara, J. M. (2019). Prise en charge buccodentaire de l'enfant atteint d'autisme : les différents moyens de communication. Mémoire, Sciences du Vivant.",
            content:
              "Décrit l'emploi du temps visuel structuré (approche TEACCH) dont l'objectif explicite est l'usage autonome par l'enfant — même logique que la tâche unique affichée et le pictogramme optionnel de FocusActif : un support visuel que l'élève s'approprie, pas une consigne imposée par un adulte.",
          },
        ],
      },
      howto: {
        steps: [
          {
            title: 'Premier lancement',
            items: [
              "Choisissez « Continuer sans compte » (données sur cet appareil uniquement) ou « Créer un compte / Se connecter » (synchronisé entre appareils)",
              "Une checklist de mise en route (2 étapes) guide les tout premiers pas, puis disparaît définitivement une fois la première tâche créée",
            ],
          },
          {
            title: 'Créer un contexte',
            items: [
              "Nommez un domaine de vie (ex. « Devoirs », « Maison », « École ») — chaque contexte regroupe ses propres tâches",
              "Un contexte mal nommé se corrige à tout moment : « Gérer mes contextes » permet de renommer ou supprimer (avec confirmation explicite)",
            ],
          },
          {
            title: 'Capturer, décomposer, corriger',
            items: [
              "Ajoutez une tâche par texte ou dictée vocale (micro affiché seulement si le navigateur le supporte)",
              "Décomposez une tâche large en sous-étapes courtes — une seule étape s'affiche à la fois, la tâche complète redevient visible une fois toutes les sous-étapes terminées",
              "Chaque tâche ou sous-étape reste modifiable (« Modifier cette tâche ») — une erreur de saisie n'est jamais définitive",
              "Un « Fait » cliqué par erreur s'annule via une bannière qui reste affichée sans minuteur, tant que l'élève n'a pas enchaîné une autre action",
            ],
          },
          {
            title: 'Une seule tâche à la fois',
            items: [
              "Le tableau de bord n'affiche jamais qu'une tâche ou sous-étape — jamais de liste complète — pour réduire la charge cognitive au moment de l'action",
              'Marquez « Fait » pour passer à la tâche suivante du contexte',
            ],
          },
          {
            title: 'Rappels et pictogrammes (optionnels)',
            items: [
              "Un rappel se programme par raccourci relatif (+15 min, ce soir, demain matin) ou par heure précise — vibration uniquement, jamais de son",
              "Depuis « Mes contextes », l'élève peut activer les pictogrammes ARASAAC : une fois activés, chaque tâche propose une recherche de pictogramme à afficher à côté du titre — désactivé par défaut, à activer seulement si ça aide",
            ],
          },
        ],
        tip: "Proposez le mode sans compte à un élève qui veut essayer seul. Le mode compte n'apporte que la synchronisation entre appareils — aucune fonctionnalité de configuration à distance par un enseignant n'existe à ce jour dans l'application.",
      },
    },
  },
  {
    id: 'hubactif',
    audience: 'enseignant + élève',
    name: 'HubActif',
    description: "Un seul endroit pour assigner des tâches issues de plusieurs apps PLAI et voir où en est chaque élève. L'élève retrouve ses tâches avec son code ou un QR code, sans compte. Aucun score : le suivi juxtapose les indicateurs de chaque app.",
    url: 'https://hubactif-plai.vercel.app',
    emoji: '🗂️',
    category: 'Assignation et suivi',
    status: 'en-développement',
    devBanner: true,
    color: 'teal',
    section: 'applications',
    browserNote: "Première version : les apps PLAI sont branchées une à une. LexiActif l'est déjà ; Dictée interactive et FlashPLAI suivront. Vous pouvez déjà créer vos classes et vos codes élèves.",
    guide: {
      scientific: {
        summary:
          "HubActif est un outil de gestion et de suivi : il ne propose aucune activité d'apprentissage et ne revendique aucun effet pédagogique propre. Aucune référence scientifique n'est donc mobilisée ici. Ses choix de conception sont d'ordre éthique et pratique : aucun nom d'élève enregistré (codes anonymes), aucun score global ni classement, indicateurs affichés tels que chaque app les fournit, et décision toujours laissée à l'enseignant, qui annote ses propres observations. Ce que l'outil ne dit pas : ce que l'élève a compris. Cela reste à observer en classe.",
        references: [],
      },
      howto: {
        steps: [
          {
            title: 'Créer votre classe',
            items: [
              "Ouvrez « Espace enseignant », créez un compte avec votre adresse professionnelle, puis connectez-vous",
              "Créez une classe : HubActif génère un code de classe à donner à vos élèves",
              "Ajoutez les élèves : générez des codes anonymes, ou collez les codes que vos élèves utilisent déjà dans d'autres apps PLAI",
              "HubActif n'enregistre aucun nom : imprimez la liste des codes et écrivez les prénoms à la main, sur papier",
            ],
          },
          {
            title: 'Assigner une tâche',
            items: [
              "Dans une app PLAI branchée (pour l'instant LexiActif : panneau de partage d'une liste), cliquez sur « Assigner via HubActif » : la page Assigner s'ouvre avec le titre et le lien déjà remplis",
              "Choisissez la classe entière ou seulement certains élèves (différenciation), une échéance facultative et un domaine (ex. Orthographe)",
              "Le domaine regroupe, dans la fiche de l'élève, des tâches venues d'apps différentes : c'est votre intention pédagogique",
            ],
          },
          {
            title: "Donner accès aux élèves",
            items: [
              "Imprimez la feuille de l'assignation : un QR code et un lien court personnels par élève",
              "Ou communiquez le code de classe et le code personnel : l'élève les saisit sur la page d'accueil de HubActif et retrouve toutes ses tâches",
              "Le QR code de la classe préremplit le code de classe : l'élève n'a plus qu'à taper son code personnel",
              "Un code perdu se remplace depuis la liste des élèves ; un lien perdu se remplace depuis la fiche de l'élève",
            ],
          },
          {
            title: 'Suivre',
            items: [
              "La grille classe × tâches montre qui n'a pas commencé, qui est en cours, qui a terminé et qui est en retard",
              "La fiche d'un élève regroupe ses tâches par domaine, avec les indicateurs de chaque app tels quels (durée, essais, résultats) et un lien vers le détail dans l'app",
              "Aucun score global n'est calculé : c'est votre lecture qui compte. Ajoutez vos notes (sans nom d'élève), visibles par vous seul",
            ],
          },
          {
            title: "En fin d'année",
            items: [
              "Dès le 15 juillet, un bandeau propose la remise à zéro de chaque classe (codes, assignations, suivis et notes supprimés ; la classe et son code restent)",
              "Sans action de votre part, les classes non remises à zéro sont supprimées automatiquement à partir du 15 août",
              "Un élève qui change de classe en cours d'année se retire sans perdre son historique et peut être réactivé",
            ],
          },
        ],
        tip: "Gardez sur papier la correspondance code et prénom, avec votre cahier de classe : c'est le seul endroit où elle existe. HubActif ne peut pas la retrouver pour vous. Côté élève, deux gestes suffisent : scanner le QR code de sa feuille ou saisir deux codes, sans mot de passe ni adresse e-mail.",
      },
    },
  },
  {
    id: 'gameactif',
    audience: 'enseignant + élève',
    name: 'GameActif',
    description:
      "Choisissez le niveau, la matière et 1 à 3 attendus du programme FWB, tapez vos propres éléments, et obtenez des jeux sur écran (trier, associer, remettre en ordre, comparer, mémo, QCM, placer dans une scène) avec, en regard de chacun, un jeu de classe sans écran : matériel listé, déroulement calme, cartes à imprimer et lien avec le programme. Des jeux d'arcade peuvent aussi être générés dans votre propre outil d'IA à partir d'un texte à coller, à relire avant de les proposer aux élèves. Une activité s'exporte en fichier pour la partager avec un collègue. Mathématiques de la 1re à la 6e primaire pour l'instant. Brouillon de travail : les phrases de lien avec le programme sont à compléter hors de l'exemple fourni.",
    url: 'https://gameactif.jfb4plai.com',
    emoji: '🎲',
    category: 'Mathématiques',
    status: 'en-développement',
    devBanner: true,
    color: 'blue',
    section: 'applications',
    browserNote:
      "Essayée sur ordinateur (Chrome). Pas encore testée sur tablette, à l'impression ni avec des élèves : essayez-la avant de l'utiliser en classe. Rien n'est enregistré en ligne : tout reste dans votre navigateur, ce qui veut dire qu'un autre appareil ne retrouve pas votre saisie sans le fichier exporté.",
  },
  {
    id: 'dicteeaccessible',
    audience: 'enseignant + élève',
    name: 'DictéeAccessible',
    description: "Dictées de mots et de phrases sur tablette ou ordinateur : l'élève place des lettres ou des mots au lieu d'écrire à la main, une voix belge lit la dictée, et chaque réponse est enregistrée mot par mot. Pour l'élève dont l'écriture manuscrite est lente ou fatigante, et pour les dictées en classe sans surveillance individuelle. L'IA propose des phrases, vous les relisez et les validez une par une.",
    url: 'https://dicteeaccessible.vercel.app',
    emoji: '✏️',
    category: 'Orthographe',
    status: 'en-développement',
    devBanner: true,
    color: 'purple',
    section: 'applications',
    browserNote: "Essayée sur ordinateur (Chrome). Pas encore testée sur tablette : essayez-la sur la tablette de l'élève avant la première dictée réelle. Mode d'emploi pas à pas : https://dicteeaccessible.vercel.app/mode-emploi.html",
    guide: {
      scientific: {
        summary:
          "DictéeAccessible est un outil de compensation : il retire l'obstacle du geste manuscrit (lenteur, lisibilité) pour que l'élève montre ce qu'il sait de l'orthographe. Deux sources du corpus RISS vont dans ce sens sans valider l'outil lui-même : un travail sur l'outil informatique comme compensation pour des élèves de 8 à 14 ans avec un trouble spécifique du langage écrit, et une étude sur l'écriture au clavier et l'orthographe de ces élèves. Le choix des tuiles de lettres et de mots (au lieu d'un clavier) est un choix de conception de PLAI : il n'est pas démontré par ces sources. Aucune étude n'a mesuré l'effet de cette application sur les apprentissages. L'autodictée en autonomie n'a pas été retrouvée dans le corpus RISS. Les résultats sont une information pour l'enseignant(e), jamais une note : c'est son interprétation qui compte.",
        references: [
          {
            id: 'dumas-05497857',
            citation:
              "Davodeau, C. (2023). Apports et limites de l'outil informatique comme moyen de compensation pour les élèves de 8 à 14 ans (CM1-3e) présentant un trouble spécifique du langage écrit.",
            content:
              "Chez des enfants avec un trouble spécifique du langage écrit, l'ordinateur permet de remédier au défaut de lisibilité de la production manuscrite et de réduire la lenteur d'écriture. Le travail examine aussi les limites de cet outil.",
          },
          {
            id: 'hal-04759778',
            citation:
              "Broc, L., & Caillet, M. (2024). Est-ce qu'écrire sur un clavier aide les élèves présentant un Trouble Spécifique d'Apprentissage du Langage Écrit à améliorer leur orthographe ? DOI 10.61989/epzt0p92.",
            content:
              "L'étude interroge l'intérêt du clavier pour l'orthographe de ces élèves. Elle avance que l'écriture manuscrite serait plus économique pour l'attention visuelle, car le clavier impose des allers-retours entre clavier et écran, coûteux pour le dactylographe débutant. Dans DictéeAccessible, l'élève touche des tuiles plutôt que de taper au clavier (choix de conception PLAI).",
          },
        ],
      },
      howto: {
        steps: [
          {
            title: 'Préparer',
            items: [
              "Ouvrez « Espace enseignant(e) », puis « Créer un compte » avec votre adresse professionnelle",
              "Dans « Mes élèves », créez des codes anonymes (E1, E2…) et indiquez la classe (par exemple P3) : l'application ne connaît aucun prénom",
              "Notez sur papier, chez vous, quel code correspond à quel élève : c'est le seul endroit où cette correspondance existe",
            ],
          },
          {
            title: 'Créer la dictée',
            items: [
              "« Créer une dictée » : choisissez le contenu (des mots, des mots et des phrases, ou des phrases seulement), le titre, le niveau (P1 à P6) et collez vos mots (40 au maximum)",
              "Choisissez le type : « Préparation en autonomie » (la bonne orthographe reste disponible) ou « Dictée en classe » (résultats enregistrés, sans aide)",
              "Choisissez la voix : Adrien (voix belge), Jean-François ou la voix de l'appareil. Les nombres sont lus à la belge (septante, nonante, quatre-vingts)",
              "Cochez les élèves, ou « Toute la classe » : chaque élève recevra un lien et un QR code personnels",
            ],
          },
          {
            title: 'Ajouter des phrases avec l\'IA (facultatif)',
            items: [
              "L'IA propose des phrases à partir de vos mots, de la règle travaillée et du contexte de votre classe : plus ce contexte est précis, plus les phrases vous ressemblent",
              "Rien n'est publié sans votre accord : modifiez les phrases, vérifiez les mots parasites, puis cochez « Je valide cette phrase » pour chacune",
              "Ne mettez jamais un prénom d'élève dans ces champs : le texte est envoyé à un service d'IA",
            ],
          },
          {
            title: "Donner accès aux élèves",
            items: [
              "Donnez à chaque élève son lien ou son QR code, ou le code de la dictée (6 caractères) et son code personnel à saisir dans « Espace élève »",
              "L'élève écoute, puis place les lettres (ou les mots) dans l'ordre et touche « Valider ». En dictée en classe, une phrase n'est essayée qu'une fois et l'élève ne voit pas si elle était juste",
            ],
          },
          {
            title: 'Lire les résultats',
            items: [
              "« Voir les résultats » : une ligne par élève (« n sur N réussis du premier coup · m à revoir »), puis le détail mot par mot avec ce que l'élève a écrit au premier essai",
              "Ces chiffres sont une information, pas une note. Ajoutez votre commentaire : vous seul(e) interprétez",
              "Pastilles : vert = réussi du premier coup ; orange = en cours ou repris ; rouge = non maîtrisé au dernier tour",
            ],
          },
          {
            title: "Inviter l'ergothérapeute ou un parent",
            items: [
              "Dans « Mes élèves », « Inviter une personne à suivre un élève » : un lien secret pour un seul élève, en lecture seule, sans compte, avec une date de fin",
              "L'application n'envoie rien : vous copiez le lien ou ouvrez un e-mail prérempli, sans prénom ni code d'élève dans le message",
              "« Retirer l'accès » coupe le lien immédiatement. Vérifiez d'abord l'accord des parents : l'application ne le vérifie pas",
            ],
          },
        ],
        tip: "Essayez d'abord la dictée vous-même, sur la tablette que l'élève utilisera, avant de la donner : toucher, son, lien ou QR code. Le mode d'emploi pas à pas est ici : https://dicteeaccessible.vercel.app/mode-emploi.html",
      },
    },
  },
  {
    id: 'imagactif',
    audience: 'enseignant',
    name: 'ImagActif',
    description: "Créer une image pour un support de classe à partir d'une description structurée (sujet, style, palette, cadrage, lumière), seule ou en série de 12 images au même style depuis une liste de sujets. Chaque image garde son JSON : on le copie, on en tire une variante, une retouche ou un modèle dont certains champs sont verrouillés. Images supprimées après 30 jours, JSON conservé. Essai de 3 jours, puis clé personnelle BFL.",
    url: 'https://imagactif.jfb4plai.com',
    emoji: '🖼️',
    category: "Création d'images",
    status: 'en-développement',
    devBanner: true,
    color: 'orange',
    section: 'applications',
    browserNote: "Une même description donne une image proche, pas identique (en série, le style est commun mais la composition varie), et le texte dans l'image n'est pas fiable. Relisez chaque image avant de l'utiliser en classe.",
    guide: {
      scientific: {
        summary:
          "ImagActif est un outil de production d'images : il ne propose aucune activité d'apprentissage et ne revendique aucun effet pédagogique propre. Aucune référence scientifique n'est donc mobilisée ici. Ses choix de conception sont d'ordre éthique et pratique : aucune donnée d'élève (la description part chez BFL, société allemande, point d'accès européen ; BFL indique pouvoir réutiliser les contenus pour améliorer ses modèles sauf demande d'exclusion), images supprimées après 30 jours, clé personnelle chiffrée, export et suppression des données à tout moment. Ce que l'outil ne fait pas bien : il n'écrit pas de texte fiable dans les images, une même description ne redonne pas la même image, et une variante peut changer plus que prévu. La relecture de chaque image par l'enseignant est indispensable.",
        references: [],
      },
      howto: {
        steps: [
          {
            title: 'Créer une image',
            items: [
              "Créez un compte (ou connectez-vous avec votre compte PLAI), confirmez votre e-mail et acceptez les règles à la première connexion",
              "Dans « Créer », décrivez le sujet (obligatoire) puis, si vous le souhaitez, le style, la palette, le cadrage et la lumière : une aide sous chaque champ explique son effet",
              "Gardez « pas de texte dans l'image » dans « À éviter », cliquez sur « Créer l'image » et patientez 10 à 40 secondes",
              "Relisez l'image avant tout usage : l'IA peut se tromper. N'écrivez jamais le nom d'un élève dans la description",
            ],
          },
          {
            title: 'Créer une série d\'images',
            items: [
              "Réglez d'abord le style dans le formulaire, puis ouvrez « Série d'images » et listez un sujet par ligne (12 au maximum) ; vous pouvez coller des cellules depuis Excel ou LibreOffice",
              "Chaque image compte dans votre quota d'essai : si le quota ne suffit pas, la série s'arrête, et « Créer les images restantes » reprend plus tard sans recréer les images déjà faites",
              "Le style est commun mais la composition peut varier d'une image à l'autre : relisez chaque image, et n'écrivez aucun nom d'élève dans les sujets",
            ],
          },
          {
            title: 'Réutiliser une image',
            items: [
              "« Faire une variante » préremplit le formulaire avec la description de l'image : changez ce que vous voulez et relancez",
              "« Retoucher cette image » renvoie l'image existante à BFL avec une consigne de changement : le reste devrait rester identique, sans garantie ; à éviter sur une image contenant des données d'élève",
              "« Enregistrer comme modèle » garde la description ; dans « Modèles », verrouillez les champs qui ne doivent pas changer (le style, par exemple)",
              "« Copier le JSON » place la description dans votre presse-papiers pour la réutiliser ailleurs ; « Charger ce JSON » fait l'opération inverse",
            ],
          },
          {
            title: 'Durée de conservation et clé',
            items: [
              "Une image est supprimée automatiquement 30 jours après sa création : le compte à rebours passe en orange à 5 jours, et « Télécharger » permet de la garder",
              "Le JSON reste dans l'historique un an au maximum après sa création (alerte 30 jours avant) : « Refaire une image » repart de la même description (l'image sera proche, pas identique)",
              "Après l'essai de 3 jours, ajoutez votre clé BFL dans « Mes données » : elle est chiffrée et supprimable à tout moment",
            ],
          },
        ],
        tip: "Plus votre description est concrète (objets, couleurs, cadrage), moins le résultat est générique. C'est votre vocabulaire et votre relecture qui donnent à l'image sa singularité.",
      },
    },
  },
  {
    id: 'cahieractif',
    audience: 'enseignant + élève',
    name: 'CahierActif',
    description:
      "Annoter à l'écran une fiche PDF ou une photo de feuille comme sur un cahier : écrire, dessiner, poser une opération en colonnes, tracer avec une règle, une équerre, un rapporteur ou un compas simulés, agrandir avec une loupe, lire ligne par ligne avec un cache-ligne. Pour l'élève dont le geste écrit ou graphique est difficile. Un cours « Exemple » contient un document déjà annoté, où chaque annotation est précédée de la commande utilisée. L'outil compense le geste : il ne corrige rien et ne calcule rien. Sans compte, tout reste sur l'appareil. S'installe sur tablette ou ordinateur.",
    url: 'https://cahieractif.vercel.app',
    emoji: '📓',
    category: 'Annotation de fiches',
    status: 'en-développement',
    isNew: true,
    devBanner: true,
    color: 'teal',
    section: 'applications',
    browserNote:
      "Essayée à la souris dans un navigateur sur ordinateur (instruments et rotation à deux doigts avec des gestes simulés). Pas encore essayée sur une vraie tablette avec un stylet, ni par un élève : essayez-la sur l'appareil de l'élève avant de la proposer. Mode d'emploi : https://cahieractif.vercel.app/mode-emploi.html",
    guide: {
      scientific: {
        summary:
          "CahierActif est un outil de compensation du geste : il retire l'obstacle de l'écriture et du tracé à la main (lenteur, précision, instruments) pour que l'élève montre ce qu'il comprend. Les sources du corpus RISS ci-dessous vont dans ce sens sans valider l'outil lui-même. Un travail d'expertise collective sur le trouble développemental de la coordination (dyspraxie) recommande de développer et d'évaluer des outils de compensation en milieu scolaire, pour l'écriture manuscrite mais aussi pour d'autres domaines dont la géométrie. Deux travaux invitent à la prudence : des outils numériques sont attribués aux élèves sans qu'on sache s'ils répondent à leurs besoins, et l'idée partagée que le numérique compense le handicap se heurte à la difficulté des enseignants à le déployer en classe. Aucune étude n'a mesuré l'effet de CahierActif. Ses choix de conception (colonne d'outils à emplacements fixes, outil actif très visible, instruments de géométrie simulés, lissage du trait et aimantation à la grille en option) sont ceux de PLAI : ils n'ont pas été validés par une source du corpus RISS. Ce que l'outil ne fait pas : il ne corrige pas, ne calcule pas, ne reconnaît pas l'écriture à la main, ne lit pas le document à voix haute et ne lit pas le texte d'une photo ou d'un PDF scanné. Tout reste dans le navigateur de l'appareil : aucun document n'est envoyé à un serveur.",
        references: [
          {
            id: 'hal-02408788',
            citation:
              "Albaret, J.-M., Arnaud, C., Assaiante, C., Gonzalez-Monge, S., Huron, C., Jolly, C., Kaiser, M.-L., Liotard, P., Mazeau, M., Tallet, J., Vaivre-Douret, L. & Woollven, M. (2019). Trouble développemental de la coordination ou dyspraxie. Expertise collective Inserm.",
            content:
              "Le groupe d'experts recommande de développer et d'évaluer des méthodes et outils de compensation en milieu scolaire pour compenser les difficultés d'écriture manuscrite, mais aussi celles induites par le trouble dans d'autres domaines (lecture, géométrie, etc.). CahierActif se place dans cette famille d'outils ; il n'a pas été évalué.",
          },
          {
            id: 'dumas-01804552',
            citation:
              "Foucras Lewandowski, C. (2017). Travail multi-professionnel et aménagements pédagogiques : l'accompagnement des enfants dyspraxiques. Mémoire.",
            content:
              "Pour la majorité des enfants dyspraxiques, des moyens de compensation ont été attribués : plutôt humains au primaire, plutôt matériels (ordinateur, scanner, logiciels spécifiques) dans le secondaire. Le travail pose la question de leur adaptation réelle aux besoins de l'élève : d'où l'essai de l'outil avec l'élève avant de le proposer.",
          },
          {
            id: 'tel-03887749',
            citation:
              "Booms, A. (2022). Les pratiques enseignantes auprès d'un élève présentant des troubles de l'acquisition des coordinations et équipé de matériel pédagogique adapté. Thèse.",
            content:
              "La thèse part d'un décalage entre l'idée partagée, notamment chez les enseignants, qu'un outil numérique pallie le handicap des élèves présentant des troubles de l'acquisition des coordinations, et les difficultés de déploiement de ces outils. Un outil numérique ne suffit pas : l'accompagnement et l'appropriation par l'enseignant comptent.",
          },
        ],
      },
      howto: {
        steps: [
          {
            title: 'Installer l\'application',
            items: [
              "Sans rien installer, l'application fonctionne dans le navigateur (adresse : cahieractif.vercel.app). L'installer ajoute une icône et ouvre l'application dans sa propre fenêtre. Ouvrez d'abord l'adresse une fois avec une connexion internet",
              "Windows, ou Mac avec Chrome ou Edge : cliquez sur l'icône « Installer » à droite de la barre d'adresse, ou ouvrez le menu du navigateur et choisissez « Installer CahierActif » (Chrome) ou « Installer ce site en tant qu'application » (Edge). Mac avec Safari (macOS Sonoma ou plus récent) : menu « Fichier », puis « Ajouter au Dock »",
              "Chromebook : même démarche dans Chrome, l'icône se trouve ensuite dans le lanceur d'applications. Sur un Chromebook géré par l'établissement, l'administrateur peut avoir bloqué l'installation",
              "Tablette Android (Chrome) : menu du navigateur, puis « Installer l'application » ou « Ajouter à l'écran d'accueil »",
              "iPad (Safari) : touchez Partager, puis « Sur l'écran d'accueil », puis Ajouter, et ouvrez ensuite l'application par son icône. Sans cette installation, l'iPad peut effacer les documents après quelques jours sans utilisation",
              "Ces étapes décrivent l'usage habituel des navigateurs : elles n'ont pas été essayées sur chaque appareil et les libellés changent selon la version. Le pas à pas est dans le mode d'emploi : https://cahieractif.vercel.app/mode-emploi.html#installation",
            ],
          },
          {
            title: 'Préparer',
            items: [
              "Envoyez la fiche en PDF à l'élève (Teams, Smartschool, mail) : il l'ouvre avec « Ouvrir un PDF ». Une feuille papier se photographie : une photo devient une page",
              "Au premier lancement, six cours (Français, Mathématiques, Sciences, Histoire, Géographie, Langues) et un cours « Exemple » (en jaune pâle) sont créés, chacun avec sa couleur. « Exemple » contient un document annoté : devant chaque annotation, la commande utilisée est écrite en bleu. Vous pouvez supprimer les cours et le document : ils ne reviennent pas",
              "Dans « Réglages », choisissez le niveau (P1-P2, P3-P6 ou secondaire), l'appareil (tablette avec stylet ou doigt) et le côté de la colonne d'outils (à droite pour un élève gaucher)",
            ],
          },
          {
            title: 'Ce que l\'élève peut faire',
            items: [
              "Sur la première page, toucher un cours affiche d'abord ses documents. Chaque document a un bouton « Ouvrir », et aussi « Renommer », « Ranger dans » (choisir un cours) et « Supprimer ». La couleur du cours colore son cartouche et le bord gauche de ses documents ; elle aide à le reconnaître, son nom reste toujours écrit. Elle se change avec « Renommer » sur le cours",
              "Écrire au stylo (3 épaisseurs, 6 couleurs), au clavier avec « Texte », gommer, surligner, annuler",
              "Poser une opération en colonnes avec un pavé numérique : l'application ne calcule rien. La page grossit pendant la saisie puis revient à sa taille",
              "À partir de P3 : règle, équerre, rapporteur et compas. Un trait commencé près d'un bord de l'instrument reste droit et sa longueur s'affiche. La loupe agrandit ce qu'elle recouvre ; le cache-ligne ne laisse voir que 1 à 3 lignes",
              "Exporter en PDF pour rendre le travail, ou en fichier .cahier pour le reprendre sur un autre appareil",
            ],
          },
          {
            title: 'Régler et verrouiller',
            items: [
              "Lissage du trait (aucun, léger, fort) et aimantation à la grille (quadrillé, Seyes, pointé) sont désactivés par défaut : essayez-les avec l'élève et gardez ce qui l'aide",
              "Le mode verrouillé protège les réglages et la suppression des documents par un code à 4 chiffres. Il évite les erreurs et les jeux ; il ne protège pas contre quelqu'un qui efface les données du site",
            ],
          },
        ],
        tip: "Essayez l'application vous-même sur la tablette de l'élève avant de la proposer : stylet, doigt, rotation des instruments. Le mode d'emploi pas à pas est ici : https://cahieractif.vercel.app/mode-emploi.html",
      },
    },
  },
];

export default apps;
