# Design system e fundação do front-end — Módulo 5

O pacote `web/` contém os onze componentes compartilhados, as três páginas do catálogo e dois adaptadores de leitura. A composição das páginas está em `src/pages/`; `src/styles/storefront.css` aplica os tokens globais aos layouts. Veja a [comparação com os PNGs de referência](FIGMA.md#revisão-do-módulo-6--referências-locais-e-resultado).

## Executar e escolher a fonte de dados

Em `web/`, execute `npm ci`, copie `.env.example` para `.env.local` e escolha **um** modo. No PowerShell, use `npm.cmd` se necessário.

```dotenv
# Entrega independente: nenhum servidor de catálogo é necessário
VITE_DATA_MODE=mock
```

```dotenv
# Entrega integrada (padrão)
VITE_DATA_MODE=api
VITE_API_URL=http://localhost:3000
```

Execute `npm run dev`. Reinicie o Vite após alterar o ambiente; para uma distribuição estática, gere outro build. No deploy, os caminhos de navegação da SPA devem servir `index.html`, preservando os arquivos estáticos. Na entrega integrada, a origem da web precisa estar permitida no CORS da API. As variáveis `VITE_*` são públicas.

`src/services/catalog.js` seleciona o adaptador e expõe `products` e `categories`. Ambos têm `get(id, signal?)` e `search(params?, signal?)`. A listagem retorna `{ data, total, limit, page }`. O recorte simulado cobre `page`, `limit` (inclusive `-1`), `match`, `category_ids`, `price-range` e `use_in_menu` booleano de categoria. Não é um simulador de escrita.

Em `api`, Axios consulta `/v1/product` e `/v1/category` (`/search` ou `/:id`). `toCard` adapta `images[0].content` e `price_with_discount` para as props visuais; caminho de mídia relativo é resolvido contra a API. Sem conexão há erro com nova tentativa; sem registros há estado vazio; `404` de detalhe tem mensagem própria. Em `mock`, treze produtos e duas categorias fictícios usam arquivos locais. Modo inválido gera erro de configuração.

### Páginas e estados do catálogo

- `/`: oito campanhas navegáveis (`Gallery.showDots`), três coleções, categorias com destino filtrado e até oito destaques. Falha da seleção permite nova tentativa sem esconder os banners.
- `/products`: `filter`, `category` (repetível), `range`, `sort` e `page` ficam na URL. `FilterGroup.selected` controla a seleção, inclusive durante a navegação. A paginação tem nove itens; alterar um filtro ou ordem volta à primeira página. Preço original define a faixa, preço de venda define a ordem. Sem ordenação explícita utiliza a paginação da API; com ordenação, busca todos os resultados **filtrados** e ordena antes do recorte. Esse caminho tem custo proporcional ao total filtrado.
- `/product/:id`: `BuyBox` pode usar `heading="h1"`; opções exclusivas por grupo e seleção de miniatura. As recomendações vêm das categorias do produto e excluem o próprio ID.

## Tokens: origem e aplicação

Fonte única de CSS: `web/src/styles/global.css`. A [comparação com o Figma](FIGMA.md) registra as evidências para as telas `309:738`, `321:54` e `324:785`.

| Grupo                | Valores e origem                                                                                                                                                                                                                                                                                                            |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Cores do README      | `--color-primary` `#C92071`, `secondary` `#B5B6F2`, `tertiary` `#991956`, `error` `#EE4266`, `success` `#52CA76`, `warning` `#F6AA1C`. Cinzas: `#1F1F1F`, `#474747`, `#666666`, `#8F8F8F`, `#CCCCCC`, `#F5F5F5`; branco `#FFFFFF`. Todos usam o prefixo `--color-`.                                                         |
| Texto                | `--text-xs/sm/base/link/title/display` correspondem a 12/14/16/18/24/32 px com raiz padrão de 16 px. Tamanhos por uso vêm do README. `--font-body: Inter, system-ui, sans-serif` preserva a preferência local do projeto; não há fonte baixada nem confirmação de família oficial, pesos completos ou entrelinhas do Figma. |
| Dimensões acadêmicas | Logo 253 × 44; Entrar 114 × 40; foto do cartão 292 × 321; miniatura 117 × 95; filtro 22 × 22; opção retangular de altura 46 e circular de diâmetro 31. Galeria aceita 1440 × 681 (home) e 700 × 570 (produto). São tamanhos nominais, com redução proporcional quando necessário.                                           |
| Bordas               | `--radius: 4px`; `--line` de 1 px em `light-gray-2`. Miniaturas e opções selecionadas usam borda de 2 px `primary`. A galeria e as opções retangulares aceitam raio por propriedade.                                                                                                                                        |
| Escolhas provisórias | `--space-1` a `--space-6`: 4/8/16/24/32/48 px equivalentes; `--content: 1240px`; `--shadow-control` nas setas; contorno de foco de 3 px. Não há evidência para chamá-los de tokens extraídos do Figma.                                                                                                                      |

## Contratos dos componentes

Em `web/src/components/`, exceto `Layout` em `web/src/pages/`. Props opcionais não exigem dados inventados: por exemplo, avaliações ausentes na API não são preenchidas.

| Componente       | Propriedades e comportamento                                                                                                                                                                                                             |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Logo`           | `variant` (`header` ou `footer`); SVG local, texto alternativo e dimensões intrínsecas.                                                                                                                                                  |
| `Header`         | Busca por clique ou Enter → `/products?filter=…` com codificação; links de conta, carrinho apenas informativo e navegação com `aria-current`. Menu compacto informa expansão.                                                            |
| `Footer`         | Logo clara, descrição, redes, grupos dinâmicos (`title`, `informations: [{text, link}]` no componente interno), separador e copyright com ano corrente. Redes apontam para os domínios das plataformas, não para perfis não confirmados. |
| `Layout`         | `children`, ou rota filha via `Outlet`; cabeçalho, link de salto, `main` e rodapé. As rotas de conta exibem formulários locais; pedidos tem estado vazio e caminhos desconhecidos têm retorno à home.                                    |
| `Gallery`        | `images: [{src, alt?}]`, `className`, `width`, `height`, `radius`, `showThumbs`. Inicia na primeira imagem; desliza por botão, desabilita extremos, permite seleção por miniatura e anuncia a posição.                                   |
| `Section`        | `title`, `titleAlign` (`left`, padrão, ou `center`), `link?: {text, href}`, `children`. Link alinhado à direita.                                                                                                                         |
| `ProductCard`    | `image` ou `imagem` (duas grafias no README), `name`, `price`, `priceDiscount?`; `id?` habilita link de detalhe. Preços em BRL; desconto inferior ao preço risca o anterior, inclusive se o novo preço for zero.                         |
| `ProductListing` | `products` com as props dos cartões; lista semântica, grade fluida e estado vazio.                                                                                                                                                       |
| `FilterGroup`    | `title`, `inputType` (`checkbox` ou `radio`), `options: [{text, value?}]`, `onChange?(evento)`; sem `value`, usa `text`. Cada grupo tem nome próprio.                                                                                    |
| `ProductOptions` | `options`, `shape` (`square`/`circle`), `type` (`text`/`color`), `radius`, `title?`, `onChange?(valor)`. Radios nativos com seleção exclusiva, navegação por setas e foco visível.                                                       |
| `BuyBox`         | `name`, `reference`, `stars`, `rating`, `price`, `priceDiscount`, `description`, `children`; `onBuy?` habilita o CTA. Nesta etapa a aplicação não fornece ação de compra.                                                                |

### Responsividade e acessibilidade

A galeria usa proporção e largura máxima; a grade redistribui os cartões, e o cabeçalho reorganiza menu, busca e conta em espaços menores. Os pontos de ajuste de **54 rem** e **30 rem** são escolhas de implementação. **375 e 1440 px** são larguras medidas no Figma. Botões nativos expõem `disabled`, radios mantêm seleção e a galeria respeita movimento reduzido. Foco por teclado, navegação ativa e estados de interação têm indicação visual. As combinações exigidas de texto branco sobre `warning` e texto cinza-claro não equivalem a uma certificação de contraste WCAG.

### Assets

Origem: [Digital College, revisão `154c105`](https://github.com/digitalcollegebr/projeto-digital-store/tree/154c105f9b1a127fb30ca797a224a9a301439ed5). Os nove SVGs de marca, redes, carrinho, estrela e setas estão em `web/src/assets/`. Em `web/public/catalog/` estão oito slides, três coleções, cinco miniaturas e cinco imagens de detalhe; preservada a grafia `produc-image-*.jpeg` da origem. Não se usam URLs temporárias do Figma. A lupa é um símbolo CSS provisório; seguem pendentes a confirmação do vetor exato, do arquivo de fonte e da correspondência de cada imagem com as variantes mobile.

## Verificação reproduzível

Em `web/`: `npm test`, `npm run lint`, `npm run format:check` e `npm run build`. Vitest 4.1.12 aceita Vite 6; React Testing Library 16 com React 18. Foram aprovados **11 testes em três arquivos**: navegação, estados de leitura, seleção por teclado, galeria, preços e contratos dos dois adaptadores.

No Chrome, a home e a listagem foram verificadas em **320, 375, 768 e 1440 px**, sem rolagem horizontal nessas larguras. Foram exercitados busca, menu mobile, mudança de slide, abertura do detalhe e seleção de tamanho. Em `api`, consultas reais de produtos e categorias retornaram `200` no MySQL de **teste** vazio, sem escrita ou seed; a API indisponível apresentou erro sem cartões simulados. A verificação não incluiu catálogo real populado, deploy remoto nem comparação pixel a pixel.

**Revisão do Módulo 6:** 17/17 testes (11 anteriores e 6 de páginas), lint, Prettier e build aprovados. `npm run review:chrome` inicia um Vite temporário em mock, verifica imagens e overflow das três páginas em cinco larguras, testa contraste em duas larguras e exercita busca, filtros, ordem, detalhe e teclado. Os JPEGs são gravados em `docs/review/module-6/`, sem alterar `docs/figma/`. A leitura de produtos e categorias da API também retornou `200` com banco de teste vazio; os fluxos com catálogo populado foram validados no modo mock.

**Refinamento posterior:** o roteiro agora cobre sete páginas e salva os JPEGs em [review/refinamento](review/refinamento/README.md). Os arquivos anteriores são a linha de base. Em `web/public/catalog/studio/`, cinco WebPs com transparência derivam de `produc-image-1` a `5`; podem ser regenerados com `node scripts/prepare-studio.mjs` em `web/`. O mock associa o recorte e a foto original pelo mesmo número de modelo. `reviewProps` fornece `stars`, `rating` e o rótulo “Avaliações fictícias” somente para fixtures do modo `mock`; a API fornece suas próprias imagens e não recebe nota substituta.

Em `/login` e `/register`, os campos têm os nomes do contrato de usuário, erros associados por `aria-describedby` e foco no primeiro campo inválido. A senha tem limite de 72 bytes em UTF-8 e mínimo de sete caracteres; o cadastro valida a confirmação. O envio válido limpa os campos de senha. Não há chamada de autenticação, persistência de credenciais ou criação de sessão nesta etapa. `/orders` não consulta nem gera pedidos.
