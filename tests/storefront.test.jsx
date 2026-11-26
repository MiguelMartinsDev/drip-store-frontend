import { afterEach, expect, it, vi } from 'vitest';
import { render, screen, within } from '@testing-library/react';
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
it('carrega oito destaques, três banners e uma oferta vinculada a um detalhe', async () => {
  open('/');
  await screen.findByRole('link', { name: 'Ver oferta' });
  expect(screen.getAllByRole('article')).toHaveLength(8);
  expect(screen.getByRole('img', { name: 'Coleção Adidas' })).toBeVisible();
  expect(screen.getByRole('link', { name: 'Ver oferta' })).toHaveAttribute('href', '/product/1');
});
it('combina categoria, preço original e pesquisa; restaura a página inicial ao filtrar', async () => {
  const user = userEvent.setup(),
    router = open('/products?filter=t%C3%AAnis&page=2');
  await screen.findByText('Página 2 de 2');
  await user.click(screen.getByLabelText('Esporte'));
  await screen.findByRole('heading', { name: '6 produtos encontrados' });
  await user.click(screen.getByLabelText('Até R$ 200'));
  await screen.findByRole('heading', { name: '1 produto encontrado' });
  expect(screen.getByRole('article')).toHaveTextContent('Tênis de corrida');
  expect(router.state.location.search).not.toContain('page=');
  expect(router.state.location.search).toContain('filter=');
  await user.click(screen.getByRole('button', { name: 'Limpar filtros' }));
  await screen.findByText('13 produtos encontrados');
});
it('ordena globalmente pelo preço de venda e mantém a ordenação na paginação', async () => {
  const user = userEvent.setup();
  open('/products');
  await user.selectOptions(await screen.findByRole('combobox'), 'desc');
  await screen.findByRole('link', { name: 'Tênis retrô' });
  const cards = screen.getAllByRole('article');
  expect(cards).toHaveLength(9);
  expect(cards[0]).toHaveTextContent('Tênis de lona');
  await user.click(screen.getByRole('link', { name: 'Próxima' }));
  await screen.findByText('Página 2 de 2');
  expect(screen.getAllByRole('article')).toHaveLength(4);
  expect(screen.getAllByRole('article').at(-1)).toHaveTextContent('Tênis urbano');
});
it('detalhe permite trocar a foto, tamanho e cor e exclui o próprio produto dos recomendados', async () => {
  const user = userEvent.setup();
  open('/product/1');
  await screen.findByRole('heading', { name: 'Tênis urbano', level: 1 });
  await user.click(screen.getByRole('button', { name: 'Mostrar imagem 2' }));
  expect(screen.getByRole('button', { name: 'Próxima imagem' })).toBeDisabled();
  await user.click(within(screen.getByRole('group', { name: 'Tamanho' })).getByLabelText('40'));
  await user.click(within(screen.getByRole('group', { name: 'Cor' })).getByLabelText('#FFFFFF'));
  expect(screen.getByLabelText('40')).toBeChecked();
  expect(screen.getByLabelText('#FFFFFF')).toBeChecked();
  expect(screen.queryByRole('link', { name: 'Tênis urbano' })).not.toBeInTheDocument();
  expect(screen.getAllByRole('article')).toHaveLength(4);
});
it('trata produto ausente sem apresentar compra nem produto simulado', async () => {
  open('/product/999');
  await screen.findByRole('heading', { name: 'Item não encontrado' });
  expect(screen.queryByRole('button', { name: 'Comprar' })).not.toBeInTheDocument();
});
it('mantém a campanha visível quando a busca de destaques falha', async () => {
  vi.spyOn(catalog.products, 'search').mockRejectedValueOnce(new Error('rede'));
  open('/');
  expect(await screen.findByRole('alert')).toHaveTextContent('Não foi possível');
  expect(screen.getByRole('heading', { name: 'Queima de estoque' })).toBeVisible();
  expect(screen.queryAllByRole('article')).toHaveLength(0);
});
