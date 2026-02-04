/**
 * ⚙️ ASYNC/AWAIT - Uso Correto
 * 
 * Padrões para escrever código assíncrono limpo e eficiente.
 */

// ============================================
// BÁSICO: async/await
// ============================================

// Função async SEMPRE retorna Promise
async function buscarUsuario(id: number): Promise<{ nome: string }> {
    // Simula chamada ao banco
    return new Promise((resolve) => {
        setTimeout(() => resolve({ nome: 'João' }), 100);
    });
}

// await "pausa" a execução até a Promise resolver
async function main() {
    console.log('1. Iniciando...');

    const usuario = await buscarUsuario(1);
    console.log('2. Usuário:', usuario.nome);

    console.log('3. Fim');
}

// Saída:
// 1. Iniciando...
// (pausa 100ms)
// 2. Usuário: João
// 3. Fim

// ============================================
// TRY/CATCH - Tratamento de Erros
// ============================================

async function operacaoQuePodeFalhar(): Promise<string> {
    const random = Math.random();
    if (random < 0.5) {
        throw new Error('Falhou aleatoriamente');
    }
    return 'Sucesso!';
}

// ✅ CORRETO: await dentro de try/catch
async function exemploCorreto(): Promise<void> {
    try {
        const resultado = await operacaoQuePodeFalhar();
        console.log(resultado);
    } catch (erro) {
        if (erro instanceof Error) {
            console.error('Erro:', erro.message);
        }
    } finally {
        console.log('Sempre executa');
    }
}

// ❌ ERRADO: esquecer o try/catch
async function exemploErrado(): Promise<void> {
    // Se falhar, erro não tratado!
    const resultado = await operacaoQuePodeFalhar();
    console.log(resultado);
}

// ============================================
// SEQUENCIAL vs PARALELO
// ============================================

async function fetchUsuario(id: number): Promise<{ id: number }> {
    return new Promise((resolve) => {
        setTimeout(() => resolve({ id }), 100);
    });
}

async function fetchPosts(userId: number): Promise<{ posts: string[] }> {
    return new Promise((resolve) => {
        setTimeout(() => resolve({ posts: ['Post 1', 'Post 2'] }), 100);
    });
}

// SEQUENCIAL: quando um depende do outro
async function sequencial(): Promise<void> {
    console.time('sequencial');

    // Primeiro busca usuário
    const usuario = await fetchUsuario(1);

    // Depois busca posts DELE (precisa do id)
    const posts = await fetchPosts(usuario.id);

    console.timeEnd('sequencial'); // ~200ms
}

// PARALELO: quando são independentes
async function paralelo(): Promise<void> {
    console.time('paralelo');

    // Ambos iniciam ao mesmo tempo!
    const [usuarios, posts, comentarios] = await Promise.all([
        fetchUsuario(1),
        fetchPosts(1), // Não depende do resultado de fetchUsuario
        Promise.resolve({ comments: [] }),
    ]);

    console.timeEnd('paralelo'); // ~100ms (metade do tempo!)
}

// ============================================
// PADRÃO: ORQUESTRAÇÃO DE DADOS
// ============================================

interface DadosCompletos {
    usuario: { id: number };
    posts: { posts: string[] };
    perfil: { bio: string };
}

async function buscarDadosCompletos(userId: number): Promise<DadosCompletos> {
    // 1. Busca usuário primeiro (precisamos confirmar que existe)
    const usuario = await fetchUsuario(userId);

    // 2. Busca dados relacionados em paralelo
    const [posts, perfil] = await Promise.all([
        fetchPosts(usuario.id),
        Promise.resolve({ bio: 'Desenvolvedor' }),
    ]);

    return { usuario, posts, perfil };
}

// ============================================
// ERROS EM PARALELO
// ============================================

// Promise.all: se UMA falhar, TODAS falham
async function exemploPromiseAll(): Promise<void> {
    try {
        await Promise.all([
            Promise.resolve('ok'),
            Promise.reject(new Error('falhou')), // ❌
            Promise.resolve('ok'),
        ]);
    } catch (erro) {
        console.log('Uma falhou, cancelou tudo');
    }
}

// Promise.allSettled: retorna resultado de todas
async function exemploAllSettled(): Promise<void> {
    const resultados = await Promise.allSettled([
        Promise.resolve('ok'),
        Promise.reject(new Error('falhou')),
        Promise.resolve('ok'),
    ]);

    resultados.forEach((r, i) => {
        if (r.status === 'fulfilled') {
            console.log(`${i}: Sucesso - ${r.value}`);
        } else {
            console.log(`${i}: Falhou - ${r.reason.message}`);
        }
    });
}

// ============================================
// LOOPS ASSÍNCRONOS
// ============================================

const ids = [1, 2, 3, 4, 5];

// ❌ ERRADO: await em forEach (não espera!)
async function erradoForEach(): Promise<void> {
    ids.forEach(async (id) => {
        await fetchUsuario(id);
        console.log(`Usuário ${id}`);
    });
    console.log('Fim'); // Isso executa ANTES dos awaits!
}

// ✅ CORRETO: for...of (sequencial)
async function corretoForOf(): Promise<void> {
    for (const id of ids) {
        await fetchUsuario(id);
        console.log(`Usuário ${id}`);
    }
    console.log('Fim'); // Executa depois de todos
}

// ✅ CORRETO: map + Promise.all (paralelo)
async function corretoMapAll(): Promise<void> {
    await Promise.all(
        ids.map(async (id) => {
            await fetchUsuario(id);
            console.log(`Usuário ${id}`);
        }),
    );
    console.log('Fim');
}

// ============================================
// 💡 REGRAS DE OURO
// ============================================

/*
 * 1. SEMPRE use try/catch para async/await
 *
 * 2. SEQUENCIAL quando:
 *    - Operação B precisa do resultado de A
 *    - Ordem importa
 *
 * 3. PARALELO (Promise.all) quando:
 *    - Operações são independentes
 *    - Quer performance
 *
 * 4. NUNCA use await em forEach!
 *    - Use for...of (sequencial)
 *    - Use map + Promise.all (paralelo)
 *
 * 5. Promise.allSettled quando:
 *    - Quer resultado de TODAS, mesmo com falhas
 */

export { buscarUsuario, buscarDadosCompletos, corretoForOf, corretoMapAll };
