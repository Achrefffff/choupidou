import type {
  CachingStrategy,
  ShopifyRequestContext,
  StorefrontClient,
} from '@shopify/hydrogen';
import {createContext} from 'react-router';

export type AppStorefrontClient = StorefrontClient<{cache?: CachingStrategy}>;

export const storefrontContext = createContext<AppStorefrontClient>();
export const shopifyRequestContext = createContext<ShopifyRequestContext>();
