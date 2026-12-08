import {useEffect, useState} from 'react';
import {Link, useLocation} from 'react-router';
import type {Route} from './+types/application';

const APP_VIDEO_URL = 'https://video.choupidou.org/';

const PLAY_STORE_URL =
  'https://play.google.com/store/apps/details?id=com.choupidou.soignant';

const FAMILY_PHOTO =
  'https://cdn.shopify.com/s/files/1/0927/4061/6570/files/nosactions.png?v=1775631087&width=900';

const NURSE_PHOTO =
  'https://cdn.shopify.com/s/files/1/0927/4061/6570/files/choupidou_app_real_life.png?v=1766004584&width=900';

const STEPS = [
  {
    number: '01',
    title: 'Activation',
    description:
      "L'établissement déploie Choupidou avec l'accompagnement de notre équipe et des smartphones Android dédiés.",
    accent: 'text-choupidou-blue',
  },
  {
    number: '02',
    title: 'Captation',
    description:
      "En 10 secondes, le soignant prend une photo ou une courte vidéo non médicale et ajoute un mot doux.",
    accent: 'text-choupidou-coral',
  },
  {
    number: '03',
    title: 'Diffusion sécurisée',
    description:
      "Le moment est transmis dans l'espace privé de l'enfant, sans aucune donnée médicale ni stockage sur téléphone personnel.",
    accent: 'text-choupidou-pink',
  },
  {
    number: '04',
    title: 'Partage familial',
    description:
      'Parents, fratrie et grands-parents sont prévenus immédiatement et restent proches, même à des kilomètres.',
    accent: 'text-[#D98218]',
  },
] as const;

const SECURITY_PILLARS = [
  {
    title: 'Aucune donnée médicale transmise',
    description:
      'Choupidou est dédié exclusivement aux moments de vie non médicaux : sourires, jeux, repos et petites victoires du quotidien.',
    dot: 'bg-choupidou-blue',
  },
  {
    title: 'Validation par les équipes soignantes',
    description:
      'Chaque contenu est capté et validé par le personnel hospitalier sur un smartphone dédié au service, dans le respect strict des protocoles.',
    dot: 'bg-choupidou-pink',
  },
  {
    title: 'Espace privé 100 % dédié à la famille',
    description:
      "Seuls les proches autorisés par les parents accèdent à l'espace de leur enfant via une connexion sécurisée.",
    dot: 'bg-choupidou-coral',
  },
  {
    title: 'Données protégées & hébergées en France',
    description:
      'Chiffrement des échanges, hébergement conforme aux exigences françaises et suppression maîtrisée en fin de séjour.',
    dot: 'bg-choupidou-sun',
  },
] as const;

const FAQ_ITEMS = [
  {
    question: "L'application Choupidou est-elle gratuite pour les familles ?",
    answer:
      "Oui, l'accès à Choupidou Famille est entièrement gratuit pour les parents et les proches. Le développement et le déploiement sont financés par les dons, nos partenaires mécènes et la boutique solidaire.",
  },
  {
    question: 'Est-ce que des informations médicales circulent sur Choupidou ?',
    answer:
      "Non, jamais. Choupidou ne collecte ni ne transmet aucune donnée de santé. L'application est dédiée uniquement au lien affectif : photos, courtes vidéos et petits mots bienveillants du quotidien.",
  },
  {
    question: 'Comment fonctionne Choupidou pour les équipes soignantes ?',
    answer:
      "Les soignants utilisent un smartphone Android dédié fourni au service (jamais leur téléphone personnel). Prendre une photo ou une vidéo et l'envoyer au référent familial prend moins de 10 secondes, tout en réduisant les appels téléphoniques qui interrompent les soins.",
  },
  {
    question: 'Qui peut voir les photos et vidéos de mon enfant ?',
    answer:
      "Uniquement le référent familial et les proches qu'il choisit d'inviter (parents, frères et sœurs, grands-parents, oncles et tantes). L'espace est privé et protégé par authentification.",
  },
  {
    question:
      'Comment équiper mon service de pédiatrie ou de néonatalogie avec Choupidou ?',
    answer:
      "Il suffit de nous contacter via notre formulaire ou par e-mail à contact@choupidou.org. Notre équipe dédiée accompagne les cadres de santé et les directions hospitalières de la démonstration jusqu'à la mise en service.",
  },
] as const;

