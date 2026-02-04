/**
 * ⚙️ BLOCKING EXAMPLES - O que NÃO fazer
 * 
 * Exemplos de código que BLOQUEIA o event loop.
 * NUNCA faça isso em produção!
 */

// ============================================
// ❌ EXEMPLO 1: Loop Infinito/Longo
// ============================================

function calcularPiRuim(precisao: number): number {
    // Isso TRAVA a thread!
    let pi = 0;
    for (let i = 0; i < precisao * 1000000; i++) {
        pi += (4 * Math.pow(-1, i)) / (2 * i + 1);
    }
    return pi;
}

// Se chamar isso, TODO o servidor para:
// app.get('/pi', (req, res) => {
//   const pi = calcularPiRuim(100); // 😱 Bloqueia por segundos!
//   res.json({ pi });
// });

// ============================================
// ❌ EXEMPLO 2: Crypto síncrono
// ============================================

import * as crypto from 'crypto';

function hashSenhaRuim(senha: string): string {
    // pbkdf2Sync é SÍNCRONO = bloqueia!
    return crypto.pbkdf2Sync(senha, 'salt', 100000, 64, 'sha512').toString('hex');
}

// ✅ CORRETO: Usar versão assíncrona
async function hashSenhaBom(senha: string): Promise<string> {
    return new Promise((resolve, reject) => {
        // pbkdf2 é ASSÍNCRONO = não bloqueia!
        crypto.pbkdf2(senha, 'salt', 100000, 64, 'sha512', (err, key) => {
            if (err) reject(err);
            else resolve(key.toString('hex'));
        });
    });
}

// Ou melhor ainda, usar bcrypt (sempre async)
// import * as bcrypt from 'bcrypt';
// const hash = await bcrypt.hash(senha, 10);

// ============================================
// ❌ EXEMPLO 3: Leitura de arquivo síncrona
// ============================================

import * as fs from 'fs';

function lerArquivoRuim(path: string): string {
    // readFileSync BLOQUEIA!
    return fs.readFileSync(path, 'utf-8');
}

// ✅ CORRETO: Usar versão async
async function lerArquivoBom(path: string): Promise<string> {
    return fs.promises.readFile(path, 'utf-8');
}

// ============================================
// ❌ EXEMPLO 4: JSON.parse de arquivo grande
// ============================================

async function processarJsonGrandeRuim(): Promise<object> {
    // Se o arquivo tiver 100MB, isso trava!
    const data = await fs.promises.readFile('grande.json', 'utf-8');
    return JSON.parse(data); // 😱 Pode levar segundos!
}

// ✅ CORRETO: Usar streaming
import { createReadStream } from 'fs';
import { Readable } from 'stream';

// Para arquivos muito grandes, use bibliotecas de streaming JSON
// como 'stream-json' ou 'jsonstream'

// ============================================
// ❌ EXEMPLO 5: Regex complexa
// ============================================

function validarEmailRuim(email: string): boolean {
    // Regex mal escrita pode causar "ReDoS" (Regex DoS)
    // Essa regex pode demorar MUITO com inputs específicos
    const regexRuim = /^([a-zA-Z0-9]+)+@([a-zA-Z0-9]+)+$/;
    return regexRuim.test(email);
}

// ✅ CORRETO: Regex simples ou biblioteca validada
function validarEmailBom(email: string): boolean {
    // Regex simples e eficiente
    const regexBom = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regexBom.test(email);
}

// Ou melhor: usar class-validator
// @IsEmail()
// email: string;

// ============================================
// ❌ EXEMPLO 6: While esperando
// ============================================

function sleepRuim(ms: number): void {
    // NÃO FAÇA ISSO! Bloqueia completamente!
    const end = Date.now() + ms;
    while (Date.now() < end) {
        // Busy waiting - CPU em 100%!
    }
}

// ✅ CORRETO: Promise com setTimeout
function sleepBom(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

// ============================================
// ❌ EXEMPLO 7: Await em sequência desnecessária
// ============================================

async function buscarDadosRuim(ids: number[]): Promise<string[]> {
    const resultados: string[] = [];

    // Cada await espera o anterior terminar!
    for (const id of ids) {
        const dado = await fetchDado(id); // 100ms cada
        resultados.push(dado);
    }
    // 10 ids = 1000ms (sequencial)

    return resultados;
}

// ✅ CORRETO: Paralelo quando possível
async function buscarDadosBom(ids: number[]): Promise<string[]> {
    // Todos ao mesmo tempo!
    return Promise.all(ids.map((id) => fetchDado(id)));
    // 10 ids = 100ms (paralelo)
}

async function fetchDado(id: number): Promise<string> {
    await sleepBom(100);
    return `Dado ${id}`;
}

// ============================================
// COMO DETECTAR BLOCKING
// ============================================

/*
 * 1. Monitorar Event Loop Lag
 *
 * setInterval(() => {
 *   const start = Date.now();
 *   setImmediate(() => {
 *     const lag = Date.now() - start;
 *     if (lag > 100) {
 *       console.warn(`Event loop lag: ${lag}ms`);
 *     }
 *   });
 * }, 1000);
 *
 * 2. Usar ferramentas:
 *    - clinic.js
 *    - 0x (flame graphs)
 *    - node --inspect + Chrome DevTools
 */

// ============================================
// 💡 REGRAS ANTI-BLOCKING
// ============================================

/*
 * ✅ Use versões async de APIs (fs.promises, crypto callbacks)
 * ✅ Use bibliotecas que fazem streaming (para arquivos grandes)
 * ✅ Processe em chunks com setImmediate entre eles
 * ✅ Mova operações CPU-heavy para Worker Threads
 * ✅ Use filas (Bull) para processamento background
 *
 * ❌ Nunca use *Sync() functions em produção
 * ❌ Evite loops muito longos
 * ❌ Cuidado com regex complexas
 * ❌ Não use while para esperar
 */

export { hashSenhaBom, lerArquivoBom, sleepBom, buscarDadosBom };
