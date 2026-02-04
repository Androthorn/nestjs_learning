/**
 * 🔐 AUTH CONTROLLER - Login e Registro
 * 
 * Endpoint de autenticação completo.
 */

import {
    Controller,
    Post,
    Body,
    HttpCode,
    HttpStatus,
    UnauthorizedException,
    ConflictException,
    Get,
} from '@nestjs/common';
import { IsEmail, IsNotEmpty, MinLength } from 'class-validator';

// ============================================
// DTOs
// ============================================

class RegisterDto {
    @IsNotEmpty({ message: 'Nome é obrigatório' })
    nome: string;

    @IsEmail({}, { message: 'Email inválido' })
    email: string;

    @MinLength(8, { message: 'Senha deve ter pelo menos 8 caracteres' })
    senha: string;
}

class LoginDto {
    @IsEmail()
    email: string;

    @IsNotEmpty()
    senha: string;
}

class TokenResponseDto {
    access_token: string;
    user: {
        id: number;
        nome: string;
        email: string;
    };
}

// ============================================
// AUTH CONTROLLER
// ============================================

// Importar decorators (comentado para não dar erro)
// import { Public } from './jwt-guard';
// import { CurrentUser } from './jwt-guard';

@Controller('auth')
export class AuthController {
    // Em produção, injetar AuthService e UsersService
    // constructor(
    //   private authService: AuthService,
    //   private usersService: UsersService,
    // ) {}

    // Simulação - em produção, usar banco de dados
    private users = [
        { id: 1, nome: 'Admin', email: 'admin@email.com', senha: '12345678', role: 'admin' },
    ];

    // ============================================
    // REGISTRO
    // ============================================

    @Post('register')
    // @Public() // Não precisa estar logado para registrar
    @HttpCode(HttpStatus.CREATED)
    async register(@Body() dto: RegisterDto): Promise<TokenResponseDto> {
        // 1. Verificar se email já existe
        const existe = this.users.find((u) => u.email === dto.email);
        if (existe) {
            throw new ConflictException('Email já cadastrado');
        }

        // 2. Hash da senha (usar bcrypt em produção!)
        // const senhaHash = await bcrypt.hash(dto.senha, 10);

        // 3. Criar usuário
        const novoUsuario = {
            id: this.users.length + 1,
            nome: dto.nome,
            email: dto.email,
            senha: dto.senha, // Em produção: senhaHash
            role: 'user',
        };
        this.users.push(novoUsuario);

        // 4. Gerar token
        // const token = await this.authService.gerarToken(novoUsuario);
        const token = 'jwt-token-simulado';

        return {
            access_token: token,
            user: {
                id: novoUsuario.id,
                nome: novoUsuario.nome,
                email: novoUsuario.email,
            },
        };
    }

    // ============================================
    // LOGIN
    // ============================================

    @Post('login')
    // @Public() // Não precisa estar logado para fazer login
    @HttpCode(HttpStatus.OK)
    async login(@Body() dto: LoginDto): Promise<TokenResponseDto> {
        // 1. Buscar usuário por email
        const usuario = this.users.find((u) => u.email === dto.email);

        if (!usuario) {
            // Mensagem genérica para não revelar se email existe
            throw new UnauthorizedException('Credenciais inválidas');
        }

        // 2. Verificar senha (usar bcrypt.compare em produção!)
        // const senhaValida = await bcrypt.compare(dto.senha, usuario.senha);
        const senhaValida = dto.senha === usuario.senha;

        if (!senhaValida) {
            throw new UnauthorizedException('Credenciais inválidas');
        }

        // 3. Gerar token
        // const token = await this.authService.gerarToken(usuario);
        const token = 'jwt-token-simulado';

        return {
            access_token: token,
            user: {
                id: usuario.id,
                nome: usuario.nome,
                email: usuario.email,
            },
        };
    }

    // ============================================
    // PERFIL DO USUÁRIO LOGADO
    // ============================================

    @Get('me')
    // Requer autenticação (JWT Guard global)
    getProfile(/* @CurrentUser() user */) {
        // return user;
        return { message: 'Dados do usuário logado' };
    }

    // ============================================
    // REFRESH TOKEN (opcional)
    // ============================================

    @Post('refresh')
    @HttpCode(HttpStatus.OK)
    async refresh(/* @CurrentUser() user */): Promise<{ access_token: string }> {
        // 1. Usuário já foi validado pelo guard
        // 2. Gerar novo token
        // const token = await this.authService.gerarToken(user);

        return { access_token: 'novo-token-simulado' };
    }
}

// ============================================
// FLUXO COMPLETO DE LOGIN
// ============================================

/*
 * 1. Cliente envia POST /auth/login
 *    Body: { email, senha }
 *
 * 2. Servidor valida credenciais
 *    - Busca usuário no banco
 *    - Compara senha (bcrypt)
 *
 * 3. Servidor gera JWT
 *    - Payload: { sub: userId, email, role }
 *    - Assina com secret
 *
 * 4. Servidor retorna token
 *    { access_token: "...", user: {...} }
 *
 * 5. Cliente armazena token
 *    localStorage.setItem('token', token)
 *
 * 6. Próximas requests incluem header
 *    Authorization: Bearer <token>
 */

// ============================================
// 💡 BOAS PRÁTICAS DE AUTH
// ============================================

/*
 * ✅ Use bcrypt para hash de senhas
 * ✅ Mensagens de erro genéricas ("credenciais inválidas")
 * ✅ Rate limiting (evitar brute force)
 * ✅ Token com expiração curta + refresh token
 * ✅ HTTPS em produção
 *
 * ❌ Nunca armazene senhas em texto plano
 * ❌ Não revele se o email existe ou não
 * ❌ Não use tokens que não expiram
 */

export { AuthController, RegisterDto, LoginDto };
