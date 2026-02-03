# 🚀 NestJS Cheat Sheet - Referência Rápida

## 📦 Comandos NestJS CLI

### Criar Projeto
```bash
# Criar novo projeto
nest new project-name

# Iniciar servidor de desenvolvimento
npm run start:dev

# Build para produção
npm run build
```

### Gerar Recursos
```bash
# Módulo
nest g module users
nest g mo users              # Forma curta

# Controller
nest g controller users
nest g co users              # Forma curta

# Service
nest g service users
nest g s users               # Forma curta

# Gerar tudo de uma vez (module + controller + service + DTOs)
nest g resource tasks

# Guard
nest g guard auth/guards/jwt-auth

# Interceptor
nest g interceptor common/interceptors/logging

# Pipe
nest g pipe common/pipes/validation

# Filter
nest g filter common/filters/http-exception
```

---

## 🎨 Decorators Principais

### Controller Decorators
```typescript
@Controller('users')              // Define rota base
@Get()                           // GET request
@Post()                          // POST request
@Put(':id')                      // PUT request com parâmetro
@Patch(':id')                    // PATCH request
@Delete(':id')                   // DELETE request
@HttpCode(201)                   // Define status code customizado
@Header('Cache-Control', 'none') // Define header customizado
```

### Parameter Decorators
```typescript
@Param('id')                     // Pega parâmetro da URL
@Body()                          // Pega corpo da requisição
@Query()                         // Pega query parameters
@Headers()                       // Pega headers
@Req()                           // Objeto Request completo
@Res()                           // Objeto Response completo
```

### Class Decorators
```typescript
@Injectable()                    // Marca classe como injetável
@Module({})                      // Define um módulo
@UseGuards(JwtAuthGuard)        // Aplica guard
@UsePipes(ValidationPipe)       // Aplica pipe
@UseInterceptors(LoggingInterceptor) // Aplica interceptor
```

### Validation Decorators (class-validator)
```typescript
@IsString()                      // Valida string
@IsEmail()                       // Valida email
@IsNotEmpty()                    // Não pode ser vazio
@MinLength(6)                    // Tamanho mínimo
@MaxLength(20)                   // Tamanho máximo
@IsOptional()                    // Campo opcional
@IsNumber()                      // Valida número
@IsBoolean()                     // Valida boolean
@IsEnum(Status)                  // Valida enum
```

---

## 🏗️ Estrutura de Módulo Padrão

```typescript
import { Module } from '@nestjs/common';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';

@Module({
  imports: [],           // Outros módulos necessários
  controllers: [UsersController],
  providers: [UsersService],
  exports: [UsersService], // Exporta para outros módulos usarem
})
export class UsersModule {}
```

---

## 🎯 Controller Padrão

```typescript
import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Controller('users')
@UseGuards(JwtAuthGuard) // Protege todas as rotas
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  findAll() {
    return this.usersService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.usersService.findOne(+id);
  }

  @Post()
  create(@Body() createUserDto: CreateUserDto) {
    return this.usersService.create(createUserDto);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    return this.usersService.update(+id, updateUserDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.usersService.remove(+id);
  }
}
```

---

## 💼 Service Padrão

```typescript
import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './entities/user.entity';

@Injectable()
export class UsersService {
  private users: User[] = [];
  private currentId = 1;

  findAll(): User[] {
    return this.users;
  }

  findOne(id: number): User {
    const user = this.users.find(u => u.id === id);
    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    return user;
  }

  create(createUserDto: CreateUserDto): User {
    const user: User = {
      id: this.currentId++,
      ...createUserDto,
      createdAt: new Date(),
    };
    this.users.push(user);
    return user;
  }

  update(id: number, updateUserDto: UpdateUserDto): User {
    const user = this.findOne(id);
    Object.assign(user, updateUserDto);
    return user;
  }

  remove(id: number): void {
    const index = this.users.findIndex(u => u.id === id);
    if (index === -1) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    this.users.splice(index, 1);
  }
}
```

---

## 📝 DTO com Validação

```typescript
import { IsString, IsEmail, IsNotEmpty, MinLength } from 'class-validator';

export class CreateUserDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsEmail()
  @IsNotEmpty()
  email: string;

  @IsString()
  @MinLength(6)
  password: string;
}
```

```typescript
import { PartialType } from '@nestjs/mapped-types';
import { CreateUserDto } from './create-user.dto';

// Torna todos os campos opcionais
export class UpdateUserDto extends PartialType(CreateUserDto) {}
```

---

## 🔐 Autenticação JWT - Setup Completo

### 1. Instalar Dependências
```bash
npm install @nestjs/jwt @nestjs/passport passport passport-jwt bcrypt
npm install -D @types/passport-jwt @types/bcrypt
```

### 2. Auth Module
```typescript
import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { JwtStrategy } from './strategies/jwt.strategy';
import { UsersModule } from '../users/users.module';

@Module({
  imports: [
    UsersModule,
    PassportModule,
    JwtModule.register({
      secret: process.env.JWT_SECRET || 'your-secret-key',
      signOptions: { expiresIn: '1d' },
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService, JwtStrategy],
})
export class AuthModule {}
```

### 3. JWT Strategy
```typescript
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { UsersService } from '../../users/users.service';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private usersService: UsersService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: process.env.JWT_SECRET || 'your-secret-key',
    });
  }

  async validate(payload: any) {
    const user = await this.usersService.findOne(payload.sub);
    if (!user) {
      throw new UnauthorizedException();
    }
    return { userId: payload.sub, email: payload.email };
  }
}
```

### 4. JWT Auth Guard
```typescript
import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {}
```

