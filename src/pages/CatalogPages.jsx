import {
  Link,
  useLoaderData,
  isRouteErrorResponse,
  useRouteError,
  useRevalidator,
} from 'react-router-dom';
export function CategoryPage() {
  const { data } = useLoaderData();
  return (
    <div className="wrap page directory">
      <span className="eyebrow">Explore a loja</span>
      <h1>Categorias</h1>
      <p>Selecione uma categoria para ver os produtos disponíveis.</p>
      {data.length ? (
        <ul className="category-grid">
          {data.map((c, i) => (
            <li key={c.id}>
              <Link className="category-card" to={`/products?category=${c.id}`}>
                <span aria-hidden="true" className="category-number">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <strong>{c.name}</strong>
                <span>
                  Explorar produtos <span aria-hidden="true">→</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p role="status">Nenhuma categoria encontrada.</p>
      )}
    </div>
  );
}
export function NoticePage({
  title = 'Página não encontrada',
  message = 'Este endereço não está disponível.',
}) {
  return (
    <div className="wrap page">
      <h1>{title}</h1>
      <p>{message}</p>
      <Link to="/">Voltar ao início</Link>
    </div>
  );
}
export function CatalogError() {
  const error = useRouteError();
  const { revalidate, state } = useRevalidator();
  if (
    (isRouteErrorResponse(error) ? error.status : (error?.response?.status ?? error?.status)) ===
    404
  )
    return (
      <NoticePage
        title="Item não encontrado"
        message="Este item não está disponível no catálogo."
      />
    );
  return (
    <div className="wrap page">
      <h1>Catálogo indisponível</h1>
      <p role="alert">Não foi possível carregar os dados.</p>
      <button className="button primary" disabled={state === 'loading'} onClick={revalidate}>
        Tentar novamente
      </button>
    </div>
  );
}
