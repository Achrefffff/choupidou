import {useState} from 'react';
import {Link} from 'react-router';
import type {Route} from './+types/faire-un-don';

const HELLOASSO_DONATE_URL =
  'https://www.helloasso.com/associations/choupidou/formulaires/1';

const HELLOASSO_WIDGET_URL =
  'https://www.helloasso.com/associations/choupidou/formulaires/1/widget';

const OFFICIAL_BADGE_URL =
  'https://choupidou.org/cdn/shop/files/logo-assorepu.jpg?v=1772658834&width=640';

const PRESET_AMOUNTS = [20, 50, 100, 150] as const;

const IMPACT_POINTS = [
  {
    title: 'Accès 100 % gratuit pour toutes les familles',
    description:
      "Aucun parent ne paie jamais pour recevoir les photos et vidéos de son enfant hospitalisé.",
    dot: 'bg-choupidou-pink',
  },
  {
    title: 'Équipement des services pédiatriques',
    description:
      'Financement des smartphones Android dédiés, de la maintenance sécurisée et du déploiement dans de nouveaux hôpitaux.',
    dot: 'bg-choupidou-blue',
  },
  {
    title: "Cadeaux et douceurs toute l'année",
    description:
      'Achat et distribution de peluches, livres et jeux adaptés aux chambres pédiatriques et de néonatalogie.',
    dot: 'bg-choupidou-coral',
  },
] as const;

function formatEuro(value: number): string {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: value % 1 === 0 ? 0 : 2,
  }).format(value);
}

export const meta: Route.MetaFunction = () => [
  {title: 'Faire un don — Soutenir Choupidou (66 % déductible)'},
  {
    name: 'description',
    content:
      "Soutenez les enfants hospitalisés et leurs familles : votre don à l'association Choupidou est déductible à 66 % des impôts via HelloAsso.",
  },
];

