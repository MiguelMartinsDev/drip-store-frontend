import { Link, useLoaderData } from 'react-router-dom';
import ProductDetails from '../components/ProductDetails';
import ProductListing from '../components/ProductListing';
import Section from '../components/Section';
import { toCard } from '../services/catalog';

export default function ProductViewPage() {
  const { product: p, related, categories = [] } = useLoaderData();
  return (
    <div className="wrap detail-page" key={p.id}>
      <nav className="crumbs" aria-label="Caminho">
        <Link to="/">Home</Link>
        <span>/</span>
        <Link to="/products">Produtos</Link>
        <span>/</span>
        {p.name}
      </nav>
      <ProductDetails product={p} />
      <Section title="Produtos recomendados" link={{ text: 'Ver todos', href: '/products' }}>
        {related.length ? (
          <ProductListing products={related.map((item) => toCard(item, categories))} />
        ) : (
          <p>Nenhum produto relacionado disponível.</p>
        )}
      </Section>
    </div>
  );
}
