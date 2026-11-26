import { Outlet, ScrollRestoration, useNavigation } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

function PageContent() {
  const { state } = useNavigation();
  return (
    <>
      {state === 'loading' && (
        <p className="wrap page" role="status">
          Carregando…
        </p>
      )}
      <Outlet />
      <ScrollRestoration />
    </>
  );
}

export default function Layout({ children }) {
  return (
    <>
      <a className="skip" href="#conteudo">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo" tabIndex="-1">
        {children ?? <PageContent />}
      </main>
      <Footer />
    </>
  );
}
