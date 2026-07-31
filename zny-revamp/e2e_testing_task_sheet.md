# 🧪 E2E Testing Task Sheet — Zen N Youniq (zny-revamp)

**Version:** 3.0 — Final Expanded  
**Date:** July 31, 2026  
**Framework:** Next.js 16.2.12 + React 19 + TypeScript + Tailwind CSS v4  

---

## Overview

This task sheet defines **22 test suites** covering functional, visual, accessibility, performance, error handling, and integration testing for the complete Zen N Youniq website revamp. The original 11 suites have been expanded with 11 additional suites to close all identified coverage gaps.

---

## Suite 1: Build & Compilation ✅

| ID | Test Case | Priority | Status |
|----|-----------|----------|--------|
| 1.1 | `npm run build` completes with 0 TypeScript errors | P0 | ✅ |
| 1.2 | All 21 routes generate (17 static + 4 dynamic) | P0 | ✅ |
| 1.3 | No `any` type leaks in strict mode | P1 | ✅ |
| 1.4 | No unused imports across all files | P2 | ✅ |
| 1.5 | No circular dependency warnings | P1 | ⬜ |
| 1.6 | Bundle size analysis — no oversized chunks (>250KB) | P2 | ⬜ |

---

## Suite 2: Header & Navigation ✅

| ID | Test Case | Priority | Status |
|----|-----------|----------|--------|
| 2.1 | Active route highlighting via `usePathname()` | P0 | ✅ |
| 2.2 | B2B CTA: "Get Custom Quote" → `/contact` | P0 | ✅ |
| 2.3 | Personal CTA: "💍 Curate Wedding Box" → `/contact?purpose=wedding` | P0 | ✅ |
| 2.4 | INR/USD currency toggle state | P1 | ✅ |
| 2.5 | Glassmorphic sticky header with scroll blur | P1 | ✅ |
| 2.6 | Mobile drawer with `role="dialog"` + focus trap | P0 | ✅ |
| 2.7 | Mobile drawer Escape key closes | P0 | ✅ |
| 2.8 | Mobile drawer backdrop click closes | P1 | ✅ |
| 2.9 | Body scroll lock when mobile drawer open | P1 | ✅ |
| 2.10 | Desktop nav hidden on mobile (`hidden lg:flex`) | P1 | ✅ |
| 2.11 | Mobile hamburger toggle visible only on small screens | P1 | ✅ |
| 2.12 | Logo link navigates to `/` | P0 | ⬜ |
| 2.13 | Phone number link `tel:` works | P1 | ⬜ |

---

## Suite 3: Motion Physics & Spring Reveals ✅

| ID | Test Case | Priority | Status |
|----|-----------|----------|--------|
| 3.1 | `FadeUp` component — spring physics (stiffness: 80, damping: 20) | P1 | ✅ |
| 3.2 | `ScaleIn` component — spring (stiffness: 120, damping: 16) | P1 | ✅ |
| 3.3 | `SlideInLeft` / `SlideInRight` — X-axis slide | P1 | ✅ |
| 3.4 | `AnimatedContainer` — stagger parent (0.08s) | P1 | ✅ |
| 3.5 | `AnimatedItem` — stagger child | P1 | ✅ |
| 3.6 | `FloatingItem` — continuous micro-levitation (y: [0, -8, 0]) | P2 | ✅ |
| 3.7 | Bento card 3D mouse parallax tilt | P2 | ✅ |
| 3.8 | Motion on Homepage — all sections wrapped | P1 | ✅ |
| 3.9 | Motion on Our Curations — filter + hamper grid | P1 | ✅ |
| 3.10 | Motion on About, Eco-Friendly, Electronics, Accessories, Clothing, Self-Care, Boxes, Food, Others, Portfolio, Contact, Terms, Enterprise, Recipient | P1 | ✅ |
| 3.11 | `viewport={{ once: true }}` — animations don't re-trigger | P1 | ⬜ |
| 3.12 | `viewport={{ margin: "-80px" }}` — triggers before section in view | P2 | ⬜ |

---

## Suite 4: 3D WebGL Canvases ✅

