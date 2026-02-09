import Link from "next/link";
import { ReportForm } from "@/components/ReportForm";

interface ReportNewPageProps {
  searchParams: Promise<{ restaurantId?: string; itemId?: string }>;
}

export default async function ReportNewPage({ searchParams }: ReportNewPageProps) {
  const params = await searchParams;
  const restaurantId = params.restaurantId ?? "";
  const itemId = params.itemId;

  if (!restaurantId) {
    return (
      <div className="space-y-4">
        <Link href="/app" className="text-sm text-[var(--color-muted)] hover:text-[var(--color-foreground)]">
          ← Voltar
        </Link>
        <p className="text-[var(--color-muted)]">
          Selecione um restaurante para reportar uma experiência.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <Link href="/app" className="text-sm text-[var(--color-muted)] hover:text-[var(--color-foreground)]">
          ← Voltar
        </Link>
      </div>
      <h1 className="text-xl font-semibold text-[var(--color-foreground)]">
        Reportar experiência
      </h1>
      <ReportForm restaurantId={restaurantId} itemId={itemId} />
    </div>
  );
}
