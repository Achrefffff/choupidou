import {Cache, withStorefrontRateLimit} from '@shopify/hydrogen';
import {useMemo, useState} from 'react';
import {Link, useSearchParams} from 'react-router';
import type {Route} from './+types/actualites';
import {
  buildCleanExcerpt,
  CHOUPIDOU_BLOG_HANDLE,
  classifyArticle,
  estimateReadingMinutes,
  extractArticleAuthor,
  formatFrenchDate,
  type BlogCategoryKey,
} from '~/lib/blog';
import {storefrontContext} from '~/lib/context';
import {BLOG_ARTICLES_QUERY} from '~/lib/queries.server';

const CATEGORIES: {id: BlogCategoryKey; label: string}[] = [
  {id: 'all', label: 'Tous les articles'},
  {id: 'familles', label: 'Familles & hôpital'},
  {id: 'evenements', label: 'Événements'},
  {id: 'choupiblog', label: 'Choupiblog'},
];

export const meta: Route.MetaFunction = () => [
  {title: 'Choupiblog & Actualités — Choupidou'},
  {
    name: 'description',
    content:
      "Récits, repères pour les familles, événements solidaires et actualités de l'association Choupidou publiés en direct.",
  },
];

export const loader = withStorefrontRateLimit(
  async ({context}: Route.LoaderArgs) => {
    const storefront = context.get(storefrontContext);
    const {data, errors} = await storefront.graphql(BLOG_ARTICLES_QUERY, {
      variables: {
        blogHandle: CHOUPIDOU_BLOG_HANDLE,
        first: 30,
      },
      cache: Cache.short(),
    });

    if (errors?.length) {
      console.error('Blog articles GraphQL errors:', errors);
    }

    const rawArticles = data?.blog?.articles?.nodes ?? [];
    const articles = rawArticles.map((article) => {
      const meta = classifyArticle(article);
      return {
        id: article.id,
        handle: article.handle,
        title: article.title.trim(),
        excerpt: buildCleanExcerpt(article.excerpt, article.content, 165),
        publishedAt: article.publishedAt,
        formattedDate: formatFrenchDate(article.publishedAt),
        readingMinutes: estimateReadingMinutes(article.content),
        author: extractArticleAuthor(article.content),
        image: article.image ?? null,
        tags: article.tags ?? [],
        category: meta.category,
        categoryLabel: meta.label,
        accent: meta.accent,
        dot: meta.dot,
      };
    });

    return {
      blogTitle: data?.blog?.title || 'Choupiblog',
      articles,
    };
  },
);

