import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import Gallery from '../src/components/Gallery';
import FilterGroup from '../src/components/FilterGroup';
import ProductOptions from '../src/components/ProductOptions';
import BuyBox from '../src/components/BuyBox';
import ProductListing from '../src/components/ProductListing';

describe('galeria', () => {
  const images = ['Um', 'Dois', 'Três'].map((alt) => ({ src: `/${alt}.png`, alt }));
  it('permite navegar por teclado e miniaturas, sem ultrapassar as extremidades', async () => {
    const user = userEvent.setup();
    render(<Gallery images={images} showThumbs />);
    const back = screen.getByRole('button', { name: 'Imagem anterior' });
    const next = screen.getByRole('button', { name: 'Próxima imagem' });
    expect(back).toBeDisabled();
    await user.tab();
    expect(next).toHaveFocus();
    await user.keyboard('{Enter}');
    expect(screen.getByRole('img', { name: 'Dois' })).toBeVisible();
    await user.click(screen.getByRole('button', { name: 'Mostrar imagem 3' }));
    expect(next).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Mostrar imagem 3' })).toHaveAttribute(
      'aria-pressed',
      'true'
    );
    await user.click(back);
    expect(screen.getByRole('status')).toHaveTextContent('Imagem 2 de 3');
  });
  it('omite miniaturas por padrão e trata a galeria vazia', () => {
    const { rerender } = render(<Gallery images={images} />);
    expect(screen.queryByRole('button', { name: /Mostrar imagem/ })).not.toBeInTheDocument();
    rerender(<Gallery images={[]} />);
    expect(screen.getByText('Sem imagens disponíveis.')).toBeVisible();
  });
});

it('mantém grupos de escolha independentes, inclusive por teclado', async () => {
  const user = userEvent.setup(),
    change = vi.fn();
  render(
    <>
      <FilterGroup title="Categoria" options={[{ text: 'Corrida' }, { text: 'Casual' }]} />
      <ProductOptions title="Tamanho" options={['39', '40']} onChange={change} />
      <ProductOptions title="Cor" options={['#000']} type="color" shape="circle" />
    </>
  );
  await user.click(screen.getByLabelText('Corrida'));
  await user.click(screen.getByLabelText('Casual'));
  expect(screen.getAllByRole('checkbox', { checked: true })).toHaveLength(2);
  await user.click(screen.getByRole('radio', { name: '39' }));
  await user.keyboard('{ArrowRight}');
  await user.click(screen.getByLabelText('#000'));
  expect(screen.getByLabelText('40')).toBeChecked();
  expect(screen.getByLabelText('39')).not.toBeChecked();
  expect(change).toHaveBeenLastCalledWith('40');
});

it('preserva preço promocional zero, não risca preço normal e vincula o card ao detalhe', () => {
  render(
    <MemoryRouter>
      <ProductListing
        products={[
          { id: 7, name: 'Tênis A', price: 90, priceDiscount: 0 },
          { id: 8, name: 'Tênis B', price: 70 },
        ]}
      />
    </MemoryRouter>
  );
  expect(screen.getByRole('link', { name: 'Tênis A' })).toHaveAttribute('href', '/product/7');
  expect(screen.getAllByLabelText('Preço anterior')).toHaveLength(1);
  expect(screen.getByText(/R\$\s*0,00/)).toBeVisible();
});
it('exibe avaliação apenas quando fornecida e habilita compra somente com uma ação', async () => {
  const buy = vi.fn(),
    user = userEvent.setup();
  const { rerender } = render(<BuyBox name="Tênis" price={120} />);
  expect(screen.getByRole('button', { name: 'Comprar' })).toBeDisabled();
  rerender(
    <BuyBox name="Tênis" price={120} stars={4} rating={20} onBuy={buy}>
      <p>Tamanhos disponíveis</p>
    </BuyBox>
  );
  expect(screen.getByText('(20 avaliações)')).toBeVisible();
  await user.click(screen.getByRole('button', { name: 'Comprar' }));
  expect(buy).toHaveBeenCalledOnce();
});
