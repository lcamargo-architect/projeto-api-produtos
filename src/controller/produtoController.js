const express = require('express');
const router = express.Router();
const produtoService = require('../service/produtoService');

// GET /api/produtos — Listar todos
router.get('/', (req, res) => {
  const produtos = produtoService.listarTodos();
  res.json({ total: produtos.length, dados: produtos });
});

// GET /api/produtos/contagem — Contar
router.get('/contagem', (req, res) => {
  const total = produtoService.contarProdutos();
  res.json({ total });
});

// GET /api/produtos/buscar?nome=termo
router.get('/buscar', (req, res) => {
  const { nome } = req.query;
  if (!nome) {
    return res.status(400).json({ erro: 'Parâmetro "nome" obrigatório.' });
  }
  const produtos = produtoService.buscarPorNome(nome);
  res.json({ termo: nome, total: produtos.length, dados: produtos });
});

// GET /api/produtos/:id — Buscar por ID
router.get('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) {
    return res.status(400).json({ erro: 'ID deve ser um número.' });
  }
  const resultado = produtoService.buscarPorId(id);
  if (!resultado.sucesso) {
    return res.status(404).json({ erro: resultado.erro });
  }
  res.json(resultado.dados);
});

// POST /api/produtos — Criar produto
router.post('/', (req, res) => {
  const resultado = produtoService.criar(req.body);
  if (!resultado.sucesso) {
    return res.status(400).json({ erros: resultado.erros });
  }
  res.status(201).json(resultado.dados);
});

// PUT /api/produtos/:id — Atualizar
router.put('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) {
    return res.status(400).json({ erro: 'ID deve ser um número.' });
  }
  const resultado = produtoService.atualizar(id, req.body);
  if (!resultado.sucesso) {
    return res.status(404).json({ erro: resultado.erro });
  }
  res.json(resultado.dados);
});

// DELETE /api/produtos/:id — Deletar
router.delete('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) {
    return res.status(400).json({ erro: 'ID deve ser um número.' });
  }
  const resultado = produtoService.deletar(id);
  if (!resultado.sucesso) {
    return res.status(404).json({ erro: resultado.erro });
  }
  res.status(204).send();
});

module.exports = router;