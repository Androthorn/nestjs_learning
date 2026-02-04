/**
 * 🧱 PIPES - Transformação e Validação
 * 
 * Pipes processam dados ANTES de chegar no controller.
 * Usados para: validação, transformação, parsing.
 */

import {
    PipeTransform,
    Injectable,
    ArgumentMetadata,
    BadRequestException,
    ParseIntPipe,
    ParseBoolPipe,
    ParseUUIDPipe,
    DefaultValuePipe,
    ValidationPipe,
} from '@nestjs/common';

// ============================================
// PIPES BUILT-IN DO NESTJS
// ============================================

/*
// No controller:

@Get(':id')
findOne(
  // Converte string para number, erro se inválido
  @Param('id', ParseIntPipe) id: number,
) {
  return this.service.findOne(id);
}

@Get()
findAll(
  // Converte string para boolean
  @Query('ativo', ParseBoolPipe) ativo: boolean,

  // Valor default se não fornecido
  @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
) {
  return this.service.findAll({ ativo, page });
}

@Get('uuid/:id')
findByUuid(
  // Valida se é UUID válido
  @Param('id', ParseUUIDPipe) id: string,
) {
  return this.service.findByUuid(id);
}
*/

// ============================================
// PIPE CUSTOMIZADO BÁSICO
// ============================================

@Injectable()
export class ParsePositiveIntPipe implements PipeTransform<string, number> {
    transform(value: string, metadata: ArgumentMetadata): number {
        const num = parseInt(value, 10);

        if (isNaN(num)) {
            throw new BadRequestException(`${metadata.data} deve ser um número`);
        }

        if (num <= 0) {
            throw new BadRequestException(`${metadata.data} deve ser positivo`);
        }

        return num;
    }
}

// Uso:
// @Get(':id')
// findOne(@Param('id', ParsePositiveIntPipe) id: number) { ... }

// ============================================
// PIPE PARA TRANSFORMAR DADOS
// ============================================

@Injectable()
export class TrimPipe implements PipeTransform {
    transform(value: unknown): unknown {
        if (typeof value === 'string') {
            return value.trim();
        }

        if (typeof value === 'object' && value !== null) {
            // Recursivamente trim strings em objetos
            const trimmed: Record<string, unknown> = {};
            for (const [key, val] of Object.entries(value)) {
                trimmed[key] = this.transform(val);
            }
            return trimmed;
        }

        return value;
    }
}

// ============================================
// PIPE PARA SLUG
// ============================================

@Injectable()
export class SlugPipe implements PipeTransform<string, string> {
    transform(value: string): string {
        return value
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '') // Remove acentos
            .replace(/[^a-z0-9]+/g, '-') // Substitui espaços/especiais
            .replace(/^-+|-+$/g, ''); // Remove hífens das pontas
    }
}

// Uso:
// @Post()
// create(@Body('titulo', SlugPipe) slug: string) {
//   // "Olá Mundo!" → "ola-mundo"
// }

// ============================================
// PIPE COM OPÇÕES
// ============================================

interface ParseEnumPipeOptions {
    enum: object;
    errorMessage?: string;
}

@Injectable()
export class ParseEnumPipe implements PipeTransform<string, string> {
    constructor(private options: ParseEnumPipeOptions) { }

    transform(value: string, metadata: ArgumentMetadata): string {
        const enumValues = Object.values(this.options.enum);

        if (!enumValues.includes(value)) {
            const msg =
                this.options.errorMessage ||
                `${metadata.data} deve ser: ${enumValues.join(', ')}`;
            throw new BadRequestException(msg);
        }

        return value;
    }
}

// Uso:
enum Status {
    ATIVO = 'ativo',
    INATIVO = 'inativo',
}

// @Get()
// findByStatus(
//   @Query('status', new ParseEnumPipe({ enum: Status })) status: Status,
// ) { ... }

// ============================================
// PIPE ASYNC (para validações externas)
// ============================================

@Injectable()
export class ValidateUserExistsPipe implements PipeTransform {
    // constructor(private usersService: UsersService) {}

    async transform(value: number, metadata: ArgumentMetadata): Promise<number> {
        // const user = await this.usersService.findById(value);
        // if (!user) {
        //   throw new BadRequestException(`Usuário ${value} não encontrado`);
        // }
        return value;
    }
}

// ============================================
// APLICANDO PIPES
// ============================================

/*
// 1. Por parâmetro
@Get(':id')
findOne(@Param('id', ParseIntPipe) id: number) { ... }

// 2. No método
@Post()
@UsePipes(ValidationPipe)
create(@Body() dto: CreateDto) { ... }

// 3. No controller inteiro
@Controller('users')
@UsePipes(TrimPipe)
export class UsersController { ... }

// 4. Global (main.ts)
app.useGlobalPipes(new ValidationPipe());
*/

// ============================================
// VALIDATION PIPE GLOBAL (RECOMENDADO)
// ============================================

/*
// main.ts
app.useGlobalPipes(
  new ValidationPipe({
    whitelist: true,              // Remove campos não declarados
    forbidNonWhitelisted: true,   // Erro se campo extra
    transform: true,              // Converte tipos
    disableErrorMessages: false,  // Mostra detalhes do erro

    // Opções avançadas:
    transformOptions: {
      enableImplicitConversion: true,
    },
    exceptionFactory: (errors) => {
      // Customizar formato de erro
      const messages = errors.map(e => ({
        field: e.property,
        errors: Object.values(e.constraints || {}),
      }));
      return new BadRequestException({ errors: messages });
    },
  }),
);
*/

// ============================================
// 💡 QUANDO CRIAR UM PIPE CUSTOMIZADO?
// ============================================

/*
 * ✅ Criar quando:
 *    - Precisa de transformação específica (slug, trim)
 *    - Validação que não existe no class-validator
 *    - Validação com dependência externa (banco, API)
 *
 * ❌ Não criar quando:
 *    - Existe pipe built-in (ParseIntPipe, etc)
 *    - Pode usar class-validator no DTO
 */

export { ParsePositiveIntPipe, TrimPipe, SlugPipe, ParseEnumPipe };
