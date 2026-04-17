import { Link } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";

type GalleryImage = {
  src: string;
  alt: string;
  category: string;
};

const galleryImages: GalleryImage[] = [
  {
    src: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=600&q=80",
    alt: "Precision fade cut",
    category: "Haircuts",
  },
  {
    src: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=600&q=80",
    alt: "Barber chairs interior",
    category: "Interior",
  },
  {
    src: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=600&q=80",
    alt: "Gentleman portrait",
    category: "Clients",
  },
  {
    src: "https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=600&q=80",
    alt: "Straight razor shave",
    category: "Shaving",
  },
  {
    src: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=600&q=80",
    alt: "Barbershop ambience",
    category: "Interior",
  },
  {
    src: "https://images.unsplash.com/photo-1622288432450-277d0fef5ed6?w=600&q=80",
    alt: "Classic pompadour styling",
    category: "Haircuts",
  },
  {
    src: "https://images.unsplash.com/photo-1512690459411-b9245aed614b?w=600&q=80",
    alt: "Beard grooming artistry",
    category: "Beard",
  },
  {
    src: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=600&q=80",
    alt: "Grooming tools arrangement",
    category: "Interior",
  },
  {
    src: "https://images.unsplash.com/photo-1559598467-f8b76c8155d0?w=600&q=80",
    alt: "Clean skin fade",
    category: "Haircuts",
  },
];

const categories = [
  "All",
  "Haircuts",
  "Shaving",
  "Beard",
  "Interior",
  "Clients",
];

function LightboxModal({
  image,
  onClose,
}: {
  image: GalleryImage;
  onClose: () => void;
}) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <dialog
      open
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 w-full h-full max-w-none m-0 border-0"
      aria-label={image.alt}
      data-ocid="gallery.lightbox.dialog"
      onClick={onClose}
      onKeyDown={(e) => {
        if (e.key === "Escape") onClose();
      }}
    >
      {/* Close button */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Close image"
        className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center rounded-sm border border-primary/50 text-primary hover:bg-primary/10 transition-smooth"
        data-ocid="gallery.lightbox.close_button"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          className="w-5 h-5"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </button>

      {/* Image container — stop propagation so clicking image doesn't close */}
      <div
        className="relative max-w-4xl w-full max-h-[85vh] rounded-sm overflow-hidden shadow-elevated"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => e.stopPropagation()}
      >
        <img
          src={image.src.replace("w=600", "w=1200")}
          alt={image.alt}
          className="w-full h-full object-contain max-h-[85vh]"
        />
        <div className="absolute bottom-0 left-0 right-0 px-6 py-4 bg-gradient-to-t from-black/70 to-transparent">
          <span className="text-xs font-semibold tracking-[0.15em] uppercase text-primary block mb-0.5">
            {image.category}
          </span>
          <p className="text-sm font-display font-bold text-white">
            {image.alt}
          </p>
        </div>
      </div>
    </dialog>
  );
}

export default function GalleryPage() {
  const [active, setActive] = useState("All");
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

  const handleClose = useCallback(() => setSelectedImage(null), []);

  const filtered =
    active === "All"
      ? galleryImages
      : galleryImages.filter((img) => img.category === active);

  return (
    <>
      {/* Header */}
      <section
        className="bg-card border-b border-border pt-28 pb-12"
        data-ocid="gallery.header_section"
      >
        <div className="container mx-auto px-4 md:px-8">
          <p className="section-label mb-3">The Craft in Motion</p>
          <h1 className="section-heading mb-2">
            Our <span className="gold-text-gradient">Gallery</span>
          </h1>
          <div className="gold-divider max-w-xs mt-4" />
        </div>
      </section>

      {/* Filter tabs */}
      <section
        className="bg-background py-8 border-b border-border sticky top-16 md:top-20 z-30"
        data-ocid="gallery.filter_section"
      >
        <div className="container mx-auto px-4 md:px-8">
          <div
            className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide"
            role="tablist"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active === cat}
                onClick={() => setActive(cat)}
                className={`flex-shrink-0 px-5 py-2 text-xs font-semibold tracking-[0.12em] uppercase rounded-sm border transition-smooth ${
                  active === cat
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-transparent text-muted-foreground border-border hover:border-primary/50 hover:text-foreground"
                }`}
                data-ocid={`gallery.filter_${cat.toLowerCase()}.tab`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Grid */}
      <section
        className="bg-background py-12 md:py-16"
        data-ocid="gallery.grid_section"
      >
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((img, i) => (
              <button
                key={`${img.src}-${i}`}
                type="button"
                onClick={() => setSelectedImage(img)}
                className="group relative aspect-square rounded-sm overflow-hidden surface-raised cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                aria-label={`View ${img.alt}`}
                data-ocid={`gallery.image.${i + 1}`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover transition-smooth group-hover:scale-105"
                  loading="lazy"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-background/80 opacity-0 group-hover:opacity-100 transition-smooth flex flex-col items-center justify-center gap-2">
                  <span className="text-xs font-semibold tracking-[0.15em] uppercase text-primary">
                    {img.category}
                  </span>
                  <p className="text-sm text-foreground font-display font-bold text-center px-4">
                    {img.alt}
                  </p>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.5}
                    className="w-6 h-6 text-primary mt-1"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607zM10.5 7.5v6m3-3h-6"
                    />
                  </svg>
                </div>
              </button>
            ))}
          </div>

          {filtered.length === 0 && (
            <div
              className="text-center py-20 text-muted-foreground"
              data-ocid="gallery.empty_state"
            >
              <p className="text-sm">No images in this category yet.</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-card border-t border-border py-14 text-center">
        <div className="container mx-auto px-4">
          <h2 className="section-heading mb-5">
            Ready for Your{" "}
            <span className="gold-text-gradient">Transformation?</span>
          </h2>
          <Link
            to="/booking"
            className="btn-primary"
            data-ocid="gallery.cta_book_button"
          >
            Book an Appointment
          </Link>
        </div>
      </section>

      {/* Lightbox */}
      {selectedImage && (
        <LightboxModal image={selectedImage} onClose={handleClose} />
      )}
    </>
  );
}
