import styles from './FilmCatalog.module.scss';
import { useGenreMovieList } from '@/shared/api';
import { useMemo } from 'react';
import { GenreCarousel } from './GenreCarousel';

export const FilmCatalog = () => {
  const { data, isLoading, isError, refetch } = useGenreMovieList();

  const genresMap = useMemo(() => {
    const map = new Map<number, string>();
    for (const g of data?.genres ?? []) {
      if (g.id !== undefined && g.name) {
        map.set(g.id, g.name);
      }
    }
    return map;
  }, [data?.genres]);

  const genres = (data?.genres ?? []).slice(0, 3);

  return (
    <section className={styles.catalog}>
      <h2>Каталог фильмов и сериалов</h2>

      {isLoading && <p>Загрузка категорий...</p>}

      {isError && (
        <div>
          <p>Не удалось загрузить список жанров.</p>
          <button type="button" onClick={() => refetch()}>
            Повторить
          </button>
        </div>
      )}

      {genres.map((genre) => {
        if (genre.id === undefined) return null;
        const rawTitle = genre.name ?? '';
        const title = rawTitle.charAt(0).toUpperCase() + rawTitle.slice(1);

        return (
          <GenreCarousel
            key={genre.id}
            genreId={genre.id}
            title={title}
            genresMap={genresMap}
          />
        );
      })}
    </section>
  );
};
