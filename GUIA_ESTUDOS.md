# 📚 Guia de Estudos - Desafio NestJS Stack

## 🎯 Objetivo
Preparação completa para desafio em grupo envolvendo: **Node.js, TypeScript, NestJS, processamento assíncrono, JWT, APIs REST e Angular básico**.

---

## 📅 Roadmap de Aprendizado (4 Semanas)

### **Semana 1-2: Fundamentos**

#### **TypeScript Básico (2-3 dias)**
- **O que estudar:**
  - Tipos primitivos e complexos
  - Interfaces e Types
  - Generics
  - **Decorators** (ESSENCIAL para NestJS!)
  - Classes e herança

- **Recursos:**
  - 📖 [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
  - 🎮 [TypeScript Playground](https://www.typescriptlang.org/play)
  - 💻 Pratique: Converter código JavaScript para TypeScript

- **Exercício Prático:**
  ```typescript
  // Crie uma interface User e uma função genérica
  interface User {
    id: number;
    name: string;
    email: string;
  }
  
  function findById<T extends { id: number }>(items: T[], id: number): T | undefined {
    return items.find(item => item.id === id);
  }
  ```

#### **NestJS Core (4-5 dias)**
- **O que estudar:**
  - Arquitetura modular
  - Controllers (rotas HTTP)
  - Services (lógica de negócio)
  - Modules (organização)
  - Dependency Injection (DI)
  - Pipes (validação)
  - Guards (autorização)
  - Interceptors (transformação)

- **Recursos:**
  - 📖 [Documentação Oficial NestJS](https://docs.nestjs.com)
  - 🎥 [NestJS Crash Course - Traversy Media](https://www.youtube.com/watch?v=2n3xS89TJMI)
  - 🎓 [NestJS Zero to Hero - Udemy](https://www.udemy.com/course/nestjs-zero-to-hero/)
  - 💻 [Repositório de Exemplos Oficiais](https://github.com/nestjs/nest/tree/master/sample)

- **Comandos Essenciais:**
  ```bash
  # Criar novo projeto
  nest new project-name
  
  # Gerar recursos
  nest g module users
  nest g controller users
  nest g service users
  
  # Gerar recurso completo (module + controller + service)
  nest g resource tasks
  ```

---

### **Semana 3: Autenticação & APIs REST**

#### **JWT - JSON Web Tokens (2-3 dias)**
- **O que estudar:**
  - Como funciona JWT (header, payload, signature)
  - Passport.js com NestJS
  - JWT Strategy
  - Guards de autenticação
  - Refresh tokens (conceito)

- **Recursos:**
  - 📖 [NestJS Authentication](https://docs.nestjs.com/security/authentication)
  - 📖 [JWT.io - Debugger](https://jwt.io/)
  - 🎥 Tutorial: "NestJS JWT Authentication"

- **Implementação Básica:**
  ```typescript
  // 1. Instalar dependências
  npm install @nestjs/jwt @nestjs/passport passport passport-jwt bcrypt
  
  // 2. Criar JWT Strategy
  // 3. Criar Auth Guard
  // 4. Proteger rotas com @UseGuards(JwtAuthGuard)
  ```

#### **APIs REST (2 dias)**
- **O que estudar:**
  - Verbos HTTP (GET, POST, PUT, DELETE, PATCH)
  - Status codes (200, 201, 400, 401, 404, 500)
  - DTOs (Data Transfer Objects)
  - Validação com `class-validator`
  - Tratamento de erros

- **Recursos:**
  - 📖 [NestJS Controllers](https://docs.nestjs.com/controllers)
  - 📖 [Class Validator](https://github.com/typestack/class-validator)

- **Padrão CRUD Completo:**
  ```typescript
  @Controller('tasks')
  export class TasksController {
    @Get()           // GET /tasks
    @Post()          // POST /tasks
    @Get(':id')      // GET /tasks/:id
    @Put(':id')      // PUT /tasks/:id
    @Delete(':id')   // DELETE /tasks/:id
  }
  ```

---

### **Semana 4: Conceitos Avançados**

#### **Processamento Assíncrono (3-4 dias)**
- **O que estudar:**
  - Bull Queue (baseado em Redis)
  - Jobs e Workers
  - Filas de processamento
  - Casos de uso: emails, processamento de arquivos, relatórios

- **Recursos:**
  - 📖 [NestJS Queues](https://docs.nestjs.com/techniques/queues)
  - 📖 [Bull Documentation](https://github.com/OptimalBits/bull)
  - 🎥 Tutorial: "NestJS Bull Queue"

- **Instalação:**
  ```bash
  npm install @nestjs/bull bull
  # Você precisará de Redis rodando (Docker ou local)
  docker run -d -p 6379:6379 redis
  ```

- **Exemplo de Uso:**
  ```typescript
  // Adicionar job à fila
  await this.emailQueue.add('welcome', {
    email: user.email,
    name: user.name
  });
  
  // Processor processa o job em background
  @Process('welcome')
  async sendWelcomeEmail(job: Job) {
    const { email, name } = job.data;
    // Enviar email...
  }
  ```

#### **Angular Básico (3 dias)**
- **O que estudar:**
  - Components e Templates
  - Services e Dependency Injection
  - HttpClient para consumir APIs
  - Interceptors HTTP (adicionar JWT)
  - Guards de rotas
  - Reactive Forms

- **Recursos:**
  - 📖 [Angular Documentation](https://angular.io/docs)
  - 🎥 [Angular Crash Course](https://www.youtube.com/watch?v=3dHNOWTI7H8)

- **Integração com NestJS:**
  ```typescript
  // Service de autenticação
  login(credentials: LoginDto) {
    return this.http.post<{access_token: string}>('/auth/login', credentials);
  }
  
  // Interceptor para adicionar token
  intercept(req: HttpRequest<any>, next: HttpHandler) {
    const token = localStorage.getItem('access_token');
    if (token) {
      req = req.clone({
        setHeaders: { Authorization: `Bearer ${token}` }
      });
    }
    return next.handle(req);
  }
  ```

---

## 🎯 Estratégia de Aprendizado

### **1. Aprenda Fazendo**
- ✅ **Não apenas leia** - digite o código você mesmo
- ✅ **Quebre coisas** - experimente e veja o que acontece
- ✅ **Debugue** - use breakpoints e console.log
- ✅ **Refatore** - melhore o código depois que funcionar

### **2. Projeto Prático Incremental**
Construa um **Sistema de Gerenciamento de Tarefas** completo:

**Dia 1-3:** Setup + CRUD básico de tarefas
**Dia 4-7:** Adicionar autenticação JWT
**Dia 8-10:** Implementar processamento assíncrono
**Dia 11-14:** Criar frontend Angular básico

### **3. Técnica Pomodoro para Estudo**
- 25 min de estudo focado
- 5 min de pausa
- A cada 4 pomodoros, pausa de 15-30 min

### **4. Revisão Ativa**
- Explique conceitos em voz alta
- Ensine para alguém (ou para um pato de borracha 🦆)
- Crie mapas mentais dos conceitos

---

## 🚀 Dicas para o Desafio em Grupo

### **Antes do Desafio:**

1. **Prepare Snippets Reutilizáveis**
   - Salve templates de módulos, controllers, services
   - Tenha configuração de JWT pronta
   - Guarde exemplos de DTOs com validação

2. **Domine o NestJS CLI**
   ```bash
   nest g mo auth        # Gera módulo
   nest g co auth        # Gera controller
   nest g s auth         # Gera service
   nest g resource tasks # Gera tudo de uma vez!
   ```

3. **Conheça Atalhos do Editor**
   - Auto-import (Ctrl+Space no VSCode)
   - Refatoração rápida
   - Multi-cursor editing

### **Durante o Desafio:**

1. **Comunique-se Claramente**
   - Explique o que vai fazer antes de fazer
   - Use nomenclatura correta (não diga "aquele negócio")
   - Seja objetivo

2. **Priorize o Essencial**
   - Funcionalidade > Código perfeito
   - Faça funcionar primeiro, otimize depois
   - Use in-memory storage se não houver tempo para DB

3. **Estruture Bem o Código**
   - Um módulo por feature
   - DTOs para validação
   - Services para lógica de negócio
   - Controllers apenas para rotas

4. **Teste Rapidamente**
   - Use Thunder Client ou Postman
   - Teste cada endpoint assim que criar
   - Não acumule código sem testar

---

## 📋 Checklist de Conceitos para Dominar

### **TypeScript**
- [ ] Tipos básicos e interfaces
- [ ] Generics
- [ ] Decorators (@Injectable, @Controller, etc.)
- [ ] Async/await e Promises

### **NestJS**
- [ ] Arquitetura modular
- [ ] Dependency Injection
- [ ] Controllers e rotas
- [ ] Services e lógica de negócio
- [ ] DTOs e validação
- [ ] Guards para autenticação
- [ ] Pipes para transformação
- [ ] Exception filters

### **JWT**
- [ ] Como funciona JWT
- [ ] Implementar login/registro
- [ ] Proteger rotas com Guards
- [ ] Extrair usuário do token

### **Processamento Assíncrono**
- [ ] Conceito de filas
- [ ] Bull Queue básico
- [ ] Criar e processar jobs
- [ ] Casos de uso práticos

### **APIs REST**
- [ ] CRUD completo
- [ ] Verbos HTTP corretos
- [ ] Status codes apropriados
- [ ] Validação de dados

### **Angular**
- [ ] Components básicos
- [ ] Services e HttpClient
- [ ] Interceptors HTTP
- [ ] Guards de rotas
- [ ] Consumir API NestJS

---

## 🎓 Recursos Adicionais

### **Documentação Oficial**
- [NestJS Docs](https://docs.nestjs.com)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Angular Docs](https://angular.io/docs)

### **Cursos Recomendados**
- 🎓 NestJS Zero to Hero (Udemy)
- 🎓 Angular - The Complete Guide (Udemy)
- 🎥 Traversy Media - YouTube (tutoriais gratuitos)

### **Comunidades**
- [NestJS Discord](https://discord.gg/nestjs)
- Stack Overflow
- Reddit: r/nestjs

### **Ferramentas Úteis**
- [Postman](https://www.postman.com/) - Testar APIs
- [Thunder Client](https://www.thunderclient.com/) - Extensão VSCode
- [JWT.io](https://jwt.io/) - Debugar tokens
- [Docker](https://www.docker.com/) - Redis para Bull Queue

---

## 💡 Próximos Passos

1. **Comece pelo projeto prático** neste repositório
2. **Estude o código** - veja como tudo se conecta
3. **Modifique e experimente** - adicione features
4. **Consulte o CHEAT_SHEET.md** quando precisar de referência rápida
5. **Pratique, pratique, pratique!** 🚀

---

**Boa sorte no desafio! 💪**
