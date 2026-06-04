# Guru LMS — React Replica

A modern React replica of the **Guru | Learning Management WordPress** theme by DesignThemes, matching the original demo layout, color palette, and animations.

## Tech stack

- **React 19** + **TypeScript**
- **Vite** — build tool
- **Tailwind CSS v4** — styling (no plain HTML/CSS/JS project)
- **Framer Motion** — scroll & hover animations
- **Swiper** — hero slider & course carousel
- **React Router** — routing ready
- **Lucide React** — icons

## Design tokens (from original theme)

| Token | Value |
|-------|-------|
| Navy (primary) | `#2c3e50` |
| Orange (accent) | `#e67e22` |
| Text | `#2c2c2c` |
| Muted | `#5a5a5a` |
| Background | `#f9f9f9` |

## Getting started

```bash
cd guru-lms
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Build

```bash
npm run build
npm run preview
```

## Pages & routes

| Route | Page | Sections |
|-------|------|----------|
| `/` | Home | Hero, newsletter, features, team, stats, courses, events, blog, tabs, CTA |
| `/shop` | Shop | Hero + 5 sections (products, categories, offer, trust, bestsellers, CTA) |
| `/pages` | Pages | Hero + 6 sections (about, services, journey, partners, contact, CTA) |
| `/courses` | Courses | Hero + 6 sections (categories, all courses, instructors, learning path, success, CTA) |
| `/news` | News | Hero + 6 sections (articles, editor picks, video, categories, newsletter, CTA) |
| `/gallery` | Gallery | Hero + 6 sections (masonry, campus, events, video, showcase, CTA) |
| `/community` | Community | Hero + 7 sections (stats, forums, members, meetups, groups, join, CTA) |

Each inner page includes scroll animations (Framer Motion), image grids, hover effects, and parallax CTAs.

Reference demo: [dtguru.wpengine.com](http://dtguru.wpengine.com/)
