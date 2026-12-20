import type React from 'react';
import type { BlogArticle } from './data/articleTypes';
import type { PricingPlan } from './data/plans';
import type { LegalSlug } from './pages/LegalInfoPage';
import { ARTICLE_CLUSTER_BY_SLUG, type ArticleClusterId } from './data/articleClusters';

export const LEGAL_SLUG_BY_PATH: Record<string, LegalSlug> = {
  '/a-propos': 'a-propos',
  '/confidentialite': 'confidentialite',
  '/livraison-activation': 'livraison-activation',
  '/conditions': 'conditions',
};

export type RouteMatch =
  | { kind: 'home' }
  | { kind: 'activation'; Component: React.ComponentType<{ onNavigate: (path: string, hash?: string) => void }> }
  | { kind: 'blog'; Component: React.ComponentType<{ onNavigate: (path: string) => void }> }
  | {
      kind: 'article';
      Component: React.ComponentType<{ article: BlogArticle; onNavigate: (path: string, hash?: string) => void }>;
      article: BlogArticle;
    }
  | { kind: 'contact'; Component: React.ComponentType<{ onNavigate: (path: string, hash?: string) => void }> }
  | { kind: 'help'; Component: React.ComponentType<{ onNavigate: (path: string, hash?: string) => void }> }
  | {
      kind: 'legal';
      Component: React.ComponentType<{ slug: LegalSlug; onNavigate: (path: string, hash?: string) => void }>;
      slug: LegalSlug;
    };

type OrderModalComponent = React.ComponentType<{
  plan: PricingPlan | null;
  onClose: () => void;
  onGoToActivation: () => void;
}>;

let cachedActivation: React.ComponentType<{ onNavigate: (path: string, hash?: string) => void }> | null = null;
let cachedBlog: React.ComponentType<{ onNavigate: (path: string) => void }> | null = null;
let cachedArticlePage: React.ComponentType<{
  article: BlogArticle;
  onNavigate: (path: string, hash?: string) => void;
}> | null = null;
const cachedArticlesBySlug = new Map<string, BlogArticle>();
const loadedClusters = new Set<ArticleClusterId>();
let cachedRedirects: Record<string, string> | null = null;
let cachedContact: React.ComponentType<{ onNavigate: (path: string, hash?: string) => void }> | null = null;
let cachedHelpCenter: React.ComponentType<{ onNavigate: (path: string, hash?: string) => void }> | null = null;
let cachedLegal: React.ComponentType<{
  slug: LegalSlug;
  onNavigate: (path: string, hash?: string) => void;
}> | null = null;
let cachedOrderModal: OrderModalComponent | null = null;

async function loadArticleCluster(clusterId: ArticleClusterId): Promise<void> {
  if (loadedClusters.has(clusterId)) return;
  let list: BlogArticle[];
  switch (clusterId) {
    case 1:
      list = (await import('./data/articles-cluster-1')).CLUSTER_1_ARTICLES;
      break;
    case 2:
      list = (await import('./data/articles-cluster-2')).CLUSTER_2_ARTICLES;
      break;
    case 3:
      list = (await import('./data/articles-cluster-3')).CLUSTER_3_ARTICLES;
      break;
    case 4:
      list = (await import('./data/articles-cluster-4')).CLUSTER_4_ARTICLES;
      break;
    case 5:
      list = (await import('./data/articles-cluster-5')).CLUSTER_5_ARTICLES;
      break;
    case 6:
      list = (await import('./data/articles-cluster-6')).CLUSTER_6_ARTICLES;
      break;
  }
  for (const article of list) {
    cachedArticlesBySlug.set(article.slug, article);
  }
  loadedClusters.add(clusterId);
}

export function getCachedArticle(slug: string): BlogArticle | undefined {
  return cachedArticlesBySlug.get(slug);
}

export function normalizeBasePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  const withoutHtml = pathname.replace(/\.html$/, '');
  if (!withoutHtml || withoutHtml === '/index') return '/';
  const clean = withoutHtml.replace(/\/+$/, '') || '/';
  if (clean.startsWith('/blog/') && cachedRedirects) {
    const slug = clean.slice('/blog/'.length);
    const redirectedSlug = cachedRedirects[slug];
    if (redirectedSlug) {
      return `/blog/${redirectedSlug}`;
    }
  }
  return clean;
}

