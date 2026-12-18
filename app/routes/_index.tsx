import {Cache, withStorefrontRateLimit} from '@shopify/hydrogen';
import {useState} from 'react';
import {Link} from 'react-router';
import type {Route} from './+types/_index';
import {buildCleanExcerpt, CHOUPIDOU_BLOG_HANDLE} from '~/lib/blog';
import {storefrontContext} from '~/lib/context';
import {BLOG_ARTICLES_QUERY} from '~/lib/queries.server';

const HERO_VIDEO_URL =
  'https://cdn.shopify.com/videos/c/o/v/dc8aa7d0bbf74663a0f200790f3e0462.mp4';

const INTERLUDE_VIDEO_URL =
  'https://cdn.shopify.com/videos/c/o/v/93f50a06ad024731bae862ffd6f7b0f1.mp4';

const TESTIMONIALS_VIDEO_URL =
  'https://cdn.shopify.com/videos/c/o/v/e33e6c76ac454fc89d7b9f34c633f0d6.mp4';

const ACTIONS_PHOTO_URL =
  'https://cdn.shopify.com/s/files/1/0927/4061/6570/files/nosactions.png?v=1775631087&width=900';

const VOLUNTEER_PHOTO_URL =
  'https://cdn.shopify.com/s/files/1/0927/4061/6570/files/choupidou_app_real_life.png?v=1766004584&width=900';

const JEVEUXAIDER_URL =
  'https://www.jeveuxaider.gouv.fr/organisations/28458-choupidou';

const WHY_CARDS = [
  {
    title: 'Préserver le lien affectif',
    description:
      "Le maintien du lien actif contribue au bien-être de l'enfant hospitalisé et à l'apaisement des familles.",
    cardBg: 'bg-[#FDF5F2]',
    titleColor: 'text-[#F15B67]',
  },
  {
    title: "S'adapter au quotidien",
    description:
      'Les contraintes professionnelles, familiales ou géographiques ne permettent pas toujours une présence continue.',
    cardBg: 'bg-[#FCE7F1]',
    titleColor: 'text-[#EC4189]',
  },
  {
    title: 'Créer un cadre sécurisé',
    description:
      "Aucune donnée de santé n'est collectée ou transmise, et l'outil ne crée aucun glissement de rôle pour les équipes.",
    cardBg: 'bg-[#ECF4FF]',
    titleColor: 'text-[#5272FF]',
  },
] as const;

const ACTION_BULLETS = [
  {
    label: 'Préserver le lien affectif',
    icon: 'https://cdn.shopify.com/s/files/1/0927/4061/6570/files/preserver-le-lien-affectif.svg?v=1775636099',
  },
  {
    label: 'Rassurer les familles',
    icon: 'https://cdn.shopify.com/s/files/1/0927/4061/6570/files/rassurer-les-familles.svg?v=1775636099',
  },
  {
    label: "Soutenir l'enfant",
    icon: 'https://cdn.shopify.com/s/files/1/0927/4061/6570/files/soutenir-l-enfant.svg?v=1775636099',
  },
] as const;

const AVENIR_CARDS = [
  {
    title: 'Récolte de cadeaux',
    description:
      "Tout au long de l'année, nous organisons des collectes de cadeaux pour apporter de la joie aux enfants hospitalisés. Jouets, livres, jeux éducatifs… chaque cadeau compte pour égayer leur quotidien.",
    icon: 'https://cdn.shopify.com/s/files/1/0927/4061/6570/files/recolte-de-cadeaux.svg?v=1775636244',
    cardBg: 'bg-[#FDF5F2]',
    to: '/nos-actions',
  },
  {
    title: 'Boutique solidaire',
    description:
      'Une boutique solidaire arrive bientôt : 100 % des bénéfices pour eux.',
    icon: 'https://cdn.shopify.com/s/files/1/0927/4061/6570/files/boutique-solidaire.svg?v=1775635483',
    cardBg: 'bg-[#FCE7F1]',
    to: '/boutique',
  },
] as const;

