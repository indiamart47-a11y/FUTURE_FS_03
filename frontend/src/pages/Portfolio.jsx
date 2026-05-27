import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight, Quote, Star } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Northwind AI · Rebrand & Site",
    category: "Brand · Web",
    year: "2025",
    img: "https://static.prod-images.emergentagent.com/jobs/fb7c535b-ac6d-428d-be4e-3f06dd5a3b33/images/91a83f9ccba2f2df7affa68776fc3ee104d84b7e398cdeb4a94643b56c298027.png",
    span: "lg:col-span-8 lg:row-span-2",
    description: "Series-B AI infrastructure rebrand. Lifted demo bookings 218% in 90 days.",
  },
  {
    id: 2,
    title: "Pearl OS · Product Design",
    category: "Product",
    year: "2025",
    img: "https://images.pexels.com/photos/12936940/pexels-photo-12936940.jpeg",
    span: "lg:col-span-4",
  },
  {
    id: 3,
    title: "Mantle · iOS App",
    category: "Mobile",
    year: "2024",
    img: "https://images.unsplash.com/photo-1697292859784-c319e612ea15",
    span: "lg:col-span-4",
  },
  {
    id: 4,
    title: "Halcyon · Brand System",
    category: "Brand",
    year: "2024",
    img: "https://images.pexels.com/photos/6322366/pexels-photo-6322366.jpeg",
    span: "lg:col-span-6",
  },
  {
    id: 5,
    title: "Studio Ren · Launch Film",
    category: "Motion",
    year: "2024",
    img: "https://images.unsplash.com/photo-1664817559603-3831ba34c112",
    span: "lg:col-span-6",
  },
  {
    id: 6,
    title: "Atlas · Marketing Site",
    category: "Web",
    year: "2023",
    img: "https://static.prod-images.emergentagent.com/jobs/fb7c535b-ac6d-428d-be4e-3f06dd5a3b33/images/156780a6682b30fb61532d2c8242271da13255eea823d49404d935963c7ed300.png",
    span: "lg:col-span-12",
  },
];

const categories = ["All", "Brand", "Web", "Product", "Mobile", "Motion"];

const testimonials = [
  {
    quote:
      "Luma rebuilt our marketing site and lifted demo bookings by 218% in one quarter. They feel like an internal team — except more talented.",
    author: "Sasha Mendelson",
    role: "VP Marketing, Northwind AI",
    rating: 5,
  },
  {
    quote:
      "Every detail is intentional. The brand system they delivered now powers our entire product surface, ads, and packaging.",
    author: "Jules Okafor",
    role: "Founder, Mantle",
    rating: 5,
  },
  {
    quote:
      "I've worked with five design agencies in 12 years. Luma is the only one that delivered on time, on scope, and exceeded the brief.",
    author: "Daniel Cho",
    role: "CEO, Pearl OS",
    rating: 5,
  },
  {
    quote:
      "They re-wrote our pricing page in a single sprint and conversion jumped 41% the next week. Worth every dollar.",
    author: "Eve Ramirez",
    role: "Growth Lead, Halcyon",
    rating: 5,
  },
];

export default function Portfolio() {
  const [filter, setFilter] = useState("All");
  const filtered = useMemo(() => {
    if (filter === "All") return projects;
    return projects.filter((p) => p.category.includes(filter));
  }, [filter]);

  return (
    <div data-testid="portfolio-page">
      <section className="mx-auto max-w-7xl px-6 pt-16 pb-12 lg:px-10 lg:pt-24 lg:pb-16">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
          [ Selected work ]
        </p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mt-8 max-w-5xl font-display text-5xl font-black leading-[0.95] tracking-tighter sm:text-6xl lg:text-7xl"
        >
          Recent projects.
          <br />
          <span className="italic font-light text-muted-foreground">Real outcomes.</span>
        </motion.h1>

        <div className="mt-12 flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              data-testid={`portfolio-filter-${c.toLowerCase()}`}
              onClick={() => setFilter(c)}
              className={`rounded-full border px-5 py-2 text-sm font-medium transition-all ${
                filter === c
                  ? "border-foreground bg-foreground text-background"
                  : "border-border text-muted-foreground hover:border-foreground/40 hover:text-foreground"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </section>

      {/* GRID */}
      <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-10 lg:pb-32">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:auto-rows-[280px]">
          <AnimatePresence mode="popLayout">
            {filtered.map((p, i) => (
              <motion.div
                key={p.id}
                layout
                data-testid={`portfolio-item-${p.id}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className={`group relative overflow-hidden rounded-2xl border border-border bg-card ${p.span}`}
              >
                <img
                  src={p.img}
                  alt={p.title}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 transition-opacity group-hover:opacity-100" />
                <div className="absolute inset-0 flex flex-col justify-end p-8">
                  <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-white/70">
                    <span>{p.category}</span>
                    <span>·</span>
                    <span>{p.year}</span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    {p.title}
                  </h3>
                  {p.description && (
                    <p className="mt-2 max-w-md text-sm text-white/80 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                      {p.description}
                    </p>
                  )}
                  <div className="mt-4 inline-flex w-fit items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-medium text-white backdrop-blur-md transition-all group-hover:gap-3 group-hover:bg-white/20">
                    View case study
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="border-y border-border bg-secondary/30">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
            [ Voices ]
          </p>
          <h2 className="mt-6 max-w-3xl font-display text-4xl font-black tracking-tighter sm:text-5xl">
            What founders say
            <br />
            <span className="italic font-light text-muted-foreground">after we ship.</span>
          </h2>
          <div className="mt-16 grid gap-6 md:grid-cols-2">
            {testimonials.map((t, i) => (
              <motion.figure
                key={i}
                data-testid={`portfolio-testimonial-${i}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (i % 2) * 0.1 }}
                className="rounded-2xl border border-border bg-card p-10"
              >
                <div className="flex items-center justify-between">
                  <Quote className="h-7 w-7 text-muted-foreground" />
                  <div className="flex gap-1">
                    {Array.from({ length: t.rating }).map((_, k) => (
                      <Star key={k} className="h-4 w-4 fill-foreground text-foreground" />
                    ))}
                  </div>
                </div>
                <blockquote className="mt-6 font-display text-xl font-medium leading-snug tracking-tight">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-8 flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-gradient-to-br from-foreground/30 to-foreground/5" />
                  <div>
                    <p className="text-sm font-semibold">{t.author}</p>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                  </div>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
        <div className="flex flex-col items-start gap-6 rounded-2xl border border-border bg-card p-12 lg:flex-row lg:items-center lg:justify-between lg:p-16">
          <h3 className="max-w-2xl font-display text-3xl font-black tracking-tighter sm:text-4xl">
            Your project, next on this page.
          </h3>
          <Link
            to="/contact"
            data-testid="portfolio-cta-button"
            className="group inline-flex items-center gap-2 rounded-full bg-foreground px-7 py-4 text-sm font-semibold text-background transition-all hover:gap-3"
          >
            Start the brief
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
          </Link>
        </div>
      </section>
    </div>
  );
}
