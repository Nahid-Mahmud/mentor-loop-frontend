import type { Metadata } from "next";

import { Container } from "@/components/layout/container";
import { LinkButton } from "@/components/shared/link-button";

export const metadata: Metadata = {
  title: "About",
  description:
    "How MentorLoop runs small live online courses, and how teaching on it works.",
};

const promises = [
  {
    title: "The seat count is real",
    text: "Every course has a fixed number of seats, and you see how many are left before you enroll. When a course is full, enrollment stops.",
  },
  {
    title: "Sessions are live",
    text: "Your instructor teaches on Zoom or Google Meet at set times. The course page shows the platform, start date, days and time in UTC.",
  },
  {
    title: "The meeting link stays private",
    text: "Only the instructor and students who have paid can see it. Public pages name the platform and nothing more.",
  },
  {
    title: "You always know your status",
    text: "Each enrollment is Pending, Paid, Completed or Cancelled, so you can see what has happened and what comes next.",
  },
];

const teachingSteps = [
  {
    title: "Sign up as an instructor",
    text: "Choose “Teach as an instructor” when you create your account.",
  },
  {
    title: "Create your course",
    text: "Describe what students will learn, then set the level, the price in US dollars and the number of seats.",
  },
  {
    title: "Add the schedule and meeting link",
    text: "Pick Zoom or Google Meet, the start date, the weekdays, the start time in UTC, and how many sessions there are.",
  },
  {
    title: "Teach the students who enrolled",
    text: "Your dashboard lists the students in each of your courses with their payment status. Paid students get the meeting link.",
  },
  {
    title: "Mark students as completed",
    text: "When a paid student finishes, change their enrollment to Completed.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Container className="flex flex-col gap-4 py-12 lg:py-16">
        <h1 className="max-w-[24ch] text-2xl leading-tight font-semibold tracking-[-0.02em] text-balance md:text-3xl">
          Live courses, small enough for your instructor to know who is there
        </h1>
        <p className="max-w-[65ch] leading-relaxed text-pretty text-muted-foreground">
          MentorLoop is for working people who want to learn one specific skill
          and have little time to spare. Each course has a named instructor, a
          fixed number of seats and live sessions on a set schedule. The price,
          level and seats left are shown first, so you can decide quickly.
        </p>
      </Container>

      <section className="border-t">
        <Container className="grid gap-8 py-16 lg:grid-cols-[1fr_2fr] lg:gap-16 lg:py-24">
          <h2 className="text-2xl leading-tight font-semibold tracking-[-0.02em] text-balance md:text-3xl">
            What you can count on
          </h2>
          <ul className="grid gap-8 sm:grid-cols-2">
            {promises.map(({ title, text }) => (
              <li key={title} className="flex flex-col gap-1">
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="text-pretty text-muted-foreground">{text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* The home page links here with /about#for-instructors.
          scroll-mt keeps the section clear of the sticky navbar. */}
      <section id="for-instructors" className="scroll-mt-16 bg-muted">
        <Container className="grid gap-8 py-16 lg:grid-cols-[1fr_2fr] lg:gap-16 lg:py-24">
          <div className="flex flex-col gap-4">
            <h2 className="text-2xl leading-tight font-semibold tracking-[-0.02em] md:text-3xl">
              For instructors
            </h2>
            <p className="max-w-[48ch] text-pretty text-muted-foreground">
              You choose the subject, the price and the number of students. This
              is how a course runs from start to finish.
            </p>
          </div>
          <ol className="divide-y divide-input/40 border-y border-input/40">
            {teachingSteps.map(({ title, text }, index) => (
              <li key={title} className="flex gap-4 py-6">
                <span
                  aria-hidden="true"
                  className="w-6 shrink-0 text-lg font-semibold text-primary tabular-nums"
                >
                  {index + 1}
                </span>
                <div className="flex flex-col gap-1">
                  <h3 className="text-lg font-semibold">{title}</h3>
                  <p className="max-w-[60ch] text-pretty text-muted-foreground">
                    {text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section>
        <Container className="flex flex-col items-start gap-6 py-16 md:flex-row md:items-center md:justify-between lg:py-24">
          <h2 className="max-w-[24ch] text-2xl leading-tight font-semibold tracking-[-0.02em] text-balance md:text-3xl">
            Ready to learn or teach?
          </h2>
          <div className="flex flex-wrap gap-2">
            <LinkButton href="/courses" variant="outline">
              Browse courses
            </LinkButton>
            <LinkButton href="/register" variant="outline">
              Create an account
            </LinkButton>
          </div>
        </Container>
      </section>
    </>
  );
}
