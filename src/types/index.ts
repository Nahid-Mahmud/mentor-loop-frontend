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

export type CourseSchedule = {
  platform: "Zoom" | "Google Meet";
  /** Year, month and day, such as "2027-01-11". */
  startDate: string;
  days: string[];
  /** In UTC, such as "7:00 PM". */
  startTime: string;
  sessionMinutes: number;
  sessionCount: number;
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
  schedule: CourseSchedule;
  /** What a student can do after the course. */
  outcomes: string[];
  instructor: Pick<Instructor, "id" | "name">;
};
