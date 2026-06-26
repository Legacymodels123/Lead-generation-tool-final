export interface SearchResult {
  title: string;
  url: string;
  snippet: string;
}

export interface SearchProvider {
  name: string;
  search(query: string, limit?: number): Promise<SearchResult[]>;
}

export function createSearchProvider(): SearchProvider {
  const provider = process.env.SEARCH_PROVIDER ?? "brave";
  const apiKey = process.env.SEARCH_API_KEY;

  if (!apiKey) return new MockSearchProvider();

  switch (provider) {
    case "brave":
      return new BraveSearchProvider(apiKey);
    case "tavily":
      return new TavilySearchProvider(apiKey);
    case "serpapi":
      return new SerpApiProvider(apiKey);
    default:
      return new MockSearchProvider();
  }
}

class MockSearchProvider implements SearchProvider {
  name = "mock";

  async search(query: string, limit = 5): Promise<SearchResult[]> {
    const slug = query.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 30);
    return Array.from({ length: Math.min(limit, 3) }, (_, i) => ({
      title: `Mock result ${i + 1} for: ${query.slice(0, 50)}`,
      url: `https://example.com/${slug}/${i + 1}`,
      snippet: `This is a mock search result. Configure SEARCH_API_KEY for real results. Query: ${query}`,
    }));
  }
}

class BraveSearchProvider implements SearchProvider {
  name = "brave";
  constructor(private apiKey: string) {}

  async search(query: string, limit = 5): Promise<SearchResult[]> {
    const res = await fetch(
      `https://api.search.brave.com/res/v1/web/search?q=${encodeURIComponent(query)}&count=${limit}`,
      { headers: { "X-Subscription-Token": this.apiKey } }
    );
    if (!res.ok) throw new Error(`Brave search error: ${res.statusText}`);
    const data = await res.json();
    return (data.web?.results ?? []).map((r: { title: string; url: string; description: string }) => ({
      title: r.title,
      url: r.url,
      snippet: r.description,
    }));
  }
}

class TavilySearchProvider implements SearchProvider {
  name = "tavily";
  constructor(private apiKey: string) {}

  async search(query: string, limit = 5): Promise<SearchResult[]> {
    const res = await fetch("https://api.tavily.com/search", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ api_key: this.apiKey, query, max_results: limit }),
    });
    if (!res.ok) throw new Error(`Tavily search error: ${res.statusText}`);
    const data = await res.json();
    return (data.results ?? []).map((r: { title: string; url: string; content: string }) => ({
      title: r.title,
      url: r.url,
      snippet: r.content,
    }));
  }
}

class SerpApiProvider implements SearchProvider {
  name = "serpapi";
  constructor(private apiKey: string) {}

  async search(query: string, limit = 5): Promise<SearchResult[]> {
    const res = await fetch(
      `https://serpapi.com/search.json?q=${encodeURIComponent(query)}&num=${limit}&api_key=${this.apiKey}`
    );
    if (!res.ok) throw new Error(`SerpAPI error: ${res.statusText}`);
    const data = await res.json();
    return (data.organic_results ?? []).map(
      (r: { title: string; link: string; snippet: string }) => ({
        title: r.title,
        url: r.link,
        snippet: r.snippet,
      })
    );
  }
}
