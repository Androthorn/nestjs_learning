/**
 * 🌐 RESOURCE-ORIENTED DESIGN
 * 
 * Como projetar APIs REST de forma correta.
 */

// ============================================
// PRINCÍPIOS REST
// ============================================

/*
 * 1. RECURSOS (nouns, não verbs)
 *    ✅ /users, /posts, /comments
 *    ❌ /getUsers, /createPost, /deleteComment
 *
 * 2. VERBOS HTTP indicam a ação
 *    GET /users      → listar
 *    POST /users     → criar
 *    GET /users/:id  → buscar um
 *    PUT /users/:id  → atualizar
 *    DELETE /users/:id → deletar
 *
 * 3. PLURAL para coleções
 *    ✅ /users (coleção)
 *    ✅ /users/123 (item da coleção)
 *
 * 4. HIERARQUIA para relacionamentos
 *    /users/:userId/posts    → posts do usuário
 *    /posts/:postId/comments → comentários do post
 */

// ============================================
// EXEMPLO: API DE BLOG
// ============================================

import { Controller, Get, Post, Put, Delete, Param, Body, Query } from '@nestjs/common';

// --- USERS ---
@Controller('users')
export class UsersController {
    @Get() // GET /users
    findAll(@Query('page') page: number = 1) {
        return { message: 'Lista de usuários', page };
    }

    @Get(':id') // GET /users/:id
    findOne(@Param('id') id: string) {
        return { message: `Usuário ${id}` };
    }

    @Post() // POST /users
    create(@Body() dto: { nome: string; email: string }) {
        return { message: 'Usuário criado', data: dto };
    }
}

// --- POSTS (de um usuário) ---
@Controller('users/:userId/posts')
export class UserPostsController {
    @Get() // GET /users/:userId/posts
    findAll(@Param('userId') userId: string) {
        return { message: `Posts do usuário ${userId}` };
    }

    @Post() // POST /users/:userId/posts
    create(
        @Param('userId') userId: string,
        @Body() dto: { titulo: string; conteudo: string },
    ) {
        return { message: `Post criado para usuário ${userId}`, data: dto };
    }
}

// --- POSTS (global) ---
@Controller('posts')
export class PostsController {
    @Get() // GET /posts
    findAll(@Query('page') page = 1, @Query('limit') limit = 10) {
        return { message: 'Todos os posts', page, limit };
    }

    @Get(':id') // GET /posts/:id
    findOne(@Param('id') id: string) {
        return { message: `Post ${id}` };
    }
}

// ============================================
// FILTROS, ORDENAÇÃO, PAGINAÇÃO
// ============================================

/*
 * Filtros via Query String:
 *   GET /posts?status=published
 *   GET /posts?author=123
 *   GET /posts?category=tech
 *
 * Ordenação:
 *   GET /posts?sort=createdAt
 *   GET /posts?sort=-createdAt (desc)
 *   GET /posts?orderBy=title&order=asc
 *
 * Paginação:
 *   GET /posts?page=2&limit=10
 *   GET /posts?offset=20&limit=10
 *
 * Busca:
 *   GET /posts?q=typescript
 *   GET /posts?search=nestjs
 */

// ============================================
// RESPOSTA PADRONIZADA
// ============================================

interface PaginatedResponse<T> {
    data: T[];
    meta: {
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    };
}

interface SingleResponse<T> {
    data: T;
}

interface ErrorResponse {
    statusCode: number;
    message: string;
    error: string;
    details?: object;
}

// Exemplo de resposta paginada:
/*
{
  "data": [
    { "id": 1, "titulo": "Post 1" },
    { "id": 2, "titulo": "Post 2" }
  ],
  "meta": {
    "total": 100,
    "page": 1,
    "limit": 10,
    "totalPages": 10
  }
}
*/

// ============================================
// AÇÕES ESPECÍFICAS (RPC-style)
// ============================================

/*
 * Às vezes REST puro não é suficiente.
 * Para ações específicas, use sub-recursos:
 *
 * POST /users/:id/activate     → ativar usuário
 * POST /users/:id/deactivate   → desativar usuário
 * POST /orders/:id/cancel      → cancelar pedido
 * POST /posts/:id/publish      → publicar post
 *
 * Ou verbos no caminho (menos RESTful, mas ok):
 * POST /auth/login
 * POST /auth/logout
 * POST /payments/process
 */

@Controller('users')
export class UsersActionsController {
    @Post(':id/activate') // POST /users/:id/activate
    activate(@Param('id') id: string) {
        return { message: `Usuário ${id} ativado` };
    }

    @Post(':id/deactivate')
    deactivate(@Param('id') id: string) {
        return { message: `Usuário ${id} desativado` };
    }

    @Post(':id/reset-password')
    resetPassword(@Param('id') id: string) {
        return { message: `Email de reset enviado para usuário ${id}` };
    }
}

// ============================================
// 💡 BOAS PRÁTICAS
// ============================================

/*
 * ✅ Use plural para recursos: /users, /posts
 * ✅ Use kebab-case: /user-profiles, /order-items
 * ✅ Máximo 2-3 níveis de aninhamento
 * ✅ Retorne objeto criado no POST
 * ✅ Use query strings para filtros
 * ✅ Versionamento: /api/v1/users
 *
 * ❌ Não use verbos: /getUsers, /createUser
 * ❌ Não exponha IDs internos sensíveis
 * ❌ Não use /users/all, /users/list
 * ❌ Evite aninhamento profundo: /a/1/b/2/c/3/d/4
 */

// ============================================
// VERSIONAMENTO
// ============================================

/*
 * Opções:
 *
 * 1. Na URL (mais comum):
 *    /api/v1/users
 *    /api/v2/users
 *
 * 2. No Header:
 *    Accept: application/vnd.api.v1+json
 *
 * 3. Query param:
 *    /users?version=1
 *
 * NestJS suporta versionamento built-in:
 * @Controller({ path: 'users', version: '1' })
 */

export { UsersController, PostsController, UsersActionsController };
