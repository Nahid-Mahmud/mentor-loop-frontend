import type { Course, CourseSchedule } from "@/types";

const priceFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

/** 120 becomes "$120". */
export function formatPrice(price: number) {
  return priceFormatter.format(price);
}

const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  // "2027-01-11" is read as midnight UTC. Another time zone could show the day before.
  timeZone: "UTC",
});

/** "2027-01-11" becomes "11 January 2027". */
export function formatDate(date: string) {
  return dateFormatter.format(new Date(date));
}

const monthFormatter = new Intl.DateTimeFormat("en-GB", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

/** "2027-01" becomes "Jan 2027". */
export function formatMonth(month: string) {
  return monthFormatter.format(new Date(month));
}

const timeFormatter = new Intl.DateTimeFormat("en-US", {
  hour: "numeric",
  minute: "2-digit",
  timeZone: "UTC",
});

/** "19:00" becomes "7:00 PM". */
export function formatTime(time: string) {
  return timeFormatter.format(new Date(`1970-01-01T${time}Z`));
}

const listFormatter = new Intl.ListFormat("en-GB");

/** ["Monday", "Wednesday"] becomes "Monday and Wednesday". */
export function formatDays(days: string[]) {
  return listFormatter.format(days);
}

const sessionDateFormatter = new Intl.DateTimeFormat("en-GB", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

/** The day of a live session, such as "Monday, 11 January 2027". */
export function formatSessionDate(date: Date) {
  return sessionDateFormatter.format(date);
}

/** The time of a live session, such as "7:00 PM to 8:30 PM UTC". */
export function formatSessionTime({
  startsAt,
  endsAt,
}: {
  startsAt: Date;
  endsAt: Date;
}) {
  return `${timeFormatter.format(startsAt)} to ${timeFormatter.format(endsAt)} UTC`;
}

/** The live session details, as labels and values for a list. */
export function getScheduleRows(schedule: CourseSchedule) {
  return [
    { label: "Platform", value: schedule.platform },
    { label: "Starts", value: formatDate(schedule.startDate) },
    {
      label: "Every week",
      value: `${formatDays(schedule.days)}, ${formatTime(schedule.startTime)} UTC`,
    },
    {
      label: "Length",
      value: `${schedule.sessionCount} sessions, ${schedule.sessionMinutes} minutes each`,
    },
  ];
}

/** "4 of 20 seats left", or "Full" when no seats remain. */
export function formatSeatsLeft({
  totalSeats,
  seatsTaken,
}: Pick<Course, "totalSeats" | "seatsTaken">) {
  const seatsLeft = totalSeats - seatsTaken;
  return seatsLeft > 0 ? `${seatsLeft} of ${totalSeats} seats left` : "Full";
}

/** "Mei Lin Tan" becomes "ML". */
export function getInitials(name: string) {
  return name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2);
}

/** Removes the tags from text made with the course editor, for search, page metadata and validation. */
export function htmlToText(html: string) {
  return html
    .replace(/<br\s*\/?>|<\/(p|li|h[1-6]|t[dh])>/gi, " ")
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
}

/** Puts each table in its own box that scrolls, so the page does not scroll sideways on phones. */
export function wrapTables(html: string) {
  return html
    .replaceAll("<table>", '<div class="overflow-x-auto"><table>')
    .replaceAll("</table>", "</table></div>");
}
