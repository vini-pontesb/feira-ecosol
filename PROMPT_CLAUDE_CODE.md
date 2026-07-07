# Prompt para o Claude Code — Projeto Ecosol (nota máxima)

Este arquivo tem duas partes:

1. **O PROMPT** — copie e cole no Claude Code para ele construir (ou evoluir) o
   projeto do zero, atendendo a todos os requisitos.
2. **GUIA DE DEFESA E APRESENTAÇÃO** — onde cada requisito está no código e um
   roteiro para o vídeo (70% focado em código, como pede o enunciado).

---

## PARTE 1 — O PROMPT (copie tudo abaixo desta linha)

> Você é um desenvolvedor web. Crie um site completo chamado **Ecosol**, uma
> plataforma para uma **Feira de Economia Solidária**, que resolve um problema
> real: dar visibilidade a produtores/cooperativas e permitir a gestão do
> catálogo de produtos vendidos na feira. O trabalho é acadêmico (IFRJ) e será
> avaliado por funcionalidade, estética e domínio do aluno sobre o código.
> Atenda RIGOROSAMENTE a todos os requisitos abaixo — cada um vale nota.
>
> ### Stack obrigatória
> - **Node.js + ExpressJS** como framework do servidor.
> - **EJS** como engine de template (com partials reutilizáveis).
> - **CSS externo** (um arquivo `.css` em `public/css`). É PROIBIDO usar a tag
>   `<style>` ou o atributo `style=""` em qualquer HTML.
> - **JavaScript no cliente** para a tabela dinâmica.
>
> ### Estrutura de pastas
> ```
> ecosol-feira/
> ├── server.js
> ├── package.json            (scripts: "start": "node server.js"; deps: express, ejs)
> ├── data/produtores.js      (array de produtores usado no servidor)
> ├── views/
> │   ├── partials/head.ejs, header.ejs, footer.ejs
> │   ├── index.ejs, produtores.ejs, produtos.ejs, sobre.ejs, contato.ejs, 404.ejs
> └── public/
>     ├── css/estilo.css
>     ├── js/main.js
>     └── img/  (imagens SVG)
> ```
>
> ### Requisito 1 — Pelo menos 5 páginas
> Crie as rotas no Express: `/` (Home), `/produtores`, `/produtos`, `/sobre`,
> `/contato` (GET e POST), e uma página 404 para rotas inexistentes. Cada página
> renderiza um template EJS e reaproveita os partials de cabeçalho/menu/rodapé.
>
> ### Requisito 2 — Links, imagens, tabelas e formulários
> - O menu de navegação (no header) tem **links** para todas as páginas.
> - Use **imagens** (SVG) na home, nos cards de produtores e na página Sobre.
> - Tenha **tabelas**: uma na página Sobre (princípios da economia solidária,
>   renderizada pelo EJS) e a tabela principal de produtos (página Produtos).
> - Tenha **formulários**: o de contato (`/contato`, method POST) e o de
>   cadastro/edição de produto (na página Produtos).
>
> ### Requisito 3 — Renderização condicional (no EJS)
> Implemente pelo menos estes casos de `if/else` no template:
> - Marcar o item de menu **ativo** conforme a rota atual.
> - Nos cards de produtores: selo **"Orgânico"** vs **"Convencional"**, e selo
>   **"Destaque"** só quando o produtor for destaque.
> - Estoque em **3 estados**: `> 5` (disponível/verde), `1..5` (últimas
>   unidades/amarelo), `0` (sem produtos/vermelho).
> - Na página de contato: após o POST, mostrar uma **mensagem de sucesso** com os
>   dados enviados em vez do formulário.
> - Listas vazias devem exibir um aviso ("Nenhum produtor encontrado.").
>
> ### Requisito 4 — CSS externo com mais de 5 tipos de seletores
> No `estilo.css`, use e **comente** pelo menos estes tipos de seletores:
> universal (`*`), de elemento (`body`, `table`), de classe (`.card`), de ID
> (`#tabela-produtos`), de atributo (`input[type="search"]`), pseudo-classe
> (`:hover`, `:focus`, `tr:nth-child(even)`), pseudo-elemento (`::after`,
> `::selection`), combinador descendente (`.menu__lista a`), filho direto
> (`.cards > .card`) e irmão adjacente (`.campo + .campo`). Faça um layout limpo,
> responsivo (media queries), com tema verde de economia solidária.
>
> ### Requisito 5 — Tabela a partir de JSON no localStorage (o mais importante)
> Na página **Produtos**, em `public/js/main.js`:
> - Guarde um **array de produtos como JSON no `localStorage`** (chave, por ex.,
>   `ecosol:produtos`). Na primeira visita, popule com dados-semente.
> - **Renderize a tabela** lendo esse JSON do localStorage (não do servidor).
> - Implemente as quatro operações:
>   - **Inserir**: formulário adiciona um novo produto (id incremental).
>   - **Editar**: botão "Editar" carrega o produto no formulário; salvar atualiza.
>   - **Remover**: botão "Remover" exclui a linha e atualiza o localStorage.
>   - **Filtrar por busca textual**: um `<input type="search">` filtra a tabela
>     em tempo real por nome, produtor ou categoria.
> - Mostre um aviso condicional quando a busca não retornar resultados e um
>   contador de itens. Escape o HTML dos campos para evitar injeção.
>
> ### Requisito 6 — Qualidade e execução
> - `package.json` com `"start": "node server.js"` para rodar no CodeSandbox.
> - Sirva estáticos com `express.static("public")`.
> - Código comentado e organizado, para o aluno conseguir explicar cada parte.
> - Inclua um `.codesandbox/tasks.json` que rode `npm install` e `npm start`.
>
> Ao final, gere um `README.md` com instruções de execução e um checklist
> mostrando onde cada requisito foi atendido.

