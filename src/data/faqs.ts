export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  bullets?: string[];
}

export const HOME_FAQS: FaqItem[] = [
  {
    id: 'home-faq-1',
    question: 'Qu’est-ce qu’un abonnement IBO Player Pro ?',
    answer:
      "Les recherches « abonnement IBO Player Pro » ou « IBO Player Abonnement » désignent généralement nos formules d'abonnement IPTV 12 mois (chaînes TV en direct, films et séries VOD ainsi que guide des programmes EPG en HD, Full HD et 4K) compatibles avec le lecteur multimédia IBO Player Pro. L'application seule est un lecteur sans contenu inclus (avec essai gratuit de 7 jours), et sa licence d'activation par adresse MAC constitue un service distinct.",
  },
  {
    id: 'home-faq-2',
    question: 'Quel est le prix d’un abonnement IPTV compatible IBO Player Pro ?',
    answer:
      "Nos formules d'abonnement IPTV 12 mois compatibles avec IBO Player Pro sont proposées à 39,99 € (Basic), 49,99 € (Premium 4K avec Replay/EPG) et 59,99 € (VIP avec serveurs haute capacité). Si vous disposez déjà d'une playlist M3U ou Xtream Codes et souhaitez uniquement activer la licence du lecteur, l'activation MAC seule est proposée sur la page Activation (5 € pour 12 mois ou 10 € à vie).",
  },
  {
    id: 'home-faq-3',
    question: 'Quelle est la différence entre les formules BASIC, PREMIUM et VIP ?',
    answer:
      'La formule BASIC couvre les chaînes et contenus essentiels en HD/Full HD. La formule PREMIUM ajoute la qualité 4K UHD, un catalogue étendu (+40 000 chaînes) et la fonction Replay / EPG. La formule VIP offre nos serveurs à bande passante prioritaire, le catalogue maximal et une assistance VIP 24/7.',
  },
  {
    id: 'home-faq-4',
    question: 'Quels appareils sont compatibles avec IBO Player Pro et vos abonnements ?',
    answer:
      'Votre abonnement IBO Player Pro fonctionne avec le lecteur sur Smart TV Samsung (Tizen OS) et LG (webOS), Android TV, Google TV, Xiaomi Mi Box, Nvidia Shield, Amazon Fire TV Stick, Apple TV (tvOS), iPhone/iPad, smartphones Android ainsi que sur PC Windows et Mac.',
  },
  {
    id: 'home-faq-5',
    question: 'Comment choisir entre l’activation MAC et un abonnement 12 mois ?',
    answer:
      "Si vous avez déjà vos propres identifiants M3U ou Xtream Codes, seule l'activation MAC du lecteur (5 € ou 10 €) suffit après les 7 jours d'essai. Si vous recherchez les chaînes, films et séries, sélectionnez une formule Basic, Premium ou VIP dans la grille tarifaire ci-dessus puis cliquez sur « Commencez » en indiquant votre e-mail de réception (et votre adresse MAC si vous utilisez déjà l'application).",
  },
  {
    id: 'home-faq-6',
    question: 'Quel est le délai de mise en service ?',
    answer:
      "Une fois votre demande confirmée, la mise en service et l'envoi de vos identifiants (lien M3U, Xtream Codes ou configuration sur votre adresse MAC) sont traités en quelques minutes par notre équipe d'assistance.",
  },
  {
    id: 'home-faq-7',
    question: 'Que faire si certaines chaînes ne se chargent pas ?',
    answer:
      "En cas de blocage ponctuel, quelques vérifications simples permettent de rétablir la lecture immédiatement :",
    bullets: [
      'Vérifiez la stabilité de votre connexion Internet (Ethernet ou Wi-Fi 5 GHz recommandé).',
      'Assurez-vous que votre adresse MAC / Device ID est correctement activée et à jour.',
      'Redémarrez votre téléviseur ou boîtier et actualisez la playlist depuis les paramètres.',
      'Contactez notre support client 7j/7 par WhatsApp ou e-mail si le souci persiste.',
    ],
  },
];

