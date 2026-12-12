import { Hero } from '../components/home/Hero';
import { AboutSection } from '../components/home/AboutSection';
import { FeaturedCarousel } from '../components/property/FeaturedCarousel';
import { ServicesSection } from '../components/home/ServicesSection';
import { WhyChoose } from '../components/home/WhyChoose';
import { TeamSection } from '../components/home/TeamSection';
import { CtaSection } from '../components/home/CtaSection';
import { properties } from '../data/properties';

const collection = [
  ...properties.filter((property) => property.featured),
  ...properties.filter((property) => !property.featured),
];

export default function Home() {
  return (
    <>
      <Hero />
      <AboutSection />
      <FeaturedCarousel items={collection} />
      <ServicesSection />
      <WhyChoose />
      <TeamSection />
      <CtaSection />
    </>
  );
}
