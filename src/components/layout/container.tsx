import { cn } from "@/lib/utils";

/** Centers content at the site's 1200px maximum width with the standard side padding. */
export function Container({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("mx-auto w-full max-w-[1200px] px-4 md:px-6 lg:px-8", className)}
      {...props}
    />
  );
}
