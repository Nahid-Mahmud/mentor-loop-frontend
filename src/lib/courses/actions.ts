"use server";

import { revalidatePath } from "next/cache";

import { weekdays } from "@/config/courses";
import { getSession } from "@/lib/auth/session";
import { cleanHtml } from "@/lib/clean-html";
import { categories } from "@/lib/mock/categories";
import { courses } from "@/lib/mock/courses";
import { meetingLinks, sessionLinks } from "@/lib/mock/meeting-links";
import {
  courseSchema,
  meetingLinkSchema,
  type CourseValues,
  type MeetingLinkValues,
} from "@/lib/validations/course";

type SaveResult = { error: string; field?: keyof CourseValues } | undefined;

/**
 * Creates a course, or updates the instructor's own course when there is an id.
 * Returns an error message if it cannot, with the field to fix when there is one.
 */
export async function saveCourse(
  values: CourseValues,
  id?: string
): Promise<SaveResult> {
  // Anyone can send a request to this function, so it repeats the checks the form makes.
  const user = await getSession();
  if (user?.role !== "instructor") {
    return { error: "Log in as an instructor to save a course." };
  }

  const parsed = courseSchema.safeParse(values);
  if (!parsed.success) {
    return { error: "Some details are not valid. Check the form and try again." };
  }
  const {
    meetingLink,
    platform,
    startDate,
    days,
    startTime,
    sessionMinutes,
    sessionCount,
    ...details
  } = parsed.data;

  const course = courses.find(
    (course) => course.id === id && course.instructor.id === user.id
  );
  if (id && !course) return { error: "This course no longer exists." };

  if (!categories.some((category) => category.id === details.category)) {
    return {
      field: "category",
      error: "This category no longer exists. Choose another one.",
    };
  }

  if (course && details.totalSeats < course.seatsTaken) {
    return {
      field: "totalSeats",
      error: `${course.seatsTaken} seats are already taken. Enter ${course.seatsTaken} or more.`,
    };
  }

  // A course that already started keeps its date, so its other details can still change.
  const today = new Date().toISOString().slice(0, 10);
  if (startDate !== course?.schedule.startDate && startDate < today) {
    return { field: "startDate", error: "Choose today or a later date." };
  }

  const data = {
    ...details,
    schedule: {
      platform,
      startDate,
      days: weekdays.filter((day) => days.includes(day)),
      startTime,
      sessionMinutes,
      sessionCount,
    },
  };

  const courseId = course?.id ?? crypto.randomUUID();
  if (course) {
    Object.assign(course, data);
  } else {
    courses.push({
      ...data,
      id: courseId,
      seatsTaken: 0,
      instructor: { id: user.id, name: user.name },
    });
  }

  if (meetingLink) meetingLinks[courseId] = meetingLink;
  else delete meetingLinks[courseId];

  // The course also appears on public pages, so every page is refreshed.
  revalidatePath("/", "layout");
}

/**
 * Adds, changes, or removes (when empty) a meeting link of the instructor's own course.
 * With a session number it changes only that session. Without one it changes the course link.
 * With `applyToAll` it changes the course link and removes the sessions' own links.
 * Returns an error message if it cannot.
 */
export async function saveMeetingLink(
  id: string,
  values: MeetingLinkValues,
  sessionNumber?: number
) {
  // Anyone can send a request to this function, so it repeats the checks the form makes.
  const user = await getSession();
  if (user?.role !== "instructor") {
    return { error: "Log in as an instructor to save a meeting link." };
  }

  const parsed = meetingLinkSchema.safeParse(values);
  if (!parsed.success) {
    return { error: "The meeting link is not valid. Check it and try again." };
  }

  const course = courses.find(
    (course) => course.id === id && course.instructor.id === user.id
  );
  if (!course) return { error: "This course no longer exists." };

  const { meetingLink, applyToAll } = parsed.data;
  if (applyToAll) {
    meetingLinks[course.id] = meetingLink;
    delete sessionLinks[course.id];
  } else if (sessionNumber === undefined) {
    if (meetingLink) meetingLinks[course.id] = meetingLink;
    else delete meetingLinks[course.id];
  } else {
    if (
      !Number.isInteger(sessionNumber) ||
      sessionNumber < 1 ||
      sessionNumber > course.schedule.sessionCount
    ) {
      return { error: "This session no longer exists." };
    }
    const links = (sessionLinks[course.id] ??= {});
    // A session with the same link as the course keeps following the course link.
    if (meetingLink && meetingLink !== meetingLinks[course.id]) {
      links[sessionNumber] = meetingLink;
    } else {
      delete links[sessionNumber];
    }
  }

  // Paid students see the link on their own pages, so every page is refreshed.
  revalidatePath("/", "layout");
}

/** Returns text from the course editor as the public course page shows it. */
export async function previewHtml(html: string) {
  const user = await getSession();
  if (user?.role !== "instructor") {
    return { error: "Log in as an instructor to see the preview." };
  }
  return { html: cleanHtml(html) };
}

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
  delete sessionLinks[id];
  // The course also appears on public pages, so every page is refreshed.
  revalidatePath("/", "layout");
}
