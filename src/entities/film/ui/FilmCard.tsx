import style from './FilmCard.module.scss';
import type { FilmCardType } from '../model/types';

export interface FilmCardProps {
  data: FilmCardType;
}

export const FilmCard = (props: FilmCardProps) => {
  const { imgSrc, rating, type, genre, title } = props.data;

  return (
    <div className={style.wrapper}>
      <div className={style.img_wrapper}>
        <img src={imgSrc} alt={title} />
      </div>
      <div className={style.text_wrapper}>
        <div className={style.text_about}>
          <span className={style.rating}>{rating}</span>
          <span>{type}</span>
          <span>{genre}</span>
        </div>
        <div className={style.title}>{title}</div>
      </div>
    </div>
  );
};
