const Produto = require('../model/produto');

// Nosso "banco de dados" em memória
let produtos = [];
let proximoId = 1;

const produtoRepository = {

  findAll() {
    return [...produtos];
  },

  findById(id) {
    return produtos.find(p => p.id === id) || null;
  },

  findByNome(nome) {
    const termo = nome.toLowerCase();
    return produtos.filter(p => p.nome.toLowerCase().includes(termo));
  },

  count() {
    return produtos.length;
  },

  save(dados) {
    const produto = new Produto(
      proximoId++,
      dados.nome,
      dados.descricao || '',
      dados.preco,
      dados.categoria
    );
    produtos.push(produto);
    return produto;
  },

  update(id, dados) {
    const index = produtos.findIndex(p => p.id === id);
    if (index === -1) return null;
    const existente = produtos[index];
    produtos[index] = {
      ...existente,
      nome: dados.nome || existente.nome,
      descricao: dados.descricao !== undefined ? dados.descricao : existente.descricao,
      preco: dados.preco !== undefined ? dados.preco : existente.preco,
      categoria: dados.categoria || existente.categoria,
      atualizadoEm: new Date().toISOString()
    };
    return produtos[index];
  },

  deleteById(id) {
    const index = produtos.findIndex(p => p.id === id);
    if (index === -1) return false;
    produtos.splice(index, 1);
    return true;
  }
};

function seedData() {
  const dados = [
    { nome: 'Notebook Dell Inspiron', descricao: 'Notebook 15.6", 8GB RAM, SSD 256GB', preco: 3499.90, categoria: 'Eletrônicos' },
    { nome: 'Mouse Logitech MX Master', descricao: 'Mouse sem fio ergonômico', preco: 449.90, categoria: 'Periféricos' },
    { nome: 'Teclado Mecânico Redragon', descricao: 'Teclado mecânico RGB, switches blue', preco: 289.90, categoria: 'Periféricos' },
    { nome: 'Monitor Samsung 27"', descricao: 'Monitor IPS Full HD, 75Hz', preco: 1299.90, categoria: 'Eletrônicos' },
    { nome: 'Cadeira Gamer ThunderX3', descricao: 'Cadeira ergonômica com apoio lombar', preco: 1899.90, categoria: 'Móveis' }
  ];
  dados.forEach(d => produtoRepository.save(d));
  console.log(dados.length + ' produtos cadastrados.');
}

module.exports = { produtoRepository, seedData };