# API Usuários CRUD

API RESTful construída com **Express** e **SQLite3**, seguindo arquitetura em camadas (route, controller, service, repository, config).

## Como usar

1. Instale as dependências:
   ```bash
   npm install
   ```
2. Inicie o servidor:
   ```bash
   npm start
   ```
3. Teste com Postman ou curl:
   ```bash
   POST http://localhost:3000/users
   Body (JSON): {"name": "João", "email": "joao@example.com", "password": "123456"}
   ```