export default function FaireUnDonPage() {
  const [frequency, setFrequency] = useState<'once' | 'monthly'>('once');
  const [amount, setAmount] = useState<number>(50);
  const [customInput, setCustomInput] = useState<string>('');
  const [showWidget, setShowWidget] = useState(false);

  const effectiveAmount = Math.max(1, Number.isFinite(amount) ? amount : 50);
  const netCost = Math.round(effectiveAmount * 0.34 * 100) / 100;

  const handlePresetClick = (preset: number) => {
    setAmount(preset);
    setCustomInput('');
  };

  const handleCustomChange = (raw: string) => {
    const cleaned = raw.replace(/[^\d]/g, '').slice(0, 5);
    setCustomInput(cleaned);
    const parsed = Number(cleaned);
    if (parsed > 0) {
      setAmount(parsed);
    }
  };

  return (
    <main className="min-h-screen">
      {/* Header + Donation Simulator */}
      <section className="px-4 pt-7 pb-10 sm:px-6 sm:pt-12 sm:pb-14">
        <div className="mx-auto max-w-6xl">
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: Heartfelt Mission & Impact */}
            <div className="lg:col-span-6">
              <p className="text-xs font-bold tracking-[0.16em] text-choupidou-pink uppercase">
                Soutenir les enfants hospitalisés
              </p>
              <h1 className="mt-2 text-3xl font-bold leading-[1.08] tracking-tight text-choupidou-ink sm:text-5xl">
                Chaque don garde un enfant{' '}
                <span className="relative inline-block text-choupidou-pink">
                  proche des siens.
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
              <p className="mt-4 text-base leading-relaxed text-choupidou-ink/75 sm:text-lg">
                Votre générosité permet à Choupidou d&apos;équiper gratuitement
                les services de pédiatrie et de néonatalogie, et d&apos;apporter
                de la douceur dans les chambres d&apos;hôpital.
              </p>

              {/* What your donation funds */}
              <dl className="mt-7 divide-y divide-sand-200/90 border-y border-sand-200/90">
                {IMPACT_POINTS.map((item) => (
                  <div
                    key={item.title}
                    className="flex items-start gap-3.5 py-4"
                  >
                    <span
                      aria-hidden="true"
                      className={`mt-2 h-2.5 w-2.5 shrink-0 rounded-full ${item.dot}`}
                    />
                    <div>
                      <dt className="text-base font-bold text-choupidou-ink">
                        {item.title}
                      </dt>
                      <dd className="mt-0.5 text-sm leading-relaxed text-choupidou-ink/70">
                        {item.description}
                      </dd>
                    </div>
                  </div>
                ))}
              </dl>

              {/* Official Public Interest Badge */}
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <div className="inline-flex items-center justify-center rounded-2xl border border-sand-200/80 bg-white px-3.5 py-2.5 shadow-2xs">
                  <img
                    src={OFFICIAL_BADGE_URL}
                    alt="Association reconnue d'intérêt général — Don déductible à 66 % — République Française"
                    className="h-14 w-auto object-contain"
                  />
                </div>
                <p className="max-w-xs text-xs leading-relaxed text-choupidou-ink/65">
                  <strong>Reçu fiscal Cerfa envoyé automatiquement</strong> par
                  e-mail dès la validation de votre don sur HelloAsso.
                </p>
              </div>
            </div>

            {/* Right: Interactive 66% Donation Simulator */}
            <div className="lg:col-span-6">
              <div className="rounded-[2rem] border border-white/95 bg-white/88 p-6 shadow-[0_20px_52px_rgba(31,41,55,0.09)] backdrop-blur-xl sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="text-xl font-bold tracking-tight text-choupidou-ink sm:text-2xl">
                      Mon don pour Choupidou
                    </h2>
                    <p className="mt-0.5 text-xs text-choupidou-ink/60">
                      Paiement 100 % sécurisé via HelloAsso
                    </p>
                  </div>

                  <div
                    role="group"
                    aria-label="Fréquence du don"
                    className="inline-flex rounded-full bg-sand-100 p-1"
                  >
                    <button
                      type="button"
                      onClick={() => setFrequency('once')}
                      className={`min-h-[36px] cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${
                        frequency === 'once'
                          ? 'bg-white text-choupidou-ink shadow-xs'
                          : 'text-choupidou-ink/60 hover:text-choupidou-ink'
                      }`}
                    >
                      Une fois
                    </button>
                    <button
                      type="button"
                      onClick={() => setFrequency('monthly')}
                      className={`min-h-[36px] cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${
                        frequency === 'monthly'
                          ? 'bg-white text-choupidou-ink shadow-xs'
                          : 'text-choupidou-ink/60 hover:text-choupidou-ink'
                      }`}
                    >
                      Mensuel
                    </button>
                  </div>
                </div>

                {/* Presets */}
                <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {PRESET_AMOUNTS.map((preset) => {
                    const isSelected = customInput === '' && amount === preset;
                    return (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => handlePresetClick(preset)}
                        className={`min-h-[48px] cursor-pointer rounded-2xl border py-3 text-base font-bold transition-all ${
                          isSelected
                            ? 'border-choupidou-pink bg-choupidou-pink text-white shadow-[0_8px_20px_rgba(236,65,137,0.3)]'
                            : 'border-sand-200 bg-sand-50/70 text-choupidou-ink hover:border-choupidou-pink/45 hover:bg-white'
                        }`}
                      >
                        {preset} €
                      </button>
                    );
                  })}
                </div>

                {/* Custom amount */}
                <div className="mt-3">
                  <label htmlFor="donate-custom-amount" className="sr-only">
                    Autre montant en euros
                  </label>
                  <div className="relative">
                    <input
                      id="donate-custom-amount"
                      type="text"
                      inputMode="numeric"
                      value={customInput}
                      onChange={(e) => handleCustomChange(e.target.value)}
                      placeholder="Autre montant libre"
                      className="min-h-[48px] w-full rounded-2xl border border-sand-200 bg-sand-50/60 py-3 pr-10 pl-4 text-sm font-semibold text-choupidou-ink placeholder:font-normal placeholder:text-choupidou-ink/45 focus:border-choupidou-pink focus:bg-white focus:outline-none"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-sm font-bold text-choupidou-ink/55"
                    >
                      €
                    </span>
                  </div>
                </div>

                {/* 66% Deduction Live Box */}
                <div className="mt-5 flex items-center justify-between gap-4 rounded-2xl border border-sand-200/80 bg-sand-50/90 px-4 py-4">
                  <div>
                    <p className="text-xs font-semibold text-choupidou-ink/75">
                      Coût réel après déduction fiscale (66 %)
                    </p>
                    <p className="mt-0.5 text-[11px] text-choupidou-ink/55">
                      Dans la limite de 20 % de votre revenu imposable
                    </p>
                  </div>
                  <p className="shrink-0 text-right">
                    <span className="text-2xl font-bold tracking-tight text-choupidou-pink sm:text-3xl">
                      {formatEuro(netCost)}
                    </span>
                    {frequency === 'monthly' ? (
                      <span className="text-xs font-semibold text-choupidou-ink/60">
                        {' '}
                        / mois
                      </span>
                    ) : null}
                  </p>
                </div>

                {/* Primary CTA: Open HelloAsso cleanly */}
                <a
                  href={HELLOASSO_DONATE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-5 flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-full bg-choupidou-pink px-6 py-3.5 text-base font-bold text-white shadow-[0_10px_26px_rgba(236,65,137,0.34)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#DC337B] hover:shadow-[0_14px_32px_rgba(236,65,137,0.42)]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-4.5 w-4.5 transition-transform duration-200 group-hover:scale-110"
                    aria-hidden="true"
                  >
                    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                  </svg>
                  <span>
                    Donner {formatEuro(effectiveAmount)}
                    {frequency === 'monthly' ? ' / mois' : ''} via HelloAsso
                  </span>
                </a>

                {/* Optional embedded HelloAsso toggle (avoids nested mobile scroll by default) */}
                <div className="mt-4 text-center">
                  <button
                    type="button"
                    onClick={() => setShowWidget((v) => !v)}
                    className="cursor-pointer text-xs font-semibold text-choupidou-ink/65 underline decoration-sand-200 underline-offset-4 transition-colors hover:text-choupidou-blue hover:decoration-choupidou-blue"
                  >
                    {showWidget
                      ? 'Masquer le formulaire intégré'
                      : 'Ou afficher le formulaire HelloAsso directement sur cette page'}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Optional Embedded HelloAsso Form */}
          {showWidget ? (
            <div className="mt-10 overflow-hidden rounded-[2rem] border border-sand-200/90 bg-white shadow-[0_18px_46px_rgba(31,41,55,0.08)]">
              <iframe
                id="haWidget"
                title="Formulaire de don HelloAsso Choupidou"
                src={HELLOASSO_WIDGET_URL}
                className="h-[880px] w-full border-0"
              />
            </div>
          ) : null}
        </div>
      </section>

      {/* Corporate Sponsorship Reminder directly on sand */}
      <section className="px-4 py-8 pb-16 sm:px-6 sm:py-12">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 border-t border-sand-200/90 pt-10 sm:flex-row sm:items-center">
          <div className="max-w-xl">
            <p className="text-xs font-bold tracking-[0.16em] text-choupidou-blue uppercase">
              Vous représentez une entreprise ?
            </p>
            <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-choupidou-ink">
              Le mécénat d&apos;entreprise est déductible à 60 % de l&apos;IS.
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-choupidou-ink/70 sm:text-base">
              Découvrez nos partenaires engagés et calculez le coût réel de
              votre soutien grâce à notre simulateur mécénat.
            </p>
          </div>

          <Link
            to="/partenaires"
            className="inline-flex min-h-[46px] shrink-0 items-center gap-2 rounded-full bg-choupidou-blue px-6 py-3 text-sm font-bold text-white shadow-[0_8px_22px_rgba(82,114,255,0.28)] transition-all hover:-translate-y-0.5 hover:bg-[#3F60F2]"
          >
            <span>Simulateur mécénat 60 %</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
