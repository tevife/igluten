"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

interface ReportFormProps {
  restaurantId: string;
  itemId?: string;
}

export function ReportForm({ restaurantId, itemId }: ReportFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState({
    type: "QUESTION" as "REACTION" | "SAFE" | "QUESTION" | "OTHER",
    severity: "MEDIUM" as "LOW" | "MEDIUM" | "HIGH" | "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/reports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          restaurantId,
          itemId: itemId || null,
          type: form.type,
          severity: form.severity || null,
          message: form.message,
        }),
      });
      if (res.ok) {
        setSuccess(true);
        setForm({ type: "QUESTION", severity: "MEDIUM", message: "" });
        router.refresh();
      } else {
        alert("Erro ao enviar. Tente novamente.");
      }
    } catch {
      alert("Erro ao enviar. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-4 text-[var(--color-foreground)]">
        Obrigado! Sua experiência foi registrada e ajuda outros celíacos.
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-[var(--color-foreground)]">Tipo</label>
        <select
          value={form.type}
          onChange={(e) =>
            setForm((f) => ({ ...f, type: e.target.value as typeof form.type }))
          }
          className="mt-1 w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2 text-sm"
        >
          <option value="REACTION">Reação / passei mal</option>
          <option value="SAFE">Foi seguro</option>
          <option value="QUESTION">Dúvida</option>
          <option value="OTHER">Outro</option>
        </select>
      </div>
      {form.type === "REACTION" && (
        <div>
          <label className="block text-sm font-medium text-[var(--color-foreground)]">
            Severidade
          </label>
          <select
            value={form.severity}
            onChange={(e) =>
              setForm((f) => ({
                ...f,
                severity: e.target.value as typeof form.severity,
              }))
            }
            className="mt-1 w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2 text-sm"
          >
            <option value="LOW">Leve</option>
            <option value="MEDIUM">Moderada</option>
            <option value="HIGH">Grave</option>
          </select>
        </div>
      )}
      <div>
        <label className="block text-sm font-medium text-[var(--color-foreground)]">
          Sua experiência (obrigatório)
        </label>
        <textarea
          required
          rows={4}
          value={form.message}
          onChange={(e) =>
            setForm((f) => ({ ...f, message: e.target.value }))
          }
          placeholder="Descreva o que aconteceu..."
          className="mt-1 w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2 text-sm"
        />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="rounded-lg bg-[var(--color-foreground)] px-4 py-2 text-sm font-medium text-[var(--color-background)] hover:bg-black disabled:opacity-50"
      >
        {loading ? "Enviando..." : "Enviar"}
      </button>
    </form>
  );
}
