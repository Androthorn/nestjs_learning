/**
 * 🧱 DTOs e VALIDAÇÃO
 * 
 * DTO = Data Transfer Object = Contrato de entrada
 * class-validator = Decorators para validar dados
 */

import {
    IsString,
    IsEmail,
    IsNotEmpty,
    IsOptional,
    IsInt,
    IsPositive,
    Min,
    Max,
    MinLength,
    MaxLength,
    IsEnum,
    IsArray,
    ValidateNested,
    IsBoolean,
    Matches,
} from 'class-validator';
import { Type } from 'class-transformer';

// ============================================
// DTO BÁSICO COM VALIDAÇÃO
// ============================================

export class CreateUserDto {
    @IsString({ message: 'Nome deve ser uma string' })
    @IsNotEmpty({ message: 'Nome é obrigatório' })
    @MinLength(2, { message: 'Nome deve ter pelo menos 2 caracteres' })
    @MaxLength(100, { message: 'Nome deve ter no máximo 100 caracteres' })
    nome: string;

    @IsEmail({}, { message: 'Email inválido' })
    @IsNotEmpty({ message: 'Email é obrigatório' })
    email: string;

    @IsString()
    @MinLength(8, { message: 'Senha deve ter pelo menos 8 caracteres' })
    @Matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, {
        message: 'Senha deve conter maiúscula, minúscula e número',
    })
    senha: string;
}

// ============================================
// DTO COM CAMPOS OPCIONAIS
// ============================================

export class UpdateUserDto {
    @IsOptional()
    @IsString()
    @MinLength(2)
    nome?: string;

    @IsOptional()
    @IsEmail()
    email?: string;

    @IsOptional()
    @IsBoolean()
    ativo?: boolean;
}

// ============================================
// VALIDAÇÃO DE NÚMEROS
// ============================================

export class PaginationDto {
    @IsOptional()
    @IsInt({ message: 'Página deve ser um inteiro' })
    @IsPositive({ message: 'Página deve ser positiva' })
    @Type(() => Number) // Transforma query string em número!
    page?: number = 1;

    @IsOptional()
    @IsInt()
    @Min(1, { message: 'Limite mínimo é 1' })
    @Max(100, { message: 'Limite máximo é 100' })
    @Type(() => Number)
    limit?: number = 10;
}

// ============================================
// VALIDAÇÃO COM ENUM
// ============================================

enum UserRole {
    ADMIN = 'admin',
    USER = 'user',
    MODERATOR = 'moderator',
}

export class CreateAdminDto {
    @IsString()
    @IsNotEmpty()
    nome: string;

    @IsEmail()
    email: string;

    @IsEnum(UserRole, {
        message: `Role deve ser: ${Object.values(UserRole).join(', ')}`,
    })
    role: UserRole;
}

// ============================================
// OBJETOS ANINHADOS
// ============================================

class EnderecoDto {
    @IsString()
    @IsNotEmpty()
    rua: string;

    @IsString()
    @IsNotEmpty()
    cidade: string;

    @IsString()
    @MinLength(8)
    @MaxLength(8)
    cep: string;
}

export class CreateUserComEnderecoDto {
    @IsString()
    @IsNotEmpty()
    nome: string;

    @IsEmail()
    email: string;

    @ValidateNested() // Valida objeto aninhado
    @Type(() => EnderecoDto) // Transforma para a classe
    endereco: EnderecoDto;
}

// ============================================
// ARRAYS
// ============================================

export class CreateTaskDto {
    @IsString()
    @IsNotEmpty()
    titulo: string;

    @IsOptional()
    @IsArray()
    @IsString({ each: true }) // Valida cada item do array
    tags?: string[];

    @IsOptional()
    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => SubtaskDto)
    subtarefas?: SubtaskDto[];
}

class SubtaskDto {
    @IsString()
    @IsNotEmpty()
    titulo: string;

    @IsBoolean()
    @IsOptional()
    concluida?: boolean = false;
}

// ============================================
// CONFIGURANDO VALIDAÇÃO NO NESTJS
// ============================================

/*
// main.ts
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,        // Remove campos não declarados no DTO
      forbidNonWhitelisted: true, // Erro se enviar campo extra
      transform: true,        // Transforma tipos automaticamente
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  await app.listen(3000);
}
*/

// ============================================
// USANDO NO CONTROLLER
// ============================================

/*
@Controller('users')
export class UsersController {
  @Post()
  create(@Body() dto: CreateUserDto) {
    // Se chegou aqui, DTO é válido!
    // Campos extras foram removidos (whitelist)
    return this.usersService.create(dto);
  }

  @Get()
  findAll(@Query() pagination: PaginationDto) {
    // page e limit já são números (transform)
    return this.usersService.findAll(pagination);
  }
}
*/

// ============================================
// 💡 ONDE VALIDAR E POR QUÊ?
// ============================================

/*
 * ✅ VALIDAR NA ENTRADA (DTO):
 *    - Tipo dos dados
 *    - Formato (email, CEP, etc)
 *    - Tamanho (min/max length)
 *    - Campos obrigatórios
 *
 * ✅ VALIDAR NO SERVICE (regra de negócio):
 *    - Email já existe?
 *    - Usuário tem permissão?
 *    - Saldo suficiente?
 *    - Estoque disponível?
 *
 * 💡 DTO valida FORMATO, Service valida NEGÓCIO
 */

// ============================================
// DECORATORS ÚTEIS DO class-validator
// ============================================

/*
 * STRINGS:
 *   @IsString() @IsNotEmpty() @MinLength() @MaxLength()
 *   @IsEmail() @IsUrl() @IsUUID() @Matches(regex)
 *
 * NÚMEROS:
 *   @IsNumber() @IsInt() @IsPositive() @IsNegative()
 *   @Min() @Max() @IsDivisibleBy()
 *
 * BOOLEAN:
 *   @IsBoolean()
 *
 * ARRAYS:
 *   @IsArray() @ArrayMinSize() @ArrayMaxSize()
 *   @ArrayUnique()
 *
 * DATAS:
 *   @IsDate() @IsDateString() @MinDate() @MaxDate()
 *
 * OUTROS:
 *   @IsEnum() @IsOptional() @ValidateIf()
 *   @ValidateNested() @Type()
 */
