import {Cache, withStorefrontRateLimit} from '@shopify/hydrogen';
import type {Route} from './+types/_index';
import ActionsSection from '~/components/ActionsSection';
import CommunityPartnersSection from '~/components/CommunityPartnersSection';
import Hero from '~/components/Hero';
import SupportDonateSection from '~/components/SupportDonateSection';
import WhyChoupidouSection from '~/components/WhyChoupidouSection';
import {storefrontContext} from '~/lib/context';
import {HOME_STOREFRONT_QUERY} from '~/lib/queries.server';

export const meta: Route.MetaFunction = ({data}) => [
  {title: data?.shop?.name || 'Choupidou'},
  {
    name: 'description',
    content:
      data?.shop?.description ||
      "Association d'intérêt général, Choupidou reconnecte les enfants hospitalisés avec leurs familles et proches grâce à la technologie et à la solidarité.",
  },
];

export const loader = withStorefrontRateLimit(
  async ({context}: Route.LoaderArgs) => {
    const storefront = context.get(storefrontContext);
    const {data, errors} = await storefront.graphql(HOME_STOREFRONT_QUERY, {
      cache: Cache.short(),
    });

    if (errors?.length) {
      console.error('Storefront API GraphQL errors:', errors);
    }

    return {
      shop: data?.shop ?? null,
      collections: data?.collections?.nodes ?? [],
      products: data?.products?.nodes ?? [],
    };
  },
);

export default function Index() {
  return (
    <main className="min-h-screen">
      <Hero />
      <WhyChoupidouSection />
      <ActionsSection />
      <SupportDonateSection />
      <CommunityPartnersSection />
    </main>
  );
}
