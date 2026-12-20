import type { BlogArticle } from '../data/articleTypes';
import { ARTICLE_SUMMARIES, ARTICLE_SUMMARY_BY_SLUG } from '../data/articleIndex';
import { HOME_FAQS, ACTIVATION_FAQS, HELP_CENTER_FAQS } from '../data/faqs';
import { PRICING_PLANS, ACTIVATION_OPTIONS } from '../data/plans';
import { FACEBOOK_URL, INSTAGRAM_URL, PINTEREST_URL, SUPPORT_EMAIL, TIKTOK_URL, WHATSAPP_URL, YOUTUBE_URL } from '../data/contact';
import type { SeoConfig } from '../utils/seo';
import heroOgImage from '../assets/images/ibo-player-pro-4k-multi-ecrans.jpg';

const SITE_ORIGIN = 'https://iboplayerpro.store';
const SITE_URL = `${SITE_ORIGIN}/`;
const ORG_ID = `${SITE_ORIGIN}/#organization`;
const LOGO_ID = `${SITE_ORIGIN}/#logo`;
const WEBSITE_ID = `${SITE_ORIGIN}/#website`;
const PRIMARY_IMAGE_ID = `${SITE_ORIGIN}/#primaryimage`;
const LOGO_URL = `${SITE_ORIGIN}/assets/logo-ibplayer-pro-224.webp`;
const DEFAULT_OG_IMAGE = `${SITE_ORIGIN}${heroOgImage}`;

const OFFER_TITLES: Record<string, string> = {
  basic: 'Formule Basic 12 mois – Abonnement IPTV compatible IBO Player Pro',
  premium: 'Formule Premium 12 mois – Abonnement IPTV compatible IBO Player Pro',
  vip: 'Formule VIP 12 mois – Abonnement IPTV compatible IBO Player Pro',
};

const DEFAULT_IMAGE_NODE: Record<string, unknown> = {
  '@type': 'ImageObject',
  '@id': PRIMARY_IMAGE_ID,
  inLanguage: 'fr-FR',
  url: DEFAULT_OG_IMAGE,
  contentUrl: DEFAULT_OG_IMAGE,
  width: 1280,
  height: 720,
  caption: 'Présentation 3D IBO Player Pro sur Smart TV 4K, ordinateur portable et smartphone',
};

const ORGANIZATION_NODE: Record<string, unknown> = {
  '@type': 'Organization',
  '@id': ORG_ID,
  name: 'IBO Player Pro',
  url: SITE_URL,
  logo: {
    '@type': 'ImageObject',
    '@id': LOGO_ID,
    inLanguage: 'fr-FR',
    url: LOGO_URL,
    contentUrl: LOGO_URL,
    width: 224,
    height: 224,
    caption: 'IBO Player Pro',
  },
  image: { '@id': LOGO_ID },
  email: SUPPORT_EMAIL,
  description:
    'Plateforme dédiée aux formules IPTV abonnement 4K/Full HD 12 mois et à l’activation de licence IBO Player Pro par adresse MAC.',
  sameAs: [FACEBOOK_URL, YOUTUBE_URL, PINTEREST_URL, INSTAGRAM_URL, TIKTOK_URL],
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer support',
    url: WHATSAPP_URL,
    email: SUPPORT_EMAIL,
    availableLanguage: ['fr'],
  },
};

const WEBSITE_NODE: Record<string, unknown> = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  name: 'IBO Player Pro',
  url: SITE_URL,
  inLanguage: 'fr-FR',
  publisher: { '@id': ORG_ID },
};

export const LEGAL_ROUTES: Record<
  string,
  { slug: 'a-propos' | 'confidentialite' | 'livraison-activation' | 'conditions'; title: string; breadcrumb: string; desc: string }
