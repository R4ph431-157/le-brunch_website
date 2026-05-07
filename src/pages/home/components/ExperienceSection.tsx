export default function ExperienceSection() {
  return (
    <section className="bg-cream py-20 md:py-32 overflow-hidden">
      {/* Block 1: Giant image + overlapping text */}
      <div className="section-padding max-w-7xl mx-auto mb-20 md:mb-32">
        <div className="relative">
          <div className="w-full md:w-[75%] rounded-lg overflow-hidden aspect-[4/3]">
            <img
              src="https://readdy.ai/api/search-image?query=elegant%20modern%20restaurant%20interior%20with%20warm%20pendant%20lights%20tropical%20plants%20and%20dark%20wood%20furniture%2C%20intimate%20dining%20atmosphere%2C%20warm%20amber%20lighting%2C%20wide%20angle%20architectural%20photography%2C%20luxury%20Dubai%20cafe%20aesthetic%2C%20dark%20moody%20tones%20with%20warm%20highlights%2C%20no%20people&width=900&height=675&seq=exp1&orientation=landscape"
              alt="Interior"
              className="w-full h-full object-cover object-top"
            />
          </div>
          <div className="md:absolute md:right-0 md:bottom-0 md:w-[45%] bg-white p-8 md:p-12 rounded-lg md:translate-y-[20%] z-10 mt-6 md:mt-0">
            <span className="text-[10px] tracking-[0.3em] uppercase text-terracotta font-medium font-inter mb-4 block">
              The Space
            </span>
            <h2
              className="text-3xl md:text-4xl lg:text-5xl text-charcoal leading-[1.1] mb-6"
              style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400 }}
            >
              Designed for
              <br />
              <span className="italic" style={{ fontWeight: 300 }}>conversations</span>
            </h2>
            <p className="text-sm text-warm-gray leading-relaxed font-inter">
              Every corner of Le Brunch is built around the idea that the best
              meals happen when people truly connect. Warm lighting, intimate
              nooks, and an atmosphere that makes you want to stay.
            </p>
          </div>
        </div>
      </div>

      {/* Block 2: Text left + giant image right */}
      <div className="section-padding max-w-7xl mx-auto mb-20 md:mb-32">
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-16">
          <div className="md:w-[40%]">
            <span className="text-[10px] tracking-[0.3em] uppercase text-terracotta font-medium font-inter mb-4 block">
              The Experience
            </span>
            <h2
              className="text-3xl md:text-4xl lg:text-5xl text-charcoal leading-[1.1] mb-6"
              style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400 }}
            >
              Content,
              <br />
              <span className="italic" style={{ fontWeight: 300 }}>energy,</span>
              <br />
              unforgettable mornings
            </h2>
            <p className="text-sm text-warm-gray leading-relaxed font-inter mb-6">
              We are not just a cafe. We are a stage for creators, a meeting
              ground for dreamers, and a sanctuary for anyone who believes that
              mornings should feel like a ritual, not a routine.
            </p>
          </div>
          <div className="md:w-[60%] rounded-lg overflow-hidden aspect-[3/4]">
            <img
              src="https://readdy.ai/api/search-image?query=overhead%20shot%20of%20a%20stunning%20brunch%20spread%20with%20avocado%20toast%20eggs%20benedict%20fresh%20tropical%20fruit%20smoothie%20bowl%20and%20artisan%20coffee%20on%20a%20marble%20table%2C%20warm%20golden%20morning%20light%2C%20luxury%20cafe%20aesthetic%2C%20professional%20food%20photography%2C%20creamy%20warm%20tones%2C%20high-end%20Dubai%20cafe%20presentation&width=600&height=800&seq=exp2&orientation=portrait"
              alt="Brunch spread"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>
      </div>

      {/* Block 3: Full-width image + centered quote */}
      <div className="relative h-[60vh] md:h-[70vh] overflow-hidden">
        <img
          src="https://readdy.ai/api/search-image?query=elegant%20outdoor%20rooftop%20restaurant%20terrace%20at%20golden%20hour%20with%20string%20lights%20tropical%20plants%20and%20warm%20amber%20lighting%2C%20people%20silhouettes%20enjoying%20sunset%20cocktails%2C%20cinematic%20wide%20angle%20photography%2C%20luxury%20Dubai-style%20venue%2C%20warm%20earthy%20tones%2C%20romantic%20atmosphere%2C%20professional%20lifestyle%20photography&width=1440&height=800&seq=exp3&orientation=landscape"
          alt="Rooftop"
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 flex items-center justify-center z-10 px-6">
          <div className="text-center max-w-3xl">
            <p
              className="text-2xl md:text-4xl lg:text-5xl text-white leading-[1.3]"
              style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300 }}
            >
              &ldquo;We do not just serve food.
              <br />
              We <em>curate</em> the way your day begins.&rdquo;
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}