import {useState} from 'react';
import {Link} from 'react-router';

const HELLOASSO_DONATE_URL =
  'https://www.helloasso.com/associations/choupidou/formulaires/1';

const PRESET_AMOUNTS = [20, 50, 100, 150] as const;

const SUPPORTERS = [
  {
    title: 'Familles & proches',
    description:
      "Elles témoignent, partagent notre mission et soutiennent d'autres parents qui traversent la même épreuve.",
    dot: 'bg-choupidou-coral',
  },
  {
    title: 'Établissements de santé',
    description:
      'Des services de pédiatrie et de néonatalogie qui co-construisent et déploient Choupidou au quotidien.',
    dot: 'bg-choupidou-blue',
  },
  {
    title: 'Entreprises & mécènes',
    description:
      "Des partenaires engagés qui financent l'équipement des services hospitaliers (réduction fiscale mécénat 60 %).",
    dot: 'bg-choupidou-pink',
  },
] as const;

function formatEuro(value: number): string {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: value % 1 === 0 ? 0 : 2,
  }).format(value);
}

export function SupportDonateSection() {
  const [frequency, setFrequency] = useState<'once' | 'monthly'>('once');
  const [amount, setAmount] = useState<number>(50);
  const [customInput, setCustomInput] = useState<string>('');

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
    <section
      aria-labelledby="support-donate-heading"
      className="relative px-4 py-10 sm:px-6 sm:py-14"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Column: Ils nous soutiennent ! */}
        <div className="lg:col-span-6">
          <p className="text-xs font-bold tracking-[0.16em] text-choupidou-blue uppercase">
            Ils nous soutiennent
          </p>
          <h2
            id="support-donate-heading"
            className="mt-2 text-3xl font-bold tracking-tight text-choupidou-ink sm:text-4xl"
          >
            Ensemble, faisons entrer la douceur à l&apos;hôpital.
          </h2>
          <p className="mt-3.5 max-w-xl text-base leading-relaxed text-choupidou-ink/75">
            Choupidou grandit grâce à une chaîne de solidarité qui réunit
            familles, équipes hospitalières et entreprises autour d&apos;une
            même conviction.
          </p>

          <dl className="mt-7 divide-y divide-sand-200/90 border-y border-sand-200/90">
            {SUPPORTERS.map((item) => (
              <div key={item.title} className="flex items-start gap-3.5 py-4">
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

          <div className="mt-6">
            <Link
              to="/partenaires"
              className="group inline-flex items-center gap-2 rounded-full bg-choupidou-blue px-5 py-3 text-sm font-bold text-white shadow-[0_8px_22px_rgba(82,114,255,0.28)] transition-all hover:-translate-y-0.5 hover:bg-[#3F60F2]"
            >
              <span>Devenir partenaire</span>
              <span
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-0.5"
              >
                →
              </span>
            </Link>
          </div>
        </div>

        {/* Right Column: Interactive 66% Donation Simulator -> HelloAsso */}
        <div className="lg:col-span-6">
          <div className="rounded-[2rem] border border-white/95 bg-white/88 p-6 shadow-[0_20px_52px_rgba(31,41,55,0.09)] backdrop-blur-xl sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-xl font-bold tracking-tight text-choupidou-ink sm:text-2xl">
                  Soutenir Choupidou
                </h3>
                <p className="mt-0.5 text-xs text-choupidou-ink/60">
                  100 % sécurisé · Reçu fiscal automatique via HelloAsso
                </p>
              </div>

              {/* Frequency toggle */}
              <div
                role="group"
                aria-label="Fréquence du don"
                className="inline-flex rounded-full bg-sand-100 p-1"
              >
                <button
                  type="button"
                  onClick={() => setFrequency('once')}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${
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
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${
                    frequency === 'monthly'
                      ? 'bg-white text-choupidou-ink shadow-xs'
                      : 'text-choupidou-ink/60 hover:text-choupidou-ink'
                  }`}
                >
                  Mensuel
                </button>
              </div>
            </div>

            {/* Preset amounts */}
            <div className="mt-6 grid grid-cols-4 gap-2.5">
              {PRESET_AMOUNTS.map((preset) => {
                const isSelected = customInput === '' && amount === preset;
                return (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => handlePresetClick(preset)}
                    className={`rounded-2xl border py-3 text-base font-bold transition-all ${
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

            {/* Custom amount input */}
            <div className="mt-3">
              <label htmlFor="custom-donation-amount" className="sr-only">
                Autre montant en euros
              </label>
              <div className="relative">
                <input
                  id="custom-donation-amount"
                  type="text"
                  inputMode="numeric"
                  value={customInput}
                  onChange={(e) => handleCustomChange(e.target.value)}
                  placeholder="Autre montant libre"
                  className="w-full rounded-2xl border border-sand-200 bg-sand-50/60 py-3 pr-10 pl-4 text-sm font-semibold text-choupidou-ink placeholder:font-normal placeholder:text-choupidou-ink/45 focus:border-choupidou-pink focus:bg-white focus:outline-none"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-sm font-bold text-choupidou-ink/55"
                >
                  €
                </span>
              </div>
            </div>

            {/* Live 66% Tax Deduction Calculation */}
            <div className="mt-5 flex items-center justify-between gap-4 rounded-2xl border border-sand-200/80 bg-sand-50/90 px-4 py-3.5">
              <div>
                <p className="text-xs font-semibold text-choupidou-ink/70">
                  Coût réel après réduction d&apos;impôt (66 %)
                </p>
                <p className="mt-0.5 text-[11px] text-choupidou-ink/55">
                  Association reconnue d&apos;intérêt général
                </p>
              </div>
              <p className="shrink-0 text-right">
                <span className="text-2xl font-bold tracking-tight text-choupidou-pink">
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

            {/* HelloAsso CTA */}
            <a
              href={HELLOASSO_DONATE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-5 flex w-full items-center justify-center gap-2.5 rounded-full bg-choupidou-pink px-6 py-3.5 text-base font-bold text-white shadow-[0_10px_26px_rgba(236,65,137,0.34)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#DC337B] hover:shadow-[0_14px_32px_rgba(236,65,137,0.42)]"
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
          </div>
        </div>
      </div>
    </section>
  );
}

export default SupportDonateSection;
