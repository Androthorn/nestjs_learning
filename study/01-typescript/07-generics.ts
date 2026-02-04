/**
 * 🧩 GENERICS em TypeScript
 * 
 * Reuso de código com segurança de tipos!
 * O tipo é definido na hora de usar, não na hora de criar.
 */

// ============================================
// POR QUE GENERICS?
// ============================================

// ❌ SEM generics - perde tipo ou repete código
function primeiroElementoAny(arr: any[]): any {
    return arr[0]; // Retorna any, perdemos a info do tipo!
}

// ❌ Ter que criar várias versões
function primeiroNumero(arr: number[]): number {
    return arr[0];
}
function primeiraString(arr: string[]): string {
    return arr[0];
}

// ✅ COM generics - funciona para QUALQUER tipo!
function primeiroElemento<T>(arr: T[]): T | undefined {
    return arr[0];
}

const num = primeiroElemento([1, 2, 3]); // tipo: number | undefined
const str = primeiroElemento(['a', 'b']); // tipo: string | undefined

// ============================================
// FUNÇÃO GENÉRICA BÁSICA
// ============================================

function identidade<T>(valor: T): T {
    return valor;
}

// TypeScript infere o tipo automaticamente
identidade(10); // T = number
identidade('texto'); // T = string

// Ou você pode ser explícito
identidade<boolean>(true); // T = boolean

// ============================================
// MÚLTIPLOS PARÂMETROS DE TIPO
// ============================================

function par<T, U>(primeiro: T, segundo: U): [T, U] {
    return [primeiro, segundo];
}

const resultado = par('nome', 25); // tipo: [string, number]

function mapear<T, R>(arr: T[], fn: (item: T) => R): R[] {
    return arr.map(fn);
}

const numeros = [1, 2, 3];
const strings = mapear(numeros, (n) => n.toString()); // string[]

// ============================================
// CONSTRAINTS - Restringindo tipos
// ============================================

// T deve ter uma propriedade 'length'
function tamanho<T extends { length: number }>(item: T): number {
    return item.length;
}

tamanho('texto'); // 5
tamanho([1, 2, 3]); // 3
// tamanho(123); // ❌ Erro: number não tem 'length'

// T deve ter 'id'
interface ComId {
    id: number;
}

function encontrarPorId<T extends ComId>(items: T[], id: number): T | undefined {
    return items.find((item) => item.id === id);
}

// ============================================
// INTERFACES E TYPES GENÉRICOS
// ============================================

// Interface genérica
interface Resposta<T> {
    sucesso: boolean;
    dados: T;
    mensagem?: string;
}

const respostaUsuario: Resposta<{ nome: string; email: string }> = {
    sucesso: true,
    dados: { nome: 'João', email: 'joao@email.com' },
};

const respostaNumeros: Resposta<number[]> = {
    sucesso: true,
    dados: [1, 2, 3, 4, 5],
};

// Type genérico
type Resultado<T> = { ok: true; valor: T } | { ok: false; erro: string };

function dividir(a: number, b: number): Resultado<number> {
    if (b === 0) {
        return { ok: false, erro: 'Divisão por zero!' };
    }
    return { ok: true, valor: a / b };
}

// ============================================
// CLASSES GENÉRICAS
// ============================================

class Caixa<T> {
    private conteudo: T;

    constructor(valor: T) {
        this.conteudo = valor;
    }

    get(): T {
        return this.conteudo;
    }

    set(valor: T): void {
        this.conteudo = valor;
    }
}

const caixaNumero = new Caixa<number>(10);
const caixaTexto = new Caixa('Hello');

// ============================================
// PADRÕES COMUNS NO NESTJS/BACKEND
// ============================================

// Repository genérico
interface Repository<T> {
    findAll(): Promise<T[]>;
    findById(id: number): Promise<T | null>;
    create(data: Partial<T>): Promise<T>;
    update(id: number, data: Partial<T>): Promise<T>;
    delete(id: number): Promise<void>;
}

// Resposta de API genérica
interface ApiResponse<T> {
    status: number;
    data: T;
    meta?: {
        total: number;
        page: number;
        limit: number;
    };
}

// Usando em um service
interface Usuario {
    id: number;
    nome: string;
}

async function buscarUsuarios(): Promise<ApiResponse<Usuario[]>> {
    return {
        status: 200,
        data: [{ id: 1, nome: 'João' }],
        meta: { total: 1, page: 1, limit: 10 },
    };
}

// ============================================
// UTILITY TYPES (Generics built-in do TS)
// ============================================

interface Tarefa {
    id: number;
    titulo: string;
    concluida: boolean;
}

// Partial<T> - todas as props opcionais
type TarefaParcial = Partial<Tarefa>; // { id?: number; titulo?: string; ... }

// Required<T> - todas as props obrigatórias
type TarefaCompleta = Required<Tarefa>;

// Pick<T, K> - seleciona certas props
type TarefaResumo = Pick<Tarefa, 'id' | 'titulo'>; // { id: number; titulo: string }

// Omit<T, K> - remove certas props
type TarefaSemId = Omit<Tarefa, 'id'>; // { titulo: string; concluida: boolean }

// Record<K, T> - objeto com chaves K e valores T
type TarefasPorId = Record<number, Tarefa>;

// ============================================
// 💡 PERGUNTA DE OURO
// ============================================
// "Quando usar generics?"
// RESPOSTA: Sempre que você quiser REUSAR lógica para DIFERENTES TIPOS
//           mantendo a segurança de tipos. Ex: listas, respostas de API,
//           repositories, utilitários de transformação.

export { primeiroElemento, Resposta, Caixa, Repository };
