# Glúten Zero Safe (GZS)

Web app MVP que lista restaurantes e itens do iFood e calcula um **Semáforo de Segurança** (Verde/Amarelo/Vermelho) para celíacos usando heurística e LLM.

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS
- Prisma + SQLite (dev) / Postgres (prod)
- Zod para validação

## Como rodar

```bash
npm i
npx prisma migrate dev   # ou npx prisma db push
npm run seed
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

## Variáveis de ambiente

Crie `.env` na raiz (para Prisma) e `.env.local` (para Next.js):

```env
DATABASE_URL="file:./dev.db"

# iFood (opcional - sem credenciais usa mocks)
IFOOD_CLIENT_ID=""
IFOOD_CLIENT_SECRET=""
IFOOD_BASE_URL="https://merchant-api.ifood.com.br"

# LLM (opcional - sem key usa heurística)
LLM_PROVIDER="openai"
OPENAI_API_KEY=""
LLM_MODEL="gpt-4o-mini"

# Segurança (troque em produção)
ADMIN_INGEST_TOKEN="troque-isto"
```

## Seed

```bash
npm run seed
```

Popula 5 restaurantes fake com itens e reviews, e calcula scores com heurística.

## Ingest

Para ingerir dados do iFood (ou mocks):

```bash
# Com o servidor rodando (npm run dev)
npm run demoIngest
```

Use o **merchant ID real** (UUID) do seu restaurante no painel iFood Developer:

```bash
# Com o servidor rodando
npx tsx src/scripts/demoIngest.ts <seu-merchant-id>

# Ou via curl
curl -X POST http://localhost:3000/api/ingest \
  -H "Authorization: Bearer troque-isto" \
  -H "Content-Type: application/json" \
  -d '{"merchantIds":["SEU-MERCHANT-UUID"],"force":true}'
```

## LLM

Com `OPENAI_API_KEY` configurada, o recompute usa o modelo para avaliar restaurantes. Sem a key, usa apenas heurística (dicionário de glúten + análise de reviews).

## Rotas protegidas

- `POST /api/ingest` — Requer `Authorization: Bearer ADMIN_INGEST_TOKEN`
- `POST /api/recompute` — Requer `Authorization: Bearer ADMIN_INGEST_TOKEN`

## Estrutura

- `/` — Home marketing
- `/app` — App com ranking
- `/app/search` — Busca por restaurante/item
- `/app/restaurants` — Lista de restaurantes
- `/app/restaurants/[id]` — Detalhe do restaurante
- `/app/items/[id]` — Detalhe do item
- `/app/reports/new` — Reportar experiência
