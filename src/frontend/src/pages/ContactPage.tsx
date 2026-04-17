import { Link } from "@tanstack/react-router";
import { useState } from "react";

type ContactForm = {
  name: string;
  phone: string;
  email: string;
  message: string;
};
type ContactErrors = Partial<Record<keyof ContactForm, string>>;

export default function ContactPage() {
  const [form, setForm] = useState<ContactForm>({
    name: "",
    phone: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<ContactErrors>({});
  const [sent, setSent] = useState(false);

  const validate = (): boolean => {
    const e: ContactErrors = {};
    if (!form.name.trim()) e.name = "Name is required.";
    if (!form.message.trim()) e.message = "Please write a message.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (field: keyof ContactForm, value: string) => {
    setForm((f) => ({ ...f, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  };

  const handleSubmit = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (validate()) setSent(true);
  };

  const contactDetails = [
    {
      icon: (
        <svg
          className="w-5 h-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
          />
        </svg>
      ),
      label: "Visit Us",
      value: "Lot 12, Jalan Imbi\n55100 Kuala Lumpur, Malaysia",
    },
    {
      icon: (
        <svg
          className="w-5 h-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 6.75z"
          />
        </svg>
      ),
      label: "Call Us",
      value: "+603 1234 5678",
      href: "tel:+60312345678",
    },
    {
      icon: (
        <svg
          className="w-5 h-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
          />
        </svg>
      ),
      label: "Email Us",
      value: "hello@elitecuts.my",
      href: "mailto:hello@elitecuts.my",
    },
    {
      icon: (
        <svg
          className="w-5 h-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
      label: "Opening Hours",
      value: "Mon – Sat: 10:00 AM – 9:00 PM\nSunday: 11:00 AM – 7:00 PM",
    },
  ];

  return (
    <>
      {/* Header */}
      <section
        className="bg-card border-b border-border pt-28 pb-12"
        data-ocid="contact.header_section"
      >
        <div className="container mx-auto px-4 md:px-8">
          <p className="section-label mb-3">Get in Touch</p>
          <h1 className="section-heading mb-2">
            Contact <span className="gold-text-gradient">Us</span>
          </h1>
          <div className="gold-divider max-w-xs mt-4" />
        </div>
      </section>

      <section
        className="bg-background py-16 md:py-20"
        data-ocid="contact.main_section"
      >
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-14 max-w-5xl mx-auto">
            {/* Contact info */}
            <div>
              <h2 className="font-display font-bold text-2xl text-foreground mb-6">
                Find Us in KL
              </h2>
              <div className="space-y-6 mb-10">
                {contactDetails.map((d) => (
                  <div key={d.label} className="flex gap-4">
                    <div className="w-10 h-10 flex-shrink-0 flex items-center justify-center rounded-sm border border-border text-primary">
                      {d.icon}
                    </div>
                    <div>
                      <p className="text-xs font-semibold tracking-[0.12em] uppercase text-muted-foreground mb-1">
                        {d.label}
                      </p>
                      {d.href ? (
                        <a
                          href={d.href}
                          className="text-sm text-foreground hover:text-primary transition-smooth whitespace-pre-line"
                        >
                          {d.value}
                        </a>
                      ) : (
                        <p className="text-sm text-foreground whitespace-pre-line">
                          {d.value}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Map placeholder */}
              <div
                className="aspect-video rounded-sm overflow-hidden surface-raised flex items-center justify-center border border-border"
                data-ocid="contact.map_placeholder"
              >
                <div className="text-center">
                  <svg
                    className="w-10 h-10 text-primary mx-auto mb-2 opacity-60"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
                    />
                  </svg>
                  <p className="text-xs text-muted-foreground">
                    Lot 12, Jalan Imbi, KL
                  </p>
                </div>
              </div>
            </div>

            {/* Contact form */}
            <div data-ocid="contact.form_section">
              {sent ? (
                <div
                  className="surface-card rounded-sm p-10 text-center h-full flex flex-col items-center justify-center gap-4"
                  data-ocid="contact.success_state"
                >
                  <div className="w-12 h-12 border border-primary rounded-sm flex items-center justify-center">
                    <svg
                      className="w-6 h-6 text-primary"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <h3 className="font-display font-bold text-xl text-foreground">
                    Message Sent!
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    We'll get back to you within 24 hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSent(false);
                      setForm({ name: "", phone: "", email: "", message: "" });
                    }}
                    className="btn-outline text-sm mt-2"
                    data-ocid="contact.send_another_button"
                  >
                    Send Another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <h2 className="font-display font-bold text-2xl text-foreground mb-2">
                    Send a Message
                  </h2>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-name"
                      className="text-xs font-semibold tracking-[0.12em] uppercase text-muted-foreground"
                    >
                      Name <span className="text-primary">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      autoComplete="name"
                      placeholder="Your name"
                      value={form.name}
                      onChange={(e) => handleChange("name", e.target.value)}
                      className="bg-card border border-input rounded-sm px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:ring-1 focus:ring-ring transition-smooth"
                      data-ocid="contact.name_input"
                      aria-required="true"
                      aria-invalid={!!errors.name}
                    />
                    {errors.name && (
                      <p
                        className="text-xs text-destructive"
                        data-ocid="contact.name_field_error"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="contact-phone"
                        className="text-xs font-semibold tracking-[0.12em] uppercase text-muted-foreground"
                      >
                        Phone
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="+60 12 345 6789"
                        value={form.phone}
                        onChange={(e) => handleChange("phone", e.target.value)}
                        className="bg-card border border-input rounded-sm px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:ring-1 focus:ring-ring transition-smooth"
                        data-ocid="contact.phone_input"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="contact-email"
                        className="text-xs font-semibold tracking-[0.12em] uppercase text-muted-foreground"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        autoComplete="email"
                        placeholder="you@email.com"
                        value={form.email}
                        onChange={(e) => handleChange("email", e.target.value)}
                        className="bg-card border border-input rounded-sm px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:ring-1 focus:ring-ring transition-smooth"
                        data-ocid="contact.email_input"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-message"
                      className="text-xs font-semibold tracking-[0.12em] uppercase text-muted-foreground"
                    >
                      Message <span className="text-primary">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      placeholder="How can we help you?"
                      value={form.message}
                      onChange={(e) => handleChange("message", e.target.value)}
                      className="bg-card border border-input rounded-sm px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:ring-1 focus:ring-ring transition-smooth resize-none"
                      data-ocid="contact.message_textarea"
                      aria-required="true"
                      aria-invalid={!!errors.message}
                    />
                    {errors.message && (
                      <p
                        className="text-xs text-destructive"
                        data-ocid="contact.message_field_error"
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="btn-primary w-full justify-center py-4"
                    data-ocid="contact.submit_button"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Booking CTA */}
      <section className="bg-card border-t border-border py-14 text-center">
        <div className="container mx-auto px-4">
          <p className="text-sm text-muted-foreground mb-4">
            Prefer to book directly?
          </p>
          <Link
            to="/booking"
            className="btn-primary"
            data-ocid="contact.book_now_button"
          >
            Book an Appointment
          </Link>
        </div>
      </section>
    </>
  );
}
