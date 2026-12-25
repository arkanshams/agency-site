/**
 * Seeded sample content (see prisma/data) exists so the layout can be reviewed
 * before real content is entered. Visitors see it labelled as a sample; search
 * engines must not index it or read it as genuine reviews, so these checks keep
 * it out of the sitemap, the index and structured data. They look at each item,
 * so real content added next to the samples is indexed right away.
 */

export const SAMPLE_PROJECT_PREFIX = "sample-";

export function isSampleProject(project: { slug: string }): boolean {
  return project.slug.startsWith(SAMPLE_PROJECT_PREFIX);
}

export function isSampleTestimonial(t: { clientName: string; review: string }): boolean {
  return t.clientName.trim() === "مشتری نمونه" || t.review.trim().startsWith("متن نمونه");
}
