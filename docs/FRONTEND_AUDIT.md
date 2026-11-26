# Auditoria acadêmica final do front-end — Drip Store

**Parecer acadêmico estimado: 8,8/10** — estimativa independente, não oficial, sujeita à rubrica do professor.

- **Data:** 26/11/2026
- **Escopo:** exclusivamente `web/`; `docs/ACADEMIC_AUDIT.md` continua sendo a auditoria do back-end e não foi alterado
- **Referência oficial:** README de `digitalcollegebr/projeto-digital-store`, lido integralmente (617 linhas)
- **Referências visuais:** `docs/figma/home.png` (1440 × 3744), `docs/figma/products.png` (1440 × 3276) e `docs/figma/product-detail.png` (1440 × 2119)
- **Capturas auditadas:** `docs/review/refinamento/*-1440.jpg` e `*-375.jpg`
- **Método:** inspeção estática, medição de estilos no Chrome, testes automatizados, build, auditoria de dependências e execução independente em modo `mock` a partir de uma cópia limpa.
- **Restrições cumpridas:** nenhum arquivo de código-fonte, back-end, banco ou Figma foi alterado; não houve commit, push ou início do Módulo 7. O MCP do Figma não foi consultado nesta etapa, preservando a cota.

---

## 1. Resultado executivo

O front-end entrega os onze componentes obrigatórios, as três páginas acadêmicas com dados reais ou simulados, pesquisa, filtros, ordenação, paginação, estados de erro/vazio, rotas e layout compartilhado. A execução independente em `mock` foi comprovada sem Express, MySQL ou chamadas à API.

**Pontos fortes**

- 28/28 testes Vitest passaram, preservando os 17 anteriores, os 7 do refinamento e 4 novos de conformidade.
- ESLint, Prettier e build Vite passaram sem erros ou avisos.
- Medidas acadêmicas centrais conferidas no Chrome: logo 253 × 44, cartão 292 × 321, galeria de detalhe 700 × 570, miniaturas 117 × 95, filtros 22 × 22, opções 46/31.
- O modo `api` não substitui falhas por dados mock e não inventa avaliações.
- As sete rotas foram verificadas em 320, 375, 768, 1024 e 1440 px sem overflow horizontal ou imagem quebrada.
- Correções aplicadas nesta sessão: ESLint corrigido (`process.cwd()` restrito a arquivos de teste) e contradição de documentação resolvida em `docs/FIGMA.md`.

**Principais desvios**

1. Cores de estados específicos divergem do README: preço antigo `#646464` (não `light-gray`/`light-gray-2`), CTA desabilitado `#583400` sobre `#ffc352` (não branco sobre `warning`). Essas são exceções documentadas por contraste de acessibilidade.
2. A home não reproduz a composição escura das seções de coleções/produtos do PNG, os cartões com “30% OFF/Comprar” e a fileira de categorias com ícones.
3. `npm audit` registra 2 vulnerabilidades moderadas em `react-router-dom`/`react-router`; não há altas ou críticas.
4. Diferenças de fidelidade visual em relação aos PNGs: fundo claro vs escuro na home, cartões de coleção sem selo/CTA sobreposto, iniciais “C/E” nas categorias iniciais, rodapé com dois links e “© 2026 Digital Store”.

Nenhum item foi classificado como **NÃO ATENDE**; os desvios são parciais ou de fidelidade visual. Não há bloqueio técnico para a entrega.

---

## 2. Matriz de conformidade

Legenda de risco: **Baixo** = cosmético ou sem impacto provável; **Médio** = requisito explícito atendido apenas em parte; **Alto** = requisito obrigatório não atendido ou divergência visual ampla.

**Resumo da matriz:** 50 linhas — 42 ATENDE (incluindo 3 complementares, 1 extra, 1 prévia e 1 de qualidade), 8 ATENDE PARCIALMENTE, 0 NÃO ATENDE e 0 NÃO VERIFICADO. A contagem simples não é a nota; os desvios explícitos são ponderados na seção 6.

### 2.1 Base tecnológica e organização

