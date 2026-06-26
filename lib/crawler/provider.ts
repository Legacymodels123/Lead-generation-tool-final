export interface CrawlResult {
  url: string;
  title: string;
  text: string;
  links: string[];
}

export interface Crawler {
  name: string;
  crawl(url: string): Promise<CrawlResult>;
}

export function createCrawler(): Crawler {
  if (process.env.FIRECRAWL_API_KEY) {
    return new FirecrawlCrawler(process.env.FIRECRAWL_API_KEY);
  }
  return new BasicCrawler();
}

class BasicCrawler implements Crawler {
  name = "basic";

  async crawl(url: string): Promise<CrawlResult> {
    try {
      const res = await fetch(url, {
        headers: { "User-Agent": "LegacyLeadIntelligence/1.0" },
        signal: AbortSignal.timeout(10000),
      });
      const html = await res.text();
      const text = html
        .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, "")
        .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, "")
        .replace(/<[^>]+>/g, " ")
        .replace(/\s+/g, " ")
        .trim();
      const titleMatch = html.match(/<title[^>]*>([^<]*)<\/title>/i);
      const links = [...html.matchAll(/href="(https?:\/\/[^"]+)"/gi)].map((m) => m[1]);

      return {
        url,
        title: titleMatch?.[1]?.trim() ?? url,
        text: text.slice(0, 10000),
        links: [...new Set(links)].slice(0, 20),
      };
    } catch {
      return { url, title: url, text: "", links: [] };
    }
  }
}

class FirecrawlCrawler implements Crawler {
  name = "firecrawl";
  constructor(private apiKey: string) {}

  async crawl(url: string): Promise<CrawlResult> {
    const res = await fetch("https://api.firecrawl.dev/v1/scrape", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${this.apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ url, formats: ["markdown"] }),
    });
    if (!res.ok) throw new Error(`Firecrawl error: ${res.statusText}`);
    const data = await res.json();
    return {
      url,
      title: data.data?.metadata?.title ?? url,
      text: data.data?.markdown ?? "",
      links: data.data?.links ?? [],
    };
  }
}
