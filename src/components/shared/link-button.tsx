import Link from "next/link";
import type { VariantProps } from "class-variance-authority";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type LinkButtonProps = React.ComponentProps<typeof Link> &
  Pick<VariantProps<typeof buttonVariants>, "variant">;

/**
 * A link that looks like a shadcn button, with the sizes and hover color from DESIGN.md.
 * The site's button changes live here so that components/ui/button.tsx stays untouched.
 */
export function LinkButton({
  variant = "default",
  className,
  ...props
}: LinkButtonProps) {
  return (
    <Link
      className={cn(
        buttonVariants({ variant }),
        "h-10 px-4 pointer-coarse:h-11",
        variant === "default" && "hover:bg-primary-deep",
        className
      )}
      {...props}
    />
  );
}
