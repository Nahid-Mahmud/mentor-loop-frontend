import type { ApiCategory, Category } from "@/types";

// Tailwind only creates classes it finds in the code, so each one is written in full.
const tints = [
  "bg-category-lavender text-category-lavender-foreground",
  "bg-category-aqua text-category-aqua-foreground",
  "bg-category-rose text-category-rose-foreground",
  "bg-category-peach text-category-peach-foreground",
];

/**
 * Adds a color to each category. The backend does not store colors, so the color comes from
 * the position in the full list. Pass every category, or the colors will not match other pages.
 */
export function addTints(categories: ApiCategory[]): Category[] {
  return categories.map((category, index) => ({
    ...category,
    tint: tints[index % tints.length],
  }));
}
