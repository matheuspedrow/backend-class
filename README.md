## Backend para Iniciantes com Node.js e Express

Bem-vindo(a)! Este repositório foi criado para seu primeiro contato com programação de servidor (backend) usando Node.js e Express, de forma simples e direta, sem banco de dados no início.

### O que é backend?
- **Backend** é a parte do sistema que roda no servidor. Ele recebe requisições (por exemplo, do navegador ou de um app), processa as informações e devolve respostas. Você vai aprender a criar rotas, ler parâmetros e retornar dados (texto e JSON).

### Pré-requisitos: instalar o Node.js
1. Acesse `https://nodejs.org` e baixe a versão LTS (recomendada).
2. Instale e confirme no terminal:
   - `node -v`
   - `npm -v`

Se os comandos acima mostrarem versões, está tudo certo.

### Como rodar os exercícios (a partir da raiz)
Agora você roda tudo por aqui na raiz do repositório:
1. Instale as dependências uma única vez:
   - `npm install`
2. Rode o exercício desejado:
    - `npm run dev:01`
  - `npm run dev:02`
  - `npm run dev:03`
  - `npm run dev:04`
  - `npm run dev:05`
  - `npm run dev:06`
  O servidor reinicia automaticamente ao salvar alterações.

3. Acesse `http://localhost:3000` no navegador ou use os exemplos com `curl` no README de cada exercício.

Sugestão: você pode usar Postman ou Insomnia para testar as requisições HTTP com interface gráfica.

### Estrutura dos exercícios
- `01_hello_world` → criar servidor básico que responde "Hello World" (rodar: `npm run start:01`).
- `02_rotas_basicas` → praticar rotas GET em caminhos diferentes (rodar: `npm run start:02`).
- `03_parametros_query` → usar query params (ex: `/saudacao?nome=Joao`) (rodar: `npm run start:03`).
- `04_parametros_rota` → usar params de rota (ex: `/users/1`) (rodar: `npm run start:04`).
- `05_json_response` → retornar um objeto JSON (rodar: `npm run start:05`).
- `06_post_request` → criar rota POST que recebe dados do body e retorna algo (rodar: `npm run start:06`).
 - `07_get_listagem` → criar rota GET que retorna lista (rodar: `npm run start:07`).
 - `08_post_criacao` → criar rota POST que adiciona item (rodar: `npm run start:08`).
 - `09_put_atualizacao` → criar rota PUT que atualiza item (rodar: `npm run start:09`).

### Passo a passo sugerido
Para cada exercício:
1. Leia o `README.md` dentro da pasta para entender o objetivo e ver exemplos de requests.
2. Abra o `app.js` e siga os comentários para completar o código (as partes principais estão comentadas para você praticar). Não há jargões difíceis — foque em entender rota, método (GET/POST) e como acessar parâmetros.
3. Rode com `npm start` e teste com `curl` ou Postman/Insomnia.

### Dicas importantes
- Se o servidor iniciar, mas você receber 404, verifique se criou a rota correta e se está acessando o caminho certo.
- Para rotas com parâmetros de consulta (query), lembre-se do `?` após a URL, por exemplo: `/saudacao?nome=Ana`.
- Para rotas com parâmetros de rota, use `/:param` no caminho, por exemplo: `/users/:id`.
- Para POST com JSON, lembre-se de enviar o cabeçalho `Content-Type: application/json`.

### Desafios extras (opcionais)
- Criar rota que soma dois números: `GET /soma?a=1&b=2` → retorna `{ resultado: 3 }`.
- Criar rota que retorna uma lista de produtos (array de objetos) em `GET /produtos`.
- Permitir filtrar produtos por categoria com query param: `GET /produtos?categoria=papelaria`.
- Criar rota POST que valida campos obrigatórios e retorna `400` se faltar algo.
- Diferenciar status de resposta: `200` (OK), `201` (criado), `400` (erro de entrada), `404` (não encontrado).
- Criar rota que calcula IMC a partir de peso e altura enviados por query ou body.

Bom estudo e divirta-se construindo seu primeiro backend!


