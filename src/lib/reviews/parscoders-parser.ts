/**
 * Reads employer reviews out of a public Parscoders resume page.
 *
 * Pure (no network, no database) so it can be checked against a saved page.
 * It relies on the `data-*` hooks of the review cards, not on styling classes.
 */

export interface ParscodersReview {
  /** Parscoders' own id for the review; newer reviews have higher ids. */
  id: number;
  clientName: string;
  projectName: string;
  review: string;
  /** 1–5, converted from Parscoders' 0–10 score. */
  rating: number;
  /** Parscoders only shows "two months ago", so this is an estimate. */
  reviewedAt: Date;
}

export interface ParsedPage {
  /** Cards found, with or without a review. 0 means the page layout changed. */
  cards: number;
  reviews: ParscodersReview[];
}

const ENTITIES: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
  zwnj: "\u200c",
  laquo: "«",
  raquo: "»",
};

function codePoint(n: number): string {
  return n > 0 && n <= 0x10ffff ? String.fromCodePoint(n) : "";
}

/** HTML fragment → plain text, keeping line breaks. */
function toText(html: string): string {
  return html
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (whole, name: string) => {
      if (/^#x/i.test(name)) return codePoint(parseInt(name.slice(2), 16));
      if (name.startsWith("#")) return codePoint(Number(name.slice(1)));
      return ENTITIES[name.toLowerCase()] ?? whole;
    })
    .replace(/\r\n?/g, "\n")
    .replace(/[^\S\n]+/g, " ")
    .replace(/ ?\n ?/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function toLatinDigits(text: string): string {
  return text
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660));
}

const NUMBER_WORDS: Record<string, number> = {
  یک: 1, دو: 2, سه: 3, چهار: 4, پنج: 5, شش: 6, هفت: 7, هشت: 8, نه: 9, ده: 10,
  یازده: 11, دوازده: 12, سیزده: 13, چهارده: 14, پانزده: 15, شانزده: 16,
  هفده: 17, هجده: 18, نوزده: 19, بیست: 20, سی: 30, چهل: 40, پنجاه: 50,
};

const MINUTE = 60_000;
const DAY = 24 * 60 * MINUTE;
const UNITS: [RegExp, number][] = [
  [/دقیقه/, MINUTE],
  [/ساعت/, 60 * MINUTE],
  [/روز/, DAY],
  [/هفته/, 7 * DAY],
  [/ماه/, 30 * DAY],
  [/سال/, 365 * DAY],
];

/** "دو ماه پیش" / "۳ روز پیش" / "دیروز" → approximate date. */
export function parseRelativeDate(label: string, now: Date): Date {
  const text = toLatinDigits(label).replace(/\s+/g, " ").trim();
  if (/پریروز/.test(text)) return new Date(now.getTime() - 2 * DAY);
  if (/دیروز/.test(text)) return new Date(now.getTime() - DAY);
  const unit = UNITS.find(([re]) => re.test(text) && /پیش|قبل/.test(text));
  // "لحظاتی پیش", "امروز" or wording we don't know: treat as just written.
  if (!unit) return now;
  const digits = text.match(/\d+/);
  const amount = digits
    ? Number(digits[0])
    : text.split(" ").reduce((sum, word) => sum + (NUMBER_WORDS[word] ?? 0), 0);
  return new Date(now.getTime() - Math.max(1, amount) * unit[1]);
}

function field(card: string, hook: string): string {
  const m = card.match(new RegExp(`<([a-z0-9]+)\\b[^>]*\\s${hook}(?=[\\s>=])[^>]*>([\\s\\S]*?)</\\1>`, "i"));
  return m ? toText(m[2]) : "";
}

export function parseParscodersPage(html: string, now = new Date()): ParsedPage {
  // Only work done *as a contractor*; the page also lists projects the owner
  // ordered from others, whose reviews are not about them.
  const start = html.search(/data-profile-activity="coder"/);
  if (start === -1) return { cards: 0, reviews: [] };
  const end = html.indexOf('data-profile-activity="buyer"', start);
  const section = html.slice(start, end === -1 ? undefined : end);

  const cards = section
    .split(/<article\b/i)
    .slice(1)
    .filter((c) => /data-rating-id="\d+"/.test(c));

  const reviews: ParscodersReview[] = [];
  for (const card of cards) {
    const id = Number(card.match(/data-rating-id="(\d+)"/)![1]);
    const review = field(card, "data-card-comment");
    const clientName = field(card, "data-card-counterpart");
    const scoreText = card.match(/data-card-score[\s\S]*?<b>([^<]*)<\/b>/)?.[1] ?? "";
    const score = Number.parseFloat(toLatinDigits(scoreText).replace("٫", "."));
    // No comment (yet) or no score: nothing to show. Picked up on a later run
    // if the employer adds one.
    if (!review || !clientName || !Number.isFinite(score)) continue;

    reviews.push({
      id,
      clientName: clientName.slice(0, 80),
      projectName: field(card, "data-card-title").replace(/\s+/g, " ").slice(0, 200),
      review: review.slice(0, 3000),
      rating: Math.min(5, Math.max(1, Math.round(score / 2))),
      reviewedAt: parseRelativeDate(field(card, "data-card-date"), now),
    });
  }

  // Several cards share a label like "two months ago". Spacing them a second
  // apart, newest id first, keeps those in their true order.
  reviews.sort((a, b) => b.id - a.id);
  reviews.forEach((r, i) => (r.reviewedAt = new Date(r.reviewedAt.getTime() - i * 1000)));
  return { cards: cards.length, reviews };
}
