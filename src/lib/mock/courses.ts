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
    schedule: {
      platform: "Zoom",
      startDate: "2027-01-11",
      days: ["Monday", "Wednesday"],
      startTime: "19:00",
      sessionMinutes: 90,
      sessionCount: 8,
    },
    outcomes: `<ul>
      <li>Split a screen into small components</li>
      <li>Keep state in the right place</li>
      <li>Load, show and update data from an API</li>
    </ul>`,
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
    schedule: {
      platform: "Google Meet",
      startDate: "2027-01-12",
      days: ["Tuesday", "Thursday"],
      startTime: "18:00",
      sessionMinutes: 60,
      sessionCount: 8,
    },
    outcomes: `<ul>
      <li>Filter and sort rows to find what you need</li>
      <li>Group data to get totals and averages</li>
      <li>Join tables without counting rows twice</li>
    </ul>`,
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
    schedule: {
      platform: "Zoom",
      startDate: "2027-01-18",
      days: ["Monday", "Thursday"],
      startTime: "13:00",
      sessionMinutes: 60,
      sessionCount: 6,
    },
    outcomes: `<ul>
      <li>Use spacing to show what belongs together</li>
      <li>Choose readable type sizes and colors</li>
      <li>Explain your design decisions to others</li>
    </ul>`,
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
    schedule: {
      platform: "Google Meet",
      startDate: "2027-01-13",
      days: ["Wednesday"],
      startTime: "17:00",
      sessionMinutes: 90,
      sessionCount: 6,
    },
    outcomes: `<ul>
      <li>Run one-to-ones that help both people</li>
      <li>Give clear feedback, including when it is hard</li>
      <li>Hand over work without losing track of it</li>
    </ul>`,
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
    schedule: {
      platform: "Zoom",
      startDate: "2027-01-19",
      days: ["Tuesday", "Thursday"],
      startTime: "19:00",
      sessionMinutes: 90,
      sessionCount: 8,
    },
    outcomes: `<ul>
      <li>Plan routes and responses for a REST API</li>
      <li>Add login and check roles on the server</li>
      <li>Store and validate data in a database</li>
    </ul>`,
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
    schedule: {
      platform: "Google Meet",
      startDate: "2027-01-20",
      days: ["Wednesday"],
      startTime: "18:00",
      sessionMinutes: 60,
      sessionCount: 5,
    },
    outcomes: `<ul>
      <li>Match the chart type to the question</li>
      <li>Remove labels and lines that do not help</li>
      <li>Present one finding on one page</li>
    </ul>`,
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
    schedule: {
      platform: "Zoom",
      startDate: "2027-01-16",
      days: ["Saturday"],
      startTime: "15:00",
      sessionMinutes: 120,
      sessionCount: 6,
    },
    outcomes: `<ul>
      <li>Add types to a project one file at a time</li>
      <li>Describe API data with safe types</li>
      <li>Read and fix common compiler errors</li>
    </ul>`,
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
    schedule: {
      platform: "Google Meet",
      startDate: "2027-01-26",
      days: ["Tuesday"],
      startTime: "13:00",
      sessionMinutes: 90,
      sessionCount: 6,
    },
    outcomes: `<ul>
      <li>Write questions that do not lead the answer</li>
      <li>Run an interview and take useful notes</li>
      <li>Turn notes into design decisions</li>
    </ul>`,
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
    schedule: {
      platform: "Zoom",
      startDate: "2027-02-02",
      days: ["Tuesday"],
      startTime: "17:00",
      sessionMinutes: 90,
      sessionCount: 5,
    },
    outcomes: `<ul>
      <li>Break a project into steps you can estimate</li>
      <li>Agree on what is in scope and what is not</li>
      <li>Notice delays early and adjust the plan</li>
    </ul>`,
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
    schedule: {
      platform: "Google Meet",
      startDate: "2027-02-01",
      days: ["Monday", "Friday"],
      startTime: "18:00",
      sessionMinutes: 60,
      sessionCount: 10,
    },
    outcomes: `<ul>
      <li>Read and write spreadsheet files with Python</li>
      <li>Clean messy data with a short script</li>
      <li>Repeat a monthly report with one command</li>
    </ul>`,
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
    schedule: {
      platform: "Zoom",
      startDate: "2027-01-30",
      days: ["Saturday"],
      startTime: "10:00",
      sessionMinutes: 120,
      sessionCount: 5,
    },
    outcomes: `<ul>
      <li>Name and organize shared colors and type</li>
      <li>Build components that designers and developers both use</li>
      <li>Agree on how the system changes over time</li>
    </ul>`,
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
    schedule: {
      platform: "Google Meet",
      startDate: "2027-02-04",
      days: ["Thursday"],
      startTime: "17:00",
      sessionMinutes: 60,
      sessionCount: 6,
    },
    outcomes: `<ul>
      <li>Guide a group to a clear decision</li>
      <li>Run meetings that end with next steps</li>
      <li>Handle disagreement without formal authority</li>
    </ul>`,
    instructor: lucas,
  },
];
