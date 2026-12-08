import {Cache, withStorefrontRateLimit} from '@shopify/hydrogen';
import {useEffect, useState} from 'react';
import {Link} from 'react-router';
import type {Route} from './+types/actualites.$handle';
import {
  buildCleanExcerpt,
  CHOUPIDOU_BLOG_HANDLE,
  classifyArticle,
  cleanArticleHtml,
  estimateReadingMinutes,
  extractArticleAuthor,
  formatFrenchDate,
} from '~/lib/blog';
import {storefrontContext} from '~/lib/context';
import {BLOG_ARTICLE_DETAIL_QUERY} from '~/lib/queries.server';

const HELLOASSO_DONATE_URL =
  'https://www.helloasso.com/associations/choupidou/formulaires/1';

export const meta: Route.MetaFunction = ({data}) => {
  const article = data?.article;
  if (!article) {
    return [{title: 'Article introuvable — Choupidou'}];
  }
  return [
    {title: `${article.seoTitle || article.title} — Choupiblog`},
    {
      name: 'description',
      content: article.seoDescription || article.excerpt,
    },
  ];
};

export const loader = withStorefrontRateLimit(
  async ({context, params}: Route.LoaderArgs) => {
    const storefront = context.get(storefrontContext);
    const {data, errors} = await storefront.graphql(BLOG_ARTICLE_DETAIL_QUERY, {
      variables: {
        blogHandle: CHOUPIDOU_BLOG_HANDLE,
        articleHandle: params.handle,
      },
      cache: Cache.short(),
    });

    if (errors?.length) {
      console.error('Article detail GraphQL errors:', errors);
    }

    const raw = data?.blog?.articleByHandle;
    if (!raw) {
      throw new Response('Article introuvable', {status: 404});
    }

    const metaInfo = classifyArticle(raw);
    const article = {
      id: raw.id,
      handle: raw.handle,
      title: raw.title.trim(),
      excerpt: buildCleanExcerpt(raw.excerpt, raw.content, 180),
      contentHtml: cleanArticleHtml(raw.contentHtml),
      publishedAt: raw.publishedAt,
      formattedDate: formatFrenchDate(raw.publishedAt),
      readingMinutes: estimateReadingMinutes(raw.content),
      author: extractArticleAuthor(raw.content, raw.contentHtml),
      image: raw.image ?? null,
      tags: raw.tags ?? [],
      seoTitle: raw.seo?.title ?? null,
      seoDescription: raw.seo?.description ?? null,
      categoryLabel: metaInfo.label,
      accent: metaInfo.accent,
      dot: metaInfo.dot,
    };

    const related = (data?.blog?.articles?.nodes ?? [])
      .filter((item) => item.handle !== raw.handle)
      .slice(0, 3)
      .map((item) => {
        const m = classifyArticle(item);
        return {
          id: item.id,
          handle: item.handle,
          title: item.title.trim(),
          formattedDate: formatFrenchDate(item.publishedAt),
          readingMinutes: estimateReadingMinutes(item.content),
          image: item.image ?? null,
          categoryLabel: m.label,
          accent: m.accent,
          dot: m.dot,
        };
      });

    return {article, related};
  },
);

