import { HeroSection } from "@/components/sections/HeroSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { TerminalSection } from "@/components/sections/TerminalSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { ZoomScrollProvider } from "@/components/ui/ZoomScrollProvider";
import { HeroParticleField } from "@/components/ui/HeroParticleField";

export default function Home() {
  return (
    <main className="bg-black text-white selection:bg-[#00f2ff] selection:text-black min-h-screen relative">
      {/* Global background particles for all home sections */}
      <div className="fixed inset-0 z-0 opacity-40">
        <HeroParticleField />
      </div>
      
      <div className="relative z-10">
        <ZoomScrollProvider>
          <HeroSection />
          <ExperienceSection />
          <ProjectsSection />
          <TerminalSection />
          <ContactSection />
        </ZoomScrollProvider>
      </div>
    </main>
  );
}
