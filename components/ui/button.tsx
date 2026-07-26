import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-eyebrow text-[11px] tracking-[0.14em] uppercase transition-all duration-300 ease-out disabled:pointer-events-none disabled:opacity-50 rounded-[2px]",
  {
    variants: {
      variant: {
        solid: "bg-gold text-ink hover:bg-gold-soft hover:-translate-y-0.5",
        outline:
          "border border-ink/25 text-ink hover:border-gold hover:text-rose",
        ghost: "text-ink hover:text-rose",
        dark: "bg-ink text-ivory border border-gold/40 hover:bg-ink/90",
        link: "underline-offset-4 hover:underline text-rose p-0",
      },
      size: {
        default: "h-auto px-7 py-4",
        sm: "h-auto px-5 py-3 text-[10px]",
        lg: "h-auto px-9 py-5",
        icon: "h-11 w-11 p-0 rounded-full",
      },
    },
    defaultVariants: {
      variant: "solid",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