> = {
  '/a-propos': {
    slug: 'a-propos',
    title: 'À propos d’IBO Player Pro – Lecteur Multimédia & Support',
    breadcrumb: 'À propos d’IBO Player Pro',
    desc: 'Découvrez IBO Player Pro (iboplayerpro.store) : lecteur multimédia sans contenu intégré, activation MAC, offres distinctes et support client 7j/7.',
  },
  '/confidentialite': {
    slug: 'confidentialite',
    title: 'Politique de Confidentialité – IBO Player Pro',
    breadcrumb: 'Politique de Confidentialité',
    desc: 'Consultez la politique de confidentialité d’iboplayerpro.store : protection des données, chiffrement SSL des transactions et gestion des adresses MAC.',
  },
  '/livraison-activation': {
    slug: 'livraison-activation',
    title: 'Livraison et Activation MAC – IBO Player Pro',
    breadcrumb: 'Livraison et Activation',
    desc: 'Tout savoir sur la livraison numérique immédiate de votre IPTV abonnement et les délais d’activation de licence IBO Player Pro par adresse MAC.',
  },
  '/conditions': {
    slug: 'conditions',
    title: 'Conditions Générales de Vente – IBO Player Pro',
    breadcrumb: 'Conditions Générales de Vente',
    desc: 'Consultez les conditions générales d’iboplayerpro.store encadrant nos packs IPTV abonnement 12 mois et nos licences d’activation IBO Player Pro.',
  },
};

export function getAllStaticRoutes(): string[] {
  return [
    '/',
    '/activation',
    '/aide',
    '/blog',
    '/contact',
    ...Object.keys(LEGAL_ROUTES),
    ...ARTICLE_SUMMARIES.map((article) => `/blog/${article.slug}`),
  ];
}

