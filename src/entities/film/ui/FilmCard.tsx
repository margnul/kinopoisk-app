import styles from './FilmCard.module.scss';
import type { FilmCardType } from '../model/types';
import { useState } from 'react';

export interface FilmCardProps {
  data: FilmCardType;
}

export const FilmCard = (props: FilmCardProps) => {
  const { imgSrc, rating, type, genre, title } = props.data;

  const [isImgErrorLoading, setIsImgErrorLoading] = useState(false);

  return (
    <div className={styles.wrapper}>
      <div className={styles.img_wrapper}>
        {imgSrc !== '' && !isImgErrorLoading ? (
          <img
            onError={() => {
              setIsImgErrorLoading(true);
            }}
            src={imgSrc}
            alt={title}
          />
        ) : (
          <span className={styles.error_span}>Ошибка загрузки изображения</span>
        )}
      </div>
      <div className={styles.text_wrapper}>
        <div className={styles.text_about}>
          {rating !== null && <span className={styles.rating}>{rating}</span>}
          <span>{type}</span>
          {genre && <span>{genre}</span>}
        </div>
        <div className={styles.title}>{title}</div>
      </div>
    </div>
  );
};
