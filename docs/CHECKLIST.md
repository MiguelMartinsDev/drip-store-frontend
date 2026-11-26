# Checklist de Progresso — Drip Store

## Módulo 0 — Setup Inicial e Documentação Base

- [x] Verificar ambiente (Node.js, npm.cmd, Git, MySQL)
- [x] Levantar requisitos oficiais (`projeto-backend` e `projeto-digital-store`)
- [x] Criar diretório `C:\Projetos\drip-store` com `api/`, `web/` e `docs/`
- [x] Inicializar repositório Git (`main`) e criar `.gitignore`
- [x] Configurar scripts na raiz (`dev:api`, `dev:web`, `test:api`, `lint:api`, `lint:web`, `build:web`)
- [x] Configurar `package.json`, `package-lock.json`, `.env.example`, ESLint e Prettier em `api/` e `web/`
- [x] Configurar `.sequelizerc` e `jest.config.js` em `api/`
- [x] Criar documentos em `docs/` (`REQUIREMENTS.md`, `ARCHITECTURE.md`, `CHECKLIST.md`, `DECISIONS.md`, `LEARNING.md`) e `README.md`
- [x] Validar lint, teste inicial da API (Jest + Supertest) e build inicial do Web (Vite)

## Módulo 1 — Banco de Dados MySQL, Sequelize 6 e Migrations

- [x] Reexecutar diagnóstico do MySQL 8.4 LTS (`MySQL84` ativo, porta `3306` aberta, binário `8.4.13`)
- [x] Ajustar portabilidade dos scripts na raiz (`npm --prefix`), conferir `.gitignore` e executar `npm audit`
- [x] Configurar `src/config/database.js` (com `dotenv` no topo e ambientes `development`/`test`) e `src/database/index.js`
- [x] Criar 6 migrations reversíveis (`users`, `categories`, `products`, `product_images`, `product_options`, `product_categories`) com `DECIMAL(10,2)`, índices, PKs, FKs e `utf8mb4`
- [x] Criar os 6 models Sequelize e associações (`1:N` e `N:N`) sem `sequelize.sync({ force: true })`
- [x] Criar suíte de testes de banco (`api/tests/database.test.js`) e diagrama ER em `docs/DATABASE.md`
- [x] Confirmar conexão local de `drip_store_user` com `drip_store_dev` e `drip_store_test` usando `api/.env`
- [x] Validar as seis migrations: `db:migrate` confirmou desenvolvimento atualizado; `db:migrate:undo:test` e `db:migrate:test` reverteram e reaplicaram todas no banco de testes vazio. Os cinco testes de `tests/database.test.js` passaram após a reaplicação.

## Módulo 2 — Autenticação (JWT + Bcrypt) e CRUD de Usuários

- [x] Hash bcrypt e JWT HS256 com validade configurável
- [x] Autenticação Bearer, autorização do titular e limite de falhas de login por IP
- [x] Cadastro, login, leitura pública, alteração e exclusão de usuários
- [x] Validação por lista de campos, confirmação de senha, limite em bytes e erros centralizados
- [x] 46 testes aprovados (6 anteriores + 40 novos), lint e Prettier de API e web, build Vite e conferência das migrations
- [x] Auditorias de API e web analisadas em [SECURITY.md](SECURITY.md); `.env` ignorado pelo Git
- [x] [Roteiro Postman](AUTHENTICATION.md) com casos de sucesso e de acesso negado

## Módulo 3 — CRUD de Categorias e Produtos

