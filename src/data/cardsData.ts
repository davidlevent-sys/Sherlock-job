export interface Question {
  id: string;
  text: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface CardItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  badge: string;
  themeColor: string; // e.g. "emerald", "amber", "rose", "sky", "indigo", "violet", "purple"
  pinColor: string; // e.g. red, blue, etc.
  iconName: string;
  frontTitle: string;
  description: string;
  keyStats: { label: string; value: string }[];
  details: string[];
  objectifs: string[];
  quiz: Question[];
  xPercent: number;
  yPercent: number;
}

export const connections = [
  { from: "metierscope", to: "reseau" },
  { from: "metierscope", to: "emploistore" },
  { from: "metierscope", to: "bonneboite" }, // diagonal top-left to center
  { from: "reseau", to: "evenements" },
  { from: "reseau", to: "bonneboite" },
  { from: "evenements", to: "immersion" },
  { from: "evenements", to: "bonneboite" }, // diagonal top-right to center
  { from: "emploistore", to: "bonneboite" },
  { from: "emploistore", to: "candidaturespontanee" },
  { from: "bonneboite", to: "immersion" },
  { from: "bonneboite", to: "marchetravail" },
  { from: "immersion", to: "filtresats" },
  { from: "candidaturespontanee", to: "marchetravail" },
  { from: "marchetravail", to: "filtresats" },
];

