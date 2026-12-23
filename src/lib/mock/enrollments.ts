import { courses } from "@/lib/mock/courses";
import { users } from "@/lib/mock/users";
import type { Enrollment } from "@/types";

const students = users.filter((user) => user.role === "student");
const firstDay = Date.UTC(2026, 10, 20);
const oneDay = 24 * 60 * 60 * 1000;

/**
 * Each course gets one pending or paid enrollment per seat taken, so the rows match `seatsTaken`.
 * If a student is left over, that student has a cancelled enrollment, which takes no seat.
 */
export const enrollments: Enrollment[] = courses.flatMap(
  ({ id: courseId, seatsTaken }, courseIndex) =>
    students.slice(0, seatsTaken + 1).map((_, index) => {
      // Each course starts at a different student, so students have different courses.
      const student = students[(index + courseIndex * 5) % students.length];
      const day = (index * 2 + courseIndex) % 33;

      let status: Enrollment["status"] = "paid";
      if (index === seatsTaken) status = "cancelled";
      else if (index % 6 === 5) status = "pending";

      return {
        id: `${courseId}-${student.id}`,
        studentId: student.id,
        courseId,
        status,
        enrolledAt: new Date(firstDay + day * oneDay)
          .toISOString()
          .slice(0, 10),
      };
    })
);
