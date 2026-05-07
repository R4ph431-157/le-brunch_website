import { useState, useEffect } from "react";
import { testimonials } from "@/mocks/testimonials";

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <span
          key={i}
          className={`w-3.5 h-3.5 flex items-center justify-center text-[10px] ${
            i < rating ? "text-terracotta" : "text-warm-beige"
          }`}
        >
          <i className="ri-star-fill" />
        </span>
      ))}
    </div>
  );
}

export default function TestimonialsSection() {
  const [page, setPage] = useState(0);
  const [perPage, setPerPage] = useState(3);

  const restaurantReviews = testimonials.filter(
    (t) =>
      !t.role.toLowerCase().includes("gym") &&
      !t.role.toLowerCase().includes("member") &&
      !t.role.toLowerCase().includes("training")
  );

  const totalPages = Math.ceil(restaurantReviews.length / perPage);

  useEffect(() => {
    const handleResize = () => {
      setPerPage(window.innerWidth < 768 ? 1 : 3);
      setPage(0);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const visible = restaurantReviews.slice(
    page * perPage,
    page * perPage + perPage
  );

  return (
    <section className="bg-cream py-20 md:py-28">
      <div className="section-padding max-w-7xl mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <span className="text-[10px] tracking-[0.3em] uppercase text-terracotta font-medium font-inter mb-3 block">
            Voices
          </span>
          <h2
            className="text-3xl md:text-5xl text-charcoal"
            style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400 }}
          >
            What They
            <span className="italic" style={{ fontWeight: 300 }}> Say</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
          {visible.map((t) => (
            <div
              key={t.id}
              className="bg-white rounded-lg p-7 md:p-8 border border-warm-beige"
            >
              <StarRating rating={t.rating} />
              <p
                className="text-base text-charcoal mt-5 mb-4 leading-relaxed"
                style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400 }}
              >
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="flex items-center gap-3 pt-5 border-t border-warm-beige">
                <div className="w-9 h-9 rounded-full bg-terracotta/10 flex items-center justify-center text-terracotta text-[10px] font-semibold font-inter">
                  {t.avatar}
                </div>
                <div>
                  <p className="text-sm font-medium text-charcoal font-inter">{t.name}</p>
                  <p className="text-[10px] text-warm-gray font-inter">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination dots */}
        <div className="flex items-center justify-center gap-2">
          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              key={i}
              onClick={() => setPage(i)}
              className={`h-[2px] rounded-full transition-all duration-500 cursor-pointer ${
                page === i ? "bg-terracotta w-6" : "bg-warm-beige w-3"
              }`}
              aria-label={`Go to page ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}