export const cardsData: CardItem[] = [
  {
    id: "candidaturespontanee",
    title: "CANDIDATURE SPONTANÉE",
    subtitle: "CONSEIL CANDIDATURE",
    category: "Candidature",
    badge: "Stratégie",
    themeColor: "teal",
    pinColor: "#14b8a6", // Teal
    iconName: "Award",
    frontTitle: "CANDIDATURE SPONTANÉE : Provoquez la chance",
    description: "Pourquoi attendre qu'on vous propose un poste ? Prenez les devants et proposez vos services de manière percutante.",
    keyStats: [
      { label: "Cible idéale", value: "Opérationnels" },
      { label: "Temps relance", value: "7-10 Jours" },
      { label: "Impact mémoriel", value: "Très élevé" }
    ],
    objectifs: [
      "Éviter la concurrence massive des réponses aux offres classiques.",
      "Montrer un esprit d'initiative, de l'audace et un intérêt sincère.",
      "Se faire archiver dans le vivier de l'entreprise pour des besoins futurs."
    ],
    details: [
      "Le ciblage direct : Envoyer sa candidature au manager de l'équipe visée (ex: Directeur Marketing) plutôt qu'à l'adresse 'recrutement@' générale.",
      "La proposition de valeur : Expliquer concrètement ce que l'on peut apporter à l'entreprise d'après ses projets en cours ou difficultés du secteur.",
      "La relance téléphonique : Étape décisive après une semaine pour s'assurer de la réception et solliciter un court échange."
    ],
    xPercent: 16,
    yPercent: 18,
    quiz: [
      {
        id: "cs-q1",
        text: "Pourquoi la candidature spontanée est-elle un excellent moyen de devancer la concurrence ?",
        options: [
          "Parce qu'elle arrive en dehors de toute offre publiée et fait face à une concurrence quasi nulle",
          "Parce que les lettres spontanées sont traitées en priorité absolue par la loi",
          "Parce que cela prouve que vous n'avez pas besoin d'argent"
        ],
        correctIndex: 0,
        explanation: "Contrairement à une offre d'emploi qui reçoit instantanément des centaines de réponses standardisées, une lettre spontanée ciblée arrive seule et attire toute l'attention."
      },
      {
        id: "cs-q2",
        text: "Quelle est la meilleure approche pour rédiger une candidature spontanée convaincante ?",
        options: [
          "Envoyer une lettre très générale montrant qu'on est prêt à accepter n'importe quel travail",
          "Personnaliser l'envoi en démontrant une connaissance de l'entreprise et en proposant des solutions concrètes",
          "Joindre uniquement sa photo sans aucune explication de motivation"
        ],
        correctIndex: 1,
        explanation: "Une bonne candidature spontanée doit répondre à la question : 'Pourquoi moi, dans votre entreprise, et pour faire quoi ?' Elle doit être sur mesure."
      },
      {
        id: "cs-q3",
        text: "Quel est le délai idéal recommandé pour relancer le destinataire après l'envoi ?",
        options: [
          "Dès le lendemain pour montrer son impatience",
          "7 à 10 jours après l'envoi, pour lui laisser le temps de lire tout en restant réactif",
          "Trois semaines plus tard, pour ne pas passer pour un harceleur"
        ],
        correctIndex: 1,
        explanation: "Un délai d'une semaine environ (7 à 10 jours) est la norme de courtoisie professionnelle idéale pour relancer de façon constructive par téléphone ou email."
      },
      {
        id: "cs-q4",
        text: "Quel est le destinataire le plus pertinent à cibler pour maximiser l'impact d'une candidature spontanée ?",
        options: [
          "Le responsable opérationnel du service visé (ex: Chef de projet, Directeur technique)",
          "Le standard d'accueil général de l'entreprise",
          "La boîte mail générique de contact client ou de support technique"
        ],
        correctIndex: 0,
        explanation: "S'adresser directement au manager opérationnel (qui a le pouvoir de recruter ou de créer un besoin) est infiniment plus efficace qu'envoyer à un email générique."
      },
      {
        id: "cs-q5",
        text: "Comment valoriser au mieux ses compétences dans le corps d'un email de candidature spontanée ?",
        options: [
          "En listant chronologiquement toutes ses expériences depuis l'école primaire",
          "En rédigeant un paragraphe d'accroche centré sur les besoins présumés ou projets récents de l'entreprise",
          "En exigeant un rendez-vous immédiat et un contrat à durée indéterminée"
        ],
        correctIndex: 1,
        explanation: "Une bonne accroche doit montrer que vous comprenez l'entreprise. En connectant vos compétences à un projet ou à un enjeu de l'entreprise, vous suscitez immédiatement de l'intérêt."
      }
    ]
  },
  {
    id: "bonneboite",
    title: "LA BONNE BOITE",
    subtitle: "CANDIDATURE SPONTANÉE",
    category: "Ciblage Intelligent",
    badge: "Big Data",
    themeColor: "rose",
    pinColor: "#f43f5e", // Rose
    iconName: "Target",
    frontTitle: "LA BONNE BOITE : Vos cibles prioritaires",
    description: "Ne perdez plus votre temps à envoyer des candidatures au hasard. Visez les entreprises au potentiel d'embauche scientifiquement prouvé.",
    keyStats: [
      { label: "Méthode", value: "Prédictive" },
      { label: "Bassin d'emploi", value: "Localisé" },
      { label: "Taux de retour", value: "Multiplié x4" }
    ],
    objectifs: [
      "Identifier les entreprises qui vont probablement recruter d'ici 6 mois.",
      "Obtenir des coordonnées et fiches de contact d'établissements ciblés.",
      "Rendre la candidature spontanée ultra-efficace en évitant les envois inutiles."
    ],
    details: [
      "Algorithme prédictif : Analyse les données historiques de déclarations préalables à l'embauche (DPAE) de toutes les entreprises françaises.",
      "Zéro fausse annonce : L'outil ne liste pas d'offres d'emploi, mais des adresses d'entreprises qui ont un fort besoin de main-d'œuvre latent.",
      "Candidature éclairée : Accompagne le candidat en suggérant les meilleurs moments et arguments pour aborder ces entreprises."
    ],
    xPercent: 50,
    yPercent: 51,
    quiz: [
      {
        id: "bb-q1",
        text: "Comment fonctionne l'outil 'La Bonne Boite' ?",
        options: [
          "Il collecte les offres d'emploi déjà publiées sur d'autres sites web",
          "Il utilise un algorithme prédictif basé sur l'historique réel d'embauches de l'entreprise",
          "Il permet aux patrons d'acheter des listes de CV à bas coût"
        ],
        correctIndex: 1,
        explanation: "La Bonne Boite n'est pas un site de petites annonces. Elle utilise la data publique pour prédire quelles entreprises vont recruter prochainement pour un métier donné."
      },
      {
        id: "bb-q2",
        text: "À quelle démarche la plateforme La Bonne Boite est-elle particulièrement adaptée ?",
        options: [
          "À la candidature spontanée ciblée",
          "À l'inscription aux examens universitaires",
          "À la recherche de stages de troisième"
        ],
        correctIndex: 0,
        explanation: "En fournissant des cibles d'entreprises avec un fort potentiel d'embauche dans les 6 mois, elle permet de concevoir des candidatures spontanées hautement stratégiques."
      },
      {
        id: "bb-q3",
        text: "Quel est l'avantage de contacter une entreprise listée sur La Bonne Boite ?",
        options: [
          "Elle est obligée de vous recevoir en entretien",
          "Elle a des besoins probables mais n'a souvent pas encore publié d'annonce (marché caché)",
          "Le salaire y est automatiquement deux fois plus élevé"
        ],
        correctIndex: 1,
        explanation: "Contacter ces entreprises permet d'arriver au bon moment, juste avant qu'elles ne fassent l'effort de publier une annonce officielle et de crouler sous les candidatures."
      },
      {
        id: "bb-q4",
        text: "Qu'est-ce que l'indicateur d'embauche de 'La Bonne Boite' ?",
        options: [
          "Une note mesurant la probabilité de recrutement par l'entreprise d'ici 6 mois",
          "Une garantie écrite que l'entreprise signera un CDI",
          "L'indice de satisfaction des clients de l'entreprise"
        ],
        correctIndex: 0,
        explanation: "L'algorithme de La Bonne Boite attribue une probabilité forte d'embauche basée sur le comportement de recrutement régulier et récent de l'entreprise."
      },
      {
        id: "bb-q5",
        text: "Pourquoi La Bonne Boite ne propose-t-elle pas d'offres d'emploi classiques ?",
        options: [
          "Parce qu'elle se concentre sur le marché caché pour vous éviter la concurrence des offres saturées",
          "Parce que les employeurs ont oublié de les publier",
          "Parce que le site n'est pas encore terminé"
        ],
        correctIndex: 0,
        explanation: "Le but de La Bonne Boite est de vous faire anticiper les besoins. En vous focalisant sur des entreprises à fort potentiel avant qu'elles ne publient d'offres, vous êtes souvent le seul candidat."
      }
    ]
  },
  {
    id: "immersion",
    title: "L'IMMERSION PRO",
    subtitle: "DÉCOUVRIR UN MÉTIER",
    category: "Immersion",
    badge: "Sécurité",
    themeColor: "violet",
    pinColor: "#8b5cf6", // Violet
    iconName: "Shield",
    frontTitle: "L'IMMERSION PROFESSIONNELLE (PMSMP)",
    description: "Le stage d'observation et de pratique pour tester un métier en conditions réelles sans rompre son parcours.",
    keyStats: [
      { label: "Durée Max", value: "30 Jours" },
      { label: "Frais Entreprise", value: "0 €" },
      { label: "Statut social", value: "Préservé" }
    ],
    objectifs: [
      "Valider la réalité d'un métier avant d'entamer une formation coûteuse.",
      "Faire ses preuves auprès d'un employeur dans le cadre d'un recrutement.",
      "Découvrir la culture d'une entreprise et son fonctionnement interne."
    ],
    details: [
      "Dispositif PMSMP : Période de Mise en Situation en Milieu Professionnel. Entièrement sécurisé par l'État.",
      "Convention tripartite : Signée obligatoirement par le candidat, l'entreprise d'accueil et le prescripteur (France Travail, Cap Emploi).",
      "Protection accident : Couverture responsabilité civile et accident du travail maintenue par l'organisme prescripteur."
    ],
    xPercent: 84,
    yPercent: 51,
    quiz: [
      {
        id: "imm-q1",
        text: "Qui peut bénéficier d'une immersion professionnelle ?",
        options: [
          "Uniquement les cadres en activité ayant plus de 10 ans d'ancienneté",
          "Toute personne faisant l'objet d'un accompagnement social ou professionnel (demandeurs d'emploi, salariés en reconversion, jeunes, etc.)",
          "Seulement les étudiants de moins de 18 ans pendant leurs vacances scolaires"
        ],
        correctIndex: 1,
        explanation: "La PMSMP est accessible à un large public : demandeurs d'emploi (indemnisés ou non), personnes en reconversion, bénéficiaires du RSA, ou personnes en situation de handicap accompagnées."
      },
      {
        id: "imm-q2",
        text: "Quel est le statut financier du bénéficiaire pendant une PMSMP ?",
        options: [
          "L'entreprise doit l'embaucher au SMIC dès le premier jour",
          "Le bénéficiaire conserve ses allocations (chômage, RSA, etc.) sans coût pour l'entreprise",
          "Toutes ses aides sociales sont suspendues pendant la durée du stage"
        ],
        correctIndex: 1,
        explanation: "C'est un dispositif gagnant-gagnant : le stagiaire maintient ses allocations de chômage ou aides habituelles, et l'entreprise n'a aucune charge de salaire à verser."
      },
      {
        id: "imm-q3",
        text: "Quelle est la durée maximale d'une convention d'immersion professionnelle ?",
        options: [
          "Une demi-journée d'observation uniquement",
          "Un mois maximum (de date à date) par convention",
          "Six mois renouvelables indéfiniment"
        ],
        correctIndex: 1,
        explanation: "Une PMSMP peut durer de 1 jour à 1 mois maximum. Elle est idéale pour tester rapidement et efficacement une voie professionnelle."
      },
      {
        id: "imm-q4",
        text: "Qui doit signer la convention d'immersion professionnelle avant qu'elle ne commence ?",
        options: [
          "Le candidat, l'entreprise d'accueil et le conseiller prescripteur (France Travail, Cap Emploi)",
          "Uniquement le candidat et son banquier",
          "L'entreprise d'accueil et le ministère du Travail exclusivement"
        ],
        correctIndex: 0,
        explanation: "La convention PMSMP est un document tripartite juridiquement contraignant. Elle doit impérativement être signée par les trois parties (stagiaire, entreprise, conseiller) avant le premier jour de stage."
      },
      {
        id: "imm-q5",
        text: "Dans quelle situation l'immersion professionnelle est-elle particulièrement recommandée ?",
        options: [
          "Pour travailler gratuitement pendant un an chez un employeur",
          "Pour valider un projet de reconversion ou sécuriser un recrutement en levant les doutes de l'employeur",
          "Pour remplacer un salarié malade ou en congé maternité"
        ],
        correctIndex: 1,
        explanation: "La PMSMP est un outil de réassurance. Elle est idéale pour valider concrètement une reconversion en conditions réelles ou pour lever les hésitations d'un employeur potentiel avant de signer un contrat."
      }
    ]
  },
  {
    id: "reseau",
    title: "LE RÉSEAU",
    subtitle: "RECHERCHE D'EMPLOI",
    category: "Réseautage",
    badge: "Méthodologie",
    themeColor: "sky",
    pinColor: "#0ea5e9", // Sky Blue
    iconName: "Users",
    frontTitle: "LE RÉSEAU : Accéder au Marché Caché",
    description: "Le réseau professionnel n'est pas réservé qu'aux cadres. C'est l'outil numéro un pour débloquer les offres de l'ombre.",
    keyStats: [
      { label: "Part du Marché Caché", value: "~ 80%" },
      { label: "Actions clés", value: "6 Éléments" },
      { label: "Taux de réussite", value: "Excellent" }
    ],
    objectifs: [
      "Identifier son réseau existant (famille, anciens collègues, commerçants).",
      "Solliciter des entretiens d'information (et non des demandes d'emploi directes).",
      "Entretenir des relations régulières fondées sur l'échange et l'entraide."
    ],
    details: [
      "Les 6 actions clés : 1. Cartographier ses contacts, 2. Préparer son pitch de 2 min, 3. Mener des entretiens d'info, 4. Demander des recommandations, 5. Soigner sa présence digitale, 6. Relancer régulièrement.",
      "L'entretien d'information : Rencontrer un professionnel pour lui poser des questions sur son quotidien. Cela désamorce la pression et incite au conseil.",
      "Le principe de réciprocité : Un bon réseauteur rend service, partage des articles ou félicite ses contacts avant de solliciter de l'aide."
    ],
    xPercent: 50,
    yPercent: 18,
    quiz: [
      {
        id: "res-q1",
        text: "Quel pourcentage des recrutements s'effectue dans le 'marché caché' sans offre publiée ?",
        options: [
          "Moins de 20%",
          "Environ 50%",
          "Presque 80%"
        ],
        correctIndex: 2,
        explanation: "Presque 80% des embauches se font via le marché caché (réseau, candidatures spontanées, cooptation) sans jamais faire l'objet d'une annonce publique."
      },
      {
        id: "res-q2",
        text: "Qu'est-ce qu'un 'entretien d'information' dans une démarche réseau ?",
        options: [
          "Un entretien officiel de recrutement avec un contrat à la clé",
          "Une discussion avec un professionnel pour découvrir son métier et obtenir des conseils",
          "Un interrogatoire pour dénoncer des fraudes en entreprise"
        ],
        correctIndex: 1,
        explanation: "L'entretien d'information consiste à rencontrer un professionnel pour parler de son métier et de son secteur. C'est le meilleur moyen de se faire connaître sans la barrière de la candidature classique."
      },
      {
        id: "res-q3",
        text: "Laquelle de ces attitudes caractérise un bon réseauteur sur le long terme ?",
        options: [
          "Contacter les gens uniquement quand on a besoin d'un travail tout de suite",
          "Entretenir la relation en donnant des nouvelles, en remerciant et en partageant des infos utiles",
          "Ajouter 5000 personnes au hasard sur les réseaux et ne jamais leur écrire"
        ],
        correctIndex: 1,
        explanation: "Le réseau repose sur la confiance et la réciprocité. Donner des nouvelles régulières et remercier pour les conseils reçus pérennise la relation."
      },
      {
        id: "res-q4",
        text: "Quelle est l'erreur la plus fréquente commise par les débutants en réseautage ?",
        options: [
          "Rappeler trop souvent ses contacts pour prendre des nouvelles",
          "Demander directement un emploi lors du premier contact au lieu de solliciter des conseils",
          "Remercier chaleureusement par email après un rendez-vous"
        ],
        correctIndex: 1,
        explanation: "Demander directement un travail met le contact mal à l'aise car il n'a généralement pas de poste sous la main. Demander un conseil ou des informations ouvre la porte à une conversation sereine."
      },
      {
        id: "res-q5",
        text: "Qu'est-ce que la notion de 'liens faibles' théorisée en sociologie du travail ?",
        options: [
          "Des contacts éloignés (connaissances, ex-collègues) qui ont souvent accès à des opportunités différentes des nôtres",
          "Des amis très proches sur qui on ne peut pas vraiment compter",
          "Des liaisons internet de mauvaise qualité qui coupent en visio"
        ],
        correctIndex: 0,
        explanation: "Les liens faibles (nos connaissances éloignées) sont des passerelles vers d'autres cercles sociaux. Ils sont statistiquement plus efficaces pour trouver un emploi que nos amis proches (liens forts) qui partagent déjà les mêmes informations que nous."
      }
    ]
  },
  {
    id: "evenements",
    title: "MES ÉVÉNEMENTS EMPLOI",
    subtitle: "SITE INTERNET",
    category: "Rencontres Directes",
    badge: "Action",
    themeColor: "amber",
    pinColor: "#f59e0b", // Amber
    iconName: "Calendar",
    frontTitle: "MES ÉVÉNEMENTS EMPLOI : Brisez la glace",
    description: "La plateforme officielle pour trouver et participer à des salons de recrutement, job-datings et forums professionnels.",
    keyStats: [
      { label: "Événements / an", value: "10 000+" },
      { label: "Format Virtuel", value: "Disponible" },
      { label: "Filtre CV", value: "Évité" }
    ],
    objectifs: [
      "Rencontrer des recruteurs en face-à-face pour convaincre par sa personnalité.",
      "Participer à des ateliers thématiques de coaching et de préparation.",
      "Accéder à des opportunités locales exclusives présentées par les employeurs."
    ],
    details: [
      "Job Dating : Entretiens rapides de 10 à 15 minutes pour convaincre à l'oral, sans élimination automatique sur dossier.",
      "Salons en ligne : Plateformes virtuelles permettant de visiter des stands d'entreprises et d'échanger par chat ou visio sans se déplacer.",
      "Inscription simplifiée : Synchronisation directe avec son espace candidat pour réserver ses créneaux d'entretien."
    ],
    xPercent: 84,
    yPercent: 18,
    quiz: [
      {
        id: "eve-q1",
        text: "Quel est l'atout principal des événements de type 'Job Dating' ?",
        options: [
          "Ils durent 3 heures par candidat pour approfondir le profil",
          "Ils permettent d'échanger en direct avec un recruteur sans le filtre préalable du CV",
          "Ils se déroulent obligatoirement dans un restaurant"
        ],
        correctIndex: 1,
        explanation: "Le Job Dating court-circuite le tri postal des CV : vous avez 10 minutes d'échange direct pour valoriser votre motivation, votre savoir-être et vos compétences clés."
      },
      {
        id: "eve-q2",
        text: "Comment peut-on participer aux salons virtuels proposés sur la plateforme ?",
        options: [
          "En envoyant une cassette vidéo par voie postale",
          "Depuis son ordinateur ou smartphone, en visitant des stands virtuels et en discutant par chat/visio",
          "Il faut obligatoirement se rendre dans l'agence locale la plus proche"
        ],
        correctIndex: 1,
        explanation: "Les salons virtuels sont 100% numériques. Ils permettent de postuler en ligne et d'avoir des entretiens par visioconférence ou messagerie instantanée de chez soi."
      },
      {
        id: "eve-q3",
        text: "Que doit-on faire en priorité pour maximiser son efficacité lors d'un forum de l'emploi ?",
        options: [
          "Arriver à l'improviste sans connaître les entreprises présentes",
          "Cibler les entreprises participantes à l'avance et adapter son pitch à leurs besoins",
          "Demander uniquement des goodies et stylos gratuits sur chaque stand"
        ],
        correctIndex: 1,
        explanation: "Préparer sa visite en repérant les recruteurs cibles et en adaptant sa présentation à leurs activités augmente considérablement l'impact de la rencontre."
      },
      {
        id: "eve-q4",
        text: "Quelle est la durée idéale d'une présentation orale (le 'pitch') lors d'un premier contact sur un salon ?",
        options: [
          "Moins de 2 minutes pour capter l'attention sans monopoliser la parole",
          "Au moins 15 minutes détaillant toute sa vie depuis l'enfance",
          "Il ne faut rien dire et laisser le recruteur deviner"
        ],
        correctIndex: 0,
        explanation: "Le pitch d'accroche sur un salon doit être percutant, synthétique et durer entre 1 et 2 minutes. Il présente qui vous êtes, ce que vous savez faire et ce que vous recherchez."
      },
      {
        id: "eve-q5",
        text: "Quelle est l'action indispensable à mener immédiatement après la fin d'un forum de l'emploi ?",
        options: [
          "Attendre passivement que les recruteurs vous rappellent d'eux-mêmes",
          "Envoyer un e-mail de remerciement personnalisé sous 24 à 48 heures aux recruteurs rencontrés",
          "Déchirer les cartes de visite récoltées pour ne pas s'encombrer"
        ],
        correctIndex: 1,
        explanation: "Envoyer un e-mail sous 48 heures pour remercier de l'échange et réaffirmer votre intérêt montre votre professionnalisme et permet de vous détacher des autres candidats."
      }
    ]
  },
  {
    id: "emploistore",
    title: "L'EMPLOI STORE",
    subtitle: "SERVICES NUMÉRIQUES",
    category: "Services en Ligne",
    badge: "Numérique",
    themeColor: "indigo",
    pinColor: "#6366f1", // Indigo
    iconName: "Laptop",
    frontTitle: "L'EMPLOI STORE : La boîte à outils complète",
    description: "Un portail de services publics digitaux regroupant des centaines d'applications, quiz, MOOCs et simulateurs innovants.",
    keyStats: [
      { label: "Outils référencés", value: "300+" },
      { label: "Thématiques", value: "6 Axes" },
      { label: "Coût d'accès", value: "Gratuit" }
    ],
    objectifs: [
      "Trouver des MOOCs certifiants pour monter en compétences chez soi.",
      "S'entraîner aux entretiens d'embauche via des simulateurs virtuels réalistes.",
      "Accéder à des outils de détection d'intérêts professionnels et d'orientation."
    ],
    details: [
      "Les 6 univers : Choisir un métier, Préparer sa candidature, Trouver un emploi, Se former, Créer une entreprise, S'ouvrir à l'international.",
      "Réalité Virtuelle / Serious Games : Des simulations immersives de situations de travail ou de dialogues de recrutement.",
      "Applications partenaires : Centralisation des meilleurs outils privés validés et labellisés par le service public."
    ],
    xPercent: 16,
    yPercent: 51,
    quiz: [
      {
        id: "es-q1",
        text: "Combien d'univers thématiques organisent la navigation sur l'Emploi Store ?",
        options: [
          "3 univers",
          "6 univers",
          "12 univers"
        ],
        correctIndex: 1,
        explanation: "L'Emploi Store est divisé en 6 univers clés : Choisir son métier, Préparer sa candidature, Trouver un emploi, Se former, Créer une entreprise, et S'ouvrir à l'international."
      },
      {
        id: "es-q2",
        text: "Quel outil de préparation innovant peut-on trouver sur l'Emploi Store ?",
        options: [
          "Un générateur automatique de faux diplômes",
          "Des simulateurs d'entretien en réalité virtuelle ou via des serious games interactifs",
          "Un système pour que l'IA passe l'entretien à votre place"
        ],
        correctIndex: 1,
        explanation: "Le site propose des simulateurs d'entretien très performants qui permettent de s'entraîner à haute voix ou de faire des choix de réponse scénarisés face à un recruteur virtuel."
      },
      {
        id: "es-q3",
        text: "Qui peut accéder et utiliser les outils de l'Emploi Store ?",
        options: [
          "Uniquement les personnes inscrites comme demandeurs d'emploi",
          "Tout le monde gratuitement (candidats, salariés en reconversion, étudiants, curieux)",
          "Seules les personnes disposant d'un abonnement premium payant"
        ],
        correctIndex: 1,
        explanation: "L'Emploi Store est une plateforme publique entièrement gratuite et accessible à tous, sans obligation d'inscription préalable chez France Travail."
      },
      {
        id: "es-q4",
        text: "Quel type de formation certifiante et gratuite peut-on suivre grâce à l'Emploi Store ?",
        options: [
          "Des cours privés en présentiel dispensés par de grandes écoles",
          "Des MOOCs et formations en ligne interactives sur le numérique, l'anglais ou la gestion de projet",
          "Des cours du soir de magie et prestidigitation"
        ],
        correctIndex: 1,
        explanation: "L'Emploi Store recense de nombreux MOOCs et formations en ligne gratuits permettant de monter en compétences à son rythme et d'obtenir des badges ou certifications valorisables."
      },
      {
        id: "es-q5",
        text: "Comment l'Emploi Store peut-il aider un candidat à tester ses soft skills (compétences comportementales) ?",
        options: [
          "Grâce à des mini-jeux et des questionnaires d'auto-évaluation comportementale validés scientifiquement",
          "En lui faisant passer un examen médical complet",
          "Par un système de notation publique des profils par d'autres candidats"
        ],
        correctIndex: 0,
        explanation: "La plateforme propose des serious games et quiz interactifs permettant d'identifier et de mettre en valeur ses compétences comportementales (travail en équipe, adaptabilité, résolution de problèmes)."
      }
    ]
  },
  {
    id: "metierscope",
    title: "MÉTIER SCOPE",
    subtitle: "SITE INTERNET",
    category: "Découvrir les Métiers",
    badge: "Exploration",
    themeColor: "emerald",
    pinColor: "#10b981", // Emerald
    iconName: "Search",
    frontTitle: "MÉTIER SCOPE : Explorez le marché local",
    description: "Une plateforme interactive pour analyser la santé et les opportunités d'un métier dans votre région avant d'entamer vos démarches.",
    keyStats: [
      { label: "Données Métiers", value: "800+" },
      { label: "Mises à jour", value: "Mensuelles" },
      { label: "Indicateur Local", value: "Par Région" }
    ],
    objectifs: [
      "Visualiser en un coup d'œil les besoins en recrutement d'un secteur.",
      "Accéder à des statistiques fiables sur les salaires moyens et médians.",
      "Identifier les compétences techniques et soft skills les plus recherchées."
    ],
    details: [
      "Vidéos métiers : Témoignages réels de professionnels partageant leur quotidien, difficultés et passions.",
      "Fiches de synthèse : Résumé des conditions de travail, horaires types et voies d'accès principales.",
      "Météo de l'emploi : Un baromètre visuel indiquant si le métier est en tension (forte demande) ou saturé."
    ],
    xPercent: 16,
    yPercent: 84,
    quiz: [
      {
        id: "ms-q1",
        text: "Quelle est l'utilité principale de la plateforme Métier Scope ?",
        options: [
          "Rédiger son CV et sa lettre de motivation automatiquement",
          "Découvrir des fiches métiers, vidéos réelles et des statistiques du marché local",
          "Négocier directement son contrat de travail en ligne"
        ],
        correctIndex: 1,
        explanation: "Métier Scope est conçu pour explorer les métiers de manière réaliste à travers des vidéos témoignages, des grilles de salaire et des indicateurs régionaux de recrutement."
      },
      {
        id: "ms-q2",
        text: "Qu'indique le baromètre de la 'Météo de l'emploi' sur Métier Scope ?",
        options: [
          "Le climat météorologique moyen du lieu de travail",
          "Le niveau de tension du recrutement (si le métier recrute beaucoup ou non)",
          "L'humeur générale des managers du secteur"
        ],
        correctIndex: 1,
        explanation: "La météo de l'emploi sert à visualiser immédiatement si un métier recrute activement (beau fixe) ou s'il y a peu d'opportunités (nuageux/pluvieux)."
      },
      {
        id: "ms-q3",
        text: "Pourquoi est-il crucial de consulter Métier Scope lors d'une reconversion ?",
        options: [
          "Pour s'assurer que le métier visé offre des débouchés réels dans son bassin d'emploi",
          "Pour obtenir un diplôme officiel d'État sans étudier",
          "Pour réserver un rendez-vous obligatoire avec un recruteur"
        ],
        correctIndex: 0,
        explanation: "Consulter Métier Scope permet de valider la viabilité économique de son projet de reconversion en s'assurant de l'existence d'opportunités d'embauche locales."
      },
      {
        id: "ms-q4",
        text: "Qu'est-ce que l'indicateur de tension d'un métier proposé sur Métier Scope ?",
        options: [
          "Un ratio indiquant si les recruteurs ont des difficultés à embaucher pour ce poste",
          "La pression psychologique moyenne ressentie par les salariés",
          "Le nombre de grèves enregistrées dans ce secteur"
        ],
        correctIndex: 0,
        explanation: "Un métier en tension signifie que l'offre de candidats est inférieure à la demande des entreprises. C'est une information majeure car cela indique des chances de recrutement très élevées."
      },
      {
        id: "ms-q5",
        text: "Comment Métier Scope présente-t-il les réalités du quotidien d'un travail ?",
        options: [
          "À travers des vidéos de témoignages réels et sans filtre de professionnels sur le terrain",
          "Uniquement par des fiches de lois et des textes juridiques",
          "Via un jeu vidéo d'aventure fantastique"
        ],
        correctIndex: 0,
        explanation: "Métier Scope utilise le format vidéo immersif pour que vous puissiez voir les vrais gestes professionnels, les avantages et les contraintes du quotidien décrits directement par ceux qui l'exercent."
      }
    ]
  },
  {
    id: "marchetravail",
    title: "NOTRE MARCHÉ LOCAL",
    subtitle: "ATELIER PRATIQUE",
    category: "Accompagnement",
    badge: "Collectif",
    themeColor: "orange",
    pinColor: "#f97316", // Orange
    iconName: "Map",
    frontTitle: "ATELIER : Comprendre mon marché du travail",
    description: "Un atelier physique ou virtuel collaboratif pour décoder la dynamique économique de votre secteur géographique.",
    keyStats: [
      { label: "Durée de l'atelier", value: "3 Heures" },
      { label: "Animation", value: "Conseiller" },
      { label: "Format", value: "Groupe" }
    ],
    objectifs: [
      "Identifier les secteurs économiques dynamiques autour de son domicile.",
      "Repérer les grands recruteurs et les bassins d'activités en expansion.",
      "Ajuster sa stratégie de recherche selon la réalité du terrain."
    ],
    details: [
      "Données internes exclusives : Accès à des chiffres précis de projets de recrutement locaux (enquête BMO - Besoins en Main-d'œuvre).",
      "Échanges de pratiques : Partage de conseils, d'idées et de réseaux entre les participants du même secteur.",
      "Plan d'action individuel : Rédaction d'une feuille de route concrète d'entreprises locales à cibler prioritairement."
    ],
    xPercent: 50,
    yPercent: 84,
    quiz: [
      {
        id: "mt-q1",
        text: "Quelle est la durée moyenne d'un atelier pratique 'Comprendre mon marché du travail' ?",
        options: [
          "1 heure de conférence magistrale",
          "3 heures d'échanges et d'exercices pratiques",
          "Une journée de 8 heures de formation intensive"
        ],
        correctIndex: 1,
        explanation: "L'atelier dure 3 heures pour laisser le temps de comprendre les outils de cartographie locale et de poser ses questions à un animateur professionnel."
      },
      {
        id: "mt-q2",
        text: "Qu'est-ce que l'enquête 'BMO' étudiée lors de ces ateliers ?",
        options: [
          "Une genre d'enquête nationale sur les Besoins en Main-d'œuvre des entreprises",
          "Le Baromètre Mensuel de l'Orientation professionnelle",
          "Un test de personnalité obligatoire pour valider son inscription"
        ],
        correctIndex: 0,
        explanation: "L'enquête BMO interroge chaque année des milliers d'employeurs locaux sur leurs intentions de recrutement, constituant une base de données inestimable pour les candidats."
      },
      {
        id: "mt-q3",
        text: "À qui s'adresse en priorité cet atelier collectif ?",
        options: [
          "Uniquement aux chefs d'entreprise qui cherchent à embaucher",
          "À tout candidat désireux de fonder sa stratégie sur des réalités économiques locales",
          "Seulement aux cadres supérieurs du secteur industriel"
        ],
        correctIndex: 1,
        explanation: "Cet atelier est ouvert à tout chercheur d'emploi ou personne en reconversion souhaitant adapter son ciblage géographique et sectoriel aux opportunités réelles."
      },
      {
        id: "mt-q4",
        text: "Qu'apporte principalement la dynamique de groupe dans l'atelier 'Comprendre mon marché local' ?",
        options: [
          "Le partage d'informations sur les entreprises locales et des conseils de recherche constructifs entre candidats",
          "Un classement des meilleurs candidats pour créer de la compétition",
          "Uniquement un moment convivial pour boire du café ensemble"
        ],
        correctIndex: 0,
        explanation: "La dynamique collective permet de croiser les regards. Les autres participants partagent souvent des contacts ou des pistes d'entreprises locales auxquelles vous n'auriez pas pensé."
      },
      {
        id: "mt-q5",
        text: "Quel livrable concret le candidat rédige-t-il à la fin de l'atelier ?",
        options: [
          "Une lettre de démission pour son ancien employeur",
          "Une feuille de route personnalisée avec une liste d'entreprises locales à cibler prioritairement",
          "Un contrat de travail définitif"
        ],
        correctIndex: 1,
        explanation: "L'atelier se conclut par l'élaboration d'un plan d'action réaliste et adapté à votre secteur géographique, listant les employeurs les plus propices à accueillir votre profil."
      }
    ]
  },
  {
    id: "filtresats",
    title: "DÉJOUER LES FILTRES ATS",
    subtitle: "CONSEIL CV",
    category: "Candidature",
    badge: "Technique",
    themeColor: "purple",
    pinColor: "#a855f7", // Purple
    iconName: "FileText",
    frontTitle: "CONSEIL CV : Domptez les robots recruteurs",
    description: "Les logiciels de tri de CV (ATS) écartent plus de la moitié des candidatures avant même qu'un œil humain ne les lise. Apprenez à les franchir.",
    keyStats: [
      { label: "CV éliminés par ATS", value: "Environ 50%" },
      { label: "Format requis", value: "PDF / Word" },
      { label: "Règles d'or", value: "10 Principes" }
    ],
    objectifs: [
      "Adapter le vocabulaire de son CV en y intégrant les mots-clés de l'offre.",
      "Adopter un formatage de page simple et lisible par les algorithmes de lecture optique.",
      "Éviter les erreurs de mise en page fatales qui rendent un CV illisible pour la machine."
    ],
    details: [
      "Le tri par mots-clés : Les ATS scannent le CV à la recherche de compétences exactes. Si l'offre demande 'Gestion de projet Agile', écrivez ce terme précis plutôt que 'Méthodes de travail collaboratives'.",
      "Éléments graphiques interdits : Les barres de progression de compétences (ex: 'Anglais 4 étoiles sur 5'), les graphiques de performance, les tableaux complexes et les zones de texte flottantes.",
      "Rubriques standardisées : Utilisez des titres limpides. Écrivez 'Expériences professionnelles' au lieu de 'Mon parcours de vie' ou 'Ce que j'ai fait'."
    ],
    xPercent: 84,
    yPercent: 84,
    quiz: [
      {
        id: "ats-q1",
        text: "Qu'est-ce qu'un logiciel ATS (Applicant Tracking System) ?",
        options: [
          "Un traceur GPS pour suivre l'activité physique du candidat",
          "Un robot de tri automatique utilisé par les recruteurs pour filtrer les CV reçus par mots-clés",
          "Une plateforme d'apprentissage de langues étrangères"
        ],
        correctIndex: 1,
        explanation: "Les ATS sont des logiciels automatiques qui reçoivent, lisent, classent et filtrent les CV des candidats selon les mots-clés présents dans l'offre d'emploi."
      },
      {
        id: "ats-q2",
        text: "Pourquoi l'utilisation de tableaux ou de colonnes multiples est-elle déconseillée sur un CV face à un ATS ?",
        options: [
          "Parce que cela prend trop de place sur la feuille",
          "Parce que les robots lisent de façon linéaire et mélangent le contenu des colonnes, rendant le CV incompréhensible pour l'algorithme",
          "Parce que le format couleur des tableaux use trop d'encre"
        ],
        correctIndex: 1,
        explanation: "Les robots de lecture optique transforment les CV en texte brut continu de gauche à droite. Les tableaux créent des mélanges de phrases absurdes et provoquent souvent le rejet immédiat du profil."
      },
      {
        id: "ats-q3",
        text: "Comment optimiser sa rubrique 'Compétences' pour franchir avec succès le filtre d'un ATS ?",
        options: [
          "Reprendre les termes exacts et compétences phares listés dans l'offre d'emploi visée",
          "Inventer des compétences imaginaires originales pour impressionner le robot",
          "Faire un graphique en barres colorées pour montrer son niveau dans chaque matière"
        ],
        correctIndex: 0,
        explanation: "Les ATS calculent un score d'adéquation. En reprenant précisément le jargon, les acronymes et les compétences spécifiés dans l'annonce, votre CV obtient un excellent score de correspondance."
      },
      {
        id: "ats-q4",
        text: "Quel format de fichier est à privilégier pour garantir qu'un ATS lise correctement votre CV ?",
        options: [
          "Un fichier au format image JPEG ou PNG",
          "Un PDF brut ou un fichier Word (.docx) avec du texte sélectionnable et sans éléments graphiques complexes",
          "Un fichier Photoshop .PSD contenant de nombreux calques"
        ],
        correctIndex: 1,
        explanation: "Les ATS ne savent pas lire le texte figé dans des images. Un format textuel propre comme le Word ou un PDF standard (où l'on peut sélectionner le texte) est obligatoire."
      },
      {
        id: "ats-q5",
        text: "Quelle erreur courante liée aux polices d'écriture ou caractères spéciaux peut bloquer un ATS ?",
        options: [
          "Utiliser des puces de listes originales (ex: icônes, dessins) ou des polices rares non installées sur le système",
          "Écrire en caractères de taille standard",
          "Mettre les titres de rubriques en majuscules"
        ],
        correctIndex: 0,
        explanation: "Les polices d'écriture trop exotiques ou les puces fantaisistes peuvent être converties en caractères inconnus ou corrompre la lecture automatique. Utilisez des polices classiques (Arial, Calibri) et des puces rondes standards."
      }
    ]
  }
];