export function getSeoForPath(currentPath: string, loadedArticle?: BlogArticle): SeoConfig {
  if (currentPath === '/') {
    const title = 'IBO Player Pro Abonnement IPTV | Formules 12 mois';
    const description =
      'Découvrez nos formules d’abonnement IPTV compatibles avec IBO Player Pro : Basic, Premium et VIP sur 12 mois dès 39,99 €. Activation MAC séparée.';
    const productId = `${SITE_ORIGIN}/#iptv-abonnement`;
    const webPageId = `${SITE_ORIGIN}/#webpage`;

    return {
      title,
      description,
      path: '/',
      image: heroOgImage,
      jsonLd: [
        ORGANIZATION_NODE,
        WEBSITE_NODE,
        DEFAULT_IMAGE_NODE,
        {
          '@type': 'WebPage',
          '@id': webPageId,
          url: SITE_URL,
          name: title,
          description,
          inLanguage: 'fr-FR',
          isPartOf: { '@id': WEBSITE_ID },
          primaryImageOfPage: { '@id': PRIMARY_IMAGE_ID },
          about: { '@id': productId },
          mainEntity: { '@id': productId },
        },
        {
          '@type': 'Product',
          '@id': productId,
          name: 'IBO Player Pro Abonnement IPTV – Formules 12 mois',
          description:
            'Formules d’abonnement IPTV 12 mois (Basic, Premium et VIP) compatibles avec le lecteur IBO Player Pro sur Smart TV, Android TV, Fire TV Stick, Apple TV et mobile. Licence d’activation MAC vendue séparément.',
          image: { '@id': PRIMARY_IMAGE_ID },
          brand: { '@type': 'Brand', name: 'IBO Player Pro' },
          offers: PRICING_PLANS.map((p) => ({
            '@type': 'Offer',
            name: OFFER_TITLES[p.id] ?? `${p.name} 12 mois`,
            price: p.numericPrice,
            priceCurrency: 'EUR',
            availability: 'https://schema.org/InStock',
            url: `${SITE_ORIGIN}/#tarifs`,
            seller: { '@id': ORG_ID },
          })),
        },
        {
          '@type': 'FAQPage',
          '@id': `${SITE_ORIGIN}/#faq`,
          isPartOf: { '@id': webPageId },
          mainEntity: HOME_FAQS.map((item) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: item.bullets ? `${item.answer} ${item.bullets.join(' ')}` : item.answer,
            },
          })),
        },
      ],
    };
  }

  if (currentPath === '/activation') {
    const title = 'Activation IBO Player Pro – Licence 12 Mois ou à Vie';
    const description =
      'Activez la licence de l’application IBO Player Pro par adresse MAC en quelques minutes : 5 € pour 12 mois ou 10 € à vie sur Smart TV Samsung, LG et Android.';
    const pageUrl = `${SITE_ORIGIN}/activation`;
    const webPageId = `${pageUrl}#webpage`;
    const serviceId = `${pageUrl}#service`;
    const breadcrumbId = `${pageUrl}#breadcrumb`;

    return {
      title,
      description,
      path: '/activation',
      image: heroOgImage,
      jsonLd: [
        ORGANIZATION_NODE,
        WEBSITE_NODE,
        {
          '@type': 'WebPage',
          '@id': webPageId,
          url: pageUrl,
          name: title,
          description,
          inLanguage: 'fr-FR',
          isPartOf: { '@id': WEBSITE_ID },
          breadcrumb: { '@id': breadcrumbId },
          mainEntity: { '@id': serviceId },
        },
        {
          '@type': 'Service',
          '@id': serviceId,
          name: 'Activation de licence IBO Player Pro par adresse MAC',
          description:
            'Activation numérique de la licence du lecteur multimédia IBO Player Pro pour 12 mois (5 €) ou à vie (10 €), hors abonnement IPTV.',
          serviceType: 'Activation licence applicative par adresse MAC',
          provider: { '@id': ORG_ID },
          offers: ACTIVATION_OPTIONS.map((opt) => ({
            '@type': 'Offer',
            name: opt.label,
            price: opt.numericPrice,
            priceCurrency: 'EUR',
            availability: 'https://schema.org/InStock',
            url: pageUrl,
            seller: { '@id': ORG_ID },
          })),
        },
        {
          '@type': 'FAQPage',
          '@id': `${pageUrl}#faq`,
          isPartOf: { '@id': webPageId },
          mainEntity: ACTIVATION_FAQS.map((item) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: { '@type': 'Answer', text: item.answer },
          })),
        },
        {
          '@type': 'BreadcrumbList',
          '@id': breadcrumbId,
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Accueil', item: SITE_URL },
            { '@type': 'ListItem', position: 2, name: 'Activation', item: pageUrl },
          ],
        },
      ],
    };
  }

  if (currentPath === '/blog') {
    const title = 'Guides IPTV & Tutoriels IBO Player Pro';
    const description =
      'Retrouvez nos 30 guides pratiques et tutoriels pour installer, activer, configurer et optimiser IBO Player Pro sur Smart TV, Android TV, Fire TV et mobile.';
    const pageUrl = `${SITE_ORIGIN}/blog`;
    const listId = `${pageUrl}#list`;
    const breadcrumbId = `${pageUrl}#breadcrumb`;

    const sortedSummaries = [...ARTICLE_SUMMARIES].sort((a, b) => b.isoDate.localeCompare(a.isoDate));
    const leadArticle = sortedSummaries[0];
    const leadImageId = leadArticle ? `${SITE_ORIGIN}/blog/${leadArticle.slug}#primaryimage` : undefined;
    const leadImageUrl = leadArticle ? `${SITE_ORIGIN}${leadArticle.image}` : undefined;

    const blogGraph: Record<string, unknown>[] = [
      ORGANIZATION_NODE,
      WEBSITE_NODE,
      ...(leadArticle && leadImageId && leadImageUrl
        ? [
            {
              '@type': 'ImageObject',
              '@id': leadImageId,
              inLanguage: 'fr-FR',
              url: leadImageUrl,
              contentUrl: leadImageUrl,
              width: 1280,
              height: 720,
              caption: leadArticle.imageAlt,
            },
          ]
        : []),
      {
        '@type': 'CollectionPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: title,
        description,
        inLanguage: 'fr-FR',
        isPartOf: { '@id': WEBSITE_ID },
        ...(leadImageId ? { primaryImageOfPage: { '@id': leadImageId } } : {}),
        breadcrumb: { '@id': breadcrumbId },
        mainEntity: { '@id': listId },
      },
      {
        '@type': 'ItemList',
        '@id': listId,
        itemListOrder: 'https://schema.org/ItemListOrderDescending',
        numberOfItems: sortedSummaries.length,
        itemListElement: sortedSummaries.map((article, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: article.title,
          url: `${SITE_ORIGIN}/blog/${article.slug}`,
        })),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': breadcrumbId,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Accueil', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: pageUrl },
        ],
      },
    ];

    return {
      title,
      description,
      path: '/blog',
      image: heroOgImage,
      jsonLd: blogGraph,
    };
  }

  if (currentPath.startsWith('/blog/')) {
    const slug = currentPath.replace('/blog/', '');
    const summary = ARTICLE_SUMMARY_BY_SLUG[slug];
    const article = loadedArticle?.slug === slug ? loadedArticle : undefined;
    if (summary) {
      const seoTitle = summary.seoTitle;
      const metaDesc = summary.metaDescription;
      const articleUrl = `${SITE_ORIGIN}/blog/${summary.slug}`;
      const webPageId = `${articleUrl}#webpage`;
      const breadcrumbId = `${articleUrl}#breadcrumb`;
      const imageId = `${articleUrl}#primaryimage`;
      const articleImageUrl = `${SITE_ORIGIN}${summary.image}`;

      const graph: Record<string, unknown>[] = [
        ORGANIZATION_NODE,
        WEBSITE_NODE,
        {
          '@type': 'ImageObject',
          '@id': imageId,
          inLanguage: 'fr-FR',
          url: articleImageUrl,
          contentUrl: articleImageUrl,
          width: 1280,
          height: 720,
          caption: summary.imageAlt,
        },
        {
          '@type': 'WebPage',
          '@id': webPageId,
          url: articleUrl,
          name: seoTitle,
          description: metaDesc,
          inLanguage: 'fr-FR',
          isPartOf: { '@id': WEBSITE_ID },
          primaryImageOfPage: { '@id': imageId },
          breadcrumb: { '@id': breadcrumbId },
          mainEntity: { '@id': `${articleUrl}#article` },
        },
        {
          '@type': 'BlogPosting',
          '@id': `${articleUrl}#article`,
          url: articleUrl,
          headline: summary.title,
          description: metaDesc,
          datePublished: summary.isoDate,
          dateModified: summary.isoDate,
          inLanguage: 'fr-FR',
          articleSection: summary.category,
          wordCount: summary.wordCount,
          image: { '@id': imageId },
          author: { '@id': ORG_ID },
          publisher: { '@id': ORG_ID },
          mainEntityOfPage: { '@id': webPageId },
          isPartOf: { '@id': WEBSITE_ID },
        },
        {
          '@type': 'BreadcrumbList',
          '@id': breadcrumbId,
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Accueil', item: SITE_URL },
            { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_ORIGIN}/blog` },
            { '@type': 'ListItem', position: 3, name: summary.title, item: articleUrl },
          ],
        },
      ];

      if (article && article.faqs.length > 0) {
        graph.push({
          '@type': 'FAQPage',
          '@id': `${articleUrl}#faq`,
          isPartOf: { '@id': webPageId },
          mainEntity: article.faqs.map((item) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: item.answer.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1'),
            },
          })),
        });
      }

      return {
        title: seoTitle,
        description: metaDesc,
        path: `/blog/${summary.slug}`,
        type: 'article',
        image: summary.image,
        jsonLd: graph,
      };
    }
  }

  if (currentPath === '/aide') {
    const title = 'Centre d’aide IBO Player Pro – Installation, Activation & Support';
    const description =
      'Consultez le Centre d’aide IBO Player Pro : guides d’installation, activation MAC, configuration de playlist M3U/Xtream, compatibilité appareils et support 7j/7.';
    const pageUrl = `${SITE_ORIGIN}/aide`;
    const webPageId = `${pageUrl}#webpage`;
    const breadcrumbId = `${pageUrl}#breadcrumb`;
    return {
      title,
      description,
      path: '/aide',
      image: heroOgImage,
      jsonLd: [
        ORGANIZATION_NODE,
        WEBSITE_NODE,
        {
          '@type': 'WebPage',
          '@id': webPageId,
          url: pageUrl,
          name: title,
          description,
          inLanguage: 'fr-FR',
          isPartOf: { '@id': WEBSITE_ID },
          breadcrumb: { '@id': breadcrumbId },
          about: { '@id': ORG_ID },
        },
        {
          '@type': 'FAQPage',
          '@id': `${pageUrl}#faq`,
          isPartOf: { '@id': webPageId },
          mainEntity: HELP_CENTER_FAQS.map((item) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: item.answer,
            },
          })),
        },
        {
          '@type': 'BreadcrumbList',
          '@id': breadcrumbId,
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Accueil', item: SITE_URL },
            { '@type': 'ListItem', position: 2, name: 'Centre d’aide', item: pageUrl },
          ],
        },
      ],
    };
  }

  if (currentPath === '/contact') {
    const title = 'Contact & Support IPTV – Assistance 7j/7';
    const description =
      'Besoin d’aide pour votre IPTV abonnement ou votre activation MAC IBO Player Pro ? Contactez notre support 7j/7 via WhatsApp ou par formulaire.';
    const pageUrl = `${SITE_ORIGIN}/contact`;
    const breadcrumbId = `${pageUrl}#breadcrumb`;

    return {
      title,
      description,
      path: '/contact',
      image: heroOgImage,
      jsonLd: [
        ORGANIZATION_NODE,
        WEBSITE_NODE,
        {
          '@type': 'ContactPage',
          '@id': `${pageUrl}#webpage`,
          url: pageUrl,
          name: title,
          description,
          inLanguage: 'fr-FR',
          isPartOf: { '@id': WEBSITE_ID },
          breadcrumb: { '@id': breadcrumbId },
          mainEntity: { '@id': ORG_ID },
        },
        {
          '@type': 'BreadcrumbList',
          '@id': breadcrumbId,
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Accueil', item: SITE_URL },
            { '@type': 'ListItem', position: 2, name: 'Contact', item: pageUrl },
          ],
        },
      ],
    };
  }

  if (LEGAL_ROUTES[currentPath]) {
    const info = LEGAL_ROUTES[currentPath];
    const pageUrl = `${SITE_ORIGIN}${currentPath}`;
    const breadcrumbId = `${pageUrl}#breadcrumb`;
    const pageType = currentPath === '/a-propos' ? 'AboutPage' : 'WebPage';

    return {
      title: info.title,
      description: info.desc,
      path: currentPath,
      image: heroOgImage,
      jsonLd: [
        ORGANIZATION_NODE,
        WEBSITE_NODE,
        {
          '@type': pageType,
          '@id': `${pageUrl}#webpage`,
          url: pageUrl,
          name: info.title,
          description: info.desc,
          inLanguage: 'fr-FR',
          isPartOf: { '@id': WEBSITE_ID },
          breadcrumb: { '@id': breadcrumbId },
          about: { '@id': ORG_ID },
          ...(pageType === 'AboutPage' ? { mainEntity: { '@id': ORG_ID } } : {}),
        },
        {
          '@type': 'BreadcrumbList',
          '@id': breadcrumbId,
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Accueil', item: SITE_URL },
            { '@type': 'ListItem', position: 2, name: info.breadcrumb, item: pageUrl },
          ],
        },
      ],
    };
  }

  return {
    title: 'IBO Player Pro Abonnement IPTV | Formules 12 mois',
    description:
      'Découvrez nos formules d’abonnement IPTV compatibles avec IBO Player Pro : Basic, Premium et VIP sur 12 mois dès 39,99 €. Activation MAC séparée.',
    path: '/',
    image: heroOgImage,
  };
}
