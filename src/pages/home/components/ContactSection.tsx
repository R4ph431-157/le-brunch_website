export default function ContactSection() {
  return (
    <section id="contact" className="bg-white py-20 md:py-28">
      <div className="section-padding max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-[10px] tracking-[0.3em] uppercase text-terracotta font-medium font-inter mb-3 block">
            Contact
          </span>
          <h2
            className="text-3xl md:text-5xl text-charcoal mb-4"
            style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400 }}
          >
            Find Us
          </h2>
          <p className="text-sm text-warm-gray font-inter max-w-lg mx-auto">
            Ready when you are. Stop by, call ahead, or DM us on Instagram.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          <div className="p-7 rounded-lg bg-cream">
            <span className="w-6 h-6 flex items-center justify-center text-terracotta mb-4">
              <i className="ri-map-pin-line text-lg" />
            </span>
            <h3 className="text-sm font-semibold text-charcoal mb-2 font-inter">
              Visit Us
            </h3>
            <p className="text-sm text-warm-gray leading-relaxed font-inter">
              Akpakpa Tanto, Cotonou, Benin
              <br />
              (Near Tunde Printing House)
            </p>
            <a
              href="https://www.google.com/maps/search/Le+Brunch+Cotonou"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-terracotta text-xs mt-3 hover:underline font-inter"
            >
              Get Directions
              <span className="w-3 h-3 flex items-center justify-center">
                <i className="ri-arrow-right-up-line" />
              </span>
            </a>
          </div>

          <div className="p-7 rounded-lg bg-cream">
            <span className="w-6 h-6 flex items-center justify-center text-terracotta mb-4">
              <i className="ri-time-line text-lg" />
            </span>
            <h3 className="text-sm font-semibold text-charcoal mb-2 font-inter">
              Opening Hours
            </h3>
            <div className="space-y-1.5 text-sm text-warm-gray font-inter">
              <div className="flex justify-between">
                <span>Tue – Sun</span>
                <span className="text-charcoal">7AM – 1AM</span>
              </div>
              <div className="flex justify-between">
                <span>Closed</span>
                <span className="text-charcoal">Monday</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}