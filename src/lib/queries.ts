import { cache } from "react";
import { isSampleProject, isSampleTestimonial } from "@/lib/sample-content";
import { prisma } from "@/lib/prisma";
import { parseJSON } from "@/lib/utils";
import type {
  ServiceBenefit,
  ServiceProcess,
  ServiceFaq,
} from "../../prisma/data/services";
import type { ProjectResult } from "../../prisma/data/projects";

/* ------------------------------------------------------------------ */
/* Services                                                            */
/* ------------------------------------------------------------------ */

export const getServices = cache(async () => {
  return prisma.service.findMany({
    where: { published: true },
    orderBy: { order: "asc" },
  });
});

export const getFeaturedServices = cache(async (limit = 6) => {
  const featured = await prisma.service.findMany({
    where: { published: true, featured: true },
    orderBy: { order: "asc" },
    take: limit,
  });
  if (featured.length >= limit) return featured;
  const rest = await prisma.service.findMany({
    where: { published: true, featured: false },
    orderBy: { order: "asc" },
    take: limit - featured.length,
  });
  return [...featured, ...rest];
});

export const getServiceBySlug = cache(async (slug: string) => {
  const s = await prisma.service.findFirst({
    where: { slug, published: true },
  });
  if (!s) return null;
  return {
    ...s,
    benefitsList: parseJSON<ServiceBenefit[]>(s.benefits, []),
    featuresList: parseJSON<string[]>(s.features, []),
    processList: parseJSON<ServiceProcess[]>(s.process, []),
    faqsList: parseJSON<ServiceFaq[]>(s.faqs, []),
  };
});

/* ------------------------------------------------------------------ */
/* Projects                                                            */
/* ------------------------------------------------------------------ */

/**
 * Published projects. The seeded samples only fill the page until the first
 * real project is published; after that they stay out of sight (they are not
 * deleted), so invented results never sit next to real work.
 */
const getVisibleProjects = cache(async () => {
  const all = await prisma.project.findMany({
    where: { published: true },
    orderBy: [{ featured: "desc" }, { order: "asc" }],
  });
  const real = all.filter((p) => !isSampleProject(p));
  return real.length > 0 ? real : all;
});

export const getProjects = cache(async (category?: string) => {
  const projects = await getVisibleProjects();
  return category && category !== "all"
    ? projects.filter((p) => p.category === category)
    : projects;
});

export const getFeaturedProjects = cache(async (limit = 3) => {
  const projects = await getVisibleProjects();
  return projects.filter((p) => p.featured).slice(0, limit);
});

export const getProjectBySlug = cache(async (slug: string) => {
  const projects = await getVisibleProjects();
  const p = projects.find((project) => project.slug === slug);
  if (!p) return null;
  const related = projects
    .filter((project) => project.category === p.category && project.id !== p.id)
    .slice(0, 3);
  return {
    ...p,
    featuresList: parseJSON<string[]>(p.features, []),
    resultsList: parseJSON<ProjectResult[]>(p.results, []),
    galleryList: parseJSON<string[]>(p.gallery, []),
    related,
  };
});

/* ------------------------------------------------------------------ */
/* Posts / blog                                                        */
/* ------------------------------------------------------------------ */

const POSTS_PER_PAGE = 6;

export const getPosts = cache(
  async (opts: {
    page?: number;
    categorySlug?: string;
    tagSlug?: string;
    search?: string;
    perPage?: number;
  } = {}) => {
    const page = Math.max(1, opts.page ?? 1);
    const perPage = opts.perPage ?? POSTS_PER_PAGE;
    const where = {
      published: true,
      ...(opts.categorySlug ? { category: { slug: opts.categorySlug } } : {}),
      ...(opts.tagSlug ? { tags: { some: { slug: opts.tagSlug } } } : {}),
      ...(opts.search
        ? {
            OR: [
              { title: { contains: opts.search } },
              { excerpt: { contains: opts.search } },
            ],
          }
        : {}),
    };
    const [items, total] = await Promise.all([
      prisma.post.findMany({
        where,
        orderBy: { publishedAt: "desc" },
        skip: (page - 1) * perPage,
        take: perPage,
        include: { category: true, author: true, tags: true },
      }),
      prisma.post.count({ where }),
    ]);
    return {
      items,
      total,
      page,
      perPage,
      totalPages: Math.max(1, Math.ceil(total / perPage)),
    };
  }
);

export const getLatestPosts = cache(async (limit = 3) => {
  return prisma.post.findMany({
    where: { published: true },
    orderBy: { publishedAt: "desc" },
    take: limit,
    include: { category: true, author: true },
  });
});

export const getPopularPosts = cache(async (limit = 5) => {
  return prisma.post.findMany({
    where: { published: true },
    orderBy: { views: "desc" },
    take: limit,
    include: { category: true },
  });
});

export const getPostBySlug = cache(async (slug: string) => {
  const post = await prisma.post.findFirst({
    where: { slug, published: true },
    include: { category: true, author: true, tags: true },
  });
  if (!post) return null;
  const related = await prisma.post.findMany({
    where: {
      published: true,
      NOT: { id: post.id },
      ...(post.categoryId ? { categoryId: post.categoryId } : {}),
    },
    orderBy: { publishedAt: "desc" },
    take: 3,
    include: { category: true },
  });
  return { ...post, related };
});

export const getCategories = cache(async () => {
  return prisma.category.findMany({
    include: { _count: { select: { posts: { where: { published: true } } } } },
    orderBy: { name: "asc" },
  });
});

export const getTags = cache(async () => {
  return prisma.tag.findMany({ orderBy: { name: "asc" } });
});

/* ------------------------------------------------------------------ */
/* Testimonials / FAQ                                                  */
/* ------------------------------------------------------------------ */

/**
 * Newest first. `order` (0 by default) can still push an item up or down from
 * the admin. Samples only show until the first genuine review exists.
 */
export const getTestimonials = cache(async (featuredOnly = false) => {
  const all = await prisma.testimonial.findMany({
    where: {
      approved: true,
      hidden: false,
      ...(featuredOnly ? { featured: true } : {}),
    },
    orderBy: [{ order: "asc" }, { createdAt: "desc" }],
  });
  const real = all.filter((t) => !isSampleTestimonial(t));
  return real.length > 0 ? real : all;
});

export const getFaqs = cache(async () => {
  return prisma.faq.findMany({
    where: { published: true },
    orderBy: { order: "asc" },
  });
});
