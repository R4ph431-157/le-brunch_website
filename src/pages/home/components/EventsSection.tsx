import { useEffect, useRef, useState } from "react";
import { events } from "@/mocks/events";

export default function EventsSection() {
  const [activeEvent, setActiveEvent] = useState(0);
  const current = events[activeEvent];
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;

    if (current.media.type === "video") {
      vid.play().catch(() => {
        // autoplay may be blocked — silently ignore
      });
    } else {
      vid.pause();
    }
  }, [activeEvent, current.media.type]);

  return (
    <section className="bg-charcoal py-20 md:py-28">
      <div className="section-padding max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 md:mb-16">
          <div>
            <h2
              className="text-3xl md:text-5xl text-white"
              style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400 }}
            >
              Event
              <span className="italic" style={{ fontWeight: 300 }}> Nights</span>
            </h2>
          </div>
          <p className="text-sm text-white/40 font-inter max-w-sm">
            From rooftop DJ sessions to sunrise yoga. Every week brings
            something unforgettable.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
          {/* Left: Featured media */}
          <div className="lg:w-[55%] relative rounded-lg overflow-hidden aspect-[16/10]">
            {current.media.type === "video" ? (
              <video
                ref={videoRef}
                src={current.media.src}
                muted
                playsInline
                loop
                className="w-full h-full object-cover object-top transition-all duration-700"
                key={current.id}
              />
            ) : (
              <img
                src={current.media.src}
                alt={current.title}
                className="w-full h-full object-cover object-top transition-all duration-700"
                key={current.id}
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <span
                className={`inline-block px-3 py-1 text-[10px] tracking-[0.2em] uppercase rounded-full font-medium mb-3 ${
                  current.category === "brunch"
                    ? "bg-terracotta/20 text-terracotta border border-terracotta/30"
                    : current.category === "nightlife"
                      ? "bg-purple-500/20 text-purple-300 border border-purple-500/30"
                      : current.category === "fitness"
                        ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                        : "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                }`}
              >
                {current.category}
              </span>
              <h3
                className="text-2xl md:text-3xl text-white mb-2"
                style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400 }}
              >
                {current.title}
              </h3>
              <p className="text-sm text-white/50 font-inter">
                {current.tagline}
              </p>
            </div>
          </div>

          {/* Right: Event list */}
          <div className="lg:w-[45%] flex flex-col gap-0">
            {events.map((evt, i) => (
              <button
                key={evt.id}
                onClick={() => setActiveEvent(i)}
                className={`text-left py-6 border-b border-white/10 transition-all duration-300 cursor-pointer group ${
                  i === activeEvent ? "opacity-100" : "opacity-40 hover:opacity-70"
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h4
                      className="text-lg md:text-xl text-white mb-1"
                      style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400 }}
                    >
                      {evt.title}
                    </h4>
                    <p className="text-xs text-white/40 font-inter">
                      {evt.date} &middot; {evt.time}
                    </p>
                  </div>
                  <span
                    className={`w-8 h-8 flex items-center justify-center rounded-full border transition-all duration-300 flex-shrink-0 ${
                      i === activeEvent
                        ? "border-terracotta bg-terracotta text-white"
                        : "border-white/20 text-white/30 group-hover:border-white/40"
                    }`}
                  >
                    <i className="ri-arrow-right-line text-sm" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
