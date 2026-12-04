import {useState, type FormEvent} from 'react';
import {Link} from 'react-router';
import type {ShopLogo} from './Header';

const HELLOASSO_DONATE_URL =
  'https://www.helloasso.com/associations/choupidou/formulaires/1';

const JEVEUXAIDER_URL =
  'https://www.jeveuxaider.gouv.fr/organisations/28458-choupidou';

const OFFICIAL_BADGE_URL =
  'https://choupidou.org/cdn/shop/files/logo-assorepu.jpg?v=1772658834&width=640';

export interface FooterProps {
  shopName?: string;
  logo?: ShopLogo | null;
}

export function Footer({shopName = 'Choupidou', logo = null}: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletterSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="relative mt-10 border-t border-sand-200/90 bg-white/75 backdrop-blur-lg">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-14">
        {/* Newsletter band */}
        <div
          id="newsletter"
          className="flex flex-col justify-between gap-6 rounded-3xl border border-sand-200/90 bg-gradient-to-r from-sand-50 via-[#FFF6FA] to-[#F3F6FF] p-6 sm:p-8 lg:flex-row lg:items-center"
        >
          <div className="max-w-xl">
            <p className="text-xs font-bold tracking-[0.16em] text-choupidou-pink uppercase">
              Newsletter Choupinews
            </p>
            <h2 className="mt-1.5 text-xl font-bold tracking-tight text-choupidou-ink sm:text-2xl">
              Restez connecté à la mission, un sourire par mois.
            </h2>
            <p className="mt-1 text-sm text-choupidou-ink/70">
              Nouveaux hôpitaux équipés, témoignages de familles et actions
              solidaires à venir.
            </p>
          </div>

          {subscribed ? (
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-3.5 text-sm font-semibold text-emerald-800">
              Merci ! Votre inscription à la newsletter est bien prise en
              compte.
            </div>
          ) : (
            <form
              onSubmit={handleNewsletterSubmit}
              className="flex w-full max-w-md flex-col gap-2.5 sm:flex-row"
            >
              <label htmlFor="footer-newsletter-email" className="sr-only">
                Votre adresse e-mail
              </label>
              <input
                id="footer-newsletter-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="votre@email.fr"
                className="flex-1 rounded-full border border-sand-200 bg-white px-4 py-3 text-sm text-choupidou-ink placeholder:text-choupidou-ink/45 focus:border-choupidou-pink focus:outline-none"
              />
              <button
                type="submit"
                className="shrink-0 rounded-full bg-choupidou-pink px-6 py-3 text-sm font-bold text-white shadow-[0_6px_18px_rgba(236,65,137,0.3)] transition-all hover:bg-[#DC337B]"
              >
                S&apos;inscrire
              </button>
            </form>
          )}
        </div>

        {/* Main 4 columns */}
        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Col 1: Brand & mission */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              {logo?.url ? (
                <img
                  src={logo.url}
                  alt={logo.altText || shopName}
                  width={40}
                  height={40}
                  className="h-10 w-10 rounded-full object-cover ring-2 ring-white shadow-xs"
                />
              ) : null}
              <span className="text-xl font-bold tracking-tight text-choupidou-blue">
                {shopName}
              </span>
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-choupidou-ink/70">
              Association d&apos;intérêt général née au CHU de Bordeaux.
              Choupidou accompagne les enfants hospitalisés et leurs familles en
              maintenant le lien, même à distance.
            </p>

            {/* Social links */}
            <div className="mt-6 inline-block">
              <div className="flex items-center gap-3">
                <a
                  href="https://www.instagram.com/choupidouorg/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram Choupidou"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-sand-200/80 bg-white text-choupidou-ink/80 shadow-[0_4px_14px_rgba(31,41,55,0.06)] transition-all duration-200 hover:-translate-y-1 hover:border-choupidou-pink hover:bg-choupidou-pink hover:text-white hover:shadow-[0_10px_22px_rgba(236,65,137,0.34)]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.9}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-5 w-5"
                    aria-hidden="true"
                  >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                </a>
                <a
                  href="https://www.facebook.com/choupidouorg/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook Choupidou"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-sand-200/80 bg-white text-choupidou-ink/80 shadow-[0_4px_14px_rgba(31,41,55,0.06)] transition-all duration-200 hover:-translate-y-1 hover:border-choupidou-blue hover:bg-choupidou-blue hover:text-white hover:shadow-[0_10px_22px_rgba(82,114,255,0.34)]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.9}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-5 w-5"
                    aria-hidden="true"
                  >
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                </a>
                <a
                  href="https://www.linkedin.com/company/choupidouorg/posts/?feedView=all"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Choupidou"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-sand-200/80 bg-white text-choupidou-ink/80 shadow-[0_4px_14px_rgba(31,41,55,0.06)] transition-all duration-200 hover:-translate-y-1 hover:border-[#0A66C2] hover:bg-[#0A66C2] hover:text-white hover:shadow-[0_10px_22px_rgba(10,102,194,0.34)]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.9}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-5 w-5"
                    aria-hidden="true"
                  >
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect width="4" height="12" x="2" y="9" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </a>
                <a
                  href="https://www.youtube.com/@choupidouorg"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube Choupidou"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-sand-200/80 bg-white text-choupidou-ink/80 shadow-[0_4px_14px_rgba(31,41,55,0.06)] transition-all duration-200 hover:-translate-y-1 hover:border-choupidou-coral hover:bg-choupidou-coral hover:text-white hover:shadow-[0_10px_22px_rgba(241,91,103,0.34)]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.9}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-5 w-5"
                    aria-hidden="true"
                  >
                    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                    <path d="m10 15 5-3-5-3z" />
                  </svg>
                </a>
              </div>
              <svg
                viewBox="0 0 120 10"
                fill="none"
                aria-hidden="true"
                className="mt-3 w-24 text-choupidou-pink"
              >
                <path
                  d="M2 7C36 2 84 2 118 7"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>

          {/* Col 2: Explorer */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold text-choupidou-ink">Explorer</h3>
            <ul className="mt-3.5 space-y-2.5 text-sm text-choupidou-ink/70">
              <li>
                <Link
                  to="/a-propos"
                  className="transition-colors hover:text-choupidou-pink"
                >
                  À propos
                </Link>
              </li>
              <li>
                <Link
                  to="/equipe"
                  className="transition-colors hover:text-choupidou-pink"
                >
                  Notre équipe
                </Link>
              </li>
              <li>
                <Link
                  to="/application"
                  className="transition-colors hover:text-choupidou-pink"
                >
                  L&apos;application
                </Link>
              </li>
              <li>
                <Link
                  to="/nos-actions"
                  className="transition-colors hover:text-choupidou-pink"
                >
                  Nos actions
                </Link>
              </li>
              <li>
                <Link
                  to="/boutique"
                  className="transition-colors hover:text-choupidou-pink"
                >
                  Boutique solidaire
                </Link>
              </li>
              <li>
                <Link
                  to="/actualites"
                  className="transition-colors hover:text-choupidou-pink"
                >
                  Actualités
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Agir */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold text-choupidou-ink">
              Agir avec nous
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-sm text-choupidou-ink/70">
              <li>
                <a
                  href={HELLOASSO_DONATE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-choupidou-pink transition-colors hover:text-[#DC337B]"
                >
                  Faire un don (66 % déductible)
                </a>
              </li>
              <li>
                <a
                  href={JEVEUXAIDER_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-choupidou-pink"
                >
                  Devenir bénévole
                </a>
              </li>
              <li>
                <Link
                  to="/partenaires"
                  className="transition-colors hover:text-choupidou-pink"
                >
                  Devenir partenaire
                </Link>
              </li>
              <li>
                <a
                  href="https://video.choupidou.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-choupidou-blue"
                >
                  Espace accès parents
                </a>
              </li>
              <li>
                <Link
                  to="/presse"
                  className="transition-colors hover:text-choupidou-pink"
                >
                  Presse &amp; témoignages
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact & Official Badge */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold text-choupidou-ink">Contact</h3>
            <ul className="mt-3.5 space-y-2 text-sm text-choupidou-ink/70">
              <li>
                <a
                  href="mailto:contact@choupidou.org"
                  className="font-medium text-choupidou-ink transition-colors hover:text-choupidou-blue"
                >
                  contact@choupidou.org
                </a>
              </li>
              <li>Cours Pasteur, 33000 Bordeaux</li>
              <li>
                <Link
                  to="/contact"
                  className="font-semibold text-choupidou-blue underline decoration-choupidou-blue/35 underline-offset-4 hover:decoration-choupidou-blue"
                >
                  Formulaire de contact
                </Link>
              </li>
            </ul>

            <div className="mt-5 inline-flex items-center justify-center overflow-hidden rounded-2xl border border-sand-200/80 bg-white px-4 py-3 shadow-2xs">
              <img
                src={OFFICIAL_BADGE_URL}
                alt="Association reconnue d'intérêt général — Don déductible à 66 % — République Française"
                loading="lazy"
                className="h-20 w-auto object-contain"
              />
            </div>
          </div>
        </div>

        {/* Legal bottom bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-sand-200/80 pt-6 text-xs text-choupidou-ink/55 sm:flex-row">
          <p>© {new Date().getFullYear()} Choupidou — Tous droits réservés.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link
              to="/mentions-legales"
              className="transition-colors hover:text-choupidou-ink"
            >
              Mentions légales
            </Link>
            <Link
              to="/confidentialite"
              className="transition-colors hover:text-choupidou-ink"
            >
              Politique de confidentialité
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
