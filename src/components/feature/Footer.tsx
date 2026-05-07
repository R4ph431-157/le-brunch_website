const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Menu", href: "#menu-preview" },
  { label: "Gallery", href: "#gallery" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const scrollTo = (href: string) => {
    const el = document.getElementById(href.replace("#", ""));
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-charcoal text-white">
      <div className="section-padding py-16 md:py-20">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          {/* Left: Brand */}
          <div className="lg:w-[40%]">
            <div className="mb-2">
              <span
                className="text-2xl font-semibold tracking-[0.15em] uppercase"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                LE BRUNCH
              </span>
            </div>
            <p className="text-white/40 text-sm font-inter">
              More Than Brunch — Food, Wellness, Lifestyle
            </p>
          </div>

          {/* Right: Columns */}
          <div className="lg:w-[60%] grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-white/30 mb-4 font-inter">
                Navigate
              </p>
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(item.href);
                  }}
                  className="block text-sm text-white/50 hover:text-terracotta transition-colors py-1 font-inter"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="/gym"
                onClick={(e) => {
                  e.preventDefault();
                  window.REACT_APP_NAVIGATE?.("/gym");
                }}
                className="block text-sm text-terracotta hover:text-terracotta-light transition-colors py-1 font-inter"
              >
                Le Gym
              </a>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-white/30 mb-4 font-inter">
                Services
              </p>
              {[
                "Brunch Menu",
                "Cocktails",
                "Fitness",
              ].map((item) => (
                <span
                  key={item}
                  className="block text-sm text-white/50 py-1 cursor-default font-inter"
                >
                  {item}
                </span>
              ))}
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-white/30 mb-4 font-inter">
                Connect
              </p>
              <a
                href="https://www.instagram.com/le_brunch229?igsh=NDRiNDN1djc5bHdp"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-white/50 hover:text-terracotta transition-colors py-1 font-inter"
              >
                <span className="w-4 h-4 flex items-center justify-center">
                  <i className="ri-instagram-line" />
                </span>
                Instagram
              </a>
              <a
                href="tel:+22950656580"
                className="flex items-center gap-2 text-sm text-white/50 hover:text-terracotta transition-colors py-1 font-inter"
              >
                <span className="w-4 h-4 flex items-center justify-center">
                  <i className="ri-phone-line" />
                </span>
                +229 50 65 65 80
              </a>
              <a
                href="https://www.google.com/maps/search/Le+Brunch+Cotonou"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-white/50 hover:text-terracotta transition-colors py-1 font-inter"
              >
                <span className="w-4 h-4 flex items-center justify-center">
                  <i className="ri-map-pin-line" />
                </span>
                Directions
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[10px] tracking-[0.15em] uppercase text-white/20 font-inter">
            &copy; {new Date().getFullYear()} Le Brunch Cotonou
          </p>
          <div className="flex gap-6 text-[10px] text-white/20 font-inter">
            <span className="hover:text-white/40 transition-colors cursor-default">
              Privacy
            </span>
            <span className="hover:text-white/40 transition-colors cursor-default">
              Terms
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