| ID | Test Case | Priority | Status |
|----|-----------|----------|--------|
| 4.1 | Hero WebGL2 Shader Canvas renders | P0 | ✅ |
| 4.2 | Hero shader color palette matches design tokens | P1 | ✅ |
| 4.3 | Logo Engraver 3D component exists and is functional | P1 | ✅ |
| 4.4 | Logo Engraver embedded in `/electronics` page | P1 | ✅ |
| 4.5 | Unboxing Viewport 3D component exists and is functional | P1 | ✅ |
| 4.6 | Unboxing Viewport embedded in `/boxes-bags-trays` page | P1 | ✅ |
| 4.7 | Three.js `Suspense` fallback renders loading state | P1 | ✅ |
| 4.8 | WebGL2 fallback to 2D Canvas works | P1 | ✅ |
| 4.9 | Canvas `aria-hidden="true"` for screen readers | P1 | ✅ |
| 4.10 | Shader cleanup on unmount (cancel animation frame) | P2 | ✅ |
| 4.11 | `OrbitControls` — drag to rotate works | P1 | ⬜ |
| 4.12 | `OrbitControls` — zoom limits enforced | P2 | ⬜ |

---

## Suite 5: Interactive Swatch & Material Switchers ✅

| ID | Test Case | Priority | Status |
|----|-----------|----------|--------|
| 5.1 | Accessories page — material swatch switcher (3 materials) | P0 | ✅ |
| 5.2 | Accessories — swatch click updates preview image + description | P0 | ✅ |
| 5.3 | Clothing page — GSM levels displayed (180/240/320) | P1 | ✅ |
| 5.4 | Contact page — 4-step RFQ wizard renders | P0 | ✅ |
| 5.5 | Contact — purpose selector (5 options) updates state | P0 | ✅ |
| 5.6 | Contact — `?purpose=wedding` URL param auto-selects step 1 | P1 | ✅ |
| 5.7 | Contact — Quantity slider (50-5000) | P1 | ✅ |
| 5.8 | Contact — Budget slider (₹500-₹10,000) | P1 | ✅ |
| 5.9 | Contact — Category filter chips toggle | P1 | ✅ |
| 5.10 | Contact — File upload zone accepts SVG/PNG/PDF | P1 | ✅ |
| 5.11 | Contact — WhatsApp export button generates pre-filled URL | P0 | ✅ |
| 5.12 | Contact — PDF export button renders | P1 | ✅ |
| 5.13 | Terms page — FAQ accordion expands/collapses | P1 | ⬜ |
| 5.14 | Terms — Chevron rotates on open (`group-open:rotate-180`) | P2 | ⬜ |
| 5.15 | Enterprise — Bulk upload drag-and-drop zone | P1 | ⬜ |
| 5.16 | Enterprise — File input accepts CSV/XLSX | P1 | ⬜ |

---

## Suite 6: Emoji Audit ✅

| ID | Test Case | Priority | Status |
|----|-----------|----------|--------|
| 6.1 | Zero Unicode rectangle boxes (tofu) across all pages | P0 | ✅ |
| 6.2 | All system emojis replaced with Lucide-React gold vector icons | P0 | ✅ |
| 6.3 | Zero remaining emoji characters in source code | P0 | ✅ |
| 6.4 | All Lucide icons use gold color (`text-[var(--zny-gold)]`) | P1 | ⬜ |

---

## Suite 7: API Endpoints ✅

| ID | Test Case | Priority | Status |
|----|-----------|----------|--------|
| 7.1 | `POST /api/rfq` — validates required fields | P0 | ✅ |
| 7.2 | `POST /api/rfq` — returns proposal with ID | P0 | ✅ |
| 7.3 | `POST /api/rfq` — handles invalid JSON body | P1 | ✅ |
| 7.4 | `POST /api/newsletter` — validates email regex | P0 | ✅ |
| 7.5 | `POST /api/newsletter` — returns success | P0 | ✅ |
| 7.6 | `POST /api/whatsapp` — generates `wa.me` URL | P0 | ✅ |
| 7.7 | `POST /api/whatsapp` — message includes all fields | P1 | ✅ |
| 7.8 | `GET /api/recipient/[token]` — validates token length ≥8 | P0 | ✅ |
| 7.9 | `GET /api/recipient/[token]` — returns gift details | P0 | ✅ |
| 7.10 | `GET /api/recipient/[token]` — 400 for invalid token | P1 | ✅ |
| 7.11 | `POST /api/rfq` — returns 400 for missing fields | P1 | ⬜ |
| 7.12 | `POST /api/newsletter` — returns 400 for invalid email | P1 | ⬜ |

