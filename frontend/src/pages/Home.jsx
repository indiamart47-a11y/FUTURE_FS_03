import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Sparkles,
  Layers,
  Cpu,
  Palette,
  Quote,
} from "lucide-react";

const HERO_BG =
  "https://static.prod-images.emergentagent.com/jobs/fb7c535b-ac6d-428d-be4e-3f06dd5a3b33/images/156780a6682b30fb61532d2c8242271da13255eea823d49404d935963c7ed300.png";
const DASHBOARD_MOCK =
  "https://static.prod-images.emergentagent.com/jobs/fb7c535b-ac6d-428d-be4e-3f06dd5a3b33/images/91a83f9ccba2f2df7affa68776fc3ee104d84b7e398cdeb4a94643b56c298027.png";

const stats = [
  { label: "Projects shipped", value: "147" },
  { label: "Avg. client lift", value: "3.2×" },
  { label: "Industry awards", value: "12" },
  { label: "Years of craft", value: "08" },
];

const services = [
  {
    icon: Palette,
    title: "Brand & Identity",
    desc: "Foundational systems — wordmarks, motion logos, brand books — built for scale.",
  },
  {
    icon: Layers,
    title: "Web & Product",
    desc: "Marketing sites, dashboards, and product UI engineered around conversion and clarity.",
  },
  {
    icon: Cpu,
    title: "Engineering",
    desc: "Performant React / Next builds. Headless commerce. Bespoke APIs and integrations.",
  },
];

const testimonialPreviews = [
  {
    quote:
      "Luma rebuilt our marketing site and lifted demo bookings by 218% in one quarter. They feel like an internal team — except more talented.",
    author: "Sasha Mendelson",
    role: "VP Marketing, Northwind AI",
  },
  {
    quote:
      "Every detail is intentional. The brand system they delivered now powers our entire product surface, ads, and packaging.",
    author: "Jules Okafor",
    role: "Founder, Mantle",
  },
];

const partners = ["Northwind", "Mantle", "Pearl OS", "Halcyon", "Studio Ren", "Atlas", "Forge", "Quill"];

