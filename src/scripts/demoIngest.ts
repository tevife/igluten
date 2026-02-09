/**
 * Script para chamar a ingest via API.
 * Use merchantIds REAIS do iFood (UUIDs do painel de desenvolvedor).
 *
 * Exemplo com seu merchant:
 *   npx tsx src/scripts/demoIngest.ts <seu-merchant-id>
 *
 * Ou defina IFOOD_MERCHANT_ID no .env
 */

const ADMIN_TOKEN = process.env.ADMIN_INGEST_TOKEN || "troque-isto";
const BASE = process.env.BASE_URL || "http://localhost:3000";
const MERCHANT_ID = process.argv[2] || process.env.IFOOD_MERCHANT_ID;

async function main() {
  if (!MERCHANT_ID) {
    console.error(
      "Uso: npx tsx src/scripts/demoIngest.ts <merchant-id>\n" +
        "Ou defina IFOOD_MERCHANT_ID no .env\n\n" +
        "O merchant-id é o UUID do seu restaurante no painel iFood Developer."
    );
    process.exit(1);
  }

  console.log("Chamando /api/ingest para merchant:", MERCHANT_ID);
  const res = await fetch(`${BASE}/api/ingest`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${ADMIN_TOKEN}`,
    },
    body: JSON.stringify({
      merchantIds: [MERCHANT_ID],
      force: true,
    }),
  });

  const data = await res.json();
  console.log("Status:", res.status);
  console.log("Resposta:", JSON.stringify(data, null, 2));

  if (!res.ok) {
    process.exit(1);
  }
}

main().catch(console.error);
