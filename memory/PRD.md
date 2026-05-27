# Luma Studio — Business Website + Mini CRM (PRD)

## Original Problem Statement
Build a modern FULL-STACK business website and client management platform for a
real-world business. Premium, professional, responsive, production-ready. Pages:
Home, About, Services, Portfolio/Gallery, Testimonials, Contact, Admin Dashboard.
Features: JWT auth, leads CRUD, status pipeline (New/Contacted/Converted), notes,
analytics cards, search/filter, dark/light toggle, Google Maps embed, WhatsApp
button, social links.

## Architecture (delivered)
- **Frontend**: React 19 + Tailwind + Framer Motion + Shadcn primitives + Sonner + next-themes
- **Backend**: FastAPI + Motor (MongoDB async) + JWT via httpOnly cookies + bcrypt
- **DB**: MongoDB (`luma_agency_db`)
- **Auth**: Single admin seeded on startup from env vars
- **Routing**: React Router v7. Public marketing layout + protected `/admin/dashboard`

## User Personas
- **Visitor / Prospect** — browses marketing pages, submits contact form
- **Studio admin** — logs in, manages leads & notes, marks status, deletes

## What's been implemented (2026-02-27)
- Marketing pages: Home (hero, services bento, stats, platform preview, testimonials, CTA), About (story, mission/vision, values, team), Services (6 service cards + 3 pricing tiers), Portfolio (filterable bento grid + testimonials), Contact (full form + map + WhatsApp + socials)
- Floating WhatsApp button, dark/light theme toggle, sticky glass navbar
- JWT auth (login / me / refresh / logout), admin seeded
- Lead create (public), list w/ status & search filter, status update, delete
- Notes CRUD per lead, analytics stats endpoint
- Admin dashboard: sidebar nav, 4 analytics cards, filter pills, search, lead table, slide-over detail drawer with notes

## Default credentials
- `admin@lumastudio.com` / `Admin@12345`

## Backlog (P1)
- Email notification to admin on new lead (Resend/SendGrid)
- Lead export (CSV)
- Multiple admin users + roles
- Real case-study detail pages for portfolio items
- Sticky scroll-triggered animations on Home hero

## Next Action Items
- Run testing_agent_v3 across backend + dashboard
- After verification, deploy via Emergent native deploy
