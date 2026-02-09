import { RestaurantCard } from "@/components/RestaurantCard";
import { searchRestaurants } from "@/lib/repositories";

export default async function RestaurantsPage() {
  const restaurants = await searchRestaurants({});
  restaurants.sort((a, b) => b.score - a.score);

  return (
    <div className="space-y-6">
      <h1 className="text-xl font-semibold text-[var(--color-foreground)]">Restaurantes</h1>

      {restaurants.length === 0 ? (
        <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-8 text-center">
          <p className="text-[var(--color-muted)]">
            Nenhum restaurante cadastrado. Rode o seed para popular dados de
            demonstração.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {restaurants.map((r) => (
            <RestaurantCard
              key={r.id}
              id={r.id}
              name={r.name}
              cuisineType={r.cuisineType}
              level={r.level}
              score={r.score}
            />
          ))}
        </div>
      )}
    </div>
  );
}
