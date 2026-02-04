/**
 * 🧱 DECORATORS ESSENCIAIS do NestJS
 * 
 * Resumo rápido dos decorators mais usados.
 * Consulte este arquivo quando precisar de referência!
 */

// ============================================
// 📦 MÓDULOS
// ============================================

/*
@Module({
  imports: [],       // Módulos que este depende
  controllers: [],   // Controllers deste módulo
  providers: [],     // Services/Providers
  exports: [],       // O que outros módulos podem usar
})
export class MinhaModule {}

@Global()            // Módulo acessível globalmente (sem import)
*/

// ============================================
// 🎮 CONTROLLER
// ============================================

/*
@Controller('users')           // Prefixo da rota: /users
@Controller({ path: 'users', version: '1' })  // Versionamento

// HTTP Methods
@Get()                         // GET /users
@Get(':id')                    // GET /users/:id
@Post()                        // POST /users
@Put(':id')                    // PUT /users/:id (substituição)
@Patch(':id')                  // PATCH /users/:id (atualização parcial)
@Delete(':id')                 // DELETE /users/:id
@Head()                        // HEAD method
@Options()                     // OPTIONS method
@All()                         // Qualquer método HTTP

// Status Code
@HttpCode(201)                 // Define status de resposta
@HttpCode(HttpStatus.CREATED)  // Usando enum
*/

// ============================================
// 📥 PARÂMETROS DE REQUISIÇÃO
// ============================================

/*
// URL Params: /users/:id
@Param() params                // { id: '123' }
@Param('id') id: string        // '123'
@Param('id', ParseIntPipe) id: number  // 123

// Query String: /users?page=1&limit=10
@Query() query                 // { page: '1', limit: '10' }
@Query('page') page: string    // '1'

// Request Body
@Body() body                   // Objeto inteiro
@Body('nome') nome: string     // Campo específico

// Headers
@Headers() headers             // Todos os headers
@Headers('authorization') token: string

// Request/Response diretos
@Req() request: Request
@Res() response: Response

// IP do cliente
@Ip() ip: string

// Cookies
@Cookies() cookies
@Cookies('session') session: string
*/

// ============================================
// ⚙️ PROVIDERS / SERVICES
// ============================================

/*
@Injectable()                  // Marca classe como injetável

// Injeção no constructor
constructor(
  private usersService: UsersService,           // Por classe
  @Inject('TOKEN') private config: Config,      // Por token
  @Optional() private cache?: CacheService,     // Opcional
)

// Scope
@Injectable({ scope: Scope.DEFAULT })    // Singleton (padrão)
@Injectable({ scope: Scope.REQUEST })    // Nova instância por request
@Injectable({ scope: Scope.TRANSIENT })  // Nova instância sempre
*/

// ============================================
// 🛡️ GUARDS, PIPES, INTERCEPTORS
// ============================================

/*
// Aplicar guard
@UseGuards(AuthGuard)
@UseGuards(AuthGuard, RolesGuard)  // Múltiplos (ordem importa!)

// Aplicar pipe
@UsePipes(ValidationPipe)
@UsePipes(new ValidationPipe({ whitelist: true }))

// Aplicar interceptor
@UseInterceptors(LoggingInterceptor)
@UseInterceptors(CacheInterceptor)

// Exception filter
@UseFilters(HttpExceptionFilter)
*/

// ============================================
// 🎯 METADATA & CUSTOM DECORATORS
// ============================================

/*
// Definir metadata
@SetMetadata('roles', ['admin'])

// Ler metadata (no guard)
const roles = this.reflector.get<string[]>('roles', context.getHandler());
*/

// Custom decorator para roles:
import { SetMetadata } from '@nestjs/common';
export const Roles = (...roles: string[]) => SetMetadata('roles', roles);
// Uso: @Roles('admin', 'moderator')

// Custom decorator para pegar usuário:
import { createParamDecorator, ExecutionContext } from '@nestjs/common';

export const CurrentUser = createParamDecorator(
    (data: string, ctx: ExecutionContext) => {
        const request = ctx.switchToHttp().getRequest();
        const user = request.user;

        return data ? user?.[data] : user;
    },
);
// Uso: @CurrentUser() user ou @CurrentUser('id') userId

// ============================================
// 📊 OPENAPI / SWAGGER
// ============================================

/*
// Para documentação automática
@ApiTags('users')              // Agrupa endpoints
@ApiOperation({ summary: 'Busca usuários' })
@ApiResponse({ status: 200, description: 'Lista de usuários' })
@ApiParam({ name: 'id', type: 'number' })
@ApiQuery({ name: 'page', required: false })
@ApiBody({ type: CreateUserDto })
@ApiBearerAuth()              // Requer autenticação
*/

// ============================================
// 🔧 OUTROS ÚTEIS
// ============================================

/*
// Redirect
@Redirect('https://google.com', 301)

// Header de resposta
@Header('Cache-Control', 'none')

// Render view (com template engine)
@Render('index')

// SSE (Server-Sent Events)
@Sse('events')
*/

// ============================================
// 📋 RESUMO RÁPIDO
// ============================================

/*
| Decorator          | Uso                           |
|--------------------|-------------------------------|
| @Module            | Define um módulo              |
| @Controller        | Define prefixo de rotas       |
| @Get/@Post/...     | Define método HTTP            |
| @Injectable        | Marca como injetável          |
| @Param/@Query/@Body| Extrai dados da requisição    |
| @UseGuards         | Aplica guard (autenticação)   |
| @UsePipes          | Aplica pipe (validação)       |
| @SetMetadata       | Define metadata customizado   |
*/

export { Roles, CurrentUser };
