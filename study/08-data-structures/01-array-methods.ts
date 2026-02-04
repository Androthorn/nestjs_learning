/**
 * 🧠 ARRAY METHODS - map, filter, reduce
 * 
 * Os métodos essenciais para trabalhar com arrays.
 */

const numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// ============================================
// MAP - Transforma cada elemento
// ============================================

// Dobrar cada número
const dobrados = numeros.map((n) => n * 2);
// [2, 4, 6, 8, 10, 12, 14, 16, 18, 20]

// Transformar objetos
const usuarios = [
    { id: 1, nome: 'João', idade: 25 },
    { id: 2, nome: 'Maria', idade: 30 },
];

const nomes = usuarios.map((u) => u.nome);
// ['João', 'Maria']

const resumos = usuarios.map((u) => ({
    id: u.id,
    display: `${u.nome} (${u.idade} anos)`,
}));

// ============================================
// FILTER - Filtra elementos
// ============================================

const pares = numeros.filter((n) => n % 2 === 0);
// [2, 4, 6, 8, 10]

const maioresQue5 = numeros.filter((n) => n > 5);
// [6, 7, 8, 9, 10]

const adultos = usuarios.filter((u) => u.idade >= 18);

// ============================================
// REDUCE - Reduz a um único valor
// ============================================

// Soma de todos
const soma = numeros.reduce((acc, n) => acc + n, 0);
// 55

// Encontrar maior
const maior = numeros.reduce((max, n) => (n > max ? n : n), numeros[0]);
// 10

// Agrupar por propriedade
const pessoas = [
    { nome: 'João', cidade: 'SP' },
    { nome: 'Maria', cidade: 'RJ' },
    { nome: 'Pedro', cidade: 'SP' },
];

const porCidade = pessoas.reduce((acc, p) => {
    if (!acc[p.cidade]) acc[p.cidade] = [];
    acc[p.cidade].push(p);
    return acc;
}, {} as Record<string, typeof pessoas>);
// { SP: [{João}, {Pedro}], RJ: [{Maria}] }

// ============================================
// ENCADEAMENTO
// ============================================

const resultado = numeros
    .filter((n) => n > 3) // [4, 5, 6, 7, 8, 9, 10]
    .map((n) => n * 2) // [8, 10, 12, 14, 16, 18, 20]
    .reduce((acc, n) => acc + n, 0); // 98

// ============================================
// OUTROS MÉTODOS ÚTEIS
// ============================================

// find - primeiro que satisfaz condição
const primeiro = numeros.find((n) => n > 5); // 6

// some - algum satisfaz?
const temPar = numeros.some((n) => n % 2 === 0); // true

// every - todos satisfazem?
const todosPositivos = numeros.every((n) => n > 0); // true

// includes - contém valor?
const tem5 = numeros.includes(5); // true

// findIndex - índice do primeiro
const indice = numeros.findIndex((n) => n > 5); // 5

// flat - achatar arrays aninhados
const aninhado = [[1, 2], [3, 4], [5]];
const achatado = aninhado.flat(); // [1, 2, 3, 4, 5]

// flatMap - map + flat
const palavras = ['hello world', 'foo bar'];
const chars = palavras.flatMap((s) => s.split(' '));
// ['hello', 'world', 'foo', 'bar']

export { dobrados, pares, soma, porCidade };
