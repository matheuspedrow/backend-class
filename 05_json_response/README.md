## Exercício 05 — Resposta JSON

### Objetivo
Retornar um objeto JSON em uma rota `GET`.

### O que você vai aprender
- Diferença entre `res.send()` e `res.json()`
- Como enviar objetos JavaScript como JSON

### Passos (rodando pela raiz)
1. Na raiz, instale as dependências: `npm install`
2. Inicie este exercício: `npm run start:05`
3. No `app.js`, crie uma rota `GET /produto` que retorne um objeto, por exemplo:
   ```json
   { "id": 1, "nome": "Caderno", "preco": 12.5 }
   ```

### Testando com curl
```bash
curl -i http://localhost:3000/produto
```

### Dica
Você pode retornar uma lista (array) de objetos em outra rota, como `/produtos`.