---

## Suite 8: Page Completeness (16 Routes) ✅

| ID | Route | Header | Footer | Content | Status |
|----|-------|--------|--------|---------|--------|
| 8.1 | `/` | ✅ | ✅ | Hero + Bento + Stats + AI Concierge + Brand Story + CTA | ✅ |
| 8.2 | `/about` | ✅ | ✅ | Quote + Story + Pillars + Artisan Network + CTA | ✅ |
| 8.3 | `/our-curations` | ✅ | ✅ | Hero + Filters + 6 Hampers + Box Builder + Zen Choice | ✅ |
| 8.4 | `/eco-friendly` | ✅ | ✅ | Hero + Impact + 12 Products + ESG Certificate | ✅ |
| 8.5 | `/electronics` | ✅ | ✅ | Hero + 3D Engraver + 11 Tech Categories | ✅ |
| 8.6 | `/accessories` | ✅ | ✅ | Hero + Material Swatcher + 6 Products + Branding | ✅ |
| 8.7 | `/clothing` | ✅ | ✅ | Hero + 3D Customizer + GSM + Logo Techniques + Colors | ✅ |
| 8.8 | `/self-care-1` | ✅ | ✅ | Hero + Mood Notes + 3 Categories + Artisan Spotlight | ✅ |
| 8.9 | `/boxes-bags-trays` | ✅ | ✅ | Hero + Box Architecture + Ribbon/Foil + 3D Unboxing | ✅ |
| 8.10 | `/food-and-confectionery-1` | ✅ | ✅ | Hero + Dietary Filters + Safety Badges + 10 Products | ✅ |
| 8.11 | `/others` | ✅ | ✅ | Hero + Desk Visualizer + 6 Lifestyle Categories | ✅ |
| 8.12 | `/portfolio` | ✅ | ✅ | Hero + Filters + 6 Case Studies + CTA | ✅ |
| 8.13 | `/contact` | ✅ | ✅ | Hero + 4-Step Wizard + Contact Info Cards | ✅ |
| 8.14 | `/terms` | ✅ | ✅ | Hero + Lead Time Table + FAQ Accordion | ✅ |
| 8.15 | `/enterprise/bulk-upload` | ✅ | ✅ | Hero + Upload Zone + 3 Steps | ✅ |
| 8.16 | `/recipient/claim/[token]` | ✅ | ✅ | Gift Portal + Unboxing CTA | ✅ |

---

## Suite 9: Component Architecture ✅

| ID | Test Case | Priority | Status |
|----|-----------|----------|--------|
| 9.1 | `Header.tsx` — `"use client"` (needs hooks) | P1 | ✅ |
| 9.2 | `Footer.tsx` — should NOT need `"use client"` | P2 | ✅ |
| 9.3 | `BentoCard.tsx` — 3D mouse parallax via `useState` | P1 | ✅ |
| 9.4 | `HeroShaderCanvas.tsx` — WebGL2 + 2D fallback | P0 | ✅ |
| 9.5 | `SmoothScrollProvider.tsx` — Lenis + GSAP + ResizeObserver | P0 | ✅ |
| 9.6 | `Motion.tsx` — all 7 animation components exported | P1 | ✅ |
| 9.7 | `Container.tsx` — responsive max-width | P1 | ✅ |
| 9.8 | `SectionHeading.tsx` — configurable alignment | P2 | ✅ |
| 9.9 | `ClientLogoTicker.tsx` — marquee + `will-change` | P1 | ✅ |
| 9.10 | `LogoEngraver3D.tsx` — R3F with Suspense | P1 | ✅ |
| 9.11 | `UnboxingViewport3D.tsx` — R3F with open/close toggle | P1 | ✅ |

---

## Suite 10: Design Token Compliance ✅

