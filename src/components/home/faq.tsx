import { Container } from "@/components/layout/container";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const questions = [
  {
    question: "How do live sessions work?",
    answer:
      "Your instructor teaches at set times on Zoom or Google Meet. The course page shows the start date, days and time in UTC. You get the meeting link after your payment is confirmed.",
  },
  {
    question: "What happens when a course is full?",
    answer:
      "The course shows “Full” and you cannot enroll in it. Seat numbers are real, so a full course has no hidden places.",
  },
  {
    question: "Can I enroll in the same course twice?",
    answer:
      "No. Each student can have one enrollment per course. You can enroll in as many different courses as you like.",
  },
  {
    question: "When does my payment count?",
    answer:
      "When the payment provider confirms it. Until then, your enrollment stays Pending.",
  },
  {
    question: "Can I cancel an enrollment?",
    answer:
      "Yes, while it is Pending. After you cancel, its status changes to Cancelled.",
  },
  {
    question: "Who can review a course?",
    answer:
      "Only students who paid for the course or completed it. Each student can write one review per course, and can edit or delete it later.",
  },
];

export function Faq() {
  return (
    <section>
      <Container className="grid gap-8 py-16 lg:grid-cols-[1fr_2fr] lg:gap-16 lg:py-24">
        <h2 className="text-2xl leading-tight font-semibold tracking-[-0.02em] text-balance md:text-3xl">
          Questions before you enroll
        </h2>
        <Accordion>
          {questions.map(({ question, answer }) => (
            <AccordionItem key={question} value={question}>
              <AccordionTrigger className="items-center py-4 text-base">
                {question}
              </AccordionTrigger>
              <AccordionContent className="max-w-[65ch] pt-2 pb-4 text-base text-muted-foreground">
                {answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Container>
    </section>
  );
}
