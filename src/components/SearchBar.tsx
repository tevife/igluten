"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useState } from "react";
import { Button } from "./ui/Button";

interface SearchBarProps {
  defaultQuery?: string;
  defaultLevel?: string;
  defaultMinScore?: string;
  variant?: "default" | "compact";
}

function SearchIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
    </svg>
  );
}

function FilterIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75" />
    </svg>
  );
}

export function SearchBar({
  defaultQuery = "",
  defaultLevel = "",
  defaultMinScore = "",
  variant = "default",
}: SearchBarProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(
    defaultQuery || (searchParams.get("q") ?? "")
  );
  const [level, setLevel] = useState(
    defaultLevel || (searchParams.get("level") ?? "")
  );
  const [minScore, setMinScore] = useState(
    defaultMinScore || (searchParams.get("minScore") ?? "")
  );
  const [showFilters, setShowFilters] = useState(false);

  const handleSearch = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      const params = new URLSearchParams();
      if (query) params.set("q", query);
      if (level) params.set("level", level);
      if (minScore) params.set("minScore", minScore);
      router.push(`/app/search?${params.toString()}`);
    },
    [query, level, minScore, router]
  );

  const isCompact = variant === "compact";

  const levelOptions = [
    { value: "", label: "Todos os níveis", color: "" },
    { value: "GREEN", label: "🟢 Verde (Seguro)", color: "text-[var(--color-foreground)]" },
    { value: "YELLOW", label: "🟡 Amarelo (Atenção)", color: "text-[var(--color-foreground)]" },
    { value: "RED", label: "🔴 Vermelho (Evitar)", color: "text-[var(--color-foreground)]" },
  ];

  const scoreOptions = [
    { value: "", label: "Qualquer score" },
    { value: "80", label: "≥ 80 (Excelente)" },
    { value: "50", label: "≥ 50 (Regular)" },
    { value: "0", label: "Todos" },
  ];

  return (
    <form onSubmit={handleSearch} className="space-y-4">
      {/* Main Search */}
      <div className="flex gap-2">
        <div className="relative flex-1">
          <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--color-muted)]" />
          <input
            type="search"
            placeholder="Buscar restaurante ou item..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className={`
              w-full pl-12 pr-4 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-lg
              text-[var(--color-foreground)] placeholder:text-[var(--color-muted)]
              focus:outline-none focus:ring-1 focus:ring-[var(--color-foreground)] focus:border-[var(--color-foreground)]
              transition-all
              ${isCompact ? "py-2.5 text-sm" : "py-3.5 text-base"}
            `}
            aria-label="Buscar restaurante ou item"
          />
        </div>

        <button
          type="button"
          onClick={() => setShowFilters(!showFilters)}
          className={`
            flex items-center gap-2 px-4 border border-[var(--color-border)] rounded-lg
            bg-[var(--color-surface)] text-[var(--color-muted)] hover:text-[var(--color-foreground)]
            transition-colors
            ${showFilters ? "ring-1 ring-[var(--color-foreground)] border-[var(--color-foreground)]" : ""}
            ${isCompact ? "py-2.5" : "py-3.5"}
          `}
          aria-expanded={showFilters}
          aria-controls="filter-panel"
        >
          <FilterIcon className="w-5 h-5" />
          <span className="hidden sm:inline text-sm font-medium">Filtros</span>
        </button>

        <Button type="submit" variant="primary" size={isCompact ? "md" : "lg"}>
          <span className="hidden sm:inline">Buscar</span>
          <SearchIcon className="sm:hidden w-5 h-5" />
        </Button>
      </div>

      {/* Filter Panel */}
      {showFilters && (
        <div
          id="filter-panel"
          className="p-4 bg-[var(--color-surface)] rounded-lg border border-[var(--color-border)] animate-fade-in"
        >
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="level"
                className="block text-sm font-medium text-[var(--color-neutral-700)] mb-2"
              >
                Nível de segurança
              </label>
              <select
                id="level"
                value={level}
                onChange={(e) => setLevel(e.target.value)}
                className="w-full px-4 py-2.5 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-[var(--color-foreground)]"
              >
                {levelOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="minScore"
                className="block text-sm font-medium text-[var(--color-neutral-700)] mb-2"
              >
                Score mínimo
              </label>
              <select
                id="minScore"
                value={minScore}
                onChange={(e) => setMinScore(e.target.value)}
                className="w-full px-4 py-2.5 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-[var(--color-foreground)]"
              >
                {scoreOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {(level || minScore) && (
            <div className="mt-4 flex items-center gap-2">
              <span className="text-xs text-[var(--color-muted)]">Filtros ativos:</span>
              {level && (
                <span className="inline-flex items-center px-2 py-1 text-xs font-medium bg-[var(--color-neutral-100)] text-[var(--color-foreground)] rounded-full">
                  {levelOptions.find((o) => o.value === level)?.label}
                </span>
              )}
              {minScore && (
                <span className="inline-flex items-center px-2 py-1 text-xs font-medium bg-[var(--color-neutral-100)] text-[var(--color-foreground)] rounded-full">
                  Score ≥ {minScore}
                </span>
              )}
              <button
                type="button"
                onClick={() => {
                  setLevel("");
                  setMinScore("");
                }}
                className="text-xs text-[var(--color-muted)] hover:text-[var(--color-foreground)]"
              >
                Limpar
              </button>
            </div>
          )}
        </div>
      )}
    </form>
  );
}
