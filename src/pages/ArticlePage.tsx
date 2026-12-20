import React from 'react';
import { Home, ChevronRight, Calendar, Clock, ArrowLeft, ArrowRight, HelpCircle } from 'lucide-react';
import type { BlogArticle } from '../data/articleTypes';
import { ARTICLE_SUMMARY_BY_SLUG, type ArticleSummary } from '../data/articleIndex';
import { ResponsivePicture } from '../components/ResponsivePicture';
import { ArticleDiagram } from '../components/ArticleDiagram';

interface ArticlePageProps {
  article: BlogArticle;
  onNavigate: (path: string, hash?: string) => void;
}

const LINK_TOKEN_REGEX = /\[([^\]]+)\]\(([^)]+)\)/g;

function RichText({
  text,
  onNavigate,
}: {
  text: string;
  onNavigate: (path: string, hash?: string) => void;
}) {
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  const regex = new RegExp(LINK_TOKEN_REGEX.source, 'g');

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }

    const label = match[1];
    const href = match[2];
    const key = `${match.index}-${href}`;

    if (href === 'https://iboplayerpro.store/' || href === 'https://iboplayerpro.store') {
      parts.push(
        <a
          key={key}
          href="https://iboplayerpro.store/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="text-[#e50914] hover:text-[#ff4d4d] underline underline-offset-2 font-medium transition-colors"
        >
          {label}
        </a>
      );
    } else if (href.startsWith('https://iboplayerpro.store/#')) {
      const hash = href.replace('https://iboplayerpro.store/', '');
      parts.push(
        <a
          key={key}
          href={href}
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/', hash);
          }}
          className="text-[#e50914] hover:text-[#ff4d4d] underline underline-offset-2 font-medium transition-colors"
        >
          {label}
        </a>
      );
    } else if (href.startsWith('/#')) {
      parts.push(
        <a
          key={key}
          href={href}
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/', href.slice(1));
          }}
          className="text-[#e50914] hover:text-[#ff4d4d] underline underline-offset-2 font-medium transition-colors"
        >
          {label}
        </a>
      );
    } else if (href.startsWith('/')) {
      parts.push(
        <a
          key={key}
          href={href}
          onClick={(e) => {
            e.preventDefault();
            onNavigate(href);
          }}
          className="text-[#e50914] hover:text-[#ff4d4d] underline underline-offset-2 font-medium transition-colors"
        >
          {label}
        </a>
      );
    } else {
      parts.push(
        <a
          key={key}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#e50914] hover:text-[#ff4d4d] underline underline-offset-2 font-medium transition-colors"
        >
          {label}
        </a>
      );
    }

    lastIndex = regex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return <>{parts}</>;
}