export default function ActualitesPage({loaderData}: Route.ComponentProps) {
  const {articles} = loaderData;
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState('');

  const paramCat = searchParams.get('categorie');
  const activeCategory: BlogCategoryKey =
    paramCat === 'familles' ||
    paramCat === 'evenements' ||
    paramCat === 'choupiblog'
      ? paramCat
      : 'all';

  const handleCategoryChange = (cat: BlogCategoryKey) => {
    const next = new URLSearchParams(searchParams);
    if (cat === 'all') {
      next.delete('categorie');
    } else {
      next.set('categorie', cat);
    }
    setSearchParams(next, {preventScrollReset: true});
  };

  const filteredArticles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((article) => {
      if (activeCategory !== 'all' && article.category !== activeCategory) {
        return false;
      }
      if (!q) return true;
      return (
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [articles, activeCategory, query]);

  const showFeatured =
    activeCategory === 'all' && !query.trim() && filteredArticles.length > 0;
  const featured = showFeatured ? filteredArticles[0] : null;
  const restArticles = featured ? filteredArticles.slice(1) : filteredArticles;

  return (
    <main className="min-h-screen">
      {/* Editorial Magazine Header */}
      <section className="px-4 pt-7 pb-6 sm:px-6 sm:pt-12 sm:pb-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 border-b border-sand-200/90 pb-7 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-[0.16em] text-choupidou-pink uppercase">
                Choupiblog &amp; Actualités
              </p>
              <h1 className="mt-2 text-3xl font-bold leading-[1.08] tracking-tight text-choupidou-ink sm:text-5xl">
                Récits, repères &amp;{' '}
                <span className="relative inline-block text-choupidou-blue">
                  solidarité.
                  <svg
                    viewBox="0 0 210 12"
                    fill="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-1 left-0 w-full text-choupidou-sun"
                  >
                    <path
                      d="M3 9C55 3 152 2 207 8.5"
                      stroke="currentColor"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h1>
              <p className="mt-3.5 text-base leading-relaxed text-choupidou-ink/75 sm:text-lg">
                Conseils pour les familles, coulisses de nos événements et
                regards sur le lien parent-enfant à l&apos;hôpital.
              </p>
            </div>

            {/* Mobile-first Search Input */}
            <div className="w-full lg:max-w-xs">
              <label htmlFor="blog-search" className="sr-only">
                Rechercher un article
              </label>
              <div className="relative">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-choupidou-ink/45"
                  aria-hidden="true"
                >
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.3-4.3" />
                </svg>
                <input
                  id="blog-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Rechercher un article…"
                  className="min-h-[46px] w-full rounded-full border border-sand-200 bg-white/85 py-2.5 pr-4 pl-10 text-sm text-choupidou-ink placeholder:text-choupidou-ink/45 backdrop-blur-md focus:border-choupidou-blue focus:bg-white focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Horizontal scrollable category tabs on mobile */}
          <div
            role="tablist"
            aria-label="Filtrer par thématique"
            className="no-scrollbar -mx-4 mt-5 flex items-center gap-6 overflow-x-auto px-4 sm:mx-0 sm:px-0"
          >
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`shrink-0 cursor-pointer border-b-2 pb-2 text-sm font-semibold transition-colors ${
                    isActive
                      ? 'border-choupidou-pink text-choupidou-ink'
                      : 'border-transparent text-choupidou-ink/55 hover:text-choupidou-ink'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Lead Story (Magazine Cover Split, zero white box) */}
      {featured ? (
        <section className="px-4 py-6 sm:px-6 sm:py-8">
          <div className="mx-auto max-w-7xl">
            <Link
              to={`/actualites/${featured.handle}`}
              className="group grid items-center gap-7 lg:grid-cols-12 lg:gap-12"
            >
              <div className="lg:col-span-7">
                <div className="overflow-hidden rounded-[2rem] bg-sand-100 shadow-[0_22px_54px_rgba(31,41,55,0.11)]">
                  {featured.image?.url ? (
                    <img
                      src={featured.image.url}
                      alt={featured.image.altText || featured.title}
                      width={featured.image.width ?? 1200}
                      height={featured.image.height ?? 750}
                      className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  ) : null}
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="flex flex-wrap items-center gap-2.5 text-xs font-bold uppercase">
                  <span className="inline-flex items-center gap-1.5 text-choupidou-pink">
                    <span className="h-2 w-2 rounded-full bg-choupidou-pink" />
                    À la une
                  </span>
                  <span aria-hidden="true" className="text-choupidou-ink/25">
                    •
                  </span>
                  <span className="font-medium text-choupidou-ink/55 normal-case">
                    {featured.formattedDate}
                  </span>
                  <span aria-hidden="true" className="text-choupidou-ink/25">
                    •
                  </span>
                  <span className="font-medium text-choupidou-ink/55 normal-case">
                    {featured.readingMinutes} min de lecture
                  </span>
                </div>

                <h2 className="mt-3 text-2xl font-bold leading-snug tracking-tight text-choupidou-ink transition-colors group-hover:text-choupidou-blue sm:text-3xl lg:text-[2.1rem]">
                  {featured.title}
                </h2>

                <p className="mt-3.5 text-base leading-relaxed text-choupidou-ink/75">
                  {featured.excerpt}
                </p>

                <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-choupidou-ink transition-colors group-hover:text-choupidou-pink">
                  <span className="underline decoration-sand-200 underline-offset-4 group-hover:decoration-choupidou-pink">
                    Lire l&apos;article
                  </span>
                  <span
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-1"
                  >
                    →
                  </span>
                </span>
              </div>
            </Link>
          </div>
        </section>
      ) : null}

      {/* Open Editorial Articles Grid directly on sand */}
      <section
        aria-label="Liste des articles du Choupiblog"
        className="px-4 py-8 pb-16 sm:px-6 sm:py-10 sm:pb-20"
      >
        <div className="mx-auto max-w-7xl">
          {featured ? (
            <div className="mb-8 border-t border-sand-200/90 pt-8">
              <p className="text-xs font-bold tracking-[0.16em] text-choupidou-ink/50 uppercase">
                Dernières publications ({restArticles.length})
              </p>
            </div>
          ) : null}

          {restArticles.length === 0 ? (
            <div className="py-12 text-center">
              <p className="text-base font-semibold text-choupidou-ink/75">
                Aucun article ne correspond à cette recherche.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  handleCategoryChange('all');
                }}
                className="mt-4 cursor-pointer text-sm font-bold text-choupidou-pink underline underline-offset-4"
              >
                Afficher tous les articles
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-x-8 gap-y-11 sm:grid-cols-2 lg:grid-cols-3">
              {restArticles.map((article) => (
                <Link
                  key={article.id}
                  to={`/actualites/${article.handle}`}
                  className="group flex flex-col"
                >
                  <div className="overflow-hidden rounded-2xl bg-sand-100 shadow-[0_12px_32px_rgba(31,41,55,0.08)]">
                    {article.image?.url ? (
                      <img
                        src={article.image.url}
                        alt={article.image.altText || article.title}
                        width={article.image.width ?? 800}
                        height={article.image.height ?? 500}
                        loading="lazy"
                        className="aspect-[16/10] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex aspect-[16/10] w-full items-center justify-center bg-sand-100 text-xs font-semibold text-choupidou-ink/40">
                        Choupiblog
                      </div>
                    )}
                  </div>

                  <div className="mt-4 flex flex-1 flex-col">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span
                        className={`inline-flex items-center gap-1.5 font-bold uppercase ${article.accent}`}
                      >
                        <span
                          aria-hidden="true"
                          className={`h-1.5 w-1.5 rounded-full ${article.dot}`}
                        />
                        {article.categoryLabel}
                      </span>
                      <span aria-hidden="true" className="text-choupidou-ink/25">
                        •
                      </span>
                      <span className="text-choupidou-ink/55">
                        {article.readingMinutes} min
                      </span>
                    </div>

                    <h3 className="mt-2 text-lg font-bold leading-snug tracking-tight text-choupidou-ink transition-colors group-hover:text-choupidou-blue sm:text-xl">
                      {article.title}
                    </h3>

                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-choupidou-ink/70">
                      {article.excerpt}
                    </p>

                    <div className="mt-auto flex items-center justify-between pt-4 text-xs text-choupidou-ink/55">
                      <span>{article.formattedDate}</span>
                      <span className="font-bold text-choupidou-ink/80 transition-colors group-hover:text-choupidou-pink">
                        Lire →
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
