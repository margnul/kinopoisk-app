const TMDB_IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';

export type TmdbImageSize = 'w342' | 'w500' | 'w780' | 'original';

export const getTmdbImageUrl = (
  path?: string | null,
  size: TmdbImageSize = 'w500',
) => {
  if (!path) return '';
  return `${TMDB_IMAGE_BASE_URL}/${size}${path}`;
};
