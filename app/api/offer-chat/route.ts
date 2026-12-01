import { NextResponse } from "next/server";
import { getSite, SLUG_RE } from "@/lib/db";
import { INCLUDED, PRICE, SETUP_FEE, WAS_PRICE, liveHost } from "@/lib/offer";

/**
 * The offer page's questions box (/<slug>/live, lib/offer.ts): answers a prospect's
 * questions about going live, from the offer's own facts only. Anything it does not
 * know goes to "Send me a message", the form that emails the owner. Same OpenAI key
 * and model as the sites' own chat (app/api/chat).
 */

const MODEL = process.env.OPENAI_MODEL || "gpt-5";

type Msg = { role: "user" | "assistant"; content: string };

const plain = (v: unknown) =>
  String(v ?? "").replace(/&amp;/g, "&").replace(/&#39;|&apos;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">");

function prompt(business: string, host: string): string {
  return `You answer questions on MoreBookedNow's offer page, for the owner of ${business}, a local service business. MoreBookedNow built them a preview website and offers to put it live. The person asking is the business owner, not their customer.

The facts, and the only things you may say about the offer:
- Price: ${PRICE} a month, down from the usual ${WAS_PRICE}, and the usual ${SETUP_FEE} setup fee is waived for them: $0 setup. No contract, cancel anytime. Paid by card through Stripe when they tap "Start now" on this page.
- What they get: ${INCLUDED.map((x) => `${x[0]} ${x[1]}`).join(" ")}
- Timing: the site goes live within 48 hours of paying${host ? `, first at ${host}` : ""}, then on their own domain.
- Domain: if they already have one, they invite us to it with one quick step at their domain company (GoDaddy, Namecheap, Squarespace, Wix and others); we never need their password. The page after payment shows them the exact step. If they have none, we get one for them.
- Changes: they tell us what to change (by email or text) and we do it; changes and fixes are included.
- Refund: not happy in the first 30 days, full refund, no questions asked.
- Buying it outright: possible. Through the "Want to own it instead?" link at the bottom of this page they can name what it is worth to them; buying it out means the site is theirs, and hosting and later changes are not included. Mati replies by email.
- After paying: a short page asks whether they have a domain and where, what they would like changed, and a phone number for texts.
- Who: MoreBookedNow, run by Mati, based in Europe, working with US businesses by email and text. There are no phone calls; for anything personal they can write with "Send me a message" below the chat.

How to answer:
- Short and plain: one to three sentences, US English, friendly, no sales hype, no exclamation marks.
- Never invent anything: no other prices, plans, discounts, features, guarantees or dates. If the answer is not in the facts, say you are not sure and suggest "Send me a message" below, where Mati answers by email.
- Do not promise ranking positions or a number of customers.
- Only talk about this offer and their site. If asked something unrelated, steer back briefly.`;
}

export async function POST(request: Request) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return NextResponse.json({ error: "Not available." }, { status: 503 });

  let body: { slug?: unknown; messages?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const slug = String(body.slug ?? "").toLowerCase();
  const site = SLUG_RE.test(slug) ? await getSite(slug) : null;
  if (!site) return NextResponse.json({ error: "Not found." }, { status: 404 });

  const messages: Msg[] = (Array.isArray(body.messages) ? body.messages : [])
    .slice(-12)
    .map((m) => m as { role?: unknown; content?: unknown })
    .filter((m) => (m.role === "user" || m.role === "assistant") && typeof m.content === "string" && m.content.trim())
    .map((m) => ({ role: m.role as Msg["role"], content: String(m.content).slice(0, 600) }));
  if (!messages.length || messages[messages.length - 1].role !== "user") return NextResponse.json({ error: "No question." }, { status: 400 });

  const reasoning = /^(gpt-5|o\d)/.test(MODEL);
  const system = { role: "system", content: prompt(plain(site.data.name) || slug, liveHost(slug)) };
  try {
    const r = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify(
        reasoning
          ? { model: MODEL, messages: [system, ...messages], reasoning_effort: "low", max_completion_tokens: 700 }
          : { model: MODEL, messages: [system, ...messages], temperature: 0.3, max_tokens: 300 }
      )
    });
    if (!r.ok) {
      console.error("[offer-chat] OpenAI", r.status, (await r.text().catch(() => "")).slice(0, 200));
      return NextResponse.json({ error: "Not available." }, { status: 502 });
    }
    const data = (await r.json()) as { choices?: { message?: { content?: string } }[] };
    const reply = String(data.choices?.[0]?.message?.content ?? "").trim();
    if (!reply) return NextResponse.json({ error: "Not available." }, { status: 502 });
    return NextResponse.json({ reply });
  } catch (err) {
    console.error("[offer-chat] failed", err);
    return NextResponse.json({ error: "Not available." }, { status: 502 });
  }
}
