// Objetivo: usar parâmetros de rota (path params).
// Exemplo: GET /users/1 -> retorna informações sobre o usuário 1

const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// TODO: crie a rota GET /users/:id
// app.get('/users/:id', (req, res) => {
//   const id = req.params.id; // vem do caminho da rota
//   res.send(`Você pediu o usuário de id ${id}`);
// });

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});


