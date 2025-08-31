// Objetivo: criar rota POST que recebe dados do body e retorna algo.
// Usaremos express.json() para entender JSON no corpo da requisição.

const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware para interpretar JSON no body
app.use(express.json());

// TODO: crie uma rota POST, por exemplo POST /usuarios
// app.post('/usuarios', (req, res) => {
//   const dados = req.body; // objeto enviado pelo cliente
//   // Exemplo: apenas ecoar os dados recebidos e retornar status 201
//   res.status(201).json({ recebido: dados });
// });

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});