export default function Home() {
  return (
    <div data-testid="home-page">
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img
            src={HERO_BG}
            alt=""
            className="h-full w-full object-cover opacity-40 dark:opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background" />
        </div>

        <div className="mx-auto max-w-7xl px-6 pt-24 pb-32 lg:px-10 lg:pt-32 lg:pb-44">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground"
          >
            <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_2px_rgba(52,211,153,0.6)]" />
            Booking Q3 · 2 slots open
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="mt-8 max-w-5xl font-display text-5xl font-black leading-[0.95] tracking-tighter sm:text-6xl lg:text-7xl xl:text-8xl"
          >
            We design ambitious
            <br />
            <span className="italic font-light text-muted-foreground">brands</span> that move
            <br />
            <span className="relative">
              the market.
              <svg
                className="absolute -bottom-4 left-0 w-full"
                viewBox="0 0 400 12"
                fill="none"
              >
                <path
                  d="M2 9C80 3 200 3 398 9"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-10 max-w-2xl text-lg leading-relaxed text-muted-foreground"
          >
            Luma is an independent design & engineering studio for founders who refuse to look
            like everyone else. We craft identity systems, product interfaces, and marketing
            experiences that compound in value.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Link
              to="/contact"
              data-testid="hero-primary-cta"
              className="group inline-flex items-center gap-2 rounded-full bg-foreground px-7 py-4 text-sm font-semibold text-background transition-all hover:gap-3"
            >
              Start a project
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
            </Link>
            <Link
              to="/portfolio"
              data-testid="hero-secondary-cta"
              className="inline-flex items-center gap-2 rounded-full border border-border px-7 py-4 text-sm font-semibold transition-colors hover:bg-accent"
            >
              See selected work
            </Link>
          </motion.div>
        </div>

        {/* Marquee partners */}
        <div className="relative border-y border-border bg-background/50 py-8 backdrop-blur-sm">
          <div className="flex overflow-hidden">
            <div className="flex shrink-0 animate-marquee gap-16 pr-16">
              {[...partners, ...partners].map((p, i) => (
                <span
                  key={i}
                  className="font-display text-2xl font-light tracking-tight text-muted-foreground"
                >
                  {p}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES BENTO */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
              [ What we do ]
            </p>
            <h2 className="mt-6 font-display text-4xl font-black tracking-tighter sm:text-5xl lg:text-6xl">
              Three disciplines.
              <br />
              <span className="italic font-light text-muted-foreground">One studio.</span>
            </h2>
            <p className="mt-6 max-w-md text-muted-foreground">
              We work as an embedded partner — not a vendor. Strategy, design, and engineering
              under a single roof, billed on outcomes.
            </p>
            <Link
              to="/services"
              data-testid="home-services-link"
              className="mt-8 inline-flex items-center gap-2 border-b border-foreground pb-1 text-sm font-semibold transition-all hover:gap-3"
            >
              Explore services <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-4 lg:col-span-7">
            {services.map((s, i) => (
              <motion.div
                key={s.title}
                data-testid={`home-service-card-${i}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group flex items-start gap-6 rounded-2xl border border-border bg-card p-8 transition-all hover:-translate-y-1 hover:border-foreground/30"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-border bg-secondary transition-colors group-hover:border-foreground/30">
                  <s.icon className="h-6 w-6" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-2xl font-bold tracking-tight">{s.title}</h3>
                    <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-all group-hover:rotate-45 group-hover:text-foreground" />
                  </div>
                  <p className="mt-2 text-muted-foreground">{s.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="border-y border-border bg-secondary/30">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-border lg:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              data-testid={`stat-card-${i}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="px-6 py-12 lg:px-10 lg:py-16 border-t lg:border-t-0 first:border-t-0 [&:nth-child(2)]:border-t-0"
            >
              <p className="font-display text-5xl font-black tracking-tighter lg:text-6xl">
                {s.value}
              </p>
              <p className="mt-3 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
                {s.label}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* PLATFORM PREVIEW */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
              [ Built-in client portal ]
            </p>
            <h2 className="mt-6 font-display text-4xl font-black tracking-tighter sm:text-5xl">
              Project visibility,
              <br />
              <span className="italic font-light text-muted-foreground">without the chaos.</span>
            </h2>
            <p className="mt-6 text-muted-foreground">
              Every engagement gets a private dashboard with real-time progress, deliverables,
              shared notes, and milestone billing — so you always know what we&apos;re shipping next.
            </p>
            <ul className="mt-8 space-y-3 text-sm">
              {[
                "Async-first communication",
                "Weekly Loom video updates",
                "Source files transferred on day 1",
                "Fixed scope, fixed price, no surprises",
              ].map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-foreground" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <div className="absolute -inset-6 rounded-3xl bg-gradient-to-tr from-foreground/5 to-transparent blur-2xl" />
            <img
              src={DASHBOARD_MOCK}
              alt="Luma client dashboard mockup"
              className="relative w-full rounded-2xl border border-border object-cover shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* TESTIMONIAL PREVIEW */}
      <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-10 lg:pb-32">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
          [ Trusted by founders ]
        </p>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {testimonialPreviews.map((t, i) => (
            <motion.figure
              key={i}
              data-testid={`home-testimonial-${i}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="rounded-2xl border border-border bg-card p-10"
            >
              <Quote className="h-7 w-7 text-muted-foreground" />
              <blockquote className="mt-6 font-display text-2xl font-medium leading-snug tracking-tight">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-foreground/20 to-foreground/5" />
                <div>
                  <p className="text-sm font-semibold">{t.author}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-10 lg:pb-32">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-secondary/60 p-12 lg:p-20">
          <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-foreground/5 blur-3xl" />
          <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-foreground/5 blur-3xl" />
          <div className="relative flex flex-col items-start gap-8 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="max-w-2xl font-display text-4xl font-black leading-[1.05] tracking-tighter sm:text-5xl lg:text-6xl">
              Tell us what you&apos;re building. We&apos;ll tell you how to make it inevitable.
            </h2>
            <Link
              to="/contact"
              data-testid="home-bottom-cta"
              className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-foreground px-8 py-4 text-sm font-semibold text-background transition-all hover:gap-3"
            >
              Book a discovery call
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
