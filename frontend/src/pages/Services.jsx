import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight, Check, Palette, Layers, Cpu, Sparkles, Megaphone, Lightbulb } from "lucide-react";

const services = [
  {
    icon: Palette,
    title: "Brand Identity",
    desc: "Wordmarks, motion logos, typography systems, color theory, and full brand books for companies that refuse to look generic.",
    deliverables: ["Logo & motion logo", "Color & type system", "Brand guidelines (PDF + Figma)", "Social & ad templates"],
  },
  {
    icon: Layers,
    title: "Web Design",
    desc: "Marketing sites engineered around conversion math. We design and build the entire surface — copy direction included.",
    deliverables: ["Wireframes + prototypes", "Production-ready Figma", "Component library", "CMS implementation"],
  },
  {
    icon: Cpu,
    title: "Product Design",
    desc: "Dashboards, mobile apps, internal tools. Interaction systems that make complex workflows feel inevitable.",
    deliverables: ["UX research & flows", "Design system", "Hi-fi prototypes", "Engineering hand-off"],
  },
  {
    icon: Sparkles,
    title: "Motion & 3D",
    desc: "Brand films, scroll-triggered animations, WebGL hero scenes. Motion that makes the product feel alive.",
    deliverables: ["Brand films", "After Effects assets", "WebGL / Three.js scenes", "Lottie animations"],
  },
  {
    icon: Megaphone,
    title: "Marketing Campaigns",
    desc: "Launch sites, ad creative, social rollouts. End-to-end campaign design integrated with your funnel.",
    deliverables: ["Launch landing pages", "Paid ad creative", "Social rollout kit", "Email design"],
  },
  {
    icon: Lightbulb,
    title: "Strategy & Workshops",
    desc: "Positioning sprints, audience research, naming, and visual exploration — for founders who want to start at the source.",
    deliverables: ["Positioning workshop", "Audience research", "Naming sprint", "Moodboarding"],
  },
];

const plans = [
  {
    name: "Sprint",
    price: "$8,500",
    cadence: "two-week engagement",
    desc: "A focused project: a landing page, a brand refresh, or a critical product flow.",
    features: [
      "1 senior designer + PM",
      "Up to 2 design rounds",
      "Figma files transferred",
      "30-day post-launch support",
    ],
    cta: "Book a sprint",
    featured: false,
  },
  {
    name: "Studio",
    price: "$24,000",
    cadence: "per month · retainer",
    desc: "Embedded design partner. We become your design team — across brand, product, and marketing.",
    features: [
      "Senior designer + engineer",
      "Unlimited design requests",
      "Weekly Loom updates",
      "Priority Slack channel",
      "Quarterly strategy review",
    ],
    cta: "Talk to founder",
    featured: true,
  },
  {
    name: "Bespoke",
    price: "Let's talk",
    cadence: "custom engagement",
    desc: "Full rebrands, product launches, multi-month engineering builds with milestone billing.",
    features: [
      "Dedicated cross-functional team",
      "Custom scope & timeline",
      "Milestone-based pricing",
      "Direct access to founders",
    ],
    cta: "Request proposal",
    featured: false,
  },
];

export default function Services() {
  return (
    <div data-testid="services-page">
      <section className="mx-auto max-w-7xl px-6 pt-16 pb-20 lg:px-10 lg:pt-24 lg:pb-28">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
          [ Services & pricing ]
        </p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mt-8 max-w-5xl font-display text-5xl font-black leading-[0.95] tracking-tighter sm:text-6xl lg:text-7xl"
        >
          Six disciplines.
          <br />
          <span className="italic font-light text-muted-foreground">One philosophy.</span>
        </motion.h1>
        <p className="mt-8 max-w-2xl text-lg text-muted-foreground">
          Strategy, brand, product, motion, marketing, engineering. Pick what you need or hand us
          the whole roadmap.
        </p>
      </section>

      {/* SERVICE CARDS */}
      <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-10 lg:pb-32">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              data-testid={`service-card-${i}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              className="group flex flex-col rounded-2xl border border-border bg-card p-8 transition-all hover:-translate-y-1 hover:border-foreground/30"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-border bg-secondary">
                <s.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-6 font-display text-2xl font-bold tracking-tight">{s.title}</h3>
              <p className="mt-3 text-sm text-muted-foreground">{s.desc}</p>
              <div className="mt-6 border-t border-border pt-6">
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
                  Deliverables
                </p>
                <ul className="mt-3 space-y-2">
                  {s.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-2 text-sm">
                      <Check className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* PRICING */}
      <section className="border-t border-border bg-secondary/30">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
            [ Engagement models ]
          </p>
          <h2 className="mt-6 max-w-3xl font-display text-4xl font-black tracking-tighter sm:text-5xl">
            Three ways to work
            <br />
            <span className="italic font-light text-muted-foreground">with Luma.</span>
          </h2>

          <div className="mt-16 grid gap-6 lg:grid-cols-3">
            {plans.map((p, i) => (
              <motion.div
                key={p.name}
                data-testid={`pricing-card-${i}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`flex flex-col rounded-2xl border p-10 transition-all hover:-translate-y-1 ${
                  p.featured
                    ? "border-foreground bg-foreground text-background"
                    : "border-border bg-card"
                }`}
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-2xl font-bold tracking-tight">{p.name}</h3>
                  {p.featured && (
                    <span className="rounded-full bg-background/20 px-3 py-1 text-xs font-medium uppercase tracking-[0.15em]">
                      Most picked
                    </span>
                  )}
                </div>
                <div className="mt-6">
                  <p className="font-display text-5xl font-black tracking-tighter">{p.price}</p>
                  <p
                    className={`mt-1 text-sm ${
                      p.featured ? "text-background/70" : "text-muted-foreground"
                    }`}
                  >
                    {p.cadence}
                  </p>
                </div>
                <p
                  className={`mt-4 text-sm ${
                    p.featured ? "text-background/80" : "text-muted-foreground"
                  }`}
                >
                  {p.desc}
                </p>
                <ul className="mt-8 flex-1 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm">
                      <Check className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  data-testid={`pricing-cta-${i}`}
                  className={`mt-10 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all hover:gap-3 ${
                    p.featured
                      ? "bg-background text-foreground"
                      : "bg-foreground text-background"
                  }`}
                >
                  {p.cta}
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
