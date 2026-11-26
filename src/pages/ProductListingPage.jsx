import { Link, useLoaderData, useSearchParams, useNavigation } from 'react-router-dom';
import { useState } from 'react';
import ProductListing from '../components/ProductListing';
import FilterGroup from '../components/FilterGroup';
import Section from '../components/Section';
import { toCard } from '../services/catalog';
import { priceRanges } from '../services/storefront';

export default function ProductListingPage() {
  const { data, total, categories, page, pages, term } = useLoaderData();
  const [expanded, setExpanded] = useState(false);
  const [current, setParams] = useSearchParams();
  const { location } = useNavigation();
  const params =
    location?.pathname === '/products' ? new URLSearchParams(location.search) : current;
  const ids = params.getAll('category'),
    range = params.get('range') || '',
    sort = params.get('sort') || '';
  function update(key, values) {
    const next = new URLSearchParams(params);
    next.delete('page');
    next.delete(key);
    values.filter(Boolean).forEach((value) => next.append(key, value));
    setParams(next, { preventScrollReset: true });
  }
  function pageLink(n) {
    const next = new URLSearchParams(params);
    next.set('page', n);
    return `?${next}`;
  }
  return (
    <div className="wrap catalog-page">
      <div className="catalog-toolbar">
        <h1>{term ? `Resultados para “${term}”` : 'Produtos'}</h1>
      </div>
      <div className="catalog-layout">
        <aside className="catalog-controls" aria-label="Controles de catálogo">
          <label className="sorting">
            Ordenar por
            <select value={sort} onChange={(e) => update('sort', [e.target.value])}>
              <option value="">Ordem do catálogo</option>
              <option value="asc">Menor preço</option>
              <option value="desc">Maior preço</option>
            </select>
          </label>
          <button
            className="filter-toggle"
            aria-expanded={expanded}
            aria-controls="filter-panel"
            onClick={() => setExpanded(!expanded)}
          >
            Filtros {ids.length + Number(!!range) > 0 && `(${ids.length + Number(!!range)})`}{' '}
            {expanded ? '−' : '+'}
          </button>
          <div id="filter-panel" className={`filter-panel ${expanded ? 'expanded' : ''}`}>
            <h2>Filtrar por</h2>
            {!!categories.length && (
              <FilterGroup
                title="Categoria"
                selected={ids}
                options={categories.map((c) => ({ text: c.name, value: String(c.id) }))}
                onChange={({ target: t }) =>
                  update(
                    'category',
                    t.checked ? [...ids, t.value] : ids.filter((v) => v !== t.value)
                  )
                }
              />
            )}
            <FilterGroup
              title="Preço original"
              inputType="radio"
              selected={[range]}
              options={priceRanges}
              onChange={(e) => update('range', [e.target.value])}
            />
            {(ids.length > 0 || range) && (
              <button
                className="text-action"
                onClick={() => {
                  const next = new URLSearchParams(params);
                  ['page', 'category', 'range'].forEach((k) => next.delete(k));
                  setParams(next, { preventScrollReset: true });
                }}
              >
                Limpar filtros
              </button>
            )}
          </div>
        </aside>
        <Section
          title={`${total} ${total === 1 ? 'produto encontrado' : 'produtos encontrados'}`}
          titleAlign="left"
        >
          <ProductListing products={data.map((product) => toCard(product, categories))} />
          {pages > 1 && (
            <nav aria-label="Paginação" className="pagination">
              {page > 1 && (
                <Link to={pageLink(page - 1)} rel="prev">
                  Anterior
                </Link>
              )}
              <span aria-current="page">
                Página {page} de {pages}
              </span>
              {page < pages && (
                <Link to={pageLink(page + 1)} rel="next">
                  Próxima
                </Link>
              )}
            </nav>
          )}
        </Section>
      </div>
    </div>
  );
}
