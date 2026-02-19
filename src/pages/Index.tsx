import CustomCursor from '@/components/CustomCursor';
import FloatingBackground from '@/components/FloatingBackground';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import ThemesSection from '@/components/ThemesSection';
import WhyAttend from '@/components/WhyAttend';
import RegistrationCTA from '@/components/RegistrationCTA';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="relative min-h-screen bg-background text-foreground overflow-x-hidden px-2 sm:px-0">
      <CustomCursor />
      <FloatingBackground />
      <main className="relative z-10">
        <HeroSection />
        <AboutSection />
        <ThemesSection />
        <WhyAttend />
        <RegistrationCTA />
        <ContactSection />
        <Footer />
      </main>
    </div>
  );
};

export default Index;
