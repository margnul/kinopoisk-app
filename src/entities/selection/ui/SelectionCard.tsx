import style from './SelectionCard.module.scss';
import type { SelectionCardType } from '../model/types';

export interface SelectionCardProps {
  data: SelectionCardType;
}

export const SelectionCard = (props: SelectionCardProps) => {
  const { imgSrc, title } = props.data;
  return (
    <div className={style.wrapper}>
      <div className={style.img_wrapper}>
        <img src={imgSrc} alt={title} />
      </div>
      <div className={style.title_wrapper}>
        <h4 className={style.title}>{title}</h4>
      </div>
    </div>
  );
};
