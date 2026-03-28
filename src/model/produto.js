/**
 * Model: Produto
 * Representa a entidade de domínio no padrão MVC.
 */
class Produto {
  constructor(id, nome, descricao, preco, categoria) {
    this.id = id;
    this.nome = nome;
    this.descricao = descricao;
    this.preco = preco;
    this.categoria = categoria;
    this.criadoEm = new Date().toISOString();
    this.atualizadoEm = new Date().toISOString();
  }

  static validar(dados) {
    const erros = [];

    if (!dados.nome || typeof dados.nome !== 'string' || dados.nome.trim() === '') {
      erros.push('Campo "nome" é obrigatório.');
    }

    if (dados.preco === undefined || dados.preco === null) {
      erros.push('Campo "preco" é obrigatório.');
    } else if (typeof dados.preco !== 'number' || dados.preco < 0) {
      erros.push('Campo "preco" deve ser número >= 0.');
    }

    if (!dados.categoria || typeof dados.categoria !== 'string') {
      erros.push('Campo "categoria" é obrigatório.');
    }

    return { valido: erros.length === 0, erros };
  }
}

module.exports = Produto;