(fim do prompt — acima desta linha é o que você cola no Claude Code)

---

## PARTE 2 — GUIA DE DEFESA (onde está cada requisito)

Use isto para estudar e para gravar o vídeo. O enunciado pede que **~70% da
apresentação** seja sobre o código, e a nota inclui **"domínio do aluno sobre o
código"** — então saiba explicar cada item abaixo.

### Onde cada requisito está

| Requisito | Arquivo(s) | O que apontar |
|---|---|---|
| Framework (Express) | `server.js` | `express()`, middlewares, `app.get/post`, `app.listen` |
| Engine de template (EJS) | `server.js` (`app.set('view engine','ejs')`) + `views/*.ejs` | `res.render`, `<%= %>`, `<%- include() %>` |
| 5+ páginas | `server.js` rotas + `views/` | 6 páginas no total (5 + 404) |
| Links / imagens / tabelas / formulários | `partials/header.ejs`, `index.ejs`, `sobre.ejs`, `produtos.ejs`, `contato.ejs` | menu, `<img>`, `<table>`, `<form>` |
| CSS externo | `views/partials/head.ejs` (`<link rel="stylesheet">`) + `public/css/estilo.css` | nenhum `style` inline no projeto |
| 5+ seletores CSS | `public/css/estilo.css` (topo comentado) | 10 tipos listados e comentados |
| Renderização condicional | `header.ejs` (menu ativo), `index.ejs`/`produtores.ejs` (selos e estoque), `contato.ejs` (sucesso) | blocos `<% if %>` |
| Tabela via JSON no localStorage | `public/js/main.js` + `views/produtos.ejs` | `localStorage`, `JSON.parse/stringify`, inserir/editar/remover/buscar |
| Problema real | tema todo | gestão de catálogo de uma feira solidária |
| Bônus (framework) | Express + EJS | critério de bonificação do enunciado |

### Os 10 tipos de seletores CSS (para citar de cor)
1. Universal `*` · 2. Elemento `body`, `table` · 3. Classe `.card` ·
4. ID `#tabela-produtos` · 5. Atributo `input[type="search"]` ·
6. Pseudo-classe `:hover`, `tr:nth-child(even)` · 7. Pseudo-elemento `::after`,
`::selection` · 8. Descendente `.menu__lista a` · 9. Filho direto `.cards > .card` ·
10. Irmão adjacente `.campo + .campo`.

### Roteiro sugerido para o vídeo (15–30 min)
1. **(2 min) Problema e solução** — o que é economia solidária e por que a
   plataforma ajuda (demonstre navegando pelas páginas).
2. **(3 min) Arquitetura** — abra o `server.js`: Express, EJS, rotas, estáticos.
   Explique o fluxo requisição → `res.render` → template.
3. **(4 min) Templates EJS e renderização condicional** — mostre os partials,
   o `include`, e os `if/else` (menu ativo, selos, estoque, sucesso do contato).
4. **(4 min) CSS** — abra o `estilo.css`, mostre o comentário do topo e aponte
   cada tipo de seletor no código real.
5. **(6 min) A tabela com localStorage** (parte mais valiosa) — abra
   `public/js/main.js` e demonstre AO VIVO: inserir um produto, editar, remover,
   buscar; depois recarregue a página para provar que o localStorage persistiu.
   Explique `carregarProdutos`, `salvarProdutos`, `renderizarTabela` e o filtro.
6. **(2 min) Formulário de contato** — envie e mostre a tela condicional de sucesso.
7. **(1 min) Fechamento** — checklist dos requisitos e o link do CodeSandbox.

### Perguntas que o professor pode fazer (esteja preparado)
- *"Por que localStorage e não banco de dados?"* — É um requisito do trabalho;
  o localStorage guarda o JSON no navegador e persiste entre recarregamentos
  sem servidor de dados.
- *"O que é renderização condicional?"* — O template decide o que exibir em
  tempo de renderização (`<% if %>`), ex.: mostrar o selo "Orgânico" só quando
  `produtor.organico` for verdadeiro.
- *"Diferença entre `<%= %>` e `<%- %>`?"* — `<%= %>` escapa HTML (seguro para
  texto); `<%- %>` injeta HTML sem escapar (usado nos `include`).
- *"Como o Express serve o CSS?"* — `express.static('public')` expõe a pasta
  `public`, e o `<link>` aponta para `/css/estilo.css`.

### Entrega (não esqueça)
1. Suba o projeto no **CodeSandbox** (passo a passo no `README.md`).
2. **Compartilhe** o sandbox com **luiz.oliveira@ifrj.edu.br**.
3. Grave o **vídeo de 15–30 min** com ~70% focado no código.
4. Prazo: **10/07**.
