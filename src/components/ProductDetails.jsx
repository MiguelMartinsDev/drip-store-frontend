import Gallery from './Gallery';
import BuyBox from './BuyBox';
import ProductOptions from './ProductOptions';
import { catalog, reviewProps } from '../services/catalog';

// Composição do detalhe: galeria ao lado da caixa de compra, com as opções como filhas.
export default function ProductDetails({ product: p }) {
  return (
    <div className="detail-layout">
      <Gallery
        width={700}
        height={570}
        radius="4px"
        showThumbs
        images={p.images.map(({ content }, i) => ({
          src: catalog.imageUrl(content),
          alt: `${p.name} — imagem ${i + 1}`,
        }))}
      />
      <BuyBox
        heading="h1"
        name={p.name}
        reference={p.id}
        price={p.price}
        priceDiscount={p.price_with_discount}
        description={p.description}
        {...reviewProps(p)}
      >
        {p.options.map((o) => (
          <ProductOptions key={o.id} {...o} options={o.values} radius={`${o.radius}px`} />
        ))}
        <small>{p.stock > 0 ? `${p.stock} em estoque` : 'Sem estoque'}</small>
      </BuyBox>
    </div>
  );
}