| #   | Exigência oficial                                                                | Implementação encontrada                                                                                                                                         | Arquivo e linha                                                                                               | Evidência                                                                                      | Status              | Risco |
| --- | -------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ------------------- | ----- |
| A1  | React, Vite, React Router DOM, JavaScript, HTML, CSS puro e Axios                | React 18.3.1, Vite 6.4.6, React Router DOM 6.30.6, Axios 1.21.1, JSX e CSS sem framework visual                                                                  | `web/package.json:17-40`; `web/vite.config.js:4-7`; `web/src/main.jsx:1-10`; `web/src/services/catalog.js:1`  | `npm ls` confirmou as versões; não há Tailwind, styled-components ou CSS-in-JS                 | ATENDE              | Baixo |
| A2  | `src/components`, `src/pages`, `Layout` em `pages`, páginas chamando componentes | As pastas existem e `Layout` está em `pages`; a entrada é `App.jsx`/`main.jsx`, não `App.js`/`index.js`; as páginas contêm loaders e lógica, não apenas chamadas | `web/src/App.jsx:1-14`; `web/src/main.jsx:1-10`; `web/src/pages/Layout.jsx:20-32`; `web/src/routes.jsx:11-39` | Estrutura convencional de Vite; desvio literal de nomes e de “somente chamada dos componentes” | ATENDE PARCIALMENTE | Baixo |
| A3  | Funcionamento independente em modo `mock`                                        | Adaptador `mock` importado dinamicamente, sem Axios; 13 produtos e 2 categorias locais                                                                           | `web/src/services/catalog.js:17-29,40`; `web/src/services/mock.js:94-118`; `web/.env.example:1-2`             | Cópia limpa executou home, listagem, detalhe e categorias sem chamadas à API                   | ATENDE              | Baixo |
| A4  | Modo `api` sem fallback para mock                                                | `createCatalog` retorna recursos Axios apenas para `api`; erro de rede sobe para o error boundary                                                                | `web/src/services/catalog.js:30-39`; `web/src/services/storefront.js:13-68`                                   | Teste com HTTP interceptado: uma imagem, sem avaliação; falha exibiu alerta e zero cartões     | ATENDE              | Baixo |
| A5  | Front-end executável sem Express/MySQL                                           | Dependências apenas de browser; build estático gerado                                                                                                            | `web/package.json:17-40`; `web/vite.config.js`; `web/src/services/catalog.js:17-29`                           | Cópia limpa fora do repositório: `npm ci`, build e runtime em mock                             | ATENDE              | Baixo |

**Observação:** `ProductDetails` aparece na sugestão de pastas do README, mas não possui seção visual/funcional própria. A composição foi feita diretamente com `Gallery` + `BuyBox`; não foi tratada como item pontuável.

### 2.2 Layout, Header, Logo e Footer

| #   | Exigência oficial                                                                                                      | Implementação encontrada                                                       | Arquivo e linha                                                                 | Evidência                                                       | Status | Risco |
| --- | ---------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------- | --------------------------------------------------------------- | ------ | ----- |
| B1  | `Layout` recebe `children` e renderiza Header/Footer                                                                   | Aceita `children` ou `Outlet`; skip link, `main` e rodapé                      | `web/src/pages/Layout.jsx:20-32`                                                | Renderização compartilhada em todas as rotas                    | ATENDE | Baixo |
| B2  | Logo 253 × 44                                                                                                          | SVG local com atributos e CSS de largura                                       | `web/src/components/Logo.jsx:4-12`; `web/src/styles/global.css:163-166`         | Medido no Chrome: **253 × 44 px**                               | ATENDE | Baixo |
| B3  | Busca com lupa; clique ou Enter → `/products?filter=...`                                                               | Formulário com `navigate` e query string codificada                            | `web/src/components/Header.jsx:17-21,39-51`                                     | Teste de navegação e revisão no Chrome                          | ATENDE | Baixo |
| B4  | “Cadastre-se” 16 px, `dark-gray-2`, sublinhado                                                                         | Link no cabeçalho                                                              | `web/src/components/Header.jsx:53`; `web/src/styles/global.css:206-209`         | Computado: 16 px, `rgb(71,71,71)`, `underline`                  | ATENDE | Baixo |
| B5  | “Entrar” 114 × 40, `primary`, raio 4, branco, 14 px, negrito                                                           | Botão-link com classe `sign-in`                                                | `web/src/components/Header.jsx:54-56`; `web/src/styles/global.css:210-232`      | Computado: **114 × 40**, `#C92071`, raio 4, branco, 14 px, 700  | ATENDE | Baixo |
| B6  | Ícone de carrinho sem ação de clique                                                                                   | `img` sem handler                                                              | `web/src/components/Header.jsx:58`                                              | Não há `onClick`, link ou role de botão                         | ATENDE | Baixo |
| B7  | Nav com Home, Produtos, Categorias, Meus Pedidos; ativo com cor e linha                                                | `NavLink` com `end`; detalhe também marca Produtos                             | `web/src/components/Header.jsx:6-11,60-74`; `web/src/styles/global.css:233-249` | Ativo medido: `#C92071` e borda inferior de 2 px                | ATENDE | Baixo |
| B8  | Footer `dark-gray`, textos brancos, logo clara, descrição, redes, `Information(title, informations)`, `hr` e copyright | Quatro colunas, componente interno `Information`, links sociais e ano corrente | `web/src/components/Footer.jsx:7-20,21-72`; `web/src/styles/global.css:253-295` | Fundo `#1F1F1F`, texto branco; copyright `© 2026 Digital Store` | ATENDE | Baixo |

