# 📖 README - NestJS Learning Project

## 🎯 Objetivo

Projeto completo de aprendizado para preparação de desafio em grupo envolvendo:
- **Node.js** e **TypeScript**
- **NestJS** (Controllers, Services, Modules, Guards, Pipes)
- **JWT Authentication** (Passport.js)
- **APIs REST** (CRUD completo)
- **Processamento Assíncrono** (Bull Queue + Redis)
- **Angular** (integração com backend)

---

## 📚 Documentação

- **[GUIA_ESTUDOS.md](./GUIA_ESTUDOS.md)** - Roadmap de 4 semanas com recursos e dicas
- **[CHEAT_SHEET.md](./CHEAT_SHEET.md)** - Referência rápida de comandos e padrões
- **[API_DOCUMENTATION.md](./API_DOCUMENTATION.md)** - Documentação completa da API
- **[ANGULAR_EXAMPLES.md](./ANGULAR_EXAMPLES.md)** - Exemplos de integração Angular

---

## 🚀 Quick Start

### 1. Instalar Dependências
```bash
cd tryout
npm install
```

### 2. Configurar Variáveis de Ambiente
O arquivo `.env` já está criado com valores padrão. Você pode editá-lo se necessário:
```env
PORT=3000
JWT_SECRET=nest-learning-project-secret-key-2026
JWT_EXPIRES_IN=1d
REDIS_HOST=localhost
REDIS_PORT=6379
```

### 3. (Opcional) Iniciar Redis para Processamento Assíncrono
```bash
# Com Docker
docker run -d -p 6379:6379 redis

# Ou instale Redis localmente
```

> **Nota:** O projeto funciona sem Redis, mas os jobs assíncronos (emails) não serão processados.

### 4. Iniciar Servidor
```bash
npm run start:dev
```

O servidor estará rodando em `http://localhost:3000`

---

## 🧪 Testar a API

### Opção 1: cURL

```bash
# 1. Registrar usuário
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"123456"}'

# 2. Login (copie o access_token)
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"123456"}'

# 3. Criar tarefa (substitua YOUR_TOKEN)
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"title":"Learn NestJS","description":"Complete tutorial"}'

# 4. Listar tarefas
curl http://localhost:3000/tasks \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### Opção 2: Thunder Client / Postman

1. Importar coleção ou criar requisições manualmente
2. POST `/auth/register` → Criar conta
3. POST `/auth/login` → Obter token
4. Adicionar token no header: `Authorization: Bearer <token>`
5. Testar endpoints protegidos

---

## 📁 Estrutura do Projeto

```
tryout/
├── src/
│   ├── auth/                    # Módulo de autenticação
│   │   ├── dto/                 # DTOs de login e registro
│   │   ├── guards/              # JWT Auth Guard
│   │   ├── strategies/          # JWT Strategy (Passport)
│   │   ├── auth.controller.ts   # Endpoints /auth/register e /auth/login
│   │   ├── auth.service.ts      # Lógica de autenticação
│   │   └── auth.module.ts
│   │
│   ├── users/                   # Módulo de usuários
│   │   ├── dto/                 # DTOs de criação e atualização
│   │   ├── entities/            # Interface User
│   │   ├── users.controller.ts  # CRUD de usuários
│   │   ├── users.service.ts     # Lógica de negócio
│   │   └── users.module.ts
│   │
│   ├── tasks/                   # Módulo de tarefas
│   │   ├── dto/                 # DTOs de criação e atualização
│   │   ├── entities/            # Interface Task
│   │   ├── tasks.controller.ts  # CRUD de tarefas
│   │   ├── tasks.service.ts     # Lógica de negócio
│   │   └── tasks.module.ts
│   │
│   ├── queue/                   # Módulo de processamento assíncrono
│   │   ├── processors/          # Email processor (Bull)
│   │   ├── queue.service.ts     # Adicionar jobs à fila
│   │   └── queue.module.ts
│   │
│   ├── app.module.ts            # Módulo raiz
│   └── main.ts                  # Entry point
│
├── .env                         # Variáveis de ambiente
├── .env.example                 # Template de variáveis
├── package.json                 # Dependências
│
├── GUIA_ESTUDOS.md             # Guia de aprendizado
├── CHEAT_SHEET.md              # Referência rápida
├── API_DOCUMENTATION.md        # Documentação da API
└── ANGULAR_EXAMPLES.md         # Exemplos Angular
```

---

## 🔑 Funcionalidades Implementadas

### ✅ Autenticação JWT
- Registro de usuários com hash de senha (bcrypt)
- Login com geração de token JWT
- Guards para proteger rotas
- Estratégia Passport JWT

### ✅ CRUD Completo
- **Usuários**: GET, POST, PATCH, DELETE
- **Tarefas**: GET, POST, PATCH, DELETE (scoped por usuário)
- Validação automática com `class-validator`
- DTOs para entrada de dados

### ✅ Processamento Assíncrono
- Bull Queue integrado com Redis
- Job de envio de email de boas-vindas
- Processor assíncrono simulando envio de email

### ✅ Boas Práticas
- Arquitetura modular
- Dependency Injection
- Global validation pipe
- CORS habilitado
- Tratamento de erros
- Separação de responsabilidades

---

## 🎓 Conceitos Aprendidos

### NestJS Core
- ✅ Modules, Controllers, Services
- ✅ Dependency Injection
- ✅ Pipes (ValidationPipe)
- ✅ Guards (JwtAuthGuard)
- ✅ Interceptors (conceito)

### TypeScript
- ✅ Interfaces e Types
- ✅ Decorators
- ✅ Generics
- ✅ Async/await

### JWT Authentication
- ✅ Passport.js integration
- ✅ JWT Strategy
- ✅ Token generation e validation
- ✅ Protected routes

### Processamento Assíncrono
- ✅ Bull Queue
- ✅ Redis integration
- ✅ Job processors
- ✅ Background tasks

### APIs REST
- ✅ CRUD operations
- ✅ HTTP verbs (GET, POST, PATCH, DELETE)
- ✅ Status codes
- ✅ Request validation
- ✅ Error handling

---

## 🛠️ Scripts Disponíveis

```bash
# Desenvolvimento (hot reload)
npm run start:dev

