import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center font-eyebrow text-[10px] tracking-[0.14em] uppercase px-3 py-1.5",
  {
    variants: {
      variant: {
        gold: "bg-gold text-ink",
        dark: "bg-ink text-gold-soft",
        outline: "border border-ink/20 text-ink-soft",
      },
    },
    defaultVariants: { variant: "outline" },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant, className }))} {...props} />;
}

export { Badge, badgeVariants };
