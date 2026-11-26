# Drip Store — Front-end (Entrega Independente)

Aplicação front-end de e-commerce de produtos esportivos desenvolvida com base nas especificações oficiais da Digital College (`projeto-digital-store`). Esta entrega é independente: funciona sem back-end, Express, MySQL ou qualquer servidor, usando dados simulados locais.

---

## Objetivo Acadêmico

Demonstrar domínio de React com Vite, React Router DOM, Axios e CSS puro, implementando as sete páginas e onze componentes obrigatórios do front-end, com suporte a modo simulado (`mock`) e modo integrado com API (`api`).

---

## Tecnologias Utilizadas

| Tecnologia                  | Versão  | Uso                                      |
| --------------------------- | ------- | ---------------------------------------- |
| React                       | 18.3.1  | Interface de usuário                     |
| Vite                        | 6.4.6   | Build tool e servidor de desenvolvimento |
| React Router DOM            | 6.28.0  | Roteamento SPA                           |
| Axios                       | 1.7.9   | Cliente HTTP (modo `api`)                |
| Vitest                      | 4.1.12  | Testes automatizados                     |
| @testing-library/react      | 16.3.3  | Testes de componentes React              |
| @testing-library/user-event | 14.6.13 | Simulação de interações do usuário       |
| @axe-core/playwright        | 4.14.1  | Auditoria de acessibilidade              |
| ESLint                      | 9.17.0  | Análise estática de código               |
| Prettier                    | 3.4.2   | Formatação de código                     |

CSS puro, sem frameworks visuais (sem Tailwind, styled-components ou CSS-in-JS).

---

## Pré-requisitos

- **Node.js** (versão LTS recomendada; validado localmente em Node `v26.13.1`)
- **npm** (no Windows PowerShell, utilize `npm.cmd` e `npx.cmd`)

Não é necessário instalar MySQL, Express ou qualquer serviço de back-end.

---

## Instalação

```bash
# Copie o repositório para outra máquina
cd drip-store-frontend

# Instale as dependências
npm ci

# No Windows PowerShell, use:
# npm.cmd ci
```

---

## Execução

### Modo simulado (padrão — sem back-end)

```bash
npm run dev
# ou no Windows PowerShell:
# npm.cmd run dev
```

O Vite iniciará um servidor de desenvolvimento. Abra o endereço exibido (por padrão `http://localhost:5173`).

Navegue pelas páginas:

- `/` — Home (galeria de campanha, coleções em destaque, produtos em alta, oferta especial)
- `/products` — Listagem de produtos (busca, filtros, ordenação, paginação)
- `/product/:id` — Detalhe do produto (galeria, opções, BuyBox, recomendados)
- `/categories` — Catálogo de categorias
- `/login` — Login (validação local, sem autenticação)
- `/register` — Cadastro (validação local, sem criação de conta)
- `/orders` — Meus Pedidos (estado vazio)

### Modo integrado com API

Para integrar com a API real, copie `.env.example` para `.env` e configure:

```dotenv
VITE_DATA_MODE=api
VITE_API_URL=http://localhost:3000
```

Em seguida, reinicie o Vite. O front-end consultará `/v1/product` e `/v1/category` da API Express. Uma API indisponível resulta em estado de erro na interface, sem troca automática para dados simulados.

---

## Build de Produção

```bash
npm run build
# ou no Windows PowerShell:
# npm.cmd run build
```

Gera a pasta `dist/` com os arquivos estáticos otimizados para deploy.

---

## Testes

```bash
npm test
# ou no Windows PowerShell:
# npm.cmd run test
```

Executa todos os 28 testes Vitest em 6 arquivos de teste.

### Outros scripts de qualidade

| Script                  | Descrição                                           |
| ----------------------- | --------------------------------------------------- |
| `npm run lint`          | Executa ESLint                                      |
| `npm run format:check`  | Verifica formatação Prettier                        |
| `npm run format`        | Aplica formatação Prettier                          |
| `npm run build`         | Gera build de produção com Vite                     |
| `npm run preview`       | Preview do build de produção                        |
| `npm run review:chrome` | Validação visual no Chrome (7 páginas × 5 larguras) |

