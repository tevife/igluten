import { notFound } from "next/navigation";
import Link from "next/link";
import { getRestaurantById } from "@/lib/repositories";
import { TrafficLightBadge } from "@/components/TrafficLightBadge";
import { ScoreBar } from "@/components/ScoreBar";
import { EvidenceList } from "@/components/EvidenceList";
import { ItemCard } from "@/components/ItemCard";
import { ReviewSnippet } from "@/components/ReviewSnippet";
import { ReportForm } from "@/components/ReportForm";

interface RestaurantPageProps {
  params: Promise<{ id: string }>;
}

export default async function RestaurantPage({ params }: RestaurantPageProps) {
  const { id } = await params;
  const restaurant = await getRestaurantById(id);
  if (!restaurant) notFound();

  const assessment = restaurant.assessments[0];
  const level = (assessment?.level ?? "YELLOW") as "GREEN" | "YELLOW" | "RED";
  const score = assessment?.score ?? 50;

  let evidence: {
    reasons: string[];
    riskyItems?: { name: string; why: string }[];
    reviewSnippets?: { text: string; why: string }[];
  } = { reasons: [] };

  if (assessment?.reasons) {
    try {
      evidence.reasons = JSON.parse(assessment.reasons) as string[];
    } catch {
      evidence.reasons = [assessment.reasons];
    }
  }
  if (assessment?.evidence) {
    try {
      const ev = JSON.parse(assessment.evidence) as {
        risky_items?: { name: string; why: string }[];
        review_snippets?: { text: string; why: string }[];
      };
      evidence.riskyItems = ev.risky_items;
      evidence.reviewSnippets = ev.review_snippets;
    } catch {
      // ignore
    }
  }

  const relevantReviews = restaurant.reviews.filter(
    (r) =>
      r.comment.toLowerCase().includes("celíac") ||
      r.comment.toLowerCase().includes("glúten") ||
      r.comment.toLowerCase().includes("passei mal") ||
      r.comment.toLowerCase().includes("sem glúten")
  );

  return (
    <div className="space-y-8">
      <div>
        <Link
          href="/app/restaurants"
          className="text-sm text-[var(--color-muted)] hover:text-[var(--color-foreground)]"
        >
          ← Restaurantes
        </Link>
      </div>

      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-[var(--color-foreground)]">{restaurant.name}</h1>
          {restaurant.cuisineType && (
            <p className="text-[var(--color-muted)]">{restaurant.cuisineType}</p>
          )}
        </div>
        <TrafficLightBadge level={level} />
      </header>

      <div>
        <div className="flex items-center gap-2 text-sm">
          <span className="text-[var(--color-muted)]">Score</span>
          <span className="font-medium">{score}/100</span>
        </div>
        <ScoreBar score={score} className="mt-1" />
      </div>

      <EvidenceList
        reasons={evidence.reasons}
        riskyItems={evidence.riskyItems}
        reviewSnippets={evidence.reviewSnippets}
      />

      <section>
        <h2 className="text-lg font-semibold text-[var(--color-foreground)]">Itens</h2>
        {restaurant.items.length === 0 ? (
          <p className="mt-2 text-sm text-[var(--color-muted)]">
            Nenhum item cadastrado.
          </p>
        ) : (
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {restaurant.items.map((item) => {
              const itemAssess = item.assessments[0];
              const itemLevel = (itemAssess?.level ?? "YELLOW") as
                | "GREEN"
                | "YELLOW"
                | "RED";
              const itemScore = itemAssess?.score ?? 50;
              return (
                <ItemCard
                  key={item.id}
                  id={item.id}
                  name={item.name}
                  description={item.description}
                  level={itemLevel}
                  score={itemScore}
                />
              );
            })}
          </div>
        )}
      </section>

      {relevantReviews.length > 0 && (
        <section>
          <h2 className="text-lg font-semibold text-[var(--color-foreground)]">
            Reviews relevantes
          </h2>
          <div className="mt-4 space-y-2">
            {relevantReviews.slice(0, 5).map((r) => (
              <ReviewSnippet
                key={r.id}
                comment={r.comment}
                rating={r.rating}
              />
            ))}
          </div>
        </section>
      )}

      <section>
        <h2 className="text-lg font-semibold text-[var(--color-foreground)]">
          Reportar experiência
        </h2>
        <div className="mt-4">
          <ReportForm restaurantId={restaurant.id} />
        </div>
      </section>
    </div>
  );
}
