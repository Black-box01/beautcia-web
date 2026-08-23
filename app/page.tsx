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
import { JsonLd } from "@/lib/seo/JsonLd";
import {
  organizationSchema,
  websiteSchema,
  localBusinessSchema,
  faqPageSchema,
  serviceSchema,
} from "@/lib/seo/schemas";
import { FAQS } from "@/data";

export default function Home() {
  return (
    <>
      <JsonLd
        data={[
          organizationSchema(),
          websiteSchema(),
          localBusinessSchema(),
          faqPageSchema(FAQS),
          serviceSchema(),
        ]}
      />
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
