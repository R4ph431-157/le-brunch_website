import { useRef } from "react";
import { instagramPosts } from "@/mocks/instagram";

export default function InstagramWall() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    if (!scrollRef.current) return;
    const amount = 340;
    scrollRef.current.scrollBy({
      left: dir === "left" ? -amount : amount,
      behavior: "smooth",
    });
  };

  return (
    <section className="bg-white py-20 md:py-28">
      <div className="section-padding max-w-7xl mx-auto mb-10 md:mb-14">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <span className="text-[10px] tracking-[0.3em] uppercase text-terracotta font-medium font-inter mb-3 block">
              @le_brunch229
            </span>
            <h2
              className="text-3xl md:text-5xl text-charcoal"
              style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400 }}
            >
              Follow the
              <span className="italic" style={{ fontWeight: 300 }}> Moment</span>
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
            <a
              href="https://www.instagram.com/le_brunch229?igsh=NDRiNDN1djc5bHdp"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 px-5 py-2 text-xs tracking-[0.15em] uppercase text-terracotta border border-terracotta rounded-full hover:bg-terracotta hover:text-white transition-all cursor-pointer whitespace-nowrap"
            >
              Follow on IG
            </a>
          </div>
        </div>
      </div>

      {/* Horizontal scroll feed */}
      <div
        ref={scrollRef}
        className="flex gap-3 overflow-x-auto scrollbar-hide px-4 md:px-6 lg:px-8 pb-4"
        style={{ scrollSnapType: "x mandatory" }}
      >
        {instagramPosts.map((post) => (
          <div
            key={post.id}
            className="flex-shrink-0 relative group cursor-pointer overflow-hidden rounded-sm"
            style={{
              width: 340,
              height: post.type === "reel" ? 600 : 340,
              scrollSnapAlign: "start",
            }}
          >
            <img
              src={post.src}
              alt={post.alt}
              className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
            />
            {/* Hover overlay */}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
              <div className="flex items-center gap-6 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="flex items-center gap-1.5">
                  <i className="ri-heart-fill" />
                  <span className="text-sm font-medium">{post.likes}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <i className="ri-chat-1-fill" />
                  <span className="text-sm font-medium">{post.comments}</span>
                </div>
              </div>
            </div>
            {/* Reel indicator */}
            {post.type === "reel" && (
              <div className="absolute top-3 right-3 w-6 h-6 flex items-center justify-center text-white">
                <i className="ri-film-line" />
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}