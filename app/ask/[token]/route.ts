/**
 * demo.morebookednow.com/ask/<token>: a business's own page to ask its
 * customers for reviews. The page and everything it saves live in Replymint
 * (app/api/ask on the loopfinity2 Worker); this only passes it through, so the
 * link a business gets reads as ours. A route and not a rewrite, so that only
 * a real-looking token is ever sent on, nothing of the visitor's but the
 * Content-Type goes with it, and no answer is kept at the edge, errors included.
 */

export const dynamic = "force-dynamic";

const ORIGIN = (process.env.ASK_ORIGIN || "https://loopfinity2.petrimatyas.workers.dev").trim().replace(/\/+$/, "");
const TOKEN = /^[a-z0-9]{24,64}$/;
// what the page is sent with; its Content-Security-Policy carries the nonce its script needs
const PASSED = ["Content-Type", "Content-Security-Policy", "Cache-Control", "X-Robots-Tag", "Referrer-Policy"];
// for our own answers, and for one that comes without them (the Worker's error page)
const PRIVATE = { "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow", "Referrer-Policy": "no-referrer" };

type Context = { params: Promise<{ token: string }> };

/** The page's script reads `error` out of JSON; a person opening the link reads plain text. */
const problem = (request: Request, message: string, status: number) =>
  request.method === "POST"
    ? Response.json({ error: message }, { status, headers: PRIVATE })
    : new Response(message, { status, headers: { ...PRIVATE, "Content-Type": "text/plain; charset=utf-8" } });

async function pass(request: Request, { params }: Context) {
  const { token } = await params;
  if (!TOKEN.test(token)) return problem(request, "This page is not here any more.", 404);
  const post = request.method === "POST";
  try {
    const r = await fetch(`${ORIGIN}/api/ask/${token}`, {
      method: post ? "POST" : "GET",
      headers: post ? { "Content-Type": request.headers.get("content-type") ?? "application/json" } : {},
      body: post ? await request.arrayBuffer() : undefined,
      cache: "no-store",
      signal: AbortSignal.timeout(20_000)
    });
    const headers = new Headers(PRIVATE);
    for (const name of PASSED) {
      const value = r.headers.get(name);
      if (value) headers.set(name, value);
    }
    return new Response(r.body, { status: r.status, headers });
  } catch (e) {
    console.error("Review page not reached:", (e as Error)?.message);
    return problem(request, post ? "That did not save. Try again in a minute." : "This page did not load. Try again in a minute.", 502);
  }
}

export { pass as GET, pass as POST };
