export type {
  ArticleCluster,
  ArticleSubSection,
  ArticleSection,
  ArticleFaqItem,
  ArticleCta,
  BlogArticle,
} from './articleTypes';

import { BlogArticle } from './articleTypes';
import { CLUSTER_1_ARTICLES } from './articles-cluster-1';
import { CLUSTER_2_ARTICLES } from './articles-cluster-2';
import { CLUSTER_3_ARTICLES } from './articles-cluster-3';
import { CLUSTER_4_ARTICLES } from './articles-cluster-4';
import { CLUSTER_5_ARTICLES } from './articles-cluster-5';
import { CLUSTER_6_ARTICLES } from './articles-cluster-6';

export const BLOG_ARTICLES: BlogArticle[] = [
  ...CLUSTER_1_ARTICLES,
  ...CLUSTER_2_ARTICLES,
  ...CLUSTER_3_ARTICLES,
  ...CLUSTER_4_ARTICLES,
  ...CLUSTER_5_ARTICLES,
  ...CLUSTER_6_ARTICLES,
];
