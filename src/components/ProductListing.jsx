import ProductCard from './ProductCard';
export default function ProductListing({ products = [] }) {
  if (!products.length) return <p role="status">Nenhum produto encontrado.</p>;
  return (
    <ul className="product-grid">
      {products.map((product, i) => (
        <li key={product.id ?? i}>
          <ProductCard {...product} />
        </li>
      ))}
    </ul>
  );
}
