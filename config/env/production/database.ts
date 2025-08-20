export default ({ env }) => ({
    connection: {
      client: 'sqlite',
      connection: {
        filename: env('DATABASE_FILENAME', './data/prod.db'),
      },
      useNullAsDefault: true,
    },
  });
  