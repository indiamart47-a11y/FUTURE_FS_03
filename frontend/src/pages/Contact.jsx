import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, MessageCircle, Instagram, Twitter, Linkedin, Dribbble, Loader2, Send } from "lucide-react";
import { toast } from "sonner";
import api, { formatApiErrorDetail } from "@/lib/api";

const services = [
  "Brand Identity",
  "Web Design",
  "Product Design",
  "Motion & 3D",
  "Marketing Campaign",
  "Strategy / Workshop",
  "Other",
];

const budgets = ["< $10k", "$10k – $25k", "$25k – $50k", "$50k – $100k", "$100k+"];

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "",
    budget: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const onChange = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in your name, email, and a short message.");
      return;
    }
    setSubmitting(true);
    try {
      await api.post("/leads", form);
      setDone(true);
      toast.success("Brief received. We'll be in touch within 24h.");
    } catch (err) {
      toast.error(formatApiErrorDetail(err.response?.data?.detail) || "Submission failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div data-testid="contact-page">
      <section className="mx-auto max-w-7xl px-6 pt-16 pb-12 lg:px-10 lg:pt-24 lg:pb-16">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
          [ Start a project ]
        </p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mt-8 max-w-5xl font-display text-5xl font-black leading-[0.95] tracking-tighter sm:text-6xl lg:text-7xl"
        >
          Tell us what
          <br />
          you&apos;re building.
        </motion.h1>
        <p className="mt-8 max-w-2xl text-lg text-muted-foreground">
          We typically reply within one business day. If it&apos;s a fit, we&apos;ll send a calendar
          link to talk through scope, timing, and pricing.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-10 lg:pb-32">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* FORM */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-border bg-card p-8 lg:p-12">
              {done ? (
                <div data-testid="contact-success" className="flex min-h-[400px] flex-col items-center justify-center text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-500">
                    <Send className="h-7 w-7" />
                  </div>
                  <h2 className="mt-6 font-display text-3xl font-black tracking-tighter">
                    Brief received.
                  </h2>
                  <p className="mt-3 max-w-md text-muted-foreground">
                    Thanks {form.name?.split(" ")[0] || "friend"}. We&apos;ll respond within 24
                    hours from <span className="text-foreground">hello@lumastudio.com</span>.
                  </p>
                  <button
                    data-testid="contact-reset-button"
                    onClick={() => {
                      setDone(false);
                      setForm({ name: "", email: "", phone: "", company: "", service: "", budget: "", message: "" });
                    }}
                    className="mt-8 rounded-full border border-border px-6 py-3 text-sm font-medium hover:bg-accent"
                  >
                    Send another
                  </button>
                </div>
              ) : (
                <form onSubmit={onSubmit} data-testid="contact-form" className="space-y-6">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Your name" required>
                      <input
                        type="text"
                        value={form.name}
                        onChange={onChange("name")}
                        data-testid="contact-input-name"
                        required
                        className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-foreground"
                        placeholder="Jane Doe"
                      />
                    </Field>
                    <Field label="Email" required>
                      <input
                        type="email"
                        value={form.email}
                        onChange={onChange("email")}
                        data-testid="contact-input-email"
                        required
                        className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-foreground"
                        placeholder="jane@company.com"
                      />
                    </Field>
                    <Field label="Phone (optional)">
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={onChange("phone")}
                        data-testid="contact-input-phone"
                        className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-foreground"
                        placeholder="+1 555 0182"
                      />
                    </Field>
                    <Field label="Company">
                      <input
                        type="text"
                        value={form.company}
                        onChange={onChange("company")}
                        data-testid="contact-input-company"
                        className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-foreground"
                        placeholder="Acme Inc."
                      />
                    </Field>
                    <Field label="Service">
                      <select
                        value={form.service}
                        onChange={onChange("service")}
                        data-testid="contact-input-service"
                        className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-foreground"
                      >
                        <option value="">Choose…</option>
                        {services.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </Field>
                    <Field label="Budget">
                      <select
                        value={form.budget}
                        onChange={onChange("budget")}
                        data-testid="contact-input-budget"
                        className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-foreground"
                      >
                        <option value="">Choose…</option>
                        {budgets.map((b) => (
                          <option key={b} value={b}>
                            {b}
                          </option>
                        ))}
                      </select>
                    </Field>
                  </div>
                  <Field label="Project brief" required>
                    <textarea
                      rows={5}
                      value={form.message}
                      onChange={onChange("message")}
                      data-testid="contact-input-message"
                      required
                      className="w-full resize-none rounded-lg border border-input bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-foreground"
                      placeholder="What are you building, what's the timeline, and what does success look like?"
                    />
                  </Field>
                  <button
                    type="submit"
                    disabled={submitting}
                    data-testid="contact-submit-button"
                    className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-foreground px-7 py-4 text-sm font-semibold text-background transition-all hover:gap-3 disabled:opacity-50 sm:w-auto"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Sending…
                      </>
                    ) : (
                      <>
                        Send the brief
                        <Send className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* SIDEBAR */}
          <div className="space-y-6 lg:col-span-5">
            <InfoBlock icon={Mail} label="Email" value="hello@lumastudio.com" href="mailto:hello@lumastudio.com" testid="contact-email" />
            <InfoBlock icon={Phone} label="Phone" value="+1 (415) 555-0182" href="tel:+14155550182" testid="contact-phone" />
            <InfoBlock icon={MessageCircle} label="WhatsApp" value="Chat instantly" href="https://wa.me/14155550182" testid="contact-whatsapp" />
            <InfoBlock icon={MapPin} label="Studio" value="Mission District, San Francisco" testid="contact-address" />

            <div className="rounded-2xl border border-border bg-card p-6">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
                Follow the studio
              </p>
              <div className="mt-4 flex gap-2">
                {[
                  { Icon: Instagram, href: "https://instagram.com", id: "ig" },
                  { Icon: Twitter, href: "https://twitter.com", id: "tw" },
                  { Icon: Linkedin, href: "https://linkedin.com", id: "li" },
                  { Icon: Dribbble, href: "https://dribbble.com", id: "dr" },
                ].map(({ Icon, href, id }) => (
                  <a
                    key={id}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid={`contact-social-${id}`}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border transition-colors hover:bg-accent"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>

            {/* Map */}
            <div className="overflow-hidden rounded-2xl border border-border" data-testid="contact-map">
              <iframe
                title="Luma Studio location"
                src="https://www.google.com/maps?q=Mission+District,+San+Francisco&output=embed"
                className="h-[280px] w-full border-0 grayscale"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function Field({ label, required, children }) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-medium uppercase tracking-[0.15em] text-muted-foreground">
        {label} {required && <span className="text-foreground">*</span>}
      </span>
      {children}
    </label>
  );
}

function InfoBlock({ icon: Icon, label, value, href, testid }) {
  const inner = (
    <>
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-border bg-secondary">
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">{label}</p>
        <p className="mt-1 text-base font-medium">{value}</p>
      </div>
    </>
  );
  return href ? (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      data-testid={testid}
      className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-foreground/30"
    >
      {inner}
    </a>
  ) : (
    <div data-testid={testid} className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5">
      {inner}
    </div>
  );
}
