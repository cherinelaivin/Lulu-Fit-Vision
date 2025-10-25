import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import WhyItMattersSection from "@/components/WhyItMattersSection";
import SolutionSection from "@/components/SolutionSection";
import AvatarSection from "@/components/AvatarSection";
import ShopSection from "@/components/ShopSection";
import TechnologySection from "@/components/TechnologySection";
import ContactSection from "@/components/ContactSection";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <HeroSection />
        <WhyItMattersSection />
        <SolutionSection />
        <AvatarSection />
        <ShopSection />
        <TechnologySection />
        <ContactSection />
      </main>
      <footer className="bg-secondary py-8">
        <div className="container mx-auto px-6 text-center text-muted-foreground">
          <p>&copy; 2025 Lululemon Virtual Try-On. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
