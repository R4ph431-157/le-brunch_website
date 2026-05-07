import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const GYM_LINKS = [
  { label: "Home", id: "gym-hero" },
  { label: "Features", id: "gym-features" },
  { label: "Membership", id: "gym-plans" },
  { label: "Contact", id: "gym-contact" },
];

export default function GymNavbar() {
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;

    setMobileOpen(false);

    if (id === "gym-hero") {
      el.scrollIntoView({ behavior: "smooth" });
      return;
    }

    setIsTransitioning(true);
    setTimeout(() => {
      el.scrollIntoView({ behavior: "smooth" });
      setTimeout(() => setIsTransitioning(false), 500);
    }, 350);
  };

  return (
    <>
      {/* Cinematic transition overlay */}
      <div
        className={`fixed inset-0 z-[60] bg-white/15 backdrop-blur-[2px] transition-opacity duration-300 pointer-events-none ${
          isTransitioning ? "opacity-100" : "opacity-0"
        }`}
      />

      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-charcoal/95 backdrop-blur-md border-b border-white/10"
            : "bg-transparent"
        }`}
      >
        <nav className="section-padding flex items-center justify-between h-16 md:h-20">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigate("/");
            }}
            className="flex flex-col leading-tight"
          >
            <span
              className="text-lg md:text-xl font-semibold tracking-[0.15em] uppercase text-white"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              LE GYM
            </span>
            <span
              className="text-[9px] md:text-[10px] tracking-[0.3em] uppercase text-white/40"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              COTONOU
            </span>
          </a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {GYM_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(link.id);
                }}
                className="text-[10px] tracking-[0.2em] uppercase whitespace-nowrap transition-colors duration-300 relative group font-inter text-white/60 hover:text-terracotta"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 h-[1px] bg-terracotta w-0 group-hover:w-full transition-all duration-300 ease-out" />
              </a>
            ))}

            <button
              onClick={() => navigate("/")}
              className="px-4 py-1.5 text-[10px] tracking-[0.15em] uppercase whitespace-nowrap rounded-full border border-white/20 text-white hover:border-terracotta hover:text-terracotta transition-all duration-300 cursor-pointer font-inter"
            >
              Le Brunch
            </button>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden w-10 h-10 flex items-center justify-center cursor-pointer"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <i
              className={(mobileOpen ? "ri-close-line " : "ri-menu-3-line ") + "text-xl text-white"}
            />
          </button>
        </nav>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden bg-charcoal/98 backdrop-blur-lg border-t border-white/10">
            <div className="flex flex-col py-4">
              {GYM_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(link.id);
                  }}
                  className="px-6 py-3 text-sm tracking-[0.1em] uppercase text-white/60 hover:text-terracotta transition-colors font-inter"
                >
                  {link.label}
                </a>
              ))}
              <button
                onClick={() => navigate("/")}
                className="px-6 py-3 text-sm tracking-[0.1em] uppercase text-terracotta text-left hover:bg-white/5 transition-colors font-inter"
              >
                Le Brunch
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
}