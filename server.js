/**
 * Ecosol - Plataforma da Feira de Economia Solidária
 * Servidor Express + template engine EJS.
 *
 * Requisitos atendidos por este arquivo:
 *  - Uso obrigatório de framework (ExpressJS)
 *  - Uso de engine de template (EJS)
 *  - Arquivos estáticos servidos de /public (CSS externo, JS, imagens)
 *  - Mais de 5 rotas/páginas
 *  - Renderização condicional feita nas views a partir de dados do servidor
 */

const express = require("express");
const path = require("path");

const produtores = require("./data/produtores");

const app = express();
const PORT = process.env.PORT || 3000;

// ---- Configuração da engine de template EJS ----
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// ---- Middlewares ----
// Servir arquivos estáticos (CSS externo, JS do cliente, imagens)
app.use(express.static(path.join(__dirname, "public")));
// Ler dados de formulários (página de contato)
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Torna o ano atual e o item de menu ativo disponíveis para todas as views
app.use((req, res, next) => {
  res.locals.anoAtual = new Date().getFullYear();
  res.locals.rotaAtual = req.path;
  next();
});

// =====================================================================
// ROTAS / PÁGINAS
// =====================================================================

// Página 1 - Home
app.get("/", (req, res) => {
  const destaques = produtores.filter((p) => p.destaque);
  res.render("index", {
    titulo: "Início",
    destaques,
    totalProdutores: produtores.length
  });
});

// Página 2 - Produtores (catálogo com renderização condicional)
app.get("/produtores", (req, res) => {
  const categoria = req.query.categoria || "todas";
  const lista =
    categoria === "todas"
      ? produtores
      : produtores.filter((p) => p.categoria === categoria);

  const categorias = [...new Set(produtores.map((p) => p.categoria))];

  res.render("produtores", {
    titulo: "Produtores",
    produtores: lista,
    categorias,
    categoriaSelecionada: categoria
  });
});

// Página 3 - Produtos (tabela CRUD renderizada a partir de JSON no localStorage)
app.get("/produtos", (req, res) => {
  res.render("produtos", {
    titulo: "Gestão de Produtos"
  });
});

// Página 4 - Sobre a economia solidária
app.get("/sobre", (req, res) => {
  const principios = [
    {
      nome: "Autogestão",
      texto: "As decisões são tomadas coletivamente por quem trabalha."
    },
    {
      nome: "Cooperação",
      texto: "A lógica é de colaboração no lugar da competição."
    },
    {
      nome: "Comércio justo",
      texto: "Preço justo para quem produz e para quem consome."
    },
    {
      nome: "Sustentabilidade",
      texto: "Respeito ao meio ambiente e às futuras gerações."
    }
  ];
  res.render("sobre", { titulo: "Sobre", principios });
});

// Página 5 - Contato (formulário)
app.get("/contato", (req, res) => {
  res.render("contato", {
    titulo: "Contato",
    enviado: false,
    dados: null
  });
});

// Recebe o POST do formulário de contato -> renderização condicional de "sucesso"
app.post("/contato", (req, res) => {
  const { nome, email, assunto, mensagem } = req.body;
  const dados = { nome, email, assunto, mensagem };
  res.render("contato", {
    titulo: "Contato",
    enviado: true,
    dados
  });
});

// Página 404 personalizada
app.use((req, res) => {
  res.status(404).render("404", { titulo: "Página não encontrada" });
});

// =====================================================================
app.listen(PORT, () => {
  console.log(`✅ Ecosol rodando em http://localhost:${PORT}`);
});
