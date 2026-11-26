import { it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { routes } from '../src/routes';
import { createCatalog, reviewProps } from '../src/services/catalog';

function open(path) {
  const router = createMemoryRouter(routes, { initialEntries: [path] });
  render(<RouterProvider router={router} />);
  return router;
}
it('cada vista de estúdio no mock tem como segunda vista a fotografia do mesmo modelo', async () => {
  const { data } = await createCatalog('mock').products.search({ limit: -1 });
  for (const { images } of data) {
    const model = images[0].content.match(/\/studio\/model-(\d+)\.webp$/)[1];
    expect(images[1].content).toBe(`/catalog/produc-image-${model}.jpeg`);
  }
});
it('identifica a nota e a contagem fictícias e não repassa a fixture no modo API', async () => {
  const p = await createCatalog('mock').products.get(1);
  expect(reviewProps(p, 'api')).toEqual({});
  open('/product/1');
  expect(await screen.findByText('Avaliações fictícias')).toBeVisible();
  expect(screen.getByText(`(${p.demoReview.rating} avaliações)`)).toBeVisible();
  expect(screen.getByLabelText(`${p.demoReview.stars} estrelas`)).toBeVisible();
});
it('categoria abre somente os produtos correspondentes', async () => {
  const router = open('/categories');
  await userEvent.click(await screen.findByRole('link', { name: /Esporte.*Explorar produtos/ }));
  expect(await screen.findByText('6 produtos encontrados')).toBeVisible();
  expect(router.state.location.search).toBe('?category=2');
});
it('cadastro sinaliza campos, confirma senha e valida sem criar conta', async () => {
  const user = userEvent.setup(),
    router = open('/register');
  const send = screen.getByRole('button', { name: 'Validar dados de cadastro' });
  await user.click(send);
  expect(screen.getByLabelText('Nome', { exact: true })).toHaveFocus();
  for (const [label, text] of [
    ['Nome', 'Ana'],
    ['Sobrenome', 'Silva'],
    ['E-mail', 'ana@example.test'],
    ['Senha', 'amostra1'],
    ['Confirmar senha', 'errada1'],
  ]) {
    await user.type(screen.getByLabelText(label, { exact: true }), text);
  }
  await user.click(send);
  expect(screen.getByText('As senhas devem ser iguais.')).toBeVisible();
  const confirm = screen.getByLabelText('Confirmar senha');
  await user.clear(confirm);
  await user.type(confirm, 'amostra1');
  await user.click(send);
  expect(screen.getByRole('status')).toHaveTextContent('Nenhuma conta foi criada');
  expect(screen.getByLabelText('Senha', { exact: true })).toHaveValue('');
  expect(router.state.location.search).toBe('');
});
it('login rejeita e-mail inválido e não inicia sessão para dados válidos', async () => {
  const user = userEvent.setup();
  open('/login');
  const email = screen.getByLabelText('E-mail');
  await user.type(email, 'invalido');
  await user.type(screen.getByLabelText('Senha'), 'exemplo');
  await user.click(screen.getByRole('button', { name: 'Validar dados de acesso' }));
  expect(email).toHaveAccessibleDescription('Informe um e-mail válido.');
  await user.clear(email);
  await user.type(email, 'ana@example.test');
  await user.click(screen.getByRole('button', { name: 'Validar dados de acesso' }));
  expect(screen.getByRole('status')).toHaveTextContent('Nenhuma sessão foi iniciada.');
});
it('pedidos exibe estado vazio com retorno para o catálogo', () => {
  open('/orders');
  expect(screen.getByRole('heading', { name: 'Nenhum pedido para exibir' })).toBeVisible();
  expect(screen.getByRole('link', { name: 'Explorar produtos' })).toHaveAttribute(
    'href',
    '/products'
  );
});
it('valida também o limite em bytes de uma senha com caracteres multibyte', async () => {
  const user = userEvent.setup();
  open('/login');
  await user.type(screen.getByLabelText('E-mail'), 'ana@example.test');
  const password = screen.getByLabelText('Senha');
  await user.type(password, 'á'.repeat(37));
  await user.click(screen.getByRole('button', { name: 'Validar dados de acesso' }));
  expect(password).toHaveAccessibleDescription(/72 bytes/);
  expect(password).toHaveFocus();
});
