/**
 * 🧱 PROVIDER - Injeção de Dependência
 * 
 * Providers são qualquer coisa que pode ser INJETADA.
 * Services são providers, mas providers são mais que services!
 */

import { Module, Injectable, Inject } from '@nestjs/common';

// ============================================
// FORMAS DE DEFINIR PROVIDERS
// ============================================

// 1️⃣ FORMA SIMPLES (mais comum)
// Registra a classe diretamente
@Injectable()
class UsersService {
    findAll() {
        return ['João', 'Maria'];
    }
}

// No módulo:
// providers: [UsersService]
// É equivalente a:
// providers: [{ provide: UsersService, useClass: UsersService }]

// ============================================
// 2️⃣ useClass - Usar outra classe
// ============================================

interface EmailService {
    enviar(para: string, msg: string): void;
}

@Injectable()
class EmailServiceReal implements EmailService {
    enviar(para: string, msg: string) {
        console.log(`📧 Enviando email real para ${para}`);
    }
}

@Injectable()
class EmailServiceMock implements EmailService {
    enviar(para: string, msg: string) {
        console.log(`🧪 [MOCK] Email para ${para}: ${msg}`);
    }
}

// No módulo:
// providers: [
//   {
//     provide: EmailServiceReal,
//     useClass: process.env.NODE_ENV === 'test'
//       ? EmailServiceMock
//       : EmailServiceReal,
//   },
// ]

// ============================================
// 3️⃣ useValue - Usar um valor específico
// ============================================

// Útil para configurações, constantes, mocks
const API_CONFIG = {
    baseUrl: 'https://api.exemplo.com',
    timeout: 5000,
};

// No módulo:
// providers: [
//   {
//     provide: 'API_CONFIG',
//     useValue: API_CONFIG,
//   },
// ]

// Para injetar (usar @Inject com o token):
@Injectable()
class ApiService {
    constructor(@Inject('API_CONFIG') private config: typeof API_CONFIG) { }

    getBaseUrl(): string {
        return this.config.baseUrl;
    }
}

// ============================================
// 4️⃣ useFactory - Criação dinâmica
// ============================================

// Útil quando precisa de lógica para criar o provider
// Pode injetar outros providers!

// No módulo:
// providers: [
//   {
//     provide: 'DATABASE_CONNECTION',
//     useFactory: async (configService: ConfigService) => {
//       const config = configService.get('database');
//       return await createConnection(config);
//     },
//     inject: [ConfigService], // Dependências da factory
//   },
// ]

// ============================================
// 5️⃣ useExisting - Alias para outro provider
// ============================================

// No módulo:
// providers: [
//   UsersService,
//   {
//     provide: 'AliasService',
//     useExisting: UsersService, // Aponta para o mesmo singleton
//   },
// ]

// ============================================
// TOKENS DE INJEÇÃO
// ============================================

// String token (menos seguro)
// @Inject('API_CONFIG')

// Symbol token (mais seguro)
const DATABASE_TOKEN = Symbol('DATABASE_CONNECTION');

// Class token (mais comum)
// constructor(private usersService: UsersService)

// ============================================
// SCOPE DOS PROVIDERS
// ============================================

import { Scope } from '@nestjs/common';

// SINGLETON (padrão) - uma instância para toda aplicação
@Injectable()
class SingletonService { }

// REQUEST - nova instância para cada request
@Injectable({ scope: Scope.REQUEST })
class RequestScopedService { }

// TRANSIENT - nova instância sempre que injetado
@Injectable({ scope: Scope.TRANSIENT })
class TransientService { }

// ============================================
// EXEMPLO COMPLETO: MÓDULO COM PROVIDERS
// ============================================

@Module({
    providers: [
        // Forma simples
        UsersService,

        // useClass
        {
            provide: 'EMAIL_SERVICE',
            useClass: EmailServiceReal,
        },

        // useValue
        {
            provide: 'APP_NAME',
            useValue: 'Minha Aplicação',
        },

        // useFactory
        {
            provide: 'TIMESTAMP',
            useFactory: () => new Date().toISOString(),
        },
    ],
    exports: [UsersService, 'EMAIL_SERVICE'],
})
class ProvidersExampleModule { }

// ============================================
// 💡 PERGUNTA DE OURO
// ============================================
// "Por que usar DI em vez de criar instâncias manualmente?"
// RESPOSTA:
//   1. SINGLETON automático (não cria duplicatas)
//   2. TESTABILIDADE (fácil injetar mocks)
//   3. DESACOPLAMENTO (depende de interface, não implementação)
//   4. GERENCIAMENTO (NestJS cuida do ciclo de vida)

/*
 * ❌ SEM DI (ruim):
 * class UsersController {
 *   private service = new UsersService(); // Cria nova instância!
 * }
 *
 * ✅ COM DI (bom):
 * class UsersController {
 *   constructor(private service: UsersService) {} // NestJS injeta
 * }
 */

export { UsersService, ApiService };
