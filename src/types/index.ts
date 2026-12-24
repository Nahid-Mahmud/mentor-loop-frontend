/** A category as the backend sends it. */
export type ApiCategory = {
  id: string;
  name: string;
  /** A short line of examples, shown on the home page. */
  topics: string;
  /** Leaves out the courses of blocked instructors. */
  courseCount: number;
};

export type Category = ApiCategory & {
  /** Tailwind classes for the background and text color. The frontend adds them. */
  tint: string;
};

export type CourseLevel = "Beginner" | "Intermediate" | "Advanced";

export type Instructor = {
  id: string;
  name: string;
  /** Null until the user adds a photo. */
  photoUrl: string | null;
  expertise: string;
  bio: string;
};

export type CourseSchedule = {
  platform: "Zoom" | "Google Meet";
  /** Year, month and day, such as "2027-01-11". */
  startDate: string;
  days: string[];
  /** In UTC, on a 24-hour clock, such as "19:00". */
  startTime: string;
  sessionMinutes: number;
  sessionCount: number;
};

export type Course = {
  id: string;
  title: string;
  description: string;
  /** The id of a `Category`. */
  category: string;
  level: CourseLevel;
  /** Whole US dollars. */
  price: number;
  totalSeats: number;
  seatsTaken: number;
  schedule: CourseSchedule;
  /** What a student can do after the course, as HTML. */
  outcomes: string;
  instructor: Pick<Instructor, "id" | "name">;
};

export type Role = "student" | "instructor" | "admin";

export type User = {
  /** An instructor's user id is the same as their `Instructor` id. */
  id: string;
  name: string;
  email: string;
  /** Null until the user adds a photo. */
  photoUrl: string | null;
  role: Role;
  isBlocked: boolean;
  /** Year, month and day, such as "2026-09-14". */
  joinedAt: string;
};

export type EnrollmentStatus = "pending" | "paid" | "completed" | "cancelled";

export type Enrollment = {
  id: string;
  studentId: string;
  courseId: string;
  status: EnrollmentStatus;
  /** Year, month and day, such as "2026-11-03". */
  enrolledAt: string;
};

export type PaymentStatus = "pending" | "paid" | "failed";

export type Payment = {
  id: string;
  enrollmentId: string;
  /** From the payment gateway. Null until the student pays. */
  transactionId: string | null;
  /** Whole US dollars, saved here because the course price can change later. */
  amount: number;
  status: PaymentStatus;
  /** Year, month and day, such as "2026-11-03". */
  createdAt: string;
};

export type Review = {
  id: string;
  studentId: string;
  courseId: string;
  /** From 1 to 5. */
  rating: number;
  comment: string;
  /** Year, month and day, such as "2026-12-10". */
  createdAt: string;
};