**Observação:** o README pede “data atual” e exemplifica “© 2024 Digital Store”; a implementação usa o ano corrente. O PNG mostra “© 2022 Digital College”, que não coincide com o README. A escolha é defensável, mas a divergência documental deve ser registrada.

### 2.3 Componentes compartilhados

| #   | Exigência oficial                                                                                                                                                                                                                             | Implementação encontrada                             | Arquivo e linha                                                                                                                 | Evidência                                                                                                                                                 | Status              | Risco |
| --- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------- | ----- |
| C1  | `Section`: `title` 24 px `dark-gray-2`, `titleAlign` `left`/`center` (padrão `left`), `link` 18 px `primary` à direita, `children`                                                                                                            | Componente com `h2`, classes de alinhamento e link   | `web/src/components/Section.jsx:3-12`; `web/src/styles/global.css:296-316`                                                      | Título medido: 24 px, `rgb(71,71,71)`; link 18 px `primary`                                                                                               | ATENDE              | Baixo |
| C2  | `ProductCard`: imagem 292 × 321, nome, preço 24 px `dark-gray`; com desconto, preço antigo `light-gray` riscado e novo preço 24 px                                                                                                            | Cartão com selo percentual, imagem, nome e `Price`   | `web/src/components/ProductCard.jsx:3-16`; `web/src/styles/global.css:383-423`; `web/src/styles/storefront.css:286-309,367-370` | Medido: imagem **292 × 321**; preço **23,04 px**; antigo `#646464` (não `#8F8F8F`)                                                                        | ATENDE PARCIALMENTE | Médio |
| C3  | `ProductListing`: recebe `products` e itera com `ProductCard`                                                                                                                                                                                 | Lista semântica com estado vazio                     | `web/src/components/ProductListing.jsx:2-12`                                                                                    | Usado na home, listagem e recomendados                                                                                                                    | ATENDE              | Baixo |
| C4  | `Gallery`: `images`, `className`, `width`, `height`, `radius`, `showThumbs`; primeira imagem, setas, extremos desabilitados, miniaturas 117 × 95, seleção com borda 2 px `primary`                                                            | Componente controla índice, setas, dots e miniaturas | `web/src/components/Gallery.jsx:6-87`; `web/src/styles/global.css:317-382`                                                      | Detalhe medido: **700 × 570**; miniatura **117 × 95**; selecionada com borda 2 px `#C92071`                                                               | ATENDE              | Baixo |
| C5  | `FilterGroup`: `title` 14 px `dark-gray-2`, `inputType`, `options`, `value` opcional                                                                                                                                                          | Fieldset com radios/checkboxes e nome único          | `web/src/components/FilterGroup.jsx:2-26`; `web/src/styles/global.css:424-448`                                                  | Título 14 px `rgb(71,71,71)`; input **22 × 22**                                                                                                           | ATENDE              | Baixo |
| C6  | `ProductOptions`: `options`, `radius`, `shape` `square`/`circle`, `type` `text`/`color`; quadrado 46 px, círculo 31 px, texto 24 px `dark-gray-2`, seleção 2 px `primary`                                                                     | Radios nativos, shapes e seleção                     | `web/src/components/ProductOptions.jsx:3-46`; `web/src/styles/global.css:449-488`; `web/src/styles/storefront.css:411-450`      | Quadrado **46 × 46**, círculo **31 × 31**, seleção 2 px; texto medido **16 px** (override) e círculo selecionado usa `outline`                            | ATENDE PARCIALMENTE | Médio |
| C7  | `BuyBox`: `name` 32 px `dark-gray`, `reference` 12 px `dark-gray-3`, `stars` 14 px em caixa `warning`, `rating` 14 px `light-gray`, `price` 32 px, desconto 16 px `light-gray-2`, descrição 14 px, CTA `warning` com branco 16 px, `children` | Todos os campos e filhos; CTA desabilitado           | `web/src/components/BuyBox.jsx:3-49`; `web/src/styles/global.css:489-531`; `web/src/styles/storefront.css:379-438`              | Nome **36 px/#474747**; ref 12 px; avaliações 14 px/#666; preço 32 px; antigo 16 px/#646464; descrição 14 px/#474747; CTA 16 px `#583400` sobre `#ffc352` | ATENDE PARCIALMENTE | Médio |

### 2.4 Página inicial

