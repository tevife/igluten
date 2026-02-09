interface ReviewSnippetProps {
  comment: string;
  rating?: number | null;
}

export function ReviewSnippet({ comment, rating }: ReviewSnippetProps) {
  return (
    <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-3">
      {rating != null && (
        <div className="mb-1 text-xs text-[var(--color-muted)]">
          {rating} {rating === 1 ? "estrela" : "estrelas"}
        </div>
      )}
      <p className="text-sm text-[var(--color-foreground)] line-clamp-3">{comment}</p>
    </div>
  );
}
