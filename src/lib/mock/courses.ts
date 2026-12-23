import type { Course } from "@/types";

const farhana = { id: "farhana-rahman", name: "Farhana Rahman" };
const daniel = { id: "daniel-okoye", name: "Daniel Okoye" };
const meiLin = { id: "mei-lin-tan", name: "Mei Lin Tan" };
const lucas = { id: "lucas-ferreira", name: "Lucas Ferreira" };

// Sample courses. The order mixes categories so the first few show some variety.
export const courses: Course[] = [
  {
    id: "react-for-working-developers",
    title: "React for working developers",
    description:
      "Build a task board from an empty folder and learn components, state and data loading along the way.",
    category: "web-development",
    level: "Intermediate",
    price: 120,
    totalSeats: 20,
    seatsTaken: 16,
    instructor: farhana,
  },
  {
    id: "sql-for-everyday-questions",
    title: "SQL for everyday questions",
    description:
      "Write queries that answer the questions your team asks every week, from simple filters to joins.",
    category: "data",
    level: "Beginner",
    price: 80,
    totalSeats: 24,
    seatsTaken: 9,
    instructor: daniel,
  },
  {
    id: "interface-design-basics",
    title: "Interface design basics",
    description:
      "Learn spacing, type and color by redesigning one screen until it is easy to use.",
    category: "design",
    level: "Beginner",
    price: 90,
    totalSeats: 16,
    seatsTaken: 11,
    instructor: meiLin,
  },
  {
    id: "your-first-year-as-a-manager",
    title: "Your first year as a manager",
    description:
      "Practice one-to-ones, feedback and delegation with other people who are new to leading a team.",
    category: "leadership",
    level: "Beginner",
    price: 110,
    totalSeats: 12,
    seatsTaken: 10,
    instructor: lucas,
  },
  {
    id: "node-apis-with-express",
    title: "Node APIs with Express",
    description:
      "Design, build and secure a REST API with login, roles and a database behind it.",
    category: "web-development",
    level: "Intermediate",
    price: 140,
    totalSeats: 18,
    seatsTaken: 7,
    instructor: farhana,
  },
  {
    id: "charts-people-can-read",
    title: "Charts people can read",
    description:
      "Choose the right chart, remove what gets in the way and present a finding in one page.",
    category: "data",
    level: "Intermediate",
    price: 95,
    totalSeats: 20,
    seatsTaken: 13,
    instructor: daniel,
  },
  {
    id: "typescript-in-practice",
    title: "TypeScript in practice",
    description:
      "Add types to an existing JavaScript project and catch mistakes before they reach users.",
    category: "web-development",
    level: "Advanced",
    price: 150,
    totalSeats: 15,
    seatsTaken: 15,
    instructor: farhana,
  },
  {
    id: "user-interviews-from-start-to-finish",
    title: "User interviews from start to finish",
    description:
      "Plan, run and summarize five short interviews, then turn the notes into design decisions.",
    category: "design",
    level: "Intermediate",
    price: 100,
    totalSeats: 14,
    seatsTaken: 6,
    instructor: meiLin,
  },
  {
    id: "planning-projects-that-finish",
    title: "Planning projects that finish",
    description:
      "Break work into steps, agree on a scope and spot delays while there is still time to act.",
    category: "leadership",
    level: "Intermediate",
    price: 105,
    totalSeats: 20,
    seatsTaken: 8,
    instructor: lucas,
  },
  {
    id: "python-for-spreadsheet-users",
    title: "Python for spreadsheet users",
    description:
      "Replace slow, repeated spreadsheet work with short Python scripts you can read and change.",
    category: "data",
    level: "Beginner",
    price: 115,
    totalSeats: 22,
    seatsTaken: 17,
    instructor: daniel,
  },
  {
    id: "design-systems-for-small-teams",
    title: "Design systems for small teams",
    description:
      "Set up shared colors, type and components that designers and developers both keep using.",
    category: "design",
    level: "Advanced",
    price: 160,
    totalSeats: 12,
    seatsTaken: 5,
    instructor: meiLin,
  },
  {
    id: "leading-without-the-title",
    title: "Leading without the title",
    description:
      "Guide decisions, run useful meetings and earn trust when nobody reports to you.",
    category: "leadership",
    level: "Advanced",
    price: 130,
    totalSeats: 16,
    seatsTaken: 12,
    instructor: lucas,
  },
];
