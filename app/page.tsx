import {
  Navbar,
  HeroSection,
  WhyBeautciaSection,
  StatsSection,
  FeaturesSection,
  ShowcaseSection,
  TestimonialsSection,
  FAQSection,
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
        <ShowcaseSection />
        <TestimonialsSection />
        <FAQSection />
        <BlogSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
