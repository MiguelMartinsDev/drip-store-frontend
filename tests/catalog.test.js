import { it, expect, vi, afterEach, describe } from 'vitest';
import axios from 'axios';
import { createCatalog } from '../src/services/catalog';
afterEach(() => vi.restoreAllMocks());

it('mock filtra antes de paginar e usa o contrato de detalhe dos dois recursos', async () => {
  const { products, categories } = createCatalog('mock');
  const all = await products.search({ match: 'corrida', limit: -1, page: 3 });
  expect(all).toMatchObject({ total: 1, limit: -1, page: 1 });
  expect(all.data[0]).toEqual(await products.get(all.data[0].id));
  expect(all.data[0].images[0]).toHaveProperty('content');
  expect(all.data[0].options[0].values).toContain('40');
  expect(await products.search({ match: 'corrida', limit: 1, page: 2 })).toEqual({
    total: 1,
    data: [],
    limit: 1,
    page: 2,
  });
  const result = await categories.search({ use_in_menu: true });
  expect(result.data[0]).toEqual(await categories.get(result.data[0].id));
  await expect(products.get('999')).rejects.toMatchObject({ status: 404 });
  await expect(products.get('abc')).rejects.toMatchObject({ status: 400 });
  await expect(products.search({ limit: 0 })).rejects.toMatchObject({ status: 400 });
});
it('rejeita modo desconhecido', () =>
  expect(() => createCatalog('offline')).toThrow('VITE_DATA_MODE'));
it('usa modo mock por padrão quando VITE_DATA_MODE não está definido', () => {
  const c = createCatalog();
  expect(c.mode).toBe('mock');
  expect(c.products).toBeDefined();
  expect(c.categories).toBeDefined();
  expect(typeof c.imageUrl).toBe('function');
});
it('usa modo api somente quando configurado explicitamente', () => {
  const c = createCatalog('api', 'http://localhost:3000');
  expect(c.mode).toBe('api');
});

describe('pesquisa de produtos no modo mock', () => {
  const products = createCatalog('mock').products;

  it('encontra "tenis" ignorando acento', async () => {
    const result = await products.search({ match: 'tenis', limit: -1 });
    expect(result.total).toBeGreaterThan(0);
    expect(result.data.some((p) => p.name.toLowerCase().includes('tênis'))).toBe(true);
  });

  it('encontra "tênis" com acento', async () => {
    const result = await products.search({ match: 'tênis', limit: -1 });
    expect(result.total).toBeGreaterThan(0);
  });

  it('encontra "TENIS" ignorando maiúsculas', async () => {
    const result = await products.search({ match: 'TENIS', limit: -1 });
    expect(result.total).toBeGreaterThan(0);
  });

  it('encontra "TÊNIS" ignorando acento e maiúsculas', async () => {
    const result = await products.search({ match: 'TÊNIS', limit: -1 });
    expect(result.total).toBeGreaterThan(0);
  });

  it('encontra pesquisa parcial', async () => {
    const result = await products.search({ match: 'ten', limit: -1 });
    expect(result.total).toBeGreaterThan(0);
    expect(result.data.some((p) => normalizeName(p.name).includes('ten'))).toBe(true);
  });

  it('retorna todos os produtos quando pesquisa está vazia', async () => {
    const result = await products.search({ match: '', limit: -1 });
    expect(result.total).toBe(13);
    expect(result.data).toHaveLength(13);
  });

  it('retorna zero produtos para termo inexistente', async () => {
    const result = await products.search({ match: 'xyzzy-nonexistent', limit: -1 });
    expect(result.total).toBe(0);
    expect(result.data).toHaveLength(0);
  });

  it('combina pesquisa com filtro de categoria', async () => {
    const result = await products.search({
      match: 'tenis',
      category_ids: '1',
      limit: -1,
    });
    expect(result.total).toBeGreaterThan(0);
    expect(result.data.every((p) => p.category_ids.includes(1))).toBe(true);
  });
});

function normalizeName(name) {
  return String(name ?? '')
    .toLocaleLowerCase('pt-BR')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}
it('API usa URL e endpoints configurados, resolve mídia e propaga falha sem trocar de fonte', async () => {
  const get = vi
    .fn()
    .mockResolvedValueOnce({ data: { data: [], total: 0, limit: 12, page: 1 } })
    .mockRejectedValueOnce(new Error('Network Error'));
  const create = vi.spyOn(axios, 'create').mockReturnValue({ get });
  const api = createCatalog('api', 'http://localhost:3001');
  expect(create).toHaveBeenCalledWith(
    expect.objectContaining({ baseURL: 'http://localhost:3001' })
  );
  await api.products.search({ match: 'Tênis' });
  expect(get).toHaveBeenCalledWith('/v1/product/search', {
    params: { match: 'Tênis' },
    signal: undefined,
  });
  expect(api.imageUrl('/media/uploads/item.png')).toBe(
    'http://localhost:3001/media/uploads/item.png'
  );
  await expect(api.categories.get(1)).rejects.toThrow('Network Error');
  expect(get).toHaveBeenLastCalledWith('/v1/category/1', { signal: undefined });
});
