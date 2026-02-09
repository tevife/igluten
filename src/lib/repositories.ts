import { db } from "./db";

export async function getTopRestaurants(limit = 10, level?: "GREEN" | "YELLOW" | "RED") {
  const restaurants = await db.restaurant.findMany({
    include: {
      assessments: {
        where: { itemId: null, ...(level ? { level } : {}) },
        orderBy: { computedAt: "desc" },
        take: 1,
      },
    },
  });

  const withScore = restaurants
    .filter((r) => r.assessments.length > 0)
    .map((r) => ({
      ...r,
      level: r.assessments[0]!.level as "GREEN" | "YELLOW" | "RED",
      score: r.assessments[0]!.score,
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);

  return withScore;
}

export async function searchRestaurants(params: {
  q?: string;
  level?: string;
  minScore?: number;
}) {
  const where: Record<string, unknown> = {};

  if (params.q) {
    where.OR = [
      { name: { contains: params.q } },
      { cuisineType: { contains: params.q } },
    ];
  }

  const restaurants = await db.restaurant.findMany({
    where,
    include: {
      assessments: {
        where: { itemId: null },
        orderBy: { computedAt: "desc" },
        take: 1,
      },
      _count: { select: { items: true } },
    },
  });

  let result = restaurants.map((r) => ({
    ...r,
    assessment: r.assessments[0],
    level: (r.assessments[0]?.level ?? "YELLOW") as "GREEN" | "YELLOW" | "RED",
    score: r.assessments[0]?.score ?? 50,
  }));

  if (params.level) {
    result = result.filter((r) => r.level === params.level);
  }
  if (params.minScore != null) {
    result = result.filter((r) => r.score >= params.minScore!);
  }

  result.sort((a, b) => b.score - a.score);
  return result;
}

export async function getRestaurantById(id: string) {
  return db.restaurant.findUnique({
    where: { id },
    include: {
      assessments: {
        where: { itemId: null },
        orderBy: { computedAt: "desc" },
        take: 1,
      },
      items: {
        include: {
          assessments: {
            orderBy: { computedAt: "desc" },
            take: 1,
          },
        },
      },
      reviews: { orderBy: { createdAt: "desc" }, take: 50 },
    },
  });
}

export async function getItemById(id: string) {
  return db.item.findUnique({
    where: { id },
    include: {
      restaurant: true,
      assessments: { orderBy: { computedAt: "desc" }, take: 1 },
    },
  });
}
