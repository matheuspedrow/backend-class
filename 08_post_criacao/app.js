// Objetivo: criar uma rota POST que recebe um item no body e adiciona à lista.
// Exemplo: POST /itens { "nome": "Caneta" } -> adiciona e retorna com id gerado.
//
// Passos:
// 1) Rode na raiz: npm run start:08 (ou npm run dev:08)
// 2) Use app.use(express.json()) para ler JSON no body
// 3) Implemente POST /itens gerando um id simples e retornando status 201

const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Lista em memória
const itens = [
  { id: 1, nome: 'Caderno' },
  { id: 2, nome: 'Lápis' }
];

// GET /itens -> lista todos os itens
// app.get('/itens', (req, res) => {
//   res.json(itens);
// });

// // TODO: crie POST /itens lendo req.body, validando nome e adicionando à lista
// app.post('/itens', (req, res) => {
//   const nome = req.body && req.body.nome;
//   if (!nome) {
//     return res.status(400).json({ erro: 'Campo nome é obrigatório' });
//   }
//   const novoId = itens.length ? itens[itens.length - 1].id + 1 : 1;
//   const novoItem = { id: novoId, nome };
//   itens.push(novoItem);
//   res.status(201).json(novoItem);
// });

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});


