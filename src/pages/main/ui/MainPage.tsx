import { FilmCatalog } from '@/widgets/film-catalog';
import { Premieres } from '@/widgets/premieres';
import { Selections } from '@/widgets/selections';

export const MainPage = () => {
  return (
    <>
      <Premieres />

      <FilmCatalog />

      <Selections />
    </>
  );
};
