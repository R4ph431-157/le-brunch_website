import { useNavigate } from "react-router-dom";

export default function GymHero() {
  const navigate = useNavigate();

  return (
    <section id="gym-hero" className="relative h-screen min-h-[600px] overflow-hidden bg-charcoal">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://readdy.ai/api/search-image?query=dramatic%20modern%20dark%20gym%20interior%20with%20moody%20lighting%2C%20warm%20orange%20and%20amber%20accent%20lights%20reflecting%20off%20polished%20dark%20floors%2C%20weight%20racks%20and%20cable%20machines%20silhouetted%2C%20cinematic%20atmosphere%2C%20industrial%20fitness%20space%2C%20high%20contrast%2C%20professional%20architectural%20photography%2C%20dark%20charcoal%20walls%20with%20warm%20highlights%2C%20luxury%20gym%20aesthetic&width=1440&height=900&seq=gymhero1&orientation=landscape"
          alt="Le Gym interior"
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/70 via-transparent to-charcoal/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-8">
            <span className="w-8 h-[1px] bg-terracotta" />
            <span className="text-[10px] md:text-xs tracking-[0.3em] uppercase text-white/50 font-inter">
              Cotonou, Benin
            </span>
            <span className="w-8 h-[1px] bg-terracotta" />
          </div>

          <h1
            className="text-5xl sm:text-6xl md:text-8xl lg:text-9xl text-white leading-[0.95] mb-6"
            style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300 }}
          >
            Unleash
            <br />
            <span className="italic" style={{ fontWeight: 400 }}>
              Your Power
            </span>
          </h1>

          <p className="text-sm md:text-base tracking-[0.2em] uppercase text-white/40 mb-12 font-inter">
            Train &middot; Transform &middot; Thrive
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#gym-plans"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("gym-plans")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="px-10 py-4 bg-terracotta text-white text-sm tracking-[0.15em] uppercase font-medium rounded-full hover:bg-terracotta-dark transition-all duration-300 cursor-pointer whitespace-nowrap inline-flex items-center justify-center"
            >
              View Memberships
            </a>
            <button
              onClick={() => navigate("/")}
              className="px-10 py-4 border border-white/20 text-white text-sm tracking-[0.15em] uppercase font-medium rounded-full hover:border-terracotta hover:text-terracotta transition-all duration-300 cursor-pointer whitespace-nowrap"
            >
              Le Brunch
            </button>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2">
        <div className="w-4 h-8 border border-white/15 rounded-full flex justify-center pt-2">
          <div className="w-[3px] h-[6px] bg-white/30 rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
}
