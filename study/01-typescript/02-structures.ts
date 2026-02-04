/**
 * 🧩 ESTRUTURAS DE DADOS em TypeScript
 * 
 * Arrays e Objects com tipagem forte
 */

// ============================================
// ARRAYS - listas de elementos do mesmo tipo
// ============================================

// Duas formas de declarar (equivalentes):
const numeros: number[] = [1, 2, 3, 4, 5];
const strings: Array<string> = ['a', 'b', 'c'];

// Array de objetos
const usuarios: { nome: string; idade: number }[] = [
    { nome: 'Ana', idade: 25 },
    { nome: 'Carlos', idade: 30 },
];

// Array misto (evite quando possível)
const misto: (string | number)[] = ['texto', 123, 'outro'];

// ============================================
// TUPLES - arrays com tamanho e tipos fixos
// ============================================

// [tipo1, tipo2, ...]
const coordenada: [number, number] = [10.5, 20.3];
const usuario: [string, number, boolean] = ['João', 25, true];

// Desestruturação de tuple
const [x, y] = coordenada;
console.log(`X: ${x}, Y: ${y}`);

// ============================================
// OBJECTS - estruturas com propriedades nomeadas
// ============================================

// Objeto simples com tipos inline
const pessoa: { nome: string; idade: number; email?: string } = {
    nome: 'Maria',
    idade: 28,
    // email é opcional (?)
};

// Objeto com propriedades readonly
const config: { readonly apiUrl: string; readonly timeout: number } = {
    apiUrl: 'https://api.exemplo.com',
    timeout: 5000,
};
// config.apiUrl = 'outro'; // ❌ Erro: Cannot assign to 'apiUrl'

// ============================================
// RECORD - objeto como mapa (chave → valor)
// ============================================

// Record<TipoChave, TipoValor>
const precos: Record<string, number> = {
    maca: 2.5,
    banana: 1.8,
    laranja: 3.0,
};

// Acessando valores
console.log(precos['maca']); // 2.5
console.log(precos.banana); // 1.8

// ============================================
// ENUM - conjunto de constantes nomeadas
// ============================================

enum Status {
    PENDENTE = 'PENDENTE',
    APROVADO = 'APROVADO',
    REJEITADO = 'REJEITADO',
}

const statusPedido: Status = Status.APROVADO;

// Enum numérico (padrão)
enum Direcao {
    Cima, // 0
    Baixo, // 1
    Esquerda, // 2
    Direita, // 3
}

// ============================================
// 💡 PERGUNTA DE OURO
// ============================================
// "Qual a diferença entre array e tuple?"
// RESPOSTA: Array tem tamanho variável e um tipo.
//           Tuple tem tamanho fixo e cada posição pode ter tipo diferente.

export { numeros, pessoa, Status, coordenada };
