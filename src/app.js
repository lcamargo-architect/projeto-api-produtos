const express = require('express');
const produtoRoutes = require('./controller/produtoController');
const { seedData } = require('./repository/produtoRepository');

const app = express();
const PORT = 3000;

// Permite receber JSON no corpo das requisições
app.use(express.json());

// Registra as rotas da API
app.use('/api/produtos', produtoRoutes);

// Rota raiz com documentação
app.get('/', (req, res) => {
  res.json({
    nome: 'API de Produtos',
    versao: '1.0.0',
    endpoints: {
      listarTodos: 'GET /api/produtos',
      buscarPorId: 'GET /api/produtos/:id',
      buscarPorNome: 'GET /api/produtos/buscar?nome=',
      contagem: 'GET /api/produtos/contagem',
      criar: 'POST /api/produtos',
      atualizar: 'PUT /api/produtos/:id',
      deletar: 'DELETE /api/produtos/:id'
    }
  });
});

// Popula dados iniciais
seedData();

// Inicia o servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});