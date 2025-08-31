## Exercício 02 — Rotas Básicas (GET)

### Objetivo
Criar múltiplas rotas `GET` para praticar caminhos diferentes no Express.

### O que você vai aprender
- Definir rotas com caminhos diferentes
- Retornar respostas de texto simples

### Passos (rodando pela raiz)
1. Na raiz, instale as dependências: `npm install`
2. Inicie este exercício: `npm run start:02`
3. No `app.js`, crie ao menos duas rotas GET. Exemplos sugeridos:
   - `GET /saudacao` → retorna "Olá, seja bem-vindo(a)!"
   - `GET /sobre` → retorna "API de estudos com Express"

### Testando com curl
```bash
curl -i http://localhost:3000/saudacao
curl -i http://localhost:3000/sobre
```

### Dica
Você pode adicionar outras rotas para praticar, como `GET /contato` ou `GET /versao`.


