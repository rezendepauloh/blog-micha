const publicStrapiUrl =
  process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';
const publicGraphqlUrl =
  process.env.NEXT_PUBLIC_GRAPHQL_URL || 'http://localhost:1337/graphql';

export default {
  url: publicStrapiUrl,
  siteName: 'Michely Segóvia',
  defaultSlug: 'landing-page',
  graphqlURL:
    typeof window === 'undefined'
      ? process.env.GRAPHQL_URL || publicGraphqlUrl
      : publicGraphqlUrl,
};
