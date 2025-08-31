// Objetivo: criar uma rota PUT que atualiza um item existente na lista.
// Exemplo: PUT /itens/2 { "nome": "Borracha" } -> atualiza o item 2.
//
// Passos:
// 1) Rode na raiz: npm run start:09 (ou npm run dev:09)
// 2) Use express.json() para ler o body
// 3) Implemente PUT /itens/:id para atualizar o nome do item

const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Lista em memória
const itens = [
  { id: 1, nome: 'Caderno' },
  { id: 2, nome: 'Lápis' }
];

// TODO: crie PUT /itens/:id que atualiza o nome do item
// app.put('/itens/:id', (req, res) => {
//   const id = Number(req.params.id);
//   const nome = req.body && req.body.nome;
//   if (!nome) {
//     return res.status(400).json({ erro: 'Campo nome é obrigatório' });
//   }
//   const item = itens.find((i) => i.id === id);
//   if (!item) {
//     return res.status(404).json({ erro: 'Item não encontrado' });
//   }
//   item.nome = nome;
//   res.json(item);
// });

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});


