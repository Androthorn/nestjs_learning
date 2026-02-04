/**
 * 🧱 SERVICE - Regra de Negócio
 * 
 * Services contêm a LÓGICA do seu sistema.
 * São injetáveis (@Injectable) e reutilizáveis.
 */

import { Injectable, NotFoundException } from '@nestjs/common';

// ============================================
// INTERFACE PARA TIPAGEM
// ============================================

interface User {
    id: number;
    nome: string;
    email: string;
    ativo: boolean;
}

interface CreateUserDto {
    nome: string;
    email: string;
}

interface UpdateUserDto {
    nome?: string;
    email?: string;
    ativo?: boolean;
}

// ============================================
// SERVICE BÁSICO
// ============================================

@Injectable() // ← OBRIGATÓRIO para Dependency Injection
export class UsersService {
    // Simulando banco de dados em memória
    private users: User[] = [
        { id: 1, nome: 'João', email: 'joao@email.com', ativo: true },
        { id: 2, nome: 'Maria', email: 'maria@email.com', ativo: true },
    ];

    private nextId = 3;

    // ============================================
    // CRUD OPERATIONS
    // ============================================

    // CREATE
    create(dto: CreateUserDto): User {
        const novoUser: User = {
            id: this.nextId++,
            nome: dto.nome,
            email: dto.email,
            ativo: true,
        };

        this.users.push(novoUser);
        return novoUser;
    }

    // READ (todos)
    findAll(): User[] {
        return this.users;
    }

    // READ (um)
    findOne(id: number): User {
        const user = this.users.find((u) => u.id === id);

        if (!user) {
            // NestJS converte para HTTP 404 automaticamente!
            throw new NotFoundException(`Usuário ${id} não encontrado`);
        }

        return user;
    }

    // UPDATE
    update(id: number, dto: UpdateUserDto): User {
        const user = this.findOne(id); // Reutiliza e já valida

        // Atualiza apenas campos fornecidos
        Object.assign(user, dto);

        return user;
    }

    // DELETE
    remove(id: number): void {
        const index = this.users.findIndex((u) => u.id === id);

        if (index === -1) {
            throw new NotFoundException(`Usuário ${id} não encontrado`);
        }

        this.users.splice(index, 1);
    }

    // ============================================
    // REGRAS DE NEGÓCIO
    // ============================================

    // Regras ficam AQUI no service, não no controller!
    desativarUsuario(id: number): User {
        const user = this.findOne(id);
        user.ativo = false;
        return user;
    }

    buscarPorEmail(email: string): User | undefined {
        return this.users.find((u) => u.email === email);
    }

    emailJaExiste(email: string): boolean {
        return this.users.some((u) => u.email === email);
    }
}

// ============================================
// SERVICE COM DEPENDÊNCIAS
// ============================================

@Injectable()
export class NotificationService {
    enviarEmail(para: string, assunto: string, corpo: string): void {
        console.log(`📧 Enviando email para ${para}: ${assunto}`);
        // Lógica de envio...
    }
}

@Injectable()
export class UsersServiceCompleto {
    // Injeção de dependência via constructor
    constructor(
        private readonly notificationService: NotificationService,
        // private readonly usersRepository: UsersRepository,
    ) { }

    async criarUsuario(dto: CreateUserDto): Promise<User> {
        // Salva no banco
        const user: User = {
            id: Date.now(),
            ...dto,
            ativo: true,
        };

        // Envia email de boas-vindas
        this.notificationService.enviarEmail(
            dto.email,
            'Bem-vindo!',
            `Olá ${dto.nome}, sua conta foi criada com sucesso!`,
        );

        return user;
    }
}

// ============================================
// 💡 PERGUNTA DE OURO
// ============================================
// "Por que usar @Injectable()?"
// RESPOSTA:
//   - Permite que NestJS gerencie a instância
//   - Cria SINGLETON por padrão (uma instância compartilhada)
//   - Permite injetar OUTRAS dependências no constructor
//   - Facilita testes (pode injetar mocks)

export { UsersService, NotificationService, User, CreateUserDto };
