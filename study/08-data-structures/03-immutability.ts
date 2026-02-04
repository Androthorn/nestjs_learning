/**
 * 🧠 IMUTABILIDADE - Padrões Imutáveis
 * 
 * Não modificar dados originais, criar novos.
 */

interface User {
    id: number;
    nome: string;
    idade: number;
}

const user: User = { id: 1, nome: 'João', idade: 25 };

// ============================================
// OBJETOS
// ============================================

// ❌ MUTÁVEL
function atualizarIdadeMutavel(u: User, novaIdade: number): void {
    u.idade = novaIdade; // Modifica o original!
}

// ✅ IMUTÁVEL - Spread operator
function atualizarIdadeImutavel(u: User, novaIdade: number): User {
    return { ...u, idade: novaIdade }; // Novo objeto
}

const userAtualizado = atualizarIdadeImutavel(user, 26);
// user.idade ainda é 25
// userAtualizado.idade é 26

// ============================================
// ARRAYS
// ============================================

const numeros = [1, 2, 3, 4, 5];

// ❌ MUTÁVEL
numeros.push(6); // Modifica o original
numeros.splice(0, 1); // Modifica o original

// ✅ IMUTÁVEL
const comNovo = [...numeros, 6]; // Novo array com 6
const semPrimeiro = numeros.slice(1); // Novo array sem primeiro
const filtrados = numeros.filter((n) => n > 2); // Novo array filtrado

// Adicionar item
const comItem = [...numeros, 6];

// Remover item por índice
const semIndice = [...numeros.slice(0, 2), ...numeros.slice(3)];

// Atualizar item por índice
const atualizado = numeros.map((n, i) => (i === 2 ? 100 : n));

// ============================================
// ARRAYS DE OBJETOS
// ============================================

const users: User[] = [
    { id: 1, nome: 'João', idade: 25 },
    { id: 2, nome: 'Maria', idade: 30 },
];

// Atualizar um item
const usersAtualizados = users.map((u) =>
    u.id === 1 ? { ...u, idade: 26 } : u,
);

// Adicionar
const comNovos = [...users, { id: 3, nome: 'Pedro', idade: 28 }];

// Remover por id
const semUser = users.filter((u) => u.id !== 1);

// ============================================
// OBJETOS ANINHADOS
// ============================================

interface Estado {
    usuario: User;
    config: { tema: string; idioma: string };
}

const estado: Estado = {
    usuario: { id: 1, nome: 'João', idade: 25 },
    config: { tema: 'dark', idioma: 'pt' },
};

// Atualizar propriedade aninhada
const novoEstado: Estado = {
    ...estado,
    config: {
        ...estado.config,
        tema: 'light',
    },
};
// Original intacto, novo estado com tema 'light'

// ============================================
// POR QUE IMUTABILIDADE?
// ============================================

/*
 * ✅ Previsibilidade: funções puras, sem efeitos colaterais
 * ✅ Debugging: fácil rastrear mudanças
 * ✅ React/Angular: detecta mudanças por referência
 * ✅ Histórico: pode guardar estados anteriores
 * ✅ Concorrência: evita race conditions
 *
 * ⚠️ Trade-off: mais alocação de memória
 *    (JS engines otimizam bem isso)
 */

export { atualizarIdadeImutavel, usersAtualizados };
