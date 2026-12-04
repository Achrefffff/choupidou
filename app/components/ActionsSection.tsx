import {useState} from 'react';
import {Link} from 'react-router';

interface ActionPanel {
  id: 'app' | 'cadeaux' | 'boutique';
  title: string;
  shortTitle: string;
  summary: string;
  ctaLabel: string;
  ctaTo: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  photo: string;
  photoAlt: string;
  accentBg: string;
  accentDot: string;
}

const ACTIONS: ActionPanel[] = [
  {
    id: 'app',
    title: 'Application Visio familles',
    shortTitle: 'Application',
    summary:
      "Conçue avec les équipes de pédiatrie et de néonatalogie, l'application permet aux soignants de partager photos et vidéos non médicales dans un espace privé pour rassurer les parents à distance.",
    ctaLabel: "Découvrir l'application",
    ctaTo: '/application',
    secondaryLabel: 'Accès espace parents',
    secondaryHref: 'https://video.choupidou.org/',
    photo:
      'https://choupidou.org/cdn/shop/files/photo-appli.png?v=1777791151&width=1000',
    photoAlt: "Soignante et famille reliées grâce à l'application Choupidou",
    accentBg: 'bg-choupidou-blue hover:bg-[#3F60F2]',
    accentDot: 'bg-choupidou-blue',
  },
  {
    id: 'cadeaux',
    title: 'Récolte de cadeaux',
    shortTitle: 'Cadeaux',
    summary:
      "Tout au long de l'année, nous collectons et offrons des peluches, jeux et petites attentions aux enfants hospitalisés pour adoucir leur séjour et faire entrer un peu de magie dans leur chambre.",
    ctaLabel: 'En savoir plus',
    ctaTo: '/nos-actions',
    photo:
      'https://choupidou.org/cdn/shop/files/enfantpeluche.jpg?v=1784801979&width=1000',
    photoAlt: 'Enfant souriant avec sa peluche',
    accentBg: 'bg-choupidou-coral hover:bg-[#E04956]',
    accentDot: 'bg-choupidou-coral',
  },
  {
    id: 'boutique',
    title: 'Boutique solidaire',
    shortTitle: 'Boutique',
    summary:
      "Des goodies et créations avec du sens : 100 % des bénéfices financent directement le déploiement de l'application Choupidou et nos actions auprès des services pédiatriques.",
    ctaLabel: 'Découvrir la boutique',
    ctaTo: '/boutique',
    photo:
      'https://cdn.shopify.com/s/files/1/0927/4061/6570/files/nosactions.png?v=1775631087&width=1000',
    photoAlt: 'Boutique solidaire Choupidou — des goodies avec du sens',
    accentBg: 'bg-choupidou-pink hover:bg-[#D83179]',
    accentDot: 'bg-choupidou-pink',
  },
];

export function ActionsSection() {
  const [activeId, setActiveId] = useState<ActionPanel['id']>('app');

  return (
    <section
      aria-labelledby="nos-actions-heading"
      className="relative px-4 py-10 sm:px-6 sm:py-14"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="max-w-2xl">
          <p className="text-xs font-bold tracking-[0.16em] text-choupidou-blue uppercase">
            Nos actions
          </p>
          <h2
            id="nos-actions-heading"
            className="mt-2 text-3xl font-bold tracking-tight text-choupidou-ink sm:text-4xl"
          >
            L&apos;amour n&apos;a plus de distance.
          </h2>
        </div>

        {/* 3 Expandable Horizontal Panels */}
        <div className="mt-8 flex flex-col gap-3.5 lg:h-[470px] lg:flex-row lg:gap-4">
          {ACTIONS.map((action) => {
            const isActive = action.id === activeId;
            return (
              <article
                key={action.id}
                onMouseEnter={() => setActiveId(action.id)}
                onClick={() => setActiveId(action.id)}
                className={`group relative cursor-pointer overflow-hidden rounded-[2rem] bg-choupidou-ink shadow-[0_18px_44px_rgba(31,41,55,0.12)] transition-all duration-500 ease-out ${
                  isActive
                    ? 'h-[380px] lg:h-full lg:flex-[2.6]'
                    : 'h-[88px] lg:h-full lg:flex-[0.85]'
                }`}
              >
                {/* Background photo */}
                <img
                  src={action.photo}
                  alt={action.photoAlt}
                  width={1000}
                  height={700}
                  loading={action.id === 'app' ? 'eager' : 'lazy'}
                  className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out ${
                    isActive
                      ? 'scale-100 opacity-95'
                      : 'scale-105 opacity-70 group-hover:opacity-85'
                  }`}
                />

                {/* Smooth dark gradient for crisp white legibility */}
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    isActive
                      ? 'bg-gradient-to-t from-choupidou-ink/90 via-choupidou-ink/35 to-transparent'
                      : 'bg-gradient-to-t from-choupidou-ink/85 via-choupidou-ink/45 to-choupidou-ink/20'
                  }`}
                />

                {/* Collapsed state label (desktop & mobile) */}
                <div
                  className={`absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 p-5 transition-opacity duration-300 lg:p-6 ${
                    isActive
                      ? 'pointer-events-none opacity-0'
                      : 'opacity-100 delay-100'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`h-2.5 w-2.5 shrink-0 rounded-full ${action.accentDot}`}
                    />
                    <h3 className="text-lg font-bold tracking-tight text-white">
                      {action.shortTitle}
                    </h3>
                  </div>
                  <span
                    aria-hidden="true"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/20 text-sm font-semibold text-white backdrop-blur-md"
                  >
                    +
                  </span>
                </div>

                {/* Expanded content */}
                <div
                  className={`absolute inset-x-0 bottom-0 p-6 transition-all duration-500 sm:p-8 ${
                    isActive
                      ? 'translate-y-0 opacity-100 delay-100'
                      : 'pointer-events-none translate-y-4 opacity-0'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`h-2.5 w-2.5 rounded-full ${action.accentDot}`}
                    />
                    <h3 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                      {action.title}
                    </h3>
                  </div>

                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/85 sm:text-[15px]">
                    {action.summary}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-4">
                    <Link
                      to={action.ctaTo}
                      onClick={(e) => e.stopPropagation()}
                      className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold text-white shadow-md transition-all hover:-translate-y-0.5 ${action.accentBg}`}
                    >
                      <span>{action.ctaLabel}</span>
                      <span aria-hidden="true">→</span>
                    </Link>

                    {action.secondaryLabel && action.secondaryHref ? (
                      <a
                        href={action.secondaryHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="rounded-full bg-white/15 px-4 py-2.5 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/25"
                      >
                        {action.secondaryLabel}
                      </a>
                    ) : null}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default ActionsSection;
