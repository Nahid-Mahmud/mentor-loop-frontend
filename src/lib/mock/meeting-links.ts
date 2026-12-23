/**
 * Private meeting links by course id, for every session without its own link. Only the instructor and paid students may see them,
 * so they are not part of `Course`, which public pages use.
 */
export const meetingLinks: Record<string, string> = {
  "react-for-working-developers":
    "https://example.com/meet/react-for-working-developers",
  "sql-for-everyday-questions":
    "https://example.com/meet/sql-for-everyday-questions",
  "interface-design-basics":
    "https://example.com/meet/interface-design-basics",
  "your-first-year-as-a-manager":
    "https://example.com/meet/your-first-year-as-a-manager",
  "node-apis-with-express":
    "https://example.com/meet/node-apis-with-express",
  "charts-people-can-read":
    "https://example.com/meet/charts-people-can-read",
  "typescript-in-practice":
    "https://example.com/meet/typescript-in-practice",
  "user-interviews-from-start-to-finish":
    "https://example.com/meet/user-interviews-from-start-to-finish",
  "planning-projects-that-finish":
    "https://example.com/meet/planning-projects-that-finish",
  "python-for-spreadsheet-users":
    "https://example.com/meet/python-for-spreadsheet-users",
  "design-systems-for-small-teams":
    "https://example.com/meet/design-systems-for-small-teams",
  "leading-without-the-title":
    "https://example.com/meet/leading-without-the-title",
};

/** Links for single sessions, by course id and then session number. They replace the course link. */
export const sessionLinks: Record<string, Record<number, string>> = {};

/** The link for one session, or the course link when the session does not have its own. */
export function getMeetingLink(
  courseId: string,
  sessionNumber?: number
): string | undefined {
  const ownLink = sessionNumber && sessionLinks[courseId]?.[sessionNumber];
  return ownLink || meetingLinks[courseId];
}
