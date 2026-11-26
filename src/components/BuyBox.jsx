import star from '../assets/star-icon.svg';
import Price from './Price';
export default function BuyBox({
  name,
  reference,
  stars,
  rating,
  reviewLabel,
  price,
  priceDiscount,
  description,
  children,
  onBuy,
  heading: Heading = 'h2',
}) {
  return (
    <section className="buy-box">
      <Heading>{name}</Heading>
      {reference != null && <small>Ref.: {reference}</small>}
      {(stars != null || rating != null) && (
        <p className="reviews">
          {stars != null && (
            <span aria-label={`${stars} estrelas`}>
              {stars} <img src={star} alt="" />
            </span>
          )}{' '}
          {rating != null && `(${rating} avaliações)`}
          {reviewLabel && <small>{reviewLabel}</small>}
        </p>
      )}
      <Price price={price} priceDiscount={priceDiscount} />
      {description && (
        <div>
          <h2 className="description-title">Descrição do produto</h2>
          <p>{description}</p>
        </div>
      )}
      {children}
      <button
        type="button"
        className="button buy"
        disabled={!onBuy}
        title={!onBuy ? 'Compra indisponível nesta versão' : undefined}
        onClick={onBuy}
      >
        Comprar
      </button>
    </section>
  );
}
