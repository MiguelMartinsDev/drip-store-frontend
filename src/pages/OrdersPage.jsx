import { Link } from 'react-router-dom';
import cart from '../assets/mini-cart.svg';
export default function OrdersPage() {
  return (
    <div className="wrap page orders">
      <span className="eyebrow">Minha conta</span>
      <h1>Meus Pedidos</h1>
      <section className="empty-orders">
        <img width="44" height="44" src={cart} alt="" />
        <h2>Nenhum pedido para exibir</h2>
        <p>Explore o catálogo para conhecer os produtos disponíveis.</p>
        <Link className="button primary" to="/products">
          Explorar produtos
        </Link>
      </section>
    </div>
  );
}