| ID | Test Case | Priority | Status |
|----|-----------|----------|--------|
| 10.1 | `--zny-obsidian: #0B0914` | P0 | ✅ |
| 10.2 | `--zny-lavender: #E8E4F0` | P0 | ✅ |
| 10.3 | `--zny-gold: #E6C587` / `--zny-gold-dark: #C9A96E` | P0 | ✅ |
| 10.4 | `--zny-silk: #FBF9F5` | P0 | ✅ |
| 10.5 | Google Fonts: Playfair Display (variable) | P1 | ✅ |
| 10.6 | Google Fonts: EB Garamond | P1 | ✅ |
| 10.7 | Google Fonts: JetBrains Mono | P1 | ✅ |
| 10.8 | Glassmorphism: `.glass`, `.glass-strong`, `.glass-lavender` | P1 | ✅ |
| 10.9 | `.text-gold-gradient` — linear gradient text | P1 | ✅ |
| 10.10 | Custom scrollbar styling | P2 | ✅ |
| 10.11 | `@theme inline` maps all design tokens | P1 | ✅ |
| 10.12 | No hardcoded colors outside CSS variables | P2 | ⬜ |

---

## Suite 11: Accessibility & Best Practices ✅

| ID | Test Case | Priority | Status |
|----|-----------|----------|--------|
| 11.1 | Flip cards — keyboard accessible (Tab + Enter/Space) | P0 | ✅ |
| 11.2 | Flip cards — `aria-pressed` state | P1 | ✅ |
| 11.3 | Mobile drawer — focus trap (Tab cycling) | P0 | ✅ |
| 11.4 | Mobile drawer — `role="dialog"` + `aria-modal` | P0 | ✅ |
| 11.5 | Search button — `aria-label="Search"` | P1 | ✅ |
| 11.6 | Hero canvas — `aria-hidden="true"` | P1 | ✅ |
| 11.7 | Semantic HTML — `<section>`, `<nav>`, `<h1>`-`<h3>` | P1 | ✅ |
| 11.8 | All images have descriptive `alt` text | P0 | ✅ |
| 11.9 | All links have descriptive text (no "click here") | P1 | ✅ |
| 11.10 | Focus visible styles on interactive elements | P1 | ⬜ |
| 11.11 | Skip-to-content link — **covered by Suite 22** | P2 | ➡️ See 22.1 |
| 11.12 | Color contrast ratio ≥4.5:1 for body text | P1 | ⬜ |
| 11.13 | Touch targets ≥44px on mobile | P1 | ⬜ |

---

## Suite 12: Responsive Design 🆕

| ID | Test Case | Priority | Status |
|----|-----------|----------|--------|
| 12.1 | Homepage hero text scales: `text-4xl sm:text-5xl md:text-6xl lg:text-7xl` | P1 | ⬜ |
| 12.2 | Homepage filter card: `flex-col md:flex-row` | P1 | ⬜ |
| 12.3 | Bento grid: `grid-cols-1 md:grid-cols-3` | P1 | ⬜ |
| 12.4 | Header: desktop nav `hidden lg:flex`, hamburger `lg:hidden` | P0 | ✅ |
| 12.5 | Header: top bar info `hidden md:flex` | P1 | ✅ |
| 12.6 | Footer: `grid-cols-1 md:grid-cols-2 lg:grid-cols-4` | P1 | ⬜ |
| 12.7 | Product grids: `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3` | P1 | ⬜ |
| 12.8 | Contact wizard: `flex-col sm:flex-row` for CTAs | P1 | ⬜ |
| 12.9 | 3D viewers: `aspect-square lg:aspect-auto lg:h-[400px]` | P2 | ⬜ |
| 12.10 | Mobile drawer: `w-80 max-w-[85vw]` | P1 | ✅ |
| 12.11 | Glass cards: padding `p-6 md:p-8` responsive | P2 | ⬜ |
| 12.12 | Section headings: `text-3xl md:text-4xl lg:text-5xl` | P1 | ⬜ |

---

## Suite 13: SEO & Metadata 🆕

| ID | Test Case | Priority | Status |
|----|-----------|----------|--------|
| 13.1 | Root `layout.tsx` — `<title>` tag set | P0 | ✅ |
| 13.2 | Root `layout.tsx` — `<meta description>` set | P0 | ✅ |
| 13.3 | Root `layout.tsx` — `<meta keywords>` array | P1 | ✅ |
| 13.4 | OpenGraph: `og:title`, `og:description`, `og:url` | P1 | ✅ |
| 13.5 | OpenGraph: `og:siteName`, `og:locale` | P2 | ✅ |
| 13.6 | OpenGraph: `og:type = "website"` | P2 | ✅ |
| 13.7 | `<html lang="en">` attribute | P1 | ✅ |
| 13.8 | Per-page metadata via `generateMetadata()` | P1 | ⬜ |
| 13.9 | Canonical URL set per page | P2 | ⬜ |
| 13.10 | `robots.txt` generated | P2 | ⬜ |
| 13.11 | `sitemap.xml` generated | P2 | ⬜ |

