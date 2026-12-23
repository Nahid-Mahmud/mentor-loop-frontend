import type { Review } from "@/types";

/** Sample reviews. Each student has a paid enrollment in the course they review. */
export const reviews: Review[] = [
  {
    id: "review-1",
    studentId: "tomas-novak",
    courseId: "react-for-working-developers",
    rating: 5,
    comment:
      "The course page told me exactly what we will build and when we meet. Farhana answered my setup question the same day.",
    createdAt: "2026-12-01",
  },
  {
    id: "review-2",
    studentId: "aisha-bello",
    courseId: "react-for-working-developers",
    rating: 4,
    comment:
      "Clear plan and a useful list of things to install first. I would like a short example project to look at before we start.",
    createdAt: "2026-12-09",
  },
  {
    id: "review-3",
    studentId: "clara-dupont",
    courseId: "sql-for-everyday-questions",
    rating: 5,
    comment:
      "The outcomes match the questions I get at work every week, and the evening schedule fits around my job.",
    createdAt: "2026-12-04",
  },
  {
    id: "review-4",
    studentId: "sofia-marin",
    courseId: "interface-design-basics",
    rating: 4,
    comment:
      "Good level for someone who has never studied design. The redesign project is a nice way to practice.",
    createdAt: "2026-12-14",
  },
  {
    id: "review-5",
    studentId: "rafael-costa",
    courseId: "interface-design-basics",
    rating: 3,
    comment:
      "The topics are right for me, but 13:00 UTC is in the middle of my working day.",
    createdAt: "2026-12-06",
  },
  {
    id: "review-6",
    studentId: "ethan-brooks",
    courseId: "typescript-in-practice",
    rating: 5,
    comment:
      "I like that the group is small. The instructor asked everyone what they want to get out of the course.",
    createdAt: "2026-12-11",
  },
];
