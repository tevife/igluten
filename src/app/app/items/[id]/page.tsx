import { notFound } from "next/navigation";
import Link from "next/link";
import { getItemById } from "@/lib/repositories";
import { TrafficLightBadge } from "@/components/TrafficLightBadge";
import { ScoreBar } from "@/components/ScoreBar";
import { EvidenceList } from "@/components/EvidenceList";

interface ItemPageProps {
  params: Promise<{ id: string }>;
}

export default async function ItemPage({ params }: ItemPageProps) {
  const { id } = await params;
  const item = await getItemById(id);
  if (!item) notFound();

  const assessment = item.assessments[0];
  const level = (assessment?.level ?? "YELLOW") as "GREEN" | "YELLOW" | "RED";
  const score = assessment?.score ?? 50;

  let reasons: string[] = [];
  if (assessment?.reasons) {
    try {
      reasons = JSON.parse(assessment.reasons) as string[];
    } catch {
      reasons = [assessment.reasons];
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <Link
          href={item.restaurant ? `/app/restaurants/${item.restaurant.id}` : "/app"}
          className="text-sm text-[var(--color-muted)] hover:text-[var(--color-foreground)]"
        >
          ← Ver restaurante
        </Link>
      </div>

      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-[var(--color-foreground)]">{item.name}</h1>
          {item.restaurant && (
            <Link
              href={`/app/restaurants/${item.restaurant.id}`}
              className="text-sm text-[var(--color-muted)] hover:text-[var(--color-foreground)]"
            >
              {item.restaurant.name}
            </Link>
          )}
        </div>
        <TrafficLightBadge level={level} />
      </header>

      {item.description && (
        <p className="text-[var(--color-muted)]">{item.description}</p>
      )}

      <div>
        <div className="flex items-center gap-2 text-sm">
          <span className="text-[var(--color-muted)]">Score</span>
          <span className="font-medium">{score}/100</span>
        </div>
        <ScoreBar score={score} className="mt-1" />
      </div>

      <EvidenceList reasons={reasons} />

      {item.restaurant && (
        <Link
          href={`/app/restaurants/${item.restaurant.id}`}
          className="inline-block rounded-lg bg-[var(--color-foreground)] px-4 py-2 text-sm font-medium text-[var(--color-background)] hover:bg-black"
        >
          Ver restaurante
        </Link>
      )}
    </div>
  );
}