---

## Estrutura de Pastas

```
drip-store-frontend/
├── public/              # Assets estáticos (imagens do catálogo)
│   └── catalog/         # Slides, coleções, miniaturas, imagens de detalhe
│       └── studio/      # Fotos de estúdio (WebP com transparência)
├── src/
│   ├── assets/          # SVGs de marca, redes sociais, carrinho, setas, estrela
│   ├── components/      # 13 componentes React compartilhados
│   ├── pages/           # 7 páginas da aplicação
│   ├── routes.jsx       # Definição de rotas do React Router
│   ├── App.jsx          # Componente raiz com RouterProvider
│   ├── main.jsx         # Ponto de entrada da aplicação
│   └── styles/          # Tokens CSS e estilos da loja virtual
│       ├── global.css   # Variáveis CSS e estilos globais
│       └── storefront.css # Estilos específicos das páginas
├── tests/               # 6 arquivos de teste Vitest (38 testes)
├── docs/                # Documentação acadêmica do front-end
│   ├── DESIGN_SYSTEM.md
│   ├── FIGMA.md
│   ├── FRONTEND_AUDIT.md
│   └── CHECKLIST.md
├── scripts/             # Scripts utilitários (review, prepare-studio)
├── index.html           # Página HTML de entrada do Vite
├── package.json         # Dependências e scripts
├── package-lock.json    # Lockfile para instalação reproduzível
├── vite.config.js       # Configuração do Vite e Vitest
├── eslint.config.js     # Configuração do ESLint
├── .prettierrc          # Configuração do Prettier
├── .prettierignore      # Arquivos ignorados pelo Prettier
├── .env.example         # Modelo de variáveis de ambiente
└── .gitignore           # Arquivos ignorados pelo Git
```

---

## Páginas Disponíveis

| Página       | Rota           | Descrição                                                                     |
| ------------ | -------------- | ----------------------------------------------------------------------------- |
| Home         | `/`            | Galeria de campanha 1440×681, 3 coleções, 8 produtos em alta, oferta especial |
| Listagem     | `/products`    | Busca, filtros por categoria e preço, ordenação, paginação (9 itens/página)   |
| Detalhe      | `/product/:id` | Galeria 700×570, miniaturas, BuyBox, opções, recomendados                     |
| Categorias   | `/categories`  | Grade de cartões de categoria com link filtrado                               |
| Login        | `/login`       | Formulário de acesso com validação local                                      |
| Cadastro     | `/register`    | Formulário de cadastro com confirmação de senha                               |
| Meus Pedidos | `/orders`      | Estado vazio com CTA para o catálogo                                          |
| 404          | `*`            | Página não encontrada com retorno à home                                      |

---

## Componentes Implementados

| Componente       | Propriedades Principais                                                                              |
| ---------------- | ---------------------------------------------------------------------------------------------------- |
| `Logo`           | `variant` (`header` ou `footer`), 253×44                                                             |
| `Header`         | Busca com lupa, links de conta, carrinho, navegação                                                  |
| `Footer`         | Logo, descrição, redes sociais, grupos de links, copyright                                           |
| `Layout`         | `children`, cabeçalho, skip link, `main`, rodapé                                                     |
| `Section`        | `title`, `titleAlign` (`left`/`center`), `link`, `children`                                          |
| `Gallery`        | `images`, `width`, `height`, `radius`, `showThumbs`, `showDots`                                      |
| `ProductCard`    | `image`/`imagem`, `name`, `category`, `price`, `priceDiscount`, `id`                                 |
| `ProductListing` | `products`, lista semântica com estado vazio                                                         |
| `FilterGroup`    | `title`, `inputType`, `options`, `onChange`, `selected`                                              |
| `ProductOptions` | `options`, `shape` (`square`/`circle`), `type` (`text`/`color`), `radius`                            |
| `BuyBox`         | `name`, `reference`, `stars`, `rating`, `price`, `priceDiscount`, `description`, `children`, `onBuy` |
| `Price`          | `price`, `priceDiscount`, formatação BRL                                                             |
| `CategoryIcon`   | `name`, ícone linear genérico por categoria                                                          |