export const mentoratCardData: CardItem = {
  id: "mentorat",
  title: "LE MENTORAT",
  subtitle: "ACCOMPAGNEMENT INDIVIDUEL",
  category: "Accompagnement",
  badge: "Carte secrète",
  themeColor: "amber",
  pinColor: "#f59e0b",
  iconName: "Users",
  frontTitle: "ACCOMPAGNEMENT : LE MENTORAT",
  description: "Un accompagnement individuel dans lequel un mentor bénévole guide un jeune adulte, l'écoute et l'aide à avancer dans ses projets.",
  keyStats: [
    { label: "Formule", value: "Individuelle" },
    { label: "Format", value: "Présentiel / Distanciel" },
    { label: "Cadre", value: "Encadré & Sécurisé" }
  ],
  objectifs: [
    "Croire en son potentiel, prendre confiance en soi et se sentir soutenu au quotidien.",
    "Structurer sa recherche d'emploi et apprendre à développer son réseau professionnel.",
    "Être conseillé pour son orientation et bénéficier d'une meilleure méthode de travail."
  ],
  details: [
    "POURQUOI TROUVER UN MENTOR ? • CONFIANCE EN SOI (croire en son potentiel, se sentir soutenu) • INSERTION PROFESSIONNELLE (structurer sa recherche d'emploi et développer son réseau) • ORIENTATION (découvrir des métiers et explorer de nouvelles opportunités) • RÉUSSITE SCOLAIRE (mieux organiser son travail, acquérir une méthode).",
    "UN BINÔME DE CONFIANCE : Une relation de mentorat repose sur un engagement personnel volontaire fondé sur la confiance, la bienveillance et le respect mutuel.",
    "DANS LA DURÉE & AVEC SUIVI : Plusieurs heures de rencontre par mois. Une structure encadre le binôme, forme le mentor et suit la relation dans un cadre sécurisé."
  ],
  xPercent: 50,
  yPercent: 50,
  quiz: [
    {
      id: "mentorat-q1",
      text: "Qu'est-ce que le mentorat selon cette fiche d'accompagnement ?",
      options: [
        "Un stage rémunéré obligatoire de 6 mois dans une entreprise locale",
        "Un accompagnement individuel dans lequel un mentor bénévole guide un jeune adulte, l'écoute et l'aide à avancer dans ses projets",
        "Un cours magistral théorique dispensé en amphi universitaire"
      ],
      correctIndex: 1,
      explanation: "Le mentorat est un accompagnement individuel dans lequel un mentor bénévole guide un jeune adulte, l'écoute et l'aide à avancer dans ses projets."
    },
    {
      id: "mentorat-q2",
      text: "Lequel de ces bénéfices fait partie des 4 piliers de 'Pourquoi trouver un mentor' ?",
      options: [
        "Confiance en soi, Insertion professionnelle, Orientation et Réussite scolaire",
        "Paiement automatique des frais de scolarité et logement gratuit",
        "Obtention directe d'un diplôme sans passer d'examens"
      ],
      correctIndex: 0,
      explanation: "Les 4 piliers fondamentaux mentionnés sur la carte sont : Confiance en soi, Insertion professionnelle, Orientation, et Réussite scolaire."
    },
    {
      id: "mentorat-q3",
      text: "Sur quelles valeurs repose la relation d'engagement personnel dans un binôme de mentorat ?",
      options: [
        "La confiance, la bienveillance et le respect mutuel",
        "La compétition, l'obligation de résultat financier et la pression",
        "L'anonymat strict sans aucun contact direct"
      ],
      correctIndex: 0,
      explanation: "La relation de mentorat est un engagement volontaire centré sur la confiance, la bienveillance et le respect mutuel entre le mentor et le jeune."
    },
    {
      id: "mentorat-q4",
      text: "Comment s'organisent la fréquence et la durée des rencontres entre le mentor et le jeune ?",
      options: [
        "Une seule rencontre de 10 minutes au début de l'année",
        "Plusieurs heures de rencontre par mois, en présentiel ou à distance",
        "Uniquement par appels téléphoniques quotidiens de 8 heures"
      ],
      correctIndex: 1,
      explanation: "Le mentorat s'inscrit dans la durée avec plusieurs heures de rencontre par mois, aussi bien en présentiel qu'à distance."
    },
    {
      id: "mentorat-q5",
      text: "Quel est le rôle essentiel de la structure qui encadre le binôme de mentorat ?",
      options: [
        "Elle encadre le binôme, forme le mentor et suit la relation dans un cadre sécurisé",
        "Elle perçoit un pourcentage sur les futurs salaires du jeune",
        "Elle impose au jeune le choix de sa carrière professionnelle"
      ],
      correctIndex: 0,
      explanation: "Une structure dédiée encadre le binôme, forme le mentor et assure le suivi rigoureux de la relation dans un cadre sécurisé."
    }
  ]
};


