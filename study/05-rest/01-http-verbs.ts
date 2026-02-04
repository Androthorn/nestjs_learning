/**
 * 🌐 HTTP VERBS - Verbos REST
 * 
 * GET, POST, PUT, PATCH, DELETE - quando usar cada um.
 */

import {
    Controller,
    Get,
    Post,
    Put,
    Patch,
    Delete,
    Body,
    Param,
    HttpCode,
    HttpStatus,
} from '@nestjs/common';

// ============================================
// INTERFACE PARA EXEMPLOS
// ============================================

interface Task {
    id: number;
    titulo: string;
    descricao: string;
    concluida: boolean;
}

// ============================================
// CRUD COMPLETO COM VERBOS CORRETOS
// ============================================

@Controller('tasks')
export class TasksController {
    private tasks: Task[] = [
        { id: 1, titulo: 'Estudar', descricao: 'TypeScript', concluida: false },
    ];

    // ========================================
    // GET - Leitura (idempotente, cacheable)
    // ========================================

    // GET /tasks - Lista todos
    @Get()
    findAll(): Task[] {
        return this.tasks;
    }

    // GET /tasks/:id - Busca um específico
    @Get(':id')
    findOne(@Param('id') id: string): Task | undefined {
        return this.tasks.find((t) => t.id === parseInt(id));
    }

    // ========================================
    // POST - Criação (não idempotente)
    // ========================================

    // POST /tasks - Cria novo recurso
    @Post()
    @HttpCode(HttpStatus.CREATED) // 201
    create(@Body() dto: { titulo: string; descricao?: string }): Task {
        const novaTask: Task = {
            id: Date.now(),
            titulo: dto.titulo,
            descricao: dto.descricao || '',
            concluida: false,
        };
        this.tasks.push(novaTask);
        return novaTask;
    }

    // ========================================
    // PUT - Substituição completa (idempotente)
    // ========================================

    // PUT /tasks/:id - Substitui o recurso inteiro
    @Put(':id')
    replace(
        @Param('id') id: string,
        @Body() dto: { titulo: string; descricao: string; concluida: boolean },
    ): Task {
        const index = this.tasks.findIndex((t) => t.id === parseInt(id));

        if (index === -1) {
            // Poderia criar ou retornar 404
            throw new Error('Task not found');
        }

        // Substitui COMPLETAMENTE
        this.tasks[index] = {
            id: parseInt(id),
            titulo: dto.titulo,
            descricao: dto.descricao,
            concluida: dto.concluida,
        };

        return this.tasks[index];
    }

    // ========================================
    // PATCH - Atualização parcial (idempotente)
    // ========================================

    // PATCH /tasks/:id - Atualiza apenas campos enviados
    @Patch(':id')
    update(
        @Param('id') id: string,
        @Body() dto: Partial<{ titulo: string; descricao: string; concluida: boolean }>,
    ): Task {
        const task = this.tasks.find((t) => t.id === parseInt(id));

        if (!task) {
            throw new Error('Task not found');
        }

        // Atualiza APENAS os campos fornecidos
        Object.assign(task, dto);

        return task;
    }

    // ========================================
    // DELETE - Remoção (idempotente)
    // ========================================

    // DELETE /tasks/:id
    @Delete(':id')
    @HttpCode(HttpStatus.NO_CONTENT) // 204 - sem corpo
    remove(@Param('id') id: string): void {
        const index = this.tasks.findIndex((t) => t.id === parseInt(id));

        if (index !== -1) {
            this.tasks.splice(index, 1);
        }
        // DELETE é idempotente: deletar algo que não existe = ok
    }
}

// ============================================
// 📊 RESUMO DOS VERBOS
// ============================================

/*
 * | Verbo   | Ação         | Idempotente | Corpo Request | Retorno     |
 * |---------|--------------|-------------|---------------|-------------|
 * | GET     | Ler          | ✅ Sim      | ❌ Não        | 200 + dados |
 * | POST    | Criar        | ❌ Não      | ✅ Sim        | 201 + dados |
 * | PUT     | Substituir   | ✅ Sim      | ✅ Sim (todo) | 200 + dados |
 * | PATCH   | Atualizar    | ✅ Sim      | ✅ Sim (parte)| 200 + dados |
 * | DELETE  | Remover      | ✅ Sim      | ❌ Não        | 204 (vazio) |
 */

// ============================================
// 💡 O QUE É IDEMPOTENTE?
// ============================================

/*
 * IDEMPOTENTE = mesma requisição múltiplas vezes = mesmo resultado
 *
 * ✅ GET /users/1    → sempre retorna o mesmo usuário
 * ✅ PUT /users/1    → sempre deixa o usuário igual
 * ✅ DELETE /users/1 → usuário fica deletado (chamar de novo não muda nada)
 *
 * ❌ POST /users     → CADA chamada cria um NOVO usuário!
 *
 * Por que importa?
 * - Retry automático: se falhar, pode tentar de novo sem medo
 * - Cache: GET pode ser cacheado
 * - Segurança: operações idempotentes são mais seguras
 */

// ============================================
// PUT vs PATCH - Diferença Prática
// ============================================

/*
 * PUT: Substitui TUDO (envia objeto completo)
 *
 * PUT /users/1
 * {
 *   "nome": "João",
 *   "email": "joao@email.com",
 *   "idade": 25,
 *   "ativo": true
 * }
 *
 * Se enviar sem "idade", idade fica undefined!
 *
 * ---
 *
 * PATCH: Atualiza APENAS o que enviou
 *
 * PATCH /users/1
 * { "nome": "João Updated" }
 *
 * Só o nome muda, resto permanece igual.
 *
 * ---
 *
 * 💡 Na prática, PATCH é mais usado para updates parciais.
 *    PUT é mais usado quando você tem o objeto completo.
 */

export { TasksController };
