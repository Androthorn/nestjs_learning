/**
 * 🧪 TESTE DE CONTROLLER - Jest
 * 
 * Como testar controllers no NestJS.
 */

import { Test, TestingModule } from '@nestjs/testing';
import { Controller, Get, Post, Body, Param, Injectable, NotFoundException } from '@nestjs/common';

// ============================================
// SERVICE (dependência do controller)
// ============================================

interface User {
    id: number;
    nome: string;
}

@Injectable()
class UsersService {
    findAll(): User[] {
        return [
            { id: 1, nome: 'João' },
            { id: 2, nome: 'Maria' },
        ];
    }

    findOne(id: number): User {
        if (id === 999) throw new NotFoundException();
        return { id, nome: 'João' };
    }

    create(dto: { nome: string }): User {
        return { id: 1, nome: dto.nome };
    }
}

// ============================================
// CONTROLLER PARA TESTAR
// ============================================

@Controller('users')
class UsersController {
    constructor(private readonly usersService: UsersService) { }

    @Get()
    findAll(): User[] {
        return this.usersService.findAll();
    }

    @Get(':id')
    findOne(@Param('id') id: string): User {
        return this.usersService.findOne(parseInt(id));
    }

    @Post()
    create(@Body() dto: { nome: string }): User {
        return this.usersService.create(dto);
    }
}

// ============================================
// TESTES DO CONTROLLER
// ============================================

describe('UsersController', () => {
    let controller: UsersController;
    let service: UsersService;

    // Mock do service
    const mockUsersService = {
        findAll: jest.fn(),
        findOne: jest.fn(),
        create: jest.fn(),
    };

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            controllers: [UsersController],
            providers: [
                {
                    provide: UsersService,
                    useValue: mockUsersService, // Injeta o mock!
                },
            ],
        }).compile();

        controller = module.get<UsersController>(UsersController);
        service = module.get<UsersService>(UsersService);

        // Limpa os mocks antes de cada teste
        jest.clearAllMocks();
    });

    // ========================================
    // Testes
    // ========================================

    describe('findAll', () => {
        it('deve retornar array de usuários', () => {
            // Arrange: configura o que o mock vai retornar
            const usuarios = [{ id: 1, nome: 'João' }];
            mockUsersService.findAll.mockReturnValue(usuarios);

            // Act: chama o método
            const result = controller.findAll();

            // Assert: verifica o resultado
            expect(result).toEqual(usuarios);
            expect(mockUsersService.findAll).toHaveBeenCalled();
        });
    });

    describe('findOne', () => {
        it('deve retornar usuário por ID', () => {
            const usuario = { id: 1, nome: 'João' };
            mockUsersService.findOne.mockReturnValue(usuario);

            const result = controller.findOne('1');

            expect(result).toEqual(usuario);
            expect(mockUsersService.findOne).toHaveBeenCalledWith(1);
        });

        it('deve lançar exceção se usuário não existe', () => {
            mockUsersService.findOne.mockImplementation(() => {
                throw new NotFoundException();
            });

            expect(() => controller.findOne('999')).toThrow(NotFoundException);
        });
    });

    describe('create', () => {
        it('deve criar e retornar novo usuário', () => {
            const dto = { nome: 'Pedro' };
            const novoUsuario = { id: 3, nome: 'Pedro' };
            mockUsersService.create.mockReturnValue(novoUsuario);

            const result = controller.create(dto);

            expect(result).toEqual(novoUsuario);
            expect(mockUsersService.create).toHaveBeenCalledWith(dto);
        });
    });
});

// ============================================
// TESTE E2E (INTEGRAÇÃO)
// ============================================

/*
 * Testa a API completa via HTTP.
 * Arquivo: test/users.e2e-spec.ts
 *
 * import * as request from 'supertest';
 * import { INestApplication } from '@nestjs/common';
 * import { Test } from '@nestjs/testing';
 *
 * describe('UsersController (e2e)', () => {
 *   let app: INestApplication;
 *
 *   beforeAll(async () => {
 *     const moduleFixture = await Test.createTestingModule({
 *       imports: [AppModule],
 *     }).compile();
 *
 *     app = moduleFixture.createNestApplication();
 *     await app.init();
 *   });
 *
 *   afterAll(async () => {
 *     await app.close();
 *   });
 *
 *   it('/users (GET)', () => {
 *     return request(app.getHttpServer())
 *       .get('/users')
 *       .expect(200)
 *       .expect((res) => {
 *         expect(res.body).toBeInstanceOf(Array);
 *       });
 *   });
 *
 *   it('/users (POST)', () => {
 *     return request(app.getHttpServer())
 *       .post('/users')
 *       .send({ nome: 'Teste', email: 'teste@email.com' })
 *       .expect(201);
 *   });
 * });
 */

// ============================================
// 💡 UNIT TEST vs INTEGRATION TEST
// ============================================

/*
 * UNIT TEST (o que fizemos acima):
 *   - Testa componente isolado
 *   - Mocks para dependências
 *   - Rápido, muitos testes
 *
 * INTEGRATION/E2E TEST:
 *   - Testa sistema completo
 *   - HTTP real, banco real (ou mock)
 *   - Mais lento, menos testes
 *   - Pega problemas de integração
 *
 * Pirâmide de testes:
 *
 *        /\
 *       /E2E\        <- Poucos, lentos
 *      /──────\
 *     /Integr. \     <- Alguns
 *    /──────────\
 *   /   Unit     \   <- Muitos, rápidos
 *  ────────────────
 */

export { UsersController };
