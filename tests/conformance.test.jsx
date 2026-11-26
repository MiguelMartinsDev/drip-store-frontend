import { expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { render, screen, within } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { routes } from '../src/routes';

const readCss = (name) => readFileSync(join(process.cwd(), 'src', 'styles', name), 'utf8');
const globalCss = readCss('global.css');
const storefrontCss = readCss('storefront.css');

function open(path) {
  const router = createMemoryRouter(routes, { initialEntries: [path] });
  render(<RouterProvider router={router} />);
  return router;
}

it('home usa a galeria 1440 × 681, coleções com etiqueta/CTA e ícones de categoria', async () => {
  open('/');
  const gallery = await screen.findByLabelText('Galeria de imagens');
  expect(gallery.style.getPropertyValue('--gallery-ratio')).toBe('1440 / 681');
  await screen.findByRole('link', { name: 'Ver oferta' });
  expect(screen.getAllByRole('article')).toHaveLength(8);
  expect(screen.getAllByText('30% OFF')).toHaveLength(3);
  expect(screen.getAllByRole('link', { name: 'Comprar' })).toHaveLength(3);
  const category = screen.getByRole('link', { name: 'Calçados' });
  expect(category.querySelector('svg')).not.toBeNull();
  expect(within(screen.getAllByRole('article')[0]).getByText('Calçados')).toBeVisible();
});

it('listagem usa Section com o total e mantém o seletor de ordem na lateral', async () => {
  open('/products');
  const total = await screen.findByRole('heading', { name: '13 produtos encontrados' });
  expect(total).toBeVisible();
  const controls = screen.getByLabelText('Controles de catálogo');
  expect(within(controls).getByRole('combobox')).toBeVisible();
  expect(within(controls).getByText('Ordenar por')).toBeVisible();
  expect(within(controls).queryByRole('heading', { name: /produtos encontrados/ })).toBeNull();
  expect(screen.getAllByRole('article')[0]).toHaveTextContent('Calçados');
});

it('detalhe mantém a compra desabilitada e as opções selecionáveis por teclado', async () => {
  open('/product/1');
  await screen.findByRole('heading', { name: 'Tênis urbano', level: 1 });
  expect(screen.getByRole('button', { name: 'Comprar' })).toBeDisabled();
  expect(
    within(screen.getByRole('group', { name: 'Tamanho' })).getByLabelText('39')
  ).not.toBeChecked();
});

it('preserva as medidas tipográficas e os estados definidos no enunciado', () => {
  expect(globalCss).toMatch(/\.gallery-stage \{[^}]*aspect-ratio: var\(--gallery-ratio/s);
  expect(globalCss).toMatch(
    /\.buy-box h1,\s*\.buy-box h2 \{[^}]*font-size: var\(--text-display\)/s
  );
  expect(storefrontCss).toMatch(/\.product-card \.price \{\s*font-size: 1\.5rem;/);
  expect(storefrontCss).toMatch(
    /\.buy-box \.option\.square \{[^}]*font-size: var\(--text-title\)/s
  );
  expect(storefrontCss).toMatch(/\.buy:disabled \{\s*opacity: 1;/);
  expect(storefrontCss).not.toMatch(/#583400/);
  expect(globalCss).toMatch(
    /\.buy,\s*\.reviews span \{\s*background: var\(--color-warning\);\s*color: white;/
  );
});
