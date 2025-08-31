// Objetivo: criar uma rota GET que retorna uma lista (array) em JSON.
// Exemplo: GET /itens -> retorna uma lista de objetos.
//
// Passos:
// 1) Rode na raiz: npm run start:07 (ou npm run dev:07 para auto-reload)
// 2) Implemente a rota GET /itens usando res.json([...])
// 3) Teste com curl ou navegador.

const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Lista em memória (simples, sem banco)
const itens = [
  { id: 1, nome: 'Caderno' },
  { id: 2, nome: 'Lápis' }
];

// TODO: crie a rota GET /itens que retorna a lista acima em JSON
// app.get('/itens', (req, res) => {
//   res.json(itens);
// });

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});


