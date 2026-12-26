import styles from './Carousel.module.scss';
import clsx from 'clsx';
import { ArrowLeft, ArrowRight } from '@/shared/assets';
import { useCarousel } from './useCarousel';
import type { CSSProperties, ReactNode } from 'react';

export interface CarouselProps<T> {
  title?: string;
  data: T[];
  renderItem: (item: T) => ReactNode;
}

export function Carousel<T>({ title, data, renderItem }: CarouselProps<T>) {
  const {
    wrapperRef,
    visibleCount,
    canScrollLeft,
    canScrollRight,
    scrollLeft,
    scrollRight,
  } = useCarousel(data.length);

  return (
    <div className={styles.carousel}>
      {title && <h4 className={styles.title}>{title}</h4>}

      <button
        type="button"
        onClick={scrollLeft}
        disabled={!canScrollLeft}
        className={clsx(
          styles.left_arrow,
          styles.arrow,
          !canScrollLeft && styles.arrow_disabled,
        )}
      >
        <ArrowLeft />
      </button>

      <div
        className={styles.wrapper}
        ref={wrapperRef}
        style={{ '--visible-count': visibleCount } as CSSProperties}
      >
        {data.map((el) => renderItem(el))}
      </div>

      <button
        type="button"
        onClick={scrollRight}
        disabled={!canScrollRight}
        className={clsx(
          styles.right_arrow,
          styles.arrow,
          !canScrollRight && styles.arrow_disabled,
        )}
      >
        <ArrowRight />
      </button>
    </div>
  );
}
