import Link from "next/link";
import { TrafficLightBadge } from "./TrafficLightBadge";

type Level = "GREEN" | "YELLOW" | "RED";

interface RestaurantCardProps {
  id: string;
  name: string;
  cuisineType?: string | null;
  level: Level;
  score: number;
  reviewCount?: number;
  imageUrl?: string;
}

function ScoreRing({ score, level }: { score: number; level: Level }) {
  const circumference = 2 * Math.PI * 20;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  const ringColors: Record<Level, string> = {
    GREEN: "stroke-[var(--color-primary-500)]",
    YELLOW: "stroke-[var(--color-accent-500)]",
    RED: "stroke-[var(--color-danger-500)]",
  };

  return (
    <div className="relative w-14 h-14 flex-shrink-0">
      <svg className="w-full h-full -rotate-90" viewBox="0 0 48 48">
        <circle
          cx="24"
          cy="24"
          r="20"
          fill="none"
          className="stroke-[var(--color-neutral-200)]"
          strokeWidth="4"
        />
        <circle
          cx="24"
          cy="24"
          r="20"
          fill="none"
          className={ringColors[level]}
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          style={{ transition: "stroke-dashoffset 0.5s ease-out" }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-sm font-bold text-[var(--color-foreground)]">{score}</span>
      </div>
    </div>
  );
}

function StarIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 20 20">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );
}

export function RestaurantCard({
  id,
  name,
  cuisineType,
  level,
  score,
  reviewCount = 0,
}: RestaurantCardProps) {
  return (
    <Link
      href={`/app/restaurants/${id}`}
      className="group block rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-surface)] p-5 transition-colors duration-200 hover:border-[var(--color-foreground)]"
    >
      <div className="flex items-start gap-4">
        {/* Score Ring */}
        <ScoreRing score={score} level={level} />

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-2">
            <div className="min-w-0">
              <h3 className="font-semibold text-[var(--color-foreground)] truncate group-hover:text-[var(--color-foreground)] transition-colors">
                {name}
              </h3>
              {cuisineType && (
                <p className="text-sm text-[var(--color-muted)] mt-0.5">{cuisineType}</p>
              )}
            </div>
            <TrafficLightBadge level={level} size="sm" />
          </div>

          {/* Meta */}
          <div className="flex items-center gap-3 text-xs text-[var(--color-muted)]">
            {reviewCount > 0 && (
              <span className="flex items-center gap-1">
                <StarIcon className="w-3.5 h-3.5 text-[var(--color-muted)]" />
                {reviewCount} {reviewCount === 1 ? "avaliação" : "avaliações"}
              </span>
            )}
            <span className="flex items-center gap-1">
              Score {score}/100
            </span>
          </div>
        </div>
      </div>

      {/* Hover indicator */}
      <div className="mt-4 pt-3 border-t border-[var(--color-border)] opacity-0 group-hover:opacity-100 transition-opacity">
        <span className="text-xs font-medium text-[var(--color-foreground)] flex items-center gap-1">
          Ver detalhes
          <svg className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </span>
      </div>
    </Link>
  );
}
