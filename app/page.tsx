import {
  Navbar,
  HeroSection,
  WhyBeautciaSection,
  StatsSection,
  FeaturesSection,
  TestimonialsSection,
  BlogSection,
  CTASection,
  Footer,
  ScrollToHash,
} from "@/components";

export default function Home() {
  return (
    <>
      <ScrollToHash />
      <Navbar />
      <main>
        <HeroSection />
        <WhyBeautciaSection />
        <StatsSection />
        <FeaturesSection />
        <TestimonialsSection />
        <BlogSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
