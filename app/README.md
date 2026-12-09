# Atelier Estates — Private Brokerage Platform

A premium luxury real-estate platform: public storefront + admin suite, built with
React 19, TypeScript, Vite, Tailwind CSS and Recharts. Dark-navy / bronze-gold design
system with Playfair Display + Rubik typography.

## Run

```bash
npm install
npm run dev      # development
npm run build    # production -> dist/
npm run preview  # serve production build
```

## Structure

| Route | What it is |
|---|---|
| `#/` | Storefront home — Ken Burns hero, rotating seal, market ticker, featured residences, advisors, live-clock footer |
| `#/listings` | Searchable/filterable collection (typology, price ceiling, 4 sort orders) + stylized live portfolio map with pulsing nodes |
| `#/listing/:id` | Residence detail — gallery, specs, amenities, financing estimator, advisor card, private-viewing inquiry form |
| `#/advisors` | Broker profiles with direct contact links |
| `#/admin` | Mission Control — portfolio stats, revenue & traffic charts, priority alerts, activity feed |
| `#/admin/listings` | Full inventory table — search, create, edit, delete (with confirm), status badges, view counts |
| `#/admin/leads` | Inquiry pipeline (New → Contacted → Viewing → Offer → Closed) with detail panel and stage control |
| `#/admin/analytics` | Radar, donut, and bar analytics over the live portfolio |

## Data layer

`src/store/EstateStore.tsx` is a localStorage-backed store: storefront inquiries flow
into the admin pipeline, and admin listing edits are reflected on the storefront
immediately. Seed data lives in `src/data/estate.ts` (12 residences, 6 seeded
inquiries, 4 advisors, chart series). Swap the store implementation for a real API
without touching any page component.

## Notes

- PWA: installable (manifest + service worker, network-first for HTML, cache-first
  for static assets).
- Photography via verified Unsplash CDN URLs; replace with your own licensed assets
  before commercial distribution.
- Routing uses hash history so every route is reachable from a static host.
