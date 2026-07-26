"use client";

import { useState } from "react";
import Image from "next/image";
import { Play, ZoomIn } from "lucide-react";
import { MediaAsset } from "@/types";
import { Dialog, DialogTrigger, DialogContent } from "@/components/ui/dialog";

export function ProductGallery({ gallery }: { gallery: MediaAsset[] }) {
  const [active, setActive] = useState(0);
  const current = gallery[active];

  return (
    <div>
      <Dialog>
        <DialogTrigger asChild>
          <button className="group relative block w-full aspect-[3/4] overflow-hidden">
            <Image
              src={current.url}
              alt={current.alt}
              fill
              priority
              sizes="(max-width: 900px) 100vw, 50vw"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <span className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-ivory/85 opacity-0 transition-opacity group-hover:opacity-100">
              {current.type === "video" ? <Play className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}
            </span>
          </button>
        </DialogTrigger>
        <DialogContent>
          <div className="relative aspect-[4/5] w-full">
            <Image src={current.url} alt={current.alt} fill sizes="90vw" className="object-contain" />
          </div>
        </DialogContent>
      </Dialog>

      {gallery.length > 1 && (
        <div className="mt-4 flex gap-3">
          {gallery.map((g, i) => (
            <button
              key={g.id}
              onClick={() => setActive(i)}
              className={`relative h-20 w-16 shrink-0 overflow-hidden border transition-colors ${
                i === active ? "border-gold" : "border-transparent opacity-70 hover:opacity-100"
              }`}
            >
              <Image src={g.url} alt={g.alt} fill sizes="64px" className="object-cover" />
              {g.type === "video" && (
                <span className="absolute inset-0 flex items-center justify-center bg-ink/30">
                  <Play className="h-3 w-3 text-ivory" />
                </span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
