/**
 * 🔐 JWT SERVICE - Gerando e Validando Tokens
 * 
 * @nestjs/jwt fornece JwtService para trabalhar com tokens.
 */

import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

// ============================================
// INTERFACE DO PAYLOAD
// ============================================

interface JwtPayload {
    sub: number; // ID do usuário (padrão JWT)
    email: string;
    role: string;
}

interface TokenResponse {
    access_token: string;
}

// ============================================
// AUTH SERVICE COM JWT
// ============================================

@Injectable()
export class AuthService {
    constructor(private jwtService: JwtService) { }

    // ============================================
    // GERAR TOKEN
    // ============================================

    async gerarToken(userId: number, email: string, role: string): Promise<TokenResponse> {
        // Payload com dados do usuário
        const payload: JwtPayload = {
            sub: userId,
            email,
            role,
        };

        // Gera o token
        const token = await this.jwtService.signAsync(payload);

        return {
            access_token: token,
        };
    }

    // ============================================
    // VALIDAR TOKEN
    // ============================================

    async validarToken(token: string): Promise<JwtPayload | null> {
        try {
            // Verifica e decodifica o token
            const payload = await this.jwtService.verifyAsync<JwtPayload>(token);
            return payload;
        } catch (error) {
            // Token inválido ou expirado
            return null;
        }
    }

    // ============================================
    // DECODIFICAR SEM VALIDAR (cuidado!)
    // ============================================

    decodificarToken(token: string): JwtPayload | null {
        // NÃO valida assinatura! Use apenas para debugging.
        return this.jwtService.decode(token) as JwtPayload;
    }
}

// ============================================
// CONFIGURAÇÃO DO JWT MODULE
// ============================================

/*
// auth.module.ts
import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { AuthService } from './auth.service';

@Module({
  imports: [
    JwtModule.register({
      secret: process.env.JWT_SECRET || 'minha-chave-secreta',
      signOptions: {
        expiresIn: '1h',  // Token expira em 1 hora
      },
    }),
  ],
  providers: [AuthService],
  exports: [AuthService, JwtModule],
})
export class AuthModule {}
*/

// ============================================
// CONFIGURAÇÃO ASYNC (com ConfigService)
// ============================================

/*
// auth.module.ts - versão com ConfigService
import { ConfigModule, ConfigService } from '@nestjs/config';

@Module({
  imports: [
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        secret: config.get<string>('JWT_SECRET'),
        signOptions: {
          expiresIn: config.get<string>('JWT_EXPIRES_IN', '1h'),
        },
      }),
    }),
  ],
  // ...
})
export class AuthModule {}
*/

// ============================================
// OPÇÕES DO TOKEN
// ============================================

/*
// Opções disponíveis no signAsync:
await this.jwtService.signAsync(payload, {
  expiresIn: '1h',      // Tempo de expiração
  algorithm: 'HS256',   // Algoritmo (padrão)
  issuer: 'minha-api',  // Quem emitiu o token
  audience: 'meus-clientes', // Para quem é destinado
  jwtid: 'uuid-unico',  // ID único do token
});
*/

// ============================================
// 💡 BOAS PRÁTICAS
// ============================================

/*
 * ✅ Use variável de ambiente para JWT_SECRET
 * ✅ Secret deve ser longo e aleatório (mínimo 32 chars)
 * ✅ Defina expiração curta (15min a 1h)
 * ✅ Use refresh token para renovar
 *
 * ❌ Não exponha o secret no código
 * ❌ Não coloque dados sensíveis no payload
 * ❌ Não use expiração muito longa
 */

export { AuthService, JwtPayload };
