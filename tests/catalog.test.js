import { it, expect, vi, afterEach } from 'vitest';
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
