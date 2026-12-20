import fs from 'node:fs';
import { register } from 'node:module';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import React from 'react';
import { renderToString } from 'react-dom/server';
import type { BlogArticle } from '../src/data/articleTypes';
import type { SeoConfig } from '../src/utils/seo';

const SITE_ORIGIN = 'https://iboplayerpro.store';
const HERO_JPG_KEY = 'src/assets/images/ibo-player-pro-4k-multi-ecrans.jpg';
const HERO_WEBP_KEY = 'src/assets/images/ibo-player-pro-4k-multi-ecrans.webp';
const HERO_WEBP_640_KEY = 'src/assets/images/ibo-player-pro-4k-multi-ecrans-640.webp';
const DIST_DIR = path.resolve(process.cwd(), 'dist');
const MANIFEST_PATH = path.join(DIST_DIR, '.vite', 'manifest.json');

interface ViteManifestEntry {
  file: string;
  src?: string;
  imports?: string[];
}

type ViteManifest = Record<string, ViteManifestEntry>;

function loadViteManifest(): ViteManifest {
  if (!fs.existsSync(MANIFEST_PATH)) {
    throw new Error('dist/.vite/manifest.json not found. Run vite build with build.manifest: true first.');
  }
  return JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf-8')) as ViteManifest;
}

function registerAssetLoader(manifest: ViteManifest, rootDir: string) {
  const loaderCode = `
    import path from 'node:path';
    import { fileURLToPath } from 'node:url';

    let manifestData = {};
    let projectRoot = '';

    export function initialize({ manifest, rootDir }) {
      manifestData = manifest || {};
      projectRoot = rootDir || process.cwd();
    }

    const ASSET_RE = /\\.(jpg|jpeg|png|webp|avif|gif|svg)$/i;

    export async function load(url, context, nextLoad) {
      const cleanUrl = url.split('?')[0].split('#')[0];
      if (cleanUrl.startsWith('file://') && ASSET_RE.test(cleanUrl)) {
        const filePath = fileURLToPath(cleanUrl);
        const relPath = path.relative(projectRoot, filePath).split(path.sep).join('/');
        const entry = manifestData[relPath];
        const resolvedUrl = entry?.file ? '/' + entry.file.replace(/^\\/+/, '') : '/' + relPath.replace(/^\\/+/, '');
        return {
          format: 'module',
          shortCircuit: true,
          source: 'export default ' + JSON.stringify(resolvedUrl) + ';',
        };
      }
      return nextLoad(url, context);
    }
  `;

  register(`data:text/javascript;base64,${Buffer.from(loaderCode, 'utf-8').toString('base64')}`, {
    parentURL: pathToFileURL(import.meta.filename).href,
    data: { manifest, rootDir },
  });
}

function escapeAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtmlText(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function replaceMetaByAttr(html: string, attr: 'name' | 'property', key: string, content: string): string {
  const escaped = escapeAttr(content);
  const pattern = new RegExp(`<meta\\s+[^>]*${attr}="${key}"[^>]*>`, 'i');
  const replacement = `<meta ${attr}="${key}" content="${escaped}" />`;
  if (pattern.test(html)) {
    return html.replace(pattern, replacement);
  }
  return html.replace('</head>', `    ${replacement}\n  </head>`);
}

function inlineStylesheet(html: string): string {
  const linkMatch = html.match(/<link\s+rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/i);
  if (!linkMatch) return html;
  const cssRelPath = linkMatch[1].replace(/^\/+/, '');
  const cssAbsPath = path.join(DIST_DIR, cssRelPath);
  if (!fs.existsSync(cssAbsPath)) return html;
  const cssContent = fs.readFileSync(cssAbsPath, 'utf-8');
  return html.replace(linkMatch[0], `<style>${cssContent}</style>`);
}

function getRouteModulePreloads(
  manifest: ViteManifest,
  routePath: string,
  clusterId?: number
): string[] {
  const entryKeys: string[] = [];
  if (routePath === '/activation') entryKeys.push('src/pages/ActivationPage.tsx');
  else if (routePath === '/blog') entryKeys.push('src/pages/BlogPage.tsx');
  else if (routePath.startsWith('/blog/') && clusterId) {
    entryKeys.push('src/pages/ArticlePage.tsx', `src/data/articles-cluster-${clusterId}.ts`);
  } else if (routePath === '/contact') entryKeys.push('src/pages/ContactPage.tsx');
  else if (routePath === '/aide') entryKeys.push('src/pages/HelpCenterPage.tsx');
  else if (['/a-propos', '/confidentialite', '/livraison-activation', '/conditions'].includes(routePath)) {
    entryKeys.push('src/pages/LegalInfoPage.tsx');
  }

  const rootEntryFile = manifest['index.html']?.file;
  const files = new Set<string>();
  const visited = new Set<string>();
  const visit = (key: string) => {
    if (visited.has(key)) return;
    visited.add(key);
    const entry = manifest[key];
    if (!entry?.file) return;
    if (entry.file !== rootEntryFile && entry.file.endsWith('.js')) {
      files.add(`/${entry.file.replace(/^\/+/, '')}`);
    }
    if (entry.imports) {
      for (const imp of entry.imports) visit(imp);
    }
  };
  for (const k of entryKeys) visit(k);
  return [...files];
}

function buildLcpImagePreload(
  routePath: string,
  heroPreload: { jpgUrl: string; webp1280Url: string; webp640Url: string },
  firstBlogImage: string,
  articleImage?: string
): string | null {
  if (routePath === '/') {
    const srcSet = `${heroPreload.webp640Url} 640w, ${heroPreload.webp1280Url} 1280w`;
    return `<link rel="preload" as="image" type="image/webp" imagesrcset="${escapeAttr(srcSet)}" imagesizes="(max-width: 1023px) 100vw, 576px" fetchpriority="high" />`;
  }
  if (routePath === '/blog' && firstBlogImage.endsWith('.jpg')) {
    const base = firstBlogImage.slice(0, -4);
    const srcSet = `${base}-640.webp 640w, ${base}.webp 1280w`;
    return `<link rel="preload" as="image" type="image/webp" imagesrcset="${escapeAttr(srcSet)}" imagesizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 380px" fetchpriority="high" />`;
  }
  if (routePath.startsWith('/blog/') && articleImage?.endsWith('.jpg')) {
    const base = articleImage.slice(0, -4);
    const srcSet = `${base}-640.webp 640w, ${base}.webp 1280w`;
    return `<link rel="preload" as="image" type="image/webp" imagesrcset="${escapeAttr(srcSet)}" imagesizes="(max-width: 896px) 100vw, 860px" fetchpriority="high" />`;
  }
  return null;
}

function buildPageHtml(
  AppComponent: React.ComponentType<{ initialPath?: string }>,
  getSeoForPathFn: (path: string, article?: BlogArticle) => SeoConfig,
  template: string,
  routePath: string,
  heroPreload: { jpgUrl: string; webp1280Url: string; webp640Url: string },
  firstBlogImage: string,
  modulePreloads: string[],
  loadedArticle?: BlogArticle
): string {
  const seo = getSeoForPathFn(routePath, loadedArticle);
  const cleanPath = seo.path === '/' ? '/' : seo.path.replace(/\/+$/, '');
  const canonicalUrl = `${SITE_ORIGIN}${cleanPath}`;
  const ogImage = `${SITE_ORIGIN}${seo.image ?? heroPreload.jpgUrl}`;
  const ogType = seo.type ?? 'website';

  const appHtml = renderToString(<AppComponent initialPath={routePath} />);

  let html = template;

  // Inline stylesheet to eliminate render-blocking CSS request
  html = inlineStylesheet(html);

  // Title
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtmlText(seo.title)}</title>`);

  // Canonical
  const canonicalPattern = /<link\s+rel="canonical"[^>]*>/i;
  const canonicalTag = `<link rel="canonical" href="${escapeAttr(canonicalUrl)}" />`;
  if (canonicalPattern.test(html)) {
    html = html.replace(canonicalPattern, canonicalTag);
  } else {
    html = html.replace('</head>', `    ${canonicalTag}\n  </head>`);
  }

  // Meta description, OpenGraph, Twitter
  html = replaceMetaByAttr(html, 'name', 'description', seo.description);
  html = replaceMetaByAttr(html, 'property', 'og:type', ogType);
  html = replaceMetaByAttr(html, 'property', 'og:title', seo.title);
  html = replaceMetaByAttr(html, 'property', 'og:description', seo.description);
  html = replaceMetaByAttr(html, 'property', 'og:url', canonicalUrl);
  html = replaceMetaByAttr(html, 'property', 'og:image', ogImage);
  html = replaceMetaByAttr(html, 'name', 'twitter:title', seo.title);
  html = replaceMetaByAttr(html, 'name', 'twitter:description', seo.description);
  html = replaceMetaByAttr(html, 'name', 'twitter:image', ogImage);

  // Unified @graph JSON-LD (single script tag per page)
  html = html.replace(/<script\s+type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/gi, '');
  if (seo.jsonLd) {
    const ldPayload = Array.isArray(seo.jsonLd)
      ? { '@context': 'https://schema.org', '@graph': seo.jsonLd }
      : { '@context': 'https://schema.org', ...seo.jsonLd };
    const ldTag = `<script type="application/ld+json" id="seo-jsonld">${JSON.stringify(ldPayload)}</script>`;
    html = html.replace('</head>', `    ${ldTag}\n  </head>`);
  }

  // Inject SSR rendered body
  html = html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

  // Place LCP image preload BEFORE font preloads so it receives earliest network priority
  const lcpPreloadTag = buildLcpImagePreload(routePath, heroPreload, firstBlogImage, loadedArticle?.image);
  if (lcpPreloadTag) {
    const firstFontPreload = /<link\s+rel="preload"\s+as="font"/i;
    if (firstFontPreload.test(html)) {
      html = html.replace(firstFontPreload, `${lcpPreloadTag}\n    $&`);
    } else if (/<script\s+type="module"/i.test(html)) {
      html = html.replace(/<script\s+type="module"/i, `${lcpPreloadTag}\n    $&`);
    } else {
      html = html.replace('</head>', `    ${lcpPreloadTag}\n  </head>`);
    }
  }

  // Modulepreload route-specific lazy JS chunks in parallel with index bundle
  if (modulePreloads.length > 0 && /<script\s+type="module"/i.test(html)) {
    const tags = modulePreloads
      .map((href) => `<link rel="modulepreload" crossorigin href="${escapeAttr(href)}" />`)
      .join('\n    ');
    html = html.replace(/<script\s+type="module"/i, `${tags}\n    $&`);
  }

  return html;
}

async function run() {
  const indexHtmlPath = path.join(DIST_DIR, 'index.html');
  if (!fs.existsSync(indexHtmlPath)) {
    throw new Error('dist/index.html not found. Run vite build first.');
  }

  const manifest = loadViteManifest();
  const heroJpgEntry = manifest[HERO_JPG_KEY];
  const heroWebpEntry = manifest[HERO_WEBP_KEY];
  const heroWebp640Entry = manifest[HERO_WEBP_640_KEY];
  if (!heroJpgEntry?.file || !heroWebpEntry?.file || !heroWebp640Entry?.file) {
    throw new Error(`Hero entries ("${HERO_JPG_KEY}", "${HERO_WEBP_KEY}", "${HERO_WEBP_640_KEY}") not found in Vite manifest.`);
  }
  const heroPreload = {
    jpgUrl: `/${heroJpgEntry.file.replace(/^\/+/, '')}`,
    webp1280Url: `/${heroWebpEntry.file.replace(/^\/+/, '')}`,
    webp640Url: `/${heroWebp640Entry.file.replace(/^\/+/, '')}`,
  };

  registerAssetLoader(manifest, process.cwd());
  const [
    { default: App },
    { preloadRoute, getCachedArticle },
    { getAllStaticRoutes, getSeoForPath },
    { ARTICLE_SUMMARIES },
    { ARTICLE_CLUSTER_BY_SLUG },
  ] = await Promise.all([
    import('../src/App'),
    import('../src/routeLoader'),
    import('../src/seo/routeMeta'),
    import('../src/data/articleIndex'),
    import('../src/data/articleClusters'),
  ]);

  const firstBlogImage =
    [...ARTICLE_SUMMARIES].sort((a, b) => b.isoDate.localeCompare(a.isoDate))[0]?.image ?? '';

  const template = fs.readFileSync(indexHtmlPath, 'utf-8');
  const routes = getAllStaticRoutes();

  for (const route of routes) {
    await preloadRoute(route);
    const slug = route.startsWith('/blog/') ? route.slice('/blog/'.length) : undefined;
    const loadedArticle = slug ? getCachedArticle(slug) : undefined;
    const clusterId = slug ? ARTICLE_CLUSTER_BY_SLUG[slug] : undefined;
    const modulePreloads = getRouteModulePreloads(manifest, route, clusterId);
    const renderedHtml = buildPageHtml(
      App,
      getSeoForPath,
      template,
      route,
      heroPreload,
      firstBlogImage,
      modulePreloads,
      loadedArticle
    );
    if (route === '/') {
      fs.writeFileSync(indexHtmlPath, renderedHtml, 'utf-8');
    } else {
      const relativeHtmlPath = `${route.replace(/^\//, '')}.html`;
      const targetFile = path.join(DIST_DIR, relativeHtmlPath);
      fs.mkdirSync(path.dirname(targetFile), { recursive: true });
      fs.writeFileSync(targetFile, renderedHtml, 'utf-8');
    }
  }

  console.log(`Prerendered ${routes.length} static routes into dist/. Hero WebP preload: ${heroPreload.webp640Url}, ${heroPreload.webp1280Url}`);
}

run();
