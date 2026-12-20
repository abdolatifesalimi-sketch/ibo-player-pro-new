import React, { useEffect, useMemo, useState } from 'react';
import { Home, ChevronRight, Calendar, ArrowRight, ChevronLeft } from 'lucide-react';
import { ARTICLE_SUMMARIES } from '../data/articleIndex';
import { ResponsivePicture } from '../components/ResponsivePicture';

interface BlogPageProps {
  onNavigate: (path: string) => void;
}

const ITEMS_PER_PAGE = 6;

function getPageFromSearch(totalPages: number): number {
  if (typeof window === 'undefined') return 1;
  const raw = new URLSearchParams(window.location.search).get('page');
  const parsed = raw ? Number.parseInt(raw, 10) : 1;
  if (!Number.isFinite(parsed) || parsed < 1 || parsed > totalPages) return 1;
  return parsed;
}

export function BlogPage({ onNavigate }: BlogPageProps) {
  const sortedArticles = useMemo(
    () => [...ARTICLE_SUMMARIES].sort((a, b) => b.isoDate.localeCompare(a.isoDate)),
    []
  );

  const totalPages = Math.ceil(sortedArticles.length / ITEMS_PER_PAGE);
  const [currentPage, setCurrentPage] = useState<number>(() => getPageFromSearch(totalPages));

  useEffect(() => {
    const syncFromUrl = () => {
      setCurrentPage(getPageFromSearch(totalPages));
    };
    window.addEventListener('popstate', syncFromUrl);
    return () => window.removeEventListener('popstate', syncFromUrl);
  }, [totalPages]);

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const visibleArticles = sortedArticles.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const getPageHref = (page: number) => (page === 1 ? '/blog' : `/blog?page=${page}`);

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
    const targetHref = getPageHref(page);
    if (`${window.location.pathname}${window.location.search}` !== targetHref) {
      window.history.pushState({}, '', targetHref);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-black text-white min-h-[75vh]">
      {/* Breadcrumb bar */}
      <div className="border-b border-neutral-900 bg-[#050505]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-3.5">
          <nav aria-label="Fil d'Ariane" className="flex items-center gap-2 text-xs sm:text-[13px] text-neutral-400">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Home className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Accueil</span>
            </a>
            <ChevronRight className="w-3.5 h-3.5 text-neutral-600" aria-hidden="true" />
            <span className="text-[#ff2b35] font-semibold">Blog</span>
          </nav>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 lg:py-16">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Blog &amp; Guides IBO Player Pro
          </h1>
          <p className="text-sm sm:text-base text-neutral-400 leading-relaxed">
            Retrouvez tous nos tutoriels d’installation, conseils d’optimisation et guides pratiques pour profiter
            pleinement de votre abonnement IPTV avec IBO Player Pro sur l’ensemble de vos appareils.
          </p>
        </div>

        {/* 3-Column Article Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleArticles.map((article, idx) => (
            <article
              key={article.slug}
              className="rounded-xl bg-[#0b0b0b] border border-neutral-800/90 overflow-hidden flex flex-col hover:border-neutral-700 transition-colors group"
            >
              <a
                href={`/blog/${article.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/blog/${article.slug}`);
                }}
                className="block aspect-[16/10] bg-neutral-950 overflow-hidden"
              >
                <ResponsivePicture
                  src={article.image}
                  alt={article.imageAlt}
                  sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 380px"
                  widths={[640, 1280]}
                  width={1280}
                  height={720}
                  priority={idx === 0 ? 'lcp' : idx === 1 ? 'eager' : 'lazy'}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
              </a>

              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-2 text-xs text-neutral-400 mb-3">
                  <Calendar className="w-3.5 h-3.5 text-neutral-500" aria-hidden="true" />
                  <span>{article.date}</span>
                </div>

                <h2 className="text-lg font-bold text-white leading-snug mb-2.5">
                  <a
                    href={`/blog/${article.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/blog/${article.slug}`);
                    }}
                    className="hover:text-[#e50914] transition-colors"
                  >
                    {article.title}
                  </a>
                </h2>

                <p className="text-xs sm:text-[13px] text-neutral-400 leading-relaxed line-clamp-3 mb-5 flex-1">
                  {article.excerpt}
                </p>

                <a
                  href={`/blog/${article.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/blog/${article.slug}`);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#ff2b35] hover:text-[#ff4d4d] transition-colors mt-auto"
                >
                  Lire le guide <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Pagination */}
        <nav aria-label="Pagination du blog" className="mt-14 flex items-center justify-center gap-2">
          {currentPage === 1 ? (
            <span
              aria-disabled="true"
              aria-label="Page précédente"
              className="w-10 h-10 rounded-lg bg-[#141414] border border-neutral-800 text-neutral-300 opacity-40 cursor-not-allowed flex items-center justify-center"
            >
              <ChevronLeft className="w-4 h-4" />
            </span>
          ) : (
            <a
              href={getPageHref(currentPage - 1)}
              onClick={(e) => {
                e.preventDefault();
                handlePageChange(currentPage - 1);
              }}
              aria-label="Page précédente"
              className="w-10 h-10 rounded-lg bg-[#141414] border border-neutral-800 text-neutral-300 hover:border-neutral-600 flex items-center justify-center transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </a>
          )}

          {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((page) => {
            const isActive = page === currentPage;
            return (
              <a
                key={page}
                href={getPageHref(page)}
                onClick={(e) => {
                  e.preventDefault();
                  handlePageChange(page);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`w-10 h-10 rounded-lg text-sm font-bold tabular-nums flex items-center justify-center transition-colors ${
                  isActive
                    ? 'bg-[#e50914] text-white border border-[#e50914]'
                    : 'bg-[#141414] text-neutral-300 border border-neutral-800 hover:border-neutral-600'
                }`}
              >
                {page}
              </a>
            );
          })}

          {currentPage === totalPages ? (
            <span
              aria-disabled="true"
              aria-label="Page suivante"
              className="w-10 h-10 rounded-lg bg-[#141414] border border-neutral-800 text-neutral-300 opacity-40 cursor-not-allowed flex items-center justify-center"
            >
              <ChevronRight className="w-4 h-4" />
            </span>
          ) : (
            <a
              href={getPageHref(currentPage + 1)}
              onClick={(e) => {
                e.preventDefault();
                handlePageChange(currentPage + 1);
              }}
              aria-label="Page suivante"
              className="w-10 h-10 rounded-lg bg-[#141414] border border-neutral-800 text-neutral-300 hover:border-neutral-600 flex items-center justify-center transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </a>
          )}
        </nav>
      </div>
    </div>
  );
}
