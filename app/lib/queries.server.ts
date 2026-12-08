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

export const BLOG_ARTICLES_QUERY = gql(`
  query BlogArticles($blogHandle: String!, $first: Int!, $country: CountryCode, $language: LanguageCode)
  @inContext(country: $country, language: $language) {
    blog(handle: $blogHandle) {
      title
      handle
      articles(first: $first, sortKey: PUBLISHED_AT, reverse: true) {
        nodes {
          id
          handle
          title
          excerpt
          excerptHtml
          content
          publishedAt
          tags
          authorV2 {
            name
          }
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

export const BLOG_ARTICLE_DETAIL_QUERY = gql(`
  query BlogArticleDetail($blogHandle: String!, $articleHandle: String!, $country: CountryCode, $language: LanguageCode)
  @inContext(country: $country, language: $language) {
    blog(handle: $blogHandle) {
      title
      handle
      articleByHandle(handle: $articleHandle) {
        id
        handle
        title
        excerpt
        content
        contentHtml
        publishedAt
        tags
        seo {
          title
          description
        }
        authorV2 {
          name
        }
        image {
          url
          altText
          width
          height
        }
      }
      articles(first: 8, sortKey: PUBLISHED_AT, reverse: true) {
        nodes {
          id
          handle
          title
          excerpt
          content
          publishedAt
          tags
          authorV2 {
            name
          }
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
