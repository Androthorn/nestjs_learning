# 🌐 HTTP Status Codes - Referência Rápida

## 2xx - Sucesso ✅

| Code | Nome | Quando usar |
|------|------|-------------|
| **200** | OK | Request bem-sucedido, retorna dados |
| **201** | Created | POST criou um recurso novo |
| **204** | No Content | Sucesso, mas sem corpo (DELETE) |

```typescript
@Post()
@HttpCode(201)  // Criação
create() { ... }

@Delete(':id')
@HttpCode(204)  // Sem retorno
remove() { ... }
```

---

## 4xx - Erro do Cliente ❌

| Code | Nome | Quando usar |
|------|------|-------------|
| **400** | Bad Request | Dados inválidos, validação falhou |
| **401** | Unauthorized | Não autenticado (sem token/token inválido) |
| **403** | Forbidden | Autenticado, mas sem permissão |
| **404** | Not Found | Recurso não existe |
| **409** | Conflict | Conflito (ex: email já existe) |
| **422** | Unprocessable Entity | Dados válidos mas inprocessáveis |
| **429** | Too Many Requests | Rate limit excedido |

### 401 vs 403

```
401 Unauthorized = "Quem é você?" (não autenticado)
403 Forbidden = "Sei quem você é, mas não pode!" (sem permissão)
```

### NestJS Exceptions

```typescript
throw new BadRequestException('Dados inválidos');        // 400
throw new UnauthorizedException('Token inválido');       // 401
throw new ForbiddenException('Acesso negado');           // 403
throw new NotFoundException('Usuário não encontrado');   // 404
throw new ConflictException('Email já existe');          // 409
```

---

## 5xx - Erro do Servidor 🔥

| Code | Nome | Quando usar |
|------|------|-------------|
| **500** | Internal Server Error | Bug no código, erro inesperado |
| **502** | Bad Gateway | Proxy/load balancer não conseguiu conectar |
| **503** | Service Unavailable | Servidor sobrecarregado/em manutenção |
| **504** | Gateway Timeout | Timeout na conexão com backend |

> ⚠️ 5xx indica problema seu (servidor). Monitore e corrija!

---

## Fluxo de Decisão

```
Request chegou
    │
    ├─ Dados válidos? 
    │   └─ Não → 400 Bad Request
    │
    ├─ Usuário autenticado?
    │   └─ Não → 401 Unauthorized
    │
    ├─ Tem permissão?
    │   └─ Não → 403 Forbidden
    │
    ├─ Recurso existe?
    │   └─ Não → 404 Not Found
    │
    ├─ Conflito de dados?
    │   └─ Sim → 409 Conflict
    │
    ├─ Sucesso!
    │   ├─ GET/PUT/PATCH → 200 OK
    │   ├─ POST (criou) → 201 Created
    │   └─ DELETE → 204 No Content
    │
    └─ Erro interno → 500 Internal Server Error
```

---

## Headers Importantes

```http
Content-Type: application/json
Authorization: Bearer <token>
Accept: application/json
Cache-Control: no-cache
X-Request-ID: uuid-único
```

---

## 💡 Dicas

1. **Seja consistente** - sempre retorne JSON
2. **Mensagens claras** - "Email já cadastrado" não "Erro 409"
3. **Não exponha detalhes internos** - stack traces em prod = 🔥
4. **Log errors 5xx** - você precisa saber quando acontecem
