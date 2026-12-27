import { BrowserRouter, Routes, Route } from 'react-router';
import { MainPage } from '@/pages/main';
import { CatalogPage } from '@/pages/catalog';
import { FilmPage } from '@/pages/film';
import { NotFound } from '@/pages/not-found';
import RootLayout from './layouts/RootLayout';
import { APP_ROUTES } from '@/shared/config';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import './styles/index.scss';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,
      retry: 1,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path={APP_ROUTES.HOME} element={<RootLayout />}>
            <Route index element={<MainPage />} />
            <Route path={APP_ROUTES.FILM} element={<FilmPage />} />
            <Route
              path={APP_ROUTES.FILMS}
              element={<CatalogPage type="films" />}
            />
            <Route
              path={APP_ROUTES.SERIES}
              element={<CatalogPage type="series" />}
            />
            <Route
              path={APP_ROUTES.SPECIALS}
              element={<CatalogPage type="specials" />}
            />
            <Route path="/*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
