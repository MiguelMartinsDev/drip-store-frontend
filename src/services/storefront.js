import { redirect } from 'react-router-dom';
import { catalog } from './catalog';

export const priceRanges = [
  { text: 'Todos os preços', value: '' },
  { text: 'Até R$ 200', value: '0-200' },
  { text: 'R$ 200,01 a R$ 300', value: '200.01-300' },
  { text: 'Acima de R$ 300', value: '300.01-99999999.99' },
];
export const pageSize = 9;
const sellingPrice = (p) => p.price_with_discount ?? p.price;

export async function loadListing({ request }) {
  const url = new URL(request.url),
    q = url.searchParams;
  const ids = [...new Set(q.getAll('category').filter((id) => /^[1-9]\d*$/.test(id)))];
  const range = priceRanges.find((r) => r.value === q.get('range'))?.value;
  const sort = ['asc', 'desc'].includes(q.get('sort')) ? q.get('sort') : '';
  const page = Math.max(1, Number.isSafeInteger(Number(q.get('page'))) ? Number(q.get('page')) : 1);
  const params = {
    match: q.get('filter')?.trim() || undefined,
    category_ids: ids.join(',') || undefined,
    'price-range': range || undefined,
  };
  const [result, categories] = await Promise.all([
    catalog.products.search(
      { ...params, limit: sort ? -1 : pageSize, page: sort ? 1 : page },
      request.signal
    ),
    catalog.categories.search({ limit: -1 }, request.signal),
  ]);
  const pages = Math.max(1, Math.ceil(result.total / pageSize));
  if (page > pages) {
    q.set('page', String(pages));
    return redirect(`${url.pathname}?${q}`);
  }
  const data = sort
    ? [...result.data]
        .sort(
          (a, b) => (sort === 'asc' ? 1 : -1) * (sellingPrice(a) - sellingPrice(b)) || a.id - b.id
        )
        .slice((page - 1) * pageSize, page * pageSize)
    : result.data;
  return {
    data,
    total: result.total,
    categories: categories.data,
    page,
    pages,
    term: params.match,
  };
}

export async function loadDetail({ params, request }) {
  if (!/^[1-9]\d*$/.test(params.id)) throw new Response(null, { status: 404 });
  const [product, categoryPage] = await Promise.all([
    catalog.products.get(params.id, request.signal),
    catalog.categories.search({ limit: -1 }, request.signal).catch(() => ({ data: [] })),
  ]);
  const related = product.category_ids.length
    ? (
        await catalog.products.search(
          { category_ids: product.category_ids.join(','), limit: 5 },
          request.signal
        )
      ).data
        .filter((item) => item.id !== product.id)
        .slice(0, 4)
    : [];
  return { product, related, categories: categoryPage.data };
}
