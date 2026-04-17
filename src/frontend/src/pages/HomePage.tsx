import { Link } from "@tanstack/react-router";

const featuredServices = [
  {
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        className="w-8 h-8"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M7.848 8.25l1.536.887M7.848 8.25a3 3 0 11-5.196-3 3 3 0 015.196 3zm1.536.887a2.165 2.165 0 011.083 1.839c.005.351.054.695.14 1.024M9.384 9.137l2.077 1.199M7.848 15.75l1.536-.887m-1.536.887a3 3 0 11-5.196 3 3 3 0 015.196-3zm1.536-.887a2.165 2.165 0 001.083-1.838c.005-.352.054-.695.14-1.025m-1.223 2.863l2.077-1.199m0-3.328a4.323 4.323 0 012.068-1.379l5.325-1.628a4.5 4.5 0 012.48-.044l.803.215-7.794 4.5m-2.882-1.664A4.33 4.33 0 0010.607 12m3.736 0l7.794 4.5-.802.215a4.5 4.5 0 01-2.48-.043l-5.326-1.629a4.324 4.324 0 01-2.068-1.379M14.343 12l-2.882 1.664"
        />
      </svg>
    ),
    name: "Classic Cut",
    desc: "Our signature scissor-and-comb technique delivers timeless precision — sharp lines, clean tapers, perfect every time.",
    price: "RM 65",
  },
  {
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        className="w-8 h-8"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z"
        />
      </svg>
    ),
    name: "Signature Shave",
    desc: "Hot towel preparation, premium shaving cream, and a perfectly honed straight-razor for the closest shave imaginable.",
    price: "RM 85",
  },
  {
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        className="w-8 h-8"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15.182 15.182a4.5 4.5 0 01-6.364 0M21 12a9 9 0 11-18 0 9 9 0 0118 0zM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75zm-.375 0h.008v.015h-.008V9.75zm5.625 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75zm-.375 0h.008v.015h-.008V9.75z"
        />
      </svg>
    ),
    name: "Beard Grooming",
    desc: "Expert sculpting, shaping, and conditioning for every beard style — from clean fades to distinguished full beards.",
    price: "RM 55",
  },
];