export function ArticlePage({ article, onNavigate }: ArticlePageProps) {
  const relatedArticles = article.relatedSlugs
    .map((slug) => ARTICLE_SUMMARY_BY_SLUG[slug])
    .filter((a): a is ArticleSummary => Boolean(a));

  return (
    <div className="bg-black text-white">
      {/* Breadcrumb */}
      <div className="border-b border-neutral-900 bg-[#050505]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-3.5">
          <nav aria-label="Fil d'Ariane" className="flex flex-wrap items-center gap-2 text-xs sm:text-[13px] text-neutral-400">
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
            <a
              href="/blog"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/blog');
              }}
              className="hover:text-white transition-colors"
            >
              Blog
            </a>
            <ChevronRight className="w-3.5 h-3.5 text-neutral-600" aria-hidden="true" />
            <span className="text-[#e50914] font-semibold truncate max-w-[240px] sm:max-w-md">{article.title}</span>
          </nav>
        </div>
      </div>

      <article className="max-w-[860px] mx-auto px-4 sm:px-6 py-12 lg:py-16">
        <a
          href="/blog"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/blog');
          }}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-400 hover:text-white transition-colors mb-6"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Retour aux guides
        </a>

        <div className="flex flex-wrap items-center gap-3 text-xs text-neutral-400 mb-3">
          <span className="text-[#e50914] font-semibold">{article.category}</span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
            {article.date}
          </span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" aria-hidden="true" />
            {article.readTime}
          </span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-extrabold text-white leading-tight mb-6">{article.title}</h1>

        <p className="text-base text-neutral-300 leading-relaxed mb-8">{article.excerpt}</p>

        <div className="rounded-2xl overflow-hidden border border-neutral-800 bg-[#0c0c0c] aspect-video mb-10">
          <ResponsivePicture
            src={article.image}
            alt={article.imageAlt}
            sizes="(max-width: 896px) 100vw, 860px"
            widths={[640, 1280]}
            width={1280}
            height={720}
            priority="lcp"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Introduction */}
        <div className="space-y-4 mb-10">
          {article.introParagraphs.map((p, idx) => (
            <p key={idx} className="text-sm sm:text-base text-neutral-300 leading-relaxed">
              <RichText text={p} onNavigate={onNavigate} />
            </p>
          ))}
        </div>

        {/* Main H2 / H3 Sections */}
        <div className="space-y-10">
          {article.sections.map((section) => (
            <section key={section.heading} className="space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold text-white">{section.heading}</h2>

              {section.paragraphs.map((p, idx) => (
                <p key={idx} className="text-sm sm:text-base text-neutral-300 leading-relaxed">
                  <RichText text={p} onNavigate={onNavigate} />
                </p>
              ))}

              {section.image && (
                <figure className="pt-2">
                  <div className="rounded-xl overflow-hidden border border-neutral-800 bg-[#0c0c0c] aspect-video">
                    <ResponsivePicture
                      src={section.image}
                      alt={section.imageAlt ?? section.heading}
                      sizes="(max-width: 896px) 100vw, 860px"
                      widths={[640, 1280]}
                      width={1280}
                      height={720}
                      priority="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  {section.imageCaption && (
                    <figcaption className="mt-2 text-xs text-neutral-400 leading-relaxed">
                      {section.imageCaption}
                    </figcaption>
                  )}
                </figure>
              )}

              {section.diagram && (
                <figure className="pt-2">
                  <ArticleDiagram kind={section.diagram} title={section.diagramAlt ?? section.heading} />
                  {section.diagramCaption && (
                    <figcaption className="mt-2 text-xs text-neutral-400 leading-relaxed">
                      {section.diagramCaption}
                    </figcaption>
                  )}
                </figure>
              )}

              {section.steps && (
                <ol className="space-y-2.5 pl-5 list-decimal text-sm sm:text-base text-neutral-300">
                  {section.steps.map((step, idx) => (
                    <li key={idx} className="leading-relaxed">
                      <RichText text={step} onNavigate={onNavigate} />
                    </li>
                  ))}
                </ol>
              )}

              {section.bullets && (
                <ul className="space-y-2.5 pl-5 list-disc text-sm sm:text-base text-neutral-300">
                  {section.bullets.map((b, idx) => (
                    <li key={idx} className="leading-relaxed">
                      <RichText text={b} onNavigate={onNavigate} />
                    </li>
                  ))}
                </ul>
              )}

              {section.table && (
                <div className="pt-2">
                  {/* Vue tableau pour tablette et ordinateur */}
                  <div className="hidden md:block overflow-x-auto rounded-xl border border-neutral-800 bg-[#0b0b0b]">
                    <table className="w-full text-left border-collapse text-sm">
                      {section.table.caption && (
                        <caption className="sr-only">{section.table.caption}</caption>
                      )}
                      <thead>
                        <tr className="bg-[#141414] border-b border-neutral-800">
                          {section.table.headers.map((header, idx) => (
                            <th
                              key={idx}
                              scope="col"
                              className="px-4 py-3.5 font-bold text-white align-top whitespace-nowrap first:min-w-[160px]"
                            >
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-neutral-800/80">
                        {section.table.rows.map((row, rowIdx) => (
                          <tr key={rowIdx} className="hover:bg-white/[0.02] transition-colors">
                            {row.map((cell, cellIdx) =>
                              cellIdx === 0 ? (
                                <th
                                  key={cellIdx}
                                  scope="row"
                                  className="px-4 py-3.5 font-semibold text-white align-top"
                                >
                                  <RichText text={cell} onNavigate={onNavigate} />
                                </th>
                              ) : (
                                <td key={cellIdx} className="px-4 py-3.5 text-neutral-300 leading-relaxed align-top">
                                  <RichText text={cell} onNavigate={onNavigate} />
                                </td>
                              )
                            )}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Vue en cartes empilées facile à lire sur mobile */}
                  <div className="md:hidden space-y-3" role="region" aria-label={section.table.caption ?? 'Tableau comparatif'}>
                    {section.table.rows.map((row, rowIdx) => (
                      <div
                        key={rowIdx}
                        className="rounded-xl border border-neutral-800 bg-[#0b0b0b] p-4 space-y-2.5"
                      >
                        <div className="text-sm font-bold text-white border-b border-neutral-800 pb-2">
                          <RichText text={row[0]} onNavigate={onNavigate} />
                        </div>
                        <dl className="space-y-2 text-xs leading-relaxed">
                          {section.table!.headers.slice(1).map((colHeader, colIdx) => (
                            <div key={colIdx} className="space-y-0.5">
                              <dt className="font-semibold text-[#e50914]">{colHeader}</dt>
                              <dd className="text-neutral-300">
                                <RichText text={row[colIdx + 1] ?? ''} onNavigate={onNavigate} />
                              </dd>
                            </div>
                          ))}
                        </dl>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {section.subsections && (
                <div className="space-y-6 pt-2">
                  {section.subsections.map((sub) => (
                    <div key={sub.subheading} className="space-y-3 pl-4 border-l border-neutral-800">
                      <h3 className="text-lg font-bold text-white">{sub.subheading}</h3>
                      {sub.paragraphs.map((p, idx) => (
                        <p key={idx} className="text-sm sm:text-base text-neutral-300 leading-relaxed">
                          <RichText text={p} onNavigate={onNavigate} />
                        </p>
                      ))}
                      {sub.steps && (
                        <ol className="space-y-2 pl-5 list-decimal text-sm sm:text-base text-neutral-300">
                          {sub.steps.map((step, idx) => (
                            <li key={idx} className="leading-relaxed">
                              <RichText text={step} onNavigate={onNavigate} />
                            </li>
                          ))}
                        </ol>
                      )}
                      {sub.bullets && (
                        <ul className="space-y-2 pl-5 list-disc text-sm sm:text-base text-neutral-300">
                          {sub.bullets.map((b, idx) => (
                            <li key={idx} className="leading-relaxed">
                              <RichText text={b} onNavigate={onNavigate} />
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {section.tip && (
                <div className="rounded-xl bg-[#160708] border border-red-900/50 p-4 text-sm text-neutral-200 leading-relaxed">
                  <RichText text={section.tip} onNavigate={onNavigate} />
                </div>
              )}
            </section>
          ))}
        </div>

        {/* Relevant FAQs Section */}
        {article.faqs.length > 0 && (
          <section className="mt-12 pt-8 border-t border-neutral-900 space-y-5">
            <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2.5">
              <HelpCircle className="w-5 h-5 text-[#e50914] shrink-0" aria-hidden="true" />
              <span>Questions fréquentes</span>
            </h2>
            <div className="space-y-4">
              {article.faqs.map((faq) => (
                <div key={faq.question} className="rounded-xl bg-[#0c0c0c] border border-neutral-800/90 p-5 space-y-2">
                  <h3 className="text-base sm:text-lg font-bold text-white">{faq.question}</h3>
                  <p className="text-sm text-neutral-300 leading-relaxed">
                    <RichText text={faq.answer} onNavigate={onNavigate} />
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Conclusion */}
        <section className="mt-10 pt-8 border-t border-neutral-900 space-y-3">
          <h2 className="text-xl sm:text-2xl font-bold text-white">Conclusion</h2>
          {article.conclusion.map((p, idx) => (
            <p key={idx} className="text-sm sm:text-base text-neutral-300 leading-relaxed">
              <RichText text={p} onNavigate={onNavigate} />
            </p>
          ))}
        </section>

        {/* Conversion CTA Section linking to https://iboplayerpro.store/ */}
        <section className="mt-12 rounded-2xl pricing-card-crimson p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h2 className="text-lg sm:text-xl font-bold text-white">{article.cta.heading}</h2>
            <p className="text-sm text-neutral-200 leading-relaxed">{article.cta.description}</p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href="https://iboplayerpro.store/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="px-5 py-2.5 rounded-lg btn-red-gradient text-white font-semibold text-sm whitespace-nowrap inline-flex items-center gap-2"
            >
              <span>{article.cta.buttonLabel}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
            {article.cta.secondaryLabel && article.cta.secondaryPath && (
              <a
                href={article.cta.secondaryPath}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(article.cta.secondaryPath!);
                }}
                className="px-5 py-2.5 rounded-lg bg-white text-black font-bold text-sm hover:bg-neutral-200 transition-colors whitespace-nowrap"
              >
                {article.cta.secondaryLabel}
              </a>
            )}
          </div>
        </section>
      </article>

      {/* Related Articles */}
      <section className="cv-auto max-w-[1200px] mx-auto px-4 sm:px-6 pb-20 pt-6 border-t border-neutral-900">
        <h2 className="text-xl sm:text-2xl font-bold text-white mb-6">Autres guides utiles</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {relatedArticles.map((rel) => (
            <article
              key={rel.slug}
              className="rounded-xl bg-[#0b0b0b] border border-neutral-800/90 overflow-hidden flex flex-col hover:border-neutral-700 transition-colors"
            >
              <a
                href={`/blog/${rel.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/blog/${rel.slug}`);
                }}
                className="block aspect-[16/10] bg-neutral-950 overflow-hidden"
              >
                <ResponsivePicture
                  src={rel.image}
                  alt={rel.imageAlt}
                  sizes="(max-width: 767px) 100vw, 380px"
                  widths={[640, 1280]}
                  width={1280}
                  height={720}
                  priority="lazy"
                  className="w-full h-full object-cover"
                />
              </a>
              <div className="p-5 flex flex-col flex-1">
                <span className="text-xs text-neutral-400 mb-2">{rel.date}</span>
                <h3 className="text-base font-bold text-white mb-3 leading-snug flex-1">
                  <a
                    href={`/blog/${rel.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/blog/${rel.slug}`);
                    }}
                    className="hover:text-[#e50914] transition-colors"
                  >
                    {rel.title}
                  </a>
                </h3>
                <a
                  href={`/blog/${rel.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/blog/${rel.slug}`);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#e50914] hover:text-[#ff3b3b]"
                >
                  Lire le guide <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
