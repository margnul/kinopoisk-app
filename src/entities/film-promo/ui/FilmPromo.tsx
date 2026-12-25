import styles from './FilmPromo.module.scss';
import type { FilmPromoType } from '../model/types';
import clsx from 'clsx';

export interface FilmPromoProps {
  isGreen?: boolean;
  filmData: FilmPromoType;
}

const FilmPromo = (props: FilmPromoProps) => {
  const { isGreen, filmData } = props;

  return (
    <div className={styles.container}>
      <div className={styles.cover_container}>
        <img
          className={styles.image}
          src={filmData.imgSrc}
          alt={filmData.title}
        />
      </div>
      <span className={styles.title}>{filmData.title}</span>
      <div className={clsx(styles.tags, isGreen && styles.tags__green)}>
        <span className={clsx(styles.tag, isGreen && styles.tag__green)}>
          {' '}
          {filmData.tag}
        </span>
        <span className={styles.dateTag}>{filmData.date}</span>
      </div>
    </div>
  );
};

export { FilmPromo };