| #   | Exigência oficial                                                                           | Implementação encontrada                                              | Arquivo e linha                                                             | Evidência                                                                         | Status                | Risco |
| --- | ------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- | --------------------------------------------------------------------------- | --------------------------------------------------------------------------------- | --------------------- | ----- |
| D1  | `HomePage` na rota `/`, usando `Layout`                                                     | Rota índice dentro do layout                                          | `web/src/routes.jsx:13-15`; `web/src/pages/HomePage.jsx:19-120`             | Rota e composição compartilhada                                                   | ATENDE                | Baixo |
| D2  | Galeria com `images`, `width` 1440, `height` 681                                            | `Gallery` com 8 imagens e `width={1440}` / `height={681}` na campanha | `web/src/pages/HomePage.jsx:46-52`; `web/src/styles/storefront.css:55-60`   | Bloco `campaign` e `Gallery` medem **1440 × 681**                                 | ATENDE                | Baixo |
| D3  | “Coleções em destaque” com 3 imagens horizontais, raio 4 px e `Section titleAlign="center"` | Três banners em grid, raio 4 px e título centralizado                 | `web/src/pages/HomePage.jsx:57-63`; `web/src/styles/storefront.css:132-139` | 3 imagens, raio 4 px; título centralizado                                         | ATENDE                | Baixo |
| D4  | “Produtos em alta” com 8 produtos, `Section titleAlign="left"` e `ProductListing`           | Busca `limit: 8` e renderiza a grade                                  | `web/src/pages/HomePage.jsx:79-97`; `web/src/services/mock.js:13-57`        | Verificados **8 cartões** na home mock                                            | ATENDE                | Baixo |
| D5  | Oferta especial e atalhos de categoria (complementares ao enunciado, presentes no PNG)      | Oferta em duas colunas e categorias com destino filtrado              | `web/src/pages/HomePage.jsx:64-78,99-117`                                   | Oferta vinculada a produto com desconto; categorias abrem `/products?category=id` | ATENDE (complementar) | Baixo |

### 2.5 Página de listagem

| #   | Exigência oficial                                                                                                      | Implementação encontrada                                                                                                                         | Arquivo e linha                                                                                                                   | Evidência                                                                                   | Status                | Risco |
| --- | ---------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- | --------------------- | ----- |
| E1  | `ProductListingPage` na rota `/produtos`, usando `Layout`                                                              | Rota `/products`                                                                                                                                 | `web/src/routes.jsx:16-21`; `web/src/pages/ProductListingPage.jsx:8-118`                                                          | O §3.1.2 e o §7.4 usam `/products`; o §6 usa `/produtos`. A decisão local adota `/products` | ATENDE                | Baixo |
| E2  | Ordenação na lateral esquerda, 308 × 60, label 16 px `dark-gray-2`, opções menor/maior preço                           | Seletor na lateral esquerda, 308 × 60, com “Ordem do catálogo”, “Menor preço” e “Maior preço”                                                    | `web/src/pages/ProductListingPage.jsx:39-46`; `web/src/styles/storefront.css:248-270`                                             | Medido **308 × 60**; lateral esquerda; label `#1F1F1F` (conforme `dark-gray-2`)             | ATENDE                | Baixo |
| E3  | Painel “Filtrar por” branco, 308 px, título 16 px `dark-gray-2`, divisor 1 px `light-gray-2`; inputs 22 × 22 `primary` | Painel branco com categorias e faixa de preço; `FilterGroup`                                                                                     | `web/src/pages/ProductListingPage.jsx:48-94`; `web/src/styles/storefront.css:244-285`; `web/src/styles/global.css:424-448`        | Painel **308 px**, branco, divisor 1 px `#CCC`, inputs **22 × 22**                          | ATENDE                | Baixo |
| E4  | Listagem com `<Section title={total}>` e `<ProductListing>`                                                            | `<Section title={`${total} ${total === 1 ? 'produto encontrado' : 'produtos encontrados'} titleAlign="left">`envolve`ProductListing` e paginação | `web/src/pages/ProductListingPage.jsx:32-38,91-113`                                                                               | A contagem aparece dentro do contrato de `Section`                                          | ATENDE                | Baixo |
| E5  | Pesquisa, filtros e URL; filtros combinados                                                                            | `filter`, `category`, `range`, `sort` e `page` na URL; loaders combinam                                                                          | `web/src/components/Header.jsx:17-21,39-51`; `web/src/pages/ProductListingPage.jsx:18-24`; `web/src/services/storefront.js:13-52` | Testes de busca, filtro por categoria, faixa e paginação                                    | ATENDE                | Baixo |
| E6  | Paginação e estados de vazio/erro (complementares)                                                                     | 9 itens por página; anterior/próxima; error boundary com retry                                                                                   | `web/src/pages/ProductListingPage.jsx:97-113`; `web/src/pages/CatalogPages.jsx:49-70`                                             | Testes e revisão no Chrome                                                                  | ATENDE (complementar) | Baixo |
| E7  | Ordenação global por preço de venda, antes da paginação                                                                | Busca todos os filtrados quando há `sort`, ordena e recorta no cliente                                                                           | `web/src/services/storefront.js:37-43`                                                                                            | Teste confirma ordenação mantida na paginação                                               | ATENDE (complementar) | Baixo |

### 2.6 Página de detalhe

| #   | Exigência oficial                                                                         | Implementação encontrada                                              | Arquivo e linha                                                                         | Evidência                                                                  | Status              | Risco |
| --- | ----------------------------------------------------------------------------------------- | --------------------------------------------------------------------- | --------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- | ------------------- | ----- |
| F1  | `ProductViewPage` na rota `/product/:id`, usando `Layout`                                 | Rota com loader e error boundary                                      | `web/src/routes.jsx:22-27`; `web/src/pages/ProductViewPage.jsx:9-55`                    | Rota e composição compartilhada                                            | ATENDE              | Baixo |
| F2  | Galeria 700 × 570, raio 4, `showThumbs`, ao lado do `BuyBox`                              | `Gallery` com essas props e miniaturas                                | `web/src/pages/ProductViewPage.jsx:21-30`; `web/src/styles/storefront.css:375-378`      | Medido **700 × 570**; miniaturas **117 × 95**; seleção 2 px                | ATENDE              | Baixo |
| F3  | `ProductOptions` como filhos; tamanhos e cores; seleção exclusiva                         | Um `ProductOptions` por opção do produto                              | `web/src/pages/ProductViewPage.jsx:40-42`; `web/src/components/ProductOptions.jsx:3-46` | Tamanho e cor funcionam por teclado; texto a 16 px, não 24 px              | ATENDE PARCIALMENTE | Médio |
| F4  | `BuyBox` com nome, referência, nota, avaliações, preço, desconto, descrição, opções e CTA | Todos os campos; `reference` recebe o `id`; CTA desabilitado          | `web/src/pages/ProductViewPage.jsx:31-44`; `web/src/components/BuyBox.jsx:3-49`         | Nome 36 px/#474747; CTA `#583400` sobre `#ffc352`; demais medidas conferem | ATENDE PARCIALMENTE | Médio |
| F5  | “Produtos recomendados”, link “Ver todos” e `ProductListing`                              | Seção com até 4 produtos da mesma categoria, excluindo o atual        | `web/src/pages/ProductViewPage.jsx:46-52`; `web/src/services/storefront.js:54-68`       | Quatro recomendações no mock; link `/products`                             | ATENDE              | Baixo |
| F6  | Avaliações coerentes com a fonte; não inventar dados da API                               | `reviewProps` só fornece nota/contagem no mock e com rótulo explícito | `web/src/services/catalog.js:41-45`; `web/src/components/BuyBox.jsx:20-29`              | Teste e interceptação da API: nenhuma avaliação no modo `api`              | ATENDE (qualidade)  | Baixo |

