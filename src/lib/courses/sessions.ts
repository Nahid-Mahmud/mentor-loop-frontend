import type { CourseLinks } from "@/redux/features/course/course.api";
import type { CourseSchedule } from "@/types";

const ONE_MINUTE = 60 * 1000;
const ONE_DAY = 24 * 60 * ONE_MINUTE;

const weekdayFormatter = new Intl.DateTimeFormat("en-GB", {
  weekday: "long",
  timeZone: "UTC",
});

export type SessionStatus = "finished" | "live" | "next" | "upcoming";

/**
 * Lists every live session of a course. A course saves only its start date, weekdays and
 * number of sessions, so this walks the calendar and keeps the days that match.
 * It reads the current time, so call it only after the course has loaded in the browser.
 */
export function getSessions(schedule: CourseSchedule) {
  const { startDate, startTime, days, sessionMinutes, sessionCount } = schedule;
  const firstStart = Date.parse(`${startDate}T${startTime}Z`);
  const now = Date.now();

  const sessions: {
    number: number;
    startsAt: Date;
    endsAt: Date;
    status: SessionStatus;
  }[] = [];
  let hasNext = false;

  // There is at least one session a week, so the search never needs more days than this.
  for (
    let day = 0;
    day < sessionCount * 7 && sessions.length < sessionCount;
    day++
  ) {
    const startsAt = new Date(firstStart + day * ONE_DAY);
    if (!days.includes(weekdayFormatter.format(startsAt))) continue;
    const endsAt = new Date(startsAt.getTime() + sessionMinutes * ONE_MINUTE);

    let status: SessionStatus = "upcoming";
    if (endsAt.getTime() <= now) {
      status = "finished";
    } else if (!hasNext) {
      // The first session that has not ended is the one to join.
      status = startsAt.getTime() <= now ? "live" : "next";
      hasNext = true;
    }
    sessions.push({ number: sessions.length + 1, startsAt, endsAt, status });
  }

  return sessions;
}

/** The session that is live now, or the next one. Undefined when all sessions are finished. */
export function findNextSession(sessions: ReturnType<typeof getSessions>) {
  return sessions.find(({ status }) => status === "live" || status === "next");
}

export const sessionLabels: Record<SessionStatus, string> = {
  finished: "Finished",
  live: "Live now",
  next: "Next",
  upcoming: "Upcoming",
};

/** The link for one session, or the course link when the session does not have its own. */
export function getMeetingLink(
  { meetingLink, sessionLinks }: CourseLinks,
  sessionNumber?: number
) {
  const ownLink = sessionNumber && sessionLinks[sessionNumber];
  return ownLink || meetingLink;
}
