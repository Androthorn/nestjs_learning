/**
 * 🧠 OBJECTS COMO MAPAS
 * 
 * Usando objetos para mapear chaves → valores.
 */

// ============================================
// OBJECT COMO MAPA SIMPLES
// ============================================

const precos: Record<string, number> = {
    maca: 2.5,
    banana: 1.8,
    laranja: 3.0,
};

// Acessar
console.log(precos['maca']); // 2.5
console.log(precos.banana); // 1.8

// Verificar existência
if ('maca' in precos) {
    console.log('Tem maçã!');
}

// Adicionar/Modificar
precos['uva'] = 4.5;
precos.maca = 2.7;

// Remover
delete precos.banana;

// ============================================
// ITERAR SOBRE OBJETOS
// ============================================

// Object.keys - array de chaves
Object.keys(precos); // ['maca', 'laranja', 'uva']

// Object.values - array de valores
Object.values(precos); // [2.7, 3.0, 4.5]

// Object.entries - array de [chave, valor]
Object.entries(precos); // [['maca', 2.7], ['laranja', 3.0], ...]

// Loop com entries
for (const [produto, preco] of Object.entries(precos)) {
    console.log(`${produto}: R$ ${preco}`);
}

// ============================================
// MAP (classe nativa) - melhor para mapas dinâmicos
// ============================================

const mapa = new Map<string, number>();

mapa.set('maca', 2.5);
mapa.set('banana', 1.8);

mapa.get('maca'); // 2.5
mapa.has('uva'); // false
mapa.delete('banana');
mapa.size; // 1

// Map aceita QUALQUER tipo como chave
const objetoComoChave = new Map<object, string>();
const user = { id: 1 };
objetoComoChave.set(user, 'João');

// ============================================
// AGRUPAR POR PROPRIEDADE
// ============================================

interface Produto {
    nome: string;
    categoria: string;
    preco: number;
}

const produtos: Produto[] = [
    { nome: 'Camiseta', categoria: 'roupa', preco: 50 },
    { nome: 'Calça', categoria: 'roupa', preco: 100 },
    { nome: 'Tênis', categoria: 'calçado', preco: 200 },
];

// Agrupar por categoria
const porCategoria = produtos.reduce((acc, p) => {
    if (!acc[p.categoria]) acc[p.categoria] = [];
    acc[p.categoria].push(p);
    return acc;
}, {} as Record<string, Produto[]>);

// { roupa: [{Camiseta}, {Calça}], calçado: [{Tênis}] }

// ============================================
// INDEXAR POR ID
// ============================================

interface User {
    id: number;
    nome: string;
}

const users: User[] = [
    { id: 1, nome: 'João' },
    { id: 2, nome: 'Maria' },
];

// Criar índice por ID
const usersById = users.reduce((acc, u) => {
    acc[u.id] = u;
    return acc;
}, {} as Record<number, User>);

// Acesso O(1) por ID
console.log(usersById[1]); // { id: 1, nome: 'João' }

// ============================================
// OBJECT VS MAP
// ============================================

/*
 * Use OBJECT quando:
 * ✅ Chaves são strings conhecidas
 * ✅ Estrutura fixa (interface/type)
 * ✅ Serialização JSON
 *
 * Use MAP quando:
 * ✅ Chaves são dinâmicas
 * ✅ Chaves não são strings
 * ✅ Precisa preservar ordem de inserção
 * ✅ Muitas adições/remoções
 */

export { precos, porCategoria, usersById };
