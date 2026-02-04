/**
 * 🧱 MODULE - Fronteira Lógica
 * 
 * Módulo é a UNIDADE DE ORGANIZAÇÃO no NestJS.
 * Agrupa controllers, services e providers relacionados.
 */

import { Module } from '@nestjs/common';
// import { UsersController } from './users.controller';
// import { UsersService } from './users.service';

// ============================================
// MÓDULO BÁSICO
// ============================================

@Module({
    // Outros módulos que este módulo PRECISA
    imports: [],

    // Classes que recebem requisições HTTP
    controllers: [
        // UsersController,
    ],

    // Classes injetáveis (services, repositories, etc)
    providers: [
        // UsersService,
    ],

    // Classes que OUTROS MÓDULOS podem usar
    exports: [
        // UsersService,
    ],
})
export class UsersModule { }

// ============================================
// CONCEITOS-CHAVE
// ============================================

/*
 * 📦 imports: módulos que este módulo DEPENDE
 *    - Se UsersModule precisa de DatabaseModule, importa aqui
 *
 * 🎮 controllers: recebem HTTP requests
 *    - Cada controller é uma "porta de entrada" HTTP
 *
 * ⚙️ providers: serviços injetáveis
 *    - Services, repositories, helpers, etc
 *    - O NestJS cria UMA instância e reutiliza (singleton)
 *
 * 📤 exports: o que OUTROS módulos podem usar
 *    - Se AuthModule precisa de UsersService, UsersModule deve exportá-lo
 */

// ============================================
// EXEMPLO COMPLETO COM DEPENDÊNCIAS
// ============================================

/*
@Module({
  imports: [
    TypeOrmModule.forFeature([User]),  // Entidade do banco
    forwardRef(() => AuthModule),       // Dependência circular
  ],
  controllers: [UsersController],
  providers: [
    UsersService,
    {
      // Provider customizado
      provide: 'HASH_SERVICE',
      useClass: BcryptHashService,
    },
  ],
  exports: [UsersService],  // Outros módulos podem injetar UsersService
})
export class UsersModule {}
*/

// ============================================
// MÓDULO GLOBAL (acessível em todo lugar)
// ============================================

/*
@Global()  // Não precisa importar em outros módulos
@Module({
  providers: [ConfigService],
  exports: [ConfigService],
})
export class ConfigModule {}
*/

// ============================================
// 💡 PERGUNTA DE OURO
// ============================================
// "Por que separar em módulos?"
// RESPOSTA:
//   - Organização: cada feature em seu próprio módulo
//   - Encapsulamento: só exporta o que for necessário
//   - Lazy loading: pode carregar módulos sob demanda
//   - Testabilidade: fácil de mockar dependências
