import { Link } from "@tanstack/react-router";
import { useState } from "react";

const services = [
  "Classic Cut",
  "Clipper Cut",
  "Textured Cut",
  "Signature Hot Towel Shave",
  "Head Shave",
  "Shape Up / Edge Up",
  "Beard Trim & Shape",
  "Beard Design",
  "The Full Gentleman Package",
  "The Executive Package",
];

const timeSlots = [
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "12:00 PM",
  "12:30 PM",
  "1:00 PM",
  "1:30 PM",
  "2:00 PM",
  "2:30 PM",
  "3:00 PM",
  "3:30 PM",
  "4:00 PM",
  "4:30 PM",
  "5:00 PM",
  "6:00 PM",
  "6:30 PM",
  "7:00 PM",
  "7:30 PM",
  "8:00 PM",
];

type FormData = {
  name: string;
  phone: string;
  email: string;
  service: string;
  date: string;
  time: string;
  notes: string;
};

type FormErrors = Partial<Record<keyof FormData, string>>;

export default function BookingPage() {
  const [form, setForm] = useState<FormData>({
    name: "",
    phone: "",
    email: "",
    service: "",
    date: "",
    time: "",
    notes: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): boolean => {
    const e: FormErrors = {};
    if (!form.name.trim()) e.name = "Your name is required.";
    if (!form.phone.trim()) e.phone = "Phone number is required.";
    if (!form.service) e.service = "Please select a service.";
    if (!form.date) e.date = "Please select a date.";
    if (!form.time) e.time = "Please select a time slot.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (field: keyof FormData, value: string) => {
    setForm((f) => ({ ...f, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  };

  const handleSubmit = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (validate()) setSubmitted(true);
  };

  // Minimum date = today
  const today = new Date().toISOString().split("T")[0];

  if (submitted) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4 pt-24">
        <div
          className="surface-card rounded-sm p-10 max-w-md w-full text-center"
          data-ocid="booking.success_state"
        >
          <div className="w-14 h-14 rounded-sm border border-primary flex items-center justify-center mx-auto mb-6">
            <svg
              className="w-7 h-7 text-primary"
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
          <h2 className="font-display font-bold text-2xl text-foreground mb-3">
            Booking Confirmed
          </h2>
          <p className="text-sm text-muted-foreground mb-2">
            Thank you, <strong className="text-foreground">{form.name}</strong>.
            Your appointment for{" "}
            <strong className="text-primary">{form.service}</strong> on{" "}
            <strong className="text-foreground">{form.date}</strong> at{" "}
            <strong className="text-foreground">{form.time}</strong> has been
            received.
          </p>
          <p className="text-xs text-muted-foreground/60 mt-2 mb-8">
            We'll send a confirmation to {form.phone} shortly.
          </p>
          <Link
            to="/"
            className="btn-outline text-sm"
            data-ocid="booking.back_home_button"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Header */}
      <section
        className="bg-card border-b border-border pt-28 pb-12"
        data-ocid="booking.header_section"
      >
        <div className="container mx-auto px-4 md:px-8">
          <p className="section-label mb-3">Reserve Your Chair</p>
          <h1 className="section-heading mb-2">
            Book an <span className="gold-text-gradient">Appointment</span>
          </h1>
          <div className="gold-divider max-w-xs mt-4" />
        </div>
      </section>

      {/* Form */}
      <section
        className="bg-background py-16 md:py-20"
        data-ocid="booking.form_section"
      >
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-2xl mx-auto">
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              {/* Name + Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="booking-name"
                    className="text-xs font-semibold tracking-[0.12em] uppercase text-muted-foreground"
                  >
                    Full Name <span className="text-primary">*</span>
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    autoComplete="name"
                    placeholder="Ahmad Faizal"
                    value={form.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    className="bg-card border border-input rounded-sm px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:ring-1 focus:ring-ring transition-smooth"
                    data-ocid="booking.name_input"
                    aria-required="true"
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "name-error" : undefined}
                  />
                  {errors.name && (
                    <p
                      id="name-error"
                      className="text-xs text-destructive mt-0.5"
                      data-ocid="booking.name_field_error"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="booking-phone"
                    className="text-xs font-semibold tracking-[0.12em] uppercase text-muted-foreground"
                  >
                    Phone Number <span className="text-primary">*</span>
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="+60 12 345 6789"
                    value={form.phone}
                    onChange={(e) => handleChange("phone", e.target.value)}
                    className="bg-card border border-input rounded-sm px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:ring-1 focus:ring-ring transition-smooth"
                    data-ocid="booking.phone_input"
                    aria-required="true"
                    aria-invalid={!!errors.phone}
                    aria-describedby={errors.phone ? "phone-error" : undefined}
                  />
                  {errors.phone && (
                    <p
                      id="phone-error"
                      className="text-xs text-destructive mt-0.5"
                      data-ocid="booking.phone_field_error"
                    >
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              {/* Email */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="booking-email"
                  className="text-xs font-semibold tracking-[0.12em] uppercase text-muted-foreground"
                >
                  Email Address{" "}
                  <span className="text-muted-foreground/40 text-xs normal-case tracking-normal">
                    (optional)
                  </span>
                </label>
                <input
                  id="booking-email"
                  type="email"
                  autoComplete="email"
                  placeholder="ahmad@email.com"
                  value={form.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                  className="bg-card border border-input rounded-sm px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:ring-1 focus:ring-ring transition-smooth"
                  data-ocid="booking.email_input"
                />
              </div>

              {/* Service */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="booking-service"
                  className="text-xs font-semibold tracking-[0.12em] uppercase text-muted-foreground"
                >
                  Service <span className="text-primary">*</span>
                </label>
                <select
                  id="booking-service"
                  value={form.service}
                  onChange={(e) => handleChange("service", e.target.value)}
                  className="bg-card border border-input rounded-sm px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-ring transition-smooth appearance-none cursor-pointer"
                  data-ocid="booking.service_select"
                  aria-required="true"
                  aria-invalid={!!errors.service}
                >
                  <option value="" disabled>
                    Select a service…
                  </option>
                  {services.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
                {errors.service && (
                  <p
                    className="text-xs text-destructive mt-0.5"
                    data-ocid="booking.service_field_error"
                  >
                    {errors.service}
                  </p>
                )}
              </div>

              {/* Date + Time */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="booking-date"
                    className="text-xs font-semibold tracking-[0.12em] uppercase text-muted-foreground"
                  >
                    Preferred Date <span className="text-primary">*</span>
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    min={today}
                    value={form.date}
                    onChange={(e) => handleChange("date", e.target.value)}
                    className="bg-card border border-input rounded-sm px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-ring transition-smooth cursor-pointer"
                    data-ocid="booking.date_input"
                    aria-required="true"
                  />
                  {errors.date && (
                    <p
                      className="text-xs text-destructive mt-0.5"
                      data-ocid="booking.date_field_error"
                    >
                      {errors.date}
                    </p>
                  )}
                </div>
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="booking-time"
                    className="text-xs font-semibold tracking-[0.12em] uppercase text-muted-foreground"
                  >
                    Preferred Time <span className="text-primary">*</span>
                  </label>
                  <select
                    id="booking-time"
                    value={form.time}
                    onChange={(e) => handleChange("time", e.target.value)}
                    className="bg-card border border-input rounded-sm px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-ring transition-smooth appearance-none cursor-pointer"
                    data-ocid="booking.time_select"
                    aria-required="true"
                  >
                    <option value="" disabled>
                      Select time…
                    </option>
                    {timeSlots.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                  {errors.time && (
                    <p
                      className="text-xs text-destructive mt-0.5"
                      data-ocid="booking.time_field_error"
                    >
                      {errors.time}
                    </p>
                  )}
                </div>
              </div>

              {/* Notes */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="booking-notes"
                  className="text-xs font-semibold tracking-[0.12em] uppercase text-muted-foreground"
                >
                  Additional Notes{" "}
                  <span className="text-muted-foreground/40 text-xs normal-case tracking-normal">
                    (optional)
                  </span>
                </label>
                <textarea
                  id="booking-notes"
                  rows={3}
                  placeholder="Any specific requests or preferences…"
                  value={form.notes}
                  onChange={(e) => handleChange("notes", e.target.value)}
                  className="bg-card border border-input rounded-sm px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:ring-1 focus:ring-ring transition-smooth resize-none"
                  data-ocid="booking.notes_textarea"
                />
              </div>

              <button
                type="submit"
                className="btn-primary w-full justify-center py-4 mt-2"
                data-ocid="booking.submit_button"
              >
                Confirm Booking
              </button>

              <p className="text-xs text-center text-muted-foreground/50 mt-2">
                We'll confirm your appointment via WhatsApp or phone within 2
                hours.
              </p>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
