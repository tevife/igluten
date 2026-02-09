import { db } from "@/lib/db";
import { scoreWithLLM, scoreWithHeuristic } from "@/lib/llm/scorer";

export async function runRecompute(params: {
  restaurantId?: string;
  itemId?: string;
}) {
  if (params.restaurantId) {
    const restaurant = await db.restaurant.findUnique({
      where: { id: params.restaurantId },
      include: {
        items: true,
        reviews: true,
      },
    });
    if (!restaurant) return;

    let result = await scoreWithLLM({
      merchantName: restaurant.name,
      merchantCuisine: restaurant.cuisineType ?? undefined,
      items: restaurant.items.map((i) => ({
        id: i.ifoodItemId,
        name: i.name,
        description: i.description ?? undefined,
      })),
      reviews: restaurant.reviews.map((r) => ({ comment: r.comment })),
    });

    if (!result) {
      const heuristic = scoreWithHeuristic({
        items: restaurant.items,
        reviews: restaurant.reviews,
      });
      result = {
        restaurant: {
          score: heuristic.score,
          level: heuristic.level,
          reasons: heuristic.reasons,
          evidence: {},
        },
        items: restaurant.items.map((i) => {
          const itemHeuristic = scoreWithHeuristic({
            items: [{ name: i.name, description: i.description }],
            reviews: restaurant.reviews.filter((r) =>
              r.comment.toLowerCase().includes(i.name.toLowerCase().slice(0, 10))
            ),
          });
          return {
            externalId: i.ifoodItemId,
            score: itemHeuristic.score,
            level: itemHeuristic.level,
            reasons: itemHeuristic.reasons,
          };
        }),
      };
    }

    await db.safetyAssessment.create({
      data: {
        restaurantId: restaurant.id,
        itemId: null,
        level: result.restaurant.level,
        score: result.restaurant.score,
        reasons: JSON.stringify(result.restaurant.reasons),
        evidence: JSON.stringify(result.restaurant.evidence),
        model: "heuristic",
        computedAt: new Date(),
      },
    });

    for (const item of restaurant.items) {
      const itemResult = result.items.find(
        (it) => it.externalId === item.ifoodItemId
      );
      if (itemResult) {
        await db.safetyAssessment.create({
          data: {
            restaurantId: null,
            itemId: item.id,
            level: itemResult.level,
            score: itemResult.score,
            reasons: JSON.stringify(itemResult.reasons),
            evidence: null,
            model: "heuristic",
            computedAt: new Date(),
          },
        });
      }
    }
  }
}
