export interface CatalogPageProps {
  type: 'films' | 'series' | 'specials';
}

const CatalogPage = (props: CatalogPageProps) => {
  const { type } = props;

  return <div>Catalog page with {type}</div>;
};

export { CatalogPage };
