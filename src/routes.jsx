import Layout from './pages/Layout';
import HomePage from './pages/HomePage';
import { CategoryPage, NoticePage, CatalogError } from './pages/CatalogPages';
import { catalog } from './services/catalog';
import { loadListing, loadDetail } from './services/storefront';
import ProductListingPage from './pages/ProductListingPage';
import ProductViewPage from './pages/ProductViewPage';
import AccountPage from './pages/AccountPage';
import OrdersPage from './pages/OrdersPage';

export const routes = [
  {
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      {
        path: 'products',
        element: <ProductListingPage />,
        errorElement: <CatalogError />,
        loader: loadListing,
      },
      {
        path: 'product/:id',
        element: <ProductViewPage />,
        errorElement: <CatalogError />,
        loader: loadDetail,
      },
      {
        path: 'categories',
        element: <CategoryPage />,
        errorElement: <CatalogError />,
        loader: ({ request }) => catalog.categories.search({ limit: -1 }, request.signal),
      },
      { path: 'login', element: <AccountPage key="login" /> },
      { path: 'register', element: <AccountPage key="register" register /> },
      { path: 'orders', element: <OrdersPage /> },
      { path: '*', element: <NoticePage /> },
    ],
  },
];
