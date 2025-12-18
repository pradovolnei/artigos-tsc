# 📝 Sistema Simples de Artigos — API REST

Este projeto é uma **API headless** desenvolvida com **NestJS** para gerenciamento de **usuários** e **artigos**, utilizando **MySQL** como banco de dados e **Docker** para orquestração do ambiente.

A aplicação implementa **autenticação via JWT** e **controle de acesso baseado em permissões**, com três níveis: **Admin**, **Editor** e **Reader**.

---

## 🛠️ Tecnologias Utilizadas

- **Framework:** NestJS
- **Banco de Dados:** MySQL 8.0
- **ORM:** TypeORM
- **Autenticação:** Passport JWT (nível de permissão incluído no token)
- **Containerização:** Docker e Docker Compose
- **Porta da API:** `3000`

---

## 🚀 Configuração do Ambiente

### 1. Requisitos Prévios

- Docker
- Docker Compose
- Node.js (apenas para execução de comandos dentro do container)

---

### 2. Configuração do Arquivo `.env`

Crie um arquivo `.env` na raiz do projeto com o seguinte conteúdo:

```ini
DB_HOST=mysql_db
DB_PORT=3306
DB_USER=root
DB_PASSWORD=root_password
DB_DATABASE=articles_db

JWT_SECRET=sua_chave_secreta_aqui
JWT_EXPIRATION=3600s
```

---

### 3. Subindo a Aplicação

Execute o comando abaixo para construir as imagens e iniciar os containers:

```bash
docker compose up --build
```

A API ficará disponível em:

```
http://localhost:3000
```

---

### 4. Preparação do Banco de Dados

As **migrations** e **seeds** são responsáveis por criar as tabelas, permissões e o usuário administrador inicial.

Com os containers em execução, execute:

```bash
# Acessar o container da API
docker exec -it articles_api sh

# Executar as migrations
npm run migration:run

# Executar os seeds
npm run seed:run
```

#### 👤 Usuário Admin Padrão

- **E-mail:** `admin@system.com`
- **Senha:** `admin123`

---

## 🔐 Níveis de Permissão

| Nível   | Descrição |
|--------|-----------|
| **Admin**  | Acesso total ao sistema. Gerencia usuários e artigos (Ler, Criar, Editar, Apagar). |
| **Editor** | Gerencia apenas artigos (Ler, Criar, Editar, Apagar). |
| **Reader** | Apenas leitura de artigos. |

---

## 📡 Endpoints da API

### 🔑 Autenticação

| Método | Endpoint        | Descrição |
|-------|------------------|-----------|
| POST  | `/auth/login`    | Recebe e-mail e senha e retorna o token JWT. |

---

### 👥 Usuários *(Acesso: Admin)*

| Método | Endpoint        | Descrição |
|-------|------------------|-----------|
| GET   | `/users`         | Lista todos os usuários (nome, e-mail, permissão). |
| POST  | `/users`         | Cadastra um novo usuário. |
| PATCH | `/users/:id`     | Atualiza dados de um usuário. |
| DELETE| `/users/:id`     | Remove um usuário. |

---

### 📰 Artigos

| Método | Endpoint           | Acesso        | Descrição |
|-------|--------------------|---------------|-----------|
| GET   | `/articles`        | Todos         | Lista todos os artigos. |
| POST  | `/articles`        | Admin / Editor| Cria um novo artigo. |
| PATCH | `/articles/:id`    | Admin / Editor| Edita um artigo (Admin ou autor). |
| DELETE| `/articles/:id`    | Admin / Editor| Remove um artigo (Admin ou autor). |

---

## 📦 Exemplos de JSON (Body)

### 🔐 Login — `POST /auth/login`

```json
{
  "email": "admin@system.com",
  "password": "admin123"
}
```

---

### 📝 Criar Artigo — `POST /articles`

```json
{
  "title": "Novo Artigo Científico",
  "content": "Conteúdo detalhado do artigo sobre Node.js."
}
```

---

## ✅ Observações Finais

- Todos os endpoints protegidos exigem **Authorization: Bearer <token>**.
- O nível de permissão é validado diretamente a partir do token JWT.
- Projeto ideal para estudos de **RBAC**, **NestJS** e **APIs REST seguras**.

