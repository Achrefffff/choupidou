import {Cache, withStorefrontRateLimit} from '@shopify/hydrogen';
import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useRouteLoaderData,
} from 'react-router';
import type {Route} from './+types/root';
import './app.css';
import Footer from './components/Footer';
import Header from './components/Header';
import SideRays from './components/SideRays';
import {storefrontContext} from './lib/context';
import {ROOT_SHOP_QUERY} from './lib/queries.server';
import {shopifyMiddleware} from './lib/shopify.server';

export const middleware: Route.MiddlewareFunction[] = [shopifyMiddleware];

const SHOPIFY_CHOUPIDOU_LOGO = {
  url: 'https://cdn.shopify.com/s/files/1/0927/4061/6570/files/logo_choupidou_d0e570e1-9b00-44ee-8860-0eecb43b5d1c.png?v=1765922808&width=120',
  altText: 'Logo Choupidou',
  width: 120,
  height: 120,
};

export const loader = withStorefrontRateLimit(
  async ({context}: Route.LoaderArgs) => {
    const storefront = context.get(storefrontContext);
    const {data} = await storefront.graphql(ROOT_SHOP_QUERY, {
      cache: Cache.long(),
    });

    const shop = data?.shop;
    const logo =
      shop?.brand?.squareLogo?.image ??
      shop?.brand?.logo?.image ??
      SHOPIFY_CHOUPIDOU_LOGO;

    return {
      shopName: shop?.name || 'Choupidou',
      logo,
    };
  },
);

export const links: Route.LinksFunction = () => [
  {
    rel: 'icon',
    type: 'image/png',
    href: 'https://cdn.shopify.com/s/files/1/0927/4061/6570/files/logo_choupidou_d0e570e1-9b00-44ee-8860-0eecb43b5d1c.png?v=1765922808&width=64',
  },
  {rel: 'preconnect', href: 'https://fonts.googleapis.com'},
  {
    rel: 'preconnect',
    href: 'https://fonts.gstatic.com',
    crossOrigin: 'anonymous',
  },
  {
    rel: 'stylesheet',
    href: 'https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700&display=swap',
  },
];

export function Layout({children}: {children: React.ReactNode}) {
  const rootData = useRouteLoaderData<typeof loader>('root');

  return (
    <html lang="fr">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body className="relative min-h-screen bg-sand-50 text-choupidou-ink antialiased">
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        >
          <SideRays
            rayColor1="#FFB84D"
            rayColor2="#8EA6FF"
            origin="top-right"
            speed={2.5}
            intensity={2}
            spread={2}
            density={5}
            followMouse
            blend={0.45}
            sharpness={0.5}
            tilt={0}
            falloff={1.3}
            glow={1}
            saturation={1.15}
            dust={0.2}
            mouseInfluence={0.5}
            intro
            lightMode
            opacity={0.9}
          />
        </div>
        <div className="relative z-10">
          <Header
            shopName={rootData?.shopName ?? 'Choupidou'}
            logo={rootData?.logo ?? SHOPIFY_CHOUPIDOU_LOGO}
          />
          {children}
          <Footer
            shopName={rootData?.shopName ?? 'Choupidou'}
            logo={rootData?.logo ?? SHOPIFY_CHOUPIDOU_LOGO}
          />
        </div>
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary({error}: Route.ErrorBoundaryProps) {
  let message = 'Erreur inattendue';
  let details = 'Une erreur est survenue lors du chargement de la page.';

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? '404' : 'Erreur';
    details =
      error.status === 404
        ? 'La page demandée est introuvable.'
        : error.statusText || details;
  } else if (import.meta.env.DEV && error instanceof Error) {
    details = error.message;
  }

  return (
    <main className="mx-auto max-w-2xl px-6 py-24">
      <h1 className="text-3xl font-semibold tracking-tight">{message}</h1>
      <p className="mt-4 text-neutral-600">{details}</p>
    </main>
  );
}
