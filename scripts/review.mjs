// Executar com npm run review:chrome em web/. Usa somente dados locais.
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';
import AxeBuilder from '@axe-core/playwright';
import { createServer } from 'vite';

process.env.VITE_DATA_MODE = 'mock';
const out = fileURLToPath(new URL('../docs/review/refinamento/', import.meta.url));
await mkdir(out, { recursive: true });
const server = await createServer({ server: { host: '127.0.0.1', port: 0 }, logLevel: 'error' });
let browser;
try {
  await server.listen();
  const base = `http://127.0.0.1:${server.httpServer.address().port}`;
  browser = await chromium.launch({ channel: 'chrome' });
  const context = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await context.newPage();
  const errors = [];
  const writes = [];
  page.on('request', (req) => {
    if (req.method() === 'POST') writes.push(new URL(req.url()).pathname);
  });
  page.on('pageerror', (e) => errors.push(e.message));
  for (const width of [320, 375, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const [name, route, ready, role = 'link'] of [
      ['home', '/', 'Ver oferta'],
      ['products', '/products', 'Próxima'],
      ['product-detail', '/product/1', 'Ver todos'],
      ['categories', '/categories', 'Categorias', 'heading'],
      ['login', '/login', 'Acesse sua conta', 'heading'],
      ['register', '/register', 'Crie sua conta', 'heading'],
      ['orders', '/orders', 'Nenhum pedido para exibir', 'heading'],
    ]) {
      await page.goto(base + route);
      await page.getByRole(role, { name: ready, exact: true }).first().waitFor();
      await page.evaluate(async () => {
        await Promise.all([...document.images].map((img) => img.decode()));
      });
      assert.ok(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        `Overflow: ${name}, ${width}`
      );
      if (width === 375 || width === 1440) {
        await page.screenshot({
          path: `${out}/${name}-${width}.jpg`,
          fullPage: true,
          type: 'jpeg',
          quality: 80,
        });
        const { violations } = await new AxeBuilder({ page })
          .withRules(['color-contrast'])
          .analyze();
        assert.deepEqual(
          violations.flatMap((v) => v.nodes.map((n) => n.target)),
          [],
          `Contraste: ${name}, ${width}`
        );
      }
    }
    console.log(`${width}px: sete páginas sem overflow ou imagens quebradas`);
  }
  await page.goto(base);
  await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  assert.equal(await page.locator(':focus').getAttribute('id'), 'conteudo');
  await page.getByRole('searchbox').fill('Tênis');
  await page.getByRole('searchbox').press('Enter');
  await page.getByLabel('Esporte', { exact: true }).check();
  await page.getByRole('combobox').selectOption('desc');
  await page.getByRole('heading', { name: '6 produtos encontrados' }).waitFor();
  await page.getByRole('article').first().getByRole('link').click();
  await page.getByRole('button', { name: 'Mostrar imagem 2' }).click();
  await page.getByRole('radio', { name: '40', exact: true }).check();
  await page.keyboard.press('ArrowRight');
  assert.ok(await page.getByLabel('41', { exact: true }).isChecked());
  await page.getByLabel('#FFFFFF').check();
  await page.setViewportSize({ width: 375, height: 850 });
  await page.goto(base + '/categories');
  await page.getByRole('link', { name: /Esporte.*Explorar produtos/ }).click();
  await page.getByRole('heading', { name: '6 produtos encontrados' }).waitFor();
  await page.getByRole('button', { name: /Filtros/ }).click();
  assert.ok(await page.getByLabel('Esporte', { exact: true }).isChecked());
  await page.goto(base + '/login');
  await page.getByRole('button', { name: 'Validar dados de acesso' }).click();
  await page.locator('#error-email').waitFor();
  await page.getByLabel('E-mail', { exact: true }).fill('teste@example.test');
  await page.getByLabel('Senha', { exact: true }).fill('apenas-exemplo');
  await page.getByRole('button', { name: 'Validar dados de acesso' }).click();
  await page.getByText('Dados válidos. Nenhuma sessão foi iniciada.').waitFor();
  assert.equal(await page.getByLabel('Senha', { exact: true }).inputValue(), '');
  assert.deepEqual(writes, []);
  assert.deepEqual(errors, []);
  console.log('Busca → filtros → ordem → detalhe; galeria, cor, tamanho e teclado OK.');
} finally {
  await browser?.close();
  await server.close();
}
