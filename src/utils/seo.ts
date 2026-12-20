import heroOgImage from '../assets/images/ibo-player-pro-4k-multi-ecrans.jpg';

export interface SeoConfig {
  title: string;
  description: string;
  path: string;
  type?: 'website' | 'article';
  image?: string;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}

const SITE_ORIGIN = 'https://iboplayerpro.store';
const DEFAULT_IMAGE = `${SITE_ORIGIN}${heroOgImage}`;

function upsertMeta(selector: string, attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function applySeo(config: SeoConfig) {
  const cleanPath = config.path === '/' ? '/' : config.path.replace(/\/+$/, '');
  const canonicalUrl = `${SITE_ORIGIN}${cleanPath}`;
  const ogImage = config.image ? `${SITE_ORIGIN}${config.image}` : DEFAULT_IMAGE;

  document.title = config.title;

  upsertMeta('meta[name="description"]', 'name', 'description', config.description);
  upsertMeta('meta[property="og:title"]', 'property', 'og:title', config.title);
  upsertMeta('meta[property="og:description"]', 'property', 'og:description', config.description);
  upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
  upsertMeta('meta[property="og:type"]', 'property', 'og:type', config.type ?? 'website');
  upsertMeta('meta[property="og:image"]', 'property', 'og:image', ogImage);

  upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', config.title);
  upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', config.description);
  upsertMeta('meta[name="twitter:image"]', 'name', 'twitter:image', ogImage);

  let canonicalLink = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonicalLink) {
    canonicalLink = document.createElement('link');
    canonicalLink.setAttribute('rel', 'canonical');
    document.head.appendChild(canonicalLink);
  }
  canonicalLink.setAttribute('href', canonicalUrl);

  for (const legacyId of ['base-jsonld', 'page-jsonld', 'seo-jsonld']) {
    const existing = document.getElementById(legacyId);
    if (existing) {
      existing.remove();
    }
  }

  if (config.jsonLd) {
    const script = document.createElement('script');
    script.id = 'seo-jsonld';
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(
      Array.isArray(config.jsonLd)
        ? { '@context': 'https://schema.org', '@graph': config.jsonLd }
        : { '@context': 'https://schema.org', ...config.jsonLd }
    );
    document.head.appendChild(script);
  }
}
