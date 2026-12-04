import {useEffect, useRef, useState, type ReactNode} from 'react';
import {Link, useLocation} from 'react-router';

export interface ShopLogo {
  url: string;
  altText?: string | null;
  width?: number | null;
  height?: number | null;
}

export interface HeaderProps {
  shopName?: string;
  logo?: ShopLogo | null;
  cartCount?: number;
}

interface SubNavItem {
  title: string;
  description: string;
  to: string;
  external?: boolean;
  accent: 'blue' | 'pink' | 'coral' | 'sun';
  icon: ReactNode;
}

interface MegaMenuConfig {
  key: 'association' | 'application' | 'actualites' | 'aider';
  label: string;
  to: string;
  featured: {
    badge: string;
    title: string;
    description: string;
    ctaLabel: string;
    to: string;
    tone: 'sand' | 'blue' | 'pink';
  };
  items: SubNavItem[];
}

const ACCENT_STYLES: Record<SubNavItem['accent'], string> = {
  blue: 'bg-[#EEF2FF] text-choupidou-blue',
  pink: 'bg-[#FCEBF3] text-choupidou-pink',
  coral: 'bg-[#FFF0F1] text-choupidou-coral',
  sun: 'bg-[#FFF5E1] text-[#D98218]',
};

const FEATURED_STYLES: Record<MegaMenuConfig['featured']['tone'], string> = {
  sand: 'bg-gradient-to-br from-sand-100 via-sand-50 to-[#FFF3DD] border-sand-200/80',
  blue: 'bg-gradient-to-br from-[#EEF2FF] via-[#F6F8FF] to-white border-[#DCE4FF]',
  pink: 'bg-gradient-to-br from-[#FCEBF3] via-[#FFF4F8] to-white border-[#FAD4E5]',
};

function IconHeart({className = 'h-4 w-4'}: {className?: string}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>
  );
}

function IconSparkles({className = 'h-4 w-4'}: {className?: string}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
    </svg>
  );
}

function IconUsers({className = 'h-4 w-4'}: {className?: string}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

function IconHandshake({className = 'h-4 w-4'}: {className?: string}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="m11 17 2 2a1 1 0 1 0 3-3" />
      <path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4" />
      <path d="m21 3 1 11h-2" />
      <path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3" />
      <path d="M3 4h8" />
    </svg>
  );
}

function IconNewspaper({className = 'h-4 w-4'}: {className?: string}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2" />
      <path d="M18 14h-8" />
      <path d="M15 18h-5" />
      <path d="M10 6h8v4h-8V6Z" />
    </svg>
  );
}

function IconSmartphone({className = 'h-4 w-4'}: {className?: string}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="14" height="20" x="5" y="2" rx="2" ry="2" />
      <path d="M12 18h.01" />
    </svg>
  );
}

function IconShield({className = 'h-4 w-4'}: {className?: string}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

function IconHelp({className = 'h-4 w-4'}: {className?: string}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
      <path d="M12 17h.01" />
    </svg>
  );
}

function IconBag({className = 'h-4 w-4'}: {className?: string}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
      <path d="M3 6h18" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  );
}

function IconMail({className = 'h-4 w-4'}: {className?: string}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function IconUser({className = 'h-4 w-4'}: {className?: string}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="8" r="5" />
      <path d="M20 21a8 8 0 0 0-16 0" />
    </svg>
  );
}

function IconChevronDown({className = 'h-3.5 w-3.5'}: {className?: string}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

function IconStethoscope({className = 'h-4 w-4'}: {className?: string}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M11 2v2" />
      <path d="M5 2v2" />
      <path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1" />
      <path d="M8 15a6 6 0 0 0 12 0v-3" />
      <circle cx="20" cy="10" r="2" />
    </svg>
  );
}

function IconCalendar({className = 'h-4 w-4'}: {className?: string}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="18" height="18" x="3" y="4" rx="2" />
      <path d="M16 2v4" />
      <path d="M8 2v4" />
      <path d="M3 10h18" />
    </svg>
  );
}

