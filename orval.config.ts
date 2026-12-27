import { defineConfig } from 'orval';

export default defineConfig({
  tmdb: {
    input: {
      target: 'https://developer.themoviedb.org/openapi/tmdb-api.json',
      filters: {
        mode: 'include',
        operationIds: [
          'movie-popular-list',
          'genre-movie-list',
          'discover-movie',
          'search-multi',
          'movie-details',
          'movie-credits',
          'movie-similar',
          'movie-videos',
          'movie-reviews',
        ],
      },
    },
    output: {
      target: './src/shared/api/generated/tmdb.ts',
      schemas: './src/shared/api/generated/model',
      client: 'react-query',
      httpClient: 'axios',
      override: {
        mutator: {
          path: './src/shared/api/api-instance.ts',
          name: 'customInstance',
        },
      },
    },
  },
});
