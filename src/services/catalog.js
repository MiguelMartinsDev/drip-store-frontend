import axios from 'axios';

function apiResource(client, path) {
  return {
    async search(params = {}, signal) {
      const { data } = await client.get(`${path}/search`, { params, signal });
      if (!Array.isArray(data?.data)) throw new Error('Resposta de catálogo inválida.');
      return data;
    },
    async get(id, signal) {
      const { data } = await client.get(`${path}/${encodeURIComponent(id)}`, { signal });
      if (data?.id == null) throw new Error('Resposta de detalhe inválida.');
      return data;
    },
  };
}
export function createCatalog(mode = 'mock', baseURL = 'http://localhost:3000') {
  if (mode === 'mock') {
    const local = (key) => ({
      search: async (...args) => (await import('./mock')).mock[key].search(...args),
      get: async (...args) => (await import('./mock')).mock[key].get(...args),
    });
    return {
      mode,
      products: local('products'),
      categories: local('categories'),
      imageUrl: (src) => src,
    };
  }
  if (mode !== 'api') throw new Error('VITE_DATA_MODE deve ser api ou mock.');
  const client = axios.create({ baseURL, timeout: 10000 });
  return {
    mode,
    products: apiResource(client, '/v1/product'),
    categories: apiResource(client, '/v1/category'),
    imageUrl: (src) =>
      src ? new URL(src, new URL(baseURL, window.location.origin)).href : undefined,
  };
}
export const catalog = createCatalog(
  import.meta.env.VITE_DATA_MODE || 'mock',
  import.meta.env.VITE_API_URL || 'http://localhost:3000'
);
export function reviewProps(product, mode = catalog.mode) {
  if (mode !== 'mock' || !product.demoReview) return {};
  const { stars, rating } = product.demoReview;
  return { stars, rating, reviewLabel: 'Avaliações fictícias' };
}
export function toCard(product, categories = []) {
  const category = categories.find((c) => product.category_ids?.includes(c.id))?.name;
  return {
    id: product.id,
    name: product.name,
    category,
    image: catalog.imageUrl(product.images?.[0]?.content),
    price: product.price,
    priceDiscount: product.price_with_discount,
  };
}
