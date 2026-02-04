/**
 * 🧱 GUARDS - Proteção de Rotas
 * 
 * Guards decidem se uma requisição pode continuar.
 * Usados para: autenticação, autorização, rate limiting.
 */

import {
    Injectable,
    CanActivate,
    ExecutionContext,
    UnauthorizedException,
    ForbiddenException,
    SetMetadata,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Observable } from 'rxjs';

// ============================================
// GUARD BÁSICO
// ============================================

@Injectable()
export class AuthGuard implements CanActivate {
    canActivate(
        context: ExecutionContext,
    ): boolean | Promise<boolean> | Observable<boolean> {
        const request = context.switchToHttp().getRequest();

        // Verifica se tem token no header
        const token = request.headers.authorization;

        if (!token) {
            throw new UnauthorizedException('Token não fornecido');
        }

        // Valida o token (simplificado)
        if (token !== 'Bearer meu-token-secreto') {
            throw new UnauthorizedException('Token inválido');
        }

        // Adiciona usuário à requisição
        request.user = { id: 1, nome: 'João', role: 'admin' };

        return true; // Permite continuar
    }
}

// ============================================
// USANDO GUARD NO CONTROLLER
// ============================================

/*
import { UseGuards } from '@nestjs/common';

// Protege TODO o controller
@Controller('users')
@UseGuards(AuthGuard)
export class UsersController {
  @Get()
  findAll() { ... }
}

// OU protege apenas uma rota
@Controller('products')
export class ProductsController {
  @Get()
  findAll() { ... }  // Pública

  @Post()
  @UseGuards(AuthGuard)  // Protegida
  create() { ... }
}
*/

// ============================================
// GUARD DE ROLES (Autorização)
// ============================================

// 1. Decorator para definir roles permitidas
export const ROLES_KEY = 'roles';
export const Roles = (...roles: string[]) => SetMetadata(ROLES_KEY, roles);

// 2. Guard que verifica as roles
@Injectable()
export class RolesGuard implements CanActivate {
    constructor(private reflector: Reflector) { }

    canActivate(context: ExecutionContext): boolean {
        // Pega as roles definidas no decorator
        const requiredRoles = this.reflector.getAllAndOverride<string[]>(
            ROLES_KEY,
            [context.getHandler(), context.getClass()],
        );

        // Se não tem roles definidas, permite
        if (!requiredRoles) {
            return true;
        }

        // Pega usuário da requisição (colocado pelo AuthGuard)
        const { user } = context.switchToHttp().getRequest();

        if (!user) {
            throw new UnauthorizedException('Usuário não autenticado');
        }

        // Verifica se usuário tem alguma role necessária
        const hasRole = requiredRoles.some((role) => user.role === role);

        if (!hasRole) {
            throw new ForbiddenException(
                `Acesso negado. Requer: ${requiredRoles.join(' ou ')}`,
            );
        }

        return true;
    }
}

// ============================================
// USANDO ROLES NO CONTROLLER
// ============================================

/*
@Controller('admin')
@UseGuards(AuthGuard, RolesGuard)  // Ordem importa!
export class AdminController {

  @Get('dashboard')
  @Roles('admin')  // Só admin
  getDashboard() { ... }

  @Get('reports')
  @Roles('admin', 'moderator')  // Admin OU moderador
  getReports() { ... }
}
*/

// ============================================
// GUARD PÚBLICO (pular autenticação)
// ============================================

export const IS_PUBLIC_KEY = 'isPublic';
export const Public = () => SetMetadata(IS_PUBLIC_KEY, true);

@Injectable()
export class JwtAuthGuard implements CanActivate {
    constructor(private reflector: Reflector) { }

    canActivate(context: ExecutionContext): boolean {
        // Verifica se a rota é pública
        const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
            context.getHandler(),
            context.getClass(),
        ]);

        if (isPublic) {
            return true; // Pula autenticação
        }

        // Validação JWT normal...
        const request = context.switchToHttp().getRequest();
        const token = request.headers.authorization;
        // ...

        return true;
    }
}

/*
// Controller com rotas mistas
@Controller('products')
@UseGuards(JwtAuthGuard)  // Protege tudo por padrão
export class ProductsController {

  @Get()
  @Public()  // Esta rota é pública!
  findAll() { ... }

  @Post()
  create() { ... }  // Esta requer autenticação
}
*/

// ============================================
// GUARD GLOBAL
// ============================================

/*
// main.ts ou app.module.ts
// Aplica guard em TODAS as rotas

// Via main.ts:
const reflector = app.get(Reflector);
app.useGlobalGuards(new JwtAuthGuard(reflector));

// Via module (preferido para DI):
@Module({
  providers: [
    {
      provide: APP_GUARD,
      useClass: JwtAuthGuard,
    },
  ],
})
export class AppModule {}
*/

// ============================================
// FLUXO ONDE GUARD PODE FALHAR
// ============================================

/*
 * Request HTTP
 *    ↓
 * [Middleware]
 *    ↓
 * [GUARD] ← ❌ UnauthorizedException (401)
 *    ↓     ← ❌ ForbiddenException (403)
 * [Interceptor]
 *    ↓
 * [Pipe]
 *    ↓
 * [Controller]
 *
 * Se o Guard retornar false ou lançar exceção,
 * a requisição NÃO chega no controller!
 */

// ============================================
// 💡 PERGUNTA DE OURO
// ============================================

/*
 * "Qual a diferença entre Guard e Middleware?"
 *
 * MIDDLEWARE:
 *   - Executa ANTES de tudo
 *   - Não sabe qual route handler será chamado
 *   - Bom para: logging, CORS, parsing
 *
 * GUARD:
 *   - Tem acesso ao ExecutionContext
 *   - Sabe qual handler/controller será chamado
 *   - Pode usar Reflector para ler metadata
 *   - Bom para: autenticação, autorização
 */

export { AuthGuard, RolesGuard, JwtAuthGuard };
