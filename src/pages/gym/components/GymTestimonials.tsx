import { useState, useEffect } from "react";
import { testimonials } from "@/mocks/testimonials";

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <span
          key={i}
          className={`w-3.5 h-3.5 flex items-center justify-center text-[10px] ${
            i < rating ? "text-terracotta" : "text-white/10"
          }`}
        >
          <i className="ri-star-fill" />
        </span>
      ))}
    </div>
  );
}

export default function GymTestimonials() {
  const [page, setPage] = useState(0);
  const [perPage, setPerPage] = useState(3);

  const gymReviews = testimonials.filter(
    (t) =>
      t.role.toLowerCase().includes("gym") ||
      t.role.toLowerCase().includes("member") ||
      t.role.toLowerCase().includes("training")
  );

  const totalPages = Math.ceil(gymReviews.length / perPage);

  useEffect(() => {
    const handleResize = () => {
      setPerPage(window.innerWidth < 768 ? 1 : 3);
      setPage(0);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const visible = gymReviews.slice(page * perPage, page * perPage + perPage);

  return (
    <section className="bg-charcoal py-20 md:py-28">
      <div className="section-padding max-w-7xl mx-auto">
        <div className="text-center mb-14 md:mb-20">
          <span className="text-[10px] tracking-[0.3em] uppercase text-terracotta font-medium font-inter mb-3 block">
            Testimonials
          </span>
          <h2
            className="text-3xl md:text-5xl lg:text-6xl text-white"
            style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400 }}
          >
            The
            <span className="italic" style={{ fontWeight: 300 }}> Community</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
          {visible.map((t) => (
            <div
              key={t.id}
              className="bg-white/5 rounded-lg p-7 md:p-8 border border-white/10"
            >
              <StarRating rating={t.rating} />
              <p
                className="text-base text-white mt-5 mb-4 leading-relaxed"
                style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400 }}
              >
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="flex items-center gap-3 pt-5 border-t border-white/10">
                <div className="w-9 h-9 rounded-full bg-terracotta/10 flex items-center justify-center text-terracotta text-[10px] font-semibold font-inter">
                  {t.avatar}
                </div>
                <div>
                  <p className="text-sm font-medium text-white font-inter">{t.name}</p>
                  <p className="text-[10px] text-white/30 font-inter">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-center gap-2">
          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              key={i}
              onClick={() => setPage(i)}
              className={`h-[2px] rounded-full transition-all duration-500 cursor-pointer ${
                page === i ? "bg-terracotta w-6" : "bg-white/10 w-3"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}