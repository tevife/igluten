import { PrismaClient } from "@prisma/client";

const db = new PrismaClient();

const REVIEW_TEXTS = [
  "sou celíaca e foi ok, pedi sem glúten",
  "passei mal, acho que tinha shoyu no molho",
  "cozinha separada, atendente explicou protocolo",
  "comi a pizza e deu alergia",
  "ótimo atendimento, sem contaminação",
  "pedi sem glúten mas vieram croutons na salada",
  "meu amigo celíaco comeu e não passou mal",
  "cuidado com o molho, tem glúten",
  "fritadeira compartilhada, evitem",
  "cardápio bem sinalizado",
];

const RESTAURANTS = [
  { name: "Saudável Grill", cuisineType: "Saudável" },
  { name: "Pizza Bella", cuisineType: "Italiana" },
  { name: "Sushi Zen", cuisineType: "Japonesa" },
  { name: "Casa Verde", cuisineType: "Vegetariana" },
  { name: "Lanche Natural", cuisineType: "Lanches" },
];

const ITEMS_BY_RESTAURANT: Record<string, { name: string; desc: string }[]> = {
  "Saudável Grill": [
    { name: "Frango Grelhado", desc: "Frango sem glúten, salada" },
    { name: "Salada Caesar", desc: "Sem croutons, molho sem glúten" },
    { name: "Risoto", desc: "Arroz, sem glúten" },
    { name: "Batata Doce", desc: "Apenas batata doce" },
    { name: "Quinoa Bowl", desc: "Quinoa, legumes" },
  ],
  "Pizza Bella": [
    { name: "Pizza Margherita", desc: "Massa de trigo" },
    { name: "Pizza Califórnia", desc: "Massa tradicional" },
    { name: "Pizza Sem Glúten", desc: "Massa de arroz" },
  ],
  "Sushi Zen": [
    { name: "Yakisoba", desc: "Macarrão, shoyu" },
    { name: "Temaki", desc: "Alga, arroz" },
    { name: "Sashimi", desc: "Peixe cru, sem glúten" },
    { name: "Shimeji", desc: "Sem glúten" },
  ],
  "Casa Verde": [
    { name: "Bowl Vegano", desc: "Arroz, legumes" },
    { name: "Hambúrguer de Grão", desc: "Pão integral" },
    { name: "Smoothie", desc: "Sem glúten" },
  ],
  "Lanche Natural": [
    { name: "Wrap", desc: "Tortilha de trigo" },
    { name: "Sanduíche Natural", desc: "Pão integral" },
    { name: "Suco Verde", desc: "Sem glúten" },
  ],
};

async function main() {
  for (const r of RESTAURANTS) {
    const restaurant = await db.restaurant.upsert({
      where: { ifoodMerchantId: `mock-${r.name.toLowerCase().replace(/\s/g, "-")}` },
      create: {
        ifoodMerchantId: `mock-${r.name.toLowerCase().replace(/\s/g, "-")}`,
        name: r.name,
        cuisineType: r.cuisineType,
        lastIngestAt: new Date(),
      },
      update: { name: r.name, cuisineType: r.cuisineType },
    });

    const items = ITEMS_BY_RESTAURANT[r.name] ?? [
      { name: "Item 1", desc: "Descrição" },
    ];
    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      await db.item.upsert({
        where: {
          restaurantId_ifoodItemId: {
            restaurantId: restaurant.id,
            ifoodItemId: `item-${i}`,
          },
        },
        create: {
          restaurantId: restaurant.id,
          ifoodItemId: `item-${i}`,
          name: it.name,
          description: it.desc,
          priceCents: 2000 + i * 500,
          tags: "[]",
        },
        update: { name: it.name, description: it.desc },
      });
    }

    for (let i = 0; i < 10; i++) {
      const text = REVIEW_TEXTS[i % REVIEW_TEXTS.length];
      await db.review.upsert({
        where: {
          restaurantId_ifoodReviewId: {
            restaurantId: restaurant.id,
            ifoodReviewId: `review-${i}`,
          },
        },
        create: {
          restaurantId: restaurant.id,
          ifoodReviewId: `review-${i}`,
          rating: 3 + (i % 3),
          comment: text,
          createdAtRemote: new Date(Date.now() - i * 86400000),
        },
        update: { comment: text, rating: 3 + (i % 3) },
      });
    }
  }

  const restaurants = await db.restaurant.findMany({ include: { items: true, reviews: true } });

  for (const restaurant of restaurants) {
    const items = restaurant.items;
    const reviews = restaurant.reviews;
    const strongCount = items.filter(
      (i) =>
        /trigo|farinha|pão|massa|macarrão|shoyu|empanado/i.test(
          `${i.name} ${i.description ?? ""}`
        )
    ).length;
    const negReviews = reviews.filter((r) =>
      /passei mal|reação|shoyu|croutons/i.test(r.comment)
    ).length;
    const posReviews = reviews.filter((r) =>
      /celíac|sem glúten|cozinha separada|protocolo|sem contaminação/i.test(
        r.comment
      )
    ).length;

    let score = 70 - strongCount * 15 - negReviews * 8 + posReviews * 5;
    score = Math.max(0, Math.min(100, score));
    let level = "YELLOW";
    if (score >= 80 && strongCount === 0) level = "GREEN";
    else if (score < 50 || negReviews > 0) level = "RED";

    const reasons: string[] = [];
    if (strongCount > 0) reasons.push(`${strongCount} itens com ingredientes de risco`);
    if (negReviews > 0) reasons.push(`${negReviews} reviews com relatos de reação`);
    if (posReviews > 0) reasons.push(`${posReviews} reviews positivas de celíacos`);

    await db.safetyAssessment.create({
      data: {
        restaurantId: restaurant.id,
        itemId: null,
        level,
        score,
        reasons: JSON.stringify(reasons),
        evidence: JSON.stringify({}),
        model: "seed-heuristic",
        computedAt: new Date(),
      },
    });

    for (const item of items) {
      const text = `${item.name} ${item.description ?? ""}`;
      const hasStrong = /trigo|farinha|pão|massa|macarrão|shoyu|empanado|croutons/i.test(text);
      const itemScore = hasStrong ? 35 : 85;
      const itemLevel = hasStrong ? "RED" : "GREEN";
      await db.safetyAssessment.create({
        data: {
          itemId: item.id,
          restaurantId: null,
          level: itemLevel,
          score: itemScore,
          reasons: JSON.stringify(
            hasStrong ? ["Contém ou pode conter glúten"] : ["Sem ingredientes de risco aparentes"]
          ),
          model: "seed-heuristic",
          computedAt: new Date(),
        },
      });
    }
  }

  console.log("Seed completed. Restaurants:", restaurants.length);
}

main()
  .catch(console.error)
  .finally(() => db.$disconnect());
