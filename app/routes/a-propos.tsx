import {Link} from 'react-router';
import type {Route} from './+types/a-propos';
import SupportDonateSection from '~/components/SupportDonateSection';

const OFFICIAL_BADGE_URL =
  'https://choupidou.org/cdn/shop/files/logo-assorepu.jpg?v=1772658834&width=640';

const MILESTONES = [
  {
    step: 'Origine',
    title: 'Née au CHU de Bordeaux',
    description:
      "Face à l'isolement des enfants hospitalisés, Nelly et Pierre imaginent une passerelle simple entre l'hôpital et la maison, bientôt rejoints par Thierry.",
    dot: 'bg-choupidou-coral',
    ring: 'ring-[#FFF0F1]',
  },
  {
    step: 'Co-construction',
    title: 'Pensée avec les équipes soignantes',
    description:
      'Élaborée main dans la main avec les services de pédiatrie et de néonatalogie : zéro donnée médicale, 10 secondes pour partager un sourire.',
    dot: 'bg-choupidou-blue',
    ring: 'ring-[#EEF2FF]',
  },
  {
    step: "Aujourd'hui",
    title: 'Un mouvement national de solidarité',
    description:
      'Déploiement dans les établissements de santé, récoltes de cadeaux, boutique solidaire et réseau de bénévoles partout en France.',
    dot: 'bg-choupidou-pink',
    ring: 'ring-[#FCEBF3]',
  },
] as const;

