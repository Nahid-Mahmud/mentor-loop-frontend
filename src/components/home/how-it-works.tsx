import { Container } from "@/components/layout/container";
import { Badge } from "@/components/ui/badge";

const steps = [
  {
    title: "Choose a course",
    text: "Compare the price, level and seats left, and check that the live sessions fit your week.",
  },
  {
    title: "Enroll",
    text: "Your enrollment is saved and waits for payment. You can still cancel it.",
    status: "Pending",
    statusColor: "bg-status-pending text-status-pending-foreground",
  },
  {
    title: "Pay online",
    text: "After your payment is confirmed, the status changes and you get the meeting link.",
    status: "Paid",
    statusColor: "bg-status-paid text-status-paid-foreground",
  },
  {
    title: "Finish the course",
    text: "Your instructor marks the course as completed when you reach the end.",
    status: "Completed",
    statusColor: "bg-status-completed text-status-completed-foreground",
  },
];

export function HowItWorks() {
  return (
    <section className="bg-muted">
      <Container className="flex flex-col gap-8 py-16 lg:py-24">
        <div className="flex flex-col gap-2">
          <h2 className="text-2xl leading-tight font-semibold tracking-[-0.02em] md:text-3xl">
            How enrollment works
          </h2>
          <p className="text-muted-foreground">
            Every enrollment has a status, so you always know what comes next.
          </p>
        </div>
        <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="flex flex-col items-start gap-2 border-t border-input pt-4"
            >
              <p className="text-sm text-muted-foreground">Step {index + 1}</p>
              <h3 className="text-lg font-semibold">{step.title}</h3>
              <p className="text-sm text-muted-foreground">{step.text}</p>
              {step.status && (
                <p className="mt-auto flex items-center gap-2 pt-2 text-sm">
                  Status:
                  <Badge className={step.statusColor}>{step.status}</Badge>
                </p>
              )}
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
