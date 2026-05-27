import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight, Target, Compass, HeartHandshake, Award } from "lucide-react";

const TEAM_1 =
  "https://images.pexels.com/photos/6322366/pexels-photo-6322366.jpeg";
const TEAM_2 =
  "https://images.unsplash.com/photo-1664817559603-3831ba34c112";

const values = [
  {
    icon: Target,
    title: "Outcomes over outputs",
    body: "We measure ourselves by what your business does after we ship, not by Dribbble likes.",
  },
  {
    icon: Compass,
    title: "Strategy, then surface",
    body: "Every pixel earns its place. We start with positioning, audience, and conversion math.",
  },
  {
    icon: HeartHandshake,
    title: "Senior, end to end",
    body: "No juniors hidden in the back room. You work directly with the people doing the craft.",
  },
  {
    icon: Award,
    title: "Awarded, not assumed",
    body: "12 industry awards across Awwwards, CSS Design Awards, and FWA in the last 4 years.",
  },
];

const team = [
  { name: "Mira Vance", role: "Creative Director", img: TEAM_1 },
  { name: "Kenji Park", role: "Head of Engineering", img: TEAM_2 },
  { name: "Lia Romero", role: "Brand Strategist", img: TEAM_1 },
  { name: "Noah Bauer", role: "Product Designer", img: TEAM_2 },
];

export default function About() {
  return (
    <div data-testid="about-page">
      {/* HERO */}
      <section className="mx-auto max-w-7xl px-6 pt-16 pb-24 lg:px-10 lg:pt-24 lg:pb-32">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
          [ About the studio ]
        </p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mt-8 max-w-5xl font-display text-5xl font-black leading-[0.95] tracking-tighter sm:text-6xl lg:text-7xl"
        >
          A small studio for
          <br />
          <span className="italic font-light text-muted-foreground">unreasonable</span> ambition.
        </motion.h1>
        <div className="mt-12 grid gap-12 lg:grid-cols-12">
          <p className="text-lg leading-relaxed text-muted-foreground lg:col-span-7">
            Luma was founded in 2018 by a designer and an engineer who were tired of agencies
            that prioritized billable hours over taste. We&apos;ve since grown into a team of eight,
            still independent, still picky about who we work with — and built for founders and
            product teams who want a partner, not a contractor.
          </p>
          <div className="space-y-6 lg:col-span-5">
            <div className="border-l-2 border-foreground pl-6">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
                Founded
              </p>
              <p className="mt-2 font-display text-3xl font-bold">2018 · San Francisco</p>
            </div>
            <div className="border-l-2 border-foreground pl-6">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
                Team
              </p>
              <p className="mt-2 font-display text-3xl font-bold">8 humans · remote-first</p>
            </div>
          </div>
        </div>
      </section>

      {/* MISSION + VISION */}
      <section className="border-y border-border bg-secondary/30">
        <div className="mx-auto grid max-w-7xl gap-0 lg:grid-cols-2">
          <div className="border-b border-border p-12 lg:border-b-0 lg:border-r lg:p-20">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Mission
            </p>
            <h2 className="mt-6 font-display text-3xl font-black tracking-tighter sm:text-4xl">
              Build the most distinctive brands of the next decade — for founders bold enough to
              not look like their competitors.
            </h2>
          </div>
          <div className="p-12 lg:p-20">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Vision
            </p>
            <h2 className="mt-6 font-display text-3xl font-black tracking-tighter sm:text-4xl">
              A world where design isn&apos;t a department — it&apos;s the operating philosophy of every
              great company.
            </h2>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
          [ Why choose us ]
        </p>
        <h2 className="mt-6 max-w-3xl font-display text-4xl font-black tracking-tighter sm:text-5xl">
          The reasons clients come <span className="italic font-light text-muted-foreground">back.</span>
        </h2>
        <div className="mt-16 grid gap-4 md:grid-cols-2">
          {values.map((v, i) => (
            <motion.div
              key={v.title}
              data-testid={`about-value-${i}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="flex gap-6 rounded-2xl border border-border bg-card p-8 transition-all hover:-translate-y-1 hover:border-foreground/30"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-border bg-secondary">
                <v.icon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold tracking-tight">{v.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{v.body}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* TEAM */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
            [ The people ]
          </p>
          <h2 className="mt-6 max-w-3xl font-display text-4xl font-black tracking-tighter sm:text-5xl">
            Senior craft. <span className="italic font-light text-muted-foreground">No middlemen.</span>
          </h2>
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((m, i) => (
              <motion.div
                key={m.name}
                data-testid={`about-team-${i}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="group"
              >
                <div className="aspect-[3/4] overflow-hidden rounded-xl border border-border">
                  <img
                    src={m.img}
                    alt={m.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="mt-4 flex items-baseline justify-between">
                  <h3 className="font-display text-lg font-bold tracking-tight">{m.name}</h3>
                  <span className="text-xs text-muted-foreground">0{i + 1}</span>
                </div>
                <p className="text-sm text-muted-foreground">{m.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-10 lg:pb-32">
        <div className="flex flex-col items-start gap-6 rounded-2xl border border-border bg-card p-12 lg:flex-row lg:items-center lg:justify-between lg:p-16">
          <h3 className="max-w-2xl font-display text-3xl font-black tracking-tighter sm:text-4xl">
            Curious if we&apos;re the right partner?
          </h3>
          <Link
            to="/contact"
            data-testid="about-cta-button"
            className="group inline-flex items-center gap-2 rounded-full bg-foreground px-7 py-4 text-sm font-semibold text-background transition-all hover:gap-3"
          >
            Say hello
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
          </Link>
        </div>
      </section>
    </div>
  );
}
