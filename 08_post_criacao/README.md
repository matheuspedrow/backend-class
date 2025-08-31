## Exercício 08 — POST Criação

### Objetivo
Criar uma rota `POST /itens` que recebe um JSON com `nome` e adiciona à lista.

### O que você vai aprender
- Ler o corpo (body) da requisição com `express.json()`
- Validar campos obrigatórios e responder com status adequado (400/201)

### Passos (rodando pela raiz)
1. Na raiz, instale as dependências: `npm install`
2. Inicie este exercício:
   - `npm run start:08` (ou `npm run dev:08`)
3. No `app.js`, implemente `POST /itens` que valida `nome` e cria um novo item.

### Testando com curl
```bash
curl -i -X POST http://localhost:3000/itens \
  -H "Content-Type: application/json" \
  -d '{"nome":"Caneta"}'
```

### Dica
Retorne `201` ao criar e `400` se faltar o campo `nome`.


