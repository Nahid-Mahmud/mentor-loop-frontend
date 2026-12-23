import Form from "next/form";

import { LinkButton } from "@/components/shared/link-button";
import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { categories } from "@/lib/mock/categories";
import type { CourseCategory, CourseLevel } from "@/types";

export const levels: CourseLevel[] = ["Beginner", "Intermediate", "Advanced"];

export const sortOptions = [
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "seats", label: "Most seats left" },
] as const;

/** An empty string means the filter is not used. */
export type Filters = {
  search: string;
  category: CourseCategory | "";
  level: CourseLevel | "";
  sort: (typeof sortOptions)[number]["value"] | "";
};

const selectSize = "w-full [&_select]:h-10 pointer-coarse:[&_select]:h-11";

/** Submitting puts the fields in the URL, such as /courses?search=react&level=Beginner. */
export function CourseFilters({ filters }: { filters: Filters }) {
  const hasFilters = Object.values(filters).some(Boolean);

  return (
    <Form action="/courses">
      {/* A new key resets the fields when the URL changes, for example after "Clear" or Back. */}
      <FieldGroup
        key={Object.values(filters).join("|")}
        className="grid items-end gap-4 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr_auto]"
      >
        <Field>
          <FieldLabel htmlFor="search">Search</FieldLabel>
          <Input
            id="search"
            name="search"
            type="search"
            placeholder="Course or instructor"
            defaultValue={filters.search}
            className="h-10 pointer-coarse:h-11"
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="category">Category</FieldLabel>
          <NativeSelect
            id="category"
            name="category"
            defaultValue={filters.category}
            className={selectSize}
          >
            <NativeSelectOption value="">All categories</NativeSelectOption>
            {categories.map(({ id, name }) => (
              <NativeSelectOption key={id} value={id}>
                {name}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </Field>
        <Field>
          <FieldLabel htmlFor="level">Level</FieldLabel>
          <NativeSelect
            id="level"
            name="level"
            defaultValue={filters.level}
            className={selectSize}
          >
            <NativeSelectOption value="">All levels</NativeSelectOption>
            {levels.map((level) => (
              <NativeSelectOption key={level} value={level}>
                {level}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </Field>
        <Field>
          <FieldLabel htmlFor="sort">Sort by</FieldLabel>
          <NativeSelect
            id="sort"
            name="sort"
            defaultValue={filters.sort}
            className={selectSize}
          >
            <NativeSelectOption value="">Default order</NativeSelectOption>
            {sortOptions.map(({ value, label }) => (
              <NativeSelectOption key={value} value={value}>
                {label}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </Field>
        <div className="flex gap-2">
          <Button
            type="submit"
            className="h-10 px-4 hover:bg-primary-deep pointer-coarse:h-11"
          >
            Apply
          </Button>
          {hasFilters && (
            <LinkButton href="/courses" variant="ghost">
              Clear
            </LinkButton>
          )}
        </div>
      </FieldGroup>
    </Form>
  );
}
