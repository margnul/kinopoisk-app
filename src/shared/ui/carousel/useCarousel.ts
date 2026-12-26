import { useEffect, useRef, useState } from 'react';

const TRACK_GAP = 20;

const getVisibleCount = (width: number) => {
  if (width < 768) return 2;
  if (width < 1024) return 3;
  return 4;
};

const getStep = (wrapper: HTMLDivElement, count: number) =>
  (wrapper.clientWidth + TRACK_GAP) / count;

export const useCarousel = (itemsCount: number) => {
  const [visibleCount, setVisibleCount] = useState(() =>
    getVisibleCount(window.innerWidth),
  );
  const [currentElement, setCurrentElement] = useState(0);
  const currentElementRef = useRef(0);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const maxElement = Math.max(0, itemsCount - visibleCount);
  const safeElement = Math.min(currentElement, maxElement);

  useEffect(() => {
    const handleResize = () => {
      const nextVisibleCount = getVisibleCount(window.innerWidth);
      setVisibleCount(nextVisibleCount);

      const nextMaxElement = Math.max(0, itemsCount - nextVisibleCount);
      const clampedElement = Math.min(
        currentElementRef.current,
        nextMaxElement,
      );

      if (clampedElement !== currentElementRef.current) {
        currentElementRef.current = clampedElement;
        setCurrentElement(clampedElement);
      }

      const wrapper = wrapperRef.current;
      if (!wrapper) return;

      wrapper.scrollTo({
        left: getStep(wrapper, nextVisibleCount) * clampedElement,
        behavior: 'instant',
      });
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [itemsCount]);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const clampedElement = Math.min(currentElementRef.current, maxElement);
    currentElementRef.current = clampedElement;

    wrapper.scrollTo({
      left: getStep(wrapper, visibleCount) * clampedElement,
      behavior: 'instant',
    });
  }, [visibleCount, maxElement]);

  const scrollBy = (direction: -1 | 1) => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const nextElement = Math.min(
      Math.max(safeElement + direction * visibleCount, 0),
      maxElement,
    );

    if (nextElement === safeElement) return;

    currentElementRef.current = nextElement;
    setCurrentElement(nextElement);

    wrapper.scrollTo({
      left: getStep(wrapper, visibleCount) * nextElement,
      behavior: 'smooth',
    });
  };

  return {
    wrapperRef,
    visibleCount,
    canScrollLeft: safeElement > 0,
    canScrollRight: safeElement < maxElement,
    scrollLeft: () => scrollBy(-1),
    scrollRight: () => scrollBy(1),
  };
};
