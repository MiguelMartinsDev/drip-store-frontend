import { Link } from 'react-router-dom';
import Price from './Price';
export default function ProductCard({ id, image, imagem, name, category, price, priceDiscount }) {
  return (
    <article className="product-card">
      {priceDiscount != null && priceDiscount < price && (
        <span className="discount-tag">{Math.round((1 - priceDiscount / price) * 100)}% OFF</span>
      )}
      {image || imagem ? (
        <img src={image || imagem} alt="" width="292" height="321" />
      ) : (
        <span className="no-photo">Sem imagem</span>
      )}
      {category && <p className="product-category">{category}</p>}
      <h3>{id != null ? <Link to={`/product/${id}`}>{name}</Link> : name}</h3>
      <Price price={price} priceDiscount={priceDiscount} />
    </article>
  );
}
