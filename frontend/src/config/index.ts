export default {
  url: process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337',
  siteName: 'Michely Segóvia',
  defaultSlug: 'landing-page',
  graphqlURL:
    process.env.NEXT_PUBLIC_GRAPHQL_URL || 'http://localhost:1337/graphql',
};
