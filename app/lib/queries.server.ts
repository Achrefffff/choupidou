import {gql} from '@shopify/hydrogen';

export const ROOT_SHOP_QUERY = gql(`
  query RootShop($country: CountryCode, $language: LanguageCode)
  @inContext(country: $country, language: $language) {
    shop {
      name
      brand {
        logo {
          image {
            url
            altText
            width
            height
          }
        }
        squareLogo {
          image {
            url
            altText
            width
            height
          }
        }
      }
    }
  }
`);

export const HOME_STOREFRONT_QUERY = gql(`
  query HomeStorefront($country: CountryCode, $language: LanguageCode)
  @inContext(country: $country, language: $language) {
    shop {
      name
      description
    }
    collections(first: 6, sortKey: UPDATED_AT, reverse: true) {
      nodes {
        id
        title
        handle
        description
        image {
          url
          altText
          width
          height
        }
      }
    }
    products(first: 12, sortKey: UPDATED_AT, reverse: true) {
      nodes {
        id
        title
        handle
        availableForSale
        featuredImage {
          url
          altText
          width
          height
        }
        priceRange {
          minVariantPrice {
            amount
            currencyCode
          }
        }
      }
    }
  }
`);
