export type ArticleCluster =
  | 'guides'
  | 'activation'
  | 'apk-installation'
  | 'playlist-configuration'
  | 'smart-tv-compatibilite'
  | 'comparatifs-faq';

export interface ArticleSubSection {
  subheading: string;
  paragraphs: string[];
  bullets?: string[];
  steps?: string[];
}

export interface ArticleComparisonTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export type ArticleDiagramKind =
  | 'four-pillars'
  | 'mac-hex-anatomy'
  | 'dual-mac-conflict'
  | 'activation-vs-sub'
  | 'payment-ssl-workflow'
  | 'store-paths'
  | 'legacy-tv-hdmi-bridge'
  | 'mobile-bandwidth-data'
  | 'fr-glossary-map'
  | 'xmltv-epg-anatomy'
  | 'reload-vs-change'
  | 'error-triage-flow'
  | 'tv-remote-ergonomics'
  | 'multiscreen-mac-matrix'
  | 'trial-7day-plan'
  | 'forum-filter-grid'
  | 'player-vs-ecosystem';

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  steps?: string[];
  table?: ArticleComparisonTable;
  subsections?: ArticleSubSection[];
  tip?: string;
  image?: string;
  imageAlt?: string;
  imageCaption?: string;
  diagram?: ArticleDiagramKind;
  diagramAlt?: string;
  diagramCaption?: string;
}

export interface ArticleFaqItem {
  question: string;
  answer: string;
}

export interface ArticleCta {
  heading: string;
  description: string;
  buttonLabel: string;
  secondaryLabel?: string;
  secondaryPath?: string;
}

export interface BlogArticle {
  id: number;
  slug: string;
  cluster: ArticleCluster;
  primaryKeyword: string;
  secondaryKeywords: string[];
  title: string;
  seoTitle: string;
  metaDescription: string;
  excerpt: string;
  date: string;
  isoDate: string;
  readTime: string;
  category: string;
  image: string;
  imageAlt: string;
  introParagraphs: string[];
  sections: ArticleSection[];
  faqs: ArticleFaqItem[];
  conclusion: string[];
  cta: ArticleCta;
  relatedSlugs: [string, string, string];
}
