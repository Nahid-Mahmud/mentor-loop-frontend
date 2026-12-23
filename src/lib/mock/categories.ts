import type { CourseCategory } from "@/types";

type Category = {
  id: CourseCategory;
  name: string;
  topics: string;
  tint: string;
};

// Sample categories. The backend can send id, name and topics.
// Keep tint in the frontend: Tailwind only creates classes it finds in this code.
export const categories: Category[] = [
  {
    id: "web-development",
    name: "Web development",
    topics: "React, TypeScript and Node APIs",
    tint: "bg-category-lavender text-category-lavender-foreground",
  },
  {
    id: "data",
    name: "Data",
    topics: "SQL, Python and readable charts",
    tint: "bg-category-aqua text-category-aqua-foreground",
  },
  {
    id: "design",
    name: "Design",
    topics: "Interfaces, interviews and design systems",
    tint: "bg-category-rose text-category-rose-foreground",
  },
  {
    id: "leadership",
    name: "Leadership",
    topics: "Managing people and planning projects",
    tint: "bg-category-peach text-category-peach-foreground",
  },
];
