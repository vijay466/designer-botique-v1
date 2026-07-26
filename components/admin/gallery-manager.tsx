"use client";

import { useState, useTransition } from "react";
import Image from "next/image";
import { GripVertical, Trash2 } from "lucide-react";
import { GalleryItem } from "@/types";
import { AdminPageHeader } from "@/components/admin/admin-ui";
import { MediaUploader, StagedFile } from "@/components/admin/media-uploader";
import { saveGalleryAction } from "@/lib/actions/admin-actions";

export function GalleryManager({ initialItems }: { initialItems: GalleryItem[] }) {
  const [items, setItems] = useState(initialItems);
  const [staged, setStaged] = useState<StagedFile[]>([]);
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [isPending, startTransition] = useTransition();

  const persist = (next: GalleryItem[]) => {
    startTransition(async () => {
      await saveGalleryAction(next);
    });
  };

  const remove = (id: string) => {
    const next = items.filter((i) => i.id !== id);
    setItems(next);
    persist(next);
  };

  const reorder = (from: number, to: number) => {
    const next = [...items];
    const [moved] = next.splice(from, 1);
    next.splice(to, 0, moved);
    setItems(next);
    persist(next);
  };

  // Once a staged upload finishes (real, persisted /uploads/ URL — not a
  // blob: preview), promote it into the live gallery grid and save.
  const handleStagedChange = (next: StagedFile[]) => {
    const justFinished = next.filter((f) => f.status === "done");
    if (justFinished.length > 0) {
      const merged = [
        ...justFinished.map((f) => ({
          id: `new-${f.id}`,
          category: "Shoot" as const,
          height: "md" as const,
          media: { id: f.id, url: f.previewUrl, alt: f.name, type: f.type as "image" | "video" },
        })),
        ...items,
      ];
      setItems(merged);
      persist(merged);
      // Drop the promoted files from the staging list so they don't get added twice.
      setStaged(next.filter((f) => f.status !== "done"));
    } else {
      setStaged(next);
    }
  };

  return (
    <>
      <AdminPageHeader
        title="Gallery"
        description="Reorder, replace, or remove homepage gallery media."
        action={isPending ? <span className="text-[11px] uppercase tracking-[0.1em] text-ink-soft">Saving…</span> : undefined}
      />

      <div className="mb-10 max-w-lg">
        <MediaUploader label="Add to gallery" files={staged} onFilesChange={handleStagedChange} />
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {items.map((item, i) => (
          <div
            key={item.id}
            draggable
            onDragStart={() => setDragIndex(i)}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              if (dragIndex !== null && dragIndex !== i) reorder(dragIndex, i);
              setDragIndex(null);
            }}
            className="group relative cursor-grab border border-ink/10 active:cursor-grabbing"
          >
            <div className="relative aspect-square">
              <Image
                src={item.media.url}
                alt={item.media.alt}
                fill
                sizes="240px"
                unoptimized={item.media.url.startsWith("blob:")}
                className="object-cover"
              />
            </div>
            <div className="flex items-center justify-between border-t border-ink/10 px-2.5 py-2">
              <span className="flex items-center gap-1.5 text-[11px] text-ink-soft">
                <GripVertical className="h-3.5 w-3.5" /> {item.category}
              </span>
              <button onClick={() => remove(item.id)} aria-label="Delete" className="text-ink-soft hover:text-red-500">
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
