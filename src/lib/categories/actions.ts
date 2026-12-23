"use server";

import { revalidatePath } from "next/cache";

import { getSession } from "@/lib/auth/session";
import { categories } from "@/lib/mock/categories";
import { courses } from "@/lib/mock/courses";
import {
  categorySchema,
  type CategoryValues,
} from "@/lib/validations/category";

type SaveResult = { error: string; field?: keyof CategoryValues } | undefined;

// Tailwind only creates classes it finds in the code, so each one is written in full.
const tints = [
  "bg-category-lavender text-category-lavender-foreground",
  "bg-category-aqua text-category-aqua-foreground",
  "bg-category-rose text-category-rose-foreground",
  "bg-category-peach text-category-peach-foreground",
];

/** The tint that the fewest categories use, so colors repeat as little as possible. */
function pickTint() {
  const useCount = (tint: string) =>
    categories.filter((category) => category.tint === tint).length;
  return tints.reduce((best, tint) =>
    useCount(tint) < useCount(best) ? tint : best
  );
}

/**
 * Creates a category, or updates one when there is an id.
 * Returns an error message if it cannot, with the field to fix when there is one.
 */
export async function saveCategory(
  values: CategoryValues,
  id?: string
): Promise<SaveResult> {
  // Anyone can send a request to this function, so it repeats the checks the form makes.
  const user = await getSession();
  if (user?.role !== "admin") {
    return { error: "Log in as an admin to save a category." };
  }

  const parsed = categorySchema.safeParse(values);
  if (!parsed.success) {
    return { error: "Some details are not valid. Check the form and try again." };
  }

  const category = categories.find((category) => category.id === id);
  if (id && !category) return { error: "This category no longer exists." };

  const name = parsed.data.name.toLowerCase();
  if (
    categories.some(
      (other) => other !== category && other.name.toLowerCase() === name
    )
  ) {
    return { field: "name", error: "Another category already uses this name." };
  }

  if (category) {
    Object.assign(category, parsed.data);
  } else {
    categories.push({
      ...parsed.data,
      id: crypto.randomUUID(),
      tint: pickTint(),
    });
  }

  // Categories also appear on public pages, so every page is refreshed.
  revalidatePath("/", "layout");
}

/** Deletes a category that no course uses. Returns an error message if it cannot. */
export async function deleteCategory(id: string) {
  // Anyone can send a request to this function, so it repeats the checks the page makes.
  const user = await getSession();
  if (user?.role !== "admin") {
    return { error: "Log in as an admin to delete a category." };
  }

  const index = categories.findIndex((category) => category.id === id);
  if (index === -1) return { error: "This category no longer exists." };
  if (courses.some((course) => course.category === id)) {
    return { error: "This category has courses, so you cannot delete it." };
  }

  categories.splice(index, 1);
  // Categories also appear on public pages, so every page is refreshed.
  revalidatePath("/", "layout");
}
