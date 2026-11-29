import { readFile, stat } from "node:fs/promises";
import path from "node:path";

export const runtime = "nodejs";

/**
 * Serves admin-uploaded files from public/uploads.
 *
 * In production, `next start` only serves files that were in /public when the
 * server started, so images uploaded later through the media library would
 * 404. Files present at startup are still served statically by Next; this
 * route handles everything uploaded afterwards.
 */
const UPLOAD_DIR = path.join(process.cwd(), "public", "uploads");

const TYPES: Record<string, string> = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
  ".avif": "image/avif",
};

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ path: string[] }> }
) {
  const { path: parts } = await params;
  const rel = parts.join("/");
  const file = path.resolve(UPLOAD_DIR, rel);

  // Block traversal outside the uploads folder and anything not an image.
  const type = TYPES[path.extname(file).toLowerCase()];
  if (!file.startsWith(UPLOAD_DIR + path.sep) || !type) {
    return new Response("Not found", { status: 404 });
  }

  try {
    const info = await stat(file);
    if (!info.isFile()) return new Response("Not found", { status: 404 });
    const body = await readFile(file);
    return new Response(new Uint8Array(body), {
      headers: {
        "Content-Type": type,
        "Content-Length": String(info.size),
        // Upload names are timestamped and never reused.
        "Cache-Control": "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
        ...(type === "image/svg+xml"
          ? { "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; sandbox" }
          : {}),
      },
    });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