export async function normalizeRoutePath(pathname: string): Promise<string> {
  const clean = normalizeBasePath(pathname);
  if (clean.startsWith('/blog/')) {
    const slug = clean.slice('/blog/'.length);
    // Skip fetching the legacy redirects table when the slug is already canonical
    if (ARTICLE_CLUSTER_BY_SLUG[slug]) {
      return clean;
    }
    if (!cachedRedirects) {
      const { LEGACY_ARTICLE_REDIRECTS } = await import('./data/articleRedirects');
      cachedRedirects = LEGACY_ARTICLE_REDIRECTS;
    }
    if (cachedRedirects[slug]) {
      return `/blog/${cachedRedirects[slug]}`;
    }
  }
  return clean;
}

export async function preloadRoute(pathname: string): Promise<string> {
  const clean = await normalizeRoutePath(pathname);

  if (clean === '/') {
    return clean;
  }
  if (clean === '/activation') {
    if (!cachedActivation) {
      cachedActivation = (await import('./pages/ActivationPage')).ActivationPage;
    }
    return clean;
  }
  if (clean === '/blog') {
    if (!cachedBlog) {
      cachedBlog = (await import('./pages/BlogPage')).BlogPage;
    }
    return clean;
  }
  if (clean.startsWith('/blog/')) {
    const slug = clean.slice('/blog/'.length);
    const clusterId = ARTICLE_CLUSTER_BY_SLUG[slug];
    if (clusterId) {
      const tasks: Promise<unknown>[] = [];
      if (!cachedArticlePage) {
        tasks.push(
          import('./pages/ArticlePage').then((mod) => {
            cachedArticlePage = mod.ArticlePage;
          })
        );
      }
      if (!cachedArticlesBySlug.has(slug)) {
        tasks.push(loadArticleCluster(clusterId));
      }
      if (tasks.length > 0) {
        await Promise.all(tasks);
      }
      return clean;
    }
    if (!cachedBlog) {
      cachedBlog = (await import('./pages/BlogPage')).BlogPage;
    }
    return clean;
  }
  if (clean === '/contact') {
    if (!cachedContact) {
      cachedContact = (await import('./pages/ContactPage')).ContactPage;
    }
    return clean;
  }
  if (clean === '/aide') {
    if (!cachedHelpCenter) {
      cachedHelpCenter = (await import('./pages/HelpCenterPage')).HelpCenterPage;
    }
    return clean;
  }
  if (LEGAL_SLUG_BY_PATH[clean]) {
    if (!cachedLegal) {
      cachedLegal = (await import('./pages/LegalInfoPage')).LegalInfoPage;
    }
    return clean;
  }
  return '/';
}

export function resolveRouteSync(path: string): RouteMatch {
  const clean = normalizeBasePath(path);
  if (clean === '/') {
    return { kind: 'home' };
  }
  if (clean === '/activation' && cachedActivation) {
    return { kind: 'activation', Component: cachedActivation };
  }
  if (clean === '/blog' && cachedBlog) {
    return { kind: 'blog', Component: cachedBlog };
  }
  if (clean.startsWith('/blog/')) {
    const slug = clean.slice('/blog/'.length);
    const article = cachedArticlesBySlug.get(slug);
    if (cachedArticlePage && article) {
      return { kind: 'article', Component: cachedArticlePage, article };
    }
    if (cachedBlog) {
      return { kind: 'blog', Component: cachedBlog };
    }
  }
  if (clean === '/contact' && cachedContact) {
    return { kind: 'contact', Component: cachedContact };
  }
  if (clean === '/aide' && cachedHelpCenter) {
    return { kind: 'help', Component: cachedHelpCenter };
  }
  const legalSlug = LEGAL_SLUG_BY_PATH[clean];
  if (legalSlug && cachedLegal) {
    return { kind: 'legal', Component: cachedLegal, slug: legalSlug };
  }
  return { kind: 'home' };
}

export async function preloadOrderModal(): Promise<OrderModalComponent> {
  if (!cachedOrderModal) {
    cachedOrderModal = (await import('./components/OrderModal')).OrderModal;
  }
  return cachedOrderModal;
}

export function getCachedOrderModal(): OrderModalComponent | null {
  return cachedOrderModal;
}

export async function applySeoForPath(path: string): Promise<void> {
  const [{ applySeo }, { getSeoForPath }] = await Promise.all([
    import('./utils/seo'),
    import('./seo/routeMeta'),
  ]);
  const slug = path.startsWith('/blog/') ? path.slice('/blog/'.length) : undefined;
  const article = slug ? cachedArticlesBySlug.get(slug) : undefined;
  applySeo(getSeoForPath(path, article));
}
