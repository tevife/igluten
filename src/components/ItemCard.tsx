import Link from "next/link";
import { TrafficLightBadge } from "./TrafficLightBadge";
import { ScoreBar } from "./ScoreBar";

type Level = "GREEN" | "YELLOW" | "RED";

interface ItemCardProps {
  id: string;
  name: string;
  description?: string | null;
  level: Level;
  score: number;
}

export function ItemCard({
  id,
  name,
  description,
  level,
  score,
}: ItemCardProps) {
  return (
    <Link
      href={`/app/items/${id}`}
      className="block rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-3 transition hover:border-[var(--color-foreground)]"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <h4 className="font-medium text-[var(--color-foreground)]">{name}</h4>
          {description && (
            <p className="mt-0.5 line-clamp-2 text-sm text-[var(--color-muted)]">
              {description}
            </p>
          )}
        </div>
        <TrafficLightBadge level={level} />
      </div>
      <div className="mt-2">
        <ScoreBar score={score} className="h-1.5" />
        <span className="mt-0.5 block text-right text-xs text-[var(--color-muted)]">
          {score}/100
        </span>
      </div>
    </Link>
  );
}
