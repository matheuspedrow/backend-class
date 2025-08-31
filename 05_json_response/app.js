// Objetivo: retornar um objeto JSON como resposta.
// Exemplo: GET /produto -> retorna { id: 1, nome: 'Caderno', preco: 12.5 }

const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

const produto1 = { id: 1, nome: 'Caderno', preco: 12.5 };
const produto2 = { id: 2, nome: 'Lápis', preco: 1.5 };
const produto3 = { id: 3, nome: 'Borracha', preco: 0.5 };

// TODO: crie uma rota GET que retorne JSON usando res.json({ ... })
app.get('/produto', (req, res) => {
  const produtos = [produto1, produto2, produto3];
  res.json(produtos);
});


app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});