function IconBook({className = 'h-4 w-4'}: {className?: string}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
    </svg>
  );
}

const MEGA_MENUS: Record<MegaMenuConfig['key'], MegaMenuConfig> = {
  association: {
    key: 'association',
    label: "L'association",
    to: '/a-propos',
    featured: {
      badge: 'Intérêt général · CHU de Bordeaux',
      title: 'Notre histoire et nos valeurs',
      description:
        'Née au CHU de Bordeaux, Choupidou maintient le lien affectif entre les enfants hospitalisés et leurs proches.',
      ctaLabel: "Découvrir l'association",
      to: '/a-propos',
      tone: 'sand',
    },
    items: [
      {
        title: 'À propos',
        description: 'Notre histoire, nos valeurs et notre mission',
        to: '/a-propos',
        accent: 'coral',
        icon: <IconHeart />,
      },
      {
        title: 'Nos actions',
        description: 'Ce que nous mettons en place chaque jour',
        to: '/nos-actions',
        accent: 'pink',
        icon: <IconSparkles />,
      },
      {
        title: 'Notre équipe',
        description: 'Des femmes et des hommes engagés à vos côtés',
        to: '/equipe',
        accent: 'blue',
        icon: <IconUsers />,
      },
      {
        title: 'Nos partenaires',
        description: 'Hôpitaux, mécènes et collaborations essentielles',
        to: '/partenaires',
        accent: 'sun',
        icon: <IconHandshake />,
      },
      {
        title: 'Ils parlent de nous',
        description: 'Vu dans la presse et témoignages de familles',
        to: '/presse',
        accent: 'blue',
        icon: <IconNewspaper />,
      },
    ],
  },
  application: {
    key: 'application',
    label: "L'application",
    to: '/application',
    featured: {
      badge: 'Zéro donnée médicale',
      title: "L'application Choupidou",
      description:
        'Un espace simple et sécurisé permettant aux équipes soignantes de partager des moments de vie avec les familles.',
      ctaLabel: "Découvrir l'application",
      to: '/application',
      tone: 'blue',
    },
    items: [
      {
        title: "Découvrir l'application",
        description: 'Comment Choupidou fonctionne au quotidien',
        to: '/application',
        accent: 'blue',
        icon: <IconSmartphone />,
      },
      {
        title: 'Pour les familles',
        description: 'Recevoir photos et vidéos pour rester proche',
        to: '/application#familles',
        accent: 'pink',
        icon: <IconHeart />,
      },
      {
        title: 'Pour les soignants',
        description: 'Un outil pensé pour alléger les équipes pédiatriques',
        to: '/application#soignants',
        accent: 'coral',
        icon: <IconStethoscope />,
      },
      {
        title: 'Sécurité & confidentialité',
        description: 'Données protégées et hébergées en France',
        to: '/application#securite',
        accent: 'sun',
        icon: <IconShield />,
      },
      {
        title: 'Questions fréquentes',
        description: 'Toutes les réponses pour familles et hôpitaux',
        to: '/application#faq',
        accent: 'blue',
        icon: <IconHelp />,
      },
    ],
  },
  aider: {
    key: 'aider',
    label: 'Nous aider',
    to: '/faire-un-don',
    featured: {
      badge: 'Déductible à 66 % des impôts',
      title: 'Votre soutien change tout',
      description:
        'Un don de 50 € ne vous coûte réellement que 17 € après réduction fiscale et aide directement les familles.',
      ctaLabel: 'Faire un don',
      to: '/faire-un-don',
      tone: 'pink',
    },
    items: [
      {
        title: 'Je fais un don',
        description: 'Don ponctuel ou mensuel via HelloAsso (reçu fiscal)',
        to: '/faire-un-don',
        accent: 'pink',
        icon: <IconHeart />,
      },
      {
        title: 'Boutique solidaire',
        description: '100 % des bénéfices reversés pour les enfants',
        to: '/boutique',
        accent: 'sun',
        icon: <IconBag />,
      },
      {
        title: 'Devenir bénévole',
        description: 'Rejoindre nos pôles sur le terrain ou à distance',
        to: 'https://www.jeveuxaider.gouv.fr/organisations/28458-choupidou',
        external: true,
        accent: 'blue',
        icon: <IconUsers />,
      },
      {
        title: 'Devenir partenaire',
        description: 'Mécénat d’entreprise et déploiement en hôpital',
        to: '/partenaires',
        accent: 'coral',
        icon: <IconHandshake />,
      },
      {
        title: 'Nous contacter',
        description: 'Une question, une idée ou un partenariat ?',
        to: '/contact',
        accent: 'blue',
        icon: <IconMail />,
      },
    ],
  },
  actualites: {
    key: 'actualites',
    label: 'Actualités',
    to: '/actualites',
    featured: {
      badge: 'Choupinews · Newsletter',
      title: "S'informer, s'inspirer, partager",
      description:
        'Retrouvez les nouvelles des services pédiatriques, nos événements solidaires et les récits du Choupiblog.',
      ctaLabel: "S'inscrire à la newsletter",
      to: '/#newsletter',
      tone: 'sand',
    },
    items: [
      {
        title: 'Nos actualités',
        description: "Les dernières nouvelles de l'association et des hôpitaux",
        to: '/actualites',
        accent: 'blue',
        icon: <IconNewspaper />,
      },
      {
        title: 'Événements',
        description: 'Collectes, rencontres solidaires et temps forts',
        to: '/actualites?categorie=evenements',
        accent: 'pink',
        icon: <IconCalendar />,
      },
      {
        title: 'Le Choupiblog',
        description:
          "Articles, conseils et récits autour de l'enfance hospitalisée",
        to: '/actualites?categorie=choupiblog',
        accent: 'sun',
        icon: <IconBook />,
      },
      {
        title: 'Presse & témoignages',
        description: 'Paroles de familles, soignants et retombées médias',
        to: '/presse',
        accent: 'coral',
        icon: <IconMail />,
      },
    ],
  },
};

