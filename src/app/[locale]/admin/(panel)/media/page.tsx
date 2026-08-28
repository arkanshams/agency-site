import { prisma } from "@/lib/prisma";
import { AdminHeader, EmptyState } from "@/components/admin/ui";
import { MediaUploader } from "@/components/admin/media-uploader";
import { MediaGridItem } from "@/components/admin/media-grid-item";
import { updateMediaAlt, deleteMedia } from "@/lib/actions/media";

export const dynamic = "force-dynamic";

export default async function MediaPage() {
  const media = await prisma.media.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <>
      <AdminHeader
        title="کتابخانه رسانه"
        description="آپلود و مدیریت تصاویر. لینک هر تصویر را کپی و در محتوا استفاده کنید."
      />

      <div className="mb-8">
        <MediaUploader />
      </div>

      {media.length === 0 ? (
        <EmptyState
          title="هنوز فایلی آپلود نشده"
          description="اولین تصویر خود را با کشیدن یا انتخاب فایل بالا آپلود کنید."
        />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {media.map((m) => (
            <MediaGridItem
              key={m.id}
              media={m}
              updateAlt={updateMediaAlt.bind(null, m.id)}
              remove={deleteMedia.bind(null, m.id)}
            />
          ))}
        </div>
      )}
    </>
  );
}
