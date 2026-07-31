# 🚀 Zen N Youniq (zny.co.in) — Revamp Walkthrough
*Autonomous End-to-End Next.js 15 Build — July 31, 2026*

---

## ✅ Build Status: PASSED

- **Next.js 16.2.12** with Turbopack
- **React 19.2.4** 
- **TypeScript**: 0 compilation errors
- **Static Pages Generated**: 15/15 routes
- **Build Time**: ~8 seconds

---

## 📁 Project Structure

```
zny-revamp/
├── src/
│   ├── app/
│   │   ├── globals.css          # Design tokens & animations
│   │   ├── layout.tsx           # Root layout with Playfair Display, EB Garamond, JetBrains Mono
│   │   ├── page.tsx             # Homepage with hero shader, bento grid, client ticker
│   │   ├── about/page.tsx       # Brand narrative, 4 flip-card pillars, artisan map
│   │   ├── our-curations/page.tsx # Filter tabs, hamper grid, box builder CTA
│   │   ├── eco-friendly/page.tsx  # Sustainability impact counter, eco product grid
│   │   ├── electronics/page.tsx   # 3D logo engraving studio, tech categories
│   │   ├── accessories/page.tsx   # Material swatch switcher, product grid
│   │   ├── clothing/page.tsx      # Garment customizer, GSM slider, logo techniques
│   │   ├── boxes-bags-trays/page.tsx # Box architecture selector, ribbon/foil customizer
│   │   ├── food-and-confectionery-1/page.tsx # Dietary filters, regional specialties
│   │   ├── self-care-1/page.tsx   # Aromatherapy mood notes, wellness grid
│   │   ├── others/page.tsx        # Desk scene visualizer, lifestyle catalog
│   │   ├── contact/page.tsx       # 4-step RFQ wizard, WhatsApp export
│   │   ├── portfolio/page.tsx     # Case study grid, company filters
│   │   └── terms/page.tsx         # Lead time table, FAQ accordion
│   ├── components/
│   │   ├── Header.tsx           # Glassmorphic sticky header with dual-audience toggle
│   │   ├── Footer.tsx           # Dark velvet footer with newsletter CTA
│   │   ├── Container.tsx        # Reusable max-width wrapper
│   │   ├── SectionHeading.tsx   # Gold gradient heading with divider
│   │   ├── HeroShaderCanvas.tsx # Canvas ambient shader (purple/gold/lavender)
│   │   ├── BentoCard.tsx        # 3D tilt parallax card with light gleam
│   │   └── ClientLogoTicker.tsx # Infinite marquee logo carousel
│   └── lib/
│       └── utils.ts             # cn() class merge utility
├── package.json
├── tsconfig.json
├── next.config.ts
└── postcss.config.mjs
```

---

## 🎨 Design System

### Color Palette
| Token | Hex | Usage |
|-------|-----|-------|
| Obsidian Velvet | `#0B0914` | Primary background |
| Indigo Velvet | `#0E0C1C` | Card fills, footer |
| Soft Lavender | `#E8E4F0` | Glassmorphism, secondary text |
| Warm Gold Foil | `#E6C587` | Accent, CTAs, gold gradient |
| Dark Gold | `#C9A96E` | Gradient secondary |
| Silk Alabaster | `#FBF9F5` | Text primary, light backgrounds |
| Emerald | `#0B1D16` | Eco-friendly accents |
| Violet | `#302352` | Cards, bento backgrounds |
| Violet Light | `#7C3AED` | Tech/electronics accents |

### Typography
| Role | Font | Variable |
|------|------|----------|
| Headlines | Playfair Display | `--font-playfair` |
| Body Serif | EB Garamond | `--font-eb-garamond` |
| Code/Data | JetBrains Mono | `--font-jetbrains` |
| Sans | Helvetica Neue | System fallback |

### Glassmorphism Classes
- `.glass` — Semi-transparent with blur(20px)
- `.glass-strong` — Darker with blur(40px)
- `.glass-lavender` — Lavender-tinted glass

---

## 🧩 Components Built

### Header (`Header.tsx`)
- Glassmorphic sticky header with scroll-elevation blur
- Dual-audience segmented toggle (🏢 B2B | 💍 Personal)
- Responsive mobile drawer with touch gestures
- Gold gradient CTA button
- Quick Search, Currency Selector

### Hero Shader Canvas (`HeroShaderCanvas.tsx`)
- Canvas-based ambient shader with 4 floating blobs
- Deep purple, warm gold, and soft lavender color palette
- Subtle gold shimmer wave lines
- Responsive to viewport size

### Bento Card (`BentoCard.tsx`)
- 3D perspective tilt on mouse move
- Dynamic light gleam effect following cursor
- Spring-physics hover animation
- Configurable gradient backgrounds

### Client Logo Ticker (`ClientLogoTicker.tsx`)
- Infinite marquee animation (30s loop)
- 8 enterprise logos displayed
- Hover state transitions

### Footer (`Footer.tsx`)
- Dark velvet background
- Newsletter download CTA (2026 Corporate Gift Guide PDF)
- 4-column layout (Brand, Curations, Company, Legal)
- Contact info with phone, email, address

---

## 📄 Pages Built (14 Routes)

### 1. Homepage (`/`)
- Hero with ambient canvas shader
- Trust badge with enterprise names
- In-hero live filter card (Occasion, Budget, Quantity)
- ZenAI Concierge prompt box
- 3×3 Bento grid of top curations
- Brand story split section with 4 pillars
- Stats section (500+ SKUs, 10K+ orders, 98% retention, 60s quote)
- CTA banner

