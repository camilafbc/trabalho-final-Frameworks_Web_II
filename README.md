# OficinaOS — Gestor de Ordens de Serviço

Aplicação full stack para abrir, acompanhar, pesquisar, atualizar e excluir ordens de manutenção técnica. O frontend usa React, React Router, Axios e Material UI; a API usa Java 25+, Spring Boot, Spring Data JPA e PostgreSQL. As contas são protegidas com senhas BCrypt e autenticação JWT.

## Integrantes

- Anna Alexandre Olímpio
- Camila Fernanda Batista Coelho
- Lucas Paredes Braga

## Requisitos

- Java 25+
- Node.js e npm
- PostgreSQL em execução

## Configuração e execução local

Crie um banco PostgreSQL chamado `oficinaos` e copie `backend/.env.example` para `backend/.env`. Edite esse arquivo com as credenciais do seu PostgreSQL e uma chave secreta para JWT:

```properties
DB_URL=jdbc:postgresql://localhost:5432/oficinaos
DB_USERNAME=postgres
DB_PASSWORD=sua-senha-do-postgres
JWT_SECRET=uma-chave-secreta-com-pelo-menos-32-caracteres
```

Inicie o backend na raiz do projeto:

```powershell
.\backend\mvnw.cmd -f backend\pom.xml spring-boot:run
```

O backend inicia em `http://localhost:8081`.

Em outro terminal:

```powershell
cd frontend
npm install
npm run dev
```

Abra `http://localhost:5173`, crie uma conta na tela de cadastro e entre. O token de acesso é enviado no cabeçalho `Authorization: Bearer ...`. O frontend usa `http://localhost:8081/api` por padrão; para alterá-la, defina `VITE_API_BASE_URL` em `frontend/.env`.

## Endpoints principais

| Método | Endpoint                               | Acesso  | Descrição                           |
| ------ | -------------------------------------- | ------- | ----------------------------------- |
| POST   | `/api/auth/register`                   | Público | Cadastra uma conta e retorna um JWT |
| POST   | `/api/auth/login`                      | Público | Autentica e retorna um JWT          |
| GET    | `/api/auth/me`                         | JWT     | Consulta a conta autenticada        |
| GET    | `/api/ordens?status=ABERTA&titulo=...` | JWT     | Lista e filtra ordens               |
| GET    | `/api/ordens/{id}`                     | JWT     | Detalha uma ordem                   |
| POST   | `/api/ordens`                          | JWT     | Cria uma ordem                      |
| PUT    | `/api/ordens/{id}`                     | JWT     | Atualiza os dados da ordem          |
| PATCH  | `/api/ordens/{id}/status`              | JWT     | Atualiza somente o status           |
| DELETE | `/api/ordens/{id}`                     | JWT     | Exclui uma ordem                    |

Status aceitos: `ABERTA`, `EM_ANDAMENTO`, `CONCLUIDA`. Prioridades: `BAIXA`, `MEDIA`, `ALTA`.

## Documentação Swagger

Com o backend em execução, abra `http://localhost:8081/swagger-ui/index.html` no navegador para acessar e testar a documentação interativa da API. Para testar rotas protegidas, faça login ou cadastro, copie o JWT retornado e use o botão **Authorize** na interface Swagger.

Os endpoints de cadastro e login retornam o JWT diretamente; os dados do usuário autenticado são consultados em `/api/auth/me`.

## Demonstração

- Vídeo: [adicionar link do Drive ou YouTube]
