import type { User } from "@/types";

// Sample people. None of them are real.
export const users: User[] = [
  {
    id: "amira-haddad",
    name: "Amira Haddad",
    email: "admin@example.com",
    role: "admin",
    isBlocked: false,
    joinedAt: "2026-08-03",
  },
  {
    id: "farhana-rahman",
    name: "Farhana Rahman",
    email: "instructor@example.com",
    role: "instructor",
    isBlocked: false,
    joinedAt: "2026-08-10",
  },
  {
    id: "daniel-okoye",
    name: "Daniel Okoye",
    email: "daniel@example.com",
    role: "instructor",
    isBlocked: false,
    joinedAt: "2026-08-12",
  },
  {
    id: "mei-lin-tan",
    name: "Mei Lin Tan",
    email: "meilin@example.com",
    role: "instructor",
    isBlocked: false,
    joinedAt: "2026-08-21",
  },
  {
    id: "lucas-ferreira",
    name: "Lucas Ferreira",
    email: "lucas@example.com",
    role: "instructor",
    isBlocked: false,
    joinedAt: "2026-09-02",
  },
  {
    id: "sofia-marin",
    name: "Sofia Marin",
    email: "student@example.com",
    role: "student",
    isBlocked: false,
    joinedAt: "2026-09-14",
  },
  {
    id: "tomas-novak",
    name: "Tomas Novak",
    email: "tomas@example.com",
    role: "student",
    isBlocked: false,
    joinedAt: "2026-10-05",
  },
  {
    id: "priya-nair",
    name: "Priya Nair",
    email: "priya@example.com",
    role: "student",
    isBlocked: true,
    joinedAt: "2026-10-19",
  },
];
