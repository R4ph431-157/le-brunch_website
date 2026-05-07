import Navbar from "@/components/feature/Navbar";
import Footer from "@/components/feature/Footer";
import HeroSection from "./components/HeroSection";
import ExperienceSection from "./components/ExperienceSection";
import MenuPreview from "./components/MenuPreview";
import InstagramWall from "./components/InstagramWall";
import DualTransition from "./components/DualTransition";
import GallerySection from "./components/GallerySection";
import TestimonialsSection from "./components/TestimonialsSection";
import EventsSection from "./components/EventsSection";
import AboutSection from "./components/AboutSection";
import ContactSection from "./components/ContactSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <HeroSection />
        <ExperienceSection />
        <MenuPreview />
        <InstagramWall />
        <DualTransition />
        <EventsSection />
        <GallerySection />
        <TestimonialsSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
