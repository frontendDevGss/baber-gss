import { Link } from "@tanstack/react-router";

const serviceCategories = [
  {
    category: "Haircuts",
    services: [
      {
        name: "Classic Cut",
        desc: "Scissor-over-comb precision cut with styling finish.",
        duration: "45 min",
        price: "RM 65",
      },
      {
        name: "Clipper Cut",
        desc: "Clean machine fade with precision clipper work.",
        duration: "35 min",
        price: "RM 55",
      },
      {
        name: "Textured Cut",
        desc: "Modern texture and crop work tailored to your hair type.",
        duration: "50 min",
        price: "RM 75",
      },
      {
        name: "Boys' Cut (Under 12)",
        desc: "Patient, gentle cuts for our youngest clients.",
        duration: "30 min",
        price: "RM 40",
      },
    ],
  },
  {
    category: "Shaving",
    services: [
      {
        name: "Signature Hot Towel Shave",
        desc: "Full luxury shave with hot towels, premium cream, straight razor.",
        duration: "50 min",
        price: "RM 85",
      },
      {
        name: "Head Shave",
        desc: "Perfectly smooth head shave with hot towel finish.",
        duration: "45 min",
        price: "RM 70",
      },
      {
        name: "Shape Up / Edge Up",
        desc: "Clean line definition around hairline and temple.",
        duration: "20 min",
        price: "RM 35",
      },
    ],
  },
  {
    category: "Beard & Grooming",
    services: [
      {
        name: "Beard Trim & Shape",
        desc: "Expert sculpting for any beard style and length.",
        duration: "30 min",
        price: "RM 55",
      },
      {
        name: "Beard Design",
        desc: "Custom beard artistry — sharp lines, intricate shaping.",
        duration: "45 min",
        price: "RM 70",
      },
      {
        name: "Mustache Trim",
        desc: "Precise mustache grooming and styling.",
        duration: "15 min",
        price: "RM 30",
      },
    ],
  },
  {
    category: "Premium Packages",
    services: [
      {
        name: "The Full Gentleman",
        desc: "Classic cut + signature shave + beard grooming. The complete experience.",
        duration: "110 min",
        price: "RM 185",
      },
      {
        name: "The Executive",
        desc: "Classic cut + hot towel shave + facial massage.",
        duration: "90 min",
        price: "RM 155",
      },
      {
        name: "Father & Son",
        desc: "Classic cut for dad + classic cut for son (under 12).",
        duration: "75 min",
        price: "RM 95",
      },
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Page header */}
      <section
        className="bg-card border-b border-border pt-28 pb-14"
        data-ocid="services.header_section"
      >
        <div className="container mx-auto px-4 md:px-8">
          <p className="section-label mb-3">What We Offer</p>
          <h1 className="section-heading mb-2">
            Services &amp; <span className="gold-text-gradient">Pricing</span>
          </h1>
          <p className="text-muted-foreground text-sm mt-3 max-w-md">
            Every service is performed by our master barbers using only premium
            products. No rush, no compromise.
          </p>
          <div className="gold-divider max-w-sm mt-5" />
        </div>
      </section>

      {/* Services grid */}
      <section
        className="bg-background py-16 md:py-20"
        data-ocid="services.list_section"
      >
        <div className="container mx-auto px-4 md:px-8 space-y-14">
          {serviceCategories.map((cat, ci) => (
            <div key={cat.category} data-ocid={`services.category.${ci + 1}`}>
              <div className="flex items-center gap-4 mb-7">
                <h2 className="font-display font-bold text-xl md:text-2xl text-foreground tracking-wide">
                  {cat.category}
                </h2>
                <div className="flex-1 gold-divider" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {cat.services.map((svc, si) => (
                  <div
                    key={svc.name}
                    className="surface-card rounded-sm p-6 flex gap-5"
                    data-ocid={`services.item.${ci * 10 + si + 1}`}
                  >
                    <div className="flex-1 min-w-0">
                      <h3 className="font-display font-bold text-foreground mb-1.5">
                        {svc.name}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                        {svc.desc}
                      </p>
                      <span className="text-xs text-muted-foreground/60 tracking-wider">
                        {svc.duration}
                      </span>
                    </div>
                    <div className="flex-shrink-0 text-right">
                      <p className="font-display font-bold text-xl gold-text">
                        {svc.price}
                      </p>
                      <Link
                        to="/booking"
                        className="text-xs font-semibold tracking-[0.1em] uppercase text-primary/60 hover:text-primary transition-smooth block mt-2"
                        data-ocid={`services.book.${ci * 10 + si + 1}`}
                      >
                        Book →
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-card border-t border-border py-16 text-center">
        <div className="container mx-auto px-4">
          <p className="section-label mb-3">Reserve Your Spot</p>
          <h2 className="section-heading mb-6">Ready to Book?</h2>
          <Link
            to="/booking"
            className="btn-primary"
            data-ocid="services.cta_book_button"
          >
            Book an Appointment
          </Link>
        </div>
      </section>
    </>
  );
}
