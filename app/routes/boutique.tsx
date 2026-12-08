import {useState, type FormEvent} from 'react';
import {Link} from 'react-router';
import type {Route} from './+types/boutique';

const HELLOASSO_DONATE_URL =
  'https://www.helloasso.com/associations/choupidou/formulaires/1';

const PROMISES = [
  {
    title: '100 % des bénéfices reversés',
    description:
      "Chaque achat financera directement l'application Choupidou et les récoltes de cadeaux pour les enfants hospitalisés.",
    dot: 'bg-choupidou-pink',
  },
  {
    title: 'Une sélection solidaire',
    description:
      "Des articles choisis avec soin pour faire rayonner l'association et soutenir notre mission au quotidien.",
    dot: 'bg-choupidou-blue',
  },
  {
    title: 'Commande simple et sécurisée',
    description:
      'Paiement fluide et sécurisé via Shopify dès le lancement officiel de la boutique.',
    dot: 'bg-choupidou-coral',
  },
] as const;

export const meta: Route.MetaFunction = () => [
  {title: 'Boutique solidaire — Bientôt disponible · Choupidou'},
  {
    name: 'description',
    content:
      "La boutique solidaire Choupidou arrive très bientôt : 100 % des bénéfices soutiendront les enfants hospitalisés et leurs familles.",
  },
];

export default function BoutiquePage() {
  const [email, setEmail] = useState('');
  const [notified, setNotified] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email.trim()) return;
    setNotified(true);
    setEmail('');
  };

  return (
    <main className="min-h-screen">
      <section className="px-4 pt-10 pb-14 sm:px-6 sm:pt-16 sm:pb-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] text-choupidou-pink uppercase">
            <span className="h-2 w-2 rounded-full bg-choupidou-pink" />
            <span>Boutique solidaire · Bientôt disponible</span>
          </p>

          <h1 className="mt-4 text-3xl font-bold leading-[1.08] tracking-tight text-choupidou-ink sm:text-5xl">
            La boutique solidaire arrive{' '}
            <span className="relative inline-block text-choupidou-blue">
              très bientôt.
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

          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-choupidou-ink/75 sm:text-lg">
            Nous préparons actuellement notre nouvelle boutique solidaire. Très
            vite, vous pourrez découvrir nos premiers articles dont{' '}
            <strong className="font-semibold text-choupidou-ink">
              100 % des bénéfices
            </strong>{' '}
            iront aux enfants hospitalisés.
          </p>

          {/* Mobile-first notify form */}
          <div className="mx-auto mt-8 max-w-md">
            {notified ? (
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50/90 px-5 py-4 text-sm font-semibold text-emerald-800">
                C&apos;est noté ! Vous serez prévenu(e) dès l&apos;ouverture de
                la boutique solidaire.
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-2.5 sm:flex-row"
              >
                <label htmlFor="boutique-notify-email" className="sr-only">
                  Votre adresse e-mail
                </label>
                <input
                  id="boutique-notify-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Votre e-mail pour être prévenu(e)"
                  className="min-h-[48px] flex-1 rounded-full border border-sand-200 bg-white/90 px-5 py-3 text-sm text-choupidou-ink placeholder:text-choupidou-ink/45 focus:border-choupidou-pink focus:bg-white focus:outline-none"
                />
                <button
                  type="submit"
                  className="min-h-[48px] shrink-0 cursor-pointer rounded-full bg-choupidou-pink px-6 py-3 text-sm font-bold text-white shadow-[0_8px_22px_rgba(236,65,137,0.3)] transition-all hover:-translate-y-0.5 hover:bg-[#DC337B]"
                >
                  Me prévenir
                </button>
              </form>
            )}
          </div>

          {/* Secondary actions while waiting */}
          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-5">
            <a
              href={HELLOASSO_DONATE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 text-sm font-bold text-choupidou-pink underline decoration-choupidou-pink/35 underline-offset-4 transition-colors hover:decoration-choupidou-pink"
            >
              <span>Soutenir dès maintenant par un don (66 % déductible)</span>
              <span aria-hidden="true">↗</span>
            </a>

            <Link
              to="/nos-actions"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-choupidou-ink/70 transition-colors hover:text-choupidou-blue"
            >
              <span>Découvrir nos actions</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        {/* 3 Clean Open Promises directly on sand */}
        <div className="mx-auto mt-14 max-w-5xl border-t border-sand-200/90 pt-10">
          <div className="grid grid-cols-1 gap-7 md:grid-cols-3 md:gap-10">
            {PROMISES.map((item) => (
              <div key={item.title}>
                <div className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className={`h-2.5 w-2.5 shrink-0 rounded-full ${item.dot}`}
                  />
                  <h2 className="text-base font-bold text-choupidou-ink sm:text-lg">
                    {item.title}
                  </h2>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-choupidou-ink/70">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
