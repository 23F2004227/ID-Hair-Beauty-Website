import { cva, type VariantProps } from "class-variance-authority";
import type { AnchorHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export const siteButton = cva(
  "btn-lift inline-flex items-center justify-center gap-2 font-sans text-[0.75rem] uppercase tracking-[0.2em] transition-colors duration-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring",
  {
    variants: {
      variant: {
        solid: "bg-primary text-primary-foreground hover:bg-primary/85",
        outline: "border border-foreground/30 text-foreground hover:border-foreground hover:bg-foreground hover:text-background",
        link: "link-draw pb-1 text-foreground",
      },
      size: { sm: "h-10 px-5", md: "h-12 px-8", none: "" },
    },
    defaultVariants: { variant: "solid", size: "md" },
  },
);

export function ButtonLink({
  variant,
  size,
  className,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & VariantProps<typeof siteButton>) {
  return <a className={cn(siteButton({ variant, size: variant === "link" ? "none" : size }), className)} {...props} />;
}
