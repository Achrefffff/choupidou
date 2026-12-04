import type {Route} from './+types/_index';
import {envContext} from '~/lib/env';

export const meta: Route.MetaFunction = () => [
  {title: 'Choupidou — Boutique officielle'},
  {
    name: 'description',
    content: 'Storefront Shopify Hydrogen 2026-10 pour l’association Choupidou.',
  },
];

export async function loader({context}: Route.LoaderArgs) {
  const env = context.get(envContext);
  const storeDomain = env?.PUBLIC_STORE_DOMAIN || 'mock.shop';

  return {
    storeDomain,
    isMockShop: !env?.PUBLIC_STORE_DOMAIN,
  };
}

export default function Index({loaderData}: Route.ComponentProps) {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col items-center justify-center px-6 text-center">
      <span className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-medium text-neutral-700">
        Shopify Hydrogen 2026-10 · React Router 7 · Oxygen
      </span>
      <h1 className="mt-6 text-4xl font-semibold tracking-tight">Choupidou</h1>
      <p className="mt-4 text-base text-neutral-600">
        Storefront initialisé et prêt pour le développement.
      </p>
      <p className="mt-2 text-sm text-neutral-500">
        Source actuelle :{' '}
        <code className="rounded bg-neutral-100 px-1.5 py-0.5 font-mono text-xs text-neutral-800">
          {loaderData.storeDomain}
        </code>
        {loaderData.isMockShop ? ' (mode mock.shop)' : ''}
      </p>
    </main>
  );
}