### 5. Auth Service
```typescript
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  async register(email: string, password: string, name: string) {
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await this.usersService.create({
      email,
      password: hashedPassword,
      name,
    });
    return this.login(user);
  }

  async login(user: any) {
    const payload = { email: user.email, sub: user.id };
    return {
      access_token: this.jwtService.sign(payload),
      user: { id: user.id, email: user.email, name: user.name },
    };
  }

  async validateUser(email: string, password: string) {
    const user = await this.usersService.findByEmail(email);
    if (user && await bcrypt.compare(password, user.password)) {
      const { password, ...result } = user;
      return result;
    }
    throw new UnauthorizedException('Invalid credentials');
  }
}
```

### 6. Usar Guard em Rotas
```typescript
@Controller('tasks')
@UseGuards(JwtAuthGuard) // Protege todas as rotas
export class TasksController {
  // Rotas protegidas...
}

// Ou proteger rota específica
@Get('profile')
@UseGuards(JwtAuthGuard)
getProfile(@Req() req) {
  return req.user;
}
```

---

## 🔄 Processamento Assíncrono (Bull Queue)

### 1. Instalar Dependências
```bash
npm install @nestjs/bull bull
npm install -D @types/bull
```

### 2. Queue Module
```typescript
import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bull';
import { EmailProcessor } from './processors/email.processor';
import { QueueService } from './queue.service';

@Module({
  imports: [
    BullModule.forRoot({
      redis: {
        host: 'localhost',
        port: 6379,
      },
    }),
    BullModule.registerQueue({
      name: 'email',
    }),
  ],
  providers: [EmailProcessor, QueueService],
  exports: [QueueService],
})
export class QueueModule {}
```

### 3. Queue Service
```typescript
import { Injectable } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bull';
import { Queue } from 'bull';

@Injectable()
export class QueueService {
  constructor(@InjectQueue('email') private emailQueue: Queue) {}

  async sendWelcomeEmail(email: string, name: string) {
    await this.emailQueue.add('welcome', { email, name });
  }
}
```

### 4. Processor
```typescript
import { Process, Processor } from '@nestjs/bull';
import { Job } from 'bull';

@Processor('email')
export class EmailProcessor {
  @Process('welcome')
  async handleWelcomeEmail(job: Job) {
    const { email, name } = job.data;
    console.log(`Sending welcome email to ${email}`);
    // Lógica de envio de email aqui
    await new Promise(resolve => setTimeout(resolve, 2000)); // Simula delay
    console.log(`Email sent to ${email}`);
  }
}
```

---

## 🛠️ Configuração de Ambiente

### .env
```env
# Server
PORT=3000
NODE_ENV=development

# JWT
JWT_SECRET=your-super-secret-key-change-in-production
JWT_EXPIRES_IN=1d

# Redis (para Bull Queue)
REDIS_HOST=localhost
REDIS_PORT=6379

# Database (se usar)
DATABASE_URL=postgresql://user:password@localhost:5432/dbname
```

### Usar ConfigModule
```typescript
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true, // Torna disponível em todos os módulos
    }),
  ],
})
export class AppModule {}
```

---

## 🎯 Exception Handling

```typescript
import { HttpException, HttpStatus } from '@nestjs/common';

// Lançar exceção customizada
throw new HttpException('Forbidden', HttpStatus.FORBIDDEN);

// Exceções built-in
throw new BadRequestException('Invalid data');
throw new UnauthorizedException('Invalid credentials');
throw new NotFoundException('User not found');
throw new ForbiddenException('Access denied');
throw new ConflictException('Email already exists');
```

---

## 📊 Pipes de Validação

### Global Validation Pipe
```typescript
// main.ts
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,           // Remove campos não definidos no DTO
    forbidNonWhitelisted: true, // Lança erro se houver campos extras
    transform: true,            // Transforma tipos automaticamente
  }));
  
  await app.listen(3000);
}
```

---

## 🌐 CORS

```typescript
// main.ts
async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  app.enableCors({
    origin: 'http://localhost:4200', // URL do frontend Angular
    credentials: true,
  });
  
  await app.listen(3000);
}
```

---

## 🧪 Testar Endpoints

### Com cURL
```bash
# POST - Register
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"123456","name":"Test User"}'

# POST - Login
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"123456"}'

# GET com JWT
curl http://localhost:3000/users \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Com Thunder Client / Postman
1. Criar requisição POST para `/auth/login`
2. Copiar `access_token` da resposta
3. Em outras requisições, adicionar header:
   - Key: `Authorization`
   - Value: `Bearer YOUR_TOKEN_HERE`

---

## 📚 Snippets Úteis para o Desafio

### Decorator Customizado para Pegar Usuário
```typescript
import { createParamDecorator, ExecutionContext } from '@nestjs/common';

export const CurrentUser = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    return request.user;
  },
);

// Uso:
@Get('profile')
@UseGuards(JwtAuthGuard)
getProfile(@CurrentUser() user) {
  return user;
}
```

### Logging Interceptor
```typescript
import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest();
    const method = request.method;
    const url = request.url;
    const now = Date.now();

    return next.handle().pipe(
      tap(() => console.log(`${method} ${url} - ${Date.now() - now}ms`)),
    );
  }
}
```

---

## 🚀 Comandos Rápidos para o Desafio

```bash
# Setup rápido de um novo recurso
nest g resource tasks --no-spec

# Instalar todas as dependências de uma vez
npm install @nestjs/jwt @nestjs/passport passport passport-jwt bcrypt @nestjs/bull bull @nestjs/config class-validator class-transformer

# Iniciar Redis (Docker)
docker run -d -p 6379:6379 redis

# Rodar em modo watch
npm run start:dev
```

---

**💡 Dica Final:** Mantenha este cheat sheet aberto durante o desafio para consulta rápida!
