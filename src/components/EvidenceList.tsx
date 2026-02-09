interface EvidenceListProps {
  reasons: string[];
  riskyItems?: { name: string; why: string }[];
  reviewSnippets?: { text: string; why: string }[];
}

export function EvidenceList({
  reasons,
  riskyItems = [],
  reviewSnippets = [],
}: EvidenceListProps) {
  return (
    <div className="space-y-4">
      {reasons.length > 0 && (
        <div>
          <h4 className="text-sm font-medium text-[var(--color-foreground)]">Motivos</h4>
          <ul className="mt-1 list-inside list-disc space-y-0.5 text-sm text-[var(--color-muted)]">
            {reasons.map((r, i) => (
              <li key={i}>{r}</li>
            ))}
          </ul>
        </div>
      )}
      {riskyItems.length > 0 && (
        <div>
          <h4 className="text-sm font-medium text-[var(--color-foreground)]">Itens de risco</h4>
          <ul className="mt-1 space-y-2">
            {riskyItems.map((it, i) => (
              <li key={i} className="rounded border border-[var(--color-border)] bg-[var(--color-surface)] p-2 text-sm">
                <span className="font-medium text-[var(--color-foreground)]">{it.name}:</span>{" "}
                <span className="text-[var(--color-muted)]">{it.why}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
      {reviewSnippets.length > 0 && (
        <div>
          <h4 className="text-sm font-medium text-[var(--color-foreground)]">
            Trechos de reviews relevantes
          </h4>
          <ul className="mt-1 space-y-2">
            {reviewSnippets.map((s, i) => (
              <li
                key={i}
                className="rounded border border-[var(--color-border)] bg-[var(--color-surface)] p-2 text-sm italic text-[var(--color-muted)]"
              >
                &quot;{s.text}&quot; — {s.why}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
