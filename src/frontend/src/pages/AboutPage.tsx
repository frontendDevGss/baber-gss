import { Link } from "@tanstack/react-router";

const team = [
  {
    name: "Rahim Aziz",
    role: "Master Barber & Founder",
    bio: "20 years of experience across KL, Singapore and London. Trained under award-winning barbers in Savile Row.",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
  },
  {
    name: "Kang Jun Wei",
    role: "Senior Barber",
    bio: "Specialist in textured cuts and Asian hair types. 8 years at Elite Cuts, known for his precision fade technique.",
    img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80",
  },
  {
    name: "Vikram Nair",
    role: "Grooming Specialist",
    bio: "Expert in straight-razor shaving and beard artistry. Certified with the British Master Barbers Association.",
    img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
  },
];

const values = [
  {
    title: "Precision",
    desc: "Every line, every fade, every contour is executed with obsessive attention to detail.",
  },
  {
    title: "Tradition",
    desc: "We honour the time-honoured craft of barbering while embracing modern technique.",
  },
  {
    title: "Discretion",
    desc: "A private, unhurried space where you can relax and leave looking exceptional.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Page header */}
      <section
        className="bg-card border-b border-border pt-28 pb-14"
        data-ocid="about.header_section"
      >
        <div className="container mx-auto px-4 md:px-8">
          <p className="section-label mb-3">Our Story</p>
          <h1 className="section-heading mb-4 max-w-2xl">
            Crafted in KL.
            <br />
            <span className="gold-text-gradient">Refined for You.</span>
          </h1>
          <div className="gold-divider max-w-sm mt-2" />
        </div>
      </section>

      {/* Story */}
      <section className="bg-background py-20" data-ocid="about.story_section">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-14 items-center max-w-5xl mx-auto">
            <div>
              <h2 className="font-display font-bold text-2xl md:text-3xl text-foreground mb-5">
                A Decade of Dedicated Craft
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Elite Cuts opened its doors in Kuala Lumpur in 2014 with a
                straightforward mission: to offer gentlemen a grooming
                experience worthy of their time. Not a quick trim, but a ritual.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We started as a two-chair shop in Jalan Imbi and grew into KL's
                most respected barbershop through word of mouth alone. Our
                clients don't just return — they refer their fathers, brothers
                and business partners.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Today we serve hundreds of discerning gentlemen every month,
                each one treated to the same unhurried, precise experience that
                built our reputation.
              </p>
            </div>
            <div className="relative aspect-[3/4] rounded-sm overflow-hidden surface-raised">
              <img
                src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=600&q=80"
                alt="Elite Cuts barbershop interior"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section
        className="bg-muted/30 border-y border-border py-20"
        data-ocid="about.values_section"
      >
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-12">
            <p className="section-label mb-3">What We Stand For</p>
            <h2 className="section-heading">Our Values</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {values.map((v, i) => (
              <div
                key={v.title}
                className="surface-card rounded-sm p-8 text-center"
                data-ocid={`about.value.${i + 1}`}
              >
                <h3 className="font-display font-bold text-xl gold-text mb-3">
                  {v.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-background py-20" data-ocid="about.team_section">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-12">
            <p className="section-label mb-3">The People Behind the Blades</p>
            <h2 className="section-heading">Meet the Team</h2>
            <div className="gold-divider max-w-xs mx-auto mt-5" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {team.map((member, i) => (
              <div
                key={member.name}
                className="surface-card rounded-sm overflow-hidden group"
                data-ocid={`about.team_member.${i + 1}`}
              >
                <div className="aspect-[3/4] overflow-hidden">
                  <img
                    src={member.img}
                    alt={member.name}
                    className="w-full h-full object-cover transition-smooth group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-display font-bold text-foreground text-lg">
                    {member.name}
                  </h3>
                  <p className="text-xs text-primary tracking-widest uppercase mb-3">
                    {member.role}
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-card border-t border-border py-16 text-center">
        <div className="container mx-auto px-4">
          <h2 className="section-heading mb-5">Come Meet Us in Person</h2>
          <p className="text-muted-foreground mb-8 max-w-md mx-auto text-sm">
            We'd love to welcome you to Elite Cuts. Book your first appointment
            and experience the difference.
          </p>
          <Link
            to="/booking"
            className="btn-primary"
            data-ocid="about.cta_book_button"
          >
            Book an Appointment
          </Link>
        </div>
      </section>
    </>
  );
}
