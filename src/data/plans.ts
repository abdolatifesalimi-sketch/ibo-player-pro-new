export interface PricingPlan {
  id: 'basic' | 'premium' | 'vip';
  kicker: string;
  price: string;
  numericPrice: string;
  name: string;
  subtitle: string;
  features: string[];
  featured?: boolean;
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'basic',
    kicker: 'ABONNEMENT 12 MOIS – BASIC',
    price: '39,99 €',
    numericPrice: '39.99',
    name: 'IBO PLAYER PRO ABONNEMENT BASIC',
    subtitle: 'Une formule IPTV fiable et adaptée à vos besoins essentiels au quotidien.',
    features: [
      '+15 000 chaînes en direct',
      '+80 000 films à la demande',
      '+10 000 séries complètes',
      'Serveurs stables à chargement rapide',
      'Qualité d’image HD & Full HD',
      'Compatible M3U, Xtream, MAG & Smart TV',
      'Support client réactif 7j/7',
    ],
  },
  {
    id: 'premium',
    kicker: 'ABONNEMENT 12 MOIS – PREMIUM',
    price: '49,99 €',
    numericPrice: '49.99',
    name: 'IBO PLAYER PRO ABONNEMENT PREMIUM',
    subtitle: 'Une expérience IPTV enrichie avec davantage de contenus et la qualité 4K.',
    featured: true,
    features: [
      '+40 000 chaînes internationales',
      '+120 000 films récents et classiques',
      '+15 000 séries & documentaires',
      'Replay (Catch-Up) et Guide TV (EPG)',
      'Diffusion fluide sans coupure',
      'Haute définition Full HD & 4K UHD',
      'Compatible M3U, Xtream Codes & tous appareils',
      'Assistance technique dédiée 24h/24',
    ],
  },
  {
    id: 'vip',
    kicker: 'ABONNEMENT 12 MOIS – VIP',
    price: '59,99 €',
    numericPrice: '59.99',
    name: 'IBO PLAYER PRO ABONNEMENT VIP',
    subtitle: 'La formule IPTV 12 mois la plus complète avec serveurs haute priorité.',
    features: [
      '+50 000 chaînes mondiales',
      '+150 000 films en catalogue VOD',
      '+22 000 séries mises à jour',
      'Replay (Catch-Up) et Guide TV (EPG)',
      'Serveurs haute vitesse faible latence',
      'Technologie Anti-Freeze optimisée',
      'Qualité Ultra HD 4K / FHD native',
      'Bouquets sport et cinéma inclus',
      'Support VIP prioritaire 24h/24 et 7j/7',
    ],
  },
];

export interface ActivationOption {
  id: '12-mois' | 'a-vie';
  label: string;
  price: string;
  numericPrice: string;
  description: string;
}

export const ACTIVATION_OPTIONS: ActivationOption[] = [
  {
    id: '12-mois',
    label: 'Activation 12 Mois – 5€',
    price: '5 €',
    numericPrice: '5.00',
    description:
      "Cette formule vous permet d'activer la licence du lecteur IBO Player Pro pendant une durée de 12 mois à compter de l'activation sur votre appareil.",
  },
  {
    id: 'a-vie',
    label: 'Activation à Vie – 10€',
    price: '10 €',
    numericPrice: '10.00',
    description:
      "Cette formule vous offre une activation définitive (à vie) de l'application IBO Player Pro pour votre adresse MAC, en un seul règlement sans renouvellement.",
  },
];
