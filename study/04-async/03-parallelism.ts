/**
 * ⚙️ PARALELISMO - Promise.all e Padrões
 * 
 * Como executar múltiplas operações ao mesmo tempo.
 */

// ============================================
// SIMULAÇÃO DE APIs
// ============================================

function delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchUsuarios(): Promise<string[]> {
    await delay(100);
    return ['João', 'Maria', 'Pedro'];
}

async function fetchProdutos(): Promise<string[]> {
    await delay(150);
    return ['Produto A', 'Produto B'];
}

async function fetchPedidos(): Promise<string[]> {
    await delay(120);
    return ['Pedido 1', 'Pedido 2', 'Pedido 3'];
}

// ============================================
// PROMISE.ALL - Executa tudo em paralelo
// ============================================

async function buscarTudoParalelo(): Promise<void> {
    console.time('paralelo');

    // Todas iniciam ao mesmo tempo!
    const [usuarios, produtos, pedidos] = await Promise.all([
        fetchUsuarios(), // 100ms
        fetchProdutos(), // 150ms
        fetchPedidos(), // 120ms
    ]);

    console.timeEnd('paralelo'); // ~150ms (tempo do mais lento)

    console.log({ usuarios, produtos, pedidos });
}

// Comparando com sequencial
async function buscarTudoSequencial(): Promise<void> {
    console.time('sequencial');

    const usuarios = await fetchUsuarios(); // 100ms
    const produtos = await fetchProdutos(); // +150ms
    const pedidos = await fetchPedidos(); // +120ms

    console.timeEnd('sequencial'); // ~370ms (soma de todos)
}

// ============================================
// PADRÃO: CARREGAR DADOS DE PÁGINA
// ============================================

interface DadosDashboard {
    usuarios: string[];
    produtos: string[];
    pedidos: string[];
    estatisticas: { total: number };
}

async function carregarDashboard(): Promise<DadosDashboard> {
    // Carregar todos os dados necessários em paralelo
    const [usuarios, produtos, pedidos] = await Promise.all([
        fetchUsuarios(),
        fetchProdutos(),
        fetchPedidos(),
    ]);

    // Calcular estatísticas (síncrono, rápido)
    const estatisticas = {
        total: usuarios.length + produtos.length + pedidos.length,
    };

    return { usuarios, produtos, pedidos, estatisticas };
}

// ============================================
// PROMISE.ALLSETTLED - Não falha tudo
// ============================================

async function fetchComFalha(): Promise<string> {
    await delay(50);
    throw new Error('Esta falhou!');
}

async function buscarComTolerancia(): Promise<void> {
    const resultados = await Promise.allSettled([
        fetchUsuarios(),
        fetchComFalha(), // Esta vai falhar
        fetchProdutos(),
    ]);

    // Processar cada resultado
    resultados.forEach((resultado, index) => {
        if (resultado.status === 'fulfilled') {
            console.log(`✅ ${index}: ${resultado.value}`);
        } else {
            console.log(`❌ ${index}: ${resultado.reason.message}`);
        }
    });

    // Filtrar apenas sucessos
    const sucessos = resultados
        .filter((r): r is PromiseFulfilledResult<string[]> => r.status === 'fulfilled')
        .map((r) => r.value);

    console.log('Dados obtidos:', sucessos);
}

// ============================================
// PROMISE.RACE - Primeiro a terminar
// ============================================

async function fetchRapido(): Promise<string> {
    await delay(50);
    return 'Resposta rápida';
}

async function fetchLento(): Promise<string> {
    await delay(200);
    return 'Resposta lenta';
}

async function buscarMaisRapido(): Promise<void> {
    // Retorna o primeiro que terminar
    const resultado = await Promise.race([
        fetchRapido(),
        fetchLento(),
    ]);

    console.log(resultado); // "Resposta rápida"
}

// Útil para timeout!
async function fetchComTimeout<T>(
    promise: Promise<T>,
    timeoutMs: number,
): Promise<T> {
    const timeout = new Promise<never>((_, reject) => {
        setTimeout(() => reject(new Error('Timeout!')), timeoutMs);
    });

    return Promise.race([promise, timeout]);
}

// Uso:
// await fetchComTimeout(fetchLento(), 100); // Vai dar timeout!

// ============================================
// PARALELISMO CONTROLADO (chunking)
// ============================================

// Quando tem muitas operações, não quer sobrecarregar
async function processarEmChunks<T, R>(
    items: T[],
    processar: (item: T) => Promise<R>,
    chunkSize: number = 5,
): Promise<R[]> {
    const resultados: R[] = [];

    for (let i = 0; i < items.length; i += chunkSize) {
        const chunk = items.slice(i, i + chunkSize);

        // Processa chunk em paralelo
        const chunkResults = await Promise.all(
            chunk.map((item) => processar(item)),
        );

        resultados.push(...chunkResults);

        console.log(`Processado ${Math.min(i + chunkSize, items.length)}/${items.length}`);
    }

    return resultados;
}

// Uso:
async function exemploChunks(): Promise<void> {
    const ids = Array.from({ length: 20 }, (_, i) => i + 1);

    await processarEmChunks(
        ids,
        async (id) => {
            await delay(100);
            return `Processado ${id}`;
        },
        5, // 5 por vez
    );
}

// ============================================
// 💡 QUANDO USAR O QUÊ
// ============================================

/*
 * Promise.all:
 *   ✅ Operações independentes
 *   ✅ Todas precisam ter sucesso
 *   ✅ Exemplo: carregar dados de uma página
 *
 * Promise.allSettled:
 *   ✅ Algumas podem falhar
 *   ✅ Quer processar o que der certo
 *   ✅ Exemplo: enviar notificações em lote
 *
 * Promise.race:
 *   ✅ Quer o primeiro resultado
 *   ✅ Implementar timeout
 *   ✅ Exemplo: fallback entre servidores
 *
 * Chunks:
 *   ✅ Lista muito grande
 *   ✅ Evitar sobrecarregar sistema
 *   ✅ Exemplo: importar 10.000 registros
 */

export {
    buscarTudoParalelo,
    buscarComTolerancia,
    fetchComTimeout,
    processarEmChunks,
};