const FOUNDER_PHOTOS = [
  {
    src: 'https://choupidou.org/cdn/shop/files/bureau.png?v=1765148271&width=600',
    alt: 'Nelly — Co-fondatrice de Choupidou',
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

const JEVEUXAIDER_URL =
  'https://www.jeveuxaider.gouv.fr/organisations/28458-choupidou';

const COMMITMENTS = [
  {
    title: 'Douceur & proximité',
    description:
      "Briser la solitude de l'hospitalisation en permettant à l'enfant de sentir la présence de ses parents, frères, sœurs et grands-parents.",
    dot: 'bg-choupidou-coral',
  },
  {
    title: 'Simplicité pour les soignants',
    description:
      "S'intégrer naturellement dans la vie du service de pédiatrie ou de néonatalogie, sans jamais ajouter de charge au personnel hospitalier.",
    dot: 'bg-choupidou-pink',
  },
  {
    title: 'Confiance & sécurité',
    description:
      'La confidentialité est au cœur de Choupidou : aucune donnée médicale n’est collectée et chaque espace reste strictement privé.',
    dot: 'bg-choupidou-blue',
  },
] as const;

export const meta: Route.MetaFunction = () => [
  {title: 'À propos — Choupidou'},
  {
    name: 'description',
    content:
      "Découvrez l'histoire de Choupidou, association d'intérêt général née au CHU de Bordeaux pour maintenir le lien entre les enfants hospitalisés et leurs proches.",
  },
];

export default function AProposPage() {
  return (
    <main className="min-h-screen">
      {/* Editorial Header + Origin Story */}
      <section className="px-4 pt-8 pb-10 sm:px-6 sm:pt-12 sm:pb-14">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-xs font-bold tracking-[0.16em] text-choupidou-pink uppercase">
              À propos de Choupidou
            </p>
            <h1 className="mt-2.5 text-4xl font-bold leading-[1.08] tracking-tight text-choupidou-ink sm:text-5xl">
              Mettre la technologie au service de{' '}
              <span className="relative inline-block text-choupidou-blue">
                l&apos;humain.
                <svg
                  viewBox="0 0 220 12"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-1 left-0 w-full text-choupidou-sun"
                >
                  <path
                    d="M3 9C55 3 160 2 217 8.5"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>
          </div>

          <div className="mt-10 grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Authentic Story */}
            <div className="space-y-5 text-base leading-relaxed text-choupidou-ink/80 sm:text-[17px] lg:col-span-6">
              <p className="text-lg font-medium text-choupidou-ink sm:text-xl">
                Quand un enfant est hospitalisé, le lien avec sa famille se
                fragilise. L&apos;absence, la distance, les contraintes de
                l&apos;hôpital… autant de barrières qui créent de la solitude là
                où il devrait y avoir du réconfort.
              </p>

              <p>
                <strong>Choupidou</strong> est né de cette réalité, au{' '}
                <strong>CHU de Bordeaux</strong>. Fondée par{' '}
                <strong>Nelly</strong> et <strong>Pierre</strong>, rejoints par{' '}
                <strong>Thierry</strong> et une équipe de bénévoles passionnés,
                l&apos;association a une mission simple : maintenir le lien
                entre l&apos;enfant hospitalisé et ses proches grâce à une
                technologie douce, rassurante et sécurisée.
              </p>

              <p>
                Conçu main dans la main avec des professionnels de santé,
                Choupidou s&apos;intègre naturellement dans l&apos;hôpital, sans
                ajouter de charge supplémentaire au personnel soignant. Et parce
                que la confiance est essentielle, la sécurité et la
                confidentialité des données sont au cœur de la solution.
              </p>

              <blockquote className="border-l-3 border-choupidou-pink pl-5 text-base font-semibold text-choupidou-ink italic sm:text-lg">
                « Notre promesse : mettre la technologie au service de
                l&apos;humain, pour que chaque enfant puisse sentir la présence
                de sa famille, même à distance. »
              </blockquote>
            </div>

            {/* Clean Visual Timeline + Official Badge */}
            <div className="lg:col-span-6">
              <div className="rounded-[2rem] border border-white/95 bg-white/85 p-6 shadow-[0_18px_46px_rgba(31,41,55,0.07)] backdrop-blur-md sm:p-8">
                <p className="text-xs font-bold tracking-[0.16em] text-choupidou-blue uppercase">
                  Notre parcours
                </p>

                <ol className="relative mt-6 space-y-7 before:absolute before:top-2 before:bottom-2 before:left-[9px] before:w-px before:bg-sand-200">
                  {MILESTONES.map((milestone) => (
                    <li key={milestone.title} className="relative pl-8">
                      <span
                        aria-hidden="true"
                        className={`absolute top-1.5 left-0 h-5 w-5 rounded-full border-4 border-white ring-4 ${milestone.dot} ${milestone.ring}`}
                      />
                      <p className="text-[11px] font-bold tracking-[0.12em] text-choupidou-ink/50 uppercase">
                        {milestone.step}
                      </p>
                      <h2 className="mt-0.5 text-lg font-bold text-choupidou-ink">
                        {milestone.title}
                      </h2>
                      <p className="mt-1 text-sm leading-relaxed text-choupidou-ink/70">
                        {milestone.description}
                      </p>
                    </li>
                  ))}
                </ol>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-sand-200/80 pt-5">
                  <div>
                    <p className="text-xs font-bold text-choupidou-ink">
                      Reconnue d&apos;intérêt général
                    </p>
                    <p className="text-[11px] text-choupidou-ink/60">
                      Dons déductibles à 66 % (particuliers) · 60 % (mécénat)
                    </p>
                  </div>
                  <img
                    src={OFFICIAL_BADGE_URL}
                    alt="Association reconnue d'intérêt général — Don déductible à 66 % — République Française"
                    loading="lazy"
                    className="h-14 w-auto rounded-lg object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3 Commitments — Clean open editorial row */}
      <section
        aria-labelledby="engagements-heading"
        className="px-4 py-8 sm:px-6 sm:py-12"
      >
        <div className="mx-auto max-w-7xl border-y border-sand-200/90 py-10">
          <p className="text-xs font-bold tracking-[0.16em] text-choupidou-blue uppercase">
            Nos engagements
          </p>
          <h2
            id="engagements-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-choupidou-ink sm:text-3xl"
          >
            Ce qui guide chacune de nos décisions
          </h2>

          <div className="mt-8 grid gap-8 md:grid-cols-3 md:gap-10">
            {COMMITMENTS.map((item) => (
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
                <p className="mt-2.5 text-sm leading-relaxed text-choupidou-ink/75 sm:text-[15px]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Founders & Volunteer Community */}
      <section
        aria-labelledby="equipe-heading"
        className="px-4 py-8 sm:px-6 sm:py-12"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-8 rounded-[2rem] border border-white/90 bg-white/80 p-6 shadow-[0_18px_46px_rgba(31,41,55,0.07)] backdrop-blur-md sm:p-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <p className="text-xs font-bold tracking-[0.16em] text-choupidou-coral uppercase">
              Une aventure humaine
            </p>
            <h2
              id="equipe-heading"
              className="mt-2 text-2xl font-bold tracking-tight text-choupidou-ink sm:text-3xl"
            >
              Des fondateurs entourés d&apos;une communauté de bénévoles
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-choupidou-ink/75 sm:text-base">
              Autour de Nelly, Pierre et Thierry, des pilotes et bénévoles
              partout en France font vivre les pôles déploiement, relations
              hôpitaux, partenariats, design et communication.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href={JEVEUXAIDER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-choupidou-pink px-5 py-3 text-sm font-bold text-white shadow-[0_8px_22px_rgba(236,65,137,0.3)] transition-all hover:-translate-y-0.5 hover:bg-[#DC337B]"
              >
                <span>Rejoindre les bénévoles</span>
                <span aria-hidden="true">→</span>
              </a>
              <Link
                to="/contact"
                className="text-sm font-semibold text-choupidou-ink/75 underline decoration-sand-200 underline-offset-4 transition-colors hover:text-choupidou-blue hover:decoration-choupidou-blue"
              >
                Nous écrire
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-3 items-center gap-3 lg:col-span-6">
            {FOUNDER_PHOTOS.map((founder) => (
              <div
                key={founder.alt}
                className="flex items-center justify-center rounded-2xl bg-sand-50/70 p-2 transition-transform duration-300 hover:-translate-y-1"
              >
                <img
                  src={founder.src}
                  alt={founder.alt}
                  loading="lazy"
                  className="h-36 w-auto rounded-xl object-contain sm:h-44"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Donation Simulator & Support */}
      <SupportDonateSection />
    </main>
  );
}
