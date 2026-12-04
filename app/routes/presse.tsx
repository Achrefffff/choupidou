import {useState} from 'react';
import {Link} from 'react-router';
import type {Route} from './+types/presse';

type PressCategory = 'all' | 'presse' | 'radio';

interface PressArticle {
  id: string;
  media: string;
  date: string;
  title: string;
  excerpt: string;
  image: string;
  url: string;
  category: 'presse' | 'radio';
  accent: string;
}

const PRESS_ARTICLES: PressArticle[] = [
  {
    id: 'ladepeche-agen',
    media: 'La Dépêche',
    date: '1er juillet 2026',
    title:
      'Bike and Run Family à Agen : la course solidaire de 5 km au profit de Choupidou',
    excerpt:
      'Une course solidaire familiale à Agen pour faire bouger les enfants et soutenir les actions de Choupidou.',
    image:
      'https://choupidou.org/cdn/shop/files/Capture_d_ecran_2026-07-15_093712.png?v=1784101058&width=800',
    url: 'https://www.ladepeche.fr/2026/07/01/on-veut-faire-sortir-les-enfants-de-leurs-ecrans-pour-quils-fassent-du-sport-bike-and-run-family-a-agen-la-course-solidaire-de-5-km-au-profit-de-13443182.php',
    category: 'presse',
    accent: 'text-choupidou-pink',
  },
  {
    id: 'infofr-agen',
    media: 'INFO.FR',
    date: '1er juillet 2026',
    title:
      'Bike and Run Family Agen : une course solidaire en octobre pour Choupidou',
    excerpt:
      "Retour sur l'événement sportif et solidaire organisé en soutien aux enfants hospitalisés.",
    image:
      'https://choupidou.org/cdn/shop/files/Capture_d_ecran_2026-07-15_094149.png?v=1784101322&width=800',
    url: 'https://info.fr/bike-and-run-family-agen-course-solidaire-octobre-choupidou/',
    category: 'presse',
    accent: 'text-choupidou-blue',
  },
  {
    id: 'radio-france',
    media: 'Radio France · France Bleu',
    date: '29 avril 2026',
    title: 'Gironde : un marathon par jour pour traverser les États-Unis',
    excerpt:
      "Podcast 100 % Sport en Gironde consacré au défi sportif exceptionnel mené au profit de l'association Choupidou.",
    image:
      'https://choupidou.org/cdn/shop/files/rf3.png?v=1777614936&width=800',
    url: 'https://www.radiofrance.fr/francebleu/podcasts/100-sport-en-gironde/gironde-un-marathon-par-jour-pour-traverser-les-usa-1316045',
    category: 'radio',
    accent: 'text-choupidou-blue',
  },
  {
    id: 'ici-gironde',
    media: 'Ici · 100 % Sport en Gironde',
    date: '29 avril 2026',
    title: 'Un marathon par jour pour traverser les USA au profit des enfants',
    excerpt:
      'Interview radio autour de la traversée solidaire américaine pour sensibiliser et financer le déploiement de Choupidou.',
    image:
      'https://choupidou.org/cdn/shop/files/presse4.png?v=1777449700&width=800',
    url: 'https://www.ici.fr/emissions/100-sport-en-gironde/gironde-un-marathon-par-jour-pour-traverser-les-usa-1316045',
    category: 'radio',
    accent: 'text-choupidou-coral',
  },
  {
    id: 'sud-ouest-nelly',
    media: 'Sud Ouest',
    date: '24 avril 2026',
    title: "Bordeaux : Nelly Meunier, une femme pressée dans l'univers de la tech",
    excerpt:
      "Portrait de la présidente et co-fondatrice de Choupidou, qui met la technologie au service des enfants hospitalisés.",
    image:
      'https://choupidou.org/cdn/shop/files/nellysudouest.png?v=1777111307&width=800',
    url: 'https://www.sudouest.fr/gironde/bordeaux/bordeaux-nelly-meunier-une-femme-pressee-dans-l-univers-de-la-tech-28704132.php',
    category: 'presse',
    accent: 'text-choupidou-pink',
  },
  {
    id: 'sud-ouest-route66',
    media: 'Sud Ouest',
    date: '21 mars 2026',
    title:
      'Un marathon par jour pendant trois mois sur la mythique Route 66 : le compte à rebours lancé depuis Bordeaux',
    excerpt:
      'Un défi sportif hors du commun lancé depuis Bordeaux pour faire rayonner la mission de Choupidou.',
    image:
      'https://choupidou.org/cdn/shop/files/sudouest1.png?v=1774375604&width=800',
    url: 'https://www.sudouest.fr/sante/un-marathon-par-jour-pendant-trois-mois-sur-la-mythique-route-66-le-compte-a-rebours-du-record-lance-depuis-bordeaux-28357449.php',
    category: 'presse',
    accent: 'text-choupidou-blue',
  },
  {
    id: 'lessentiel-bordeaux',
    media: "L'Essentiel Bordeaux",
    date: '12 mars 2026',
    title: 'Un défi hors norme pour les enfants hospitalisés',
    excerpt:
      "Zoom sur l'engagement bordelais de Choupidou et la mobilisation autour des enfants hospitalisés.",
    image:
      'https://choupidou.org/cdn/shop/files/essentiel1.png?v=1774375999&width=800',
    url: 'https://www.lessentiel.fr/bordeaux/notre-ville/2026-03-12/un-defi-hors-norme-pour-les-enfants-hospitalises-17619',
    category: 'presse',
    accent: 'text-choupidou-coral',
  },
];

