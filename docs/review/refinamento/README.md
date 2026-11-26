# Revisão visual — refinamento do front-end

Capturas de página inteira no Chrome, modo `mock`. As [referências desktop](../../figma/) e as [capturas anteriores](../module-6/) foram preservadas.

| Página       | Desktop (1440 px)              | Mobile (375 px)               |
| ------------ | ------------------------------ | ----------------------------- |
| Home         | [Ver](home-1440.jpg)           | [Ver](home-375.jpg)           |
| Produtos     | [Ver](products-1440.jpg)       | [Ver](products-375.jpg)       |
| Detalhe      | [Ver](product-detail-1440.jpg) | [Ver](product-detail-375.jpg) |
| Categorias   | [Ver](categories-1440.jpg)     | [Ver](categories-375.jpg)     |
| Login        | [Ver](login-1440.jpg)          | [Ver](login-375.jpg)          |
| Cadastro     | [Ver](register-1440.jpg)       | [Ver](register-375.jpg)       |
| Meus pedidos | [Ver](orders-1440.jpg)         | [Ver](orders-375.jpg)         |

**Reprodução:** em `web/`, execute `npm run review:chrome` com Google Chrome instalado. O roteiro verifica imagens e largura em 320, 375, 768, 1024 e 1440 px, verifica contraste textual nas duas larguras capturadas e exercita a navegação por categoria, filtros, ordenação, seleção de foto/tamanho/cor e formulário de login.

**Qualidade:** 24 testes Vitest/RTL aprovados (17 anteriores + 7 novos), ESLint, Prettier e build aprovados. Em verificação separada com resposta HTTP controlada no modo `api`, o detalhe usou apenas a imagem retornada e não exibiu avaliação; uma falha de rede exibiu erro sem produtos mock. Essa verificação não utilizou o banco nem mediu o serviço publicado.
