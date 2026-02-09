import { callLLM } from "./client";
import { SCORER_SYSTEM_PROMPT, buildScorerUserPrompt } from "./prompts";
import { heuristicScore } from "@/lib/safety/rules";
import type { SafetyLevel } from "@/lib/safety/rules";
import { z } from "zod";

const LlmOutputSchema = z.object({
  restaurant: z.object({
    score: z.number().min(0).max(100),
    level: z.enum(["GREEN", "YELLOW", "RED"]),
    reasons: z.array(z.string()),
    evidence: z.object({
      risky_items: z.array(z.object({ name: z.string(), why: z.string() })).optional(),
      review_snippets: z.array(z.object({ text: z.string(), why: z.string() })).optional(),
      hidden_gluten_flags: z.array(z.string()).optional(),
      cross_contamination_flags: z.array(z.string()).optional(),
    }).optional(),
  }),
  items: z.array(
    z.object({
      externalId: z.string(),
      score: z.number().min(0).max(100),
      level: z.enum(["GREEN", "YELLOW", "RED"]),
      reasons: z.array(z.string()),
    })
  ).optional(),
});

export type ScorerResult = {
  restaurant: {
    score: number;
    level: SafetyLevel;
    reasons: string[];
    evidence: {
      risky_items?: { name: string; why: string }[];
      review_snippets?: { text: string; why: string }[];
      hidden_gluten_flags?: string[];
      cross_contamination_flags?: string[];
    };
  };
  items: {
    externalId: string;
    score: number;
    level: SafetyLevel;
    reasons: string[];
  }[];
};

function extractJson(text: string): string {
  const match = text.match(/\{[\s\S]*\}/);
  return match ? match[0] : text;
}

export async function scoreWithLLM(params: {
  merchantName: string;
  merchantCuisine?: string;
  items: { id: string; name: string; description?: string }[];
  reviews: { comment: string }[];
}): Promise<ScorerResult | null> {
  try {
    const content = await callLLM([
      { role: "system", content: SCORER_SYSTEM_PROMPT },
      { role: "user", content: buildScorerUserPrompt(params) },
    ]);

    const jsonStr = extractJson(content);
    const parsed = JSON.parse(jsonStr);
    const validated = LlmOutputSchema.parse(parsed);

    return {
      restaurant: {
        score: validated.restaurant.score,
        level: validated.restaurant.level,
        reasons: validated.restaurant.reasons,
        evidence: validated.restaurant.evidence ?? {},
      },
      items: validated.items ?? [],
    };
  } catch (e) {
    console.warn("LLM scoring failed:", e);
    return null;
  }
}

export function scoreWithHeuristic(params: {
  items: { name: string; description?: string | null }[];
  reviews: { comment: string }[];
}): { score: number; level: SafetyLevel; reasons: string[] } {
  return heuristicScore(params);
}
