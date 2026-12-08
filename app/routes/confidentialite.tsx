import {Link} from 'react-router';
import type {Route} from './+types/confidentialite';

export const meta: Route.MetaFunction = () => [
  {title: 'Politique de confidentialité & RGPD — Choupidou'},
  {
    name: 'description',
    content:
      "Politique de confidentialité et protection des données personnelles (RGPD) de l'association Choupidou : transparence, sécurité et zéro donnée médicale.",
  },
];

export default function ConfidentialitePage() {
  return (
    <main className="min-h-screen">
      <article className="px-4 pt-8 pb-16 sm:px-6 sm:pt-12 sm:pb-20">
        <div className="mx-auto max-w-4xl">
          <p className="text-xs font-bold tracking-[0.16em] text-choupidou-pink uppercase">
            Protection des données · RGPD
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-choupidou-ink sm:text-5xl">
            Politique de confidentialité
          </h1>
          <p className="mt-3 text-sm text-choupidou-ink/60">
            Dernière mise à jour : décembre 2026 — Association Choupidou
            (Bordeaux)
          </p>

          <div className="choupidou-prose mt-8 border-t border-sand-200/90 pt-8">
            <p>
              L&apos;association <strong>Choupidou</strong> accorde une
              importance primordiale à la protection de votre vie privée et au
              respect du Règlement Général sur la Protection des Données (RGPD)
              ainsi que de la loi Informatique et Libertés. La présente
              politique explique de manière claire comment vos informations sont
              collectées et protégées lorsque vous utilisez ce site, faites un
              don ou nous contactez.
            </p>

            <h2>1. Responsable du traitement</h2>
            <p>
              Le responsable du traitement des données personnelles est
              l&apos;association <strong>Choupidou</strong>, domiciliée Cours
              Pasteur, 33000 Bordeaux, France. Pour toute question relative à
              vos données, vous pouvez nous écrire à{' '}
              <a href="mailto:contact@choupidou.org">contact@choupidou.org</a>.
            </p>

            <h2>2. Zéro donnée médicale</h2>
            <blockquote>
              Choupidou ne collecte, ne stocke et ne transmet aucune donnée
              médicale ni dossier de santé.
            </blockquote>
            <p>
              L&apos;application Choupidou utilisée au sein des services
              pédiatriques et de néonatalogie est strictement dédiée aux moments
              de vie non médicaux (photos, courtes vidéos et mots doux partagés
              par les équipes soignantes avec la famille autorisée).
            </p>

            <h2>3. Données collectées sur le site</h2>
            <p>
              Selon votre utilisation du site, nous pouvons traiter uniquement
              les données strictement nécessaires :
            </p>
            <ul>
              <li>
                <strong>Formulaire de contact :</strong> nom, adresse e-mail,
                numéro de téléphone (optionnel) et contenu de votre message afin
                de répondre à votre demande.
              </li>
              <li>
                <strong>Newsletter &amp; ouverture de la boutique :</strong>{' '}
                votre adresse e-mail, uniquement sur inscription volontaire de
                votre part (désinscription possible à tout moment).
              </li>
              <li>
                <strong>Boutique solidaire (Shopify) :</strong> lors d&apos;une
                commande future, les coordonnées de livraison et informations de
                paiement sécurisées traitées par notre prestataire{' '}
                <strong>Shopify</strong>.
              </li>
              <li>
                <strong>Dons en ligne (HelloAsso) :</strong> les dons et
                l&apos;édition des reçus fiscaux Cerfa sont gérés directement
                sur la plateforme sécurisée <strong>HelloAsso</strong>, selon sa
                propre politique de confidentialité.
              </li>
            </ul>

            <h2>4. Finalités et durée de conservation</h2>
            <p>
              Vos données ne sont jamais vendues ni cédées à des tiers à des
              fins commerciales. Elles sont conservées uniquement pendant la
              durée nécessaire au traitement de votre demande, à la gestion de
              votre abonnement newsletter ou au respect de nos obligations
              légales et comptables (notamment pour les reçus fiscaux et
              commandes).
            </p>

            <h2>5. Cookies et mesure d&apos;audience</h2>
            <p>
              Ce site utilise uniquement les cookies techniques indispensables à
              son bon fonctionnement (navigation, sécurité, panier Shopify lors
              de l&apos;ouverture de la boutique). Aucun cookie publicitaire
              tiers n&apos;est déposé sans votre consentement.
            </p>

            <h2>6. Vos droits (RGPD)</h2>
            <p>
              Conformément à la réglementation européenne (RGPD), vous disposez
              des droits suivants sur vos données personnelles :
            </p>
            <ul>
              <li>Droit d&apos;accès, de rectification et de mise à jour ;</li>
              <li>
                Droit à l&apos;effacement (« droit à l&apos;oubli ») et à la
                limitation du traitement ;
              </li>
              <li>Droit d&apos;opposition et droit à la portabilité ;</li>
              <li>
                Droit de retirer votre consentement à tout moment (par exemple
                pour la newsletter).
              </li>
            </ul>
            <p>
              Pour exercer vos droits, écrivez-nous simplement à{' '}
              <a href="mailto:contact@choupidou.org">contact@choupidou.org</a>.
              Si vous estimez que vos droits ne sont pas respectés, vous pouvez
              également introduire une réclamation auprès de la{' '}
              <a
                href="https://www.cnil.fr/"
                target="_blank"
                rel="noopener noreferrer"
              >
                CNIL
              </a>
              .
            </p>

            <hr />

            <p className="text-sm text-choupidou-ink/65">
              Voir aussi nos{' '}
              <Link to="/mentions-legales">Mentions légales</Link> et la page{' '}
              <Link to="/application#securite">
                Sécurité &amp; confidentialité de l&apos;application
              </Link>
              .
            </p>
          </div>
        </div>
      </article>
    </main>
  );
}
