import { useState } from "react";
import { gymFeatures, membershipPlans } from "@/mocks/gym";

export default function GymContent() {
  const [selectedPlan, setSelectedPlan] = useState<number | null>(null);

  return (
    <div>
      {/* Features */}
      <section id="gym-features" className="bg-charcoal py-20 md:py-28">
        <div className="section-padding max-w-7xl mx-auto">
          <div className="text-center mb-14 md:mb-20">
            <span className="text-[10px] tracking-[0.3em] uppercase text-terracotta font-medium font-inter mb-3 block">
              Why Le Gym
            </span>
            <h2
              className="text-3xl md:text-5xl lg:text-6xl text-white"
              style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400 }}
            >
              Built for
              <span className="italic" style={{ fontWeight: 300 }}> Results</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {gymFeatures.map((feature) => (
              <div
                key={feature.id}
                className="p-7 rounded-lg bg-white/5 border border-white/10 hover:border-terracotta/30 transition-all duration-300 group"
              >
                <span className="w-10 h-10 flex items-center justify-center text-terracotta mb-5">
                  <i className={`${feature.icon} text-xl`} />
                </span>
                <h3 className="text-sm font-semibold text-white mb-2 font-inter">
                  {feature.title}
                </h3>
                <p className="text-xs text-white/40 leading-relaxed font-inter">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Photo Grid — cinematic */}
      <section className="bg-charcoal-light py-20 md:py-28">
        <div className="section-padding max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
            <div className="rounded-lg overflow-hidden aspect-[16/10] group">
              <img
                src="https://readdy.ai/api/search-image?query=modern%20fitness%20gym%20interior%20with%20dramatic%20moody%20lighting%2C%20dark%20concrete%20walls%2C%20warm%20orange%20neon%20accent%20lights%2C%20treadmills%20and%20weight%20machines%2C%20cinematic%20wide%20angle%20photography%2C%20dark%20luxury%20gym%20aesthetic%2C%20high%20contrast%2C%20professional%20architectural%20photography&width=800&height=500&seq=gymg1&orientation=landscape"
                alt="Gym floor"
                className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="rounded-lg overflow-hidden aspect-[16/10] group">
              <img
                src="https://readdy.ai/api/search-image?query=athletic%20person%20doing%20kettlebell%20swing%20in%20dark%20industrial%20gym%20with%20warm%20amber%20side%20lighting%2C%20dramatic%20shadows%2C%20focused%20intense%20expression%2C%20professional%20fitness%20photography%2C%20high%20contrast%2C%20moody%20atmosphere%2C%20dark%20charcoal%20background%2C%20luxury%20gym%20aesthetic&width=800&height=500&seq=gymg2&orientation=landscape"
                alt="Kettlebell training"
                className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="rounded-lg overflow-hidden aspect-[16/10] group">
              <img
                src="https://readdy.ai/api/search-image?query=modern%20dark%20gym%20group%20fitness%20class%20doing%20high%20intensity%20interval%20training%20with%20warm%20orange%20ambient%20lighting%2C%20energetic%20silhouettes%2C%20dramatic%20atmosphere%2C%20professional%20fitness%20photography%2C%20dark%20moody%20background%20with%20amber%20highlights%2C%20luxury%20gym%20aesthetic&width=800&height=500&seq=gymg3&orientation=landscape"
                alt="Group class"
                className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="rounded-lg overflow-hidden aspect-[16/10] group">
              <img
                src="https://readdy.ai/api/search-image?query=premium%20gym%20locker%20room%20with%20dark%20wood%20and%20black%20metal%2C%20warm%20pendant%20lighting%2C%20spa-like%20wellness%20area%2C%20clean%20minimal%20design%2C%20dark%20moody%20tones%2C%20professional%20interior%20photography%2C%20luxury%20gym%20amenities&width=800&height=500&seq=gymg4&orientation=landscape"
                alt="Amenities"
                className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Membership Plans */}
      <section id="gym-plans" className="bg-charcoal py-20 md:py-28">
        <div className="section-padding max-w-7xl mx-auto">
          <div className="text-center mb-14 md:mb-20">
            <span className="text-[10px] tracking-[0.3em] uppercase text-terracotta font-medium font-inter mb-3 block">
              Flexible Pricing
            </span>
            <h2
              className="text-3xl md:text-5xl lg:text-6xl text-white"
              style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400 }}
            >
              Choose Your
              <span className="italic" style={{ fontWeight: 300 }}> Plan</span>
            </h2>
            <p className="text-sm text-white/40 mt-4 max-w-md mx-auto font-inter">
              All memberships include post-workout access to the Le Brunch menu.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {membershipPlans.map((plan) => {
              const isActive = selectedPlan === plan.id;
              return (
                <div
                  key={plan.id}
                  onClick={() => setSelectedPlan(isActive ? null : plan.id)}
                  className={`relative p-7 md:p-9 rounded-lg border transition-all duration-300 cursor-pointer ${
                    plan.id === 2
                      ? "border-terracotta bg-terracotta/5"
                      : isActive
                        ? "border-terracotta bg-terracotta/5"
                        : "border-white/10 bg-white/5 hover:border-white/20"
                  }`}
                >
                  {plan.id === 2 && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-terracotta text-white text-[9px] uppercase tracking-wider rounded-full whitespace-nowrap font-inter">
                      Most Popular
                    </div>
                  )}

                  <h3 className="text-base font-semibold text-white mb-1 font-inter">
                    {plan.name}
                  </h3>
                  <div className="flex items-baseline gap-1 mb-5">
                    <span
                      className="text-3xl font-bold text-terracotta"
                      style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600 }}
                    >
                      {plan.price}
                    </span>
                    <span className="text-xs text-white/40 font-inter">{plan.period}</span>
                  </div>

                  <ul className="space-y-3">
                    {plan.features.map((feat, i) => (
                      <li
                        key={i}
                        className="text-xs text-white/40 flex items-center gap-2 font-inter"
                      >
                        <span className="w-3.5 h-3.5 flex items-center justify-center text-terracotta">
                          <i className="ri-check-line" />
                        </span>
                        {feat}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact / CTA */}
      <section id="gym-contact" className="bg-charcoal-light py-20 md:py-28">
        <div className="section-padding max-w-4xl mx-auto text-center">
          <h2
            className="text-3xl md:text-5xl lg:text-6xl text-white mb-4"
            style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400 }}
          >
            Ready to
            <span className="italic" style={{ fontWeight: 300 }}> Start?</span>
          </h2>
          <p className="text-sm text-white/40 font-inter max-w-md mx-auto mb-10">
            Walk in for a tour or message us. We are right inside the Le Brunch building.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <a
              href="https://www.instagram.com/legym1?igsh=MTQ0MnU5bHdtdDN5Zg=="
              target="_blank"
              rel="noopener noreferrer"
              className="px-10 py-4 bg-terracotta text-white text-sm tracking-[0.15em] uppercase font-medium rounded-full hover:bg-terracotta-dark transition-all duration-300 whitespace-nowrap inline-flex items-center gap-2"
            >
              <span className="w-4 h-4 flex items-center justify-center">
                <i className="ri-instagram-line" />
              </span>
              @legym1
            </a>
            <a
              href="tel:+22950656580"
              className="px-10 py-4 border border-white/20 text-white text-sm tracking-[0.15em] uppercase font-medium rounded-full hover:border-terracotta hover:text-terracotta transition-all duration-300 whitespace-nowrap inline-flex items-center gap-2"
            >
              <span className="w-4 h-4 flex items-center justify-center">
                <i className="ri-phone-line" />
              </span>
              Call Us
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-left max-w-3xl mx-auto">
            <div className="p-6 rounded-lg bg-white/5 border border-white/10">
              <span className="w-7 h-7 flex items-center justify-center text-terracotta mb-3">
                <i className="ri-map-pin-line text-lg" />
              </span>
              <p className="text-sm text-white font-medium mb-1 font-inter">Location</p>
              <p className="text-xs text-white/40 font-inter">
                Akpakpa, Cotonou
                <br />
                (Inside Le Brunch)
              </p>
            </div>
            <div className="p-6 rounded-lg bg-white/5 border border-white/10">
              <span className="w-7 h-7 flex items-center justify-center text-terracotta mb-3">
                <i className="ri-time-line text-lg" />
              </span>
              <p className="text-sm text-white font-medium mb-1 font-inter">Hours</p>
              <p className="text-xs text-white/40 font-inter">
                Mon – Sat: 6AM – 9PM
                <br />
                Sunday: 8AM – 2PM
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
