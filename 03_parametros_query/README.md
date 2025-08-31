## Exercício 03 — Parâmetros de Query

### Objetivo
Ler parâmetros de consulta (query params) da URL, como `?nome=Joao`.

### O que você vai aprender
- O que são query params (`?chave=valor`)
- Como acessá-los no Express via `req.query`

### Passos (rodando pela raiz)
1. Na raiz, instale as dependências: `npm install`
2. Inicie este exercício: `npm run start:03`
3. No `app.js`, implemente a rota `GET /saudacao`:
   - Se `nome` vier na query, responda `Olá, NOME!`
   - Caso contrário, responda `Olá!`

### Testando com curl
```bash
curl -i "http://localhost:3000/saudacao?nome=Ana"
curl -i "http://localhost:3000/saudacao"
```

### Dica
Você pode enviar múltiplos parâmetros: `?nome=Ana&idade=20`. Todos ficam acessíveis em `req.query`.


