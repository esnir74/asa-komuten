import Header from "@/components/Header";
import Hero from "@/components/Hero";
import NewsSection from "@/components/NewsSection";
import AboutSection from "@/components/AboutSection";
import StrengthSection from "@/components/StrengthSection";
import ServiceSection from "@/components/ServiceSection";
import WorksSection from "@/components/WorksSection";
import ServiceBannerSection from "@/components/ServiceBannerSection";
import BlogSection from "@/components/BlogSection";
import CompanySection from "@/components/CompanySection";
import CtaSection from "@/components/CtaSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <NewsSection />
        <AboutSection />
        <StrengthSection />
        <ServiceSection />
        <WorksSection />
        <ServiceBannerSection />
        <BlogSection />
        <CompanySection />
        <CtaSection />
      </main>
      <Footer />
    </>
  );
}
