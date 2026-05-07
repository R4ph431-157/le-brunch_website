import { useEffect, useRef, useState } from "react";

const heroSlides = [
  {
    type: "image" as const,
    src: "https://readdy.ai/api/search-image?query=artisan%20barista%20pouring%20latte%20art%20in%20slow%20motion%2C%20warm%20golden%20steam%20rising%2C%20premium%20ceramic%20cup%2C%20dark%20moody%20cafe%20atmosphere%20with%20soft%20warm%20lighting%2C%20cinematic%20luxury%20coffee%20moment%2C%20close%20up%20photography%2C%20creamy%20beige%20and%20dark%20charcoal%20tones%2C%20high-end%20Dubai%20cafe%20aesthetic&width=1440&height=900&seq=hero1&orientation=landscape",
    alt: "Coffee pouring",
  },
  {
    type: "video" as const,
    src: "https://res.cloudinary.com/dh6rvtypf/video/upload/q_auto/IMG_6443_gemtdx.mp4",
    alt: "Cinematic cafe scene",
  },
  {
    type: "image" as const,
    src: "https://readdy.ai/api/search-image?query=close%20up%20of%20golden%20fluffy%20pancakes%20with%20maple%20syrup%20drizzle%20and%20fresh%20berries%20on%20elegant%20white%20plate%2C%20warm%20morning%20light%20streaming%2C%20cinematic%20food%20photography%2C%20creamy%20warm%20tones%2C%20luxury%20brunch%20aesthetic%2C%20dark%20moody%20background%2C%20Instagram-worthy&width=1440&height=900&seq=hero2&orientation=landscape",
    alt: "Pancakes",
  },
  {
    type: "image" as const,
    src: "https://readdy.ai/api/search-image?query=athletic%20person%20doing%20intense%20workout%20with%20dumbbells%20in%20modern%20dark%20gym%20with%20warm%20amber%20accent%20lighting%2C%20dramatic%20side%20lighting%2C%20cinematic%20fitness%20photography%2C%20high%20contrast%2C%20moody%20atmosphere%2C%20dark%20charcoal%20background%20with%20warm%20highlights%2C%20luxury%20gym%20aesthetic&width=1440&height=900&seq=hero3&orientation=landscape",
    alt: "Gym workout",
  },
  {
    type: "image" as const,
    src: "https://readdy.ai/api/search-image?query=happy%20stylish%20young%20African%20friends%20laughing%20together%20at%20a%20modern%20upscale%20rooftop%20restaurant%2C%20warm%20sunset%20golden%20hour%20lighting%2C%20cocktails%20on%20the%20table%2C%20vibrant%20social%20energy%2C%20cinematic%20lifestyle%20photography%2C%20warm%20earthy%20tones%2C%20luxury%20Dubai-style%20cafe%20atmosphere&width=1440&height=900&seq=hero4&orientation=landscape",
    alt: "Friends laughing",
  },
  {
    type: "image" as const,
    src: "https://readdy.ai/api/search-image?query=modern%20upscale%20restaurant%20interior%20at%20night%20with%20warm%20pendant%20lights%20neon%20reflections%20on%20glass%2C%20tropical%20plants%2C%20elegant%20dark%20wood%20and%20leather%20furniture%2C%20cozy%20intimate%20atmosphere%2C%20cinematic%20wide%20angle%20photography%2C%20dark%20luxury%20tones%20with%20warm%20amber%20lighting%2C%20premium%20Dubai%20cafe%20aesthetic&width=1440&height=900&seq=hero5&orientation=landscape",
    alt: "Interior night",
  },
];

export default function HeroSection() {
  const [current, setCurrent] = useState(0);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  // Auto-advance carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  // Play active video, pause hidden ones
  useEffect(() => {
    videoRefs.current.forEach((video, idx) => {
      if (!video) return;
      if (idx === current) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
  }, [current]);

  const scrollToMenu = () => {
    const el = document.getElementById("menu-preview");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative h-screen min-h-[600px] overflow-hidden bg-charcoal"
    >
      {/* Slides with Ken Burns */}
      <div className="absolute inset-0">
        {heroSlides.map((slide, i) => (
          <div
            key={i}
            className={`absolute inset-0 transition-opacity duration-[2000ms] ease-in-out ${
              i === current ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
          >
            {slide.type === "video" ? (
              <video
                ref={(el) => { videoRefs.current[i] = el; }}
                src={slide.src}
                muted
                autoPlay
                loop
                playsInline
                className={`w-full h-full object-cover object-top transition-transform duration-[8000ms] ease-out ${
                  i === current ? "scale-110" : "scale-100"
                }`}
              />
            ) : (
              <img
                src={slide.src}
                alt={slide.alt}
                className={`w-full h-full object-cover object-top transition-transform duration-[8000ms] ease-out ${
                  i === current ? "scale-110" : "scale-100"
                }`}
              />
            )}
          </div>
        ))}
        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/70 z-20" />
      </div>

      {/* Content */}
      <div className="relative z-30 flex flex-col items-center justify-center h-full text-center px-6">
        <div className="max-w-4xl mx-auto">
          {/* Location tag */}
          <div className="flex items-center justify-center gap-3 mb-8">
            <span className="w-8 h-[1px] bg-white/40" />
            <span className="text-[10px] md:text-xs tracking-[0.3em] uppercase text-white/60 font-inter">
              Cotonou, Benin
            </span>
            <span className="w-8 h-[1px] bg-white/40" />
          </div>

          {/* Main headline */}
          <h1
            className="text-5xl sm:text-6xl md:text-8xl lg:text-9xl text-white leading-[0.95] mb-6"
            style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300 }}
          >
            More Than
            <br />
            <span className="italic" style={{ fontWeight: 400 }}>
              Brunch
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-sm md:text-base tracking-[0.25em] uppercase text-white/50 mb-12 font-inter whitespace-nowrap">
            Food &nbsp;&middot;&nbsp; Wellness &nbsp;&middot;&nbsp; Lifestyle
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={scrollToMenu}
              className="px-10 py-4 bg-terracotta text-white text-sm tracking-[0.15em] uppercase font-medium rounded-full hover:bg-terracotta-dark transition-all duration-300 cursor-pointer whitespace-nowrap"
            >
              Explore Menu
            </button>
          </div>
        </div>
      </div>

      {/* Slide indicators */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-30 flex items-center gap-3">
        {heroSlides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`transition-all duration-500 rounded-full cursor-pointer ${
              i === current
                ? "w-8 h-[2px] bg-white"
                : "w-4 h-[2px] bg-white/30 hover:bg-white/50"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-28 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-2">
        <div className="w-4 h-8 border border-white/20 rounded-full flex justify-center pt-2">
          <div className="w-[3px] h-[6px] bg-white/40 rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
}