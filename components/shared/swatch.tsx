import Image from "next/image";
import { cn } from "@/lib/utils";

interface SwatchProps {
  src: string;
  alt: string;
  label?: string;
  aspect?: "portrait" | "landscape" | "square" | "tall";
  className?: string;
  priority?: boolean;
  sizes?: string;
}

const aspectClass: Record<NonNullable<SwatchProps["aspect"]>, string> = {
  portrait: "aspect-[3/4]",
  landscape: "aspect-[16/10]",
  square: "aspect-square",
  tall: "aspect-[4/5]",
};

/**
 * Renders one of our generated fabric/texture placeholder assets through
 * next/image (so real photography can drop in later with zero markup
 * changes) with an optional caption chip in the luxury-editorial style.
 */
export function Swatch({
  src,
  alt,
  label,
  aspect = "landscape",
  className,
  priority = false,
  sizes = "(max-width: 768px) 100vw, 50vw",
}: SwatchProps) {
  return (
    <div className={cn("relative w-full", aspectClass[aspect], className)}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className="object-cover"
      />
      {label && (
        <span className="absolute left-4 bottom-4 z-10 bg-ivory/85 px-3 py-1.5 font-eyebrow text-[10px] tracking-[0.14em] uppercase text-ink">
          {label}
        </span>
      )}
    </div>
  );
}
