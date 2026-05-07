import { galleryImages } from "@/mocks/gallery";

export default function GallerySection() {
  return (
    <section id="gallery" className="bg-white py-20 md:py-28">
      <div className="section-padding max-w-7xl mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <span className="text-[10px] tracking-[0.3em] uppercase text-terracotta font-medium font-inter mb-3 block">
            Gallery
          </span>
          <h2
            className="text-3xl md:text-5xl text-charcoal"
            style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400 }}
          >
            Visual
            <span className="italic" style={{ fontWeight: 300 }}> Stories</span>
          </h2>
        </div>

        {/* Masonry grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {galleryImages.map((image) => (
            <div
              key={image.id}
              className="break-inside-avoid relative rounded-lg overflow-hidden group cursor-pointer"
              title={image.alt}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-terracotta/0 group-hover:bg-terracotta/30 transition-all duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}