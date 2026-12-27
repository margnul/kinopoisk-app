import styles from './FilmPromo.module.scss';
import type { FilmPromoType } from '../model/types';
import clsx from 'clsx';
import { useState } from 'react';

export interface FilmPromoProps {
  isGreen?: boolean;
  filmData: FilmPromoType;
}

const FilmPromo = (props: FilmPromoProps) => {
  const { isGreen, filmData } = props;
  const { imgSrc, title, tag, date } = filmData;

  const [isImgErrorLoading, setIsImgErrorLoading] = useState(false);

  return (
    <div className={styles.container}>
      <div className={styles.cover_container}>
        {imgSrc !== '' && !isImgErrorLoading ? (
          <img
            onError={() => setIsImgErrorLoading(true)}
            className={styles.image}
            src={imgSrc}
            alt={title}
          />
        ) : (
          <span className={styles.error_span}>Ошибка загрузки изображения</span>
        )}
      </div>
      <span className={styles.title}>{title}</span>
      <div className={clsx(styles.tags, isGreen && styles.tags__green)}>
        <span className={clsx(styles.tag, isGreen && styles.tag__green)}>
          {' '}
          {tag}
        </span>
        <span className={styles.dateTag}>{date}</span>
      </div>
    </div>
  );
};

export { FilmPromo };