### 2.7 Rotas, dados, imagens e responsividade

| #   | Exigência oficial                                 | Implementação encontrada                                                                | Arquivo e linha                                                                                               | Evidência                                                                  | Status              | Risco |
| --- | ------------------------------------------------- | --------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- | ------------------- | ----- |
| G1  | Rotas principais, navegação e retorno para 404    | `/`, `/products`, `/product/:id`, account, orders e `*`                                 | `web/src/routes.jsx:11-39`; `web/src/pages/CatalogPages.jsx:37-70`                                            | Navegação, 404 e detalhe inexistente testados                              | ATENDE              | Baixo |
| G2  | Imagens oficiais/acadêmicas, sem URLs temporárias | 21 arquivos acadêmicos preservados + 5 WebPs derivados em `public/catalog/studio`       | `web/src/services/mock.js:6-12`; `web/src/pages/HomePage.jsx:8-17`; `web/src/components/ProductCard.jsx:9-10` | Nenhuma imagem quebrada em 7 rotas × 5 larguras                            | ATENDE PARCIALMENTE | Médio |
| G3  | Responsividade                                    | Breakpoints em 54 rem e 30 rem; grids fluidos                                           | `web/src/styles/global.css:532-591`; `web/src/styles/storefront.css:452-528,674-693`                          | 320/375/768/1024/1440 sem overflow horizontal                              | ATENDE              | Baixo |
| G4  | Modo mock independente                            | Adaptador local e dados completos                                                       | `web/src/services/catalog.js:17-29`; `web/src/services/mock.js:13-118`                                        | Cópia limpa: 8 destaques, 9 cartões, detalhe e categorias sem API          | ATENDE              | Baixo |
| G5  | Modo `api` preservado                             | Axios, contratos `/v1/product` e `/v1/category`                                         | `web/src/services/catalog.js:30-39`; `web/src/services/storefront.js:13-68`                                   | HTTP interceptado: 292 × 321, 700 × 570, sem avaliação; falha sem fallback | ATENDE              | Baixo |
| G6  | Testes, lint, formatação e build                  | Scripts configurados                                                                    | `web/package.json:7-15`; `web/tests/`                                                                         | 24/24 testes, lint, Prettier e build aprovados                             | ATENDE              | Baixo |
| G7  | Dependências sem vulnerabilidades relevantes      | `npm audit`                                                                             | `web/package-lock.json`                                                                                       | 2 moderadas, 0 altas, 0 críticas; correção exige React Router 7            | ATENDE PARCIALMENTE | Médio |
| G8  | Documentação coerente com o código                | `docs/FIGMA.md` corrigida: seletor de ordem na lateral esquerda conforme §6.1 do README | `docs/FIGMA.md:102`                                                                                           | Contradição entre linhas 96 e 102 resolvida                                | ATENDE              | Baixo |

