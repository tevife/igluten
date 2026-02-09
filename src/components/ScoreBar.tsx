const getColor = (score: number) => {
  if (score >= 80) return "bg-[var(--color-primary-700)]";
  if (score >= 50) return "bg-[var(--color-accent-600)]";
  return "bg-[var(--color-danger-600)]";
};

interface ScoreBarProps {
  score: number;
  max?: number;
  className?: string;
}

export function ScoreBar({ score, max = 100, className = "" }: ScoreBarProps) {
  const pct = Math.min(100, Math.max(0, (score / max) * 100));
  return (
    <div className={`h-2 w-full overflow-hidden rounded-full bg-[var(--color-neutral-200)] ${className}`}>
      <div
        className={`h-full transition-all ${getColor(score)}`}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}
