// Base de dados dos produtores da feira (dados do servidor).
// Usada para renderização condicional no EJS (ex.: selo de "orgânico",
// destaque quando não há estoque, categorias, etc.).
module.exports = [
  {
    id: 1,
    nome: "Sítio Raízes da Terra",
    responsavel: "Dona Maria das Graças",
    cidade: "Nova Iguaçu - RJ",
    categoria: "Hortaliças",
    organico: true,
    destaque: true,
    descricao:
      "Cooperativa familiar que cultiva folhas e legumes sem agrotóxicos há mais de 15 anos.",
    imagem: "/img/produtor-hortalicas.svg",
    produtosDisponiveis: 12
  },
  {
    id: 2,
    nome: "Colmeia Coletiva",
    responsavel: "Grupo Abelha Rainha",
    cidade: "Miguel Pereira - RJ",
    categoria: "Mel e Derivados",
    organico: true,
    destaque: false,
    descricao:
      "Associação de apicultores que produz mel, própolis e cosméticos naturais.",
    imagem: "/img/produtor-mel.svg",
    produtosDisponiveis: 5
  },
  {
    id: 3,
    nome: "Padaria Comunitária Pão & Partilha",
    responsavel: "Coletivo Fermento Vivo",
    cidade: "Duque de Caxias - RJ",
    categoria: "Panificação",
    organico: false,
    destaque: true,
    descricao:
      "Pães de fermentação natural feitos por um coletivo de mulheres em situação de vulnerabilidade.",
    imagem: "/img/produtor-paes.svg",
    produtosDisponiveis: 8
  },
  {
    id: 4,
    nome: "Artesãs do Barro",
    responsavel: "Associação Mãos de Barro",
    cidade: "Paty do Alferes - RJ",
    categoria: "Artesanato",
    organico: false,
    destaque: false,
    descricao:
      "Peças utilitárias e decorativas em cerâmica produzidas de forma sustentável.",
    imagem: "/img/produtor-artesanato.svg",
    produtosDisponiveis: 0
  }
];