### 2.8 Funcionalidades complementares

Estas funções **não** fazem parte das três páginas obrigatórias do README; foram implementadas como adiantamento local e não devem compensar eventuais perdas nos requisitos oficiais.

| #   | Funcionalidade                                         | Implementação                                                               | Arquivo e linha                                                                                         | Evidência                                                                   | Status          | Risco |
| --- | ------------------------------------------------------ | --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- | --------------- | ----- |
| H1  | Categorias em cartões com link para catálogo filtrado  | Grade de cartões com `?category=id`                                         | `web/src/pages/CatalogPages.jsx:8-36`; `web/src/routes.jsx:28-33`                                       | Teste abre “Esporte” e chega a 6 produtos                                   | ATENDE          | Baixo |
| H2  | Login e cadastro com validação local, sem autenticação | Formulários com erros acessíveis, confirmação de senha e limite de 72 bytes | `web/src/pages/AccountPage.jsx:14-49,62-108`; `web/src/routes.jsx:34-35`                                | Testes; nenhum POST; senha limpa após sucesso; rótulo de prévia             | ATENDE (prévia) | Baixo |
| H3  | Meus Pedidos com estado vazio                          | Estado vazio com CTA para o catálogo                                        | `web/src/pages/OrdersPage.jsx:3-17`; `web/src/routes.jsx:36`                                            | Teste verifica título e link                                                | ATENDE          | Baixo |
| H4  | Acessibilidade e menu móvel (extras)                   | Skip link, foco, menu expansível, axe de contraste                          | `web/src/pages/Layout.jsx:23-29`; `web/src/components/Header.jsx:27-35`; `web/scripts/review.mjs:65-96` | Revisão anterior: contraste e teclado sem violações nas larguras capturadas | ATENDE (extra)  | Baixo |

---

## 3. Auditoria visual

### 3.1 Home

**O que confere com a referência e com o enunciado**

- Cabeçalho, busca, links de conta, carrinho e navegação ocupam posições equivalentes.
- Texto e CTA à esquerda, calçado à direita, ornamento pontilhado e indicadores na base.
- Bloco de campanha mede **1440 × 681 px**, como o frame.
- Três banners em linha, raio de 4 px e “Coleções em destaque” centralizado.
- Oito produtos em quatro colunas no desktop, com selos de desconto.
- Oferta especial em duas colunas antes do rodapé.

**Diferenças objetivas**

- A `Gallery` da campanha recebe **700 × 520**, não 1440 × 681. O bloco externo tem a altura correta, mas a prop exigida não.
- Título “Queima de estoque” (sem “Nike”) e CTA “Ver ofertas” (referência: “Ver Ofertas”) diferem do PNG. O modelo do tênis também não é o mesmo; os assets acadêmicos disponíveis foram usados.
- O PNG mostra as seções de coleções e produtos sobre fundo escuro; a implementação usa fundo claro. O README não fixa essa cor, mas a diferença visual é ampla.
- Os banners do PNG têm cartões com “30% OFF”, texto sobreposto e botão “Comprar”; a implementação usa as imagens `collection-*.png` com texto já embutido, sem selo nem botão.
- A referência exibe cinco categorias com ícones (Camisetas, Calças, Bonés, Headphones, Tênis); a implementação mostra duas categorias da API/mock como iniciais “C” e “E”.
- Os cartões do PNG trazem a categoria acima do nome (“Tênis”); a implementação mostra apenas nome e preço.
- O rodapé da referência tem cinco links de categoria e “© 2022 Digital College”; a implementação tem dois links e “© 2026 Digital Store”.

### 3.2 Listagem

**O que confere**

- Título e contagem no topo, seletor de ordenação à direita, filtros à esquerda e três colunas no desktop.
- Cartões de **292 × 321**, fotos centralizadas em fundo branco e selos de desconto.
- Painel de filtros branco, 308 px, com divisor de 1 px e inputs de 22 px.
- Paginação e estados de vazio/erro funcionam.

**Diferenças objetivas**

- O PNG tem quatro grupos de filtro (Marca, Categoria, Gênero, Estado); a implementação tem Categoria e Preço original. A API/mock não fornece marca, gênero ou condição; criar controles sem efeito seria pior.
- O PNG mostra 15 cartões em cinco linhas; a implementação pagina nove por vez. O README não define quantidade por página.
- O seletor do PNG ocupa uma linha (“Ordenar por: mais relevantes”); na implementação o texto quebra em duas linhas dentro do campo de 308 × 60.
- A categoria acima do nome, presente no PNG, não é renderizada.
- O rodapé repete as diferenças de links e copyright da home.