- [x] CRUD de categorias (`GET /v1/category/search`, `GET /v1/category/:id`, `POST`, `PUT`, `DELETE`)
- [x] CRUD de produtos (`GET /v1/product/search`, `GET /v1/product/:id`, `POST`, `PUT`, `DELETE`)
- [x] Suporte transacional a imagens (Base64/URL/caminho), opções e relacionamento N:N com categorias
- [x] Pesquisa, filtros combinados, projeção, paginação e testes de integração de rollback e controle de acesso
- [x] 82 testes em cinco suítes aprovados (46 anteriores e 36 do catálogo); lint e Prettier de API e web, build Vite e auditorias verificados
- [x] Revisão complementar contra as seções 03 e 04 do README oficial: PUT de imagem por ID com Base64 sem `type`, validação em lote dos itens do produto e limpeza sem apagar upload ainda referenciado
- [x] Seed opcional aplicado, conferido e revertido apenas em `drip_store_test`: 5 categorias, 20 produtos, 25 vínculos, 40 opções e 20 referências ao PNG local. Listagem completa medida: 6 SELECTs tanto para 1 quanto para 20 produtos, sem IDs duplicados
- [x] 84/84 testes aprovados (82 preservados + 2 novos); ESLint e Prettier de API e web e build web aprovados. Auditorias: 9 alertas moderados na API e 2 na web; `.env` ignorado e fora do índice
- [x] [Comandos do seeder e exemplos de sucesso/erro no Postman](CATALOG.md) e [risco de escrita por qualquer conta autenticada](SECURITY.md) documentados

## Módulo 4 — Testes (Jest + Supertest) e Documentação (Swagger)

- [x] 90 testes aprovados em seis suítes: 89 cenários anteriores e uma regressão da representação padrão e da projeção da flag de menu dos produtos; apenas `drip_store_test` para os testes
- [x] Swagger UI em `/api-docs` e OpenAPI 3.0.3 em `/api-docs.json`; 15 operações de negócio e `GET /health`, conferidas contra o Express
- [x] Coleção Postman v2.1 e ambiente local sem credenciais em [postman/](postman/); execução Newman: 16 requisições, 35 asserções, zero falhas
- [x] [Adequação acadêmica sincronizada e revalidada](ACADEMIC_AUDIT.md): 19 dos 22 requisitos atendidos integralmente e três divergências justificadas
- [x] [Guia da API](API.md), README da API, notas de aprendizado e limitações de segurança atualizados
- [x] ESLint e Prettier de API e web, build Vite e status das seis migrations conferidos. Auditoria: oito moderados na API e dois na web, nenhum alto ou crítico. `.env` ignorado e fora do índice Git

## Módulo 5 — Front-end: Fundação, Tokens do Figma e Componentes Base

- [x] Inventariar páginas/frames pelo MCP e importar os 9 SVGs e as 21 imagens oficiais do repositório acadêmico
- [x] Centralizar tokens CSS e implementar `Logo`, `Header`, `Footer`, `Layout`, `Section`, `Gallery`, `ProductCard`, `ProductListing`, `FilterGroup`, `ProductOptions` e `BuyBox`
- [x] Preparar rotas, adaptadores `api`/`mock`, estados de leitura e rota desconhecida
- [x] Validar 11 testes web, ESLint, Prettier, build Vite e navegação no Chrome (320, 375, 768 e 1440 px)
- [ ] Validar fonte, medidas internas, variantes e equivalências mobile com as evidências ainda indisponíveis no Figma (ver [FIGMA.md](FIGMA.md))

## Módulo 6 — Front-end: Vitrine, Listagem e Detalhe do Produto

- [x] Compor home, listagem e detalhe com os componentes do Módulo 5, incluindo oferta, galeria, opções e recomendados
- [x] Integrar pesquisa, filtros por categoria e preço, ordenação global e paginação nos modos `mock` e `api`
- [x] Preservar os 11 testes anteriores; 6 novos cenários das páginas. ESLint, Prettier e build aprovados
- [x] Conferir Chrome em 320/375/768/1024/1440 px, gerar seis [capturas](review/module-6/) e confrontar a composição desktop com as referências em `docs/figma/`

## Módulo 7 — Front-end: Autenticação e Validação Ponta a Ponta

- [ ] Páginas de Login e Cadastro integradas à API
- [ ] Estados de carregamento, erro, ausência de resultados e responsividade
- [ ] Revisão geral de testes, lint e documentação
