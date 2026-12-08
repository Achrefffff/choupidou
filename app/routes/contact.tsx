import {useState, type FormEvent} from 'react';
import {Link} from 'react-router';
import type {Route} from './+types/contact';

const TOPICS = [
  'Établissement de santé / Hôpital',
  'Famille',
  'Partenariat / Mécénat',
  'Bénévolat',
  'Presse',
  'Autre question',
] as const;

const JEVEUXAIDER_URL =
  'https://www.jeveuxaider.gouv.fr/organisations/28458-choupidou';

export const meta: Route.MetaFunction = () => [
  {title: 'Nous contacter — Choupidou'},
  {
    name: 'description',
    content:
      "Contactez l'association Choupidou à Bordeaux : hôpitaux, familles, partenariats, bénévolat ou demandes presse.",
  },
];

export default function ContactPage() {
  const [topic, setTopic] = useState<(typeof TOPICS)[number]>(TOPICS[0]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const mailtoHref = `mailto:contact@choupidou.org?subject=${encodeURIComponent(
    `[Choupidou] ${topic} — ${name || 'Contact'}`,
  )}&body=${encodeURIComponent(
    `Nom : ${name}\nE-mail : ${email}${phone ? `\nTéléphone : ${phone}` : ''}\nSujet : ${topic}\n\n${message}`,
  )}`;

  return (
    <main className="min-h-screen">
      <section className="px-4 pt-7 pb-16 sm:px-6 sm:pt-12 sm:pb-20">
        <div className="mx-auto max-w-6xl">
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: Direct Contact Info */}
            <div className="lg:col-span-5">
              <p className="text-xs font-bold tracking-[0.16em] text-choupidou-blue uppercase">
                Contact
              </p>
              <h1 className="mt-2 text-3xl font-bold leading-[1.08] tracking-tight text-choupidou-ink sm:text-5xl">
                Parlons-en{' '}
                <span className="relative inline-block text-choupidou-pink">
                  ensemble.
                  <svg
                    viewBox="0 0 210 12"
                    fill="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-1 left-0 w-full text-choupidou-sun"
                  >
                    <path
                      d="M3 9C55 3 152 2 207 8.5"
                      stroke="currentColor"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h1>
              <p className="mt-4 text-base leading-relaxed text-choupidou-ink/75">
                Vous représentez un service pédiatrique, une famille, une
                entreprise ou un média ? Notre équipe bénévole vous répond avec
                attention.
              </p>

              <dl className="mt-8 divide-y divide-sand-200/90 border-y border-sand-200/90 text-sm">
                <div className="py-4">
                  <dt className="text-xs font-bold tracking-wider text-choupidou-ink/50 uppercase">
                    E-mail direct
                  </dt>
                  <dd className="mt-1">
                    <a
                      href="mailto:contact@choupidou.org"
                      className="text-base font-bold text-choupidou-blue hover:underline"
                    >
                      contact@choupidou.org
                    </a>
                  </dd>
                </div>

                <div className="py-4">
                  <dt className="text-xs font-bold tracking-wider text-choupidou-ink/50 uppercase">
                    Siège social
                  </dt>
                  <dd className="mt-1 text-base font-medium text-choupidou-ink">
                    Association Choupidou · Cours Pasteur, 33000 Bordeaux
                  </dd>
                </div>

                <div className="py-4">
                  <dt className="text-xs font-bold tracking-wider text-choupidou-ink/50 uppercase">
                    Accès rapides
                  </dt>
                  <dd className="mt-2 flex flex-wrap gap-x-5 gap-y-2">
                    <a
                      href="https://video.choupidou.org/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-choupidou-ink underline decoration-sand-200 underline-offset-4 hover:text-choupidou-blue hover:decoration-choupidou-blue"
                    >
                      Espace parents ↗
                    </a>
                    <a
                      href={JEVEUXAIDER_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-choupidou-ink underline decoration-sand-200 underline-offset-4 hover:text-choupidou-pink hover:decoration-choupidou-pink"
                    >
                      Missions bénévoles ↗
                    </a>
                    <Link
                      to="/faire-un-don"
                      className="font-semibold text-choupidou-pink underline decoration-choupidou-pink/35 underline-offset-4 hover:decoration-choupidou-pink"
                    >
                      Faire un don →
                    </Link>
                  </dd>
                </div>
              </dl>
            </div>

            {/* Right: Mobile-First Interactive Form */}
            <div className="lg:col-span-7">
              <div className="rounded-[2rem] border border-white/95 bg-white/85 p-6 shadow-[0_20px_52px_rgba(31,41,55,0.08)] backdrop-blur-xl sm:p-8">
                {submitted ? (
                  <div className="py-6 text-center">
                    <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2.5}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-7 w-7"
                        aria-hidden="true"
                      >
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                    </span>
                    <h2 className="mt-4 text-2xl font-bold text-choupidou-ink">
                      Votre message est prêt !
                    </h2>
                    <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-choupidou-ink/70">
                      Cliquez ci-dessous pour l&apos;envoyer directement depuis
                      votre messagerie vers{' '}
                      <strong className="text-choupidou-ink">
                        contact@choupidou.org
                      </strong>{' '}
                      (sujet et texte déjà pré-remplis).
                    </p>
                    <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
                      <a
                        href={mailtoHref}
                        className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-choupidou-pink px-6 py-3 text-sm font-bold text-white shadow-[0_8px_22px_rgba(236,65,137,0.3)] hover:bg-[#DC337B]"
                      >
                        <span>Envoyer par e-mail</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => setSubmitted(false)}
                        className="min-h-[44px] cursor-pointer px-4 text-sm font-semibold text-choupidou-ink/70 hover:text-choupidou-ink"
                      >
                        Modifier mon message
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <p className="text-xs font-bold tracking-wider text-choupidou-ink/60 uppercase">
                        Votre demande concerne
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {TOPICS.map((item) => {
                          const active = item === topic;
                          return (
                            <button
                              key={item}
                              type="button"
                              onClick={() => setTopic(item)}
                              className={`min-h-[38px] cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-bold transition-all ${
                                active
                                  ? 'border-choupidou-blue bg-choupidou-blue text-white shadow-xs'
                                  : 'border-sand-200 bg-sand-50/75 text-choupidou-ink/75 hover:border-choupidou-blue/40 hover:bg-white'
                              }`}
                            >
                              {item}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-bold text-choupidou-ink/75"
                        >
                          Nom &amp; prénom *
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Camille Martin"
                          className="mt-1.5 min-h-[46px] w-full rounded-2xl border border-sand-200 bg-sand-50/60 px-4 py-2.5 text-sm text-choupidou-ink placeholder:text-choupidou-ink/40 focus:border-choupidou-blue focus:bg-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-bold text-choupidou-ink/75"
                        >
                          Adresse e-mail *
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="vous@exemple.fr"
                          className="mt-1.5 min-h-[46px] w-full rounded-2xl border border-sand-200 bg-sand-50/60 px-4 py-2.5 text-sm text-choupidou-ink placeholder:text-choupidou-ink/40 focus:border-choupidou-blue focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-bold text-choupidou-ink/75"
                      >
                        Téléphone{' '}
                        <span className="font-normal text-choupidou-ink/45">
                          (optionnel)
                        </span>
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="06 00 00 00 00"
                        className="mt-1.5 min-h-[46px] w-full rounded-2xl border border-sand-200 bg-sand-50/60 px-4 py-2.5 text-sm text-choupidou-ink placeholder:text-choupidou-ink/40 focus:border-choupidou-blue focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-bold text-choupidou-ink/75"
                      >
                        Votre message *
                      </label>
                      <textarea
                        id="contact-message"
                        required
                        rows={5}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Expliquez-nous comment nous pouvons vous aider ou collaborer ensemble…"
                        className="mt-1.5 w-full rounded-2xl border border-sand-200 bg-sand-50/60 px-4 py-3 text-sm leading-relaxed text-choupidou-ink placeholder:text-choupidou-ink/40 focus:border-choupidou-blue focus:bg-white focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="min-h-[50px] w-full cursor-pointer rounded-full bg-choupidou-pink px-6 py-3.5 text-sm font-bold text-white shadow-[0_10px_24px_rgba(236,65,137,0.32)] transition-all hover:-translate-y-0.5 hover:bg-[#DC337B] sm:text-base"
                    >
                      Envoyer le message
                    </button>

                    <p className="text-center text-[11px] text-choupidou-ink/50">
                      Vos coordonnées sont utilisées uniquement pour vous
                      répondre.{' '}
                      <Link
                        to="/confidentialite"
                        className="underline hover:text-choupidou-ink"
                      >
                        Politique de confidentialité
                      </Link>
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
