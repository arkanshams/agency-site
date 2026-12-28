/**
 * Imported reviews carry the Parscoders review number in their id, which makes
 * importing the same review twice impossible.
 */
const PREFIX = "parscoders-";

export function importedReviewId(reviewNumber: number): string {
  return `${PREFIX}${reviewNumber}`;
}

export function isImportedReview(t: { id: string }): boolean {
  return t.id.startsWith(PREFIX);
}
