import { it, expect, vi, afterEach } from 'vitest';
import { render, screen, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { routes } from '../src/routes';
import { catalog } from '../src/services/catalog';
afterEach(() => vi.restoreAllMocks());
function open(path) {
  const router = createMemoryRouter(routes, { initialEntries: [path] });
  render(<RouterProvider router={router} />);
  return router;
}
it('busca pelo Enter, preserva caracteres especiais e informa carregamento e resultado vazio', async () => {
  let resolve;
  const search = vi.spyOn(catalog.products, 'search').mockImplementation(
    () =>
      new Promise((done) => {
        resolve = done;
      })
  );
  const user = userEvent.setup(),
    router = open('/');
  await user.type(screen.getByRole('searchbox'), 'Tênis & meia{Enter}');
  expect(await screen.findByText('Carregando…')).toBeVisible();
  expect(search).toHaveBeenCalledWith(
    expect.objectContaining({ match: 'Tênis & meia' }),
    expect.anything()
  );
  await act(() => resolve({ data: [], total: 0, limit: -1, page: 1 }));
  expect(await screen.findByText('Nenhum produto encontrado.')).toBeVisible();
  expect(router.state.location.pathname).toBe('/products');
  expect(new URLSearchParams(router.state.location.search).get('filter')).toBe('Tênis & meia');
  expect(
    screen.getByRole('navigation', { name: 'Principal' }).querySelector('[aria-current="page"]')
  ).toHaveTextContent('Produtos');
});
it('exibe erro da API e permite tentar novamente', async () => {
  const search = vi
    .spyOn(catalog.products, 'search')
    .mockRejectedValueOnce(new Error('indisponível'))
    .mockResolvedValue({ data: [], total: 0 });
  open('/products');
  expect(await screen.findByRole('alert')).toHaveTextContent('Não foi possível carregar');
  await userEvent.click(screen.getByRole('button', { name: 'Tentar novamente' }));
  expect(await screen.findByText('Nenhum produto encontrado.')).toBeVisible();
  expect(search).toHaveBeenCalledTimes(2);
});
it('rota inexistente mantém o layout e oferece retorno', () => {
  open('/nao-existe');
  expect(screen.getByRole('heading', { name: 'Página não encontrada' })).toBeVisible();
  expect(screen.getByRole('link', { name: 'Voltar ao início' })).toHaveAttribute('href', '/');
  expect(screen.getByRole('contentinfo')).toBeInTheDocument();
});