const SUPPORTERS = [
  {
    title: 'Familles',
    description:
      "Leur confiance et leurs retours nous permettent d'améliorer continuellement l'expérience, pour maintenir un lien affectif fort malgré la distance.",
    icon: 'https://cdn.shopify.com/s/files/1/0927/4061/6570/files/familles.svg?v=1775635796',
  },
  {
    title: 'Établissements de santé',
    description:
      "Acteurs essentiels du projet, ils facilitent l'usage de l'application au quotidien et participent activement à renforcer le bien-être des enfants hospitalisés.",
    icon: 'https://cdn.shopify.com/s/files/1/0927/4061/6570/files/etablissements-de-sante.svg?v=1775635797',
  },
  {
    title: 'Entreprises',
    description:
      "Les entreprises apportent un soutien précieux, qu'il soit financier, technologique ou humain. Leur implication contribue directement au développement et à la diffusion de notre solution.",
    icon: 'https://cdn.shopify.com/s/files/1/0927/4061/6570/files/entreprises.svg?v=1775635797',
  },
] as const;

const TESTIMONIALS = [
  {
    quote:
      "« Une application indispensable pour garder le moral quand on ne peut pas être au chevet de son fils 24h/24. »",
    author: "Thomas B., Papa d'Enzo",
  },
  {
    quote:
      "« Ma fille adore voir ses frères et sœurs tous les soirs en vidéo. Ça l'aide à mieux supporter les soins. »",
    author: 'Sarah J., Maman de Léa',
  },
  {
    quote:
      '« Simple et sécurisé. Choupidou nous permet de partager les petits moments du quotidien malgré la distance. »',
    author: 'Marc D., Papa de Tom',
  },
] as const;

interface PartnerItem {
  name: string;
  logo: string;
  invertToDark?: boolean;
}

const KEA_PARTNER: PartnerItem = {
  name: 'KEA',
  logo: 'https://cdn.shopify.com/s/files/1/0927/4061/6570/files/LogoKEA_png.webp?v=1796393396&width=240',
  invertToDark: true,
};

const PARTNERS: PartnerItem[] = [
  KEA_PARTNER,
  {
    name: 'Heliaq',
    logo: 'https://cdn.shopify.com/s/files/1/0927/4061/6570/files/LogoHeliaqbleu.webp?v=1777789125&width=240',
  },
  {
    name: 'Bordo Buro',
    logo: 'https://cdn.shopify.com/s/files/1/0927/4061/6570/files/bordo-buro.webp?v=1772650633&width=240',
  },
  {
    name: 'Kiprun',
    logo: 'https://cdn.shopify.com/s/files/1/0927/4061/6570/files/kiprun.jpg?v=1777396259&width=240',
  },
  KEA_PARTNER,
  {
    name: 'La Grande Récré',
    logo: 'https://cdn.shopify.com/s/files/1/0927/4061/6570/files/la-grande-recre.webp?v=1772650632&width=240',
  },
  {
    name: 'Resah',
    logo: 'https://cdn.shopify.com/s/files/1/0927/4061/6570/files/resah.webp?v=1772650632&width=240',
  },
  {
    name: "Connor's",
    logo: 'https://cdn.shopify.com/s/files/1/0927/4061/6570/files/Connor_s.webp?v=1772650635&width=240',
  },
  KEA_PARTNER,
  {
    name: 'Ville de Bordeaux',
    logo: 'https://cdn.shopify.com/s/files/1/0927/4061/6570/files/Ville_de_Bordeaux.webp?v=1772650632&width=240',
  },
  {
    name: 'Shopify',
    logo: 'https://cdn.shopify.com/s/files/1/0927/4061/6570/files/shopify.webp?v=1772650634&width=240',
  },
  {
    name: 'Laboratoires Gilbert',
    logo: 'https://cdn.shopify.com/s/files/1/0927/4061/6570/files/gilbert.webp?v=1772650634&width=240',
  },
  KEA_PARTNER,
  {
    name: 'Crédit Mutuel Sud-Ouest',
    logo: 'https://cdn.shopify.com/s/files/1/0927/4061/6570/files/CMSO.webp?v=1772650634&width=240',
  },
  {
    name: 'Tee-Shirt Express',
    logo: 'https://cdn.shopify.com/s/files/1/0927/4061/6570/files/tee-shirt-express.webp?v=1772650634&width=240',
  },
  {
    name: 'SocialFlux',
    logo: 'https://cdn.shopify.com/s/files/1/0927/4061/6570/files/SocialFlux_LogoFinal.png?v=1772891344&width=240',
  },
];

function formatShortDate(isoDate?: string | null): string {
  if (!isoDate) return '';
  try {
    return new Intl.DateTimeFormat('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: '2-digit',
    }).format(new Date(isoDate));
  } catch {
    return '';
  }
}

