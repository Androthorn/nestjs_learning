/**
 * 🧩 INTERFACES vs TYPES
 * 
 * Ambos definem "contratos" de dados, mas têm diferenças sutis.
 * Regra geral: use INTERFACE para objetos, TYPE para unions/intersections.
 */

// ============================================
// INTERFACE - define a forma de um objeto
// ============================================

interface Usuario {
    id: number;
    nome: string;
    email: string;
    ativo?: boolean; // opcional
    readonly criadoEm: Date; // não pode ser alterado
}

// Usando a interface
const usuario: Usuario = {
    id: 1,
    nome: 'João',
    email: 'joao@email.com',
    criadoEm: new Date(),
};

// ============================================
// INTERFACE - pode ser EXTENDIDA (herança)
// ============================================

interface Admin extends Usuario {
    permissoes: string[];
    nivelAcesso: number;
}

const admin: Admin = {
    id: 2,
    nome: 'Maria',
    email: 'maria@email.com',
    criadoEm: new Date(),
    permissoes: ['criar', 'editar', 'excluir'],
    nivelAcesso: 10,
};

// ============================================
// INTERFACE - pode ser MESCLADA (declaration merging)
// ============================================

interface Produto {
    id: number;
    nome: string;
}

// Mesmo nome = TypeScript mescla as duas!
interface Produto {
    preco: number;
}

// Agora Produto tem: id, nome E preco
const produto: Produto = { id: 1, nome: 'Caneta', preco: 2.5 };

// ============================================
// TYPE - alias para qualquer tipo
// ============================================

type ID = string | number; // union type

type Coordenada = [number, number]; // tuple

type Callback = (data: string) => void; // função

// Type para objeto (similar a interface)
type Tarefa = {
    id: number;
    titulo: string;
    concluida: boolean;
};

// ============================================
// TYPE - pode criar UNION e INTERSECTION
// ============================================

// Union: A OU B
type Resposta = 'sim' | 'nao' | 'talvez';
const resposta: Resposta = 'sim';

// Intersection: A E B combinados
type Timestamps = {
    criadoEm: Date;
    atualizadoEm: Date;
};

type TarefaCompleta = Tarefa & Timestamps;

const tarefaCompleta: TarefaCompleta = {
    id: 1,
    titulo: 'Estudar TypeScript',
    concluida: false,
    criadoEm: new Date(),
    atualizadoEm: new Date(),
};

// ============================================
// 📊 QUANDO USAR CADA UM?
// ============================================

/*
 * USE INTERFACE quando:
 * ✅ Definir a forma de objetos
 * ✅ Criar contratos para classes
 * ✅ Precisar de declaration merging
 * ✅ Em APIs públicas (melhor erro messages)
 *
 * USE TYPE quando:
 * ✅ Criar unions (A | B)
 * ✅ Criar intersections (A & B)
 * ✅ Alias para primitivos ou tuples
 * ✅ Tipos de funções
 */

// ============================================
// 💡 PERGUNTA DE OURO
// ============================================
// "Posso usar type e interface intercambiavelmente?"
// RESPOSTA: Para objetos simples, SIM. Mas interface suporta
//           merging e é preferida para contratos de classe.

export { Usuario, Admin, Tarefa, TarefaCompleta };
