import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import Process from "@/components/sections/Process";
import CallToAction from "@/components/sections/CallToAction";
import BenefitsSection from "@/components/sections/BenefitsSection";
import ProjectSection from "@/components/sections/ProjectSection";
import UseCasesSection from "@/components/sections/UseCasesSection";
import TechStackWave from "@/components/sections/TechStackWave";
import BlogSection from "@/components/sections/BlogSection";
import ContactSection from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen">
      <Hero />
      <BenefitsSection />
      <Services />
      <ProjectSection />
      <UseCasesSection />
      <Process />
      <TechStackWave />
      <BlogSection />
      <CallToAction />
      <ContactSection />
    </main>
  );
}