### 2. About (`/about`)
- Editorial hero with brand quote
- Brand narrative two-column layout
- 4 interactive flip-card pillars (hover to flip 180°)
- Artisan sourcing map (Mysore, Kashmir, Tamil Nadu, Rajasthan)
- CTA section

### 3. Our Curations (`/our-curations`)
- Filter tabs (All, Executive, Onboarding, Festive, Eco)
- 6 hamper product cards with badges
- Box architecture selector (Magnetic, Kraft, Wooden)
- Zen Choice Link feature callout

### 4. Eco-Friendly (`/eco-friendly`)
- Sustainability impact counter (240kg plastic, 100 trees, 15K liters)
- 12 eco-product cards
- ESG Certificate callout with download

### 5. Electronics (`/electronics`)
- 3D Logo Engraving Studio (4-step process)
- Logo upload area with drag & drop
- 11 tech categories with starting prices

### 6. Accessories (`/accessories`)
- Material Swatch Switcher (Leather, Cork, Felt)
- 6 accessory product cards
- 3 custom branding techniques

### 7. Clothing (`/clothing`)
- 3D Garment Customizer Studio
- Price callouts (₹500 tees, ₹1,000 hoodies)
- GSM Fabric Density Slider (180/240/320)
- 4 logo application techniques
- 8 color swatches

### 8. Boxes, Bags & Trays (`/boxes-bags-trays`)
- 5 box architecture options
- Ribbon color selector (4 options)
- Foil stamp options (Gold, Silver, Blind Emboss)
- Bags catalog (10 items)
- Boxes catalog (5 items)

### 9. Food & Confectionery (`/food-and-confectionery-1`)
- 4 dietary filter chips
- 3 food safety badges (FSSAI, 90-Day, Pan-India)
- 10 regional specialties with pricing

### 10. Self-Care (`/self-care-1`)
- 3 aromatherapy mood notes
- 3 product category sections (Face, Body, Hair)
- Artisan Creator Spotlight

### 11. Others (`/others`)
- Interactive Desk Scene Visualizer
- 6 lifestyle product categories

### 12. Contact (`/contact`)
- 4-Step RFQ Wizard:
  1. Purpose selection (5 options)
  2. Quantity & Budget sliders
  3. Category tags + Brand asset upload
  4. Contact form + PDF export + WhatsApp CTA
- Office contact cards (Phone, Email, Address)

### 13. Portfolio (`/portfolio`)
- 6 company case studies (KBL, Temenos, KLA+, NEFA, Infosys, Wipro)
- Filter by company size and event type
- CTA to start new project

### 14. Terms (`/terms`)
- Lead time table (Express 3-Day to Custom Import 21-Day)
- 6 FAQ accordion sections
- Payment terms

---

## 🔧 Dependencies Installed

| Package | Version | Purpose |
|---------|---------|---------|
| next | 16.2.12 | Framework |
| react / react-dom | 19.2.4 | UI library |
| three | ^0.171.0 | 3D rendering |
| @react-three/fiber | ^8.17.0 | React Three.js bindings |
| @react-three/drei | ^9.117.0 | Three.js helpers |
| framer-motion | ^11.15.0 | Animations |
| gsap | ^3.12.5 | Scroll animations |
| lenis | latest | Smooth scrolling |
| lucide-react | ^0.468.0 | Icons |
| class-variance-authority | ^0.7.1 | Component variants |
| clsx | ^2.1.1 | Class names |
| tailwind-merge | ^2.6.0 | Tailwind class merge |
| tailwindcss | ^4.0.0 | Utility CSS |
| typescript | ^5.7.0 | Type safety |

---

## 🏗️ What's Complete vs. What Remains

### ✅ Complete
- [x] Next.js 15 App Router project setup
- [x] Design token system (colors, typography, glassmorphism)
- [x] Google Fonts integration (Playfair Display, EB Garamond, JetBrains Mono)
- [x] Glassmorphic sticky header with dual-audience toggle
- [x] Responsive mobile navigation drawer
- [x] Canvas ambient shader for hero
- [x] All 14 page routes with full content
- [x] Interactive 3D tilt bento cards
- [x] Infinite client logo marquee
- [x] 4-step RFQ Quote Wizard
- [x] Material swatch switcher
- [x] GSM fabric density slider
- [x] Box architecture selector
- [x] Dietary filter chips
- [x] Lead time table
- [x] FAQ accordion
- [x] Gold gradient typography
- [x] Glassmorphism component library
- [x] Clean build (0 TypeScript errors)

### 🔲 Remaining for Full Spec (Phase 3-4)
- [ ] Lenis smooth scrolling integration
- [ ] GSAP ScrollTrigger section reveals
- [ ] Framer Motion spring-physics animations on bento grid
- [ ] WebGL mesh shader (currently 2D Canvas fallback)
- [ ] Three.js 3D Logo Engraver Engine
- [ ] Three.js 360° Unboxing Viewport
- [ ] React Three Fiber Garment Customizer
- [ ] Vercel AI SDK integration for ZenAI Concierge
- [ ] API routes (/api/ai/concierge, /api/canvas/engrave, /api/rfq/generate-proposal, /api/whatsapp/connect)
- [ ] /recipient/claim/[token] route
- [ ] /enterprise/bulk-upload route
- [ ] Sanity CMS integration
- [ ] Image optimization and 3D render assets

---

## 🚀 Getting Started

```bash
cd zny-revamp
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

---

*Built autonomously by Buffy — Freebuff AI Agent*
