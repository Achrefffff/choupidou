import {Link} from 'react-router';
import type {Route} from './+types/equipe';
import Lanyard from '~/components/Lanyard';

const JEVEUXAIDER_URL =
  'https://www.jeveuxaider.gouv.fr/organisations/28458-choupidou';

const CHOUPIDOU_LOGO_BACK =
  'https://cdn.shopify.com/s/files/1/0927/4061/6570/files/logo_choupidou_d0e570e1-9b00-44ee-8860-0eecb43b5d1c.png?v=1765922808&width=400';

const VISIONNAIRES = [
  {
    src: 'https://choupidou.org/cdn/shop/files/bureau.png?v=1765148271&width=600',
    alt: 'Nelly Meunier — Présidente rêveuse',
  },
  {
    src: 'https://choupidou.org/cdn/shop/files/bureau_1.png?v=1765148271&width=600',
    alt: 'Pierre — Co-fondateur de Choupidou',
  },
  {
    src: 'https://choupidou.org/cdn/shop/files/bureau_2.png?v=1765148270&width=600',
    alt: 'Thierry — Co-fondateur de Choupidou',
  },
] as const;

const PILOTES = [
  {
    id: 'anais-design',
    name: 'Anaïs',
    role: 'Design',
    photo: 'https://choupidou.org/cdn/shop/files/anais.png?v=1777104862&width=700',
    accent: '#5272FF',
    dot: 'bg-choupidou-blue',
  },
  {
    id: 'laurentina',
    name: 'Laurentina',
    role: 'Presse',
    photo:
      'https://choupidou.org/cdn/shop/files/laurentine.png?v=1777105235&width=700',
    accent: '#F15B67',
    dot: 'bg-choupidou-coral',
  },
  {
    id: 'julien',
    name: 'Julien',
    role: 'Partenariat',
    photo:
      'https://choupidou.org/cdn/shop/files/julien.png?v=1777105235&width=700',
    accent: '#5272FF',
    dot: 'bg-choupidou-blue',
  },
  {
    id: 'anais-usa',
    name: 'Anaïs',
    role: 'Lien avec les USA',
    photo:
      'https://choupidou.org/cdn/shop/files/anais2.png?v=1777105234&width=700',
    accent: '#EC4189',
    dot: 'bg-choupidou-pink',
  },
  {
    id: 'alba',
    name: 'Alba',
    role: 'Réseaux sociaux',
    photo: 'https://choupidou.org/cdn/shop/files/alba.png?v=1777105234&width=700',
    accent: '#EC4189',
    dot: 'bg-choupidou-pink',
  },
  {
    id: 'marlene',
    name: 'Marlène',
    role: 'Partenariat',
    photo:
      'https://choupidou.org/cdn/shop/files/marlene.png?v=1777105234&width=700',
    accent: '#F15B67',
    dot: 'bg-choupidou-coral',
  },
  {
    id: 'ambre',
    name: 'Ambre',
    role: 'Base de données',
    photo:
      'https://choupidou.org/cdn/shop/files/ambre.png?v=1777105235&width=700',
    accent: '#5272FF',
    dot: 'bg-choupidou-blue',
  },
] as const;

const WHY_JOIN = [
  {
    title: 'Faire la différence',
    description:
      "Toutes les compétences sont les bienvenues : pas besoin d'être expert(e) pour contribuer concrètement.",
    dot: 'bg-choupidou-pink',
  },
  {
    title: 'Apprendre et grandir',
    description:
      "Choupidou, c'est avant tout une histoire de rencontres bienveillantes et d'expériences enrichissantes.",
    dot: 'bg-choupidou-blue',
  },
  {
    title: 'À ton rythme',
    description:
      'Que tu aies 2 heures ou 20 heures par mois à offrir, chaque contribution compte et fait avancer la mission.',
    dot: 'bg-choupidou-coral',
  },
] as const;

export const meta: Route.MetaFunction = () => [
  {title: 'Notre équipe — Choupidou'},
  {
    name: 'description',
    content:
      "Découvrez les fondateurs, les pilotes et les bénévoles qui font vivre l'association Choupidou au quotidien auprès des enfants hospitalisés.",
  },
];