const testimonials = [
  {
    name: "Hafiz Rahman",
    role: "Creative Director",
    text: "Elite Cuts is on another level. The attention to detail in my fade is unmatched anywhere in KL. It's become my monthly ritual.",
  },
  {
    name: "Daniel Lim",
    role: "Financial Analyst",
    text: "Professional atmosphere, premium service. My straight razor shave here was the best grooming experience I've ever had.",
  },
  {
    name: "Arjun Nair",
    role: "Entrepreneur",
    text: "First visit and I was immediately impressed. The barbers understand exactly what you want without you needing to over-explain.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* ── HERO ── */}
      <section
        className="relative min-h-screen flex items-center overflow-hidden"
        data-ocid="home.hero_section"
      >
        {/* BG image */}
        <div className="absolute inset-0 z-0">
          <img
            src="/assets/generated/barber-hero.dim_1400x800.jpg"
            alt="Elite Cuts interior"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 hero-overlay" />
        </div>

        {/* Content */}
        <div className="relative z-10 container mx-auto px-4 md:px-8 pt-24 pb-20">
          <div className="max-w-2xl">
            <p className="section-label animate-fade-up mb-4">
              Kuala Lumpur · Since 2014
            </p>
            <h1
              className="font-display font-bold text-white animate-fade-up-1"
              style={{
                fontSize: "clamp(3rem, 8vw, 5.5rem)",
                lineHeight: 1.05,
                letterSpacing: "-0.01em",
              }}
            >
              REFINEMENT.
              <br />
              PRECISION.
              <br />
              <span className="gold-text-gradient">TRADITION.</span>
            </h1>
            <p className="mt-6 text-base md:text-lg text-muted-foreground max-w-md animate-fade-up-2">
              Experience grooming at its finest in the heart of Kuala Lumpur.
              Where every cut is a craft and every visit a ceremony.
            </p>
            <div className="flex flex-wrap gap-4 mt-9 animate-fade-up-3">
              <Link
                to="/booking"
                className="btn-primary"
                data-ocid="home.hero_book_button"
              >
                Book Your Experience
              </Link>
              <Link
                to="/services"
                className="btn-outline"
                data-ocid="home.hero_services_button"
              >
                View Services
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5 animate-float opacity-60">
          <span className="text-xs tracking-[0.2em] uppercase font-body text-muted-foreground">
            Scroll
          </span>
          <div className="w-px h-8 bg-gradient-to-b from-primary to-transparent" />
        </div>
      </section>

      {/* ── FEATURED SERVICES ── */}
      <section
        className="bg-background py-20 md:py-24"
        data-ocid="home.services_section"
      >
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-14">
            <p className="section-label mb-3">What We Offer</p>
            <h2 className="section-heading text-balance">Featured Services</h2>
            <div className="gold-divider max-w-xs mx-auto mt-5" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredServices.map((svc, i) => (
              <div
                key={svc.name}
                className={`surface-card rounded-sm p-8 flex flex-col gap-4 animate-fade-up-${Math.min(i + 1, 4) as 1 | 2 | 3 | 4}`}
                data-ocid={`home.service_card.${i + 1}`}
              >
                <div className="w-14 h-14 flex items-center justify-center rounded-sm border border-border text-primary">
                  {svc.icon}
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg text-foreground tracking-wide mb-1">
                    {svc.name}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {svc.desc}
                  </p>
                </div>
                <div className="mt-auto pt-4 border-t border-border flex items-center justify-between">
                  <span className="font-display font-bold text-primary text-lg">
                    {svc.price}
                  </span>
                  <Link
                    to="/booking"
                    className="text-xs font-semibold tracking-[0.1em] uppercase text-primary/70 hover:text-primary transition-smooth"
                    data-ocid={`home.service_book.${i + 1}`}
                  >
                    Book →
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              to="/services"
              className="btn-outline"
              data-ocid="home.all_services_button"
            >
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* ── ABOUT PREVIEW ── */}
      <section
        className="bg-muted/30 py-20 md:py-28 border-y border-border"
        data-ocid="home.about_section"
      >
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
            <div>
              <p className="section-label mb-3">Our Story</p>
              <h2 className="section-heading mb-6">
                A Decade of <span className="gold-text-gradient">Mastery</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Founded in Kuala Lumpur in 2014, Elite Cuts was born from a
                singular passion — the belief that grooming is not a chore but
                an art form. Every barber on our floor has trained for years to
                perfect their craft.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                We blend old-world barbering tradition with modern technique,
                creating a sanctuary where KL's most discerning gentlemen come
                to look and feel their absolute best.
              </p>
              <Link
                to="/about"
                className="btn-outline"
                data-ocid="home.about_link_button"
              >
                Our Story
              </Link>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] rounded-sm overflow-hidden surface-raised">
                <img
                  src="https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=800&q=80"
                  alt="Elite Cuts barber at work"
                  className="w-full h-full object-cover transition-smooth hover:scale-105"
                  loading="lazy"
                />
              </div>
              {/* Floating stat card */}
              <div className="absolute -bottom-5 -left-5 bg-card border border-border px-6 py-4 rounded-sm shadow-elevated">
                <p className="font-display font-bold text-3xl gold-text">10+</p>
                <p className="text-xs text-muted-foreground tracking-widest uppercase mt-1">
                  Years of Excellence
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section
        className="bg-background py-20 md:py-24"
        data-ocid="home.testimonials_section"
      >
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-14">
            <p className="section-label mb-3">Client Praise</p>
            <h2 className="section-heading">What They Say</h2>
            <div className="gold-divider max-w-xs mx-auto mt-5" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div
                key={t.name}
                className="surface-card rounded-sm p-7"
                data-ocid={`home.testimonial.${i + 1}`}
              >
                {/* Stars */}
                <div className="flex gap-0.5 mb-4">
                  {["s1", "s2", "s3", "s4", "s5"].map((sk) => (
                    <svg
                      key={sk}
                      className="w-4 h-4 text-primary"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                      aria-hidden="true"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed mb-5 italic">
                  "{t.text}"
                </p>
                <div className="border-t border-border pt-4">
                  <p className="font-display font-bold text-foreground">
                    {t.name}
                  </p>
                  <p className="text-xs text-muted-foreground tracking-wide">
                    {t.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── GALLERY PREVIEW ── */}
      <section
        className="bg-muted/30 py-20 md:py-24 border-y border-border"
        data-ocid="home.gallery_section"
      >
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-12">
            <p className="section-label mb-3">Portfolio</p>
            <h2 className="section-heading">
              Our <span className="gold-text-gradient">Work</span>
            </h2>
            <div className="gold-divider max-w-xs mx-auto mt-5" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              {
                src: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=600&q=80",
                alt: "Precision fade cut",
              },
              {
                src: "https://images.unsplash.com/photo-1622288432450-277d0fef5ed6?w=600&q=80",
                alt: "Classic pompadour styling",
              },
              {
                src: "https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=600&q=80",
                alt: "Straight razor shave",
              },
              {
                src: "https://images.unsplash.com/photo-1512690459411-b9245aed614b?w=600&q=80",
                alt: "Beard grooming artistry",
              },
              {
                src: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=600&q=80",
                alt: "Barbershop ambience",
              },
              {
                src: "https://images.unsplash.com/photo-1559598467-f8b76c8155d0?w=600&q=80",
                alt: "Clean skin fade",
              },
            ].map((img, i) => (
              <div
                key={img.alt}
                className="group relative aspect-square rounded-sm overflow-hidden surface-raised"
                data-ocid={`home.gallery_preview.${i + 1}`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover transition-smooth group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-smooth flex items-end p-4">
                  <p className="text-xs font-semibold tracking-[0.12em] uppercase text-primary">
                    {img.alt}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              to="/gallery"
              className="btn-outline"
              data-ocid="home.gallery_view_all_button"
            >
              View Full Gallery
            </Link>
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section
        className="relative py-20 md:py-28 overflow-hidden border-y border-border bg-card"
        data-ocid="home.cta_section"
      >
        <div className="absolute inset-0 pointer-events-none">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(ellipse 60% 80% at 50% 50%, oklch(0.74 0.14 78 / 0.06) 0%, transparent 70%)",
            }}
          />
        </div>
        <div className="container mx-auto px-4 md:px-8 text-center relative">
          <p className="section-label mb-4">Reserve Your Chair</p>
          <h2 className="section-heading mb-6 text-balance">
            Ready for Your{" "}
            <span className="gold-text-gradient">Transformation?</span>
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto mb-9 text-sm leading-relaxed">
            Book your appointment today and experience the Elite Cuts
            difference. Walk out with confidence.
          </p>
          <Link
            to="/booking"
            className="btn-primary text-sm"
            data-ocid="home.cta_book_button"
          >
            Book Now — It's Free
          </Link>
        </div>
      </section>
    </>
  );
}
