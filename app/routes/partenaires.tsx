import {useState} from 'react';
import {Link} from 'react-router';
import type {Route} from './+types/partenaires';

type PartnerCategory = 'all' | 'entreprises' | 'institutions' | 'tech';

interface Partner {
  name: string;
  category: Exclude<PartnerCategory, 'all'>;
  categoryLabel: string;
  logo: string;
  invertToDark?: boolean;
  dot: string;
}

const PARTNERS: Partner[] = [
  {
    name: 'KEA',
    category: 'entreprises',
    categoryLabel: 'Partenaire engagé',
    logo: 'https://cdn.shopify.com/s/files/1/0927/4061/6570/files/LogoKEA_png.webp?v=1796393396&width=320',
    invertToDark: true,
    dot: 'bg-choupidou-pink',
  },
  {
    name: 'Ville de Bordeaux',
    category: 'institutions',
    categoryLabel: 'Institution',
    logo: 'https://cdn.shopify.com/s/files/1/0927/4061/6570/files/Ville_de_Bordeaux.webp?v=1772650632&width=320',
    dot: 'bg-choupidou-blue',
  },
  {
    name: 'Resah',
    category: 'institutions',
    categoryLabel: 'Santé & hôpitaux',
    logo: 'https://cdn.shopify.com/s/files/1/0927/4061/6570/files/resah.webp?v=1772650632&width=320',
    dot: 'bg-choupidou-blue',
  },
  {
    name: 'La Grande Récré',
    category: 'entreprises',
    categoryLabel: 'Enfance & cadeaux',
    logo: 'https://cdn.shopify.com/s/files/1/0927/4061/6570/files/la-grande-recre.webp?v=1772650632&width=320',
    dot: 'bg-choupidou-coral',
  },
  {
    name: 'Kiprun',
    category: 'entreprises',
    categoryLabel: 'Sport & défis',
    logo: 'https://cdn.shopify.com/s/files/1/0927/4061/6570/files/kiprun.jpg?v=1777396259&width=320',
    dot: 'bg-choupidou-coral',
  },
  {
    name: 'Shopify',
    category: 'tech',
    categoryLabel: 'Technologie',
    logo: 'https://cdn.shopify.com/s/files/1/0927/4061/6570/files/shopify.webp?v=1772650634&width=320',
    dot: 'bg-choupidou-blue',
  },
  {
    name: 'Heliaq',
    category: 'tech',
    categoryLabel: 'Numérique',
    logo: 'https://cdn.shopify.com/s/files/1/0927/4061/6570/files/LogoHeliaqbleu.webp?v=1777789125&width=320',
    dot: 'bg-choupidou-blue',
  },
  {
    name: 'Crédit Mutuel Sud-Ouest',
    category: 'entreprises',
    categoryLabel: 'Mécénat local',
    logo: 'https://cdn.shopify.com/s/files/1/0927/4061/6570/files/CMSO.webp?v=1772650634&width=320',
    dot: 'bg-choupidou-pink',
  },
  {
    name: 'Laboratoires Gilbert',
    category: 'institutions',
    categoryLabel: 'Santé & pédiatrie',
    logo: 'https://cdn.shopify.com/s/files/1/0927/4061/6570/files/gilbert.webp?v=1772650634&width=320',
    dot: 'bg-choupidou-blue',
  },
  {
    name: 'Bordo Buro',
    category: 'entreprises',
    categoryLabel: 'Entreprise locale',
    logo: 'https://cdn.shopify.com/s/files/1/0927/4061/6570/files/bordo-buro.webp?v=1772650633&width=320',
    dot: 'bg-choupidou-sun',
  },
  {
    name: "Connor's",
    category: 'entreprises',
    categoryLabel: 'Partenaire',
    logo: 'https://cdn.shopify.com/s/files/1/0927/4061/6570/files/Connor_s.webp?v=1772650635&width=320',
    dot: 'bg-choupidou-coral',
  },
  {
    name: 'Tee-Shirt Express',
    category: 'entreprises',
    categoryLabel: 'Textile solidaire',
    logo: 'https://cdn.shopify.com/s/files/1/0927/4061/6570/files/tee-shirt-express.webp?v=1772650634&width=320',
    dot: 'bg-choupidou-pink',
  },
  {
    name: 'SocialFlux',
    category: 'tech',
    categoryLabel: 'Communication',
    logo: 'https://cdn.shopify.com/s/files/1/0927/4061/6570/files/SocialFlux_LogoFinal.png?v=1772891344&width=320',
    dot: 'bg-choupidou-blue',
  },
];