export const meta: Route.MetaFunction = () => [
  {title: "L'application Choupidou — Maintenir le lien hôpital & famille"},
  {
    name: 'description',
    content:
      "Découvrez Choupidou Famille et Choupidou Soignant : l'application simple et sécurisée conçue avec les hôpitaux pour partager des moments de vie avec les proches, sans donnée médicale.",
  },
];

export default function ApplicationPage() {
  const location = useLocation();
  const [audience, setAudience] = useState<'familles' | 'soignants'>('familles');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    if (location.hash === '#soignants') {
      setAudience('soignants');
    } else if (location.hash === '#familles') {
      setAudience('familles');
    }
  }, [location.hash]);

  return (
    <main className="min-h-screen">
      {/* Mobile-first Editorial Hero */}
      <section className="px-4 pt-7 pb-8 sm:px-6 sm:pt-12 sm:pb-12">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-3xl">
            <p className="text-xs font-bold tracking-[0.16em] text-choupidou-blue uppercase">
              Notre application
            </p>
            <h1 className="mt-2 text-3xl font-bold leading-[1.08] tracking-tight text-choupidou-ink sm:text-5xl">
              Maintenir le lien quand la{' '}
              <span className="relative inline-block text-choupidou-pink">
                distance s&apos;impose.
                <svg
                  viewBox="0 0 280 12"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-1 left-0 w-full text-choupidou-sun"
                >
                  <path
                    d="M3 9C75 3 205 2 277 8.5"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-choupidou-ink/75 sm:text-lg">
              Simple, sécurisée et co-construite avec les professionnels de
              santé, l&apos;application Choupidou permet aux équipes
              hospitalières de partager des moments de vie de l&apos;enfant avec
              sa famille, en toute confiance.
            </p>

            {/* Mobile-friendly full-width stacked CTAs -> inline on sm+ */}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={APP_VIDEO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-choupidou-blue px-6 py-3 text-sm font-bold text-white shadow-[0_10px_24px_rgba(82,114,255,0.3)] transition-all hover:-translate-y-0.5 hover:bg-[#3F60F2] sm:text-base"
              >
                <span>Accéder à Choupidou Famille</span>
                <span aria-hidden="true">↗</span>
              </a>
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full bg-choupidou-ink px-6 py-3 text-sm font-bold text-white shadow-[0_10px_24px_rgba(31,41,55,0.22)] transition-all hover:-translate-y-0.5 hover:bg-black sm:text-base"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <path d="M3.609 1.814 13.792 12 3.61 22.186a1.65 1.65 0 0 1-.61-1.29V3.104c0-.51.233-.973.609-1.29Zm11.253 11.253 2.536 2.536-11.09 6.322 8.554-8.858Zm3.748-1.99 2.382 1.358c.81.462.81 1.628 0 2.09l-2.382 1.358-2.675-2.403 2.675-2.403ZM6.308 2.075l11.09 6.322-2.536 2.536-8.554-8.858Z" />
                </svg>
                <span>Google Play</span>
              </a>
              <Link
                to="/contact"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-sand-200 bg-white/80 px-6 py-3 text-sm font-semibold text-choupidou-ink backdrop-blur-md transition-colors hover:border-choupidou-pink/45 hover:bg-white hover:text-choupidou-pink sm:text-base"
              >
                <span>Équiper mon établissement</span>
              </Link>
            </div>

            {/* Quick section jump pills (horizontal scroll on small phones) */}
            <nav
              aria-label="Accès rapide aux sections"
              className="no-scrollbar -mx-4 mt-8 flex gap-5 overflow-x-auto border-b border-sand-200/90 px-4 pb-3 text-sm font-semibold sm:mx-0 sm:px-0"
            >
              <a
                href="#familles"
                onClick={() => setAudience('familles')}
                className="shrink-0 text-choupidou-ink/70 transition-colors hover:text-choupidou-pink"
              >
                Pour les familles
              </a>
              <a
                href="#soignants"
                onClick={() => setAudience('soignants')}
                className="shrink-0 text-choupidou-ink/70 transition-colors hover:text-choupidou-blue"
              >
                Pour les soignants
              </a>
              <a
                href="#securite"
                className="shrink-0 text-choupidou-ink/70 transition-colors hover:text-choupidou-ink"
              >
                Sécurité &amp; données
              </a>
              <a
                href="#faq"
                className="shrink-0 text-choupidou-ink/70 transition-colors hover:text-choupidou-ink"
              >
                Questions fréquentes
              </a>
            </nav>
          </div>
        </div>
      </section>

      {/* Dual Audience Interactive Showcase: Familles (#familles) <-> Soignants (#soignants) */}
      <section
        id="familles"
        className="scroll-mt-24 px-4 py-6 sm:px-6 sm:py-10"
      >
        {/* Anchor marker for #soignants */}
        <span id="soignants" className="scroll-mt-24" aria-hidden="true" />

        <div className="mx-auto max-w-6xl">
          {/* Tactile Mobile-First Audience Switcher */}
          <div
            role="tablist"
            aria-label="Choisir votre profil"
            className="grid grid-cols-2 gap-2 rounded-2xl border border-sand-200/90 bg-white/65 p-1.5 backdrop-blur-md sm:inline-grid sm:w-auto sm:min-w-[380px]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={audience === 'familles'}
              onClick={() => setAudience('familles')}
              className={`min-h-[44px] cursor-pointer rounded-xl px-4 py-2.5 text-sm font-bold transition-all ${
                audience === 'familles'
                  ? 'bg-choupidou-pink text-white shadow-[0_6px_18px_rgba(236,65,137,0.3)]'
                  : 'text-choupidou-ink/65 hover:text-choupidou-ink'
              }`}
            >
              Côté Famille
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={audience === 'soignants'}
              onClick={() => setAudience('soignants')}
              className={`min-h-[44px] cursor-pointer rounded-xl px-4 py-2.5 text-sm font-bold transition-all ${
                audience === 'soignants'
                  ? 'bg-choupidou-blue text-white shadow-[0_6px_18px_rgba(82,114,255,0.3)]'
                  : 'text-choupidou-ink/65 hover:text-choupidou-ink'
              }`}
            >
              Côté Soignant
            </button>
          </div>

          {/* Active Audience View */}
          <div className="mt-8 grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            {audience === 'familles' ? (
              <>
                <div className="lg:col-span-6">
                  <p className="text-xs font-bold tracking-[0.14em] text-choupidou-pink uppercase">
                    Choupidou Famille · Application web
                  </p>
                  <h2 className="mt-2 text-2xl font-bold tracking-tight text-choupidou-ink sm:text-3xl">
                    Une continuité émotionnelle, même à distance.
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-choupidou-ink/75">
                    Accessible depuis n&apos;importe quel téléphone, tablette ou
                    ordinateur, Choupidou Famille rassemble les photos et vidéos
                    partagées par le service et vous prévient dès qu&apos;un
                    nouveau moment arrive.
                  </p>

                  <dl className="mt-6 divide-y divide-sand-200/80 border-y border-sand-200/80 text-sm">
                    <div className="py-3">
                      <dt className="font-bold text-choupidou-ink">
                        Notifications douces en temps réel
                      </dt>
                      <dd className="mt-0.5 text-choupidou-ink/70">
                        Soyez averti dès qu&apos;un sourire ou un moment calme
                        est partagé.
                      </dd>
                    </div>
                    <div className="py-3">
                      <dt className="font-bold text-choupidou-ink">
                        Partage avec toute la famille élargie
                      </dt>
                      <dd className="mt-0.5 text-choupidou-ink/70">
                        Parents, fratrie et grands-parents restent proches de
                        l&apos;enfant.
                      </dd>
                    </div>
                    <div className="py-3">
                      <dt className="font-bold text-choupidou-ink">
                        100 % gratuit pour les familles
                      </dt>
                      <dd className="mt-0.5 text-choupidou-ink/70">
                        Connexion sécurisée directement depuis votre navigateur
                        sur video.choupidou.org.
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-6">
                    <a
                      href={APP_VIDEO_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-choupidou-pink px-6 py-3 text-sm font-bold text-white shadow-[0_8px_22px_rgba(236,65,137,0.3)] transition-all hover:-translate-y-0.5 hover:bg-[#DC337B]"
                    >
                      <span>Ouvrir mon espace famille</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <div className="overflow-hidden rounded-[2rem] border-4 border-white bg-sand-100 shadow-[0_22px_50px_rgba(31,41,55,0.12)]">
                    <img
                      src={FAMILY_PHOTO}
                      alt="Famille consultant les photos de leur enfant sur Choupidou Famille"
                      width={900}
                      height={620}
                      className="aspect-[16/11] w-full object-cover"
                    />
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="lg:col-span-6">
                  <p className="text-xs font-bold tracking-[0.14em] text-choupidou-blue uppercase">
                    Choupidou Soignant · Disponible sur Google Play
                  </p>
                  <h2 className="mt-2 text-2xl font-bold tracking-tight text-choupidou-ink sm:text-3xl">
                    Pensée pour alléger le quotidien des équipes.
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-choupidou-ink/75">
                    Installée sur un smartphone dédié au service de pédiatrie ou
                    de néonatalogie, l&apos;application permet de capturer un
                    instant, ajouter un petit mot et l&apos;envoyer au référent
                    familial en moins de 10 secondes.
                  </p>

                  <dl className="mt-6 divide-y divide-sand-200/80 border-y border-sand-200/80 text-sm">
                    <div className="py-3">
                      <dt className="font-bold text-choupidou-ink">
                        Moins d&apos;appels téléphoniques perturbants
                      </dt>
                      <dd className="mt-0.5 text-choupidou-ink/70">
                        Les familles rassurées appellent moins pendant les
                        temps de soins.
                      </dd>
                    </div>
                    <div className="py-3">
                      <dt className="font-bold text-choupidou-ink">
                        Matériel dédié fourni par Choupidou
                      </dt>
                      <dd className="mt-0.5 text-choupidou-ink/70">
                        Aucune photo sur le téléphone personnel des soignants.
                      </dd>
                    </div>
                    <div className="py-3">
                      <dt className="font-bold text-choupidou-ink">
                        Respect total des protocoles hospitaliers
                      </dt>
                      <dd className="mt-0.5 text-choupidou-ink/70">
                        Validation humaine par le soignant avant chaque envoi.
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                    <a
                      href={PLAY_STORE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-full bg-choupidou-ink px-5 py-3 text-sm font-bold text-white shadow-[0_8px_22px_rgba(31,41,55,0.22)] transition-all hover:-translate-y-0.5 hover:bg-black"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="h-4 w-4"
                        aria-hidden="true"
                      >
                        <path d="M3.609 1.814 13.792 12 3.61 22.186a1.65 1.65 0 0 1-.61-1.29V3.104c0-.51.233-.973.609-1.29Zm11.253 11.253 2.536 2.536-11.09 6.322 8.554-8.858Zm3.748-1.99 2.382 1.358c.81.462.81 1.628 0 2.09l-2.382 1.358-2.675-2.403 2.675-2.403ZM6.308 2.075l11.09 6.322-2.536 2.536-8.554-8.858Z" />
                      </svg>
                      <span>Disponible sur Google Play</span>
                    </a>
                    <Link
                      to="/contact"
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-choupidou-blue px-6 py-3 text-sm font-bold text-white shadow-[0_8px_22px_rgba(82,114,255,0.3)] transition-all hover:-translate-y-0.5 hover:bg-[#3F60F2]"
                    >
                      <span>Demander une démo</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <div className="overflow-hidden rounded-[2rem] border-4 border-white bg-sand-100 shadow-[0_22px_50px_rgba(31,41,55,0.12)]">
                    <img
                      src={NURSE_PHOTO}
                      alt="Soignante utilisant l'application Choupidou Soignant dans un service pédiatrique"
                      width={900}
                      height={620}
                      className="aspect-[16/11] w-full object-cover"
                    />
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* 4 Steps — Clean open grid directly on sand */}
      <section className="px-4 py-8 sm:px-6 sm:py-12">
        <div className="mx-auto max-w-6xl border-t border-sand-200/90 pt-10">
          <p className="text-xs font-bold tracking-[0.16em] text-choupidou-blue uppercase">
            Comment ça marche
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-choupidou-ink sm:text-3xl">
            Du service hospitalier jusqu&apos;à la maison en 4 étapes
          </h2>

          <ol className="mt-8 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step) => (
              <li key={step.number}>
                <span className={`text-sm font-bold ${step.accent}`}>
                  {step.number}
                </span>
                <h3 className="mt-1.5 text-lg font-bold text-choupidou-ink">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-choupidou-ink/70">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Security & Confidentiality (#securite) */}
      <section
        id="securite"
        aria-labelledby="securite-heading"
        className="scroll-mt-24 px-4 py-8 sm:px-6 sm:py-12"
      >
        <div className="mx-auto max-w-6xl border-t border-sand-200/90 pt-10">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.16em] text-choupidou-coral uppercase">
              Sécurité &amp; confidentialité
            </p>
            <h2
              id="securite-heading"
              className="mt-2 text-2xl font-bold tracking-tight text-choupidou-ink sm:text-3xl"
            >
              Une technologie pensée pour un environnement sensible
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-7 sm:grid-cols-2">
            {SECURITY_PILLARS.map((item) => (
              <div key={item.title} className="flex items-start gap-3.5">
                <span
                  aria-hidden="true"
                  className={`mt-2 h-2.5 w-2.5 shrink-0 rounded-full ${item.dot}`}
                />
                <div>
                  <h3 className="text-base font-bold text-choupidou-ink sm:text-lg">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-choupidou-ink/70">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mobile-First Interactive FAQ (#faq) */}
      <section
        id="faq"
        aria-labelledby="faq-heading"
        className="scroll-mt-24 px-4 py-8 pb-14 sm:px-6 sm:py-12 sm:pb-16"
      >
        <div className="mx-auto max-w-4xl border-t border-sand-200/90 pt-10">
          <p className="text-xs font-bold tracking-[0.16em] text-choupidou-pink uppercase">
            Questions fréquentes
          </p>
          <h2
            id="faq-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-choupidou-ink sm:text-3xl"
          >
            Tout savoir sur l&apos;application Choupidou
          </h2>

          <div className="mt-7 divide-y divide-sand-200/90 border-y border-sand-200/90">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.question} className="py-1">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex min-h-[52px] w-full cursor-pointer items-center justify-between gap-4 py-3 text-left text-base font-bold text-choupidou-ink transition-colors hover:text-choupidou-blue"
                  >
                    <span>{item.question}</span>
                    <span
                      aria-hidden="true"
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-bold transition-transform duration-200 ${
                        isOpen
                          ? 'rotate-45 bg-choupidou-pink text-white'
                          : 'bg-sand-100 text-choupidou-ink/60'
                      }`}
                    >
                      +
                    </span>
                  </button>
                  {isOpen ? (
                    <p className="pb-4 pr-8 text-sm leading-relaxed text-choupidou-ink/75 sm:text-[15px]">
                      {item.answer}
                    </p>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