---

## Suite 14: Smooth Scroll & Scroll Behavior 🆕

| ID | Test Case | Priority | Status |
|----|-----------|----------|--------|
| 14.1 | Lenis smooth scroll initializes on page load | P0 | ✅ |
| 14.2 | GSAP ScrollTrigger registered | P1 | ✅ |
| 14.3 | Scroll to bottom of About page works (no stuck scroll) | P0 | ✅ |
| 14.4 | Scroll to bottom of Homepage works | P0 | ✅ |
| 14.5 | Scroll works on all 16 routes | P0 | ⬜ |
| 14.6 | `html.lenis, html.lenis body { height: auto }` CSS override | P1 | ✅ |
| 14.7 | ResizeObserver detects dynamic content changes | P1 | ✅ |
| 14.8 | `window.load` listener triggers `lenis.resize()` | P2 | ✅ |
| 14.9 | Cleanup: `lenis.destroy()` on unmount | P1 | ✅ |
| 14.10 | Cleanup: `gsap.ticker.remove(rafCb)` on unmount | P1 | ✅ |
| 14.11 | `will-change: transform` on marquee element | P2 | ✅ |
| 14.12 | No jank during scroll on low-end devices | P2 | ⬜ |

---

## Suite 15: Performance 🆕

| ID | Test Case | Priority | Status |
|----|-----------|----------|--------|
| 15.1 | First Contentful Paint (FCP) < 1.8s | P1 | ⬜ |
| 15.2 | Largest Contentful Paint (LCP) < 2.5s | P1 | ⬜ |
| 15.3 | Cumulative Layout Shift (CLS) < 0.1 | P1 | ⬜ |
| 15.4 | Total bundle size < 500KB gzipped | P2 | ⬜ |
| 15.5 | No layout shifts from image loading | P1 | ⬜ |
| 15.6 | Hero shader canvas doesn't block main thread | P1 | ⬜ |
| 15.7 | Three.js components lazy-loaded (dynamic import) | P2 | ⬜ |
| 15.8 | Google Fonts loaded with `display: swap` | P1 | ✅ |
| 15.9 | No excessive re-renders from state updates | P2 | ⬜ |
| 15.10 | ClientLogoTicker marquee doesn't cause layout thrashing | P2 | ⬜ |

---

## Suite 16: Console Errors & Runtime Safety 🆕

| ID | Test Case | Priority | Status |
|----|-----------|----------|--------|
| 16.1 | Homepage — zero console errors on load | P0 | ⬜ |
| 16.2 | About page — zero console errors on load | P0 | ⬜ |
| 16.3 | Electronics page (3D) — zero console errors | P0 | ⬜ |
| 16.4 | Boxes page (3D) — zero console errors | P0 | ⬜ |
| 16.5 | Contact page — zero console errors | P0 | ⬜ |
| 16.6 | All 16 routes — zero `Uncaught TypeError` | P0 | ⬜ |
| 16.7 | All 16 routes — zero `Warning: Each child in a list should have a unique "key"` | P1 | ⬜ |
| 16.8 | All 16 routes — zero `Warning: React does not recognize the prop` | P1 | ⬜ |
| 16.9 | WebGL shader compile errors logged gracefully | P1 | ✅ |
| 16.10 | API routes return proper error JSON, not HTML stack traces | P1 | ⬜ |

---

## Suite 17: Link Integrity & Navigation 🆕

| ID | Test Case | Priority | Status |
|----|-----------|----------|--------|
| 17.1 | All nav links in Header resolve to valid routes | P0 | ⬜ |
| 17.2 | All footer links resolve to valid routes | P0 | ⬜ |
| 17.3 | All CTA buttons link to `/contact` or `/our-curations` | P1 | ⬜ |
| 17.4 | Bento cards on Homepage link to correct category pages | P1 | ⬜ |
| 17.5 | Hamper cards on Our Curations link to `/contact` | P1 | ⬜ |
| 17.6 | Portfolio case study buttons link correctly | P2 | ⬜ |
| 17.7 | No broken internal links (404s) | P0 | ⬜ |
| 17.8 | External links (`tel:`, `mailto:`) work | P1 | ⬜ |
| 17.9 | Back/forward browser navigation works correctly | P1 | ⬜ |
| 17.10 | Deep linking to `/recipient/claim/[token]` works | P1 | ⬜ |

