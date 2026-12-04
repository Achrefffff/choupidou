import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from 'react-router';
import type {Route} from './+types/root';
import appStyles from './app.css?url';

export const links: Route.LinksFunction = () => [
  {rel: 'stylesheet', href: appStyles},
];

export function Layout({children}: {children: React.ReactNode}) {
  return (
    <html lang="fr">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body className="min-h-screen bg-white text-neutral-900 antialiased">
        {children}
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