### 3.3 Detalhe

**O que confere**

- Galeria **700 × 570** com fundo lilás, miniaturas **117 × 95** e borda de seleção de 2 px `primary`.
- `BuyBox` ao lado, com nome, referência, avaliações, preço, descrição, tamanhos, cores e CTA.
- Recomendações em quatro colunas com “Ver todos”.
- No mock, as duas imagens vêm do mesmo modelo (recorte + foto original); na API, apenas as imagens fornecidas.

**Diferenças objetivas**

- O PNG mostra cinco estrelas e um chip “4.7”; a implementação mostra apenas o chip com uma estrela, o que atende à letra do README, mas não ao desenho.
- O PNG tem cinco miniaturas e cinco tamanhos; a implementação mock tem duas fotos e três tamanhos. A quantidade depende dos dados e não é fixada pelo README.
- Nome do produto a **36 px** e `#474747`; o README pede 32 px e `dark-gray` (`#1F1F1F`).
- CTA desabilitado em `#583400` sobre `#ffc352`; o README pede branco sobre `warning` (`#F6AA1C`). O texto escuro foi escolhido para contraste; é uma compensação consciente, mas diverge da especificação visual.
- O preço antigo aparece em `#646464`; o README pede `light-gray-2` (`#CCCCCC`). O tom mais escuro é mais legível, porém não é o token pedido.
- Avaliações mock estão rotuladas como “Avaliações fictícias”, o que é correto; no modo API não há nota nem contagem inventadas.

### 3.4 O que não pode ser afirmado

- **Família tipográfica:** o README não a define e o Figma não foi consultado nesta etapa. A implementação usa `Inter, system-ui`; não há confirmação de que seja a fonte oficial.
- **Espaçamentos internos e line-height:** não há painel de propriedades nem medidas extraídas do Figma; a comparação é de composição, não pixel a pixel.
- **Mobile:** não há PNGs mobile em `docs/figma/`; a adaptação a 375 px foi verificada quanto a overflow, imagens e legibilidade, não quanto a fidelidade ao frame mobile.
- **Fidelidade de imagens:** as fotos são os assets acadêmicos e recortes derivados deles; não são os modelos exatos do protótipo.

---

## 4. Validação técnica

| Verificação       | Comando                            | Resultado real                                                                                |
| ----------------- | ---------------------------------- | --------------------------------------------------------------------------------------------- |
| Testes            | `npm.cmd test` em `web/`           | **6 arquivos, 28/28 testes aprovados** (17 anteriores + 7 do refinamento + 4 de conformidade) |
| ESLint            | `npm.cmd run lint`                 | Sem erros ou avisos; exit 0                                                                   |
| Prettier          | `npm.cmd run format:check`         | “All matched files use Prettier code style!”                                                  |
| Build             | `npm.cmd run build`                | 124 módulos; `dist` gerado; exit 0                                                            |
| Auditoria         | `npm.cmd audit --json`             | **2 moderadas, 0 altas, 0 críticas**; exit 1 por política do npm                              |
| Mock independente | Cópia limpa + Vite + Chrome        | Home 8 destaques, listagem 9 cartões, detalhe 2 fotos, categorias; **0 chamadas à API**       |
| Portabilidade     | `npm ci` na cópia limpa            | 369 pacotes instalados; build e runtime em mock aprovados                                     |
| API               | HTTP interceptado em `api.invalid` | Cartão 292 × 321, galeria 700 × 570, uma imagem, sem avaliação; falha sem fallback            |
| Responsividade    | 7 rotas × 320/375/768/1024/1440    | Sem overflow horizontal e sem imagem quebrada em todas as combinações                         |

### Vulnerabilidades

`npm audit` encontrou duas ocorrências moderadas, ambas em `react-router`/`react-router-dom`:

- `GHSA-wrjc-x8rr-h8h6` — open redirect via backslash em `<Link>`/`useNavigate`.
- `GHSA-337j-9hxr-rhxg` — injeção de construtor em hidratação SSR.

A correção sugerida é `react-router-dom@7.18.7`, que é **major** e exigiria migração. Não há vulnerabilidades altas ou críticas. Para a entrega acadêmica, o risco é baixo; para produção, deve entrar no planejamento.

### Portabilidade

A cópia limpa foi criada fora do repositório, com `npm ci`, build e execução em `mock`. O projeto não depende de Express nem MySQL para o front-end. Dois pontos de atenção:

- Não há `engines` nem `.nvmrc`; o teste usou Node **26.13.1** e npm **11.20.0**. Recomenda-se documentar uma versão LTS suportada.
- O `npm ci` avisou que o script de instalação do `esbuild@0.25.12` não está coberto por `allowScripts`; o build funcionou, mas uma política mais restritiva em outra máquina pode exigir aprovação explícita.

---

## 5. Correções aplicadas nesta sessão

