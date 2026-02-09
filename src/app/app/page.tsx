import { Suspense } from "react";
import Link from "next/link";
import { SearchBar } from "@/components/SearchBar";
import { RestaurantCard } from "@/components/RestaurantCard";
import { Button } from "@/components/ui/Button";
import { ListSkeleton } from "@/components/ui/Skeleton";
import { EmptyState, RestaurantEmptyIcon } from "@/components/ui/EmptyState";
import { getTopRestaurants } from "@/lib/repositories";

function ShieldCheckIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
    </svg>
  );
}

function AlertTriangleIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
    </svg>
  );
}

interface SectionProps {
  title: string;
  description?: string;
  icon?: React.ReactNode;
  iconColor?: string;
  children: React.ReactNode;
}

function Section({ title, description, icon, iconColor, children }: SectionProps) {
  return (
    <section className="animate-fade-in">
      <div className="flex items-center gap-3 mb-4">
        {icon && (
          <div className={`p-2 rounded-lg border border-[var(--color-border)] ${iconColor}`}>
            {icon}
          </div>
        )}
        <div>
          <h2 className="text-lg font-semibold text-[var(--color-foreground)]">{title}</h2>
          {description && (
            <p className="text-sm text-[var(--color-muted)]">{description}</p>
          )}
        </div>
      </div>
      {children}
    </section>
  );
}

export default async function AppHome() {
  const [green, yellow] = await Promise.all([
    getTopRestaurants(8, "GREEN"),
    getTopRestaurants(6, "YELLOW"),
  ]);

  const hasData = green.length > 0 || yellow.length > 0;

  return (
    <div className="space-y-10">
      {/* Hero Search */}
      <div className="bg-[var(--color-surface)] rounded-2xl p-6 border border-[var(--color-border)]">
        <h1 className="text-2xl font-semibold text-[var(--color-foreground)] mb-2">
          Encontre restaurantes seguros
        </h1>
        <p className="text-[var(--color-muted)] mb-6">
          Busque por nome ou explore os melhores avaliados para celíacos
        </p>
        <Suspense fallback={<div className="h-14 animate-pulse rounded-xl bg-[var(--color-neutral-200)]" />}>
          <SearchBar variant="compact" />
        </Suspense>
      </div>

      {!hasData ? (
        <EmptyState
          icon={<RestaurantEmptyIcon />}
          title="Nenhum restaurante ainda"
          description="Execute o seed para popular dados de demonstração ou ingira dados do iFood."
          action={{ label: "Buscar restaurantes", href: "/app/search" }}
        />
      ) : (
        <>
          {/* Green Section */}
          {green.length > 0 && (
            <Section
              title="Mais seguros"
              description={`${green.length} restaurantes classificados como seguros`}
              icon={<ShieldCheckIcon className="w-5 h-5" />}
              iconColor="text-[var(--color-foreground)]"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                {green.map((r) => (
                  <RestaurantCard
                    key={r.id}
                    id={r.id}
                    name={r.name}
                    cuisineType={r.cuisineType}
                    level="GREEN"
                    score={r.score}
                  />
                ))}
              </div>
              {green.length >= 8 && (
                <div className="mt-6 text-center">
                  <Link href="/app/search?level=GREEN">
                    <Button variant="outline" size="sm">
                      Ver todos os seguros
                    </Button>
                  </Link>
                </div>
              )}
            </Section>
          )}

          {/* Yellow Section */}
          {yellow.length > 0 && (
            <Section
              title="Atenção recomendada"
              description={`${yellow.length} restaurantes que requerem cuidado extra`}
              icon={<AlertTriangleIcon className="w-5 h-5" />}
              iconColor="text-[var(--color-foreground)]"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                {yellow.map((r) => (
                  <RestaurantCard
                    key={r.id}
                    id={r.id}
                    name={r.name}
                    cuisineType={r.cuisineType}
                    level="YELLOW"
                    score={r.score}
                  />
                ))}
              </div>
            </Section>
          )}
        </>
      )}

      {/* Disclaimer */}
      <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
        <div className="flex gap-3">
          <AlertTriangleIcon className="w-5 h-5 text-[var(--color-foreground)] flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-[var(--color-foreground)]">
              Aviso importante
            </p>
            <p className="text-sm text-[var(--color-muted)] mt-1">
              Este app não substitui orientação médica. O risco de contaminação cruzada
              sempre existe em estabelecimentos que preparam alimentos com glúten.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
