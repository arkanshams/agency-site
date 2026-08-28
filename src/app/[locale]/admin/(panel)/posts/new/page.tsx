import { prisma } from "@/lib/prisma";
import { AdminHeader } from "@/components/admin/ui";
import { PostForm } from "@/components/admin/post-form";
import { createPost } from "@/lib/actions/posts";

export default async function NewPostPage() {
  const [categories, tags] = await Promise.all([
    prisma.category.findMany({ orderBy: { name: "asc" } }),
    prisma.tag.findMany({ orderBy: { name: "asc" } }),
  ]);

  return (
    <>
      <AdminHeader title="نوشتن مقاله‌ی جدید" description="یک مقاله‌ی تازه برای وبلاگ بنویسید." />
      <PostForm action={createPost} categories={categories} tags={tags} />
    </>
  );
}
