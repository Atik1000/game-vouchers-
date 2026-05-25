# 🎮 GameVoucher Hub

A modern, animated landing page for an African gaming voucher marketplace — built with **Next.js 14 + TypeScript + Tailwind CSS + Framer Motion + GSAP**.

Recreated to match the supplied design screenshots while restructuring the layout to a top-to-bottom flow with ambient animations inspired by ayishasoft.com.

---

## ✨ What's inside

### Layout (top → bottom)
1. **Navbar** — Logo (left) · Home / Vouchers / Security / Support (middle, no "How it works") · Cart (right)
2. **Hero** — Big headline, gaming background image, CTAs, trust strip, parallax mouse effect
3. **Popular Gaming Vouchers** — Full 12-card grid (PlayStation, Xbox, Steam, Google Play, Roblox, PUBG, Free Fire) with hover lift + gradient border
4. **Available in 3 Countries** — Kenya (M-Pesa) / Tanzania (Mobile Money) / South Africa (Cards)
5. **Instant Delivery** — Animated phone mockup + feature list
6. **Email Delivery** ✨ *new section* — Email mockup, subscribe form
7. **How It Works** — 4 numbered steps with dotted connector
8. **Big CTA** — Animated gradient banner, stats, dual CTAs (replaces "Always Ready with Backup")
9. **Footer**

### Animations
- 🌌 **Ambient background**: GSAP-driven floating gradient orbs + canvas particle network + subtle grid (ayishasoft-style)
- 🎴 **Card hover**: lift, glow, animated gradient border, shine sweep
- 📱 **Parallax**: hero image follows the mouse subtly
- 🎬 **Scroll reveals**: every section staggers in via Framer Motion
- ✨ **Floating elements**: phone overlay tags, hero sparkles, CTA stars

### Stack
- Next.js 14 (App Router) · React 18 · TypeScript 5
- Tailwind CSS 3 with custom theme (neon colors, glass effects, keyframes)
- Framer Motion (component animations)
- GSAP (background orbs + parallax)
- lucide-react (UI icons)
- Custom SVG icons for platforms (PlayStation, Xbox, Steam, etc.) and country flags

---

## 🚀 Run locally

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

For production:
```bash
npm run build
npm start
```

---

## 📁 Project structure

```
gamevoucher-hub/
├── app/
│   ├── globals.css         # Tailwind + custom utilities & animations
│   ├── layout.tsx
│   └── page.tsx            # Composes all sections in order
├── components/
│   ├── BackgroundAnimation.tsx   # GSAP + canvas ambient bg
│   ├── Navbar.tsx
│   ├── VoucherCard.tsx
│   ├── Footer.tsx
│   ├── icons/index.tsx           # All SVG icons & flags
│   └── sections/
│       ├── Hero.tsx
│       ├── PopularVouchers.tsx
│       ├── AvailableCountries.tsx
│       ├── InstantDelivery.tsx
│       ├── EmailDelivery.tsx     # New section
│       ├── HowItWorks.tsx
│       └── BigCTA.tsx
├── lib/data.ts             # Voucher catalog
├── public/hero-bg.jpg      # The hero gaming background image
├── tailwind.config.ts
├── tsconfig.json
├── next.config.mjs
├── postcss.config.mjs
└── package.json
```

---

## 🎨 Customize

- **Colors**: edit the `neon` and `bg` palettes in `tailwind.config.ts`.
- **Voucher list**: edit `lib/data.ts`.
- **Animations**: tune timings in `components/BackgroundAnimation.tsx` (GSAP) and inside each section file (Framer Motion).
- **Hero image**: replace `public/hero-bg.jpg`.

Built with care. Enjoy ⚡
# gamevoucher-hub
