import { promises as fs } from "node:fs";
import path from "node:path";

/**
 * Minimal file-backed persistence for the prototype.
 *
 * Every "admin write" (gallery reorder, new product, homepage edit) lands
 * here as JSON on disk, seeded from the static data in `/data` the first
 * time it's read. This is what makes uploads and admin edits survive a
 * reload and show up on the public site instead of only existing in one
 * browser tab's React state.
 *
 * Caveat: this writes to the local filesystem, which is durable on a
 * normal Node server (or `next dev`/`next start`) but NOT on serverless
 * platforms like Vercel, where the filesystem is read-only at runtime.
 * Swap these two functions for calls to Vercel Blob + a real database
 * (or Postgres/Supabase directly) when deploying — nothing else in the
 * repositories needs to change.
 */

const DATA_DIR = path.join(process.cwd(), ".data");

async function ensureDir() {
  await fs.mkdir(DATA_DIR, { recursive: true });
}

export async function readStore<T>(name: string, seed: T): Promise<T> {
  await ensureDir();
  const file = path.join(DATA_DIR, `${name}.json`);
  try {
    const raw = await fs.readFile(file, "utf-8");
    return JSON.parse(raw) as T;
  } catch {
    await fs.writeFile(file, JSON.stringify(seed, null, 2), "utf-8");
    return seed;
  }
}

export async function writeStore<T>(name: string, data: T): Promise<T> {
  await ensureDir();
  const file = path.join(DATA_DIR, `${name}.json`);
  await fs.writeFile(file, JSON.stringify(data, null, 2), "utf-8");
  return data;
}
