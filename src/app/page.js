import LandingShell from '@/components/layout/LandingShell';
import Header from '@/components/layout/Header';
import HeroSection from '@/components/sections/HeroSection';
import WhyUsSection from '@/components/sections/WhyUsSection';
import ProjectsCarousel from '@/components/sections/ProjectsCarousel';
import MortgagePlaceholder from '@/components/sections/MortgagePlaceholder';
import PortfolioSection from '@/components/sections/PortfolioSection';
import HouseAnatomy from '@/components/sections/HouseAnatomy';
import BuildSteps from '@/components/sections/BuildSteps';
import TeamSection from '@/components/sections/TeamSection';
import ContactsSection from '@/components/sections/ContactsSection';

export default function Home() {
  return (
    <LandingShell>
      <Header />
      <main className="flex-1">
        <HeroSection />
        <WhyUsSection />
        <ProjectsCarousel />
        <MortgagePlaceholder />
        <PortfolioSection />
        <HouseAnatomy />
        <BuildSteps />
        <TeamSection />
        <ContactsSection />
      </main>
    </LandingShell>
  );
}
