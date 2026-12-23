export type CourseCategory =
  | "web-development"
  | "data"
  | "design"
  | "leadership";

export type CourseLevel = "Beginner" | "Intermediate" | "Advanced";

export type Instructor = {
  id: string;
  name: string;
  expertise: string;
  bio: string;
};

export type Course = {
  id: string;
  title: string;
  description: string;
  category: CourseCategory;
  level: CourseLevel;
  /** Whole US dollars. */
  price: number;
  totalSeats: number;
  seatsTaken: number;
  instructor: Pick<Instructor, "id" | "name">;
};
