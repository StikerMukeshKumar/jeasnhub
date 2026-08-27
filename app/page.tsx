import Hero from "@/components/Hero";
import CategorySection from "@/components/CategorySection";
import FeaturedCollection from "@/components/FeaturedCollection";
import NewDrop from "@/components/NewDrop";
import Marquee from "@/components/Marquee";
import BrandStory from "@/components/BrandStory";
import Lookbook from "@/components/Lookbook";
import Testimonials from "@/components/Testimonials";
import Newsletter from "@/components/Newsletter";

export default function Home() {
  return (
    <>
      <Hero />
      <CategorySection />
      <FeaturedCollection />
      <NewDrop />
      <Marquee />
      <BrandStory />
      <Lookbook />
      <Testimonials />
      <Newsletter />
    </>
  );
}
