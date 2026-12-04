import {Link} from 'react-router';

const HOSPITAL_PHOTO_URL =
  'https://cdn.shopify.com/s/files/1/0927/4061/6570/files/choupidou_app_real_life.png?v=1766004584&width=900';

const FAMILY_PHOTO_URL =
  'https://choupidou.org/cdn/shop/files/photo-appli.png?v=1777791151&width=700';

const HELLOASSO_DONATE_URL =
  'https://www.helloasso.com/associations/choupidou/formulaires/1';

export function Hero() {
  return (
    <section className="relative overflow-x-clip px-4 pt-6 pb-8 sm:px-6 sm:pt-10 sm:pb-12 lg:pt-10 lg:pb-14">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left column: Story & CTAs */}
        <div className="relative z-10 lg:col-span-6">
          <h1 className="text-4xl font-bold leading-[1.08] tracking-tight text-choupidou-ink sm:text-5xl lg:text-[3.45rem]">
            Garder le lien avec les enfants hospitalisés,{' '}
            <span className="relative inline-block text-choupidou-pink">
              même à distance.
              <svg
                viewBox="0 0 280 14"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-1.5 left-0 w-full text-choupidou-sun"
              >
                <path
                  d="M3 10.5C68 3.5 198 2 277 9.5"
                  stroke="currentColor"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-choupidou-ink/75 sm:text-lg">
            Choupidou conçoit avec les équipes soignantes une application simple
            et sécurisée pour partager des photos, vidéos et sourires du
            quotidien avec les familles — sans jamais collecter de données
            médicales.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href={HELLOASSO_DONATE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 rounded-full bg-choupidou-pink px-6 py-3.5 text-base font-bold text-white shadow-[0_10px_26px_rgba(236,65,137,0.34)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#DC337B] hover:shadow-[0_14px_32px_rgba(236,65,137,0.42)]"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-4.5 w-4.5 transition-transform duration-200 group-hover:scale-110"
                aria-hidden="true"
              >
                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
              </svg>
              <span>Je fais un don</span>
              <span className="rounded-full bg-white/20 px-2 py-0.5 text-xs font-semibold">
                -66 % impôts
              </span>
            </a>

            <Link
              to="/application"
              className="inline-flex items-center gap-2 rounded-full border border-sand-200 bg-white/85 px-6 py-3.5 text-base font-semibold text-choupidou-ink shadow-xs backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-choupidou-blue/40 hover:bg-white hover:text-choupidou-blue"
            >
              <span>Découvrir l&apos;application</span>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.2}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </Link>
          </div>

          {/* Trust & Impact micro-bar */}
          <dl className="mt-9 grid max-w-md grid-cols-1 gap-4 border-t border-sand-200/80 pt-6 sm:grid-cols-2">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EEF2FF] text-choupidou-blue">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4.5 w-4.5"
                  aria-hidden="true"
                >
                  <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
              </span>
              <div>
                <dt className="text-xs font-semibold text-choupidou-ink">
                  100 % sécurisé
                </dt>
                <dd className="text-[11px] text-choupidou-ink/60">
                  Zéro donnée médicale
                </dd>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FFF5E1] text-[#D98218]">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4.5 w-4.5"
                  aria-hidden="true"
                >
                  <path d="M12 6v4" />
                  <path d="M14 14h-4" />
                  <path d="M14 18h-4" />
                  <path d="M14 8h-4" />
                  <path d="M18 12h2a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2h2" />
                  <path d="M18 22V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v18" />
                </svg>
              </span>
              <div>
                <dt className="text-xs font-semibold text-choupidou-ink">
                  Conçue en pédiatrie
                </dt>
                <dd className="text-[11px] text-choupidou-ink/60">
                  Avec les soignants
                </dd>
              </div>
            </div>
          </dl>
        </div>

        {/* Right column: "L'Instant partagé" live visual story */}
        <div className="relative mx-auto w-full max-w-xl lg:col-span-6 lg:max-w-none">
          {/* Soft decorative sunlit aura behind the photo frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-4 rounded-[3rem] bg-gradient-to-tr from-choupidou-sun/25 via-choupidou-pink/10 to-choupidou-blue/15 blur-2xl"
          />

          <div className="relative pb-10 sm:pb-12 sm:pl-6">
            {/* Main authentic hospital photo */}
            <div className="relative overflow-hidden rounded-[2rem] border-4 border-white/95 bg-sand-100 shadow-[0_24px_60px_rgba(31,41,55,0.14)]">
              <img
                src={HOSPITAL_PHOTO_URL}
                alt="Soignante utilisant l'application Choupidou auprès d'un enfant hospitalisé"
                width={900}
                height={675}
                className="aspect-[4/3] w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-choupidou-ink/25 via-transparent to-transparent"
              />
              <div className="absolute bottom-3.5 left-3.5 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-choupidou-ink shadow-xs backdrop-blur-md">
                Côté hôpital · Partage en 10 secondes
              </div>
            </div>

            {/* Floating top-left notification card ("Instant partagé") */}
            <div className="choupidou-float absolute -top-5 left-0 z-20 max-w-[270px] rounded-2xl border border-white/90 bg-white/92 p-3.5 shadow-[0_14px_34px_rgba(31,41,55,0.12)] backdrop-blur-xl sm:-left-2">
              <div className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EEF2FF] text-choupidou-blue">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4.5 w-4.5"
                    aria-hidden="true"
                  >
                    <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
                    <circle cx="12" cy="13" r="3" />
                  </svg>
                </span>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold text-choupidou-blue">
                    <span>Service Pédiatrie</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-choupidou-ink/50">À l&apos;instant</span>
                  </div>
                  <p className="mt-0.5 text-xs font-semibold leading-snug text-choupidou-ink">
                    Un nouveau sourire vient d&apos;être partagé avec la famille
                  </p>
                  <span className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    Chiffré · Zéro donnée médicale
                  </span>
                </div>
              </div>
            </div>

            {/* Secondary overlapping family photo (bottom-left) */}
            <div className="absolute -bottom-2 left-2 z-20 w-40 overflow-hidden rounded-2xl border-4 border-white bg-sand-100 shadow-[0_18px_38px_rgba(31,41,55,0.16)] sm:left-0 sm:w-48">
              <img
                src={FAMILY_PHOTO_URL}
                alt="Famille découvrant une photo de leur enfant sur tablette grâce à Choupidou"
                width={400}
                height={300}
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="bg-white/95 px-2.5 py-1.5 text-[11px] font-semibold text-choupidou-ink">
                Côté famille · À la maison
              </div>
            </div>

            {/* Floating bottom-right family reaction card */}
            <div className="choupidou-float-delayed absolute right-1 -bottom-3 z-20 max-w-[235px] rounded-2xl border border-sand-200/80 bg-white/95 p-3 shadow-[0_14px_34px_rgba(31,41,55,0.12)] backdrop-blur-xl sm:right-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FCEBF3] text-choupidou-pink">
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-4 w-4"
                    aria-hidden="true"
                  >
                    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                  </svg>
                </span>
                <div>
                  <p className="text-xs font-bold text-choupidou-ink">
                    Maman &amp; Papa rassurés
                  </p>
                  <p className="text-[11px] text-choupidou-ink/65">
                    « Merci pour ce sourire ! »
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
