import { useState } from 'react';
import { Link, NavLink, useMatch, useNavigate, useSearchParams } from 'react-router-dom';
import Logo from './Logo';
import cart from '../assets/mini-cart.svg';

const links = [
  ['/', 'Home'],
  ['/products', 'Produtos'],
  ['/categories', 'Categorias'],
  ['/orders', 'Meus Pedidos'],
];
export default function Header() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const onDetail = useMatch('/product/:id');
  const [menu, setMenu] = useState(false);
  function search(event) {
    event.preventDefault();
    const term = new FormData(event.currentTarget).get('filter').trim();
    navigate(term ? `/products?${new URLSearchParams({ filter: term })}` : '/products');
    setMenu(false);
  }
  return (
    <header className="header">
      <div className="wrap">
        <div className="header-row">
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={menu}
            aria-controls="main-nav"
            onClick={() => setMenu(!menu)}
          >
            Menu
          </button>
          <Link to="/" aria-label="Digital Store — página inicial">
            <Logo />
          </Link>
          <form role="search" className="search" onSubmit={search}>
            <input
              type="search"
              name="filter"
              key={params.get('filter') || ''}
              defaultValue={params.get('filter') || ''}
              aria-label="Pesquisar produtos"
              placeholder="Pesquisar produto..."
            />
            <button aria-label="Buscar" type="submit">
              <span aria-hidden="true" className="magnifier" />
            </button>
          </form>
          <div className="account">
            <Link to="/register">Cadastre-se</Link>
            <Link className="button primary sign-in" to="/login">
              Entrar
            </Link>
          </div>
          <img width="32" height="32" src={cart} alt="Carrinho de compras" />
        </div>
        <nav id="main-nav" aria-label="Principal" className={menu ? 'main-nav open' : 'main-nav'}>
          {links.map(([to, label]) => (
            <NavLink
              end
              key={to}
              to={to}
              className={({ isActive }) =>
                isActive || (to === '/products' && onDetail) ? 'active' : undefined
              }
              onClick={() => setMenu(false)}
            >
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
