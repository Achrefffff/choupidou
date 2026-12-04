import {
  defineShopifyI18n,
  defineShopifyRouteTemplates,
  formatMoney,
  type MoneyV2,
} from '@shopify/hydrogen';

export const i18n = defineShopifyI18n({
  defaultLocale: {language: 'FR', country: 'FR'},
});

export const routeTemplates = defineShopifyRouteTemplates({});

export function formatPrice(money: MoneyV2, locale = 'fr-FR'): string {
  return formatMoney(money, {locale}).toString();
}
