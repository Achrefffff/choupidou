import {
  createShopifyRequestContext,
  createStorefrontClient,
  handleShopifyRedirects,
  handleShopifyRoutes,
  type ShopifyRequestContext,
} from '@shopify/hydrogen';
import type {Route} from '../+types/root';
import {
  shopifyRequestContext,
  storefrontContext,
  type AppStorefrontClient,
} from './context';
import {envContext} from './env';
import {i18n, routeTemplates} from './i18n';

function getBuyerIp(headers: Headers): string | undefined {
  const ip =
    headers.get('oxygen-buyer-ip') ||
    headers.get('cf-connecting-ip') ||
    headers.get('x-forwarded-for')?.split(',')[0]?.trim();
  return ip || undefined;
}

export const shopifyMiddleware: Route.MiddlewareFunction = async (
  {request, context},
  next,
) => {
  const env = context.get(envContext);
  const storeDomain = env?.PUBLIC_STORE_DOMAIN || 'mock.shop';
  const privateToken = env?.PRIVATE_STOREFRONT_API_TOKEN || undefined;
  const publicToken = env?.PUBLIC_STOREFRONT_API_TOKEN || undefined;
  const storefrontId = env?.PUBLIC_STOREFRONT_ID || undefined;
  const buyerIp = getBuyerIp(request.headers);

  const commonConfig = {
    storeDomain,
    ...(storefrontId ? {storefrontId} : {}),
    cache: context.cache,
    waitUntil: context.waitUntil,
  };

  let requestContext: ShopifyRequestContext;
  let storefrontClient: AppStorefrontClient;

  if (privateToken && buyerIp) {
    const privateRequestContext = createShopifyRequestContext({
      request,
      i18n,
      buyerIp,
    });
    requestContext = privateRequestContext;
    storefrontClient = createStorefrontClient({
      type: 'private',
      requestContext: privateRequestContext,
      config: {
        ...commonConfig,
        privateStorefrontToken: privateToken,
      },
    });
  } else {
    const publicRequestContext = createShopifyRequestContext({
      request,
      i18n,
    });
    requestContext = publicRequestContext;
    storefrontClient = createStorefrontClient({
      type: 'public',
      requestContext: publicRequestContext,
      config: {
        ...commonConfig,
        publicStorefrontToken: publicToken,
      },
    });
  }

  const shopifyRoute = handleShopifyRoutes({
    request,
    requestContext,
    storefrontClient,
    routeTemplates,
    rateLimitHandling: 'response',
  });
  if (shopifyRoute) {
    return await shopifyRoute;
  }

  context.set(shopifyRequestContext, requestContext);
  context.set(storefrontContext, storefrontClient);

  const response = await next();

  if (response.status === 404) {
    const redirect = await handleShopifyRedirects({
      request,
      storefrontClient,
      routeTemplates,
    });
    if (redirect) {
      return redirect;
    }
  }

  requestContext.applyResponseHeaders(response.headers, response.status);
  return response;
};
