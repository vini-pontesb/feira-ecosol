/**
 * Ecosol - main.js
 * Lógica de cliente da página de Produtos:
 *  - Armazena um array de produtos (JSON) no localStorage
 *  - Renderiza a tabela a partir desse JSON
 *  - Permite INSERIR, EDITAR, REMOVER produtos
 *  - Permite FILTRAR por busca textual (nome, produtor, categoria)
 *
 * Também contém um pequeno realce do menu ativo (roda em todas as páginas).
 */

(function () {
  "use strict";

  const CHAVE_STORAGE = "ecosol:produtos";

  // Elementos da página de produtos (podem não existir nas outras páginas)
  const form = document.getElementById("form-produto");
  const corpoTabela = document.getElementById("tabela-corpo");
  const campoBusca = document.getElementById("busca");
  const avisoVazio = document.getElementById("tabela-vazia");
  const contador = document.getElementById("contador");
  const formTitulo = document.getElementById("form-titulo");
  const btnSalvar = document.getElementById("btn-salvar");
  const btnCancelar = document.getElementById("btn-cancelar");
  const btnLimparTudo = document.getElementById("btn-limpar-tudo");

  // Se não estivermos na página de produtos, encerra aqui.
  if (!form || !corpoTabela) {
    return;
  }

  // -------------------------------------------------------------
  // Dados iniciais (semente) — só usados na primeira visita.
  // -------------------------------------------------------------
  const SEMENTE = [
    { id: 1, nome: "Alface crespa", produtor: "Sítio Raízes da Terra", categoria: "Hortaliças", preco: 3.5, estoque: 40, organico: true },
    { id: 2, nome: "Mel silvestre 500g", produtor: "Colmeia Coletiva", categoria: "Mel e Derivados", preco: 28.0, estoque: 15, organico: true },
    { id: 3, nome: "Pão de fermentação natural", produtor: "Pão & Partilha", categoria: "Panificação", preco: 18.0, estoque: 22, organico: false },
    { id: 4, nome: "Vaso de cerâmica", produtor: "Artesãs do Barro", categoria: "Artesanato", preco: 45.0, estoque: 6, organico: false }
  ];

  // -------------------------------------------------------------
  // Persistência no localStorage
  // -------------------------------------------------------------
  function carregarProdutos() {
    const bruto = localStorage.getItem(CHAVE_STORAGE);
    if (!bruto) {
      localStorage.setItem(CHAVE_STORAGE, JSON.stringify(SEMENTE));
      return SEMENTE.slice();
    }
    try {
      return JSON.parse(bruto);
    } catch (e) {
      console.warn("JSON inválido no localStorage, recriando.", e);
      localStorage.setItem(CHAVE_STORAGE, JSON.stringify(SEMENTE));
      return SEMENTE.slice();
    }
  }

  function salvarProdutos(lista) {
    localStorage.setItem(CHAVE_STORAGE, JSON.stringify(lista));
  }

  function proximoId(lista) {
    return lista.reduce((max, p) => Math.max(max, p.id), 0) + 1;
  }

  // -------------------------------------------------------------
  // Renderização da tabela (com filtro de busca aplicado)
  // -------------------------------------------------------------
  function formatarPreco(valor) {
    return "R$ " + Number(valor).toFixed(2).replace(".", ",");
  }

  function renderizarTabela() {
    const produtos = carregarProdutos();
    const termo = (campoBusca.value || "").trim().toLowerCase();

    // FILTRO por busca textual
    const filtrados = produtos.filter(function (p) {
      const alvo = (p.nome + " " + p.produtor + " " + p.categoria).toLowerCase();
      return alvo.indexOf(termo) !== -1;
    });

    corpoTabela.innerHTML = "";

    // Renderização condicional: mensagem de vazio
    if (filtrados.length === 0) {
      avisoVazio.hidden = false;
    } else {
      avisoVazio.hidden = true;
    }

    filtrados.forEach(function (p) {
      const tr = document.createElement("tr");

      const selo = p.organico
        ? '<span class="selo selo--organico">Sim</span>'
        : '<span class="selo selo--comum">Não</span>';

      tr.innerHTML =
        "<td data-rotulo='Produto'>" + escapar(p.nome) + "</td>" +
        "<td data-rotulo='Produtor'>" + escapar(p.produtor) + "</td>" +
        "<td data-rotulo='Categoria'>" + escapar(p.categoria) + "</td>" +
        "<td data-rotulo='Preço'>" + formatarPreco(p.preco) + "</td>" +
        "<td data-rotulo='Estoque'>" + Number(p.estoque) + "</td>" +
        "<td data-rotulo='Orgânico'>" + selo + "</td>" +
        "<td data-rotulo='Ações' class='acoes'>" +
          "<button type='button' class='botao-mini botao-mini--editar' data-editar='" + p.id + "'>Editar</button>" +
          "<button type='button' class='botao-mini botao-mini--remover' data-remover='" + p.id + "'>Remover</button>" +
        "</td>";

      corpoTabela.appendChild(tr);
    });

    contador.textContent =
      filtrados.length + " produto(s)" +
      (termo ? " (filtrando por \"" + campoBusca.value + "\")" : "");
  }

  // Evita HTML injetado quebrando a tabela
  function escapar(texto) {
    const div = document.createElement("div");
    div.textContent = texto;
    return div.innerHTML;
  }

  // -------------------------------------------------------------
  // INSERIR / EDITAR (submit do formulário)
  // -------------------------------------------------------------
  form.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const id = document.getElementById("produto-id").value;
    const produto = {
      nome: document.getElementById("nome").value.trim(),
      produtor: document.getElementById("produtor").value.trim(),
      categoria: document.getElementById("categoria").value,
      preco: parseFloat(document.getElementById("preco").value),
      estoque: parseInt(document.getElementById("estoque").value, 10),
      organico: document.getElementById("organico").checked
    };

    const produtos = carregarProdutos();

    if (id) {
      // EDITAR
      const indice = produtos.findIndex((p) => String(p.id) === String(id));
      if (indice !== -1) {
        produto.id = produtos[indice].id;
        produtos[indice] = produto;
      }
    } else {
      // INSERIR
      produto.id = proximoId(produtos);
      produtos.push(produto);
    }

    salvarProdutos(produtos);
    resetarFormulario();
    renderizarTabela();
  });

  // -------------------------------------------------------------
  // Delegação de eventos para EDITAR e REMOVER
  // -------------------------------------------------------------
  corpoTabela.addEventListener("click", function (evento) {
    const alvo = evento.target;

    // REMOVER
    if (alvo.dataset.remover) {
      const id = alvo.dataset.remover;
      const produtos = carregarProdutos().filter(
        (p) => String(p.id) !== String(id)
      );
      salvarProdutos(produtos);
      renderizarTabela();
      return;
    }

    // EDITAR — carrega os dados no formulário
    if (alvo.dataset.editar) {
      const id = alvo.dataset.editar;
      const produto = carregarProdutos().find(
        (p) => String(p.id) === String(id)
      );
      if (produto) {
        document.getElementById("produto-id").value = produto.id;
        document.getElementById("nome").value = produto.nome;
        document.getElementById("produtor").value = produto.produtor;
        document.getElementById("categoria").value = produto.categoria;
        document.getElementById("preco").value = produto.preco;
        document.getElementById("estoque").value = produto.estoque;
        document.getElementById("organico").checked = produto.organico;

        formTitulo.textContent = "Editando: " + produto.nome;
        btnSalvar.textContent = "Salvar alterações";
        btnCancelar.hidden = false;
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }
  });

  // Cancelar edição
  btnCancelar.addEventListener("click", resetarFormulario);

  // Limpar todos os produtos (salva lista vazia para NÃO recarregar a semente)
  btnLimparTudo.addEventListener("click", function () {
    salvarProdutos([]);
    renderizarTabela();
    resetarFormulario();
  });

  // Busca em tempo real
  campoBusca.addEventListener("input", renderizarTabela);

  function resetarFormulario() {
    form.reset();
    document.getElementById("produto-id").value = "";
    formTitulo.textContent = "Novo produto";
    btnSalvar.textContent = "Adicionar produto";
    btnCancelar.hidden = true;
  }

  // Primeira renderização
  renderizarTabela();
})();
