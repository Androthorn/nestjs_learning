/**
 * 🧩 ASYNC/AWAIT em TypeScript
 * 
 * Promise, async/await, try/catch, Promise.all
 * ESSENCIAL para Node.js!
 */

// ============================================
// PROMISE - representa valor futuro
// ============================================

// Criando uma Promise manualmente
const minhaPromise = new Promise<string>((resolve, reject) => {
    setTimeout(() => {
        const sucesso = true;
        if (sucesso) {
            resolve('Operação concluída!');
        } else {
            reject(new Error('Algo deu errado'));
        }
    }, 1000);
});

// Consumindo com .then/.catch
minhaPromise
    .then((resultado) => console.log(resultado))
    .catch((erro) => console.error(erro));

// ============================================
// ASYNC/AWAIT - forma moderna e limpa
// ============================================

// Função que retorna Promise
function buscarDados(): Promise<string> {
    return new Promise((resolve) => {
        setTimeout(() => resolve('Dados carregados!'), 1000);
    });
}

// Função async - sempre retorna Promise!
async function processarDados(): Promise<void> {
    console.log('Iniciando...');

    // await "pausa" até a Promise resolver
    const dados = await buscarDados();
    console.log(dados);

    console.log('Finalizado!');
}

// ============================================
// TRY/CATCH - tratamento de erros async
// ============================================

async function buscarUsuario(id: number): Promise<{ nome: string }> {
    // Simula chamada de API que pode falhar
    if (id <= 0) {
        throw new Error('ID inválido');
    }

    return new Promise((resolve) => {
        setTimeout(() => resolve({ nome: 'João' }), 500);
    });
}

async function exemploTryCatch(): Promise<void> {
    try {
        const usuario = await buscarUsuario(1);
        console.log(`Usuário: ${usuario.nome}`);

        // Isso vai lançar erro
        const invalido = await buscarUsuario(-1);
        console.log(invalido); // Nunca executa
    } catch (erro) {
        // Trata o erro
        if (erro instanceof Error) {
            console.error(`Erro: ${erro.message}`);
        }
    } finally {
        // Sempre executa (opcional)
        console.log('Limpeza...');
    }
}

// ============================================
// PROMISE.ALL - paralelo (tudo ao mesmo tempo)
// ============================================

async function buscarVariosDados(): Promise<void> {
    const promessas = [
        buscarDados(), // Inicia imediatamente
        buscarDados(), // Inicia imediatamente
        buscarDados(), // Inicia imediatamente
    ];

    // Espera TODAS completarem (roda em paralelo!)
    const resultados = await Promise.all(promessas);
    console.log(resultados); // ['Dados...', 'Dados...', 'Dados...']
}

// ⚠️ CUIDADO: Se UMA falhar, TODAS falham!
async function exemploPromiseAllFalha(): Promise<void> {
    try {
        const resultados = await Promise.all([
            buscarUsuario(1),
            buscarUsuario(-1), // ❌ Vai lançar erro
            buscarUsuario(2),
        ]);
    } catch (erro) {
        console.error('Uma das promessas falhou!');
    }
}

// ============================================
// PROMISE.ALLSETTLED - paralelo (não falha tudo)
// ============================================

async function exemploAllSettled(): Promise<void> {
    const resultados = await Promise.allSettled([
        buscarUsuario(1),
        buscarUsuario(-1), // Vai falhar, mas não cancela as outras
        buscarUsuario(2),
    ]);

    resultados.forEach((resultado, index) => {
        if (resultado.status === 'fulfilled') {
            console.log(`${index}: Sucesso - ${resultado.value.nome}`);
        } else {
            console.log(`${index}: Falhou - ${resultado.reason.message}`);
        }
    });
}

// ============================================
// PROMISE.RACE - retorna o primeiro
// ============================================

async function exemploRace(): Promise<void> {
    const rapido = new Promise((resolve) => setTimeout(() => resolve('Rápido'), 100));
    const lento = new Promise((resolve) => setTimeout(() => resolve('Lento'), 500));

    const vencedor = await Promise.race([rapido, lento]);
    console.log(vencedor); // "Rápido"
}

// ============================================
// PADRÕES COMUNS DO BACKEND
// ============================================

interface Usuario {
    id: number;
    nome: string;
}

// Simula chamada de API
async function fetchApi<T>(url: string): Promise<T> {
    console.log(`Buscando: ${url}`);
    return new Promise((resolve) => {
        setTimeout(() => resolve({} as T), 300);
    });
}

// Múltiplas chamadas dependentes (sequencial)
async function buscarDadosUsuario(userId: number): Promise<void> {
    // Primeiro busca o usuário
    const usuario = await fetchApi<Usuario>(`/users/${userId}`);

    // Depois busca posts DELE (depende do resultado anterior)
    const posts = await fetchApi(`/users/${userId}/posts`);

    console.log({ usuario, posts });
}

// Múltiplas chamadas independentes (paralelo)
async function buscarDadosParalelo(): Promise<void> {
    // Não dependem um do outro - pode rodar em paralelo!
    const [usuarios, posts, comentarios] = await Promise.all([
        fetchApi('/users'),
        fetchApi('/posts'),
        fetchApi('/comments'),
    ]);

    console.log({ usuarios, posts, comentarios });
}

// ============================================
// 💡 PERGUNTA DE OURO
// ============================================
// "Quando usar paralelo (Promise.all) vs sequencial (await + await)?"
// RESPOSTA:
//   - PARALELO: quando as operações são INDEPENDENTES
//   - SEQUENCIAL: quando uma operação DEPENDE do resultado de outra

// ============================================
// ⚠️ ERROS COMUNS A EVITAR
// ============================================

// ❌ ERRADO: await em loop (sequencial desnecessário)
async function ruim(ids: number[]): Promise<Usuario[]> {
    const usuarios: Usuario[] = [];
    for (const id of ids) {
        const usuario = await buscarUsuario(id); // Espera cada um!
        usuarios.push(usuario);
    }
    return usuarios;
}

// ✅ CORRETO: Promise.all (paralelo)
async function bom(ids: number[]): Promise<Usuario[]> {
    const promessas = ids.map((id) => buscarUsuario(id));
    return Promise.all(promessas); // Todos ao mesmo tempo!
}

export {
    buscarDados,
    processarDados,
    exemploTryCatch,
    buscarVariosDados,
};
