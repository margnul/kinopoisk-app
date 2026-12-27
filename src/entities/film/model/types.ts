export type FilmPromoType = {
  id: string;
  title: string;
  imgSrc: string;
  tag: string;
  date: string;
};

export type FilmCardType = {
  id: string;
  title: string;
  imgSrc: string;
  type: string;
  rating: number | null;
  genre: string;
};
