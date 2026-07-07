# Ecosol — Plataforma da Feira de Economia Solidária

Trabalho de Desenvolvimento Web (IFRJ). Site que resolve um problema real:
dar visibilidade aos produtores da **economia solidária** e oferecer uma
ferramenta simples para gerenciar o catálogo de produtos vendidos na feira.

Stack: **Node.js + Express** (framework) + **EJS** (engine de template) +
**CSS externo** + **JavaScript** com **localStorage**.

---

## Como rodar localmente

```bash
npm install
npm start
```

Acesse: http://localhost:3000

---

## Como publicar no CodeSandbox (entrega)

1. Acesse https://codesandbox.io e crie uma conta (ou entre com o GitHub/Google).
2. Clique em **Create** → **Import project** → aba **"Upload"** e arraste a
   pasta `ecosol-feira` inteira (ou suba o `.zip` e o CodeSandbox descompacta).
   - Alternativa: use o template Node do CodeSandbox e cole os arquivos.
3. O CodeSandbox roda `npm install` e `npm start` automaticamente (ver
   `.codesandbox/tasks.json`). O site abre na janela de preview.
4. Clique em **Share** (canto superior direito) → em **"Invite people"**
   adicione o e-mail **luiz.oliveira@ifrj.edu.br** com permissão de leitura,
   e copie também o link público do sandbox para colocar na entrega.

> Observação: o `package.json` já define `"start": "node server.js"`, então o
> CodeSandbox sabe como iniciar o servidor.

---

## Mapa do projeto

```
ecosol-feira/
├── server.js              # Servidor Express + rotas (6 páginas)
├── package.json           # Dependências (express, ejs) e script start
├── .codesandbox/
│   └── tasks.json         # Faz o CodeSandbox rodar npm start
├── data/
│   └── produtores.js      # Dados do servidor (usados na renderização condicional)
├── views/                 # Templates EJS
│   ├── partials/          # head, header (menu), footer reutilizados
│   ├── index.ejs          # Página 1 — Home
│   ├── produtores.ejs     # Página 2 — Catálogo (filtro + condicionais)
│   ├── produtos.ejs       # Página 3 — Tabela CRUD (localStorage)
│   ├── sobre.ejs          # Página 4 — Sobre (tabela)
│   ├── contato.ejs        # Página 5 — Formulário (condicional de sucesso)
│   └── 404.ejs            # Página de erro
└── public/                # Arquivos estáticos
    ├── css/estilo.css     # CSS EXTERNO (único), 10 tipos de seletores
    ├── js/main.js         # CRUD da tabela via localStorage + busca
    └── img/               # Imagens (SVG)
```

## Checklist dos requisitos

- [x] Site com pelo menos 5 páginas (Home, Produtores, Produtos, Sobre, Contato + 404)
- [x] Links, imagens, tabelas e formulários
- [x] Framework obrigatório — **ExpressJS**
- [x] Engine de template — **EJS**
- [x] CSS **externo** (nenhum `<style>` ou atributo `style`)
- [x] Mais de 5 tipos de seletores CSS (ver comentário no topo de `estilo.css`)
- [x] Renderização condicional (menu ativo, selos, estados de estoque, sucesso do form)
- [x] Tabela renderizada a partir de **JSON no localStorage**, com **inserir,
      editar, remover e filtrar por busca textual**
- [x] Resolve um problema **real e prático** (gestão de catálogo da feira)

Veja `PROMPT_CLAUDE_CODE.md` para o passo a passo de onde cada requisito é
atendido e o roteiro sugerido para a apresentação em vídeo.
