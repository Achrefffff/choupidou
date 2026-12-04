import {Link} from 'react-router';

const PILLARS = [
  {
    title: 'Préserver le lien affectif',
    description:
      'Maintenir la présence des parents, frères, sœurs et grands-parents grâce à des photos et vidéos non médicales du quotidien.',
    accentBg: 'bg-[#FFF0F1]',
    accentText: 'text-choupidou-coral',
    accentBorder: 'hover:border-choupidou-coral/35',
    badge: 'Lien familial',
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-5 w-5"
        aria-hidden="true"
      >
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
      </svg>
    ),
  },
  {
    title: 'Soulager les équipes soignantes',
    description:
      'Réduire les appels téléphoniques qui interrompent les soins : un partage simple en 10 secondes rassure la famille durablement.',
    accentBg: 'bg-[#FCEBF3]',
    accentText: 'text-choupidou-pink',
    accentBorder: 'hover:border-choupidou-pink/35',
    badge: 'Quotidien à l’hôpital',
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
        aria-hidden="true"
      >
        <path d="M11 2v2" />
        <path d="M5 2v2" />
        <path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1" />
        <path d="M8 15a6 6 0 0 0 12 0v-3" />
        <circle cx="20" cy="10" r="2" />
      </svg>
    ),
  },
  {
    title: 'Un cadre 100 % sécurisé',
    description:
      'Aucune donnée médicale n’est collectée. Les photos et vidéos restent privées, chiffrées et réservées aux proches autorisés.',
    accentBg: 'bg-[#EEF2FF]',
    accentText: 'text-choupidou-blue',
    accentBorder: 'hover:border-choupidou-blue/35',
    badge: 'Zéro donnée de santé',
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
        aria-hidden="true"
      >
        <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
] as const;

const STEPS = [
  {
    number: '01',
    title: "L'équipe capture un instant",
    description:
      'Un sourire, un dessin ou un moment calme pris en 10 secondes depuis le service pédiatrique.',
    numberStyle: 'bg-[#EEF2FF] text-choupidou-blue',
  },
  {
    number: '02',
    title: 'Envoi chiffré via Choupidou',
    description:
      'Le média est déposé dans un espace privé dédié à l’enfant, sans aucune donnée médicale.',
    numberStyle: 'bg-[#FCEBF3] text-choupidou-pink',
  },
  {
    number: '03',
    title: 'La famille le reçoit chez elle',
    description:
      'Parents, fratrie et grands-parents découvrent le moment instantanément et restent rassurés.',
    numberStyle: 'bg-[#FFF5E1] text-[#D98218]',
  },
] as const;

export function WhyChoupidouSection() {
  return (
    <section
      aria-labelledby="why-choupidou-heading"
      className="relative px-4 py-8 sm:px-6 sm:py-10 lg:py-12"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold tracking-[0.14em] text-choupidou-pink uppercase">
            Pourquoi Choupidou ?
          </p>
          <h2
            id="why-choupidou-heading"
            className="mt-3 text-3xl font-bold tracking-tight text-choupidou-ink sm:text-4xl"
          >
            Un enfant entouré est un enfant{' '}
            <span className="text-choupidou-blue">mieux accompagné.</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-choupidou-ink/70 sm:text-lg">
            Lorsque l&apos;hospitalisation impose la distance, chaque sourire
            partagé apaise les parents et soutient l&apos;enfant au quotidien.
          </p>
        </div>

        {/* Bento Grid: 3 Pillars */}
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {PILLARS.map((pillar) => (
            <article
              key={pillar.title}
              className={`group flex flex-col justify-between rounded-[1.75rem] border border-white/90 bg-white/85 p-6 shadow-[0_14px_38px_rgba(31,41,55,0.06)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-white/95 hover:shadow-[0_20px_48px_rgba(31,41,55,0.09)] sm:p-7 ${pillar.accentBorder}`}
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl ${pillar.accentBg} ${pillar.accentText} transition-transform duration-300 group-hover:scale-105`}
                  >
                    {pillar.icon}
                  </span>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${pillar.accentBg} ${pillar.accentText}`}
                  >
                    {pillar.badge}
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-bold tracking-tight text-choupidou-ink">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-choupidou-ink/70 sm:text-[15px]">
                  {pillar.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Wide Bottom Bento Card: 3-Step Flow */}
        <div className="mt-5 overflow-hidden rounded-[2rem] border border-white/90 bg-gradient-to-br from-white/92 via-white/85 to-sand-100/80 p-6 shadow-[0_18px_46px_rgba(31,41,55,0.07)] backdrop-blur-xl sm:p-8 lg:p-10">
          <div className="flex flex-col justify-between gap-4 border-b border-sand-200/80 pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold tracking-[0.14em] text-choupidou-blue uppercase">
                Comment ça marche
              </p>
              <h3 className="mt-1.5 text-2xl font-bold tracking-tight text-choupidou-ink sm:text-[1.65rem]">
                3 étapes simples entre l&apos;hôpital et la maison
              </h3>
            </div>

            <Link
              to="/application"
              className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-sand-200 bg-white px-5 py-2.5 text-sm font-semibold text-choupidou-ink shadow-xs transition-all hover:border-choupidou-blue/40 hover:text-choupidou-blue sm:self-auto"
            >
              <span>Voir l&apos;application en détail</span>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.2}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </Link>
          </div>

          <ol className="mt-7 grid gap-6 md:grid-cols-3 md:gap-8">
            {STEPS.map((step, index) => (
              <li key={step.number} className="relative flex flex-col">
                <div className="flex items-center gap-3">
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-bold ${step.numberStyle}`}
                  >
                    {step.number}
                  </span>
                  {index < STEPS.length - 1 ? (
                    <div
                      aria-hidden="true"
                      className="hidden h-px flex-1 border-t-2 border-dashed border-sand-200 md:block"
                    />
                  ) : null}
                </div>
                <h4 className="mt-4 text-base font-bold text-choupidou-ink">
                  {step.title}
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-choupidou-ink/70">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export default WhyChoupidouSection;
