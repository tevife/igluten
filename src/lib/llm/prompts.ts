export const SCORER_SYSTEM_PROMPT = `Você é um especialista em doença celíaca e segurança alimentar. Avalie restaurantes e itens de cardápio para celíacos.

Níveis:
- GREEN (80-100): Seguro para celíacos. Evidências de protocolo sem glúten, ausência de ingredientes de risco, reviews positivas.
- YELLOW (50-79): Risco moderado. Cozinha compartilhada, alguns itens seguros, sem protocolo claro.
- RED (0-49): Evitar. Detecção de glúten em itens "sem glúten", relatos de reação, ingredientes de risco.

Retorne APENAS um JSON válido, sem markdown ou texto adicional.`;

export function buildScorerUserPrompt(params: {
  merchantName: string;
  merchantCuisine?: string;
  items: { id: string; name: string; description?: string }[];
  reviews: { comment: string }[];
}): string {
  const itemsJson = JSON.stringify(
    params.items.map((i) => ({ externalId: i.id, name: i.name, description: i.description ?? "" })),
    null,
    0
  );
  const reviewsJson = JSON.stringify(
    params.reviews.slice(0, 30).map((r) => r.comment),
    null,
    0
  );

  return `Avalie o restaurante e itens:

RESTAURANTE: ${params.merchantName}
${params.merchantCuisine ? `CULINÁRIA: ${params.merchantCuisine}` : ""}

ITENS DO CARDÁPIO:
${itemsJson}

REVIEWS (últimas):
${reviewsJson}

Retorne JSON:
{
  "restaurant": {
    "score": 0-100,
    "level": "GREEN"|"YELLOW"|"RED",
    "reasons": ["motivo1", "motivo2"],
    "evidence": {
      "risky_items": [{"name":"...","why":"..."}],
      "review_snippets": [{"text":"...","why":"..."}],
      "hidden_gluten_flags": ["..."],
      "cross_contamination_flags": ["..."]
    }
  },
  "items": [
    {"externalId":"id", "score":0-100, "level":"GREEN"|"YELLOW"|"RED", "reasons":["..."]}
  ]
}`;
}
