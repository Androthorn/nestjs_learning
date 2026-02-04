# ⚙️ Processamento Assíncrono - Por que Importa

## Node.js é Single-Thread

O Node.js roda em **uma única thread** principal. Isso significa:

```
┌─────────────────────────────────────┐
│           Event Loop                │
│                                     │
│   Request 1 ─┐                      │
│   Request 2 ─┼─► Uma thread só!     │
│   Request 3 ─┘                      │
│                                     │
└─────────────────────────────────────┘
```

## Por que funciona?

O segredo: **I/O é não-bloqueante**

```
// Thread NÃO fica parada esperando!
const data = await database.query('SELECT * FROM users');
//           ↑
// Enquanto espera o banco, processa outros requests
```

## O que é Bloqueante vs Não-Bloqueante

### ❌ Bloqueante (DESASTRE!)

```javascript
// CPU-bound: trava a thread
function hashSenhaLento(senha) {
  for (let i = 0; i < 1000000000; i++) {
    // Loop gigante
  }
  return hash;
}

// Enquanto isso roda, NINGUÉM mais é atendido!
```

### ✅ Não-Bloqueante (I/O)

```javascript
// I/O-bound: libera a thread
async function buscarUsuario(id) {
  // Enquanto espera o banco, outras requests continuam
  return await database.findById(id);
}
```

---

## Operações I/O (não-bloqueantes por natureza)

- ✅ Queries no banco de dados
- ✅ Leitura/escrita de arquivos
- ✅ Chamadas HTTP externas
- ✅ Envio de emails
- ✅ Upload/download S3

## Operações CPU (bloqueantes - CUIDADO!)

- ❌ Criptografia pesada
- ❌ Processamento de imagens
- ❌ Cálculos matemáticos complexos
- ❌ Loops muito grandes
- ❌ JSON.parse de arquivos enormes

---

## 💡 Pergunta de Ouro

**"O que acontece se isso virar síncrono?"**

RESPOSTA: Se uma operação travar a thread por 5 segundos, **TODOS os usuários** ficam esperando 5 segundos. Com 100 usuários simultâneos, é um desastre!

---

## Como lidar com operações CPU-heavy?

1. **Worker Threads** - executa em outra thread
2. **Microservice separado** - processo dedicado
3. **Filas (Bull/Redis)** - processa em background
4. **Chunk processing** - dividir em partes menores

```javascript
// Exemplo: processar em chunks
async function processarGrandeArray(items) {
  const CHUNK_SIZE = 100;
  
  for (let i = 0; i < items.length; i += CHUNK_SIZE) {
    const chunk = items.slice(i, i + CHUNK_SIZE);
    await processChunk(chunk);
    
    // Dar chance para outras requests
    await new Promise(resolve => setImmediate(resolve));
  }
}
```

---

## Resumo Visual

```
┌───────────────────────────────────────────────┐
│                 Event Loop                     │
│                                               │
│  [Request] ──► async/await ──► [I/O]          │
│       ↑                          ↓            │
│       └──────── Callback ◄───────┘            │
│                                               │
│  Enquanto espera I/O, processa outros!        │
└───────────────────────────────────────────────┘

Se você BLOQUEAR o event loop:

┌───────────────────────────────────────────────┐
│  [Request 1] ──► CPU HEAVY... 5s... ──►       │
│                                               │
│  [Request 2] ───────────────────► ESPERANDO   │
│  [Request 3] ───────────────────► ESPERANDO   │
│  [Request 4] ───────────────────► ESPERANDO   │
│                                               │
│  😱 Todos os usuários travados!               │
└───────────────────────────────────────────────┘
```
