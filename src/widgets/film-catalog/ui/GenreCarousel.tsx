import { FilmCard, type FilmCardType } from '@/entities/film';
import { getTmdbImageUrl, useDiscoverMovie } from '@/shared/api';
import { Carousel } from '@/shared/ui/carousel';

interface GenreCarouselProps {
  genreId: number;
  title: string;
  genresMap: Map<number, string>;
}

export const GenreCarousel = ({
  genreId,
  title,
  genresMap,
}: GenreCarouselProps) => {
  const { data, isLoading, isError, refetch } = useDiscoverMovie({
    with_genres: String(genreId),
    'vote_count.gte': 100,
  });

  if (isLoading) {
    return (
      <div>
        <h4>{title}</h4>
        <p>Загрузка...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div>
        <h4>{title}</h4>
        <p>Не удалось загрузить подборку.</p>
        <button type="button" onClick={() => refetch()}>
          Повторить
        </button>
      </div>
    );
  }

  const films: FilmCardType[] = (data?.results ?? [])
    .slice(0, 12)
    .map((film) => ({
      id: String(film.id),
      title: film.title ?? 'Без названия',
      imgSrc: getTmdbImageUrl(film.backdrop_path ?? film.poster_path, 'w500'),
      type: 'Фильм',
      rating: film.vote_average ? Number(film.vote_average.toFixed(1)) : null,
      genre: (film.genre_ids ?? [])
        .map((id) => genresMap.get(id))
        .filter(Boolean)
        .slice(0, 2)
        .join(', '),
    }));

  return (
    <Carousel
      title={title}
      data={films}
      renderItem={(film) => <FilmCard key={film.id} data={film} />}
    />
  );
};
