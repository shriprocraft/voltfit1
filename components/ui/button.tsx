import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-sm text-xs font-bold uppercase tracking-[0.16em] transition duration-200 hover:-translate-y-0.5 disabled:pointer-events-none disabled:opacity-60 [&_svg]:size-4",
  {
    variants: {
      variant: {
        default: "bg-accent text-white hover:bg-accent-hover hover:shadow-[0_8px_30px_-8px_rgba(214,50,30,0.7)]",
        outline: "border border-white/20 bg-bg/60 text-fg hover:border-accent-text hover:text-accent-text",
        ghost: "text-white/70 hover:text-white",
        dark: "bg-bg text-fg hover:bg-surface",
      },
      size: { default: "h-12 px-6", sm: "h-10 px-4", lg: "h-14 px-8" },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);

export function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> & VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "button";
  return <Comp className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}
