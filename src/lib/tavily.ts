const TAVILY_API_URL = "https://api.tavily.com/search";
const FETCH_TIMEOUT_MS = 4000;

export interface SearchSnippet {
  title: string;
  url: string;
  content: string;
}

export interface SearchResult {
  query: string;
  snippets: SearchSnippet[];
  source: "tavily" | "unavailable";
}

interface TavilyApiResult {
  title?: string;
  url?: string;
  content?: string;
}

/**
 * Best-effort grounding search via the Tavily Search API. Never throws: without a
 * `TAVILY_API_KEY`, or on any network/API failure, this returns an empty, "unavailable" result so
 * callers can fall back to Gemini's own knowledge rather than crash or block a reply.
 */
export async function searchWeb(query: string, maxResults = 3): Promise<SearchResult> {
  const apiKey = process.env.TAVILY_API_KEY;
  if (!apiKey || !query.trim()) {
    return { query, snippets: [], source: "unavailable" };
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

  try {
    const res = await fetch(TAVILY_API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        api_key: apiKey,
        query,
        search_depth: "basic",
        max_results: maxResults,
        include_answer: false,
      }),
      signal: controller.signal,
    });
    if (!res.ok) return { query, snippets: [], source: "unavailable" };

    const data = (await res.json()) as { results?: TavilyApiResult[] };
    const snippets: SearchSnippet[] = (data.results ?? [])
      .filter((r): r is Required<TavilyApiResult> => Boolean(r.title && r.url && r.content))
      .slice(0, maxResults)
      .map((r) => ({ title: r.title, url: r.url, content: r.content }));

    return { query, snippets, source: snippets.length > 0 ? "tavily" : "unavailable" };
  } catch {
    return { query, snippets: [], source: "unavailable" };
  } finally {
    clearTimeout(timeout);
  }
}

/**
 * Cheap heuristic for "is this worth grounding with a web search" — short greetings, pure
 * arithmetic, and requests to solve/finish a specific practice problem don't benefit from search
 * (and searching the latter could leak answers), while "what is/does/are ...", "why ...", "how
 * does ... work" style conceptual questions do.
 */
export function looksLikeFactualQuestion(message: string): boolean {
  const trimmed = message.trim().toLowerCase();
  if (trimmed.length < 8) return false;
  if (/question\s*\d|exercise\s*\d|page\s*\d|worksheet/.test(trimmed)) return false;
  return /^(what|why|who|when|where|which|how|is|are|does|do|can)\b/.test(trimmed) || trimmed.includes("?");
}
