import {useState} from 'react';
import {Link} from 'react-router';
import type {Route} from './+types/nos-actions';
import SupportDonateSection from '~/components/SupportDonateSection';

type ActionChapter = 'app' | 'cadeaux' | 'solidaire';

interface ChapterData {
  id: ActionChapter;
  number: string;
  tabLabel: string;
  tabSublabel: string;
  eyebrow: string;
  title: string;
  description: string;
  highlights: [
    {value: string; label: string; color: string},
    {value: string; label: string; color: string},
  ];
  ctaLabel: string;
  ctaTo: string;
  secondaryLabel: string;
  secondaryTo: string;
  secondaryExternal?: boolean;
  photo: string;
  photoAlt: string;
  eyebrowColor: string;
  dotColor: string;
  ctaBg: string;
  activeTabRing: string;
}

const CHAPTERS: ChapterData[] = [
  {
    id: 'app',
    number: '01',
    tabLabel: 'Application Familles',
    tabSublabel: 'Le lien en direct',
    eyebrow: 'Application principale · Pédiatrie & néonatalogie',
    title: 'Un pont privé entre la chambre et la maison.',
    description:
      "Parents, grands-parents, oncles et tantes restent connectés avec l'enfant hospitalisé grâce à des photos et vidéos non médicales, partagées en quelques secondes par les soignants.",
    highlights: [
      {
        value: '10 sec',
        label: 'pour partager un sourire sans alourdir les soins',
        color: 'text-choupidou-blue',
      },
      {
        value: '0 donnée médicale',
        label: 'espace chiffré strictement réservé à la famille',
        color: 'text-choupidou-pink',
      },
    ],
    ctaLabel: "Découvrir l'application",
    ctaTo: '/application',
    secondaryLabel: 'Accès espace parents',
    secondaryTo: 'https://video.choupidou.org/',
    secondaryExternal: true,
    photo:
      'https://cdn.shopify.com/s/files/1/0927/4061/6570/files/nosactions.png?v=1775631087&width=1000',
    photoAlt: "Famille connectée sur tablette grâce à l'application Choupidou",
    eyebrowColor: 'text-choupidou-blue',
    dotColor: 'bg-choupidou-blue',
    ctaBg:
      'bg-choupidou-blue shadow-[0_8px_22px_rgba(82,114,255,0.3)] hover:bg-[#3F60F2]',
    activeTabRing: 'border-choupidou-blue/35',
  },
  {
    id: 'cadeaux',
    number: '02',
    tabLabel: 'Récolte de cadeaux',
    tabSublabel: "Toute l'année",
    eyebrow: 'Action solidaire · En partenariat avec les hôpitaux',
    title: 'Apporter de la magie et du réconfort dans les chambres.',
    description:
      "Tout au long de l'année, nous collectons et distribuons peluches, livres et jeux éducatifs adaptés à chaque âge pour illuminer le quotidien des enfants hospitalisés.",
    highlights: [
      {
        value: '0 – 15 ans',
        label: "jouets et livres neufs adaptés à chaque tranche d'âge",
        color: 'text-choupidou-coral',
      },
      {
        value: '12 mois / 12',
        label: 'distributions régulières lors de nos visites à l’hôpital',
        color: 'text-choupidou-blue',
      },
    ],
    ctaLabel: 'Organiser une collecte',
    ctaTo: '/contact',
    secondaryLabel: 'Voir nos partenaires',
    secondaryTo: '/partenaires',
    photo:
      'https://choupidou.org/cdn/shop/files/enfantpeluche.jpg?v=1784801979&width=1000',
    photoAlt: 'Enfant souriant avec sa peluche grâce aux récoltes Choupidou',
    eyebrowColor: 'text-choupidou-coral',
    dotColor: 'bg-choupidou-coral',
    ctaBg:
      'bg-choupidou-coral shadow-[0_8px_22px_rgba(241,91,103,0.3)] hover:bg-[#DF4754]',
    activeTabRing: 'border-choupidou-coral/35',
  },
  {
    id: 'solidaire',
    number: '03',
    tabLabel: 'Boutique & Défis',
    tabSublabel: '100 % reversé',
    eyebrow: '100 % des bénéfices pour les enfants',
    title: 'Des goodies avec du sens & des défis hors norme.',
    description:
      "Chaque commande sur la boutique solidaire et chaque kilomètre parcouru lors de nos courses solidaires finance directement le déploiement de Choupidou dans de nouveaux services pédiatriques.",
    highlights: [
      {
        value: '100 %',
        label: 'des bénéfices de la boutique reversés aux actions',
        color: 'text-choupidou-pink',
      },
      {
        value: 'Route 66 & Agen',
        label: 'défis sportifs et courses solidaires relayés en presse',
        color: 'text-choupidou-blue',
      },
    ],
    ctaLabel: 'Explorer la boutique',
    ctaTo: '/boutique',
    secondaryLabel: 'Voir nos défis dans la presse',
    secondaryTo: '/presse',
    photo:
      'https://cdn.shopify.com/s/files/1/0927/4061/6570/files/don-enfant-malade.webp?v=1778062419&width=1000',
    photoAlt: 'Solidarité et soutien aux enfants hospitalisés avec Choupidou',
    eyebrowColor: 'text-choupidou-pink',
    dotColor: 'bg-choupidou-pink',
    ctaBg:
      'bg-choupidou-pink shadow-[0_8px_22px_rgba(236,65,137,0.3)] hover:bg-[#DC337B]',
    activeTabRing: 'border-choupidou-pink/35',
  },
];

