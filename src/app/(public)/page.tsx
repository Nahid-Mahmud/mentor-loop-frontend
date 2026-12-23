import { Categories } from "@/components/home/categories";
import { FeaturedCourses } from "@/components/home/featured-courses";
import { Hero } from "@/components/home/hero";
import { HowItWorks } from "@/components/home/how-it-works";

// The home page sections, in order.
export default function HomePage() {
  return (
    <>
      <Hero />
      <Categories />
      <FeaturedCourses />
      <HowItWorks />
    </>
  );
}
