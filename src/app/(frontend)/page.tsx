import { Metadata } from "next";
import ChristmasBanners from "@/components/ChristmasBanners";
import ChristmasHero from "@/components/ChristmasHero";
import BrandStory from "@/components/BrandStory";
import FeaturedProjects from "@/components/FeaturedProjects";
import Services from "@/components/Services";
import ShopPreview from "@/components/ShopPreview";
import Testimonials from "@/components/Testimonials";

export const metadata: Metadata = {
  title: "Home | Elevating African Spaces",
  description: "Experience the fusion of African heritage and modern luxury. OgeDecor specializes in high-end interior design and bespoke decor.",
};

export default function Home() {
  return (
    <div className="flex flex-col w-full overflow-x-hidden">
      <ChristmasHero />
      <ChristmasBanners />
      <BrandStory />
      <ShopPreview />
      <FeaturedProjects />
      <Services />
      <Testimonials />
    </div>
  );
}
