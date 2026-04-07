# API REST de Produtos

**Bootcamp: Arquiteto(a) de Software — Desafio Final**

API RESTful para gerenciamento de produtos de uma loja on-line, desenvolvida com Node.js + Express no padrão arquitetural MVC.

## Tecnologias

- Node.js
- Express
- JavaScript
- Dados em memória (array)

## Estrutura do Projeto

```
projeto-api-produtos/
├── package.json
├── .gitignore
└── src/
    ├── app.js                    # Ponto de entrada
    ├── controller/
    │   └── produtoController.js  # Controller (rotas HTTP)
    ├── model/
    │   └── produto.js            # Model (entidade + validação)
    ├── repository/
    │   └── produtoRepository.js  # Repository (acesso a dados)
    └── service/
        └── produtoService.js     # Service (lógica de negócios)
```

## Endpoints

| Método | Rota | O que faz |
|--------|------|-----------|
| GET | `/api/produtos` | Lista todos os produtos |
| GET | `/api/produtos/:id` | Busca um produto por ID |
| GET | `/api/produtos/buscar?nome=` | Busca por nome |
| GET | `/api/produtos/contagem` | Retorna o total de produtos |
| POST | `/api/produtos` | Cria um novo produto |
| PUT | `/api/produtos/:id` | Atualiza um produto |
| DELETE | `/api/produtos/:id` | Remove um produto |

## Como executar

```bash
git clone https://github.com/lcamargo-architect/projeto-api-produtos.git
cd projeto-api-produtos
npm install
node src/app.js
```

Acesse: http://localhost:3000/api/produtos

O servidor já inicia com 5 produtos de demonstração.

## Exemplo de uso

**Criar um produto (POST):**

```json
POST http://localhost:3000/api/produtos
Content-Type: application/json

{
  "nome": "Webcam HD",
  "descricao": "Webcam 1080p com microfone",
  "preco": 199.90,
  "categoria": "Periféricos"
}
```

## Autor

Leandro Camargo