const FILTERS: {id: PartnerCategory; label: string}[] = [
  {id: 'all', label: 'Tous'},
  {id: 'entreprises', label: 'Entreprises & mécènes'},
  {id: 'institutions', label: 'Santé & institutions'},
  {id: 'tech', label: 'Tech & communication'},
];

const WAYS_TO_PARTNER = [
  {
    title: 'Mécénat financier',
    description:
      "Financez l'équipement d'un service de pédiatrie ou le développement de l'application tout en bénéficiant de 60 % de réduction d'impôt (IS).",
    dot: 'bg-choupidou-pink',
  },
  {
    title: 'Mécénat de compétences & en nature',
    description:
      'Mettez à disposition le savoir-faire de vos équipes, du matériel, des jouets ou un soutien logistique pour nos actions.',
    dot: 'bg-choupidou-blue',
  },
  {
    title: 'Défis & événements solidaires',
    description:
      'Mobilisez vos collaborateurs autour d’une course, d’une collecte de cadeaux ou d’une opération produit-partage.',
    dot: 'bg-choupidou-coral',
  },
] as const;

const SPONSOR_PRESETS = [500, 1000, 2500, 5000] as const;

function formatEuro(value: number): string {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(value);
}

export const meta: Route.MetaFunction = () => [
  {title: 'Nos partenaires — Choupidou'},
  {
    name: 'description',
    content:
      "Découvrez les entreprises, institutions et acteurs de santé qui soutiennent l'association Choupidou auprès des enfants hospitalisés, et simulez votre mécénat (60 % déductible).",
  },
];

