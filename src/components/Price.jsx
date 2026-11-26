const money = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
export default function Price({ price, priceDiscount }) {
  const discounted = priceDiscount != null && priceDiscount < price;
  return (
    <p className="price">
      {discounted && <del aria-label="Preço anterior">{money.format(price)}</del>}{' '}
      <strong>{money.format(discounted ? priceDiscount : price)}</strong>
    </p>
  );
}
