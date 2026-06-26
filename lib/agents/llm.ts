export interface LLMMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

export interface LLMResponse {
  content: string;
  model: string;
  usage?: { promptTokens: number; completionTokens: number };
}

export interface LLMProvider {
  name: string;
  complete(messages: LLMMessage[]): Promise<LLMResponse>;
}

export function createLLMProvider(): LLMProvider {
  if (process.env.OPENAI_API_KEY) {
    return new OpenAIProvider();
  }
  if (process.env.ANTHROPIC_API_KEY) {
    return new AnthropicProvider();
  }
  return new MockLLMProvider();
}

class OpenAIProvider implements LLMProvider {
  name = "openai";

  async complete(messages: LLMMessage[]): Promise<LLMResponse> {
    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages,
        temperature: 0.2,
      }),
    });
    if (!res.ok) throw new Error(`OpenAI error: ${res.statusText}`);
    const data = await res.json();
    return {
      content: data.choices[0].message.content,
      model: data.model,
      usage: {
        promptTokens: data.usage?.prompt_tokens ?? 0,
        completionTokens: data.usage?.completion_tokens ?? 0,
      },
    };
  }
}

class AnthropicProvider implements LLMProvider {
  name = "anthropic";

  async complete(messages: LLMMessage[]): Promise<LLMResponse> {
    const system = messages.find((m) => m.role === "system")?.content ?? "";
    const userMessages = messages.filter((m) => m.role !== "system");

    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "x-api-key": process.env.ANTHROPIC_API_KEY!,
        "anthropic-version": "2023-06-01",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "claude-3-5-haiku-20241022",
        max_tokens: 2048,
        system,
        messages: userMessages.map((m) => ({
          role: m.role === "assistant" ? "assistant" : "user",
          content: m.content,
        })),
      }),
    });
    if (!res.ok) throw new Error(`Anthropic error: ${res.statusText}`);
    const data = await res.json();
    return {
      content: data.content[0].text,
      model: data.model,
      usage: {
        promptTokens: data.usage?.input_tokens ?? 0,
        completionTokens: data.usage?.output_tokens ?? 0,
      },
    };
  }
}

class MockLLMProvider implements LLMProvider {
  name = "mock";

  async complete(messages: LLMMessage[]): Promise<LLMResponse> {
    const lastUser = [...messages].reverse().find((m) => m.role === "user");
    return {
      content: JSON.stringify({
        summary: `Mock analysis for: ${lastUser?.content?.slice(0, 100) ?? "query"}`,
        confidence: "Medium",
        suggestions: [],
      }),
      model: "mock",
    };
  }
}
