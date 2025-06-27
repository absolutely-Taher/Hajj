import LandingFooter from "./_components/LandingFooter";
import LandingHeroSection from "./_components/LandingHeroSection";
import LandingNavbar from "./_components/LandingNavbar";
import LandingOurClientsSection from "./_components/LandingOurClientsSection";
import LandingOurGoalsSection from "./_components/LandingOurGoalsSection";
import LandingOurServicesSection from "./_components/LandingOurServicesSection";
import LandingOurVisionSection from "./_components/LandingOurVisionSection";

export default function Home() {
  return (
    <main className="rtl" dir="rtl" aria-label="الصفحة الرئيسية">
      <LandingNavbar />
      <LandingHeroSection />
      <LandingOurGoalsSection />
      <LandingOurVisionSection />
      <LandingOurClientsSection />
      <LandingOurServicesSection />
      <LandingFooter />
    </main>
  );
}
