/**
 * One call to OpenAI's chat completions, with a fallback when the account
 * cannot use the configured model. OpenAI answers 404 `model_not_found` (or
 * 403 for a model the project is not allowed to use) when a model is missing
 * from the key's project, retired, or misspelled in OPENAI_MODEL; every chat
 * on every demo site then went dark at once. So the call walks a short list of
 * models and keeps the first one that answers for the rest of the instance's
 * life. Any other failure (no credit, rate limit, bad request) is returned as
 * is, since another model would not fix it.
 */

export type ChatMessage = { role: string; content: unknown };

const FALLBACKS = ["gpt-5", "gpt-5-mini", "gpt-4.1-mini", "gpt-4o-mini"];

let working: string | null = null;

function models(): string[] {
  const list = [working, process.env.OPENAI_MODEL?.trim(), ...FALLBACKS].filter((m): m is string => Boolean(m));
  return [...new Set(list)];
}

/** Reasoning models reject a custom temperature and count hidden tokens in max_completion_tokens. */
function body(model: string, messages: ChatMessage[], o: { temperature: number; maxTokens: number; reasoningTokens: number }) {
  return /^(gpt-5|o\d)/.test(model)
    ? { model, messages, reasoning_effort: "low", max_completion_tokens: o.reasoningTokens }
    : { model, messages, temperature: o.temperature, max_tokens: o.maxTokens };
}

async function missingModel(r: Response): Promise<boolean> {
  if (r.status !== 404 && r.status !== 403) return false;
  const text = await r.clone().text().catch(() => "");
  return /model_not_found|does not exist|do not have access to (the )?model/i.test(text);
}

export async function openaiChat(
  apiKey: string,
  messages: ChatMessage[],
  o: { temperature: number; maxTokens: number; reasoningTokens: number }
): Promise<{ response: Response; model: string; tried: string[] }> {
  const tried: string[] = [];
  let last: Response | null = null;
  for (const model of models()) {
    tried.push(model);
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify(body(model, messages, o))
    });
    if (await missingModel(response)) {
      console.error("OpenAI model unavailable, trying the next one", model);
      if (working === model) working = null;
      last = response;
      continue;
    }
    if (response.ok) working = model;
    return { response, model, tried };
  }
  return { response: last as Response, model: tried[tried.length - 1], tried };
}