const FILTERS: {id: PressCategory; label: string}[] = [
  {id: 'all', label: 'Toutes les parutions'},
  {id: 'presse', label: 'Presse écrite'},
  {id: 'radio', label: 'Radio & Podcast'},
];

export const meta: Route.MetaFunction = () => [
  {title: 'Ils parlent de nous — Presse Choupidou'},
  {
    name: 'description',
    content:
      "Retrouvez les articles de presse, portraits et podcasts radio consacrés à l'association Choupidou (Sud Ouest, L'Essentiel, Radio France, La Dépêche…).",
  },
];

export default function PressePage() {
  const [filter, setFilter] = useState<PressCategory>('all');

  const filteredArticles =
    filter === 'all'
      ? PRESS_ARTICLES
      : PRESS_ARTICLES.filter((article) => article.category === filter);

  return (
    <main className="min-h-screen">
      {/* Editorial Header + Minimal Filter Tabs */}
      <section className="px-4 pt-8 pb-6 sm:px-6 sm:pt-12 sm:pb-8">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col justify-between gap-6 border-b border-sand-200/90 pb-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-[0.16em] text-choupidou-pink uppercase">
                Espace presse
              </p>
              <h1 className="mt-2 text-4xl font-bold leading-[1.08] tracking-tight text-choupidou-ink sm:text-5xl">
                Ils parlent de{' '}
                <span className="relative inline-block text-choupidou-blue">
                  nous.
                  <svg
                    viewBox="0 0 160 12"
                    fill="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-1 left-0 w-full text-choupidou-sun"
                  >
                    <path
                      d="M3 9C44 3 116 2 157 8.5"
                      stroke="currentColor"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h1>
              <p className="mt-4 text-base leading-relaxed text-choupidou-ink/75 sm:text-lg">
                Articles de presse, portraits et émissions radio qui relayent la
                mission de Choupidou pour les enfants hospitalisés.
              </p>
            </div>

            {/* Subtle inline underline filter tabs (no heavy pill box) */}
            <div
              role="group"
              aria-label="Filtrer par type de média"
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
                        ? 'border-choupidou-pink text-choupidou-ink'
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

      {/* Clean 3-column press clippings — image speaks for itself, minimal caption */}
      <section
        aria-label="Liste des parutions presse"
        className="px-4 py-6 sm:px-6 sm:py-8"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
          {filteredArticles.map((article) => (
            <a
              key={article.id}
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col"
            >
              <div className="overflow-hidden rounded-2xl border border-sand-200/70 shadow-[0_10px_28px_rgba(31,41,55,0.06)] transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_16px_36px_rgba(31,41,55,0.1)]">
                <img
                  src={article.image}
                  alt={`${article.media} — ${article.title}`}
                  width={800}
                  height={500}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>

              <div className="mt-3 flex items-center justify-between gap-3 px-1">
                <div>
                  <p className={`text-xs font-bold uppercase ${article.accent}`}>
                    {article.media}
                  </p>
                  <p className="text-xs text-choupidou-ink/55">
                    {article.date}
                  </p>
                </div>

                <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-choupidou-ink/75 transition-colors group-hover:text-choupidou-pink">
                  <span>
                    {article.category === 'radio' ? 'Écouter' : 'Lire'}
                  </span>
                  <span
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-0.5"
                  >
                    ↗
                  </span>
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Quiet Press Contact Footer directly on sand */}
      <section className="px-4 py-10 sm:px-6 sm:py-14">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 border-t border-sand-200/90 pt-10 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <p className="text-xs font-bold tracking-[0.16em] text-choupidou-blue uppercase">
              Contact médias
            </p>
            <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-choupidou-ink">
              Vous êtes journaliste ou souhaitez relayer notre mission ?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-choupidou-ink/70 sm:text-base">
              Notre pôle presse se tient à votre disposition pour toute demande
              d&apos;interview, visuel haute définition ou dossier de presse.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="mailto:contact@choupidou.org?subject=Demande%20presse%20Choupidou"
              className="inline-flex items-center gap-2 rounded-full bg-choupidou-blue px-6 py-3 text-sm font-bold text-white shadow-[0_8px_22px_rgba(82,114,255,0.28)] transition-all hover:-translate-y-0.5 hover:bg-[#3F60F2]"
            >
              <span>contact@choupidou.org</span>
            </a>
            <Link
              to="/contact"
              className="text-sm font-semibold text-choupidou-ink/75 underline decoration-sand-200 underline-offset-4 transition-colors hover:text-choupidou-pink hover:decoration-choupidou-pink"
            >
              Formulaire de contact
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
