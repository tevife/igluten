import { Suspense } from "react";
import { SearchBar } from "@/components/SearchBar";
import { RestaurantCard } from "@/components/RestaurantCard";
import { ListSkeleton } from "@/components/ui/Skeleton";
import { EmptyState, SearchEmptyIcon } from "@/components/ui/EmptyState";
import { searchRestaurants } from "@/lib/repositories";

interface SearchPageProps {
  searchParams: Promise<{ q?: string; level?: string; minScore?: string }>;
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const params = await searchParams;
  const q = params.q ?? "";
  const level = ["GREEN", "YELLOW", "RED"].includes(params.level ?? "")
    ? (params.level as "GREEN" | "YELLOW" | "RED")
    : undefined;
  const minScore = params.minScore ? parseInt(params.minScore, 10) : undefined;

  const results = await searchRestaurants({
    q: q || undefined,
    level,
    minScore,
  });

  const hasFilters = q || level || minScore;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-[var(--color-foreground)]">
          Buscar restaurantes
        </h1>
        <p className="text-[var(--color-muted)] mt-1">
          Encontre restaurantes seguros para celíacos por nome ou filtros
        </p>
      </div>

      {/* Search */}
      <Suspense fallback={<div className="h-14 animate-pulse rounded-xl bg-[var(--color-neutral-200)]" />}>
        <SearchBar
          defaultQuery={q}
          defaultLevel={level ?? ""}
          defaultMinScore={params.minScore ?? ""}
        />
      </Suspense>

      {/* Results */}
      <Suspense fallback={<ListSkeleton count={6} />}>
        {results.length === 0 ? (
          <div className="bg-[var(--color-surface)] rounded-2xl border border-[var(--color-border)] p-8">
            <EmptyState
              icon={<SearchEmptyIcon />}
              title={hasFilters ? "Nenhum resultado encontrado" : "Comece sua busca"}
              description={
                hasFilters
                  ? "Tente ajustar os filtros ou buscar por outro termo."
                  : "Digite o nome de um restaurante ou use os filtros para encontrar opções seguras."
              }
            />
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-sm text-[var(--color-muted)]">
                <span className="font-medium text-[var(--color-neutral-800)]">{results.length}</span>{" "}
                {results.length === 1 ? "restaurante encontrado" : "restaurantes encontrados"}
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {results.map((r) => (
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
          </div>
        )}
      </Suspense>
    </div>
  );
}