# Produção
npm run build
npm run start:prod

# Testes
npm run test
npm run test:watch
npm run test:cov

# Linting
npm run lint
npm run format
```

---

## 🔧 Troubleshooting

### Erro: "Cannot find module '@nestjs/jwt'"
```bash
npm install --legacy-peer-deps
```

### Erro: "ECONNREFUSED" ao processar jobs
- Redis não está rodando
- Inicie Redis ou comente o QueueModule no app.module.ts

### Erro 401 Unauthorized
- Token JWT inválido ou expirado
- Faça login novamente para obter novo token

---

## 📖 Próximos Passos

1. **Adicionar Banco de Dados**
   - TypeORM ou Prisma
   - PostgreSQL ou MongoDB

2. **Testes Automatizados**
   - Unit tests (Jest)
   - E2E tests

3. **Documentação Swagger**
   - `@nestjs/swagger`
   - Auto-generated API docs

4. **Deploy**
   - Docker
   - Heroku / Railway / Vercel

5. **Frontend Angular**
   - Seguir exemplos em `ANGULAR_EXAMPLES.md`

---

## 📚 Recursos Adicionais

- [NestJS Documentation](https://docs.nestjs.com)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Passport.js](http://www.passportjs.org/)
- [Bull Queue](https://github.com/OptimalBits/bull)
- [Class Validator](https://github.com/typestack/class-validator)

---

## 💡 Dicas para o Desafio

1. **Domine o NestJS CLI**: `nest g resource <name>`
2. **Entenda Dependency Injection**: Core do NestJS
3. **Pratique DTOs e Validação**: Essencial para APIs robustas
4. **Conheça Guards e Interceptors**: Middleware do NestJS
5. **Teste os Endpoints**: Use Thunder Client ou Postman

---

## 🤝 Contribuindo

Este é um projeto de aprendizado. Sinta-se à vontade para:
- Adicionar novos recursos
- Melhorar a documentação
- Criar testes
- Experimentar e quebrar coisas!

---

**Boa sorte no desafio! 🚀**

---

## 📝 Licença

MIT - Use livremente para aprendizado
