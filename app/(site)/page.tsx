import { catalogService, contentService } from "@/lib/services/catalog-service";
import { heroSlides } from "@/data/content";
import { Hero } from "@/components/home/hero";
import { Marquee } from "@/components/home/marquee";
import { FeaturedCollections } from "@/components/home/featured-collections";
import { NewArrivals } from "@/components/home/new-arrivals";
import { DesignerSpotlight } from "@/components/home/designer-spotlight";
import { BridalJourney } from "@/components/home/bridal-journey";
import { BehindTheScenes } from "@/components/home/behind-the-scenes";
import { Testimonials } from "@/components/home/testimonials";
import { InstagramGallery } from "@/components/home/instagram-gallery";
import { AppointmentCta } from "@/components/home/appointment-cta";

export default async function HomePage() {
  const [
    homepage,
    collections,
    newArrivals,
    journey,
    craft,
    testimonials,
    gallery,
  ] = await Promise.all([
    contentService.getHomepage(),
    catalogService.getFeaturedCollections(),
    catalogService.getNewArrivals(5),
    contentService.getBridalJourney(),
    contentService.getCraftHighlights(),
    contentService.getTestimonials(),
    contentService.getGallery(),
  ]);

  return (
    <>
      <Hero content={homepage} slides={heroSlides} />
      <Marquee words={homepage.marqueeWords} />
      <FeaturedCollections collections={collections} />
      <NewArrivals products={newArrivals} />
      <DesignerSpotlight content={homepage} />
      <BridalJourney steps={journey} />
      <BehindTheScenes items={craft} />
      <Testimonials items={testimonials} />
      <InstagramGallery items={gallery} />
      <AppointmentCta />
    </>
  );
}
