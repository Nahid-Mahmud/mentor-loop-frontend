import { Categories } from "@/components/home/categories";
import { Faq } from "@/components/home/faq";
import { FeaturedCourses } from "@/components/home/featured-courses";
import { Hero } from "@/components/home/hero";
import { HowItWorks } from "@/components/home/how-it-works";
import { Instructors } from "@/components/home/instructors";
import { Teach } from "@/components/home/teach";
import { Container } from "@/components/layout/container";
import { LinkButton } from "@/components/shared/link-button";

// The home page sections, in order.
export default function HomePage() {
  return (
    <>
      <Hero />
      <Categories />
      <FeaturedCourses />
      <HowItWorks />
      <Instructors />
      <Teach />
      <Faq />
      <section className="bg-muted">
        <Container className="flex flex-col items-start gap-6 py-16 md:flex-row md:items-center md:justify-between lg:py-24">
          <h2 className="max-w-[24ch] text-2xl leading-tight font-semibold tracking-[-0.02em] text-balance md:text-3xl">
            Find a course that still has a seat for you
          </h2>
          <LinkButton href="/courses" variant="outline" className="h-11 px-5">
            Browse courses
          </LinkButton>
        </Container>
      </section>
    </>
  );
}
