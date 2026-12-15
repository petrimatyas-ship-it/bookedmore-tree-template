import { takenCallSlots } from "@/lib/db";
import { callSlots } from "@/lib/calls";
import { bookPage } from "@/lib/offer";

/** demo.morebookednow.com/book: booking a call from morebookednow.com (lib/offer.ts bookPage). */

export const dynamic = "force-dynamic";

export async function GET() {
  const slots = callSlots();
  const taken = await takenCallSlots(slots).catch(() => new Set<string>());
  return new Response(bookPage({ slots, taken }), {
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" }
  });
}
