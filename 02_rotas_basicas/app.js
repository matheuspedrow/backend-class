// Objetivo: praticar rotas GET básicas com Express.
// Crie pelo menos duas rotas GET diferentes.
//
// Exemplos sugeridos:
// - GET /saudacao  -> "Olá, seja bem-vindo(a)!"
// - GET /sobre     -> "API de estudos com Express"

const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// TODO: crie aqui suas rotas GET
app.get('/saudacao', (req, res) => {
  res.send('Olá, seja bem-vindo(a)!');
});

app.get('/sobre', (req, res) => {
  res.send('API de estudos com Express');
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});