export const meta: Route.MetaFunction = () => [
  {title: 'Nos actions — Choupidou'},
  {
    name: 'description',
    content:
      "Application Familles sécurisée, récoltes de cadeaux tout au long de l'année et boutique solidaire : explorez les actions concrètes de Choupidou pour les enfants hospitalisés.",
  },
];

export default function NosActionsPage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = CHAPTERS[activeIndex];

  const handlePrev = () =>
    setActiveIndex((i) => (i - 1 + CHAPTERS.length) % CHAPTERS.length);
  const handleNext = () => setActiveIndex((i) => (i + 1) % CHAPTERS.length);

  return (
    <main className="min-h-screen">
      {/* Header + Tactile Clickable Chapter Selector */}
      <section className="px-4 pt-8 pb-4 sm:px-6 sm:pt-12">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-3xl">
            <p className="text-xs font-bold tracking-[0.16em] text-choupidou-blue uppercase">
              Nos actions
            </p>
            <h1 className="mt-2 text-4xl font-bold leading-[1.06] tracking-tight text-choupidou-ink sm:text-5xl lg:text-[3.35rem]">
              Trois façons concrètes de{' '}
              <span className="relative inline-block text-choupidou-pink">
                faire sourire.
                <svg
                  viewBox="0 0 260 12"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-1 left-0 w-full text-choupidou-sun"
                >
                  <path
                    d="M3 9C68 3 190 2 257 8.5"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>
          </div>

          {/* Clearly Clickable Segmented Selector */}
          <div
            role="tablist"
            aria-label="Choisir une action Choupidou"
            className="mt-8 grid grid-cols-1 gap-2 rounded-3xl border border-sand-200/90 bg-white/60 p-2 shadow-[0_8px_24px_rgba(31,41,55,0.04)] backdrop-blur-md sm:grid-cols-3"
          >
            {CHAPTERS.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(idx)}
                  className={`group flex cursor-pointer items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 text-left transition-all duration-200 ${
                    isActive
                      ? `${item.activeTabRing} bg-white shadow-[0_8px_22px_rgba(31,41,55,0.08)]`
                      : 'border-transparent bg-transparent hover:bg-white/60'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span
                        className={`h-2 w-2 rounded-full ${item.dotColor} ${
                          isActive ? 'opacity-100' : 'opacity-45 group-hover:opacity-80'
                        }`}
                      />
                      <span
                        className={`text-[11px] font-bold tracking-wider uppercase ${
                          isActive
                            ? item.eyebrowColor
                            : 'text-choupidou-ink/50 group-hover:text-choupidou-ink/75'
                        }`}
                      >
                        {item.number} · {item.tabSublabel}
                      </span>
                    </div>
                    <p
                      className={`mt-0.5 text-base font-bold tracking-tight sm:text-lg ${
                        isActive
                          ? 'text-choupidou-ink'
                          : 'text-choupidou-ink/60 group-hover:text-choupidou-ink'
                      }`}
                    >
                      {item.tabLabel}
                    </p>
                  </div>

                  <span
                    aria-hidden="true"
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-all ${
                      isActive
                        ? `${item.dotColor} text-white`
                        : 'bg-sand-100 text-choupidou-ink/45 group-hover:bg-sand-200 group-hover:text-choupidou-ink'
                    }`}
                  >
                    →
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Unified Clean Stage (same balanced layout for all 3 chapters) */}
      <section className="px-4 py-8 sm:px-6 sm:py-10">
        <div className="mx-auto max-w-6xl">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: Copy + 2 Highlights + CTAs */}
            <div className="lg:col-span-6">
              <p
                className={`text-xs font-bold tracking-[0.14em] uppercase ${current.eyebrowColor}`}
              >
                {current.eyebrow}
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-choupidou-ink sm:text-[2.1rem] sm:leading-tight">
                {current.title}
              </h2>
              <p className="mt-3.5 text-base leading-relaxed text-choupidou-ink/75">
                {current.description}
              </p>

              <div className="mt-6 grid grid-cols-2 gap-5 border-y border-sand-200/90 py-5">
                {current.highlights.map((h) => (
                  <div key={h.value}>
                    <p className={`text-xl font-bold sm:text-2xl ${h.color}`}>
                      {h.value}
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-choupidou-ink/70">
                      {h.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-5">
                <Link
                  to={current.ctaTo}
                  className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-white transition-all hover:-translate-y-0.5 ${current.ctaBg}`}
                >
                  <span>{current.ctaLabel}</span>
                  <span aria-hidden="true">→</span>
                </Link>

                {current.secondaryExternal ? (
                  <a
                    href={current.secondaryTo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-choupidou-ink/75 underline decoration-sand-200 underline-offset-4 transition-colors hover:text-choupidou-blue hover:decoration-choupidou-blue"
                  >
                    {current.secondaryLabel}
                  </a>
                ) : (
                  <Link
                    to={current.secondaryTo}
                    className="text-sm font-semibold text-choupidou-ink/75 underline decoration-sand-200 underline-offset-4 transition-colors hover:text-choupidou-pink hover:decoration-choupidou-pink"
                  >
                    {current.secondaryLabel}
                  </Link>
                )}
              </div>

              {/* Subtle Prev / Next stepper */}
              <div className="mt-8 flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Action précédente"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-sand-200 bg-white/80 text-sm font-bold text-choupidou-ink transition-colors hover:border-choupidou-ink/30 hover:bg-white"
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Action suivante"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-sand-200 bg-white/80 text-sm font-bold text-choupidou-ink transition-colors hover:border-choupidou-ink/30 hover:bg-white"
                >
                  →
                </button>
                <span className="ml-1 text-xs font-semibold text-choupidou-ink/50">
                  {activeIndex + 1} / {CHAPTERS.length}
                </span>
              </div>
            </div>

            {/* Right: Crisp Full Photo Frame */}
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-[2rem] border-4 border-white bg-sand-100 shadow-[0_22px_50px_rgba(31,41,55,0.12)]">
                <img
                  key={current.id}
                  src={current.photo}
                  alt={current.photoAlt}
                  width={1000}
                  height={680}
                  className="aspect-[16/11] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Typographic Manifesto — "La Réalité des Familles" */}
      <section className="px-4 py-10 sm:px-6 sm:py-14">
        <div className="mx-auto max-w-5xl border-y border-sand-200/90 py-10 text-center sm:py-12">
          <p className="text-xs font-bold tracking-[0.18em] text-choupidou-coral uppercase">
            La réalité des familles
          </p>
          <p className="mt-4 text-2xl font-bold leading-snug tracking-tight text-choupidou-ink sm:text-3xl lg:text-4xl">
            Les parents travaillent. Il y a{' '}
            <span className="text-choupidou-blue">d&apos;autres enfants</span> à
            la maison. Les grands-parents{' '}
            <span className="text-choupidou-pink">vivent loin.</span>
          </p>
          <p className="mx-auto mt-4 max-w-2xl text-base text-choupidou-ink/70 sm:text-lg">
            C&apos;est pour cela que Choupidou existe : transformer ces
            distances inévitables en moments de présence et de réconfort.
          </p>
        </div>
      </section>

      {/* Support & 66% Donation Simulator */}
      <SupportDonateSection />
    </main>
  );
}