function BrandLogo({logo, shopName}: {logo?: ShopLogo | null; shopName: string}) {
  return (
    <Link
      to="/"
      className="group flex shrink-0 items-center gap-2.5 focus:outline-none"
    >
      {logo?.url ? (
        <img
          src={logo.url}
          alt={logo.altText || shopName}
          width={logo.width ?? 40}
          height={logo.height ?? 40}
          className="h-10 w-10 rounded-full object-cover ring-2 ring-white/80 shadow-sm transition-transform duration-300 group-hover:scale-105"
        />
      ) : (
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-choupidou-blue text-white shadow-[0_4px_12px_rgba(82,114,255,0.32)] transition-transform duration-300 group-hover:scale-105">
          <IconHeart className="h-5 w-5 fill-white/25" />
        </span>
      )}
      <span className="text-xl font-bold tracking-tight text-choupidou-blue transition-colors group-hover:text-[#3E5EF0]">
        {shopName}
      </span>
    </Link>
  );
}

export function Header({
  shopName = 'Choupidou',
  logo = null,
  cartCount = 0,
}: HeaderProps) {
  const [openMenu, setOpenMenu] = useState<MegaMenuConfig['key'] | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<
    MegaMenuConfig['key'] | null
  >(null);
  const [scrolled, setScrolled] = useState(false);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const location = useLocation();

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  const handleEnter = (key: MegaMenuConfig['key']) => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setOpenMenu(key);
  };

  const handleLeave = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setOpenMenu(null);
    }, 150);
  };

  const activeConfig = openMenu ? MEGA_MENUS[openMenu] : null;

  return (
    <>
      <header className="sticky top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4">
        <div className="relative mx-auto max-w-7xl">
          <nav
            aria-label="Navigation principale"
            onMouseLeave={handleLeave}
            className={`flex items-center justify-between gap-4 rounded-full border px-4 py-2.5 transition-all duration-300 sm:px-5 ${
              scrolled
                ? 'border-sand-200/90 bg-white/90 shadow-[0_12px_36px_rgba(31,41,55,0.09)] backdrop-blur-xl'
                : 'border-white/80 bg-white/75 shadow-[0_8px_28px_rgba(31,41,55,0.05)] backdrop-blur-lg'
            }`}
          >
            <BrandLogo logo={logo} shopName={shopName} />

            {/* Desktop navigation */}
            <ul className="hidden items-center gap-1 lg:flex">
              {(['association', 'application'] as const).map((key) => {
                const menu = MEGA_MENUS[key];
                const isOpen = openMenu === key;
                return (
                  <li
                    key={key}
                    onMouseEnter={() => handleEnter(key)}
                    className="relative"
                  >
                    <Link
                      to={menu.to}
                      aria-expanded={isOpen}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[15px] font-semibold transition-colors ${
                        isOpen
                          ? 'bg-sand-100/90 text-choupidou-pink'
                          : 'text-choupidou-ink/90 hover:bg-sand-100/60 hover:text-choupidou-pink'
                      }`}
                    >
                      {menu.label}
                      <IconChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-choupidou-pink' : 'opacity-65'
                        }`}
                      />
                    </Link>
                  </li>
                );
              })}

              <li onMouseEnter={() => setOpenMenu(null)}>
                <Link
                  to="/boutique"
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[15px] font-semibold transition-colors ${
                    location.pathname.startsWith('/boutique')
                      ? 'bg-sand-100 text-choupidou-pink'
                      : 'text-choupidou-ink/90 hover:bg-sand-100/60 hover:text-choupidou-pink'
                  }`}
                >
                  Boutique
                </Link>
              </li>

              {(['actualites', 'aider'] as const).map((key) => {
                const menu = MEGA_MENUS[key];
                const isOpen = openMenu === key;
                return (
                  <li
                    key={key}
                    onMouseEnter={() => handleEnter(key)}
                    className="relative"
                  >
                    <Link
                      to={menu.to}
                      aria-expanded={isOpen}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[15px] font-semibold transition-colors ${
                        isOpen
                          ? 'bg-sand-100/90 text-choupidou-pink'
                          : 'text-choupidou-ink/90 hover:bg-sand-100/60 hover:text-choupidou-pink'
                      }`}
                    >
                      {menu.label}
                      <IconChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-choupidou-pink' : 'opacity-65'
                        }`}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>

            {/* Right actions */}
            <div className="flex items-center gap-2">
              <Link
                to="/boutique"
                aria-label="Panier"
                className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-sand-200/80 bg-white/80 text-choupidou-ink transition-all hover:border-choupidou-blue/40 hover:text-choupidou-blue"
              >
                <IconBag className="h-[18px] w-[18px]" />
                {cartCount > 0 ? (
                  <span className="absolute -right-0.5 -top-0.5 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-choupidou-pink px-1 text-[10px] font-bold text-white">
                    {cartCount}
                  </span>
                ) : null}
              </Link>

              <a
                href="https://video.choupidou.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden items-center gap-1.5 rounded-full border border-choupidou-blue/30 bg-[#EEF2FF]/70 px-4 py-2 text-sm font-semibold text-choupidou-blue transition-all duration-200 hover:border-choupidou-blue hover:bg-choupidou-blue hover:text-white hover:shadow-[0_6px_18px_rgba(82,114,255,0.28)] lg:inline-flex"
              >
                <IconUser className="h-4 w-4" />
                Connexion
              </a>

              <Link
                to="/faire-un-don"
                className="inline-flex items-center gap-1.5 rounded-full bg-choupidou-pink px-4 py-2 text-sm font-bold text-white shadow-[0_6px_18px_rgba(236,65,137,0.32)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#DC327A] hover:shadow-[0_10px_24px_rgba(236,65,137,0.4)] sm:px-5 sm:py-2.5"
              >
                <IconHeart className="h-4 w-4 fill-white/25" />
                <span className="hidden sm:inline">Je fais un don</span>
                <span className="sm:hidden">Don</span>
              </Link>

              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Ouvrir le menu"
                aria-expanded={mobileOpen}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-sand-200/80 bg-white/85 text-choupidou-ink transition-colors hover:bg-sand-100 lg:hidden"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.2}
                  strokeLinecap="round"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <path d="M4 7h16M4 12h16M4 17h16" />
                </svg>
              </button>
            </div>
          </nav>

          {/* Desktop Mega-Menu Panel */}
          {activeConfig ? (
            <div
              onMouseEnter={() => handleEnter(activeConfig.key)}
              onMouseLeave={handleLeave}
              className="absolute inset-x-0 top-full hidden pt-2.5 lg:block"
            >
              <div className="mx-auto grid max-w-5xl grid-cols-12 gap-6 rounded-3xl border border-sand-200/90 bg-white/95 p-5 shadow-[0_24px_60px_rgba(31,41,55,0.12)] backdrop-blur-xl">
                {/* Featured left card */}
                <div
                  className={`col-span-4 flex flex-col justify-between rounded-2xl border p-5 ${FEATURED_STYLES[activeConfig.featured.tone]}`}
                >
                  <div>
                    <span className="inline-block rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-choupidou-ink/80 shadow-xs">
                      {activeConfig.featured.badge}
                    </span>
                    <h3 className="mt-3 text-lg font-bold tracking-tight text-choupidou-ink">
                      {activeConfig.featured.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-choupidou-ink/75">
                      {activeConfig.featured.description}
                    </p>
                  </div>
                  <Link
                    to={activeConfig.featured.to}
                    onClick={() => setOpenMenu(null)}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-choupidou-pink transition-transform hover:translate-x-0.5"
                  >
                    {activeConfig.featured.ctaLabel}
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>

                {/* Links 2-column grid */}
                <div className="col-span-8 grid grid-cols-2 gap-2">
                  {activeConfig.items.map((item) => {
                    const content = (
                      <>
                        <span
                          className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105 ${ACCENT_STYLES[item.accent]}`}
                        >
                          {item.icon}
                        </span>
                        <div>
                          <div className="text-sm font-semibold text-choupidou-ink group-hover:text-choupidou-pink">
                            {item.title}
                          </div>
                          <p className="mt-0.5 text-xs leading-snug text-choupidou-ink/65">
                            {item.description}
                          </p>
                        </div>
                      </>
                    );

                    if (item.external) {
                      return (
                        <a
                          key={item.title}
                          href={item.to}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => setOpenMenu(null)}
                          className="group flex items-start gap-3 rounded-2xl p-3 transition-colors hover:bg-sand-50"
                        >
                          {content}
                        </a>
                      );
                    }

                    return (
                      <Link
                        key={item.title}
                        to={item.to}
                        onClick={() => setOpenMenu(null)}
                        className="group flex items-start gap-3 rounded-2xl p-3 transition-colors hover:bg-sand-50"
                      >
                        {content}
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen ? (
        <div
          className="fixed inset-0 z-50 flex justify-end lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Menu mobile"
        >
          <button
            type="button"
            aria-label="Fermer le menu"
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 bg-choupidou-ink/30 backdrop-blur-xs"
          />

          <div className="relative z-10 flex h-full w-[88%] max-w-sm flex-col bg-sand-50/98 shadow-2xl backdrop-blur-xl">
            <div className="flex items-center justify-between border-b border-sand-200/80 px-5 py-4">
              <BrandLogo logo={logo} shopName={shopName} />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Fermer le menu"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-choupidou-ink shadow-xs"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.2}
                  strokeLinecap="round"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="flex-1 space-y-2 overflow-y-auto px-4 py-5">
              {(['association', 'application'] as const).map((key) => {
                const menu = MEGA_MENUS[key];
                const expanded = mobileAccordion === key;
                return (
                  <div
                    key={key}
                    className="overflow-hidden rounded-2xl border border-sand-200/80 bg-white/85"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setMobileAccordion(expanded ? null : key)
                      }
                      aria-expanded={expanded}
                      className="flex w-full items-center justify-between px-4 py-3.5 text-left text-[15px] font-semibold text-choupidou-ink"
                    >
                      {menu.label}
                      <IconChevronDown
                        className={`h-4 w-4 text-choupidou-ink/60 transition-transform ${
                          expanded ? 'rotate-180 text-choupidou-pink' : ''
                        }`}
                      />
                    </button>
                    {expanded ? (
                      <div className="space-y-1 border-t border-sand-100 px-3 py-2">
                        {menu.items.map((item) => (
                          <Link
                            key={item.title}
                            to={item.to}
                            onClick={() => setMobileOpen(false)}
                            className="flex items-center gap-3 rounded-xl px-2.5 py-2 text-sm font-medium text-choupidou-ink/85 hover:bg-sand-50"
                          >
                            <span
                              className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${ACCENT_STYLES[item.accent]}`}
                            >
                              {item.icon}
                            </span>
                            {item.title}
                          </Link>
                        ))}
                      </div>
                    ) : null}
                  </div>
                );
              })}

              <Link
                to="/boutique"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between rounded-2xl border border-sand-200/80 bg-white/85 px-4 py-3.5 text-[15px] font-semibold text-choupidou-ink"
              >
                <span>Boutique solidaire</span>
                <IconBag className="h-4 w-4 text-choupidou-pink" />
              </Link>

              {(['actualites', 'aider'] as const).map((key) => {
                const menu = MEGA_MENUS[key];
                const expanded = mobileAccordion === key;
                return (
                  <div
                    key={key}
                    className="overflow-hidden rounded-2xl border border-sand-200/80 bg-white/85"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setMobileAccordion(expanded ? null : key)
                      }
                      aria-expanded={expanded}
                      className="flex w-full items-center justify-between px-4 py-3.5 text-left text-[15px] font-semibold text-choupidou-ink"
                    >
                      {menu.label}
                      <IconChevronDown
                        className={`h-4 w-4 text-choupidou-ink/60 transition-transform ${
                          expanded ? 'rotate-180 text-choupidou-pink' : ''
                        }`}
                      />
                    </button>
                    {expanded ? (
                      <div className="space-y-1 border-t border-sand-100 px-3 py-2">
                        {menu.items.map((item) =>
                          item.external ? (
                            <a
                              key={item.title}
                              href={item.to}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={() => setMobileOpen(false)}
                              className="flex items-center gap-3 rounded-xl px-2.5 py-2 text-sm font-medium text-choupidou-ink/85 hover:bg-sand-50"
                            >
                              <span
                                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${ACCENT_STYLES[item.accent]}`}
                              >
                                {item.icon}
                              </span>
                              {item.title}
                            </a>
                          ) : (
                            <Link
                              key={item.title}
                              to={item.to}
                              onClick={() => setMobileOpen(false)}
                              className="flex items-center gap-3 rounded-xl px-2.5 py-2 text-sm font-medium text-choupidou-ink/85 hover:bg-sand-50"
                            >
                              <span
                                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${ACCENT_STYLES[item.accent]}`}
                              >
                                {item.icon}
                              </span>
                              {item.title}
                            </Link>
                          ),
                        )}
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>

            <div className="space-y-2.5 border-t border-sand-200/80 bg-white/80 p-4">
              <Link
                to="/faire-un-don"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-choupidou-pink py-3 text-sm font-bold text-white shadow-[0_6px_18px_rgba(236,65,137,0.32)]"
              >
                <IconHeart className="h-4 w-4 fill-white/25" />
                Je fais un don
              </Link>
              <a
                href="https://video.choupidou.org/"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-full border border-choupidou-blue/35 bg-[#EEF2FF]/70 py-3 text-sm font-semibold text-choupidou-blue"
              >
                <IconUser className="h-4 w-4" />
                Connexion espace parents
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}

export default Header;
