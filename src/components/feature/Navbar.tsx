import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Menu", href: "#menu-preview" },
  { label: "Gallery", href: "#gallery" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
      const ids = NAV_LINKS.map((l) => l.href.replace("#", ""));
      for (let i = ids.length - 1; i >= 0; i--) {
        const el = document.getElementById(ids[i]);
        if (el && el.getBoundingClientRect().top <= 120) {
          setActiveSection(ids[i]);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (href: string) => {
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (!el) return;

    setMobileOpen(false);

    if (id === "home") {
      el.scrollIntoView({ behavior: "smooth" });
      return;
    }

    setIsTransitioning(true);
    setTimeout(() => {
      el.scrollIntoView({ behavior: "smooth" });
      setTimeout(() => setIsTransitioning(false), 500);
    }, 350);
  };

  const goToGym = () => {
    navigate("/gym");
    setMobileOpen(false);
  };

  return (
    <>
      {/* Cinematic transition overlay */}
      <div
        className={`fixed inset-0 z-[60] bg-charcoal/15 backdrop-blur-[2px] transition-opacity duration-300 pointer-events-none ${
          isTransitioning ? "opacity-100" : "opacity-0"
        }`}
      />

      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md border-b border-warm-beige/50"
            : "bg-transparent"
        }`}
      >
        <nav className="section-padding flex items-center justify-between h-16 md:h-20">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("#home");
            }}
            className="flex flex-col leading-tight"
          >
            <span
              className={`text-lg md:text-xl font-semibold tracking-[0.15em] uppercase transition-colors duration-500 ${
                scrolled ? "text-charcoal" : "text-white"
              }`}
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              LE BRUNCH
            </span>
            <span
              className={`text-[9px] md:text-[10px] tracking-[0.3em] uppercase transition-colors duration-500 ${
                scrolled ? "text-warm-gray" : "text-white/60"
              }`}
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              COTONOU
            </span>
          </a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href.replace("#", "");
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(link.href);
                  }}
                  className={`text-[10px] tracking-[0.2em] uppercase whitespace-nowrap transition-colors duration-300 relative group font-inter ${
                    scrolled
                      ? isActive
                        ? "text-terracotta"
                        : "text-charcoal hover:text-terracotta"
                      : isActive
                        ? "text-terracotta"
                        : "text-white/70 hover:text-white"
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute -bottom-1 left-0 h-[1px] bg-terracotta transition-all duration-300 ease-out ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </a>
              );
            })}

            <button
              onClick={goToGym}
              className={`px-4 py-1.5 text-[10px] tracking-[0.15em] uppercase whitespace-nowrap rounded-full border transition-all duration-300 cursor-pointer font-inter ${
                scrolled
                  ? "border-charcoal/15 text-charcoal hover:border-terracotta hover:text-terracotta"
                  : "border-white/30 text-white hover:border-terracotta hover:text-terracotta"
              }`}
            >
              Le Gym
            </button>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden w-10 h-10 flex items-center justify-center cursor-pointer"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <i
              className={(mobileOpen ? "ri-close-line " : "ri-menu-3-line ") + "text-xl transition-colors duration-300 " + (scrolled ? "text-charcoal" : "text-white")}
            />
          </button>
        </nav>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden bg-white/98 backdrop-blur-lg border-t border-warm-beige/50">
            <div className="flex flex-col py-4">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.href.replace("#", "");
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(link.href);
                    }}
                    className={`px-6 py-3 text-sm tracking-[0.1em] uppercase transition-colors font-inter ${
                      isActive
                        ? "text-terracotta bg-terracotta/5"
                        : "text-charcoal hover:text-terracotta"
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
              <button
                onClick={goToGym}
                className="px-6 py-3 text-sm tracking-[0.1em] uppercase text-terracotta text-left hover:bg-terracotta/5 transition-colors font-inter"
              >
                Le Gym
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
}