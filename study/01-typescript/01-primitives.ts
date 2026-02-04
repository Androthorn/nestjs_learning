/**
 * 🧩 TIPOS PRIMITIVOS em TypeScript
 * 
 * Os 3 tipos básicos: string | number | boolean
 * TypeScript infere tipos automaticamente, mas é bom ser explícito!
 */

// ============================================
// STRING - texto
// ============================================
const nome: string = 'João';
const saudacao: string = `Olá, ${nome}!`; // template literal

// ============================================
// NUMBER - números (inteiros e decimais)
// ============================================
const idade: number = 25;
const preco: number = 19.99;
const negativo: number = -10;
const hexadecimal: number = 0xff; // 255

// ============================================
// BOOLEAN - verdadeiro ou falso
// ============================================
const ativo: boolean = true;
const excluido: boolean = false;

// ============================================
// TIPOS ESPECIAIS
// ============================================

// null e undefined (evite quando possível)
const nulo: null = null;
const indefinido: undefined = undefined;

// any - EVITE! Remove a segurança de tipos
const qualquerCoisa: any = 'pode ser qualquer coisa';

// unknown - versão segura do any (precisa verificar tipo antes de usar)
const desconhecido: unknown = 'valor desconhecido';
if (typeof desconhecido === 'string') {
    console.log(desconhecido.toUpperCase()); // OK, TypeScript sabe que é string
}

// never - função que nunca retorna (erro ou loop infinito)
function lancarErro(mensagem: string): never {
    throw new Error(mensagem);
}

// void - função que não retorna valor
function logMensagem(msg: string): void {
    console.log(msg);
}

// ============================================
// 💡 PERGUNTA DE OURO
// ============================================
// "O que acontece se eu atribuir um número a uma variável string?"
// RESPOSTA: Erro de compilação! Esse é o poder do TypeScript.

// const errado: string = 123; // ❌ Type 'number' is not assignable to type 'string'

export { nome, idade, ativo };
