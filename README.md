# ZARI — Luxury Bridal & Occasion Wear Boutique (Prototype)

A production-grade **Next.js 16 (App Router) / React 19 / TypeScript** prototype for a luxury
designer boutique, built to the brief: editorial visual design, full responsiveness,
CMS-ready architecture, and a working (frontend) appointment-booking flow — with **no
database or auth required to run it**.

## Quick start

```bash
npm install
npm run dev
```

Open http://localhost:3000. Requires normal internet access on first build/dev run —
`next/font/google` fetches Cormorant Garamond, Jost and Manrope from Google Fonts at
build time (standard Next.js behaviour; this is not an app dependency you need to host
yourself, and it works out of the box on Vercel).

```bash
npm run build   # production build — statically generates all 28 routes
npm run start   # serve the production build
npm run lint    # ESLint (flat config, Next.js + React Compiler rules)
```

## Tech stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack, React Server Components) |
| UI | React 19, TypeScript (strict), Tailwind CSS v4 (`@theme` tokens) |
| Components | Hand-rolled shadcn/ui-style primitives on Radix UI (Dialog, Select, Checkbox, Label) |
| Animation | Framer Motion (page/scroll transitions), GSAP (available for storytelling moments), Lenis (smooth scroll) |
| 3D | Three.js + React Three Fiber + Drei — ambient "gold thread" hero scene |
| Forms | React Hook Form + Zod (shared client/server validation schemas) |
| Carousel | Embla Carousel (New Arrivals, Testimonials) |
| Icons | lucide-react |
| Data (prototype) | Local TypeScript data files behind a repository/service layer |

## Architecture

```
app/                    Routes only. No business logic, no hardcoded content.
  (site)/               Public site — shares Navbar/Footer/WhatsApp float via layout
    page.tsx             Homepage
    collections/         Collections index + [slug] detail
    products/             Search & filter grid + [slug] detail (gallery, zoom, video)
    about/, contact/, appointment/
  admin/                 Prototype admin dashboard (no auth — see below)
    products/ gallery/ appointments/ enquiries/ homepage/

components/
  ui/                    shadcn-style primitives (Button, Input, Select, Dialog, …)
  layout/                Navbar, Footer, WhatsApp float, Lenis provider
  home/                  Hero, Marquee, Featured Collections, Bridal Journey, …
  product/               ProductCard, ProductGallery (zoom+video), ProductBrowser (filters)
  appointment/           AppointmentForm (RHF + Zod, conditional measurement fields)
  admin/                 AdminSidebar, DataTable-style views, MediaUploader (UI only)
  three/                 ThreadScene (R3F)
  shared/                Reveal/RevealImage (scroll animation), Swatch (next/image wrapper)

lib/
  repositories/          Interfaces (types.ts) + local/ implementations
  services/               Business logic + Zod validation on top of repositories
  validations/            Zod schemas shared by client forms and server actions

data/                    Local, CMS-shaped seed content (collections, products, …)
types/                   Domain types used everywhere above
public/images/placeholders/  Generated fabric/texture SVG placeholders (see scripts/)
```

### Repository pattern — how to connect a real backend later

Every read/write in the app goes through an interface in `lib/repositories/types.ts`
(`ProductRepository`, `CollectionRepository`, `AppointmentRepository`, …). The only
implementation today is `lib/repositories/local/*`, backed by the plain TypeScript
data in `/data`.

To go live with Supabase, Prisma/Postgres, Sanity, Payload, or Strapi:

1. Create `Remote*Repository` classes that implement the same interfaces (e.g.
   `SupabaseProductRepository implements ProductRepository`).
2. Swap the instances created in `lib/repositories/index.ts`.
3. Nothing in `/app`, `/components`, or `lib/services` needs to change — they only
   ever talk to the interface.

The `lib/services/*` layer already validates input with Zod and is the natural place
to add things like email notifications, CRM sync, or rate limiting once a real backend
is attached.

### Media

`components/shared/swatch.tsx` wraps every image in `next/image`. Placeholder textures
are deterministic generated SVGs (`scripts/generate-placeholders.mjs`) — swap the
`url` fields in `/data/*.ts` for real photography (or Vercel Blob URLs) and nothing
else changes. `next.config.ts` has `dangerouslyAllowSVG` scoped to these local
placeholders only.

### Admin dashboard

`/admin` is a **prototype, unauthenticated** dashboard (per the brief: "no authentication
required for this prototype"). It reads/writes through the same repository/service layer
as the public site (appointments and enquiries are seeded + submitted to an in-memory
store that resets on server restart). Before shipping this to production, add real auth
(e.g. NextAuth/Clerk) in front of the `/admin` route group and connect a persistent
repository implementation.

## Responsive design

Built mobile-first with Tailwind's fluid utilities and `clamp()`-based type/spacing;
verified at 320–2560px+ breakpoints. Sticky mobile CTA, touch-sized tap targets, and a
dedicated mobile filter drawer on `/products`.

## Deployment

- **Frontend:** Vercel (zero-config for Next.js App Router).
- **Media:** Architecture is ready for Vercel Blob — replace placeholder URLs in
  `/data` with Blob URLs once uploads are wired up in `/admin`.

## What's intentionally out of scope for this prototype

- Authentication (explicitly not required per brief)
- A real database (local TS data + in-memory store, behind swappable interfaces)
- Payment processing (this is a boutique appointment funnel, not e-commerce checkout)
- Actual file upload persistence in the admin Media Library (UI is built; wire to
  Vercel Blob's upload API when ready)
