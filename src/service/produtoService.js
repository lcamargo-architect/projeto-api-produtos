const { produtoRepository } = require('../repository/produtoRepository');
const Produto = require('../model/produto');

const produtoService = {

  listarTodos() {
    return produtoRepository.findAll();
  },

  buscarPorId(id) {
    const produto = produtoRepository.findById(id);
    if (!produto) {
      return { sucesso: false, erro: `Produto com ID ${id} não encontrado.` };
    }
    return { sucesso: true, dados: produto };
  },

  buscarPorNome(nome) {
    return produtoRepository.findByNome(nome);
  },

  contarProdutos() {
    return produtoRepository.count();
  },

  criar(dados) {
    const validacao = Produto.validar(dados);
    if (!validacao.valido) {
      return { sucesso: false, erros: validacao.erros };
    }
    const produto = produtoRepository.save(dados);
    return { sucesso: true, dados: produto };
  },

  atualizar(id, dados) {
    const existente = produtoRepository.findById(id);
    if (!existente) {
      return { sucesso: false, erro: `Produto com ID ${id} não encontrado.` };
    }
    const produto = produtoRepository.update(id, dados);
    return { sucesso: true, dados: produto };
  },

  deletar(id) {
    const removido = produtoRepository.deleteById(id);
    if (!removido) {
      return { sucesso: false, erro: `Produto com ID ${id} não encontrado.` };
    }
    return { sucesso: true };
  }
};

module.exports = produtoService;