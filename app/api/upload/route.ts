import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "node:fs";
import path from "node:path";

// Needs real filesystem access — not the edge runtime.
export const runtime = "nodejs";

const UPLOAD_DIR = path.join(process.cwd(), "public", "uploads");
const MAX_BYTES = 15 * 1024 * 1024;
const ALLOWED_PREFIXES = ["image/", "video/"];

/**
 * Prototype upload endpoint: writes the file to /public/uploads and returns
 * a stable "/uploads/<name>" URL that next/image and <video> can both load
 * directly, and that survives page reloads/navigation because it's a real
 * file on disk rather than a blob: URL scoped to one browser tab.
 *
 * Swap this for a Vercel Blob `put()` call (returning the blob URL instead
 * of writing locally) when a real backend is connected — the response
 * shape ({ url }) is designed to stay the same either way.
 */
export async function POST(req: NextRequest) {
  let formData: FormData;
  try {
    formData = await req.formData();
  } catch {
    return NextResponse.json({ error: "Expected multipart/form-data" }, { status: 400 });
  }

  const file = formData.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "No file provided" }, { status: 400 });
  }
  if (!ALLOWED_PREFIXES.some((p) => file.type.startsWith(p))) {
    return NextResponse.json({ error: "Unsupported file type" }, { status: 400 });
  }
  if (file.size > MAX_BYTES) {
    return NextResponse.json({ error: `File exceeds ${MAX_BYTES / (1024 * 1024)}MB limit` }, { status: 400 });
  }

  try {
    await fs.mkdir(UPLOAD_DIR, { recursive: true });
    const ext = path.extname(file.name) || (file.type.startsWith("video") ? ".mp4" : ".jpg");
    const safeName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}${ext}`;
    const bytes = Buffer.from(await file.arrayBuffer());
    await fs.writeFile(path.join(UPLOAD_DIR, safeName), bytes);

    return NextResponse.json({ url: `/uploads/${safeName}` });
  } catch (err) {
    console.error("Upload write failed", err);
    return NextResponse.json(
      {
        error:
          "Couldn't save the file to disk. If this is deployed to Vercel/serverless, the filesystem is read-only — connect Vercel Blob instead.",
      },
      { status: 500 }
    );
  }
}
