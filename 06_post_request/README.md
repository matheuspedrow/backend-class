## Exercício 06 — Requisição POST

### Objetivo
Criar uma rota `POST` que recebe dados via `body` (JSON) e retorna algo.

### O que você vai aprender
- O que é o método HTTP `POST`
- Como usar `express.json()` para ler o corpo (body) como JSON
- Como responder com `status` adequado (ex.: `201` para criado)

### Passos (rodando pela raiz)
1. Na raiz, instale as dependências: `npm install`
2. Inicie este exercício: `npm run start:06`
3. No `app.js`, crie a rota `POST /usuarios` que lê `req.body` e retorna um JSON com os dados recebidos. Use `res.status(201)`.

### Testando com curl
```bash
curl -i -X POST http://localhost:3000/usuarios \
  -H "Content-Type: application/json" \
  -d '{"nome":"Ana","email":"ana@example.com"}'
```

### Dica
Tente validar campos obrigatórios e responder `400` se faltar algo.