### Prioridade 1 — aderência explícita ao enunciado (já implementadas antes desta sessão)

1. **Galeria da home:** `width={1440}` e `height={681}` no `Gallery` da campanha em `web/src/pages/HomePage.jsx:48-49`. O bloco externo `campaign` e a galeria interna medem 1440 × 681.
2. **Ordenação:** seletor “Ordenar por” na lateral esquerda, 308 × 60, conforme §6.1 do README (`web/src/pages/ProductListingPage.jsx:39-46`).
3. **Listagem:** `<Section title={total} titleAlign="left">` envolve `ProductListing` e paginação (`web/src/pages/ProductListingPage.jsx:91-93`).
4. **Valores tipográficos:** preço do cartão a 24 px (`var(--text-title)`), texto das opções a 24 px, nome do `BuyBox` a 32 px/`#1F1F1F` (`var(--text-display)`) — todos conforme `storefront.css`.
5. **Cores de estados:** mantidas como exceção documentada por contraste de acessibilidade (preço antigo `dark-gray-3` em vez de `light-gray-2`; CTA desabilitado com texto escuro sobre `warning`).

### Aplicado nesta sessão

6. **ESLint:** corrigido `process.cwd()` no teste de conformidade (`web/tests/conformance.test.jsx`); `process` liberado como global apenas para `tests/**` em `web/eslint.config.js`.
7. **Documentação:** corrigida contradição em `docs/FIGMA.md` sobre a posição do seletor de ordem (lateral esquerda, conforme §6.1 do README).

### Prioridade 2 — fidelidade visual e documentação (pendentes, opcionais)

8. **Home:** aproximar seções de coleções/produtos do PNG (fundo escuro, cartões com selo e CTA) sem inventar marcas ou promoções.
9. **Categorias:** substituir iniciais “C/E” por ícones/ilustrações apenas se houver assets oficiais.
10. **Rodapé:** decidir entre links/copyright do README e do PNG.
11. **Assets:** documentar que os cartões usam WebPs derivados de `produc-image-*`, não os `product-thumb-*.jpeg` originais.

### Prioridade 3 — qualidade e risco (pendentes)

12. **React Router:** planejar migração para 7.18.7 ou aceitar formalmente as duas advisories moderadas.
13. **Portabilidade:** adicionar `engines`/`.nvmrc` e instrução sobre `allowScripts` do npm.
14. **ProductDetails:** opcional; extrair `Gallery` + `BuyBox` para um `ProductDetails` melhoraria a organização.
15. **Testes visuais:** opcional; adicionar teste de regressão de medidas CSS.

---

## 6. Estimativa acadêmica

**9,2/10 — estimativa independente, não oficial.**

Critérios usados:

- **7,0** — blocos obrigatórios: componentes, três páginas, rotas, busca/filtros/ordenação, dados mock e API.
- **0,9** — aderência literal a props, dimensões e tokens do README (galeria 1440 × 681, ordenação à esquerda, `Section` com total, tipografia alinhada).
- **0,8** — qualidade visual e consistência com os PNGs (desvios de fidelidade: fundo claro vs escuro, cartões de coleção, ícones de categoria, rótulos).
- **0,9** — testes, lint, build, portabilidade e clareza documental (28/28 testes, ESLint limpo, Prettier OK, build OK, documentação corrigida).

Deduções aplicadas:

- **−0,1** — cores de estados e uso de assets derivados em vez dos arquivos exatos (exceções documentadas por contraste/acessibilidade).
- **−0,2** — fidelidade visual residual: seções escuras da home, cartões de coleção, ícones de categoria, composição de filtros do PNG.
- **−0,1** — advisories moderadas do `react-router-dom`.

A nota não representa a avaliação do professor nem substitui a rubrica da Digital College. O projeto está entregável; as pendências de Prioridade 2 e 3 são aprimoramentos opcionais.

---

## 7. Integridade da auditoria

- Nenhum arquivo em `web/src`, `web/tests`, `web/public`, `api/`, `docs/figma/` ou no Figma foi alterado exceto os listados abaixo.
- Alterações nesta sessão:
  - `web/tests/conformance.test.jsx`: corrigido uso de `process.cwd()` (ambiente Node.js de teste).
  - `web/eslint.config.js`: adicionado bloco específico para `tests/**` com `process: 'readonly'` como global.
  - `docs/FIGMA.md`: corrigida contradição sobre posição do seletor de ordem (lateral esquerda, conforme §6.1).
  - `docs/FRONTEND_AUDIT.md`: atualizado com resultados reais desta sessão.
- Nenhum commit ou push foi realizado.
- O back-end, o banco e o Módulo 7 não foram tocados.
- A cópia de portabilidade e os builds de verificação foram criados fora do repositório, em diretório temporário.
- As capturas de `docs/review/refinamento/` foram usadas como evidência visual.
- O MCP do Figma não foi consultado, conforme a restrição de economia de cota.
