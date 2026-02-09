import { env } from "@/lib/env";

const OPENAI_API_URL = "https://api.openai.com/v1/chat/completions";
const GOOGLE_API_URL = "https://generativelanguage.googleapis.com/v1beta/models";

export async function callLLM(
  messages: { role: "system" | "user"; content: string }[]
): Promise<string> {
  const provider = env.LLM_PROVIDER;
  const apiKey = provider === "openai" ? env.OPENAI_API_KEY : env.GOOGLE_API_KEY;

  if (!apiKey || apiKey.length < 10) {
    throw new Error("LLM_API_KEY_NOT_CONFIGURED");
  }

  if (provider === "openai") {
    const res = await fetch(OPENAI_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: env.LLM_MODEL,
        messages,
        temperature: 0.2,
      }),
    });

    if (!res.ok) {
      throw new Error(`OpenAI API error: ${res.status}`);
    }

    const data = (await res.json()) as { choices?: { message?: { content?: string } }[] };
    return data.choices?.[0]?.message?.content ?? "";
  }

  if (provider === "google") {
    const model = env.LLM_MODEL.includes("gemini") ? env.LLM_MODEL : "gemini-1.5-flash";
    const res = await fetch(
      `${GOOGLE_API_URL}/${model}:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: messages.map((m) => ({
            role: m.role === "system" ? "user" : m.role,
            parts: [{ text: m.role === "system" ? `[System] ${m.content}` : m.content }],
          })),
          generationConfig: { temperature: 0.2 },
        }),
      }
    );

    if (!res.ok) {
      throw new Error(`Google API error: ${res.status}`);
    }

    const data = (await res.json()) as {
      candidates?: { content?: { parts?: { text?: string }[] } }[];
    };
    return data.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
  }

  throw new Error("Unknown LLM provider");
}