---

## Funcionalidades

- **Busca**: busca por texto com Enter ou clique, preserva caracteres especiais, URL com `?filter=`
- **Filtros**: categoria (múltipla) e faixa de preço original, combinados
- **Ordenação**: menor preço, maior preço, ordem do catálogo (global antes da paginação)
- **Paginação**: 9 itens por página, anterior/próxima, retorno à página 1 ao filtrar
- **Estados**: carregamento, vazio, erro, sem resultados
- **Galeria**: navegação por setas, miniaturas, pontos, seleção com borda, acessível por teclado
- **Opções de produto**: tamanho (texto quadrado) e cor (círculo), seleção exclusiva
- **Acessibilidade**: skip link, foco visível, navegação por teclado, ARIA labels, contraste documentado
- **Responsividade**: breakpoints em 54 rem e 30 rem, grades fluidas, menu móvel

---

## Modos de Dados

### Modo `mock` (padrão na entrega independente)

- Dados fictícios locais: 13 produtos, 2 categorias
- Sem chamadas à API, sem Express, sem MySQL
- Avaliações rotuladas como "Avaliações fictícias"
- Ideal para avaliação acadêmica sem dependências externas

### Modo `api` (integração)

- Cliente Axios centralizado com `VITE_API_URL`
- Contratos `/v1/product/search`, `/v1/product/:id`, `/v1/category/search`, `/v1/category/:id`
- Erro de rede sobe para o error boundary, sem fallback para mock
- Não inventa avaliações nem dados ausentes da API

---

## Referência Oficial

- [projeto-digital-store](https://github.com/digitalcollegebr/projeto-digital-store) — especificações oficiais da Digital College
- Referências visuais: `docs/figma/` (PNGs de home, listagem e detalhe)

---

## Limitações Conhecidas

1. **React Router v6** tem 2 vulnerabilidades moderadas (`GHSA-wrjc-x8rr-h8h6`, `GHSA-337j-9hxr-rhxg`); correção exigiria migração para v7 (breaking change)
2. **Família tipográfica**: usa `Inter, system-ui` sem confirmação de fonte oficial do Figma
3. **Assets**: imagens são adaptações dos assets acadêmicos disponíveis, não os modelos exatos do protótipo Figma
4. **Login/cadastro**: validação local apenas, sem autenticação real nem criação de conta
5. **Modo `api`**: requer back-end rodando em `http://localhost:3000` com CORS configurado para a origem do front-end
6. **Mobile**: sem PNGs mobile no Figma; adaptação a 375 px verificada quanto a overflow e legibilidade, não fidelidade pixel a pixel

---

## Resultados da Validação

| Verificação              | Resultado                                      |
| ------------------------ | ---------------------------------------------- |
| Testes Vitest            | 38/38 aprovados (6 arquivos)                   |
| ESLint                   | Sem erros ou avisos                            |
| Prettier                 | Todos os arquivos formatados                   |
| Build Vite               | 124 módulos, `dist` gerado, exit 0             |
| `npm audit`              | 2 moderadas, 0 altas, 0 críticas               |
| Modo `mock` independente | Sem chamadas à API, 0 dependências de back-end |

### Correções Implementadas

- **Modo catálogo padrão (`mock`):** quando `VITE_DATA_MODE` não está definido, a aplicação inicia automaticamente em modo simulado, sem depender de Express, MySQL ou arquivo `.env` real. O modo `api` é ativado somente mediante configuração explícita.
- **Pesquisa sem acentos:** o mecanismo de busca do modo mock utiliza normalização Unicode (NFD com remoção de marcas diacríticas), ignorando diferenças de acento, case, espaços nas extremidades e permitindo pesquisas parciais por nome e descrição.