export default function ArticleDetailPage({loaderData}: Route.ComponentProps) {
  const {article, related} = loaderData;
  const [progress, setProgress] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, [article.handle]);

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({title: article.title, url});
        return;
      } catch {
        // User dismissed native share; fall back to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <main className="min-h-screen">
      {/* Live Reading Progress Bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 right-0 left-0 z-50 h-[3px] bg-transparent"
      >
        <div
          className="h-full bg-gradient-to-r from-choupidou-blue via-choupidou-pink to-choupidou-sun transition-[width] duration-75"
          style={{width: `${progress}%`}}
        />
      </div>

      {/* Article Header */}
      <article className="px-4 pt-6 pb-12 sm:px-6 sm:pt-10 sm:pb-16">
        <header className="mx-auto max-w-4xl">
          <Link
            to="/actualites"
            className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-choupidou-ink/65 transition-colors hover:text-choupidou-blue"
          >
            <span aria-hidden="true">←</span>
            <span>Retour au Choupiblog</span>
          </Link>

          <div className="mt-5 flex flex-wrap items-center gap-2.5 text-xs">
            <span
              className={`inline-flex items-center gap-1.5 font-bold uppercase ${article.accent}`}
            >
              <span
                aria-hidden="true"
                className={`h-2 w-2 rounded-full ${article.dot}`}
              />
              {article.categoryLabel}
            </span>
            <span aria-hidden="true" className="text-choupidou-ink/25">
              •
            </span>
            <time
              dateTime={article.publishedAt}
              className="font-medium text-choupidou-ink/60"
            >
              {article.formattedDate}
            </time>
            <span aria-hidden="true" className="text-choupidou-ink/25">
              •
            </span>
            <span className="font-medium text-choupidou-ink/60">
              {article.readingMinutes} min de lecture
            </span>
          </div>

          <h1 className="mt-3 text-3xl font-bold leading-[1.12] tracking-tight text-choupidou-ink sm:text-4xl lg:text-[2.85rem]">
            {article.title}
          </h1>

          {/* Author & Share bar */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-y border-sand-200/90 py-3.5">
            <div className="flex items-center gap-2.5 text-sm">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#EEF2FF] text-xs font-bold text-choupidou-blue">
                {(article.author || 'C')[0]}
              </span>
              <div>
                <p className="font-bold text-choupidou-ink">
                  {article.author || 'Équipe Choupidou'}
                </p>
                <p className="text-xs text-choupidou-ink/55">
                  Association Choupidou
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleShare}
              className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-full border border-sand-200 bg-white/80 px-4 py-2 text-xs font-bold text-choupidou-ink transition-colors hover:border-choupidou-pink/45 hover:bg-white hover:text-choupidou-pink"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-3.5 w-3.5"
                aria-hidden="true"
              >
                <circle cx="18" cy="5" r="3" />
                <circle cx="6" cy="12" r="3" />
                <circle cx="18" cy="19" r="3" />
                <line x1="8.59" x2="15.42" y1="13.51" y2="17.49" />
                <line x1="15.41" x2="8.59" y1="6.51" y2="10.49" />
              </svg>
              <span>{copied ? 'Lien copié ✓' : 'Partager'}</span>
            </button>
          </div>
        </header>

        {/* Full-width Editorial Cover Image */}
        {article.image?.url ? (
          <figure className="mx-auto mt-8 max-w-5xl">
            <div className="overflow-hidden rounded-3xl bg-sand-100 shadow-[0_22px_54px_rgba(31,41,55,0.12)] sm:rounded-[2.25rem]">
              <img
                src={article.image.url}
                alt={article.image.altText || article.title}
                width={article.image.width ?? 1400}
                height={article.image.height ?? 840}
                className="max-h-[560px] w-full object-cover"
              />
            </div>
          </figure>
        ) : null}

        {/* Shopify Rich HTML Body — Editorial Reading Column */}
        <div
          className="choupidou-prose mx-auto mt-10 max-w-[70ch]"
          dangerouslySetInnerHTML={{__html: article.contentHtml}}
        />

        {/* Tags */}
        {article.tags.length > 0 ? (
          <div className="mx-auto mt-10 flex max-w-[70ch] flex-wrap items-center gap-2">
            {article.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-sand-200 bg-white/70 px-3 py-1 text-xs font-semibold text-choupidou-ink/70"
              >
                #{tag}
              </span>
            ))}
          </div>
        ) : null}

        {/* Gentle Support Strip at End of Reading */}
        <div className="mx-auto mt-12 flex max-w-4xl flex-col items-start justify-between gap-5 border-y border-sand-200/90 py-8 sm:flex-row sm:items-center">
          <div className="max-w-lg">
            <p className="text-xs font-bold tracking-[0.14em] text-choupidou-pink uppercase">
              Soutenir la mission
            </p>
            <p className="mt-1 text-lg font-bold text-choupidou-ink">
              Aidez-nous à maintenir le lien pour encore plus d&apos;enfants
              hospitalisés.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={HELLOASSO_DONATE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-choupidou-pink px-5 py-2.5 text-sm font-bold text-white shadow-[0_8px_20px_rgba(236,65,137,0.3)] transition-all hover:-translate-y-0.5 hover:bg-[#DC337B]"
            >
              <span>Faire un don (-66 %)</span>
              <span aria-hidden="true">↗</span>
            </a>
            <Link
              to="/application"
              className="inline-flex min-h-[44px] items-center text-sm font-semibold text-choupidou-ink/75 underline decoration-sand-200 underline-offset-4 hover:text-choupidou-blue hover:decoration-choupidou-blue"
            >
              Découvrir l&apos;application
            </Link>
          </div>
        </div>
      </article>

      {/* Related Articles ("Continuer la lecture") */}
      {related.length > 0 ? (
        <section
          aria-labelledby="related-articles-heading"
          className="px-4 pb-16 sm:px-6 sm:pb-20"
        >
          <div className="mx-auto max-w-6xl">
            <div className="flex items-end justify-between gap-4">
              <h2
                id="related-articles-heading"
                className="text-2xl font-bold tracking-tight text-choupidou-ink"
              >
                Continuer la lecture
              </h2>
              <Link
                to="/actualites"
                className="text-sm font-semibold text-choupidou-blue hover:underline"
              >
                Tout voir →
              </Link>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.id}
                  to={`/actualites/${item.handle}`}
                  className="group flex flex-col"
                >
                  <div className="overflow-hidden rounded-2xl bg-sand-100 shadow-[0_12px_30px_rgba(31,41,55,0.08)]">
                    {item.image?.url ? (
                      <img
                        src={item.image.url}
                        alt={item.image.altText || item.title}
                        width={640}
                        height={400}
                        loading="lazy"
                        className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    ) : null}
                  </div>
                  <div className="mt-3.5">
                    <div className="flex items-center gap-2 text-xs">
                      <span className={`font-bold uppercase ${item.accent}`}>
                        {item.categoryLabel}
                      </span>
                      <span aria-hidden="true" className="text-choupidou-ink/25">
                        •
                      </span>
                      <span className="text-choupidou-ink/55">
                        {item.readingMinutes} min
                      </span>
                    </div>
                    <h3 className="mt-1.5 text-base font-bold leading-snug text-choupidou-ink transition-colors group-hover:text-choupidou-blue sm:text-lg">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs text-choupidou-ink/55">
                      {item.formattedDate}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </main>
  );
}
