import { Categories } from "@/components/home/categories";
import { Faq } from "@/components/home/faq";
import { FeaturedCourses } from "@/components/home/featured-courses";
import { Hero } from "@/components/home/hero";
import { HowItWorks } from "@/components/home/how-it-works";
import { Instructors } from "@/components/home/instructors";
import { Teach } from "@/components/home/teach";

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
    </>
  );
}
