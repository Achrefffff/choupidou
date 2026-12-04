/// <reference types="@shopify/oxygen-workers-types" />
/// <reference types="vite/client" />

import 'react-router';

declare global {
  interface Env {
    PUBLIC_STORE_DOMAIN?: string;
    PRIVATE_STOREFRONT_API_TOKEN?: string;
    PUBLIC_STOREFRONT_API_TOKEN?: string;
    PUBLIC_STOREFRONT_ID?: string;
    SHOP_ID?: string;
    PUBLIC_CUSTOMER_ACCOUNT_API_CLIENT_ID?: string;
    PUBLIC_CUSTOMER_ACCOUNT_API_URL?: string;
    SESSION_SECRET?: string;
  }
}

declare module 'react-router' {
  interface RouterContextProvider {
    cache: Cache;
    env: Env;
    waitUntil: ExecutionContext['waitUntil'];
  }
}

