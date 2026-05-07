import { useRef } from "react";
import { menuPreviewCategories } from "@/mocks/menuPreview";

export default function MenuPreview() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: dir === "left" ? -520 : 520,
      behavior: "smooth",
    });
  };

  return (
    <section id="menu-preview" className="bg-cream py-20 md:py-28 overflow-hidden">
      <div className="section-padding max-w-7xl mx-auto mb-10 md:mb-14">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <span className="text-[10px] tracking-[0.3em] uppercase text-terracotta font-medium font-inter mb-3 block">
              The Menu
            </span>
            <h2
              className="text-3xl md:text-5xl text-charcoal"
              style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400 }}
            >
              Taste the
              <span className="italic" style={{ fontWeight: 300 }}> Collection</span>
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => scroll("left")}
              className="w-10 h-10 flex items-center justify-center rounded-full border border-warm-beige text-charcoal hover:border-terracotta hover:text-terracotta transition-colors cursor-pointer"
              aria-label="Scroll left"
            >
              <i className="ri-arrow-left-line" />
            </button>
            <button
              onClick={() => scroll("right")}
              className="w-10 h-10 flex items-center justify-center rounded-full border border-warm-beige text-charcoal hover:border-terracotta hover:text-terracotta transition-colors cursor-pointer"
              aria-label="Scroll right"
            >
              <i className="ri-arrow-right-line" />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal scroll cards */}
      <div
        ref={scrollRef}
        className="flex gap-5 overflow-x-auto scrollbar-hide px-4 md:px-6 lg:px-8 pb-4"
        style={{ scrollSnapType: "x mandatory" }}
      >
        {menuPreviewCategories.map((cat) => (
          <div
            key={cat.id}
            className="flex-shrink-0 group cursor-pointer"
            style={{ width: 500, scrollSnapAlign: "start" }}
          >
            <div className="relative rounded-lg overflow-hidden aspect-[5/7] mb-5">
              <img
                src={cat.image}
                alt={cat.label}
                className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-6 left-6">
                <span className="text-[10px] tracking-[0.3em] uppercase text-white/50 font-inter mb-2 block">
                  {cat.subtitle}
                </span>
                <h3
                  className="text-3xl md:text-4xl text-white"
                  style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400 }}
                >
                  {cat.label}
                </h3>
              </div>
              {/* Glow on hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                <div className="absolute inset-0 bg-terracotta/10" />
              </div>
            </div>
            {/* Item list */}
            <div className="space-y-2.5 px-1">
              {cat.items.map((item, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between text-sm font-inter"
                >
                  <span className="text-charcoal">{item.name}</span>
                  <span className="text-warm-gray text-xs">{item.price}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}