export interface PreviewArticleCard {
  slug: string;
  title: string;
  date: string;
  readTime: string;
  excerpt: string;
  image: string;
  imageAlt: string;
}

export const HOME_PREVIEW_ARTICLES: PreviewArticleCard[] = [
  {
    slug: 'ibo-player-pro-activation-abonnement-differences',
    title: 'IBO Player Pro : Activation, Abonnement et Différences à Comprendre',
    date: '17 Novembre 2026',
    readTime: '7 min de lecture',
    excerpt:
      'Lecteur vide, licence par adresse MAC à 5 €/10 € ou abonnement IPTV 12 mois avec chaînes et VOD : clarifiez définitivement ce que couvre chaque service.',
    image: '/src/assets/images/blog-ibo-player-pro-activation-abonnement-differences.jpg',
    imageAlt: 'Comparaison visuelle entre licence lecteur IBO Player Pro et abonnement IPTV 12 mois',
  },
  {
    slug: 'ibo-player-pro-playlist-guide-complet',
    title: 'IBO Player Pro Playlist : Guide Complet pour Comprendre les Playlists',
    date: '27 Octobre 2026',
    readTime: '9 min de lecture',
    excerpt:
      'Pourquoi IBO Player Pro a besoin d’une playlist, quelles différences techniques séparent M3U et Xtream Codes et quel format privilégier pour la 4K et l’EPG.',
    image: '/src/assets/images/blog-ibo-player-pro-playlist-guide-complet.jpg',
    imageAlt: 'Gestion et structure des playlists M3U et Xtream sur IBO Player Pro',
  },
  {
    slug: 'ibo-player-pro-avis-avantages-limites',
    title: 'IBO Player Pro Avis : Avantages, Limites et Points à Connaître',
    date: '01 Décembre 2026',
    readTime: '7 min de lecture',
    excerpt:
      'Avant d’activer votre téléviseur, passez en revue les avantages concrets d’IBO Player Pro, ses limites structurelles et les vérifications indispensables pendant l’essai.',
    image: '/src/assets/images/blog-ibo-player-pro-avis-avantages-limites.jpg',
    imageAlt: 'Homme installé dans un fauteuil en cuir évaluant attentivement sa télévision en soirée avec carnet et télécommande',
  },
];
