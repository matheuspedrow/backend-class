## Exercício 09 — PUT Atualização

### Objetivo
Criar uma rota `PUT /itens/:id` que atualiza o `nome` de um item existente.

### O que você vai aprender
- Como atualizar recursos com método HTTP PUT
- Como lidar com erros de validação (400) e recurso não encontrado (404)

### Passos (rodando pela raiz)
1. Na raiz, instale as dependências: `npm install`
2. Inicie este exercício:
   - `npm run start:09` (ou `npm run dev:09`)
3. No `app.js`, implemente `PUT /itens/:id` para atualizar o `nome` do item.

### Testando com curl
```bash
curl -i -X PUT http://localhost:3000/itens/2 \
  -H "Content-Type: application/json" \
  -d '{"nome":"Borracha"}'
```

### Dica
Responda `404` quando o `id` não existir e `400` se `nome` não for enviado.


