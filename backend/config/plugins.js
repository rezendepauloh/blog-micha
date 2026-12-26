module.exports = ({ env }) => {
  const plugins = {
    graphql: {
      enabled: true,
      config: {
        endpoint: '/graphql',
        shadowCRUD: true,
        landingPage: env.bool('GRAPHQL_LANDING_PAGE', false),
        defaultLimit: 25,
        maxLimit: 2500,
        depthLimit: 7,
        amountLimit: 2500,
        apolloServer: {
          tracing: false,
        },
      },
    },
    'users-permissions': {
      config: {
        jwtSecret: env('JWT_SECRET'),
      },
    },
  };

  if (env('CLOUDINARY_NAME')) {
    plugins.upload = {
      config: {
        provider: 'cloudinary',
        providerOptions: {
          cloud_name: env('CLOUDINARY_NAME'),
          api_key: env('CLOUDINARY_KEY'),
          api_secret: env('CLOUDINARY_SECRET'),
        },
      },
    };
  }

  return plugins;
};