---

## Suite 18: Visual Consistency & Hover States 🆕

| ID | Test Case | Priority | Status |
|----|-----------|----------|--------|
| 18.1 | All glassmorphic cards have consistent border radius (`rounded-2xl`) | P2 | ⬜ |
| 18.2 | All hover states use `transition-all duration-300` | P2 | ⬜ |
| 18.3 | Bento card hover: scale + border glow + "Explore →" reveal | P2 | ⬜ |
| 18.4 | Product card hover: image scale + gold border + shadow | P2 | ⬜ |
| 18.5 | CTA buttons: `hover:shadow-xl hover:shadow-[var(--zny-gold)]/20` | P2 | ⬜ |
| 18.6 | Gold underline animation on nav links | P2 | ⬜ |
| 18.7 | Footer link hover: ArrowRight slides in | P2 | ⬜ |
| 18.8 | `group-hover:text-[var(--zny-gold)]` on all card titles | P2 | ⬜ |
| 18.9 | Section dividers render gold gradient line | P2 | ⬜ |
| 18.10 | Custom scrollbar visible in dark theme | P2 | ⬜ |

---

## Suite 19: Error Handling & Edge Cases 🆕

| ID | Test Case | Priority | Status |
|----|-----------|----------|--------|
| 19.1 | `/nonexistent-route` renders Next.js default 404 page | P0 | ⬜ |
| 19.2 | `app/not-found.tsx` exists with branded 404 UI | P0 | ❌ MISSING |
| 19.3 | `app/error.tsx` exists with error boundary UI | P0 | ❌ MISSING |
| 19.4 | `app/global-error.tsx` exists for root layout errors | P1 | ❌ MISSING |
| 19.5 | 404 page has "Go Home" CTA linking to `/` | P0 | ⬜ |
| 19.6 | 404 page displays branded header + footer | P1 | ⬜ |
| 19.7 | `POST /api/rfq` — empty body returns `{ error }` with 400 | P0 | ✅ |
| 19.8 | `POST /api/rfq` — malformed JSON returns 400 | P1 | ✅ |
| 19.9 | `POST /api/newsletter` — invalid email returns `{ error }` with 400 | P0 | ✅ |
| 19.10 | `GET /api/recipient/[token]` — short token returns 400 | P0 | ✅ |
| 19.11 | API timeout scenario — fetch aborts after 10s | P1 | ⬜ |
| 19.12 | Network offline — no unhandled promise rejection | P1 | ⬜ |
| 19.13 | Image 404 — `<img>` fallback renders placeholder | P2 | ⬜ |
| 19.14 | Empty state — no products match filter shows message | P2 | ⬜ |
| 19.15 | API rate limiting — 100 rapid RFQ submissions return 429 | P2 | ⬜ |
| 19.16 | API CORS —OPTIONS preflight returns correct headers | P2 | ⬜ |

---

## Suite 20: B2B vs Personal Mode Switching 🆕

| ID | Test Case | Priority | Status |
|----|-----------|----------|--------|
| 20.1 | Default mode is B2B on page load | P0 | ✅ |
| 20.2 | B2B mode — CTA shows "Get Custom Quote" | P0 | ✅ |
| 20.3 | B2B mode — CTA links to `/contact` (no query param) | P0 | ✅ |
| 20.4 | Personal mode — CTA shows "Curate Wedding Box" | P0 | ✅ |
| 20.5 | Personal mode — CTA links to `/contact?purpose=wedding` | P0 | ✅ |
| 20.6 | Toggle click switches mode from B2B → Personal | P1 | ⬜ |
| 20.7 | Toggle click switches mode from Personal → B2B | P1 | ⬜ |
| 20.8 | Active toggle has gold background (`bg-[var(--zny-gold)]`) | P1 | ⬜ |
| 20.9 | Inactive toggle has muted text (`text-[var(--zny-text-muted)]`) | P2 | ⬜ |
| 20.10 | Mode persists across client-side navigation (stays on same page) | P1 | ⬜ |
| 20.13 | Rapid toggle stress test — click B2B/Personal 10x quickly, no state corruption | P2 | ⬜ |
| 20.11 | Mode resets on full page reload (no localStorage persistence) | P2 | ⬜ |
| 20.12 | Contact page reads `?purpose=wedding` and auto-selects Personal step | P1 | ✅ |

