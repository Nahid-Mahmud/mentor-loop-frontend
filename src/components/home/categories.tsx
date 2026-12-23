import Link from "next/link";

import { Container } from "@/components/layout/container";
import { getCategories } from "@/lib/api/public";
import { cn } from "@/lib/utils";

export async function Categories() {
  const categories = await getCategories();
  if (categories.length === 0) return null;

  return (
    <section>
      <Container className="flex flex-col gap-8 pb-16 lg:pb-24">
        <h2 className="text-2xl leading-tight font-semibold tracking-[-0.02em] md:text-3xl">
          Browse by category
        </h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {categories.map(({ id, name, topics, tint, courseCount }) => (
            <li key={id}>
              <Link
                href={`/courses?category=${id}`}
                className={cn(
                  "flex h-full flex-col gap-1 rounded-xl border border-transparent p-4 transition-colors outline-none hover:border-current focus-visible:ring-3 focus-visible:ring-ring/50 lg:min-h-44",
                  tint
                )}
              >
                <h3 className="text-lg font-semibold">{name}</h3>
                <p className="text-sm">{topics}</p>
                <p className="mt-auto pt-6 text-sm font-medium tabular-nums">
                  {courseCount} {courseCount === 1 ? "course" : "courses"}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
