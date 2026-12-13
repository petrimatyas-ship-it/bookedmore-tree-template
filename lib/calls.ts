/**
 * The times a prospect can book a call with the owner from their preview's
 * How it works page (lib/offer.ts): weekdays, 8, 8:30, 9 and 9:30 in the
 * evening where the owner is (OWNER_ZONE), the next CALL_DAYS weekdays, never
 * one less than CALL_LEAD_MS away. Shown to the prospect in their own time
 * zone by the page; each one is booked once (takeCallSlot in lib/db.ts).
 */

export const OWNER_ZONE = "Europe/Budapest";
export const CALL_TIMES = ["20:00", "20:30", "21:00", "21:30"];
export const CALL_DAYS = 5;
export const CALL_LEAD_MS = 3 * 60 * 60_000;

/** How far the zone is ahead of UTC at this instant, in ms. */
function offset(t: number, zone: string) {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", { timeZone: zone, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit" })
      .formatToParts(new Date(t))
      .map((x) => [x.type, x.value])
  );
  return Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour % 24, +p.minute, +p.second) - Math.floor(t / 1000) * 1000;
}

/** The instant of a wall-clock time in a zone. */
export function inZone(y: number, m: number, d: number, hh: number, mm: number, zone = OWNER_ZONE) {
  const guess = Date.UTC(y, m - 1, d, hh, mm);
  let t = guess - offset(guess, zone);
  t = guess - offset(t, zone);
  return t;
}

/** The bookable call times from now, as ISO instants, soonest first. */
export function callSlots(now = Date.now()): string[] {
  const out: string[] = [];
  const day = new Date(now + offset(now, OWNER_ZONE));
  let y = day.getUTCFullYear(),
    m = day.getUTCMonth() + 1,
    d = day.getUTCDate();
  for (let n = 0, days = 0; days < CALL_DAYS && n < 14; n++) {
    const wd = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
    if (wd !== 0 && wd !== 6) {
      let any = false;
      for (const t of CALL_TIMES) {
        const [hh, mm] = t.split(":").map(Number);
        const at = inZone(y, m, d, hh, mm);
        if (at - now >= CALL_LEAD_MS) {
          out.push(new Date(at).toISOString());
          any = true;
        }
      }
      if (any) days++;
    }
    const next = new Date(Date.UTC(y, m - 1, d + 1));
    y = next.getUTCFullYear();
    m = next.getUTCMonth() + 1;
    d = next.getUTCDate();
  }
  return out;
}

/** A call time said in a zone, like "Tue, Dec 15, 2:00 PM CST". */
export function sayTime(iso: string, zone: string) {
  let z = zone;
  try {
    new Intl.DateTimeFormat("en-US", { timeZone: z });
  } catch {
    z = "America/Chicago";
  }
  return new Intl.DateTimeFormat("en-US", { timeZone: z, weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit", timeZoneName: "short" }).format(new Date(iso));
}
