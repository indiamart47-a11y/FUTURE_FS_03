import React from "react";
import { Link } from "react-router-dom";
import { Instagram, Twitter, Linkedin, Dribbble, ArrowUpRight } from "lucide-react";

const groups = [
  {
    title: "Studio",
    links: [
      { label: "About", to: "/about" },
      { label: "Services", to: "/services" },
      { label: "Work", to: "/portfolio" },
      { label: "Contact", to: "/contact" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Brand Identity", to: "/services" },
      { label: "Web Design", to: "/services" },
      { label: "Product Design", to: "/services" },
      { label: "Development", to: "/services" },
    ],
  },
];

export default function Footer() {
  return (
    <footer
      data-testid="main-footer"
      className="border-t border-border bg-background"
    >
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
              [ Get in touch ]
            </p>
            <h2 className="mt-6 font-display text-4xl font-black tracking-tighter sm:text-5xl lg:text-6xl">
              Let&apos;s build
              <br />
              <span className="italic font-light text-muted-foreground">something legendary.</span>
            </h2>
            <Link
              to="/contact"
              data-testid="footer-cta-link"
              className="mt-8 inline-flex items-center gap-3 border-b border-foreground pb-1 text-lg font-medium transition-all hover:gap-5"
            >
              Start the conversation
              <ArrowUpRight className="h-5 w-5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-10 lg:col-span-6 lg:grid-cols-3">
            {groups.map((g) => (
              <div key={g.title}>
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
                  {g.title}
                </p>
                <ul className="mt-5 space-y-3">
                  {g.links.map((l) => (
                    <li key={l.label}>
                      <Link
                        to={l.to}
                        className="text-sm transition-colors hover:text-muted-foreground"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
                Contact
              </p>
              <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
                <li>hello@lumastudio.com</li>
                <li>+1 (415) 555-0182</li>
                <li>San Francisco · Remote</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-border pt-8 sm:flex-row sm:items-center">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Luma Studio. Crafted with intention.
          </p>
          <div className="flex items-center gap-2">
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
                data-testid={`footer-social-${id}`}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border transition-colors hover:bg-accent"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
