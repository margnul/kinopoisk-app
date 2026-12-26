import { SelectionCard, type SelectionCardType } from '@/entities/selection';
import { Carousel } from '@/shared/ui/carousel';
import styles from './Selections.module.scss';
import SelectionCover from '@/shared/assets/images/selection-covers/selectionCover1.png';

const mockSelections: SelectionCardType[] = [
  {
    id: '1',
    imgSrc: SelectionCover,
    title: 'Любителям комиксов',
  },
  {
    id: '2',
    imgSrc: SelectionCover,
    title: 'Классика фэнтези',
  },
  {
    id: '3',
    imgSrc: SelectionCover,
    title: 'Классика фэнтези',
  },
  {
    id: '4',
    imgSrc: SelectionCover,
    title: 'Классика фэнтези',
  },
  {
    id: '5',
    imgSrc: SelectionCover,
    title: 'Классика фэнтези',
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