export default function PartenairesPage() {
  const [filter, setFilter] = useState<PartnerCategory>('all');
  const [amount, setAmount] = useState<number>(1000);
  const [customInput, setCustomInput] = useState<string>('');

  const filteredPartners =
    filter === 'all'
      ? PARTNERS
      : PARTNERS.filter((partner) => partner.category === filter);

  const effectiveAmount = Math.max(100, Number.isFinite(amount) ? amount : 1000);
  const netCorporateCost = Math.round(effectiveAmount * 0.4);

  const handlePresetClick = (preset: number) => {
    setAmount(preset);
    setCustomInput('');
  };

  const handleCustomChange = (raw: string) => {
    const cleaned = raw.replace(/[^\d]/g, '').slice(0, 6);
    setCustomInput(cleaned);
    const parsed = Number(cleaned);
    if (parsed > 0) {
      setAmount(parsed);
    }
  };

  return (
    <main className="min-h-screen">
      {/* Header + Inline Filter Tabs */}
      <section className="px-4 pt-8 pb-6 sm:px-6 sm:pt-12 sm:pb-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 border-b border-sand-200/90 pb-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-[0.16em] text-choupidou-blue uppercase">
                Nos partenaires
              </p>
              <h1 className="mt-2 text-4xl font-bold leading-[1.08] tracking-tight text-choupidou-ink sm:text-5xl">
                Ils font grandir la{' '}
                <span className="relative inline-block text-choupidou-pink">
                  chaîne de solidarité.
                  <svg
                    viewBox="0 0 320 12"
                    fill="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-1 left-0 w-full text-choupidou-sun"
                  >
                    <path
                      d="M3 9C85 3 235 2 317 8.5"
                      stroke="currentColor"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h1>
              <p className="mt-4 text-base leading-relaxed text-choupidou-ink/75 sm:text-lg">
                Aux côtés de Choupidou, des entreprises, institutions et acteurs
                de santé mettent leur énergie et leurs valeurs au service des
                enfants hospitalisés et de leurs familles.
              </p>
            </div>

            <div
              role="group"
              aria-label="Filtrer les partenaires"
              className="flex flex-wrap items-center gap-5"
            >
              {FILTERS.map((item) => {
                const isActive = filter === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setFilter(item.id)}
                    className={`border-b-2 pb-1.5 text-sm font-semibold transition-colors ${
                      isActive
                        ? 'border-choupidou-blue text-choupidou-ink'
                        : 'border-transparent text-choupidou-ink/55 hover:text-choupidou-ink'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Airy, Homogeneous Partner Logo Wall */}
      <section
        aria-label="Logos des partenaires de Choupidou"
        className="px-4 py-6 sm:px-6 sm:py-8"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 sm:grid-cols-3 md:gap-5 lg:grid-cols-4">
          {filteredPartners.map((partner) => (
            <div
              key={partner.name}
              className="group relative flex h-36 flex-col items-center justify-center rounded-3xl border border-sand-200/75 bg-white/55 px-6 py-5 backdrop-blur-xs transition-all duration-300 hover:-translate-y-1 hover:border-white hover:bg-white/95 hover:shadow-[0_16px_38px_rgba(31,41,55,0.08)] sm:h-40"
            >
              <img
                src={partner.logo}
                alt={partner.name}
                loading="lazy"
                className={`max-h-14 max-w-[140px] object-contain transition-transform duration-300 group-hover:-translate-y-1.5 ${
                  partner.invertToDark ? 'brightness-0' : ''
                }`}
              />
              <div className="mt-3 flex items-center gap-1.5 text-[11px] font-semibold text-choupidou-ink/55 transition-colors group-hover:text-choupidou-ink/85">
                <span
                  aria-hidden="true"
                  className={`h-1.5 w-1.5 rounded-full ${partner.dot}`}
                />
                <span>{partner.categoryLabel}</span>
              </div>
            </div>
          ))}

          {/* Invitation tile */}
          <a
            href="mailto:contact@choupidou.org?subject=Devenir%20partenaire%20Choupidou"
            className="group flex h-36 flex-col items-center justify-center rounded-3xl border-2 border-dashed border-choupidou-blue/35 bg-white/35 px-5 text-center backdrop-blur-xs transition-all duration-300 hover:-translate-y-1 hover:border-choupidou-blue hover:bg-white/75 sm:h-40"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#EEF2FF] text-choupidou-blue transition-transform duration-200 group-hover:scale-110">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.4}
                strokeLinecap="round"
                className="h-5 w-5"
                aria-hidden="true"
              >
                <path d="M12 5v14M5 12h14" />
              </svg>
            </span>
            <span className="mt-2.5 text-sm font-bold text-choupidou-ink">
              Votre logo ici ?
            </span>
            <span className="text-xs font-semibold text-choupidou-blue">
              Devenir partenaire →
            </span>
          </a>
        </div>
      </section>

      {/* Become a Partner + Corporate 60% Tax-Deduction Simulator */}
      <section
        aria-labelledby="mecenat-heading"
        className="px-4 py-10 sm:px-6 sm:py-14"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-10 border-t border-sand-200/90 pt-12 lg:grid-cols-12 lg:gap-12">
          {/* Left: 3 ways to partner */}
          <div className="lg:col-span-6">
            <p className="text-xs font-bold tracking-[0.16em] text-choupidou-pink uppercase">
              Mécénat &amp; sponsoring
            </p>
            <h2
              id="mecenat-heading"
              className="mt-2 text-3xl font-bold tracking-tight text-choupidou-ink sm:text-4xl"
            >
              Engagez votre entreprise auprès des enfants hospitalisés.
            </h2>
            <p className="mt-3.5 text-base leading-relaxed text-choupidou-ink/75">
              Que vous soyez une PME locale ou un grand groupe, nous construisons
              des partenariats sur mesure, transparents et porteurs de sens pour
              vos équipes.
            </p>

            <dl className="mt-7 divide-y divide-sand-200/90 border-y border-sand-200/90">
              {WAYS_TO_PARTNER.map((way) => (
                <div key={way.title} className="flex items-start gap-3.5 py-4">
                  <span
                    aria-hidden="true"
                    className={`mt-2 h-2.5 w-2.5 shrink-0 rounded-full ${way.dot}`}
                  />
                  <div>
                    <dt className="text-base font-bold text-choupidou-ink">
                      {way.title}
                    </dt>
                    <dd className="mt-0.5 text-sm leading-relaxed text-choupidou-ink/70">
                      {way.description}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>

          {/* Right: Interactive 60% Corporate Sponsorship Simulator */}
          <div className="lg:col-span-6">
            <div className="rounded-[2rem] border border-white/95 bg-white/85 p-6 shadow-[0_20px_52px_rgba(31,41,55,0.08)] backdrop-blur-xl sm:p-8">
              <p className="text-xs font-bold tracking-[0.14em] text-choupidou-blue uppercase">
                Simulateur mécénat · 60 % IS
              </p>
              <h3 className="mt-1.5 text-xl font-bold tracking-tight text-choupidou-ink sm:text-2xl">
                Calculez le coût réel de votre soutien
              </h3>
              <p className="mt-1 text-xs text-choupidou-ink/60">
                Choupidou est reconnue d&apos;intérêt général : vos dons ouvrent
                droit à une réduction d&apos;impôt sur les sociétés de 60 %.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {SPONSOR_PRESETS.map((preset) => {
                  const isSelected = customInput === '' && amount === preset;
                  return (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => handlePresetClick(preset)}
                      className={`rounded-2xl border py-3 text-sm font-bold transition-all ${
                        isSelected
                          ? 'border-choupidou-blue bg-choupidou-blue text-white shadow-[0_8px_20px_rgba(82,114,255,0.3)]'
                          : 'border-sand-200 bg-sand-50/70 text-choupidou-ink hover:border-choupidou-blue/45 hover:bg-white'
                      }`}
                    >
                      {formatEuro(preset)}
                    </button>
                  );
                })}
              </div>

              <div className="mt-3">
                <label htmlFor="custom-sponsor-amount" className="sr-only">
                  Autre montant de mécénat en euros
                </label>
                <div className="relative">
                  <input
                    id="custom-sponsor-amount"
                    type="text"
                    inputMode="numeric"
                    value={customInput}
                    onChange={(e) => handleCustomChange(e.target.value)}
                    placeholder="Autre montant (ex. 3000)"
                    className="w-full rounded-2xl border border-sand-200 bg-sand-50/60 py-3 pr-10 pl-4 text-sm font-semibold text-choupidou-ink placeholder:font-normal placeholder:text-choupidou-ink/45 focus:border-choupidou-blue focus:bg-white focus:outline-none"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-sm font-bold text-choupidou-ink/55"
                  >
                    €
                  </span>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between gap-4 rounded-2xl border border-sand-200/80 bg-sand-50/90 px-4 py-3.5">
                <div>
                  <p className="text-xs font-semibold text-choupidou-ink/70">
                    Coût réel après déduction fiscale (60 %)
                  </p>
                  <p className="mt-0.5 text-[11px] text-choupidou-ink/55">
                    Reçu fiscal Cerfa délivré par Choupidou
                  </p>
                </div>
                <p className="shrink-0 text-2xl font-bold tracking-tight text-choupidou-blue">
                  {formatEuro(netCorporateCost)}
                </p>
              </div>

              <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                <a
                  href={`mailto:contact@choupidou.org?subject=${encodeURIComponent(
                    `Partenariat entreprise — ${formatEuro(effectiveAmount)}`,
                  )}`}
                  className="flex flex-1 items-center justify-center gap-2 rounded-full bg-choupidou-blue px-6 py-3.5 text-sm font-bold text-white shadow-[0_10px_24px_rgba(82,114,255,0.3)] transition-all hover:-translate-y-0.5 hover:bg-[#3F60F2]"
                >
                  <span>Parler de votre partenariat</span>
                  <span aria-hidden="true">→</span>
                </a>
                <Link
                  to="/contact"
                  className="flex items-center justify-center rounded-full border border-sand-200 bg-white px-5 py-3.5 text-sm font-semibold text-choupidou-ink transition-colors hover:border-choupidou-pink/40 hover:text-choupidou-pink"
                >
                  Formulaire
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