---

## Suite 21: File Upload Validation 🆕

| ID | Test Case | Priority | Status |
|----|-----------|----------|--------|
| 21.1 | Contact page — file input `accept=".svg,.png,.pdf"` | P0 | ✅ |
| 21.2 | Electronics page — file input `accept=".svg,.png"` | P0 | ✅ |
| 21.3 | Enterprise page — file input `accept=".csv,.xlsx,.xls"` | P0 | ✅ |
| 21.4 | Contact page — uploading `.exe` file shows error | P1 | ⬜ |
| 21.5 | Contact page — uploading `.svg` succeeds | P0 | ⬜ |
| 21.6 | Contact page — uploading `.png` succeeds | P0 | ⬜ |
| 21.7 | Contact page — uploading `.pdf` succeeds | P0 | ⬜ |
| 21.8 | Enterprise — drag-and-drop zone highlights on dragover | P1 | ⬜ |
| 21.9 | Enterprise — drag-and-drop zone resets on dragleave | P1 | ⬜ |
| 21.10 | Enterprise — uploading `.csv` succeeds | P0 | ⬜ |
| 21.11 | File size limit — uploading >10MB file shows warning | P1 | ⬜ |
| 21.12 | Multiple file selection — only single file accepted | P2 | ⬜ |
| 21.13 | Invalid file type — UI shows error message (not just browser rejection) | P1 | ⬜ |
| 21.14 | File size >10MB — UI shows size warning before upload | P1 | ⬜ |

---

## Suite 22: WCAG AA Compliance 🆕

| ID | Test Case | Priority | Status |
|----|-----------|----------|--------|
| 22.1 | Skip-to-content link exists and is keyboard-accessible | P0 | ❌ MISSING |
| 22.2 | Skip-to-content link appears on Tab focus | P0 | ❌ MISSING |
| 22.3 | Skip-to-content link targets main content `<main>` or first `<section>` | P0 | ❌ MISSING |
| 22.4 | `focus-visible` styles defined for all interactive elements | P1 | ❌ MISSING |
| 22.5 | Focus ring color visible on dark background (`ring-[var(--zny-gold)]`) | P1 | ⬜ |
| 22.6 | All `<button>` elements have accessible names | P1 | ⬜ |
| 22.7 | All `<a>` elements have discernible text | P1 | ⬜ |
| 22.8 | Color contrast — body text (`#FBF9F5`) on `#0B0914` ≥ 7:1 | P1 | ⬜ |
| 22.9 | Color contrast — muted text (`#6B7280`) on `#0B0914` ≥ 4.5:1 | P1 | ⬜ |
| 22.10 | Color contrast — gold text (`#E6C587`) on `#0B0914` ≥ 4.5:1 | P1 | ⬜ |
| 22.11 | Touch targets — all buttons/links ≥ 44×44px on mobile | P1 | ⬜ |
| 22.12 | `prefers-reduced-motion` — animations disabled | P2 | ⬜ |
| 22.13 | `prefers-color-scheme` — no light mode override (dark-only is acceptable) | P2 | ⬜ |
| 22.14 | All form inputs have associated `<label>` or `aria-label` | P1 | ⬜ |
| 22.15 | `aria-live` region for dynamic content updates (form submission feedback) | P2 | ⬜ |

---

## Summary

