import GymNavbar from "./components/GymNavbar";
import GymHero from "./components/GymHero";
import GymContent from "./components/GymContent";
import GymTestimonials from "./components/GymTestimonials";

export default function Gym() {
  return (
    <div className="min-h-screen bg-charcoal">
      <GymNavbar />
      <main>
        <GymHero />
        <GymContent />
        <GymTestimonials />
      </main>

      {/* Dark gym footer */}
      <footer className="bg-charcoal border-t border-white/5">
        <div className="section-padding py-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[10px] tracking-[0.15em] uppercase text-white/15 font-inter">
            &copy; {new Date().getFullYear()} Le Gym — Inside Le Brunch Cotonou
          </p>
          <div className="flex items-center gap-4">
            <a
              href="https://www.instagram.com/legym1?igsh=MTQ0MnU5bHdtdDN5Zg=="
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 flex items-center justify-center rounded-full border border-white/10 text-white/30 hover:border-terracotta hover:text-terracotta transition-all duration-300"
            >
              <i className="ri-instagram-line" />
            </a>
            <a
              href="tel:+22950656580"
              className="w-8 h-8 flex items-center justify-center rounded-full border border-white/10 text-white/30 hover:border-terracotta hover:text-terracotta transition-all duration-300"
            >
              <i className="ri-phone-line" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}