export const meta: Route.MetaFunction = () => [
  {title: 'Choupidou — Reconnectons les enfants hospitalisés avec leurs proches'},
  {
    name: 'description',
    content:
      "Association d'intérêt général, Choupidou reconnecte les enfants hospitalisés avec leurs familles et proches grâce à la technologie et à la solidarité.",
  },
];

export const loader = withStorefrontRateLimit(
  async ({context}: Route.LoaderArgs) => {
    const storefront = context.get(storefrontContext);
    const {data, errors} = await storefront.graphql(BLOG_ARTICLES_QUERY, {
      variables: {
        blogHandle: CHOUPIDOU_BLOG_HANDLE,
        first: 3,
      },
      cache: Cache.short(),
    });

    if (errors?.length) {
      console.error('Homepage latest articles GraphQL errors:', errors);
    }

    const latestArticles = (data?.blog?.articles?.nodes ?? []).map(
      (article) => ({
        id: article.id,
        handle: article.handle,
        title: article.title.trim(),
        excerpt: buildCleanExcerpt(article.excerpt, article.content, 130),
        shortDate: formatShortDate(article.publishedAt),
        image: article.image ?? null,
      }),
    );

    return {latestArticles};
  },
);

export default function Index({loaderData}: Route.ComponentProps) {
  const {latestArticles} = loaderData;
  const [testimonialIndex, setTestimonialIndex] = useState(0);

  const handlePrevTestimonial = () =>
    setTestimonialIndex(
      (i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length,
    );
  const handleNextTestimonial = () =>
    setTestimonialIndex((i) => (i + 1) % TESTIMONIALS.length);

  const currentTestimonial = TESTIMONIALS[testimonialIndex];

  return (
    <main className="min-h-screen bg-white text-[#030624]">
      {/* 1. HERO PLEIN ÉCRAN AVEC VIDÉO 1 */}
      <section className="relative -mt-[84px] flex min-h-[90vh] items-center justify-center overflow-hidden pt-[84px] text-center sm:min-h-[96vh]">
        <video
          src={HERO_VIDEO_URL}
          autoPlay
          loop
          muted
          playsInline
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#030624]/40"
        />

        <div className="relative z-10 mx-auto max-w-4xl px-5 py-16 text-white">
          <h1 className="text-3xl font-bold leading-[1.12] tracking-tight sm:text-5xl lg:text-[52px]">
            Reconnectons
            <br />
            les enfants hospitalisés
            <br />
            avec leurs proches
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/95 sm:text-lg lg:text-[19px]">
            Choupidou est une association d&apos;intérêt général qui propose une
            application sécurisée permettant aux familles de recevoir des photos
            et vidéos non médicales, partagées par les équipes hospitalières.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row sm:gap-5">
            <Link
              to="/a-propos"
              className="inline-flex min-h-[46px] w-full max-w-[260px] items-center justify-center rounded-full border border-white/25 bg-[#D6AEB7]/80 px-7 py-2.5 text-base font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:bg-[#EC4189] sm:w-auto"
            >
              Découvrir notre mission
            </Link>
            <Link
              to="/faire-un-don"
              className="inline-flex min-h-[46px] w-full max-w-[260px] items-center justify-center rounded-full border border-white/25 bg-[#D6AEB7]/80 px-7 py-2.5 text-base font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:bg-[#EC4189] sm:w-auto"
            >
              Faire un don
            </Link>
          </div>
        </div>
      </section>

      {/* 2. POURQUOI CHOUPIDOU ? */}
      <section className="mx-auto max-w-[1200px] px-5 py-14 text-center sm:px-8 sm:py-16">
        <h2 className="text-3xl font-bold text-black sm:text-[38px]">
          Pourquoi Choupidou ?
        </h2>
        <p className="mx-auto mt-5 max-w-[900px] text-base leading-relaxed font-light text-[#030624]/85 sm:text-[18px]">
          En milieu hospitalier, les équipes sont régulièrement sollicitées par
          les familles en quête de nouvelles. Choupidou permet de maintenir un
          lien rassurant avec l&apos;enfant hospitalisé, tout en réduisant les
          appels et les interruptions, afin de préserver le temps et la
          concentration des soignants.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-5 text-left md:grid-cols-3">
          {WHY_CARDS.map((card) => (
            <article
              key={card.title}
              className={`rounded-[30px] px-6 py-7 ${card.cardBg}`}
            >
              <h3 className={`text-[22px] font-bold ${card.titleColor}`}>
                {card.title}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed font-normal text-[#030624]/85">
                {card.description}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-10">
          <Link
            to="/a-propos"
            className="inline-flex min-h-[48px] items-center justify-center rounded-full border-[1.5px] border-[#EC4189] bg-[#EC4189] px-8 py-3 text-[17px] font-semibold text-white transition-all duration-300 hover:bg-white hover:text-[#EC4189]"
          >
            Découvrir l&apos;association
          </Link>
        </div>
      </section>

      {/* 3. BANDEAU VIDÉO ÉMOTIONNEL (VIDÉO 2) */}
      <section className="relative flex h-[340px] items-center justify-center overflow-hidden text-center text-white sm:h-[460px]">
        <video
          src={INTERLUDE_VIDEO_URL}
          autoPlay
          loop
          muted
          playsInline
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#030624]/35"
        />
        <h2 className="relative z-10 px-5 text-3xl font-bold tracking-tight sm:text-[42px]">
          L&apos;amour n&apos;a plus de distance...
        </h2>
      </section>

      {/* 4. NOS ACTIONS — APPLICATION VISIO FAMILLES */}
      <section className="mx-auto max-w-[1200px] px-5 py-14 sm:px-8 sm:py-16">
        <h2 className="text-3xl font-bold text-black sm:text-[38px]">
          Nos actions
        </h2>

        <div className="mt-8 grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-[32px]">
              <img
                src={ACTIONS_PHOTO_URL}
                alt="Application Visio familles Choupidou"
                width={900}
                height={650}
                loading="lazy"
                className="w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <h3 className="text-2xl font-bold text-[#030624] sm:text-[28px]">
              Application Visio familles
            </h3>
            <p className="mt-3 text-base leading-relaxed text-[#030624]/80 sm:text-lg">
              Parents, grands-parents, oncles et tantes peuvent rester connectés
              avec les enfants.
            </p>

            <ul className="mt-6 space-y-4">
              {ACTION_BULLETS.map((item) => (
                <li
                  key={item.label}
                  className="flex items-center gap-4 text-base font-semibold text-[#030624] sm:text-[17px]"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EEF2FF] p-2">
                    <img
                      src={item.icon}
                      alt=""
                      aria-hidden="true"
                      className="h-6 w-6 object-contain"
                    />
                  </span>
                  <span>{item.label}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <Link
                to="/application"
                className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#DBE5FF] px-9 py-3.5 text-[17px] font-semibold text-[#5272FF] transition-all duration-300 hover:bg-[#5272FF] hover:text-white"
              >
                Découvrir l&apos;application
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. À VENIR... */}
      <section className="mx-auto max-w-[1200px] px-5 py-10 sm:px-8 sm:py-14">
        <h2 className="text-3xl font-bold text-black sm:text-[38px]">
          À venir...
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          {AVENIR_CARDS.map((card) => (
            <article
              key={card.title}
              className={`flex flex-col rounded-[24px] px-7 py-8 text-left ${card.cardBg}`}
            >
              <div className="mb-5 flex h-20 w-20 items-center justify-center">
                <img
                  src={card.icon}
                  alt={card.title}
                  loading="lazy"
                  className="h-full w-full object-contain"
                />
              </div>
              <h3 className="text-[22px] font-bold text-black">{card.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-black/80">
                {card.description}
              </p>
              <Link
                to={card.to}
                className="mt-auto pt-5 text-[17px] font-semibold text-[#EC4189] underline underline-offset-4 transition-opacity hover:opacity-80"
              >
                En savoir plus
              </Link>
            </article>
          ))}
        </div>

        <div className="mt-9 text-center">
          <Link
            to="/nos-actions"
            className="inline-flex min-h-[48px] items-center justify-center rounded-full border-[1.5px] border-[#EC4189] bg-[#EC4189] px-8 py-3 text-[17px] font-semibold text-white transition-all duration-300 hover:bg-white hover:text-[#EC4189]"
          >
            Nos actions
          </Link>
        </div>
      </section>

      {/* 6. ILS NOUS SOUTIENNENT ! */}
      <section className="mx-auto max-w-[1200px] px-5 py-12 text-center sm:px-8 sm:py-16">
        <h2 className="text-3xl font-bold text-black sm:text-[44px]">
          Ils nous soutiennent !
        </h2>
        <p className="mx-auto mt-5 max-w-[960px] text-base leading-relaxed font-light text-[#030624]/85 sm:text-[18px]">
          <strong className="font-semibold">
            Familles, entreprises et établissements de santé
          </strong>{' '}
          unissent leur force pour préserver le lien essentiel entre
          l&apos;enfant hospitalisé et ses proches. Grâce à leur confiance, leur
          soutien et leur implication,{' '}
          <strong className="font-semibold">
            notre application devient un véritable pont humain
          </strong>
          , apportant réconfort, présence et continuité dans des moments où
          chaque connexion compte.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-12">
          {SUPPORTERS.map((item) => (
            <div key={item.title} className="text-center">
              <div className="mx-auto mb-6 flex h-24 max-w-[200px] items-center justify-center">
                <img
                  src={item.icon}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-contain"
                />
              </div>
              <h3 className="text-2xl font-bold text-black">{item.title}</h3>
              <p className="mt-3 text-base leading-relaxed font-light text-[#444]">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12">
          <Link
            to="/partenaires"
            className="inline-flex min-h-[50px] items-center justify-center rounded-full border-[1.5px] border-[#5272FF] bg-[#5272FF] px-10 py-3.5 text-[18px] font-semibold text-white transition-all duration-300 hover:border-[#DDEBFF] hover:bg-[#DDEBFF] hover:text-[#5272FF]"
          >
            Devenir partenaire
          </Link>
        </div>
      </section>

      {/* 7. CARROUSEL TÉMOIGNAGES SUR VIDÉO 3 */}
      <section
        aria-label="Témoignages des familles"
        className="relative flex min-h-[380px] items-center justify-center overflow-hidden px-4 py-14 text-center text-white sm:min-h-[460px]"
      >
        <video
          src={TESTIMONIALS_VIDEO_URL}
          autoPlay
          loop
          muted
          playsInline
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#030624]/45"
        />

        <div className="relative z-10 mx-auto flex w-full max-w-4xl items-center justify-between gap-3 sm:gap-8">
          <button
            type="button"
            onClick={handlePrevTestimonial}
            aria-label="Témoignage précédent"
            className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white/20 text-2xl font-bold text-white backdrop-blur-md transition-colors hover:bg-white/35"
          >
            ‹
          </button>

          <div className="min-w-0 flex-1 px-2">
            <blockquote className="text-xl font-semibold leading-snug text-white sm:text-2xl lg:text-3xl">
              {currentTestimonial.quote}
            </blockquote>
            <p className="mt-5 text-sm font-semibold tracking-wide text-white/90 sm:text-base">
              {currentTestimonial.author}
            </p>
            <div className="mt-6 flex items-center justify-center gap-2">
              {TESTIMONIALS.map((t, idx) => (
                <button
                  key={t.author}
                  type="button"
                  onClick={() => setTestimonialIndex(idx)}
                  aria-label={`Afficher le témoignage ${idx + 1}`}
                  className={`h-2.5 cursor-pointer rounded-full transition-all ${
                    idx === testimonialIndex
                      ? 'w-7 bg-[#EC4189]'
                      : 'w-2.5 bg-white/50 hover:bg-white/80'
                  }`}
                />
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={handleNextTestimonial}
            aria-label="Témoignage suivant"
            className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white/20 text-2xl font-bold text-white backdrop-blur-md transition-colors hover:bg-white/35"
          >
            ›
          </button>
        </div>
      </section>

      {/* 8. NOS ACTUALITÉS — 3 DERNIERS ARTICLES PUBLIÉS SUR SHOPIFY */}
      <section className="mx-auto max-w-[1200px] px-5 py-14 text-center sm:px-8 sm:py-16">
        <h2 className="text-3xl font-bold text-black sm:text-[38px]">
          Nos actualités
        </h2>
        <p className="mx-auto mt-4 max-w-[800px] text-base leading-relaxed font-light text-[#444] sm:text-[18px]">
          Découvrez toutes les actualités de l&apos;association, les événements
          solidaires et les ressources pour accompagner les familles
          d&apos;enfants hospitalisés.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-3">
          {latestArticles.map((article) => (
            <Link
              key={article.id}
              to={`/actualites/${article.handle}`}
              className="group flex flex-col overflow-hidden rounded-[32px] bg-[#FFF9F7] text-left transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="h-[220px] w-full overflow-hidden bg-[#F6F7FB]">
                {article.image?.url ? (
                  <img
                    src={article.image.url}
                    alt={article.image.altText || article.title}
                    width={640}
                    height={400}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : null}
              </div>

              <div className="flex flex-1 flex-col p-5">
                <p className="text-xs font-semibold text-[#E0A09D]">
                  {article.shortDate}
                </p>
                <h3 className="mt-1.5 text-[18px] font-bold leading-snug text-black transition-colors group-hover:text-[#5272FF]">
                  {article.title}
                </h3>
                <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[#444]">
                  {article.excerpt}
                </p>
                <span className="mt-auto pt-4 text-sm font-bold text-[#EC4189] underline underline-offset-4">
                  Lire plus
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-9">
          <Link
            to="/actualites"
            className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-[#DBE5FF] px-8 py-3 text-base font-semibold text-[#5272FF] transition-all duration-300 hover:bg-[#5272FF] hover:text-white"
          >
            Toutes nos actualités
          </Link>
        </div>
      </section>

      {/* 9. NOUS REJOINDRE (BÉNÉVOLAT) */}
      <section className="mx-auto max-w-[1200px] px-5 py-12 sm:px-8 sm:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-[28px] shadow-[0_15px_40px_rgba(0,0,0,0.08)]">
              <img
                src={VOLUNTEER_PHOTO_URL}
                alt="Rejoindre les bénévoles Choupidou"
                width={900}
                height={620}
                loading="lazy"
                className="w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <h2 className="text-3xl font-bold text-black sm:text-[38px]">
              Nous rejoindre
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#030624]/85 sm:text-lg">
              Rejoindre Choupidou, c&apos;est{' '}
              <strong className="font-semibold text-black">
                s&apos;engager pour une cause profondément humaine, où chaque
                action compte.
              </strong>
            </p>
            <p className="mt-3 text-base leading-relaxed text-[#030624]/85 sm:text-lg">
              C&apos;est apporter un peu de réconfort là où la vie est parfois
              trop dure. C&apos;est faire sourire, même à distance. Et
              c&apos;est le faire ensemble,{' '}
              <strong className="font-semibold text-[#EC4189]">
                avec le cœur !
              </strong>
            </p>

            <div className="mt-8">
              <a
                href={JEVEUXAIDER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center rounded-full border-[1.5px] border-[#EC4189] bg-[#EC4189] px-8 py-3 text-[17px] font-semibold text-white transition-all duration-300 hover:bg-white hover:text-[#EC4189]"
              >
                Devenir bénévole
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 10. NOS PARTENAIRES */}
      <section className="mx-auto max-w-[1200px] px-5 py-12 pb-16 text-center sm:px-8 sm:py-16">
        <h2 className="text-3xl font-bold text-black sm:text-[38px]">
          Nos partenaires
        </h2>
        <p className="mx-auto mt-4 max-w-[780px] text-base leading-relaxed font-light text-[#444] sm:text-[18px]">
          Aux côtés de Choupidou, plusieurs entreprises ont choisi de mettre
          leur engagement et leurs valeurs au service des enfants hospitalisés
          et de leurs familles.
        </p>

        <div className="choupidou-marquee-mask relative mt-8 overflow-hidden py-3">
          <div className="choupidou-marquee-track flex w-max items-center gap-5">
            {[...PARTNERS, ...PARTNERS].map((partner, index) => (
              <div
                key={`${partner.name}-${index}`}
                className="flex h-20 w-40 shrink-0 items-center justify-center rounded-2xl border border-[#E5E7EB] bg-white px-5 py-3 shadow-xs transition-transform duration-300 hover:scale-[1.03]"
              >
                <img
                  src={partner.logo}
                  alt={partner.name}
                  loading="lazy"
                  className={`max-h-11 max-w-full object-contain ${
                    partner.invertToDark ? 'brightness-0' : ''
                  }`}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8">
          <Link
            to="/partenaires"
            className="text-base font-semibold text-[#5272FF] underline underline-offset-4 transition-colors hover:text-[#EC4189]"
          >
            Découvrir nos partenaires
          </Link>
        </div>
      </section>
    </main>
  );
}
