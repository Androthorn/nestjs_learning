/**
 * 🧩 TIPAGEM DE FUNÇÕES
 * 
 * Funções em TypeScript: entrada tipada → saída tipada
 */

// ============================================
// FUNÇÃO BÁSICA TIPADA
// ============================================

// Parâmetros e retorno tipados
function somar(a: number, b: number): number {
    return a + b;
}

// Arrow function tipada
const multiplicar = (a: number, b: number): number => a * b;

// TypeScript infere o retorno (mas seja explícito!)
const dividir = (a: number, b: number) => a / b; // infere : number

// ============================================
// PARÂMETROS OPCIONAIS E DEFAULT
// ============================================

// Parâmetro opcional (?)
function saudar(nome: string, saudacao?: string): string {
    return `${saudacao || 'Olá'}, ${nome}!`;
}

saudar('João'); // "Olá, João!"
saudar('Maria', 'Bom dia'); // "Bom dia, Maria!"

// Parâmetro com valor default
function criarUsuario(nome: string, ativo: boolean = true) {
    return { nome, ativo };
}

criarUsuario('Ana'); // { nome: 'Ana', ativo: true }
criarUsuario('Carlos', false); // { nome: 'Carlos', ativo: false }

// ============================================
// REST PARAMETERS (...)
// ============================================

function somarTodos(...numeros: number[]): number {
    return numeros.reduce((acc, n) => acc + n, 0);
}

somarTodos(1, 2, 3, 4, 5); // 15

// ============================================
// TYPE ALIAS PARA FUNÇÕES
// ============================================

// Definindo o tipo de uma função
type OperacaoMatematica = (a: number, b: number) => number;

const subtrair: OperacaoMatematica = (a, b) => a - b;
const potencia: OperacaoMatematica = (a, b) => Math.pow(a, b);

// Callback tipado
type Callback<T> = (erro: Error | null, resultado: T) => void;

function buscarDados(callback: Callback<string>) {
    // Simula operação async
    setTimeout(() => {
        callback(null, 'Dados carregados!');
    }, 1000);
}

// ============================================
// OVERLOADING (Sobrecarga de funções)
// ============================================

// Múltiplas assinaturas para a mesma função
function processar(valor: string): string;
function processar(valor: number): number;
function processar(valor: string | number): string | number {
    if (typeof valor === 'string') {
        return valor.toUpperCase();
    }
    return valor * 2;
}

processar('texto'); // "TEXTO"
processar(5); // 10

// ============================================
// FUNÇÕES QUE RETORNAM OBJETOS
// ============================================

interface Usuario {
    id: number;
    nome: string;
    email: string;
}

function criarUsuarioCompleto(
    nome: string,
    email: string,
): Usuario {
    return {
        id: Math.random(),
        nome,
        email,
    };
}

// ============================================
// FUNÇÕES COM DESTRUCTURING
// ============================================

interface ConfigRequisicao {
    url: string;
    metodo: 'GET' | 'POST';
    timeout?: number;
}

function fazerRequisicao({ url, metodo, timeout = 5000 }: ConfigRequisicao) {
    console.log(`${metodo} ${url} (timeout: ${timeout}ms)`);
}

fazerRequisicao({ url: '/api/users', metodo: 'GET' });

// ============================================
// 💡 PERGUNTA DE OURO
// ============================================
// "Por que tipar o retorno da função se TypeScript infere?"
// RESPOSTA: Explícito é melhor! Ajuda na documentação,
//           previne erros e melhora o IntelliSense.

export { somar, saudar, criarUsuario, OperacaoMatematica };
