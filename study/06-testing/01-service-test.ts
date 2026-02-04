/**
 * 🧪 TESTE DE SERVICE - Jest
 * 
 * Como testar services no NestJS.
 */

import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException } from '@nestjs/common';

// ============================================
// SERVICE PARA TESTAR
// ============================================

interface User {
    id: number;
    nome: string;
    email: string;
}

class UsersService {
    private users: User[] = [
        { id: 1, nome: 'João', email: 'joao@email.com' },
        { id: 2, nome: 'Maria', email: 'maria@email.com' },
    ];

    findAll(): User[] {
        return this.users;
    }

    findOne(id: number): User {
        const user = this.users.find((u) => u.id === id);
        if (!user) {
            throw new NotFoundException(`Usuário ${id} não encontrado`);
        }
        return user;
    }

    create(dto: { nome: string; email: string }): User {
        const user: User = {
            id: this.users.length + 1,
            ...dto,
        };
        this.users.push(user);
        return user;
    }

    remove(id: number): void {
        const index = this.users.findIndex((u) => u.id === id);
        if (index === -1) {
            throw new NotFoundException(`Usuário ${id} não encontrado`);
        }
        this.users.splice(index, 1);
    }
}

// ============================================
// TESTES
// ============================================

describe('UsersService', () => {
    let service: UsersService;

    // Roda ANTES de cada teste
    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            providers: [UsersService],
        }).compile();

        service = module.get<UsersService>(UsersService);
    });

    // ========================================
    // Estrutura: describe > it
    // ========================================

    describe('findAll', () => {
        it('deve retornar array de usuários', () => {
            const result = service.findAll();

            expect(result).toBeInstanceOf(Array);
            expect(result.length).toBeGreaterThan(0);
        });

        it('cada usuário deve ter id, nome e email', () => {
            const result = service.findAll();

            result.forEach((user) => {
                expect(user).toHaveProperty('id');
                expect(user).toHaveProperty('nome');
                expect(user).toHaveProperty('email');
            });
        });
    });

    describe('findOne', () => {
        it('deve retornar usuário quando ID existe', () => {
            const result = service.findOne(1);

            expect(result).toBeDefined();
            expect(result.id).toBe(1);
            expect(result.nome).toBe('João');
        });

        it('deve lançar NotFoundException quando ID não existe', () => {
            expect(() => service.findOne(999)).toThrow(NotFoundException);
        });

        it('deve incluir ID na mensagem de erro', () => {
            expect(() => service.findOne(999)).toThrow('Usuário 999 não encontrado');
        });
    });

    describe('create', () => {
        it('deve criar e retornar novo usuário', () => {
            const dto = { nome: 'Pedro', email: 'pedro@email.com' };

            const result = service.create(dto);

            expect(result).toMatchObject(dto);
            expect(result.id).toBeDefined();
        });

        it('deve adicionar usuário à lista', () => {
            const countAntes = service.findAll().length;

            service.create({ nome: 'Novo', email: 'novo@email.com' });

            const countDepois = service.findAll().length;
            expect(countDepois).toBe(countAntes + 1);
        });
    });

    describe('remove', () => {
        it('deve remover usuário existente', () => {
            const countAntes = service.findAll().length;

            service.remove(1);

            const countDepois = service.findAll().length;
            expect(countDepois).toBe(countAntes - 1);
        });

        it('deve lançar erro ao remover usuário inexistente', () => {
            expect(() => service.remove(999)).toThrow(NotFoundException);
        });
    });
});

// ============================================
// MATCHERS ÚTEIS DO JEST
// ============================================

/*
 * IGUALDADE
 * expect(x).toBe(y)           // igualdade exata (===)
 * expect(x).toEqual(y)        // igualdade profunda (objetos)
 * expect(x).toMatchObject(y)  // objeto contém propriedades
 *
 * VERDADEIRO/FALSO
 * expect(x).toBeTruthy()
 * expect(x).toBeFalsy()
 * expect(x).toBeNull()
 * expect(x).toBeUndefined()
 * expect(x).toBeDefined()
 *
 * NÚMEROS
 * expect(x).toBeGreaterThan(y)
 * expect(x).toBeLessThan(y)
 * expect(x).toBeGreaterThanOrEqual(y)
 *
 * STRINGS
 * expect(str).toContain('parte')
 * expect(str).toMatch(/regex/)
 *
 * ARRAYS
 * expect(arr).toContain(item)
 * expect(arr).toHaveLength(n)
 *
 * EXCEÇÕES
 * expect(() => fn()).toThrow()
 * expect(() => fn()).toThrow(Error)
 * expect(() => fn()).toThrow('mensagem')
 *
 * ASYNC
 * await expect(promise).resolves.toBe(valor)
 * await expect(promise).rejects.toThrow()
 */

// ============================================
// 💡 DICAS
// ============================================

/*
 * ✅ Nomeie testes de forma descritiva
 * ✅ Teste casos de sucesso E erro
 * ✅ Use describe para agrupar
 * ✅ Um assert por teste (quando possível)
 * ✅ Testes devem ser independentes
 *
 * COMANDOS:
 * npm test                    # roda todos
 * npm test -- --watch         # modo watch
 * npm test -- users.service   # arquivo específico
 * npm test -- --coverage      # cobertura de código
 */

export { UsersService };
