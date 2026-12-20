import { BlogArticle } from './articleTypes';

export const CLUSTER_2_ARTICLES: BlogArticle[] = [
  {
    id: 6,
    slug: 'ibo-player-pro-activation-guide-etape-par-etape',
    cluster: 'activation',
    primaryKeyword: 'ibo player pro activation',
    secondaryKeywords: ['ibo player pro code', 'ibo player.pro', 'ibo player pro abonnement'],
    title: 'IBO Player Pro Activation : Guide Complet Étape par Étape',
    seoTitle: 'IBO Player Pro Activation : Tutoriel MAC 12 Mois et À Vie',
    metaDescription:
      'Activez IBO Player Pro par adresse MAC étape par étape : repérer l’identifiant, choisir la licence 12 mois (5 €) ou à vie (10 €) et valider sur votre TV.',
    excerpt:
      'Procédure claire et vérifiée pour activer la licence de votre lecteur IBO Player Pro par adresse MAC en quelques minutes, sans perdre vos playlists.',
    date: '23 Novembre 2026',
    isoDate: '2026-11-23',
    readTime: '10 min de lecture',
    category: 'Activation',
    image: '/src/assets/images/blog-ibo-player-pro-activation-guide-etape-par-etape.jpg',
    imageAlt: 'Mains utilisant un ordinateur portable et un smartphone à côté d’un carnet pour configurer et activer la Smart TV en arrière-plan',
    introParagraphs: [
      "Au terme des 7 jours d'essai gratuit offerts lors de la première installation, l'activation d'IBO Player Pro est indispensable pour continuer à ouvrir vos flux sans écran de verrouillage. Contrairement aux applications nécessitant la création d'un compte avec mot de passe, le déblocage du lecteur repose exclusivement sur l'adresse MAC propre à votre téléviseur ou boîtier multimédia.",
      "Ce guide pilier détaille chaque étape pratique : vérifications réseau préalables avant de relever l'identifiant, différences entre la formule 12 mois à 5 € et la licence à vie à 10 €, remplissage exact sur [notre page Activation](/activation), délais de prise en compte et redémarrage propre de l'appareil.",
    ],
    sections: [
      {
        heading: 'Ce que couvre exactement l’activation MAC (et ce qu’elle n’inclut pas)',
        paragraphs: [
          "L'activation débloque uniquement la licence logicielle du lecteur multimédia IBO Player Pro sur un appareil donné. Elle ne fournit ni chaînes de télévision en direct, ni films, ni séries à la demande : vous devez déjà posséder une playlist M3U / Xtream Codes valide ou souscrire séparément une offre de contenu compatible. Pour lever tout doute commercial avant de valider, consultez [les différences entre activation et abonnement](/blog/ibo-player-pro-activation-abonnement-differences).",
        ],
        image: '/src/assets/images/ibo_mac_activation_flow_1797105634298.jpg',
        imageAlt: 'Illustration conceptuelle montrant un téléviseur relié par un circuit rouge à une puce matérielle et un cadenas de licence MAC',
        imageCaption: "Principe technique : la licence s'attache côté serveur à l'adresse MAC de l'écran activé.",
        table: {
          caption: 'Comparatif des deux options d’activation MAC pour IBO Player Pro',
          headers: ['Critère', 'Activation 12 Mois (5 €)', 'Activation à Vie (10 €)'],
          rows: [
            ['Tarif affiché sur /activation', '5 € pour 12 mois', '10 € en règlement unique'],
            ['Périmètre matériel', '1 adresse MAC (1 appareil précis)', '1 adresse MAC (1 appareil précis)'],
            ['Renouvellement requis', 'Annuel à l’issue des 12 mois', 'Aucun renouvellement tant que la MAC reste identique'],
            ['Contenus inclus (TV/VOD)', 'Aucun (licence logicielle uniquement)', 'Aucun (licence logicielle uniquement)'],
            ['Idéal si…', 'Vous testez un boîtier secondaire ou prévoyez de changer de TV sous peu', 'Vous équipez votre Smart TV ou boîtier principal durablement'],
          ],
        },
      },
      {
        heading: 'Contrôles indispensables avant de relever votre adresse MAC',
        paragraphs: [
          "Deux précautions simples évitent la quasi-totalité des erreurs d'activation constatées sur téléviseurs connectés et boîtiers Android :",
        ],
        diagram: 'dual-mac-conflict',
        diagramAlt: 'Comparaison entre adresse MAC Wi-Fi et adresse MAC Ethernet RJ45 sur un même téléviseur',
        diagramCaption: "Avant d'activer : fixez définitivement votre mode réseau (câble RJ45 ou Wi-Fi) pour éviter tout changement d'identifiant.",
        bullets: [
          "Stabilisez votre connexion réseau : si vous comptez brancher votre Smart TV par câble Ethernet RJ45, connectez le câble avant d'ouvrir IBO Player Pro et de noter l'adresse MAC. Certains téléviseurs et boîtiers Android affichent une adresse MAC en Wi-Fi et une autre différente en Ethernet.",
          "Ne pas confondre MAC et Device Key : seule l'adresse MAC (6 paires hexadécimales séparées par des deux-points, comme aa:bb:cc:00:00:00) sert à activer la licence. La Device Key reste réservée au chargement de votre playlist depuis un navigateur web.",
          "Vérifiez votre appareil de destination : si vous possédez une Smart TV ancienne et un Fire TV Stick branché en HDMI, activez uniquement l'adresse MAC de l'appareil que vous utilisez réellement chaque jour.",
        ],
        tip: "En cas de doute sur l'emplacement de l'identifiant dans les menus, suivez d'abord notre guide illustré pour [trouver et utiliser votre code IBO Player Pro](/blog/ibo-player-pro-code-trouver-utiliser).",
      },
      {
        heading: 'Les 5 étapes pour activer IBO Player Pro sans erreur',
        paragraphs: [
          "Respectez précisément cet ordre chronologique afin que votre écran reconnaisse rapidement sa licence après traitement :",
        ],
        steps: [
          "Ouvrez IBO Player Pro sur votre Smart TV, Android TV, Google TV, Fire TV Stick ou Apple TV. Si l'accueil s'affiche sans l'identifiant, entrez dans Account / Info pour lire l'adresse MAC complète (12 caractères hexadécimaux séparés par 5 deux-points).",
          "Prenez une photo nette de l'écran avec votre téléphone : cela permet d'éviter les confusions visuelles entre le chiffre 0 et la lettre O (inexistante en hexadécimal), ou entre 8 et B.",
          "Rendez-vous sur [le formulaire d'activation iboplayerpro.store/activation](/activation), recopiez votre adresse MAC avec les deux-points, choisissez « Activation 12 Mois – 5€ » ou « Activation à Vie – 10€ » et renseignez vos coordonnées ou remarques utiles.",
          "Validez votre demande et conservez le numéro de référence dossier généré. Pour confirmer le mode de règlement en vigueur avant paiement (y compris si vous souhaitez payer par PayPal), reportez-vous aux précisions de notre article [activation et vérifications PayPal](/blog/ibo-player-pro-activation-paypal-paiement) ou contactez notre support.",
          "Une fois le traitement confirmé (généralement sous 5 à 15 minutes après validation), fermez complètement IBO Player Pro via le bouton EXIT — sans vous contenter de la touche Accueil — puis relancez l'application pour synchroniser le nouveau statut actif.",
        ],
      },
      {
        heading: 'Que faire immédiatement après la validation de la licence ?',
        paragraphs: [
          "Lorsque la licence passe au statut actif sur votre téléviseur, aucune réinstallation n'est nécessaire :",
        ],
        subsections: [
          {
            subheading: 'Conservation des listes existantes ou ajout d’une première playlist',
            paragraphs: [
              "Si vous aviez déjà chargé une playlist M3U ou Xtream Codes pendant votre semaine d'essai gratuit sur le même appareil, vos rubriques, favoris et groupes masqués restent intacts. Il suffit parfois de lancer un simple Reload Portal si les données EPG doivent se rafraîchir.",
              "Si vous venez d'activer l'application juste après l'installation sans y avoir encore importé de flux, suivez notre tutoriel pour [ajouter et configurer une playlist](/blog/ajouter-configurer-playlist-ibo-player-pro). Et si vous n'avez pas encore d'offre de contenus, vous pouvez [découvrir les formules 12 mois compatibles](https://iboplayerpro.store/).",
            ],
          },
          {
            subheading: 'Si l’écran affiche toujours « Trial Expired » après redémarrage',
            paragraphs: [
              "Ne repassez surtout pas une seconde commande sans vérifier. Débranchez électriquement le téléviseur ou le boîtier pendant 30 secondes pour vider la mémoire cache, vérifiez la connexion Internet, puis relisez votre photo d'écran caractère par caractère. Retrouvez toute la procédure de contrôle dans [résoudre les problèmes d'activation IBO Player Pro](/blog/resoudre-problemes-activation-ibo-player-pro).",
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        question: 'Combien de temps prend l’activation après validation de mon dossier ?',
        answer:
          "Le traitement est généralement effectif sous 5 à 15 minutes après validation. Il faut ensuite fermer complètement l'application sur l'écran (via EXIT ou arrêt complet) puis la relancer.",
      },
      {
        question: 'Est-ce que je perds ma playlist ou mes favoris en activant la licence ?',
        answer:
          "Non, tant que vous conservez le même appareil et la même adresse MAC, toutes vos playlists enregistrées, catégories masquées et favoris restent conservés.",
      },
      {
        question: 'L’activation à 10 € à vie fonctionne-t-elle aussi sur un second téléviseur ?',
        answer:
          "Non. Chaque licence est liée à une seule adresse MAC matérielle. Un second téléviseur ou boîtier possède sa propre adresse MAC et requiert sa propre activation.",
      },
      {
        question: 'Dois-je payer l’activation avant même de tester les 7 jours gratuits ?',
        answer:
          "Ce n'est pas obligatoire : les 7 jours gratuits sont justement prévus pour tester la fluidité de votre téléviseur et de votre réseau avant d'activer la licence sur l'écran retenu.",
      },
      {
        question: 'Quels moyens de paiement vérifier avant de finaliser ?',
        answer:
          "Le formulaire de la page Activation enregistre votre demande et génère une référence de suivi sans passerelle de paiement automatisée intégrée. Consultez notre article sur [le paiement et les vérifications PayPal pour l'activation](/blog/ibo-player-pro-activation-paypal-paiement) et confirmez les modalités actives avec le support avant tout règlement.",
      },
    ],
    conclusion: [
      "L'activation d'IBO Player Pro par adresse MAC reste une démarche rapide et sûre dès lors que votre connexion réseau définitive est en place, que les caractères hexadécimaux sont vérifiés et que l'application est relancée après traitement.",
      "Pour démarrer ou préparer votre déblocage dès maintenant, rendez-vous sur [l'espace Activation MAC](/activation) ou consultez notre [guide sur les problèmes d'activation](/blog/resoudre-problemes-activation-ibo-player-pro) en cas de blocage.",
    ],
    cta: {
      heading: 'Débloquez votre lecteur IBO Player Pro dès aujourd’hui',
      description:
        "Activez votre adresse MAC pour 12 mois (5 €) ou à vie (10 €), ou découvrez nos packs IPTV 12 mois complets.",
      buttonLabel: 'Découvrir nos offres',
      secondaryLabel: 'Aller à l’Activation',
      secondaryPath: '/activation',
    },
    relatedSlugs: [
      'ibo-player-pro-code-trouver-utiliser',
      'resoudre-problemes-activation-ibo-player-pro',
      'ibo-player-pro-activation-abonnement-differences',
    ],
  },
  {
    id: 7,
    slug: 'ibo-player-pro-code-trouver-utiliser',
    cluster: 'activation',
    primaryKeyword: 'ibo player pro code',
    secondaryKeywords: ['ibo player pro activation', 'application ibo player pro'],
    title: 'IBO Player Pro Code : Où Trouver et Utiliser son Code ?',
    seoTitle: 'IBO Player Pro Code : Adresse MAC et Device Key Expliqués',
    metaDescription:
      'Comprenez tous les codes d’IBO Player Pro : où trouver votre adresse MAC (Device ID), votre Device Key, le code PIN parental et éviter les faux codes gratuits.',
    excerpt:
      'Adresse MAC, Device Key, identifiants Xtream Codes ou PIN parental : identifiez chaque code affiché par IBO Player Pro et sachez exactement où le saisir.',
    date: '21 Novembre 2026',
    isoDate: '2026-11-21',
    readTime: '9 min de lecture',
    category: 'Codes & Identifiants',
    image: '/src/assets/images/blog-ibo-player-pro-code-trouver-utiliser.jpg',
    imageAlt: 'Affichage des codes Device ID et Device Key sur IBO Player Pro',
    introParagraphs: [
      "L'expression « code IBO Player Pro » désigne en réalité plusieurs identifiants distincts selon l'étape où vous vous trouvez : activer la licence du téléviseur, charger une playlist depuis votre téléphone, renseigner des accès Xtream ou verrouiller des rubriques pour les enfants. Confondre ces différents codes provoque immédiatement des messages d'erreur lors de l'activation ou de l'importation.",
      "Ce guide pratique identifie exactement chacun des quatre codes réels utilisés autour de [l'application IBO Player Pro](/blog/application-ibo-player-pro-tout-savoir), précise où les trouver sur votre téléviseur et démonte le mythe des prétendus codes d'activation gratuits universels.",
    ],
    sections: [
      {
        heading: 'Tableau récapitulatif des 4 codes et identifiants réels',
        paragraphs: [
          "Avant d'ouvrir un formulaire ou un portail de gestion, vérifiez dans le tableau ci-dessous à quel usage exact correspond l'identifiant demandé :",
        ],
        diagram: 'mac-hex-anatomy',
        diagramAlt: 'Décomposition visuelle de l’adresse MAC hexadécimale et rôle séparé de la Device Key',
        diagramCaption: "Repère essentiel : seuls les chiffres 0–9 et lettres a–f composent l'adresse MAC affichée dans l'application.",
        table: {
          caption: 'Comparaison des quatre codes liés à IBO Player Pro',
          headers: ['Nom du code', 'Où le trouver ?', 'À quoi sert-il ?', 'À partager avec qui ?'],
          rows: [
            ['Adresse MAC (Device ID)', 'Écran d’accueil ou menu Account / Settings du lecteur', 'Activer la licence MAC et identifier l’appareil sur le portail web', 'Uniquement sur le formulaire officiel /activation ou au support en cas d’erreur'],
            ['Device Key', 'Affichée à côté de l’adresse MAC dans l’application', 'Authentifier votre navigateur pour ajouter/éditer une playlist à distance', 'Strictement confidentielle (ne pas publier en capture sur les réseaux)'],
            ['Identifiants Xtream Codes', 'Remis par votre fournisseur IPTV lors d’une souscription', 'Charger vos rubriques Live, Films, Séries et EPG (Serveur + User + Pass)', 'À saisir uniquement dans le champ playlist de votre lecteur / portail'],
            ['Code PIN Parental', 'Créé manuellement par vos soins dans Settings > Parental Control', 'Verrouiller certaines catégories sur votre écran familial', 'Usage privé au sein du foyer'],
          ],
        },
      },
      {
        heading: 'Où trouver votre adresse MAC et votre Device Key sur TV ou mobile ?',
        paragraphs: [
          "Lors de la première ouverture sans playlist, le lecteur affiche généralement directement les deux informations au centre ou au bas de l'écran. Si une playlist est déjà chargée ou si vous avez fermé la fenêtre de bienvenue, la méthode reste très simple :",
        ],
        steps: [
          "Ouvrez IBO Player Pro sur votre téléviseur, boîtier HDMI, tablette ou ordinateur.",
          "Dans le menu principal (en bas, en haut ou sur la barre latérale selon la version installée), sélectionnez la rubrique « Account », « Device Info » ou ouvrez l'icône d'engrenage « Settings ».",
          "Relevez la ligne « MAC Address » / « Device ID » (format aa:bb:cc:00:00:00, soit 6 paires séparées par deux-points) et la ligne « Device Key » juste à côté.",
          "Vérifiez attentivement chaque caractère sur photo : en système hexadécimal, seuls les chiffres 0 à 9 et les lettres de a à f existent. Il n'y a jamais de lettre O, ni de I, ni de L.",
        ],
        tip: "Si votre téléviseur est connecté tour à tour en Wi-Fi puis en câble Ethernet RJ45, l'adresse MAC affichée dans Account peut changer selon l'interface active. Fixez toujours votre mode de connexion définitif avant de relever ce code pour [l'activation étape par étape](/blog/ibo-player-pro-activation-guide-etape-par-etape).",
      },
      {
        heading: 'Comment utiliser chaque code au bon endroit ?',
        paragraphs: [
          "Une erreur fréquente consiste à coller la Device Key dans un champ prévu pour l'adresse MAC, ou à taper les identifiants Xtream sur le formulaire d'activation MAC. Gardez cette répartition précise :",
        ],
        subsections: [
          {
            subheading: '1. Utiliser l’adresse MAC sur /activation',
            paragraphs: [
              "Seule l'adresse MAC (avec les deux-points entre chaque paire) doit être renseignée sur [la page Activation](/activation) pour débloquer la licence logicielle de 12 mois (5 €) ou à vie (10 €). N'y saisissez ni votre Device Key, ni vos identifiants Xtream.",
            ],
          },
          {
            subheading: '2. Utiliser le couple MAC + Device Key pour ajouter votre playlist',
            paragraphs: [
              "Pour éviter de recopier une longue adresse M3U avec la télécommande, ouvrez le portail web de gestion depuis votre téléphone ou ordinateur et connectez-vous avec votre adresse MAC accompagnée de la Device Key. Retrouvez toutes les étapes dans notre [tutoriel d'ajout de playlist](/blog/ajouter-configurer-playlist-ibo-player-pro).",
            ],
          },
          {
            subheading: '3. Utiliser les codes Xtream dans l’onglet playlist',
            paragraphs: [
              "Si vous disposez d'accès fournis par votre abonnement — par exemple via [nos formules compatibles Xtream Codes](https://iboplayerpro.store/) — votre fournisseur vous remet une adresse serveur, un nom d'utilisateur et un mot de passe. Ces trois champs servent uniquement à alimenter le lecteur en chaînes et VOD, jamais à activer la licence logicielle de l'application.",
            ],
          },
          {
            subheading: '4. Configurer le code PIN parental (selon version)',
            paragraphs: [
              "Dans Settings > Parental Control (lorsque cette option figure sur votre version), vous pouvez définir un code PIN à 4 chiffres afin de protéger l'accès aux groupes sensibles pour les jeunes utilisateurs du foyer.",
            ],
          },
        ],
      },
      {
        heading: 'Méfiance face aux « codes d’activation gratuits universels »',
        paragraphs: [
          "De nombreuses vidéos ou pages web promettent un « code promo universel » ou un « code secret gratuit à vie » pour débloquer IBO Player Pro sans payer. Techniquement, un tel code universel n'existe pas : chaque appareil est identifié et validé côté serveur par son adresse MAC propre.",
          "Les pages qui demandent d'installer des fichiers inconnus ou promettent de générer des clés gratuites à la demande exposent surtout votre équipement à des APK modifiés ou à du hameçonnage. Pour connaître la véritable gratuité offerte dès l'installation (les 7 jours d'essai sans carte bancaire) et anticiper les tarifs officiels, consultez [IBO Player Pro Gratuit : ce qui est gratuit et ce qui est payant](/blog/ibo-player-pro-gratuit-essai-payant).",
        ],
      },
    ],
    faqs: [
      {
        question: 'Où retrouver mon adresse MAC si je l’ai fermée au démarrage ?',
        answer:
          "Ouvrez simplement le menu « Account » ou « Settings » depuis l'écran principal d'IBO Player Pro : votre adresse MAC (Device ID) et votre Device Key y restent affichées en permanence.",
      },
      {
        question: 'Ma Device Key change-t-elle si je mets à jour l’application ?',
        answer:
          "Non, dans la majorité des cas, les mises à jour depuis la boutique officielle conservent à la fois l'adresse MAC et la Device Key de votre écran. Notez-les tout de même en photo par sécurité.",
      },
      {
        question: 'Puis-je utiliser les mêmes codes Xtream sur deux écrans différents ?',
        answer:
          "Cela dépend du nombre de connexions simultanées autorisées par votre abonnement IPTV, alors que l'activation de licence MAC concerne exclusivement un seul appareil par code.",
      },
      {
        question: 'Pourquoi ne dois-je pas partager publiquement ma Device Key ?',
        answer:
          "Toute personne connaissant votre adresse MAC et votre Device Key peut accéder à distance à l'interface de gestion de vos playlists pour les modifier ou les supprimer.",
      },
      {
        question: 'Que faire si le site refuse mon format d’adresse MAC ?',
        answer:
          "Vérifiez que vous saisissez bien 6 paires hexadécimales séparées par des deux-points (aa:bb:cc:00:00:00, chiffres 0-9 et lettres a-f uniquement) et consultez nos solutions pour les [problèmes d'activation](/blog/resoudre-problemes-activation-ibo-player-pro).",
      },
    ],
    conclusion: [
      "Identifier sans confusion le rôle exact de l'adresse MAC, de la Device Key, des identifiants Xtream Codes et du PIN parental évite 90 % des erreurs de configuration sur Smart TV comme sur boîtier Android.",
      "Dès que votre adresse MAC est relevée dans la bonne configuration réseau, vous pouvez lancer votre déblocage sur [la page Activation](/activation) ou consulter notre [tutoriel d'ajout de playlist](/blog/ajouter-configurer-playlist-ibo-player-pro).",
    ],
    cta: {
      heading: 'Vous avez relevé votre adresse MAC ?',
      description:
        "Activez la licence de votre lecteur en 12 mois ou à vie, ou choisissez une formule IPTV complète.",
      buttonLabel: 'Consulter nos formules',
      secondaryLabel: 'Saisir mon adresse MAC',
      secondaryPath: '/activation',
    },
    relatedSlugs: [
      'ibo-player-pro-activation-guide-etape-par-etape',
      'resoudre-problemes-activation-ibo-player-pro',
      'ajouter-configurer-playlist-ibo-player-pro',
    ],
  },
  {
    id: 8,
    slug: 'resoudre-problemes-activation-ibo-player-pro',
    cluster: 'activation',
    primaryKeyword: 'problèmes activation IBO Player Pro',
    secondaryKeywords: ['ibo player pro activation', 'ibo player pro code'],
    title: "Comment Résoudre les Problèmes d'Activation IBO Player Pro ?",
    seoTitle: 'Problèmes Activation IBO Player Pro : Causes et Solutions',
    metaDescription:
      'Votre activation IBO Player Pro bloque ? Corrigez les erreurs de format MAC, le statut Trial Expired ou les conflits Wi-Fi/Ethernet sur votre TV.',
    excerpt:
      'Écran toujours bloqué sur Trial Expired, erreur de saisie MAC ou changement entre Wi-Fi et Ethernet : toutes les solutions pratiques pour débloquer votre activation.',
    date: '19 Novembre 2026',
    isoDate: '2026-11-19',
    readTime: '10 min de lecture',
    category: 'Dépannage Activation',
    image: '/src/assets/images/blog-resoudre-problemes-activation-ibo-player-pro.jpg',
    imageAlt: 'Diagnostic d’un problème d’activation MAC sur Smart TV avec IBO Player Pro',
    introParagraphs: [
      "Lorsqu'un problème d'activation IBO Player Pro survient — écran bloqué sur « Trial Expired », message d'adresse invalide ou licence introuvable après validation — le réflexe de désinstaller puis réinstaller l'application résout rarement la panne. Dans l'immense majorité des cas, l'origine provient d'un détail concret : erreur de lecture hexadécimale, absence de redémarrage complet du téléviseur, bascule entre Wi-Fi et câble Ethernet, ou blocage DNS local.",
      "Suivez cette méthode de diagnostic ordonnée, rattachée à notre [guide d'activation étape par étape](/blog/ibo-player-pro-activation-guide-etape-par-etape), avant de recommencer toute démarche ou de contacter notre assistance.",
    ],
    sections: [
      {
        heading: 'Tableau de diagnostic rapide des pannes d’activation',
        paragraphs: [
          "Repérez le message ou la situation observée sur votre écran pour appliquer directement la bonne vérification :",
        ],
        table: {
          caption: 'Causes fréquentes et actions correctives face aux erreurs d’activation MAC',
          headers: ['Symptôme constaté', 'Cause probable', 'Correctif prioritaire'],
          rows: [
            ['Formulaire signale une MAC invalide', 'Mauvais caractère (O au lieu de 0, I au lieu de 1) ou tirets au lieu de deux-points', 'Saisir 6 paires (0-9, a-f) séparées par « : » sous la forme aa:bb:cc:00:00:00'],
            ['Écran reste sur « Trial Expired » après paiement', 'Cache local non rafraîchi ou délai de 5–15 min en cours', 'Quitter via EXIT puis débrancher électriquement l’appareil 30 secondes'],
            ['L’adresse MAC affichée a changé toute seule', 'Bascule Wi-Fi ↔ Ethernet RJ45 ou adresse MAC aléatoire mobile', 'Reconnecter le mode réseau initial ou ajuster selon l’interface définitive'],
            ['Activation active mais aucune chaîne visible', 'Licence débloquée, mais aucune playlist importée ou liste expirée', 'Importer votre M3U/Xtream ou vérifier votre abonnement IPTV'],
            ['Impossible de joindre le serveur de licence', 'Blocage DNS ou pare-feu routeur / Wi-Fi public', 'Tester le réseau domestique ou passer les DNS TV sur 1.1.1.1 / 8.8.8.8'],
          ],
        },
      },
      {
        heading: '1. Corriger les erreurs de lecture et de syntaxe MAC',
        paragraphs: [
          "Lues à trois mètres du canapé sur un écran de télévision, plusieurs paires de caractères se ressemblent visuellement. Or, une adresse MAC utilise exclusivement la notation hexadécimale (chiffres de 0 à 9 et lettres de a à f). Envoyer une activation sur un identifiant contenant une seule lettre erronée active un identifiant qui n'existe pas.",
        ],
        diagram: 'mac-hex-anatomy',
        diagramAlt: 'Vérification visuelle des caractères hexadécimaux autorisés dans une adresse MAC',
        diagramCaption: "Pièges fréquents de lecture sur écran : vérifier 0 vs O, 1 vs I/L et 8 vs B sur photo rapprochée.",
        bullets: [
          "Ne confondez jamais le chiffre 0 (zéro) avec la lettre O, qui n'existe pas dans une adresse MAC.",
          "Ne confondez pas 1 et I ou l (ces lettres n'existent pas en hexadécimal), ni le chiffre 8 avec la lettre b ou B.",
          "Respectez impérativement les cinq deux-points entre les six paires (exemple : aa:bb:cc:00:00:00, soit 17 caractères au total) plutôt que des espaces ou des tirets.",
          "Vérifiez aussi que vous n'avez pas recopié la Device Key à la place du Device ID (voir [les codes IBO Player Pro](/blog/ibo-player-pro-code-trouver-utiliser)).",
        ],
      },
      {
        heading: '2. Débloquer un écran resté figé sur « Trial Expired »',
        paragraphs: [
          "Une fois votre dossier validé côté serveur (en général sous 5 à 15 minutes après confirmation), une application déjà ouverte en arrière-plan sur Smart TV continue souvent d'afficher l'ancien écran de blocage en mémoire vive.",
        ],
        steps: [
          "Quittez complètement IBO Player Pro en passant par le bouton EXIT du menu plutôt que d'appuyer simplement sur la touche Maison (Home) qui laisse l'app en veille.",
          "Débranchez électriquement la prise secteur de votre téléviseur, Fire TV Stick ou boîtier Android pendant 30 secondes afin de forcer le vidage complet de la RAM.",
          "Rallumez l'écran, attendez que la connexion Internet soit bien établie (testez rapidement l'ouverture d'une autre application connectée si besoin), puis relancez IBO Player Pro.",
          "Si le bandeau d'essai reste affiché alors que votre délai de 15 minutes est dépassé, passez à l'étape réseau ci-dessous.",
        ],
      },
      {
        heading: '3. Résoudre les conflits Wi-Fi vs Ethernet et MAC aléatoire',
        paragraphs: [
          "De nombreux téléviseurs et boîtiers TV disposent de deux interfaces réseau matérielles distinctes : une puce Wi-Fi et un port câble Ethernet RJ45. Sur certains systèmes, IBO Player Pro lit l'adresse matérielle de la connexion active au moment du lancement. Si vous avez activé votre appareil en Wi-Fi puis branché un câble réseau trois jours plus tard, l'écran affiche parfois un tout autre identifiant.",
          "Sur smartphone ou tablette récente (Android / iOS), le système active parfois une « adresse MAC aléatoire » par défaut selon les réseaux Wi-Fi. Reconnectez votre téléviseur sur le mode réseau que vous utilisiez initialement pour vérifier si votre identifiant activé réapparaît immédiatement.",
        ],
        image: '/src/assets/images/ibo_network_dns_troubleshooting_1797105635846.jpg',
        imageAlt: 'Schéma réseau montrant le trajet Ethernet câblé, Wi-Fi et prisme DNS vers un écran connecté',
        imageCaption: "Vérification réseau : distinguer la liaison câblée RJ45 du Wi-Fi et valider le passage DNS vers le serveur de licence.",
        tip: "Si la licence apparaît bien comme active dans Account mais que toutes vos chaînes restent noires ou absentes, le problème ne vient plus de l'activation mais de la playlist : consultez [erreurs courantes de playlist IBO Player Pro](/blog/playlist-ibo-player-pro-erreurs-solutions).",
      },
      {
        heading: '4. Quand et comment contacter le support avec les bonnes preuves ?',
        paragraphs: [
          "Si le délai habituel de 5 à 15 minutes après validation est écoulé, que vous avez vérifié le mode réseau (Wi-Fi vs RJ45) et effectué un redémarrage électrique complet sans résultat, évitez de payer une seconde fois. Préparez les trois éléments suivants pour une résolution rapide :",
        ],
        bullets: [
          "Une photo nette prise de près de l'écran Account / Info montrant l'adresse MAC exacte affichée sur votre téléviseur.",
          "Votre référence de dossier ou de demande générée lors du passage sur /activation.",
          "La mention du type d'appareil (ex. Samsung Tizen, LG webOS, Fire TV Stick, boîtier Android TV) et du mode réseau utilisé.",
        ],
        subsections: [
          {
            subheading: 'Transmettre votre dossier au support 7j/7',
            paragraphs: [
              "Envoyez ces informations via [notre page Contact](/contact), par e-mail à supportibopalyerpro@gmail.com ou sur WhatsApp. Notre équipe francophone vérifie la correspondance MAC et corrige rapidement les éventuelles fautes de frappe signalées à temps. Si votre question concerne un contrôle de règlement avant commande, reportez-vous aussi à nos [vérifications de paiement et d'activation PayPal](/blog/ibo-player-pro-activation-paypal-paiement).",
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        question: 'Réinstaller l’application corrige-t-il un problème d’activation ou remet-il l’essai à zéro ?',
        answer:
          "Non. Réinstaller l'application ne réinitialise pas les 7 jours gratuits, car le compteur est enregistré côté serveur pour votre adresse MAC. En revanche, fermer via EXIT et couper l'alimentation électrique 30 secondes permet à l'application de recharger le bon statut.",
      },
      {
        question: 'J’ai activé l’application, pourquoi n’y a-t-il toujours aucune chaîne ?',
        answer:
          "Parce que l'activation débloque uniquement le logiciel lecteur : vous devez ensuite importer votre playlist M3U/Xtream dans l'application ou [consulter les formules d’abonnement compatibles](https://iboplayerpro.store/) si vous n'avez pas encore d'accès.",
      },
      {
        question: 'Que faire si j’ai fait une faute de frappe dans mon adresse MAC sur le formulaire ?',
        answer:
          "Ne soumettez pas un deuxième paiement tout de suite : contactez immédiatement notre support à supportibopalyerpro@gmail.com ou sur WhatsApp avec votre numéro de dossier et une photo nette de l'adresse correcte sur l'écran.",
      },
      {
        question: 'Pourquoi mon adresse MAC change-t-elle quand je passe du Wi-Fi au câble Ethernet ?',
        answer:
          "Sur plusieurs boîtiers Android et Smart TV, la carte Wi-Fi et le port RJ45 possèdent des adresses matérielles distinctes. Revenez au mode réseau initialement activé pour vérifier, et privilégiez toujours votre connexion définitive avant toute activation.",
      },
      {
        question: 'Un pare-feu ou un DNS peut-il bloquer la détection de la licence ?',
        answer:
          "Oui, certains filtres réseau stricts ou DNS FAI ralentissent la requête vers le serveur d'activation. Vérifier la connexion sur une autre app vidéo ou passer le DNS sur 1.1.1.1 / 8.8.8.8 aide à lever le doute.",
      },
    ],
    conclusion: [
      "Vérifier caractère par caractère l'adresse hexadécimale sur photo, conserver le même mode réseau (Wi-Fi ou RJ45) et redémarrer électriquement le téléviseur suffisent dans la majorité des cas à faire disparaître l'écran Trial Expired.",
      "En cas de faute de frappe avérée ou de blocage qui persiste au-delà de 15 minutes, sollicitez directement notre support francophone 7j/7 via [la page Contact](/contact).",
    ],
    cta: {
      heading: 'Besoin d’activer ou de débloquer votre écran ?',
      description:
        "Accédez au formulaire d'activation MAC ou découvrez nos formules IPTV 12 mois avec assistance 7j/7.",
      buttonLabel: 'Découvrir IBO Player Pro',
      secondaryLabel: 'Support Contact',
      secondaryPath: '/contact',
    },
    relatedSlugs: [
      'ibo-player-pro-activation-guide-etape-par-etape',
      'ibo-player-pro-code-trouver-utiliser',
      'playlist-ibo-player-pro-erreurs-solutions',
    ],
  },
  {
    id: 9,
    slug: 'ibo-player-pro-activation-abonnement-differences',
    cluster: 'activation',
    primaryKeyword: 'IBO Player Pro abonnement',
    secondaryKeywords: ['ibo player pro activation', 'ibo player pro gratuit', 'ibo player pro playlist'],
    title: 'IBO Player Pro : Activation, Abonnement et Différences à Comprendre',
    seoTitle: 'Activation ou Abonnement IBO Player Pro : Différences Clés',
    metaDescription:
      'Évitez toute confusion entre l’activation MAC d’IBO Player Pro (5 € / 10 €) et un abonnement IPTV 12 mois (39,99 € à 59,99 €) : rôles, durées et choix adapté.',
    excerpt:
      'Lecteur vide, licence par adresse MAC à 5 €/10 € ou abonnement IPTV 12 mois avec chaînes et VOD : clarifiez définitivement ce que couvre chaque service.',
    date: '17 Novembre 2026',
    isoDate: '2026-11-17',
    readTime: '10 min de lecture',
    category: 'Comprendre les Offres',
    image: '/src/assets/images/blog-ibo-player-pro-activation-abonnement-differences.jpg',
    imageAlt: 'Comparaison visuelle entre licence lecteur IBO Player Pro et abonnement IPTV 12 mois',
    introParagraphs: [
      "Lorsqu'on cherche un abonnement IBO Player Pro ou une simple licence d'activation, la confusion entre les deux notions constitue la première source de malentendu lors de l'équipement d'un téléviseur. Un utilisateur qui règle uniquement la licence MAC à 5 € ou 10 € s'attend parfois à trouver des milliers de chaînes à l'ouverture, tandis qu'un autre déjà muni d'une playlist hésite entre nos formules annuelles.",
      "Cet article clarifie de façon transparente les deux couches distinctes : d'un côté la licence logicielle du lecteur sur [la page Activation](/activation), et de l'autre les formules de contenu 12 mois compatibles avec l'application, afin que vous commandiez exactement ce dont votre foyer a besoin.",
    ],
    sections: [
      {
        heading: 'Comparatif direct : Activation MAC vs Abonnement IPTV 12 mois',
        paragraphs: [
          "Pour visualiser immédiatement la frontière entre le logiciel lecteur et l'offre de programmes, appuyez-vous sur ce comparatif détaillé :",
        ],
        diagram: 'activation-vs-sub',
        diagramAlt: 'Comparaison côte à côte entre la licence logicielle MAC et les formules d’abonnement de contenus 12 mois',
        diagramCaption: "Deux prestations complémentaires et indépendantes : la licence ouvre le lecteur, l'abonnement apporte les chaînes et la VOD.",
        table: {
          caption: 'Différences entre activation MAC d’IBO Player Pro et abonnement de contenus 12 mois',
          headers: ['Critère', 'Activation du lecteur (MAC)', 'Abonnement IPTV 12 mois'],
          rows: [
            ['Nature du service', 'Licence logicielle débloquant l’application IBO Player Pro', 'Accès M3U / Xtream fournissant chaînes Direct, Films et Séries'],
            ['Tarifs affichés sur le site', '5 € (12 mois) ou 10 € (à vie)', 'Basic (39,99 €), Premium (49,99 €) ou VIP (59,99 €) / 12 mois'],
            ['Contenu vidéo inclus ?', 'Aucun flux TV, aucun film, aucune série', 'Oui (+15 000 à +50 000 chaînes, VOD Films & Séries selon formule)'],
            ['Support matériel', 'Liée à 1 adresse MAC précise sur un écran', 'Compatible M3U / Xtream / Smart TV avec IBO Player Pro'],
            ['Essai préalable', '7 jours d’essai gratuit du lecteur inclus dès le 1er lancement', 'Livraison et assistance 7j/7 selon la formule choisie'],
            ['Lien dédié', 'Formulaire dédié sur /activation', 'Grille des 3 formules sur la page principale'],
          ],
        },
      },
      {
        heading: '1. L’activation IBO Player Pro : la licence logicielle par adresse MAC',
        paragraphs: [
          "L'activation porte exclusivement sur le programme installé depuis Samsung Apps, LG Content Store, Google Play, Apple App Store, Microsoft Store ou Downloader. Pendant les 7 premiers jours, le logiciel fonctionne gratuitement ; ensuite, la licence lève le verrou d'essai pour l'adresse MAC de cet appareil précis :",
        ],
        bullets: [
          "Activation 12 Mois à 5 € : débloque l'application pendant un an sur une adresse MAC donnée.",
          "Activation à Vie à 10 € : règlement unique pour maintenir ce lecteur débloqué durablement sur le même appareil.",
          "Aucune playlist incluse : vous devez déjà détenir un lien M3U ou des codes Xtream pour afficher des vidéos.",
        ],
        tip: "Si vous possédez déjà votre lien M3U ou vos identifiants Xtream actifs, suivez directement [notre guide d'activation étape par étape](/blog/ibo-player-pro-activation-guide-etape-par-etape) et consultez nos [vérifications de paiement et PayPal](/blog/ibo-player-pro-activation-paypal-paiement) avant validation.",
      },
      {
        heading: '2. Les abonnements compatibles 12 mois : Basic, Premium et VIP',
        paragraphs: [
          "Pour alimenter un lecteur vide en programmes quotidiens (chaînes en direct, cinéma, séries, guide EPG et Replay selon formule), un abonnement de contenus distinct est requis. Vous pouvez consulter [nos trois formules d’abonnement IPTV 12 mois](https://iboplayerpro.store/) présentées sur la page principale :",
        ],
        image: '/src/assets/images/ibo_trial_timeline_pricing_1797105635782.jpg',
        imageAlt: 'Frise visuelle minimaliste sombre illustrant le passage de la période de test vers le choix de formule annuelle ou à vie',
        imageCaption: "Clarifier son besoin après l'essai de 7 jours : simple déblocage logiciel ou souscription d'une offre de contenus 12 mois.",
        bullets: [
          "Formule Basic (39,99 € / 12 mois) : +15 000 chaînes, +80 000 films, +10 000 séries, qualité HD & Full HD, compatible Smart TV / Android / Apple / PC, support 7j/7.",
          "Formule Premium (49,99 € / 12 mois) : +40 000 chaînes, +120 000 films, +15 000 séries, HD / Full HD & 4K UHD, Replay (Catch-Up) et Guide TV (EPG), assistance 24h/24.",
          "Formule VIP (59,99 € / 12 mois) : +50 000 chaînes, +150 000 films, +22 000 séries, Ultra HD 4K / FHD native, technologie Anti-Freeze, bouquets sport et cinéma, support VIP prioritaire 24h/24 et 7j/7.",
        ],
      },
      {
        heading: 'Arbre de choix : que devez-vous commander selon votre cas ?',
        paragraphs: [
          "Identifiez votre situation exacte parmi ces quatre scénarios concrets pour éviter toute dépense inutile :",
        ],
        subsections: [
          {
            subheading: 'Scénario A : Vous avez déjà une playlist M3U ou Xtream qui fonctionne bien',
            paragraphs: [
              "Vous n'avez besoin ni d'un second abonnement, ni des offres Basic/Premium/VIP. Rendez-vous simplement sur [notre espace Activation](/activation) pour activer la licence MAC de votre téléviseur à 5 € (12 mois) ou 10 € (à vie), puis suivez [notre tutoriel d'importation de playlist](/blog/ajouter-configurer-playlist-ibo-player-pro).",
            ],
          },
          {
            subheading: 'Scénario B : Vous démarrez de zéro sans aucune playlist',
            paragraphs: [
              "Consultez d'abord les formules Basic (39,99 €), Premium (49,99 €) ou VIP (59,99 €) pour recevoir vos accès M3U et Xtream Codes à charger dans le lecteur. Pour mieux situer un lecteur universel face aux offres de services externes, voyez aussi notre comparatif [Atlas Pro et IBO Player Pro : différences entre lecteur et service](/blog/atlas-pro-et-ibo-player-pro-differences). Gardez à l'esprit que passé les 7 jours d'essai gratuit de l'application sur votre TV, l'activation de licence MAC du lecteur (5 € ou 10 €) reste requise pour continuer d'ouvrir l'application.",
            ],
          },
          {
            subheading: 'Scénario C : Vous équipez deux téléviseurs dans le même foyer',
            paragraphs: [
              "Chaque téléviseur possède sa propre adresse MAC : prévoyez une activation MAC pour chacun des écrans utilisés durablement. Côté contenus, évitez de lire deux flux exactement au même instant sur deux écrans si votre abonnement prévoit une seule connexion simultanée (voir [multi-écrans et règle 1 MAC/écran](/blog/ibo-pro-smart-player-compatibilite-fonctionnement)).",
            ],
          },
          {
            subheading: 'Scénario D : Vous êtes encore durant les 7 premiers jours gratuits',
            paragraphs: [
              "Profitez d'abord de la semaine gratuite pour tester la qualité de votre connexion Internet (câble RJ45 ou Wi-Fi 5 GHz) et la réactivité de votre Smart TV. Si besoin, notre support francophone vous aide à clarifier votre choix avant toute validation.",
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        question: 'L’activation à 10 € à vie inclut-elle les chaînes TV ou la VOD ?',
        answer:
          "Non. Comme précisé sur la page Activation, le tarif de 5 € (12 mois) ou 10 € (à vie) couvre uniquement la licence d'utilisation du lecteur IBO Player Pro pour votre adresse MAC. Il ne contient aucune chaîne.",
      },
      {
        question: 'Si je souscris une formule Basic, Premium ou VIP, l’application est-elle activée automatiquement à vie ?',
        answer:
          "La formule 12 mois fournit votre abonnement de contenus (chaînes, films, séries en M3U et Xtream). De son côté, le logiciel lecteur possède sa propre période d'essai de 7 jours puis son activation MAC sur /activation ; en cas de doute sur votre configuration, contactez notre support avant commande.",
      },
      {
        question: 'Les abonnements Basic, Premium et VIP fonctionnent-ils sur IBO Player Pro ?',
        answer:
          "Oui, les trois formules 12 mois proposées sont livrées avec des accès compatibles M3U, Xtream Codes et Smart TV prêts à être saisis dans IBO Player Pro.",
      },
      {
        question: 'La licence MAC ou l’abonnement peuvent-ils être utilisés sans internet ?',
        answer:
          "Non, le lecteur et les flux exigent une connexion Internet stable (débit recommandé d'au moins 25 Mb/s pour la 4K UHD).",
      },
      {
        question: 'Peut-on poser une question avant de choisir entre activation et formule complète ?',
        answer:
          "Oui, notre assistance répond 7j/7 via [la page Contact](/contact), par e-mail à supportibopalyerpro@gmail.com ou par WhatsApp.",
      },
    ],
    conclusion: [
      "Distinguer nettement la licence logicielle du lecteur (5 € ou 10 € par adresse MAC) de l'abonnement de contenus 12 mois (Basic 39,99 €, Premium 49,99 € ou VIP 59,99 €) permet d'installer votre téléviseur dans les meilleures conditions, sans attente irréaliste.",
      "Selon votre point de départ, vous pouvez [voir les offres disponibles sur la page d'accueil](https://iboplayerpro.store/) ou procéder directement à l'activation MAC de votre écran.",
    ],
    cta: {
      heading: 'Comparez nos formules IPTV 12 mois ou activez votre lecteur',
      description:
        "Accédez directement à notre grille tarifaire Basic, Premium et VIP ou à la page d'activation MAC.",
      buttonLabel: 'Consulter nos formules',
      secondaryLabel: 'Activation MAC (5 € / 10 €)',
      secondaryPath: '/activation',
    },
    relatedSlugs: [
      'ibo-player-pro-activation-guide-etape-par-etape',
      'ibo-player-pro-gratuit-essai-payant',
      'ibo-player-pro-guide-complet',
    ],
  },
  {
    id: 10,
    slug: 'ibo-player-pro-activation-paypal-paiement',
    cluster: 'activation',
    primaryKeyword: 'ibo player pro activation paypal',
    secondaryKeywords: ['ibo player pro activation', 'ibo player pro code'],
    title: 'IBO Player Pro Activation PayPal : Paiement et Informations à Vérifier',
    seoTitle: 'IBO Player Pro Activation PayPal : Ce qu’il Faut Vérifier',
    metaDescription:
      'Vérifiez les options de paiement et PayPal pour activer IBO Player Pro : fonctionnement du formulaire, protection SSL et contrôles avant règlement.',
    excerpt:
      'Vous souhaitez régler votre activation IBO Player Pro via PayPal ? Vérifiez les modalités réellement configurées sur le site et les précautions de sécurité à suivre.',
    date: '14 Novembre 2026',
    isoDate: '2026-11-14',
    readTime: '9 min de lecture',
    category: 'Paiement & Sécurité',
    image: '/src/assets/images/blog-ibo-player-pro-activation-paypal-paiement.jpg',
    imageAlt: 'Vérification des informations de paiement sécurisé et activation MAC IBO Player Pro',
    introParagraphs: [
      "Rechercher « IBO Player Pro activation PayPal » traduit une préoccupation tout à fait légitime : vouloir encadrer son règlement lors du déblocage d'un téléviseur et s'assurer que le site consulté traite la demande sérieusement. Face à la multiplication de pages copiées ou de revendeurs anonymes, vérifier exactement comment fonctionne la prise en charge du paiement avant de saisir quoi que ce soit est un excellent réflexe.",
      "Par souci d'exactitude absolue, cet article décrit sans détour le fonctionnement réel des formulaires présents sur notre site, distingue les mentions d'information des étapes techniques de validation et détaille les cinq contrôles de sécurité à appliquer avant toute [activation étape par étape](/blog/ibo-player-pro-activation-guide-etape-par-etape).",
    ],
    sections: [
      {
        heading: 'Transparence complète sur les options de paiement du site',
        paragraphs: [
          "Pour éviter toute incompréhension lors de votre passage sur le site, il est important de faire la différence entre les éléments visuels informatifs du pied de page et le comportement effectif des formulaires de commande et d'activation :",
        ],
        diagram: 'payment-ssl-workflow',
        diagramAlt: 'Schéma du processus réel entre saisie HTTPS sur /activation, confirmation support et déblocage MAC',
        diagramCaption: "Circuit transparent : enregistrement du dossier et confirmation avec l'assistance avant règlement final.",
        bullets: [
          "Bandeau d'information en pied de page : le footer du site affiche une mention « Paiements sécurisés » rappelant le chiffrement SSL et présente des logos de moyens de paiement reconnus (PayPal, Mastercard, VISA, Maestro, Apple Pay, Amazon Pay, Google Pay et Stripe).",
          "Fonctionnement technique réel des formulaires : sur la version actuelle de [la page Activation](/activation) comme dans le module de commande d'abonnement, la validation du formulaire enregistre votre demande (adresse MAC, durée 12 mois à 5 € ou à vie à 10 €, ou formule choisie) et génère une référence de suivi de dossier, sans déclencher de redirection automatique vers une page de paiement PayPal en ligne.",
          "Confirmation préalable avec le support : si vous souhaitez impérativement régler par PayPal ou vérifier quel moyen de paiement est actif pour votre dossier au moment de la validation, contactez directement notre équipe avant de finaliser quoi que ce soit.",
        ],
        tip: "Joignez notre équipe francophone via [la page Contact](/contact), par e-mail à supportibopalyerpro@gmail.com ou sur WhatsApp afin d'obtenir une confirmation claire sur le règlement avant envoi.",
      },
      {
        heading: 'Checklist de sécurité : 6 points à contrôler avant tout règlement',
        paragraphs: [
          "Que vous régliez une licence d'activation MAC ou un abonnement compatible après échange avec le support, passez systématiquement en revue cette liste de vérification :",
        ],
        table: {
          caption: 'Contrôles de sécurité obligatoires avant de valider une activation MAC',
          headers: ['Point de contrôle', 'Ce qu’il faut vérifier', 'Pourquoi c’est important'],
          rows: [
            ['Adresse web et SSL', 'Présence de https:// et du cadenas de sécurité dans le navigateur', 'Garantit une connexion chiffrée et évite les pages non sécurisées'],
            ['Exactitude de l’adresse MAC', '6 paires hexadécimales (aa:bb:cc:00:00:00), sans 0/O inversés', 'Une faute d’un seul caractère envoie la licence vers un autre appareil'],
            ['MAC vs Device Key', 'Ne jamais saisir la Device Key dans le champ Adresse MAC', 'L’activation porte uniquement sur le Device ID (MAC)'],
            ['Nature de la commande', 'Licence MAC (5 € / 10 €) ≠ Abonnement IPTV (39,99 € à 59,99 €)', 'Évite d’attendre des chaînes après avoir acheté uniquement le lecteur'],
            ['Référence de suivi', 'Conserver le numéro de dossier généré par le formulaire', 'Accélère tout échange ultérieur avec le support en cas d’ajustement'],
            ['Tarifs suspects ailleurs', 'Se méfier des promesses « gratuit / cassé » avec APK à télécharger', 'Les faux sites utilisent souvent des APK altérés ou des codes invalides'],
          ],
        },
        steps: [
          "Vérifiez que l'adresse dans la barre de votre navigateur commence bien par https:// avec un certificat valide.",
          "Prenez une photo de l'écran Account / Info de votre téléviseur pour comparer caractère par caractère l'adresse MAC relevée (voir [les codes IBO Player Pro](/blog/ibo-player-pro-code-trouver-utiliser)).",
          "Ne partagez jamais de mots de passe bancaires, de codes SMS ou d'identifiants personnels par messagerie.",
          "Conservez précieusement la référence générée sur [la page Activation](/activation) et précisez votre souhait de règlement lors de l'échange avec l'assistance.",
          "Une fois l'activation confirmée côté serveur (sous 5 à 15 minutes après validation), fermez complètement l'application sur la TV puis relancez-la pour vérifier la disparition du compteur d'essai.",
        ],
      },
      {
        heading: 'Comment repérer les arnaques liées au paiement d’IBO Player Pro ?',
        paragraphs: [
          "Plusieurs signaux doivent immédiatement vous alerter lorsque vous comparez des pages sur Internet :",
        ],
        subsections: [
          {
            subheading: 'Promesses « activation à vie + chaînes gratuites à 5 € »',
            paragraphs: [
              "Aucune offre sérieuse ne fournit légalement et durablement à la fois la licence logicielle et des dizaines de milliers de chaînes 4K pour quelques euros. Derrière ces annonces se cachent généralement soit des malentendus volontaires sur le fait que le lecteur est vide, soit des accès instables coupés après quelques jours.",
            ],
          },
          {
            subheading: 'Absence de coordonnées vérifiables ou support introuvable',
            paragraphs: [
              "Avant toute démarche, vérifiez l'existence d'un point de contact clair (e-mail, formulaire de support, numéro de suivi). Sur notre plateforme, l'assistance répond 7j/7 par e-mail à supportibopalyerpro@gmail.com et via WhatsApp.",
            ],
          },
        ],
      },
      {
        heading: 'Rappel des tarifs affichés sur la plateforme',
        paragraphs: [
          "Pour une visibilité sans ambiguïté, deux grilles tarifaires coexistent sur le site selon votre besoin : d'une part l'activation MAC du lecteur (5 € pour 12 mois ou 10 € à vie sur /activation), et d'autre part [nos formules 12 mois compatibles](https://iboplayerpro.store/) (Basic à 39,99 €, Premium à 49,99 € et VIP à 59,99 €) destinées à ceux qui recherchent également une offre de contenus prête à charger.",
        ],
      },
    ],
    faqs: [
      {
        question: 'Le paiement PayPal est-il automatiquement déclenché sur /activation ?',
        answer:
          "Non. Le formulaire de la page Activation enregistre actuellement votre demande et génère une référence de dossier sans passerelle de paiement PayPal automatisée en ligne. Confirmez la modalité de règlement disponible avec notre support avant de finaliser.",
      },
      {
        question: 'Pourquoi les logos PayPal et cartes apparaissent-ils en bas du site ?',
        answer:
          "Le bandeau en pied de page informe sur le chiffrement SSL et les réseaux de paiement compatibles avec l'écosystème, tandis que la prise en charge effective de votre dossier passe par l'enregistrement sur formulaire suivi de la confirmation du support.",
      },
      {
        question: 'Quels sont les tarifs affichés pour l’activation sur le site ?',
        answer:
          "Deux options sont proposées sur [la page Activation](/activation) : 5 € pour 12 mois et 10 € pour une activation à vie par adresse MAC.",
      },
      {
        question: 'Que faire si j’ai déjà envoyé ma demande sur /activation avec une erreur de MAC ?',
        answer:
          "Contactez immédiatement l'assistance à supportibopalyerpro@gmail.com ou sur WhatsApp avec votre numéro de référence de dossier et la photo de la bonne adresse MAC.",
      },
      {
        question: 'Où vérifier nos formules 12 mois complètes si je n’ai pas encore d’abonnement ?',
        answer:
          "Vous pouvez [voir nos formules 12 mois compatibles](https://iboplayerpro.store/) (Basic à 39,99 €, Premium à 49,99 € et VIP à 59,99 €) directement depuis notre page principale.",
      },
    ],
    conclusion: [
      "Avant de régler votre activation via PayPal ou tout autre moyen, contrôlez toujours l'exactitude de votre adresse MAC sur photo, distinguez bien licence logicielle et abonnement de contenus, et confirmez le mode de règlement actif auprès du support officiel.",
      "Pour préparer votre activation ou poser une question sur le règlement, rendez-vous sur [la page Activation](/activation) ou échangez avec notre équipe via [la page Contact](/contact).",
    ],
    cta: {
      heading: 'Vérifiez vos options avant de finaliser',
      description:
        "Consultez nos offres sur la page principale ou joignez notre support 7j/7 pour confirmer votre modalité de règlement.",
      buttonLabel: 'Découvrir nos offres',
      secondaryLabel: 'Contacter le support',
      secondaryPath: '/contact',
    },
    relatedSlugs: [
      'ibo-player-pro-activation-guide-etape-par-etape',
      'ibo-player-pro-activation-abonnement-differences',
      'resoudre-problemes-activation-ibo-player-pro',
    ],
  },
];
