/**
 * 🔐 JWT GUARD - Proteção de Rotas
 * 
 * Guard que valida o token JWT e extrai o usuário.
 */

import {
    Injectable,
    CanActivate,
    ExecutionContext,
    UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';
import { Reflector } from '@nestjs/core';

// ============================================
// DECORATOR PARA ROTAS PÚBLICAS
// ============================================

import { SetMetadata } from '@nestjs/common';

export const IS_PUBLIC_KEY = 'isPublic';
export const Public = () => SetMetadata(IS_PUBLIC_KEY, true);

// ============================================
// JWT AUTH GUARD
// ============================================

interface JwtPayload {
    sub: number;
    email: string;
    role: string;
}

@Injectable()
export class JwtAuthGuard implements CanActivate {
    constructor(
        private jwtService: JwtService,
        private reflector: Reflector,
    ) { }

    async canActivate(context: ExecutionContext): Promise<boolean> {
        // 1. Verifica se a rota é pública
        const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
            context.getHandler(),
            context.getClass(),
        ]);

        if (isPublic) {
            return true; // Pula autenticação
        }

        // 2. Extrai o request
        const request = context.switchToHttp().getRequest<Request>();

        // 3. Extrai o token do header
        const token = this.extractTokenFromHeader(request);

        if (!token) {
            throw new UnauthorizedException('Token não fornecido');
        }

        // 4. Valida o token
        try {
            const payload = await this.jwtService.verifyAsync<JwtPayload>(token, {
                secret: process.env.JWT_SECRET,
            });

            // 5. Adiciona o usuário à requisição
            request['user'] = {
                id: payload.sub,
                email: payload.email,
                role: payload.role,
            };
        } catch (error) {
            throw new UnauthorizedException('Token inválido ou expirado');
        }

        return true;
    }

    // ============================================
    // EXTRAIR TOKEN DO HEADER
    // ============================================

    private extractTokenFromHeader(request: Request): string | undefined {
        // Header: Authorization: Bearer <token>
        const [type, token] = request.headers.authorization?.split(' ') ?? [];

        return type === 'Bearer' ? token : undefined;
    }
}

// ============================================
// REGISTRAR GUARD GLOBALMENTE
// ============================================

/*
// app.module.ts
import { APP_GUARD } from '@nestjs/core';

@Module({
  providers: [
    {
      provide: APP_GUARD,
      useClass: JwtAuthGuard,
    },
  ],
})
export class AppModule {}

// Agora TODAS as rotas requerem autenticação por padrão!
// Use @Public() para rotas que não precisam de auth.
*/

// ============================================
// USANDO NO CONTROLLER
// ============================================

/*
@Controller('users')
export class UsersController {
  
  @Get()
  @Public()  // Rota pública, não precisa de token
  findAll() { ... }

  @Get('profile')
  // Esta rota precisa de token!
  getProfile(@Req() req) {
    return req.user;  // { id, email, role }
  }

  @Post()
  @Roles('admin')  // Só admin pode criar
  create(@Body() dto) { ... }
}
*/

// ============================================
// DECORATOR PARA EXTRAIR USUÁRIO
// ============================================

import { createParamDecorator } from '@nestjs/common';

export const CurrentUser = createParamDecorator(
    (data: string, ctx: ExecutionContext) => {
        const request = ctx.switchToHttp().getRequest();
        const user = request.user;

        // Se pediu campo específico, retorna só ele
        return data ? user?.[data] : user;
    },
);

/*
// Uso no controller:
@Get('me')
getMe(@CurrentUser() user) {
  return user; // { id, email, role }
}

@Get('my-id')
getMyId(@CurrentUser('id') userId: number) {
  return { userId };
}
*/

// ============================================
// TIPOS PARA REQUEST TIPADO
// ============================================

// Extender interface Request do Express
declare global {
    namespace Express {
        interface Request {
            user?: {
                id: number;
                email: string;
                role: string;
            };
        }
    }
}

// ============================================
// 💡 FLUXO COMPLETO
// ============================================

/*
 * Request com token
 *       ↓
 * [JwtAuthGuard]
 *   │
 *   ├─ É @Public()? → Sim → Continua sem validar
 *   │
 *   ├─ Tem token? → Não → 401 Unauthorized
 *   │
 *   ├─ Token válido? → Não → 401 Unauthorized
 *   │
 *   └─ Adiciona req.user → Continua para controller
 *       ↓
 * [Controller] usa @CurrentUser()
 */

export { JwtAuthGuard, Public, CurrentUser };
