import { Link } from 'react-router-dom';
import Logo from './Logo';
import facebook from '../assets/facebook.svg';
import instagram from '../assets/instagram.svg';
import twitter from '../assets/twitter.svg';

function Information({ title, informations }) {
  return (
    <section>
      <h2>{title}</h2>
      <ul>
        {informations.map(({ text, link }) => (
          <li key={link}>
            <Link to={link}>{text}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Logo variant="footer" />
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
              incididunt ut labore et dolore.
            </p>
            <div className="social">
              {[
                ['Facebook', facebook, 'https://www.facebook.com/'],
                ['Instagram', instagram, 'https://www.instagram.com/'],
                ['Twitter', twitter, 'https://twitter.com/'],
              ].map(([label, icon, href]) => (
                <a key={label} href={href}>
                  <img src={icon} alt={label} />
                </a>
              ))}
            </div>
          </div>
          <Information
            title="Informação"
            informations={[
              { text: 'Meus Pedidos', link: '/orders' },
              { text: 'Entrar', link: '/login' },
              { text: 'Cadastre-se', link: '/register' },
            ]}
          />
          <Information
            title="Categorias"
            informations={[
              { text: 'Produtos', link: '/products' },
              { text: 'Todas as categorias', link: '/categories' },
            ]}
          />
          <section className="contact">
            <h2>Contato</h2>
            <address>
              Av. Santos Dumont, 1510 – 1º andar – Aldeota, Fortaleza – CE, 60150-161
              <br />
              <a href="tel:+558530513411">(85) 3051-3411</a>
            </address>
          </section>
        </div>
        <hr />
        <small>© {new Date().getFullYear()} Digital Store</small>
      </div>
    </footer>
  );
}
