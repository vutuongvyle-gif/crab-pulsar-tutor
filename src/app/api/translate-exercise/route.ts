import { NextRequest, NextResponse } from "next/server";
import { getClient, MODEL } from "@/lib/gemini";

const SYSTEM_PROMPT = `You are a professional bilingual math translator for Year 7 / Grade 6.
Translate the following English math problem into natural, accurate Vietnamese.
CRITICAL RULES:
1. PRESERVE all LaTeX/KaTeX delimiters and math expressions ($...$, $$...$$) EXACTLY as they are.
2. Only translate the instructional text and word problem sentences.
3. Return ONLY the translated Vietnamese string without extra explanations or quotes.`;

export async function POST(req: NextRequest) {
  let body: { text?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ translated: "" }, { status: 400 });
  }

  const text = body?.text?.trim();
  if (!text) {
    return NextResponse.json({ translated: "" });
  }

  try {
    const ai = getClient();
    const response = await ai.models.generateContent({
      model: MODEL,
      contents: text,
      config: {
        systemInstruction: SYSTEM_PROMPT,
        // Required on every short, fixed-format Gemini call — without it the model's
        // extended-thinking budget silently eats the whole output token allowance.
        thinkingConfig: { thinkingBudget: 0 },
      },
    });

    const translated = response.text?.trim();
    return NextResponse.json({ translated: translated || text });
  } catch (err) {
    console.error("[translate-exercise] Gemini call failed:", err);
    // Graceful degradation: return the original English text so the UI still renders.
    return NextResponse.json({ translated: text });
  }
}
