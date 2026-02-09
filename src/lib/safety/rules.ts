import {
  glutenStrong,
  glutenHidden,
  crossContaminationHints,
  positiveCeliacSignals,
  negativeCeliacSignals,
} from "./glutenDictionary";

function matchAny(text: string, terms: string[]): boolean {
  const lower = text.toLowerCase();
  return terms.some((t) => lower.includes(t));
}

function countMatches(text: string, terms: string[]): number {
  const lower = text.toLowerCase();
  return terms.filter((t) => lower.includes(t)).length;
}

export function detectGlutenInText(text: string): {
  hasStrong: boolean;
  hasHidden: boolean;
  hasCrossContamination: boolean;
  strongCount: number;
  hiddenCount: number;
} {
  const lower = text.toLowerCase();
  return {
    hasStrong: matchAny(lower, glutenStrong),
    hasHidden: matchAny(lower, glutenHidden),
    hasCrossContamination: matchAny(lower, crossContaminationHints),
    strongCount: countMatches(lower, glutenStrong),
    hiddenCount: countMatches(lower, glutenHidden),
  };
}

export function analyzeReviews(reviews: { comment: string }[]): {
  positiveCount: number;
  negativeCount: number;
  total: number;
} {
  let positive = 0;
  let negative = 0;
  for (const r of reviews) {
    if (matchAny(r.comment, positiveCeliacSignals)) positive++;
    if (matchAny(r.comment, negativeCeliacSignals)) negative++;
  }
  return { positiveCount: positive, negativeCount: negative, total: reviews.length };
}

export type SafetyLevel = "GREEN" | "YELLOW" | "RED";

export function heuristicScore(params: {
  items: { name: string; description?: string | null }[];
  reviews: { comment: string }[];
}): { score: number; level: SafetyLevel; reasons: string[] } {
  const reasons: string[] = [];
  let score = 70;

  for (const item of params.items) {
    const text = `${item.name} ${item.description ?? ""}`;
    const det = detectGlutenInText(text);
    if (det.hasStrong) {
      score -= 25;
      reasons.push(`Item "${item.name}" contém ingrediente com glúten`);
    }
    if (det.hasHidden) {
      score -= 15;
      reasons.push(`Item "${item.name}" pode conter glúten oculto`);
    }
    if (det.hasCrossContamination) {
      score -= 10;
      reasons.push(`Risco de contaminação cruzada em "${item.name}"`);
    }
  }

  const rev = analyzeReviews(params.reviews);
  if (rev.negativeCount > 0) {
    score -= rev.negativeCount * 8;
    reasons.push(`${rev.negativeCount} review(s) mencionando reação/contaminação`);
  }
  if (rev.positiveCount > 0) {
    score += Math.min(rev.positiveCount * 5, 15);
    reasons.push(`${rev.positiveCount} review(s) positivas de celíacos`);
  }

  score = Math.max(0, Math.min(100, score));

  let level: SafetyLevel = "YELLOW";
  if (score >= 80 && reasons.filter((r) => r.includes("contém") || r.includes("glúten oculto")).length === 0) {
    level = "GREEN";
  } else if (score < 50 || reasons.some((r) => r.includes("reação"))) {
    level = "RED";
  }

  return { score, level, reasons };
}
