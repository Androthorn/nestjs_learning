/**
 * 🧪 MOCKING - Técnicas de Mock no Jest
 * 
 * Como criar mocks para isolar testes.
 */

// ============================================
// MOCK BÁSICO DE FUNÇÃO
// ============================================

// Criar mock function
const mockFn = jest.fn();

// Chamar
mockFn('arg1', 'arg2');

// Verificar
mockFn.mock.calls; // [['arg1', 'arg2']]
mockFn.mock.calls.length; // 1

// Matchers
expect(mockFn).toHaveBeenCalled();
expect(mockFn).toHaveBeenCalledWith('arg1', 'arg2');
expect(mockFn).toHaveBeenCalledTimes(1);

// ============================================
// CONFIGURANDO RETORNO DO MOCK
// ============================================

const mockRetorno = jest.fn();

// Retorno fixo
mockRetorno.mockReturnValue(42);
console.log(mockRetorno()); // 42

// Retorno único (só uma vez)
mockRetorno.mockReturnValueOnce(1).mockReturnValueOnce(2);
console.log(mockRetorno()); // 1
console.log(mockRetorno()); // 2
console.log(mockRetorno()); // undefined (ou valor padrão)

// Retorno Promise
const mockAsync = jest.fn();
mockAsync.mockResolvedValue({ data: 'ok' });
// await mockAsync() → { data: 'ok' }

mockAsync.mockRejectedValue(new Error('Falhou'));
// await mockAsync() → throws Error

// ============================================
// MOCK DE MÓDULOS
// ============================================

/*
// Mockar módulo inteiro
jest.mock('./email.service');

// Agora todas as funções são mocks
import { EmailService } from './email.service';
const emailService = new EmailService();
emailService.enviar = jest.fn(); // já é mock!
*/

// ============================================
// MOCK COM IMPLEMENTAÇÃO
// ============================================

const mockComLogica = jest.fn().mockImplementation((x: number) => x * 2);
console.log(mockComLogica(5)); // 10

// Implementação única
const mockOnce = jest
    .fn()
    .mockImplementationOnce(() => 'primeira chamada')
    .mockImplementationOnce(() => 'segunda chamada')
    .mockImplementation(() => 'demais chamadas');

// ============================================
// SPIES - Espionar funções reais
// ============================================

const objeto = {
    metodo: (x: number) => x * 2,
};

// Espiona mas mantém implementação original
const spy = jest.spyOn(objeto, 'metodo');
objeto.metodo(5); // Executa normalmente

expect(spy).toHaveBeenCalled();
expect(spy).toHaveBeenCalledWith(5);

// Pode modificar o comportamento
spy.mockReturnValue(100);
console.log(objeto.metodo(5)); // 100

// Restaurar original
spy.mockRestore();

// ============================================
// MOCK DE SERVICE NO NESTJS
// ============================================

/*
describe('MeuController', () => {
  let controller: MeuController;

  // Objeto mock simples
  const mockService = {
    findAll: jest.fn().mockReturnValue([]),
    findOne: jest.fn().mockImplementation((id) => ({ id })),
    create: jest.fn().mockImplementation((dto) => ({ id: 1, ...dto })),
    remove: jest.fn(),
  };

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      controllers: [MeuController],
      providers: [
        {
          provide: MeuService,
          useValue: mockService, // Injeta o mock
        },
      ],
    }).compile();

    controller = module.get<MeuController>(MeuController);

    // Limpa histórico de chamadas entre testes
    jest.clearAllMocks();
  });

  it('deve chamar service.findAll', () => {
    controller.findAll();
    expect(mockService.findAll).toHaveBeenCalled();
  });
});
*/

// ============================================
// MOCK DE REPOSITÓRIO (TypeORM)
// ============================================

const mockRepository = {
    find: jest.fn(),
    findOne: jest.fn(),
    save: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
    create: jest.fn(),
};

/*
// Injetando no teste
providers: [
  MeuService,
  {
    provide: getRepositoryToken(MinhaEntidade),
    useValue: mockRepository,
  },
]
*/

// ============================================
// MOCK DE HTTP (axios/fetch)
// ============================================

const mockHttpService = {
    get: jest.fn(),
    post: jest.fn(),
};

// Simular resposta HTTP
mockHttpService.get.mockResolvedValue({
    data: { usuarios: [] },
    status: 200,
});

// Simular erro HTTP
mockHttpService.post.mockRejectedValue({
    response: { status: 400, data: { error: 'Bad Request' } },
});

// ============================================
// VERIFICAÇÕES AVANÇADAS
// ============================================

const fn = jest.fn();

// Verificar ordem de chamadas
fn('a');
fn('b');
fn('c');

expect(fn).toHaveBeenNthCalledWith(1, 'a');
expect(fn).toHaveBeenNthCalledWith(2, 'b');
expect(fn).toHaveBeenLastCalledWith('c');

// Verificar que NÃO foi chamado
const naoUsado = jest.fn();
expect(naoUsado).not.toHaveBeenCalled();

// Verificar argumentos parciais
fn({ id: 1, nome: 'João', email: 'x@y.com' });
expect(fn).toHaveBeenCalledWith(
    expect.objectContaining({ id: 1, nome: 'João' }),
);

// ============================================
// 💡 BOAS PRÁTICAS DE MOCK
// ============================================

/*
 * ✅ Limpe mocks entre testes (jest.clearAllMocks)
 * ✅ Prefira mockReturnValue para valores simples
 * ✅ Use mockImplementation para lógica complexa
 * ✅ Verifique SE foi chamado E COM O QUÊ
 * ✅ Teste cenários de erro (mockRejectedValue)
 *
 * ❌ Não mocke tudo - alguns testes devem ser reais
 * ❌ Não crie mocks muito complexos
 * ❌ Não esqueça de testar erros
 */

export { mockFn, mockRepository };
