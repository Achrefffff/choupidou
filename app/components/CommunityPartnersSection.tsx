import {Link} from 'react-router';

const VOLUNTEER_PHOTO =
  'https://cdn.shopify.com/s/files/1/0927/4061/6570/files/don-enfant-malade.webp?v=1778062419&width=900';

const JEVEUXAIDER_URL =
  'https://www.jeveuxaider.gouv.fr/organisations/28458-choupidou';

const VOLUNTEER_POLES = [
  'Télébénévolat',
  'Relations hôpitaux',
  'Partenariats & mécénat',
  'Communication & design',
] as const;

interface PartnerItem {
  name: string;
  logo: string;
  invertToDark?: boolean;
}

const KEA_PARTNER: PartnerItem = {
  name: 'KEA',
  logo: 'https://cdn.shopify.com/s/files/1/0927/4061/6570/files/LogoKEA_png.webp?v=1796393396&width=240',
  invertToDark: true,
};

const PARTNERS: PartnerItem[] = [
  KEA_PARTNER,
  {
    name: 'Ville de Bordeaux',
    logo: 'https://cdn.shopify.com/s/files/1/0927/4061/6570/files/Ville_de_Bordeaux.webp?v=1772650632&width=240',
  },
  {
    name: 'La Grande Récré',
    logo: 'https://cdn.shopify.com/s/files/1/0927/4061/6570/files/la-grande-recre.webp?v=1772650632&width=240',
  },
  {
    name: 'Resah',
    logo: 'https://cdn.shopify.com/s/files/1/0927/4061/6570/files/resah.webp?v=1772650632&width=240',
  },
  KEA_PARTNER,
  {
    name: 'Kiprun',
    logo: 'https://cdn.shopify.com/s/files/1/0927/4061/6570/files/kiprun.jpg?v=1777396259&width=240',
  },
  {
    name: 'Shopify',
    logo: 'https://cdn.shopify.com/s/files/1/0927/4061/6570/files/shopify.webp?v=1772650634&width=240',
  },
  {
    name: 'Heliaq',
    logo: 'https://cdn.shopify.com/s/files/1/0927/4061/6570/files/LogoHeliaqbleu.webp?v=1777789125&width=240',
  },
  KEA_PARTNER,
  {
    name: 'Crédit Mutuel Sud-Ouest',
    logo: 'https://cdn.shopify.com/s/files/1/0927/4061/6570/files/CMSO.webp?v=1772650634&width=240',
  },
  {
    name: 'Laboratoires Gilbert',
    logo: 'https://cdn.shopify.com/s/files/1/0927/4061/6570/files/gilbert.webp?v=1772650634&width=240',
  },
  {
    name: 'Bordo Buro',
    logo: 'https://cdn.shopify.com/s/files/1/0927/4061/6570/files/bordo-buro.webp?v=1772650633&width=240',
  },
  KEA_PARTNER,
  {
    name: "Connor's",
    logo: 'https://cdn.shopify.com/s/files/1/0927/4061/6570/files/Connor_s.webp?v=1772650635&width=240',
  },
  {
    name: 'Tee-Shirt Express',
    logo: 'https://cdn.shopify.com/s/files/1/0927/4061/6570/files/tee-shirt-express.webp?v=1772650634&width=240',
  },
  {
    name: 'SocialFlux',
    logo: 'https://cdn.shopify.com/s/files/1/0927/4061/6570/files/SocialFlux_LogoFinal.png?v=1772891344&width=240',
  },
];

export function CommunityPartnersSection() {
  return (
    <section
      aria-labelledby="rejoindre-heading"
      className="relative px-4 py-10 sm:px-6 sm:py-14"
    >
      <div className="mx-auto max-w-7xl space-y-14">
        {/* Nous rejoindre — Volunteer Recruitment */}
        <div className="grid items-center gap-8 overflow-hidden rounded-[2rem] border border-white/90 bg-white/80 p-5 shadow-[0_18px_46px_rgba(31,41,55,0.07)] backdrop-blur-md sm:p-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-[1.5rem] bg-sand-100">
              <img
                src={VOLUNTEER_PHOTO}
                alt="Soutenir les enfants hospitalisés avec l'équipe de bénévoles Choupidou"
                width={900}
                height={650}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs font-bold tracking-[0.16em] text-choupidou-pink uppercase">
              Nous rejoindre
            </p>
            <h2
              id="rejoindre-heading"
              className="mt-2 text-3xl font-bold tracking-tight text-choupidou-ink sm:text-4xl"
            >
              Votre temps peut changer le quotidien d&apos;un enfant.
            </h2>
            <p className="mt-3.5 text-base leading-relaxed text-choupidou-ink/75">
              Choupidou avance grâce à une communauté de bénévoles partout en
              France. Quelques heures par mois suffisent pour faire grandir le
              projet, même à distance.
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {VOLUNTEER_POLES.map((pole) => (
                <span
                  key={pole}
                  className="rounded-full border border-sand-200 bg-sand-50/90 px-3.5 py-1.5 text-xs font-semibold text-choupidou-ink/80"
                >
                  {pole}
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href={JEVEUXAIDER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full bg-choupidou-pink px-6 py-3 text-sm font-bold text-white shadow-[0_8px_22px_rgba(236,65,137,0.3)] transition-all hover:-translate-y-0.5 hover:bg-[#DC337B]"
              >
                <span>Devenir bénévole</span>
                <span
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-0.5"
                >
                  →
                </span>
              </a>

              <Link
                to="/contact"
                className="text-sm font-semibold text-choupidou-ink/75 underline decoration-sand-200 underline-offset-4 transition-colors hover:text-choupidou-blue hover:decoration-choupidou-blue"
              >
                Proposer un partenariat
              </Link>
            </div>
          </div>
        </div>

        {/* Nos partenaires — Smooth infinite marquee */}
        <div>
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold tracking-[0.16em] text-choupidou-blue uppercase">
                Nos partenaires
              </p>
              <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-choupidou-ink sm:text-3xl">
                Ils font confiance à Choupidou
              </h2>
            </div>

            <Link
              to="/partenaires"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-choupidou-ink/75 transition-colors hover:text-choupidou-blue"
            >
              <span>Découvrir nos partenaires</span>
              <span
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-0.5"
              >
                →
              </span>
            </Link>
          </div>

          <div className="choupidou-marquee-mask relative mt-6 overflow-hidden py-3">
            <div className="choupidou-marquee-track flex w-max items-center gap-5">
              {[...PARTNERS, ...PARTNERS].map((partner, index) => (
                <div
                  key={`${partner.name}-${index}`}
                  className="flex h-20 w-40 shrink-0 items-center justify-center rounded-2xl border border-white/90 bg-white/85 px-5 py-3 shadow-xs backdrop-blur-sm transition-transform duration-300 hover:scale-[1.03]"
                >
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    loading="lazy"
                    className={`max-h-11 max-w-full object-contain ${
                      partner.invertToDark ? 'brightness-0' : ''
                    }`}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CommunityPartnersSection;
