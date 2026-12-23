"use server";

import { revalidatePath } from "next/cache";

import { getSession } from "@/lib/auth/session";
import { courses } from "@/lib/mock/courses";
import { meetingLinks } from "@/lib/mock/meeting-links";

/** Deletes one of the instructor's own courses. Returns an error message if it cannot. */
export async function deleteCourse(id: string) {
  // Anyone can send a request to this function, so it repeats the checks the page makes.
  const user = await getSession();
  if (user?.role !== "instructor") {
    return { error: "Log in as an instructor to delete a course." };
  }

  const index = courses.findIndex(
    (course) => course.id === id && course.instructor.id === user.id
  );
  if (index === -1) return { error: "This course no longer exists." };
  if (courses[index].seatsTaken > 0) {
    return { error: "This course has enrolled students, so you cannot delete it." };
  }

  courses.splice(index, 1);
  delete meetingLinks[id];
  // The course also appears on public pages, so every page is refreshed.
  revalidatePath("/", "layout");
}