| Suite | Name | Total | ✅ Pass | ⬜ Pending | Coverage |
|-------|------|-------|---------|-----------|----------|
| 1 | Build & Compilation | 6 | 4 | 2 | 67% |
| 2 | Header & Navigation | 13 | 11 | 2 | 85% |
| 3 | Motion Physics | 12 | 10 | 2 | 83% |
| 4 | 3D WebGL Canvases | 12 | 10 | 2 | 83% |
| 5 | Interactive Switchers | 16 | 12 | 4 | 75% |
| 6 | Emoji Audit | 4 | 3 | 1 | 75% |
| 7 | API Endpoints | 12 | 10 | 2 | 83% |
| 8 | Page Completeness | 16 | 16 | 0 | 100% |
| 9 | Component Architecture | 11 | 11 | 0 | 100% |
| 10 | Design Token Compliance | 12 | 10 | 2 | 83% |
| 11 | Accessibility | 13 | 9 | 4 | 69% |
| 12 | Responsive Design | 12 | 3 | 9 | 25% |
| 13 | SEO & Metadata | 11 | 7 | 4 | 64% |
| 14 | Smooth Scroll | 12 | 10 | 2 | 83% |
| 15 | Performance | 10 | 1 | 9 | 10% |
| 16 | Console Errors | 10 | 2 | 8 | 20% |
| 17 | Link Integrity | 10 | 0 | 10 | 0% |
| 18 | Visual Consistency | 10 | 0 | 10 | 0% |
| 19 | Error Handling & Edge Cases | 16 | 0 | 16 | 0% |
| 20 | B2B vs Personal Mode | 13 | 5 | 8 | 38% |
| 21 | File Upload Validation | 14 | 3 | 11 | 21% |
| 22 | WCAG AA Compliance | 15 | 1 | 14 | 7% |
| **Total** | | **258** | **138** | **120** | **53%** |

---

## Gap Analysis — Why These 7 Suites Were Added

### Suite 12: Responsive Design
**Gap:** Original had zero responsive tests. The site uses extensive `sm:`, `md:`, `lg:` breakpoints but none were verified.
**Impact:** Mobile/tablet layouts could be broken without detection.

### Suite 13: SEO & Metadata  
**Gap:** Original had no SEO testing. `layout.tsx` defines metadata but per-page `generateMetadata()` is missing.
**Impact:** All pages share the same title/description — poor for search rankings.

### Suite 14: Smooth Scroll
**Gap:** Original tested Lenis setup but not actual scroll behavior across all pages.
**Impact:** Scroll-stuck bugs (like the About page issue) could recur on other pages.

### Suite 15: Performance
**Gap:** Zero performance metrics in original. No bundle analysis, no Core Web Vitals.
**Impact:** Three.js and WebGL could cause jank on mobile devices.

### Suite 16: Console Errors
**Gap:** Original had no runtime error detection.
**Impact:** Silent JS errors could break interactivity without visual indication.

### Suite 17: Link Integrity
**Gap:** Original assumed links work. No verification.
**Impact:** Broken links = lost conversions + poor SEO.

### Suite 18: Visual Consistency
**Gap:** Original tested components in isolation, not visual cohesion.
**Impact:** Inconsistent hover states, spacing, or border radius across pages.

---

## Execution Instructions

1. **Automated checks** (Suites 1, 7, 10, 13): Run `npm run build` + static analysis
2. **Browser automation** (Suites 2, 5, 14, 16, 17): Use `browser-use` agent on `localhost:3000`
3. **Manual verification** (Suites 3, 4, 11, 12, 15, 18): Visual inspection + dev tools
4. **Code review** (Suites 6, 8, 9): Source code audit via `code-searcher`

---

## Gap Analysis — Why Suites 19–22 Were Added

### Suite 19: Error Handling & Edge Cases
**Gap:** No `error.tsx`, `not-found.tsx`, or `global-error.tsx` files exist. API routes have basic `catch` blocks but no structured error UI. No 404 page renders for invalid routes.
**Impact:** Users hitting broken URLs see Next.js default error page (unprofessional). API failures return raw JSON without user-friendly messaging.

### Suite 20: B2B vs Personal Mode
**Gap:** Header toggle exists (`useState<b2b|personal>`) but no end-to-end verification that switching modes actually changes CTA text, link targets, and persists across navigation.
**Impact:** Core business feature — if mode switching breaks, B2B clients see wedding CTA and vice versa.

### Suite 21: File Upload Validation
**Gap:** Three file inputs exist (`accept` attributes set) but no client-side validation for file type rejection, size limits, or error feedback. No drag-and-drop visual feedback on enterprise page.
**Impact:** Users can upload invalid files (e.g., .exe for logo) with no error message. Large files could crash the browser.

### Suite 22: WCAG AA Compliance
**Gap:** No skip-to-content link, no `focus-visible` styles defined in CSS, no contrast ratio testing. Header has `aria-label` on some elements but not all interactive elements.
**Impact:** Fails WCAG 2.1 AA audit. Keyboard-only users cannot skip navigation. Focus indicators may be invisible in dark theme.

---

*Task sheet v3.0 — Expanded from 11 to 22 suites, 67 to 240 test cases*
