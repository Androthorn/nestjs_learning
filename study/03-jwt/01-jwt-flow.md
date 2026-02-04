# 🔐 JWT - Fluxo Mental Obrigatório

## O que é JWT?

**JSON Web Token** - um token auto-contido que carrega informações (claims).

```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.
eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvYW8ifQ.
SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c
```

São 3 partes separadas por ponto (`.`):

| Parte | Conteúdo | Codificado? |
|-------|----------|-------------|
| **Header** | Algoritmo + tipo | Base64 (legível!) |
| **Payload** | Dados do usuário (claims) | Base64 (legível!) |
| **Signature** | Hash para validação | Criptografado |

---

## 🧠 Fluxo Mental (DECORE ISSO!)

```
1. LOGIN
   Cliente envia: { email, senha }
   Servidor: valida credenciais
           → gera JWT com dados do usuário
           → retorna { access_token: "..." }

2. CLIENTE ARMAZENA
   localStorage ou cookie
   (cuidado com XSS!)

3. REQUESTS AUTENTICADOS
   Cliente envia header:
   Authorization: Bearer <token>

4. SERVIDOR VALIDA
   Extrai token do header
   → verifica assinatura (chave secreta!)
   → verifica expiração
   → extrai dados do usuário
   → permite acesso
```

---

## Conceitos-Chave

### Token ≠ Sessão

| Sessão (tradicional) | JWT (stateless) |
|---------------------|-----------------|
| Estado no servidor | Estado no token |
| Precisa de banco/Redis | Não precisa |
| Logout = apagar sessão | Logout = ? (difícil!) |
| Sincronizar entre servidores | Funciona em qualquer servidor |

### Stateless

- Servidor **não guarda** o token
- Toda informação está **no próprio token**
- Qualquer servidor pode validar

### Expiração

- Token tem `exp` (expiration time)
- Depois que expira, é inválido
- Comum: 15min a 24h

### Payload (Claims)

```json
{
  "sub": "123",          // ID do usuário
  "email": "x@y.com",    // Dados customizados
  "role": "admin",       // Role para autorização
  "iat": 1699900000,     // Issued At (quando foi criado)
  "exp": 1699903600      // Expiration (quando expira)
}
```

> ⚠️ **NUNCA** coloque dados sensíveis no payload (senha, cartão, etc.)
> O payload é apenas codificado em Base64, NÃO CRIPTOGRAFADO!

### Signature (Assinatura)

- Garante que o token não foi alterado
- Usa uma **chave secreta** que só o servidor conhece
- Se alguém alterar o payload, a assinatura não bate

```
HMAC-SHA256(
  base64(header) + "." + base64(payload),
  secret
)
```

---

## 🚨 Onde pode falhar?

1. **Token inválido** → 401 Unauthorized
2. **Token expirado** → 401 Unauthorized
3. **Sem token** → 401 Unauthorized
4. **Usuário sem permissão** → 403 Forbidden
5. **Chave secreta vazada** → 🔥 Desastre total!

---

## 💡 Pergunta de Ouro

**"Como fazer logout se o servidor não guarda o token?"**

Opções:
1. **Curta expiração** + Refresh Token
2. **Blacklist** de tokens (perde o stateless)
3. **Rotacionar chave secreta** (invalida TODOS os tokens)
4. **Cliente apaga o token** (não é seguro sozinho)
