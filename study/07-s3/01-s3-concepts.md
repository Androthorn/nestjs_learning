# ☁️ AWS S3 - Conceitos Essenciais

## O que é S3?

**Simple Storage Service** - armazenamento de arquivos na nuvem.

```
┌─────────────────────────────────────┐
│              AWS S3                 │
│                                     │
│  ┌─────────────────────────────┐   │
│  │  Bucket: minha-empresa      │   │
│  │                             │   │
│  │  📁 uploads/                │   │
│  │     📄 foto1.jpg            │   │
│  │     📄 documento.pdf        │   │
│  │                             │   │
│  │  📁 avatars/                │   │
│  │     📄 user-123.png         │   │
│  └─────────────────────────────┘   │
│                                     │
└─────────────────────────────────────┘
```

---

## Conceitos-Chave

### Bucket

- **Container** de arquivos
- Nome único GLOBALMENTE (em toda AWS)
- Pertence a uma região (sa-east-1 = São Paulo)
- Exemplo: `minha-empresa-uploads-prod`

### Object (Objeto)

- Cada arquivo armazenado
- Identificado por uma **key** (caminho)
- Exemplo: `uploads/2024/01/foto.jpg`

### Key (Chave)

- Caminho completo do arquivo dentro do bucket
- Não existem "pastas" de verdade, é só convenção
- `avatars/user-123.png` = key completa

---

## Operações Básicas

| Operação | Descrição | SDK |
|----------|-----------|-----|
| **PutObject** | Upload de arquivo | `s3.upload()` |
| **GetObject** | Download de arquivo | `s3.getObject()` |
| **DeleteObject** | Remover arquivo | `s3.deleteObject()` |
| **ListObjects** | Listar arquivos | `s3.listObjectsV2()` |
| **HeadObject** | Metadata sem download | `s3.headObject()` |

---

## Permissões e Acesso

### Privado (padrão)

Só quem tem credenciais (sua aplicação) pode acessar.

### Público

Qualquer pessoa pode acessar via URL.

> ⚠️ Cuidado com arquivos públicos! Pode gerar custos e expor dados.

### Pre-signed URL

URL temporária que permite acesso por tempo limitado.

```
https://bucket.s3.amazonaws.com/arquivo.pdf
  ?X-Amz-Algorithm=AWS4-HMAC-SHA256
  &X-Amz-Credential=...
  &X-Amz-Expires=3600  ← 1 hora
  &X-Amz-Signature=...
```

---

## LocalStack - Emulação Local

Para desenvolvimento sem gastar dinheiro com AWS:

```bash
# Rodar LocalStack via Docker
docker run -d \
  -p 4566:4566 \
  -e SERVICES=s3 \
  localstack/localstack

# Endpoint local
http://localhost:4566
```

Configuração:

```typescript
const s3 = new S3Client({
  endpoint: 'http://localhost:4566',
  region: 'us-east-1',
  forcePathStyle: true, // Necessário para LocalStack
  credentials: {
    accessKeyId: 'test',
    secretAccessKey: 'test',
  },
});
```

---

## Custos (importante!)

| Item | Cobrança |
|------|----------|
| **Armazenamento** | $ por GB/mês |
| **Requests** | $ por 1000 requests |
| **Transferência OUT** | $ por GB (download para internet) |
| **Transferência IN** | Grátis (upload) |

💡 **Dica**: Use camadas de armazenamento (S3 Glacier) para arquivos antigos.

---

## 💡 Boas Práticas

- ✅ Nomes de bucket: lowercase, sem espaços, únicos
- ✅ Organize com prefixos: `uploads/2024/01/`
- ✅ Use pre-signed URLs para downloads temporários
- ✅ Configure lifecycle rules para arquivos antigos
- ✅ Ative versionamento para backups

- ❌ Não exponha credenciais AWS no código
- ❌ Evite buckets públicos sem necessidade
- ❌ Não use nomes de bucket previsíveis
