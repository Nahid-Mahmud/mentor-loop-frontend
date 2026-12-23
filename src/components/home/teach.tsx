import { Container } from "@/components/layout/container";
import { LinkButton } from "@/components/shared/link-button";

const instructorTasks = [
  {
    title: "Run your own courses",
    text: "Create a course, set its price, level and number of seats, and edit it later.",
  },
  {
    title: "Teach live",
    text: "Choose Zoom or Google Meet, then set the start date, days and time of your sessions.",
  },
  {
    title: "See who enrolled",
    text: "Get a list of the students in each of your courses, with their payment status.",
  },
  {
    title: "Mark students as completed",
    text: "When a paid student finishes, you change their enrollment to Completed.",
  },
];

export function Teach() {
  return (
    <section className="bg-muted">
      <Container className="grid gap-8 py-16 md:grid-cols-2 lg:gap-16 lg:py-24">
        <div className="flex flex-col items-start gap-4">
          <h2 className="text-2xl leading-tight font-semibold tracking-[-0.02em] md:text-3xl">
            Teach on MentorLoop
          </h2>
          <p className="max-w-[48ch] text-pretty text-muted-foreground">
            You decide what to teach and how many students you can teach well.
            Enrollment stops when your seats are taken.
          </p>
          <LinkButton href="/about#for-instructors" variant="outline">
            How teaching works
          </LinkButton>
        </div>
        <ul className="flex flex-col gap-6">
          {instructorTasks.map(({ title, text }) => (
            <li key={title} className="flex flex-col gap-1">
              <h3 className="text-lg font-semibold">{title}</h3>
              <p className="text-sm text-muted-foreground">{text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
