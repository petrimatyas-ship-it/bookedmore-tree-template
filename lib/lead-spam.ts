/**
 * The quote form gets pitched too: "is your business name trademarked yet, I
 * can email a report" with a link (23 December 2026, on tgpaint.com, which
 * sends its leads to the painter). A pitch is not a lead. It is kept and sent
 * to the owner inbox marked as spam, never to the business, and never dropped:
 * a real request that trips this is still in the inbox.
 */

const PITCH: [string, RegExp][] = [
  ["trademark", /\btrademark/i],
  ["seo", /\bseo\b/i],
  ["backlinks", /\bbacklinks?\b/i],
  ["first page of google", /\bfirst page of google\b/i],
  ["ranking", /\brank(ing|s)? (higher|on google|#1|number one)\b/i],
  ["web or logo design", /\b(web|website|logo|graphic) ?(design|redesign|development)\b/i],
  ["lead generation", /\blead generation\b/i],
  ["app development", /\bapp development\b/i],
  ["guest post", /\bguest post/i],
  ["digital marketing", /\bdigital marketing\b/i],
  ["offers a report", /\b(i can|we can) (email|send) (you )?(a |the )?(report|proposal|quote|audit)\b/i],
  ["free audit", /\bfree (audit|report|consultation)\b/i],
  ["conflicting marks", /\bconflicting marks?\b/i],
  ["unsubscribe", /\b(unsubscribe|opt[- ]out|reply stop)\b/i],
  ["business loan", /\bbusiness (loan|funding|financing)\b/i],
  ["check it out at", /\bcheck it out yourself at\b/i],
  // 24 December 2026, the day after: "I am a professional customer review writer"
  ["review writer", /\breviews? (writer|writing|service|package)s?\b/i],
  ["sells reviews", /\b(my|our|positive|5[- ]star|five[- ]star) reviews\b/i],
  ["apologies for the interruption", /\b(apologies|sorry) for (the|this) interruption\b/i],
  ["our services", /\bour (premium |professional )?services\b/i],
  ["stand out from the competition", /\bstand out from (the|your) competition\b/i],
  ["impact on your business", /\bimpact on your business\b/i],
  ["lifetime guarantee", /\blifetime guarantee\b/i],
  ["years of experience", /\byears of experience\b/i],
  ["major platforms", /\bmajor platforms\b/i],
  ["grow your business", /\b(grow|boost|scale) your (business|brand|sales)\b/i],
];
const LINK = /\bhttps?:\/\/|\bwww\.|\b[a-z0-9][a-z0-9-]*\.(com|net|org|io|co|ai|us|biz|info)\b/i;

/** Why a submission reads as a pitch, or null for a request from a customer. */
export function leadSpam(lead: { name?: string; notes?: string; service?: string; address?: string; email?: string }): string | null {
  const text = `${lead.name ?? ""}\n${lead.service ?? ""}\n${lead.notes ?? ""}`;
  const hits = PITCH.filter(([, re]) => re.test(text)).map(([name]) => name);
  const link = LINK.test(`${lead.notes ?? ""}\n${lead.service ?? ""}`);
  if (hits.length >= 2) return `pitch words: ${hits.join(", ")}`;
  if (hits.length === 1 && link) return `pitch word and a link: ${hits[0]}`;
  if (hits.length === 1 && !lead.address && !lead.service && !lead.email) return `pitch word, no address, service or email: ${hits[0]}`;
  return null;
}
