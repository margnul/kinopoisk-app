import mockCover from '@/shared/assets/images/film-covers/coverTemplate4.png';
import { FilmCard, type FilmCardType } from '@/entities/film';
import { Carousel } from '@/shared/ui/carousel';
import styles from './FilmCatalog.module.scss';

const mockFilms: FilmCardType[] = [
  {
    id: '1',
    title: 'Спасатели Малибу',
    imgSrc: mockCover,
    type: 'Фильм',
    genre: 'Комедия, боевик',
    rating: 5.6,
  },
  {
    id: '2',
    title: 'Спасатели Малибу',
    imgSrc: mockCover,
    type: 'Фильм',
    genre: 'Комедия, боевик',
    rating: 5.6,
  },
  {
    id: '3',
    title: 'Спасатели Малибу',
    imgSrc: mockCover,
    type: 'Фильм',
    genre: 'Комедия, боевик',
    rating: 5.6,
  },
  {
    id: '4',
    title: 'Спасатели Малибу',
    imgSrc: mockCover,
    type: 'Фильм',
    genre: 'Комедия, боевик',
    rating: 5.6,
  },
  {
    id: '5',
    title: 'Спасатели Малибу',
    imgSrc: mockCover,
    type: 'Фильм',
    genre: 'Комедия, боевик',
    rating: 5.6,
  },
  {
    id: '6',
    title: 'Спасатели Малибу',
    imgSrc: mockCover,
    type: 'Фильм',
    genre: 'Комедия, боевик',
    rating: 5.6,
  },
  {
    id: '7',
    title: 'Спасатели Малибу',
    imgSrc: mockCover,
    type: 'Фильм',
    genre: 'Комедия, боевик',
    rating: 5.6,
  },
  {
    id: '8',
    title: 'Спасатели Малибу',
    imgSrc: mockCover,
    type: 'Фильм',
    genre: 'Комедия, боевик',
    rating: 5.6,
  },
  {
    id: '9',
    title: 'Спасатели Малибу',
    imgSrc: mockCover,
    type: 'Фильм',
    genre: 'Комедия, боевик',
    rating: 5.6,
  },
  {
    id: '10',
    title: 'Спасатели Малибу',
    imgSrc: mockCover,
    type: 'Фильм',
    genre: 'Комедия, боевик',
    rating: 5.6,
  },
  {
    id: '11',
    title: 'Спасатели Малибу',
    imgSrc: mockCover,
    type: 'Фильм',
    genre: 'Комедия, боевик',
    rating: 5.6,
  },
  {
    id: '12',
    title: 'Спасатели Малибу',
    imgSrc: mockCover,
    type: 'Фильм',
    genre: 'Комедия, боевик',
    rating: 5.6,
  },
];

export const FilmCatalog = () => {
  return (
    <section className={styles.catalog}>
      <h2>Каталог фильмов и сериалов</h2>

      <Carousel
        title="Комедии"
        data={mockFilms}
        renderItem={(film) => <FilmCard key={film.id} data={film} />}
      />

      <Carousel
        title="Драмы"
        data={mockFilms}
        renderItem={(film) => <FilmCard key={film.id} data={film} />}
      />

      <Carousel
        title="Фэнтези"
        data={mockFilms}
        renderItem={(film) => <FilmCard key={film.id} data={film} />}
      />
    </section>
  );
};
