// Objetivo: subir um servidor Express e responder "Hello World" na rota GET /
//
// Passos:
// 1) Instale as dependências: npm install
// 2) Inicie: npm start
// 3) Abra http://localhost:3000 no navegador ou use curl (veja README deste exercício)
//
// Dica: descomente a rota abaixo e personalize a resposta.

const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// TODO: descomente para criar a rota GET / que responde "Hello World"
// app.get('/', (req, res) => {
//   res.send('Hello World');
// });

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});


