import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Gallery from '../components/Gallery';
import Section from '../components/Section';
import ProductListing from '../components/ProductListing';
import CategoryIcon from '../components/CategoryIcon';
import { catalog, toCard } from '../services/catalog';

const slides = [
  ['studio/model-5.webp', 'Tênis branco com detalhes laranja'],
  ['studio/model-1.webp', 'Par de tênis verde e branco'],
  ['studio/model-3.webp', 'Tênis de cano alto em tons pastel'],
  ['studio/model-4.webp', 'Par de tênis de lona'],
  ['studio/model-2.webp', 'Tênis em branco e bege'],
  ['home-slide-3.jpeg', 'Calçados de malha'],
  ['home-slide-4.jpeg', 'Calçados esportivos'],
  ['home-slide-5.jpeg', 'Calçados azuis'],
].map(([file, alt]) => ({ src: `/catalog/${file}`, alt }));
const banners = ['Novo drop Supreme', 'Coleção Adidas', 'Novo Beats Bass'];
export default function HomePage() {
  const [selection, setSelection] = useState(null),
    [failed, setFailed] = useState(false),
    [attempt, retry] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    Promise.all([
      catalog.products.search({ limit: 8 }, controller.signal),
      catalog.categories.search({ limit: -1, use_in_menu: true }, controller.signal),
    ])
      .then(([products, categories]) => {
        if (!controller.signal.aborted)
          setSelection({ products: products.data, categories: categories.data });
      })
      .catch(() => {
        if (!controller.signal.aborted) setFailed(true);
      });
    return () => controller.abort();
  }, [attempt]);
  const offer = selection?.products.find(
    (p) => p.price_with_discount != null && p.price_with_discount < p.price
  );
  return (
    <>
      <div className="campaign">
        <div className="campaign-media">
          <Gallery
            images={slides}
            width={1440}
            height={681}
            showDots
            className="campaign-gallery"
          />
        </div>
        <div className="wrap campaign-inner">
          <div className="campaign-copy">
            <span className="eyebrow">Melhores ofertas personalizadas</span>
            <h1>Queima de estoque</h1>
            <p>Explore os destaques da coleção e encontre seu próximo par.</p>
            <Link className="button primary" to="/products?sort=asc">
              Ver Ofertas
            </Link>
          </div>
        </div>
      </div>
      <div className="home-dark">
        <div className="wrap showroom">
          <Section title="Coleções em destaque" titleAlign="center">
            <div className="banners">
              {banners.map((alt, i) => (
                <div className="collection-card" key={alt}>
                  <img src={`/catalog/collection-${i + 1}.png`} alt={alt} />
                  <span className="discount-tag">30% OFF</span>
                  <Link className="collection-buy" to="/products">
                    Comprar
                  </Link>
                </div>
              ))}
            </div>
          </Section>
          {selection?.categories.length > 0 && (
            <Section title="Explore por categoria" titleAlign="center">
              <nav className="category-picks" aria-label="Explorar categorias">
                {selection.categories.map((c) => (
                  <Link key={c.id} to={`/products?category=${c.id}`}>
                    <span className="category-icon" aria-hidden="true">
                      <CategoryIcon name={c.name} />
                    </span>
                    {c.name}
                  </Link>
                ))}
              </nav>
            </Section>
          )}
          <Section title="Produtos em alta" link={{ text: 'Ver todos →', href: '/products' }}>
            {failed ? (
              <div role="alert">
                Não foi possível carregar a seleção.{' '}
                <button
                  onClick={() => {
                    setFailed(false);
                    retry((n) => n + 1);
                  }}
                >
                  Tentar novamente
                </button>
              </div>
            ) : selection ? (
              <ProductListing
                products={selection.products.map((p) => toCard(p, selection.categories))}
              />
            ) : (
              <p role="status">Carregando destaques…</p>
            )}
          </Section>
        </div>
      </div>
      {offer && (
        <section className="special">
          <div className="wrap special-inner">
            {offer.images[0] && (
              <div className="offer-photo">
                <img alt={offer.name} src={catalog.imageUrl(offer.images[0].content)} />
              </div>
            )}
            <div>
              <span className="eyebrow">Oferta especial</span>
              <h2>{offer.name}</h2>
              <p>{offer.description}</p>
              <Link className="button primary" to={`/product/${offer.id}`}>
                Ver oferta
              </Link>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
