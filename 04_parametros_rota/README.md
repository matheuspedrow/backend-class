## Exercício 04 — Parâmetros de Rota

### Objetivo
Ler parâmetros definidos no caminho da rota (path params), como `/:id`.

### O que você vai aprender
- Como definir rotas com `/:param`
- Como acessar `req.params`

### Passos (rodando pela raiz)
1. Na raiz, instale as dependências: `npm install`
2. Inicie este exercício: `npm run start:04`
3. Implemente a rota `GET /users/:id` no `app.js` para retornar uma mensagem usando o `id`.

### Testando com curl
```bash
curl -i http://localhost:3000/users/1
curl -i http://localhost:3000/users/42
```

### Dica
Você pode combinar com query params, por exemplo: `/users/1?detalhe=sim`.


