/**
 * 🧱 CONTROLLER - Entrada HTTP
 * 
 * Controllers recebem requests e retornam responses.
 * NÃO devem ter lógica de negócio (delega para services)!
 */

import {
    Controller,
    Get,
    Post,
    Put,
    Patch,
    Delete,
    Param,
    Query,
    Body,
    HttpCode,
    HttpStatus,
    ParseIntPipe,
} from '@nestjs/common';

// ============================================
// CONTROLLER BÁSICO
// ============================================

// O prefixo da rota é definido no decorator
@Controller('users') // Todas as rotas começam com /users
export class UsersController {
    // GET /users
    @Get()
    findAll() {
        return { message: 'Lista de todos os usuários' };
    }

    // GET /users/:id
    @Get(':id')
    findOne(@Param('id') id: string) {
        return { message: `Usuário com ID: ${id}` };
    }

    // POST /users
    @Post()
    @HttpCode(HttpStatus.CREATED) // 201
    create(@Body() body: { nome: string; email: string }) {
        return { message: 'Usuário criado', data: body };
    }

    // PUT /users/:id (substituição completa)
    @Put(':id')
    update(@Param('id') id: string, @Body() body: { nome: string }) {
        return { message: `Usuário ${id} atualizado`, data: body };
    }

    // PATCH /users/:id (atualização parcial)
    @Patch(':id')
    partialUpdate(@Param('id') id: string, @Body() body: Partial<{ nome: string }>) {
        return { message: `Usuário ${id} parcialmente atualizado`, data: body };
    }

    // DELETE /users/:id
    @Delete(':id')
    @HttpCode(HttpStatus.NO_CONTENT) // 204
    remove(@Param('id') id: string) {
        // Não retorna nada (204)
    }
}

// ============================================
// DECORATORS DE PARÂMETROS
// ============================================

@Controller('examples')
export class ExamplesController {
    // @Param - parâmetros da URL
    // GET /examples/:id
    @Get(':id')
    getById(@Param('id') id: string) {
        return { id };
    }

    // @Param com Pipe de validação
    @Get('validated/:id')
    getByIdValidated(@Param('id', ParseIntPipe) id: number) {
        // id é garantidamente um number!
        return { id, tipo: typeof id };
    }

    // @Query - query strings
    // GET /examples?page=1&limit=10
    @Get()
    getWithQuery(
        @Query('page') page: string = '1',
        @Query('limit') limit: string = '10',
    ) {
        return { page: parseInt(page), limit: parseInt(limit) };
    }

    // @Body - corpo da requisição
    // POST /examples
    @Post()
    createWithBody(@Body() body: { titulo: string; descricao?: string }) {
        return { received: body };
    }

    // Pegar apenas parte do body
    @Post('partial')
    createPartial(@Body('titulo') titulo: string) {
        return { titulo };
    }
}

// ============================================
// ROTAS ANINHADAS
// ============================================

@Controller('users/:userId/posts') // /users/123/posts
export class UserPostsController {
    // GET /users/:userId/posts
    @Get()
    findAll(@Param('userId') userId: string) {
        return { message: `Posts do usuário ${userId}` };
    }

    // GET /users/:userId/posts/:postId
    @Get(':postId')
    findOne(
        @Param('userId') userId: string,
        @Param('postId') postId: string,
    ) {
        return { userId, postId };
    }
}

// ============================================
// FLUXO DE REQUISIÇÃO
// ============================================

/*
 * Request HTTP
 *    ↓
 * [Middleware] (opcional)
 *    ↓
 * [Guard] - verifica se pode acessar
 *    ↓
 * [Interceptor] - antes do controller
 *    ↓
 * [Pipe] - valida/transforma dados
 *    ↓
 * [CONTROLLER] ← você está aqui
 *    ↓
 * [Service] - lógica de negócio
 *    ↓
 * [Interceptor] - depois do controller
 *    ↓
 * Response HTTP
 */

// ============================================
// 💡 PERGUNTA DE OURO
// ============================================
// "O que NÃO deve ter num controller?"
// RESPOSTA:
//   ❌ Lógica de negócio (vai no Service)
//   ❌ Acesso direto ao banco (vai no Repository)
//   ❌ Validação complexa (vai no Pipe/DTO)
//
//   ✅ Controller só: recebe request → delega → retorna response
