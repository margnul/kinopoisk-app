import coverTemplate1 from '@/shared/assets/images/film-covers/coverTemplate1.png';
import coverTemplate2 from '@/shared/assets/images/film-covers/coverTemplate2.png';
import coverTemplate3 from '@/shared/assets/images/film-covers/coverTemplate3.png';
import { FilmPromo, type FilmPromoType } from '@/entities/film-promo';
import styles from './Premieres.module.scss';
import { ActionButton } from '@/shared/ui/action-button';

const mockFilms: FilmPromoType[] = [
  {
    id: '1',
    title: 'Бесстыжие. 11 сезон. Финал',
    tag: 'Премьера',
    date: '12 декабря',
    imgSrc: coverTemplate1,
  },
  {
    id: '2',
    title: 'Дом в лесу. 1 сезон',
    tag: 'Премьера',
    date: '12 декабря',
    imgSrc: coverTemplate2,
  },
  {
    id: '3',
    title: 'Мегамозг. Мультфильм',
    tag: 'Премьера',
    date: '12 декабря',
    imgSrc: coverTemplate3,
  },
];

const Premieres = () => {
  return (
    <div className={styles.film_promo_wrapper}>
      <div className={styles.text_block}>
        <h2>Самые сочные премьеры кино — y вас дома</h2>
        <p>
          Ежедневно пополняемая библиотека с лучшими фильмами и сериалами — в
          дубляже и оригинале. Целый месяц бесплатно!
        </p>
        <ActionButton variant="filled" isTextContent>
          Смотреть бесплатно
        </ActionButton>
      </div>
      <div className={styles.container}>
        {mockFilms.map((el, index) => (
          <FilmPromo key={el.id} filmData={el} isGreen={index === 1} />
        ))}
      </div>
    </div>
  );
};

export { Premieres };
