export default function AboutSection() {
  return (
    <section id="about" className="bg-cream py-20 md:py-28">
      <div className="section-padding max-w-4xl mx-auto text-center">
        <span className="text-[10px] tracking-[0.3em] uppercase text-terracotta font-medium font-inter mb-4 block">
          Our Story
        </span>
        <h2
          className="text-3xl md:text-5xl text-charcoal mb-6"
          style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400 }}
        >
          Born in
          <span className="italic" style={{ fontWeight: 300 }}> Cotonou</span>
        </h2>
        <p className="text-base text-warm-gray leading-relaxed max-w-2xl mx-auto font-inter">
          Born from a passion to bring world-class brunch and cocktail culture
          to Cotonou, Le Brunch has become the go-to destination in Akpakpa
          Tanto. Open six days a week from 7AM till late, we serve everything
          from a quick petit déjeuner to our signature Brunch Royal — plus
          hand-crafted cocktails when the sun goes down.
        </p>
      </div>
    </section>
  );
}