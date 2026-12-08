import {Link} from 'react-router';
import type {Route} from './+types/mentions-legales';

export const meta: Route.MetaFunction = () => [
  {title: 'Mentions légales — Choupidou'},
  {
    name: 'description',
    content:
      "Mentions légales officielles du site de l'association d'intérêt général Choupidou (Bordeaux).",
  },
];

export default function MentionsLegalesPage() {
  return (
    <main className="min-h-screen">
      <article className="px-4 pt-8 pb-16 sm:px-6 sm:pt-12 sm:pb-20">
        <div className="mx-auto max-w-4xl">
          <p className="text-xs font-bold tracking-[0.16em] text-choupidou-blue uppercase">
            Informations légales
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-choupidou-ink sm:text-5xl">
            Mentions légales
          </h1>
          <p className="mt-3 text-sm text-choupidou-ink/60">
            Conformément aux dispositions de la loi n° 2004-575 du 21 juin 2004
            pour la confiance dans l&apos;économie numérique (LCEN).
          </p>

          <div className="choupidou-prose mt-8 border-t border-sand-200/90 pt-8">
            <h2>1. Éditeur du site</h2>
            <p>
              Le présent site est édité par l&apos;association{' '}
              <strong>Choupidou</strong>, association loi 1901 reconnue
              d&apos;intérêt général.
            </p>
            <ul>
              <li>
                <strong>Siège social :</strong> Cours Pasteur, 33000 Bordeaux,
                France
              </li>
              <li>
                <strong>Directrice de la publication :</strong> Nelly Meunier,
                Présidente de l&apos;association Choupidou
              </li>
              <li>
                <strong>Adresse e-mail :</strong>{' '}
                <a href="mailto:contact@choupidou.org">contact@choupidou.org</a>
              </li>
            </ul>

            <h2>2. Hébergement</h2>
            <p>
              Le site et son infrastructure storefront sont hébergés par{' '}
              <strong>Shopify Inc.</strong> (Shopify Oxygen), 151 O&apos;Connor
              Street, Ground floor, Ottawa, ON K2P 2L8, Canada.
            </p>
            <p>
              Les formulaires de dons en ligne et l&apos;émission automatique des
              reçus fiscaux sont assurés par notre partenaire{' '}
              <strong>HelloAsso</strong> (HelloAsso SAS, 87 quai des Queyries,
              33100 Bordeaux, France).
            </p>

            <h2>3. Propriété intellectuelle</h2>
            <p>
              L&apos;ensemble des éléments présents sur ce site (textes,
              photographies, logos, illustrations, identité graphique et code)
              est la propriété exclusive de l&apos;association Choupidou ou fait
              l&apos;objet d&apos;une autorisation d&apos;utilisation. Toute
              reproduction, représentation ou diffusion, totale ou partielle,
              sans autorisation écrite préalable est interdite.
            </p>

            <h2>4. Données personnelles &amp; RGPD</h2>
            <p>
              Pour connaître la manière dont nous protégeons vos données
              personnelles et vos droits conformément au RGPD, consultez notre{' '}
              <Link to="/confidentialite">Politique de confidentialité</Link>.
            </p>

            <h2>5. Responsabilité</h2>
            <p>
              Choupidou s&apos;efforce d&apos;assurer l&apos;exactitude et la
              mise à jour des informations publiées sur ce site. Les liens
              hypertextes pointant vers des sites tiers (médias, partenaires,
              HelloAsso, JeVeuxAider.gouv.fr) ne sauraient engager la
              responsabilité de l&apos;association quant à leur contenu.
            </p>
          </div>
        </div>
      </article>
    </main>
  );
}