export default function EquipePage() {
  return (
    <main className="min-h-screen">
      {/* Clean Centered Header + 3 Founders right up front */}
      <section className="px-4 pt-8 pb-10 sm:px-6 sm:pt-12 sm:pb-12">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold tracking-[0.16em] text-choupidou-blue uppercase">
              L&apos;association
            </p>
            <h1 className="mt-2.5 text-4xl font-bold leading-[1.08] tracking-tight text-choupidou-ink sm:text-5xl">
              L&apos;équipe{' '}
              <span className="relative inline-block text-choupidou-pink">
                Choupidou.
                <svg
                  viewBox="0 0 240 12"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-1 left-0 w-full text-choupidou-sun"
                >
                  <path
                    d="M3 9C62 3 175 2 237 8.5"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-choupidou-ink/75 sm:text-lg">
              Des fondateurs et des bénévoles engagés qui unissent leurs
              compétences pour maintenir le lien entre les enfants hospitalisés
              et leurs proches.
            </p>
          </div>

          {/* Les 3 visionnaires — directly floating on the sand background, zero white card */}
          <div className="mx-auto mt-10 max-w-4xl">
            <div className="text-center">
              <p className="text-xs font-bold tracking-[0.16em] text-choupidou-coral uppercase">
                Les visionnaires
              </p>
              <p className="mt-1.5 text-sm font-medium text-choupidou-ink/75 sm:text-base">
                « Un enfant entouré, c&apos;est un enfant mieux soigné, mieux
                compris, mieux accompagné. »
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-8">
              {VISIONNAIRES.map((founder) => (
                <div
                  key={founder.alt}
                  className="flex items-center justify-center transition-transform duration-300 hover:-translate-y-1.5"
                >
                  <img
                    src={founder.src}
                    alt={founder.alt}
                    className="h-56 w-auto object-contain drop-shadow-[0_14px_28px_rgba(31,41,55,0.12)] sm:h-64"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Nos pilotes — Interactive 3D Swinging Lanyard Showcase */}
      <section
        aria-labelledby="pilotes-heading"
        className="px-4 py-8 sm:px-6 sm:py-12"
      >
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-[0.16em] text-choupidou-blue uppercase">
                Nos pilotes
              </p>
              <h2
                id="pilotes-heading"
                className="mt-1.5 text-2xl font-bold tracking-tight text-choupidou-ink sm:text-3xl"
              >
                Celles et ceux qui font battre le cœur de Choupidou
              </h2>
            </div>

            <Link
              to="/a-propos"
              className="text-sm font-semibold text-choupidou-ink/70 underline decoration-sand-200 underline-offset-4 transition-colors hover:text-choupidou-blue hover:decoration-choupidou-blue"
            >
              Découvrir notre histoire
            </Link>
          </div>

          <div className="no-scrollbar -mx-4 mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0 lg:grid lg:grid-cols-4 lg:overflow-visible lg:pb-0">
            {PILOTES.map((member) => (
              <div
                key={member.id}
                className="h-[360px] w-[76vw] max-w-[290px] shrink-0 snap-center lg:w-full lg:max-w-none"
              >
                <Lanyard
                  frontImage={member.photo}
                  backImage={CHOUPIDOU_LOGO_BACK}
                  badgeName={member.name}
                  badgeRole={member.role}
                  badgeAccent={member.accent}
                  imageFit="cover"
                  cardColor="#ffffff"
                  orientation="portrait"
                  finish="glossy"
                  cornerRadius={0.32}
                  size={0.7}
                  anchor="center"
                  strapLength={0.34}
                  strapColor={member.accent}
                  strapWidth={0.62}
                  metal="silver"
                  gravity={1}
                  damping={0.5}
                  elasticity={0.5}
                  breeze={0.45}
                  interactive
                  intro
                />
              </div>
            ))}

            {/* 8th slot: Become a volunteer */}
            <a
              href={JEVEUXAIDER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group my-auto flex h-[280px] w-[76vw] max-w-[290px] shrink-0 snap-center flex-col justify-between rounded-[2rem] border-2 border-dashed border-choupidou-pink/35 bg-white/40 p-6 backdrop-blur-xs transition-all duration-300 hover:-translate-y-1 hover:border-choupidou-pink hover:bg-white/65 lg:w-full lg:max-w-none"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-choupidou-pink text-white shadow-sm transition-transform duration-300 group-hover:scale-110">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.4}
                  strokeLinecap="round"
                  className="h-6 w-6"
                  aria-hidden="true"
                >
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </span>

              <div>
                <p className="text-xs font-bold tracking-[0.12em] text-choupidou-pink uppercase">
                  Bénévolat
                </p>
                <h3 className="mt-1 text-xl font-bold leading-snug text-choupidou-ink">
                  Et pourquoi pas toi ?
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-choupidou-ink/70">
                  Rejoins un pôle selon ton temps et tes envies.
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-choupidou-pink">
                  <span>Devenir bénévole</span>
                  <span
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-1"
                  >
                    →
                  </span>
                </span>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* Why join */}
      <section
        aria-labelledby="rejoindre-equipe-heading"
        className="px-4 py-8 sm:px-6 sm:py-12"
      >
        <div className="mx-auto max-w-7xl border-t border-sand-200/90 pt-10">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.16em] text-choupidou-pink uppercase">
              Nous rejoindre
            </p>
            <h2
              id="rejoindre-equipe-heading"
              className="mt-2 text-2xl font-bold tracking-tight text-choupidou-ink sm:text-3xl"
            >
              Pourquoi rejoindre l&apos;aventure Choupidou ?
            </h2>
          </div>

          <div className="mt-8 grid gap-8 md:grid-cols-3 md:gap-10">
            {WHY_JOIN.map((item) => (
              <div key={item.title}>
                <div className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className={`h-2.5 w-2.5 rounded-full ${item.dot}`}
                  />
                  <h3 className="text-lg font-bold text-choupidou-ink">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-choupidou-ink/75 sm:text-[15px]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={JEVEUXAIDER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-choupidou-pink px-6 py-3 text-sm font-bold text-white shadow-[0_8px_22px_rgba(236,65,137,0.3)] transition-all hover:-translate-y-0.5 hover:bg-[#DC337B]"
            >
              <span>Devenir bénévole avec le cœur</span>
              <span aria-hidden="true">→</span>
            </a>
            <Link
              to="/contact"
              className="text-sm font-semibold text-choupidou-ink/75 underline decoration-sand-200 underline-offset-4 transition-colors hover:text-choupidou-blue hover:decoration-choupidou-blue"
            >
              Nous contacter
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
