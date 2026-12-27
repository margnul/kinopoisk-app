import { SelectionCard, type SelectionCardType } from '@/entities/selection';
import { Carousel } from '@/shared/ui/carousel';
import styles from './Selections.module.scss';
import SelectionCover1 from '@/shared/assets/images/selection-covers/selectionCover1.png';
import SelectionCover2 from '@/shared/assets/images/selection-covers/selectionCover2.png';
import SelectionCover3 from '@/shared/assets/images/selection-covers/selectionCover3.png';
import SelectionCover4 from '@/shared/assets/images/selection-covers/selectionCover4.png';

const mockSelections: SelectionCardType[] = [
  {
    id: '1',
    imgSrc: SelectionCover1,
    title: 'Любителям комиксов',
  },
  {
    id: '2',
    imgSrc: SelectionCover2,
    title: 'Классика фэнтези',
  },
  {
    id: '3',
    imgSrc: SelectionCover3,
    title: 'Японские мультфильмы',
  },
  {
    id: '4',
    imgSrc: SelectionCover4,
    title: 'Сатирические мультсериалы',
  },
];

export const Selections = () => {
  return (
    <section className={styles.catalog}>
      <h2>Тематические подборки</h2>

      <Carousel
        data={mockSelections}
        renderItem={(selection) => (
          <SelectionCard key={selection.id} data={selection} />
        )}
      />
    </section>
  );
};