export const ACTIVATION_FAQS: FaqItem[] = [
  {
    id: 'act-faq-1',
    question: "Qu'est-ce que l'activation IBO Player Pro ?",
    answer:
      "L'application IBO Player Pro propose une période d'essai gratuite de 7 jours après installation. L'activation permet de débloquer pour 12 mois ou de façon permanente la licence d'utilisation liée à l'adresse MAC de votre appareil.",
  },
  {
    id: 'act-faq-2',
    question: "Quelle est la différence entre l'activation 12 mois et l'activation à vie ?",
    answer:
      "L'activation 12 mois (5 €) débloque le lecteur pendant un an. L'activation à vie (10 €) active votre adresse MAC de façon permanente sans aucun frais de renouvellement ultérieur.",
  },
  {
    id: 'act-faq-3',
    question: "L'activation comprend-elle un abonnement IPTV ?",
    answer:
      "Non. L'activation (5 € / 10 €) concerne uniquement la licence du lecteur multimédia IBO Player Pro. Si vous recherchez un IPTV abonnement complet avec chaînes, films et séries, choisissez l'une de nos formules 12 mois (39,99 € à 59,99 €) sur la page d'accueil.",
  },
  {
    id: 'act-faq-4',
    question: 'Sur quels appareils fonctionne IBO Player Pro ?',
    answer:
      'Vous pouvez activer IBO Player Pro sur Samsung Smart TV, LG Smart TV, Android TV, Google TV, Amazon Fire TV Stick, Apple TV, iOS, Windows et macOS.',
  },
  {
    id: 'act-faq-5',
    question: 'Comment activer mon application ?',
    answer:
      "Ouvrez IBO Player Pro sur votre écran afin de relever l'adresse MAC affichée (format aa:bb:cc:00:00:00), saisissez-la dans le formulaire ci-dessus, choisissez la durée (12 mois ou à vie) et validez votre demande.",
  },
  {
    id: 'act-faq-6',
    question: "Combien de temps prend l'activation ?",
    answer:
      "Le traitement d'activation est rapide : votre licence est généralement active sous 5 à 15 minutes après validation. Il suffit ensuite de relancer l'application sur votre téléviseur.",
  },
];

export const HELP_CENTER_FAQS: FaqItem[] = [
  {
    id: 'help-faq-1',
    question: 'Où trouver l’adresse MAC et la Device Key de mon appareil ?',
    answer:
      'Ouvrez IBO Player Pro sur votre téléviseur ou boîtier : votre adresse MAC (format aa:bb:cc:00:00:00) et votre clé d’appareil s’affichent directement sur l’écran d’accueil ou dans la rubrique Informations / Settings du lecteur.',
  },
  {
    id: 'help-faq-2',
    question: 'Quelle page utiliser entre Activation et les formules d’abonnement ?',
    answer:
      'Utilisez la page Activation (5 € pour 12 mois ou 10 € à vie) si vous possédez déjà votre propre playlist M3U ou Xtream Codes et souhaitez uniquement débloquer la licence du lecteur. Choisissez une formule 12 mois sur la page d’accueil (39,99 € à 59,99 €) si vous recherchez un abonnement IPTV compatible.',
  },
  {
    id: 'help-faq-3',
    question: 'IBO Player Pro contient-il des chaînes ou films dès le téléchargement ?',
    answer:
      'Non. IBO Player Pro est uniquement un lecteur multimédia livré vide après installation. Aucune chaîne TV, aucun film et aucune série ne sont préchargés dans l’application.',
  },
  {
    id: 'help-faq-4',
    question: 'Que vérifier avant de contacter le support technique en cas de coupure ?',
    answer:
      'Vérifiez d’abord la connexion réseau (câble Ethernet RJ45 ou Wi-Fi 5 GHz recommandé), contrôlez que la période d’essai de 7 jours n’est pas expirée, puis rechargez votre playlist et redémarrez complètement votre téléviseur ou boîtier.',
  },
  {
    id: 'help-faq-5',
    question: 'Où retrouver l’ensemble des tutoriels détaillés par appareil et erreur ?',
    answer:
      'Chaque thème de ce Centre d’aide renvoie vers nos 30 guides pratiques détaillés dans la section Blog, classés par installation, activation MAC, configuration de playlist, compatibilité Smart TV et dépannage.',
  },
];

