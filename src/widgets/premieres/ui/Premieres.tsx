import { useMoviePopularList, getTmdbImageUrl } from '@/shared/api';
import { FilmPromo, type FilmPromoType } from '@/entities/film';
import { ActionButton } from '@/shared/ui/action-button';
import styles from './Premieres.module.scss';

const formatReleaseDate = (date?: string) => {
  if (!date) return '';
  return new Date(date).toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long',
  });
};

const Premieres = () => {
  const { data, isLoading, isError, refetch } = useMoviePopularList();

  const films: FilmPromoType[] = (data?.results ?? [])
    .slice(0, 3)
    .map((movie) => ({
      id: String(movie.id),
      title: movie.title ?? 'Без названия',
      tag: 'Популярное',
      date: formatReleaseDate(movie.release_date),
      imgSrc: getTmdbImageUrl(movie.poster_path, 'w500'),
    }));

  return (
    <div className={styles.film_promo_wrapper}>
      <div className={styles.text_block}>
        <h2>Самые сочные премьеры кино — у вас дома</h2>
        <p>
          Ежедневно пополняемая библиотека с лучшими фильмами и сериалами — в
          дубляже и оригинале. Целый месяц бесплатно!
        </p>
        <ActionButton variant="filled" isTextContent>
          Смотреть бесплатно
        </ActionButton>
      </div>
      <div className={styles.container}>
        {isLoading && <div>Загрузка...</div>}
        {isError && (
          <div>
            <p>Не удалось загрузить фильмы.</p>
            <button type="button" onClick={() => refetch()}>
              Повторить
            </button>
          </div>
        )}
        {films.map((el, index) => (
          <FilmPromo key={el.id} filmData={el} isGreen={index === 1} />
        ))}
      </div>
    </div>
  );
};

export { Premieres };
