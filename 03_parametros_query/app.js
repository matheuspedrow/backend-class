// Objetivo: usar parâmetros de consulta (query) na URL.
// Exemplo: GET /saudacao?nome=Joao -> retorna "Olá, Joao!"
// Se "nome" não for enviado, responder apenas "Olá!".

const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// TODO: crie a rota GET /saudacao lendo req.query.nome
// app.get('/saudacao', (req, res) => {
//   const nome = req.query.nome; // vem depois de ?nome=
//   if (nome) {
//     return res.send(`Olá, ${nome}!`);
//   }
//   res.send('Olá!');
// });

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});


