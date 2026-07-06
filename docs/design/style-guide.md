# Brew & Co — Style Guide

Reference images:
- `docs/design/refferances/1png.png` → **Dark theme** (luxury, intimate)
- `docs/design/refferances/2png.png` → **Light theme** (airy, organic)

Stack: Next.js 16 · React 19 · Tailwind CSS v4 · TypeScript

---

## Brand Identity

**Brew & Co** is a premium artisan coffee brand with two distinct visual modes that share the same identity. Both rely on serif display typography, warm tones, and confident layout — the difference is atmosphere.

| | Dark Theme (1png) | Light Theme (2png) |
|---|---|---|
| **Mood** | Intimate · Luxurious · Nocturnal | Airy · Organic · Daytime |
| **Background** | Deep charcoal | Warm cream |
| **Accent** | Gold `#c9a84c` | Bronze `#b5862b` |
| **Buttons** | Square / sharp edges | Pill / `rounded-full` |
| **Image style** | Dark, moody, high contrast | Bright, natural, lifestyle |
| **Layout split** | Hard 50/50 column | Open/floating image |

---

## Color System

All tokens are defined in `docs/design/tokens.css`.

### Dark Theme Palette (1png)

| Token | Hex | Usage |
|---|---|---|
| `--color-espresso-800` | `#1a1a1a` | Primary page background |
| `--color-espresso-900` | `#141414` | Deeper sections, footer |
| `--color-espresso-700` | `#252525` | Cards, elevated surfaces |
| `--color-espresso-600` | `#2e2e2e` | Borders, dividers |
| `--color-gold-500` | `#c9a84c` | Accent — highlights, CTAs, borders, prices |
| `--color-gold-400` | `#d4b86a` | Hover state on gold elements |
| `--color-amber-surface` | `#bfa76a` | Stats bar background |
| `#ffffff` | — | Primary headings |
| `--color-stone-200` | `#cccccc` | Body text |
| `--color-stone-400` | `#888888` | Captions, placeholders |

### Light Theme Palette (2png)

| Token | Hex | Usage |
|---|---|---|
| `--color-latte-200` | `#f2e9da` | Primary page background |
| `--color-latte-50` | `#fdfaf6` | Features bar, white-card sections |
| `--color-latte-300` | `#e9dccb` | Card/surface backgrounds |
| `--color-latte-400` | `#ddd0bc` | Borders, dividers |
| `--color-latte-icon` | `#ede5d8` | Feature icon circle fills |
| `--color-mocha-900` | `#2a1409` | Primary headings, nav CTA button fill |
| `--color-mocha-700` | `#5c3522` | Body text |
| `--color-mocha-800` | `#3d2010` | Nav links, strong labels |
| `--color-bronze-500` | `#b5862b` | Italic accent line, eyebrow labels |
| `--color-bronze-400` | `#c99a3e` | Hover on bronze elements |

### Semantic Aliases

Use semantic tokens in all components — never raw hex values.

```
--color-background        Page background
--color-background-alt    Alternate sections / footer
--color-surface           Cards, elevated panels
--color-accent            Primary brand accent (gold or bronze)
--color-accent-hover      Hover state of accent
--color-foreground        Primary text
--color-foreground-muted  Secondary text
--color-foreground-subtle Captions, placeholders
--color-border            Default border
--color-border-accent     Accent / focused border
```

Apply `.theme-light` or `data-theme="light"` to the `<html>` element to swap to the light palette.

### Color Rules

**Dark theme:**
- Backgrounds are always dark espresso — never use `#fff` as a background.
- Gold `#c9a84c` is used sparingly: one highlighted word per headline, price displays, active/focused borders.
- Body text is `#cccccc` (never pure white) to reduce eye strain on dark backgrounds.

**Light theme:**
- Background is warm cream — never cold grey or pure white as the primary surface.
- Bronze `#b5862b` is used on the italic headline line, eyebrow text, and hover states only.
- Button fill is dark mocha `#2a1409`, not the bronze, to maintain readability.
- Dividers use `--color-latte-400` — very subtle, never harsh grey lines.

---

## Typography

### Font Families

| Role | Font | Fallback | Token |
|---|---|---|---|
| Display / Headings | Playfair Display | Georgia, serif | `--font-display` |
| Body / UI | Geist Sans | Inter, system-ui | `--font-sans` |
| Code / Mono | Geist Mono | Fira Code, monospace | `--font-mono` |

**Loading Playfair Display** (add to `app/layout.tsx`):
```tsx
import { Playfair_Display } from "next/font/google";

const playfair = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  style: ["normal", "italic"],   // italic required for light theme
});
```

### Type Scale

| Name | Size | Line Height | Weight | Use |
|---|---|---|---|---|
| `display-2xl` | 96px / 6rem | 1.0 | 700 | Mega hero |
| `display-xl` | 72px / 4.5rem | 1.05 | 700 | Section heroes |
| `display-lg` | 60px / 3.75rem | 1.1 | 700–800 | Hero heading |
| `display-md` | 48px / 3rem | 1.15 | 700 | Sub-hero headings |
| `heading-xl` | 36px / 2.25rem | 1.2 | 600 | Section headings |
| `heading-lg` | 30px / 1.875rem | 1.25 | 600 | Card headings |
| `heading-md` | 24px / 1.5rem | 1.3 | 600 | Component headings |
| `heading-sm` | 20px / 1.25rem | 1.4 | 600 | Smaller headings |
| `body-lg` | 18px / 1.125rem | 1.75 | 400 | Intro paragraphs |
| `body-md` | 16px / 1rem | 1.75 | 400 | Default body |
| `body-sm` | 14px / 0.875rem | 1.5 | 400 | Secondary text |
| `label` | 12px / 0.75rem | 1.4 | 500 | Labels, tags, nav |
| `caption` | 10px / 0.625rem | 1.4 | 400 | Captions, meta |

### Heading Patterns by Theme

**Dark theme (1png):**
```
font-display, bold, white → one word wrapped in text-gold-500
```
Example: "Enjoy Your Morning **Coffee**"

**Light theme (2png) — dual-line serif:**
```
Line 1: font-display, extrabold, mocha-900, upright
Line 2: font-display, bold, bronze-500, italic
```
Example:
```tsx
<h1>
  <span className="block font-display text-7xl font-extrabold text-mocha-900 leading-tight">
    Coffee Crafted for
  </span>
  <span className="block font-display text-7xl font-bold italic text-bronze-500 leading-tight">
    Every Moment
  </span>
</h1>
```
The italic bronze line is the signature pattern of the light theme. Always apply it to the last or most evocative line of the heading.

### Letter Spacing

| Context | Value | Token |
|---|---|---|
| Uppercase labels / nav links | 0.1–0.2em | `tracking-wider` / `tracking-widest` |
| Display headings | −0.01em | `tracking-tight` |
| Body text | 0 | `tracking-normal` |
| Feature labels | 0.05em | `tracking-wide` |
| All-caps eyebrow (dark theme) | 0.2em | `tracking-widest` |

### Eyebrow Patterns

**Dark theme:** `— uppercase text, tracking-widest, text-gold-500`

**Light theme:** `— ☕ Brewed to Perfection` with a short line prefix, bean icon, bronze color
```tsx
<div className="flex items-center gap-2 text-bronze-500">
  <span className="w-6 h-px bg-bronze-500" />
  {/* coffee bean icon 14px */}
  <span className="font-sans text-sm font-medium text-bronze-500">
    Brewed to Perfection
  </span>
</div>
```

---

## Spacing & Layout

### Spacing Scale

Follows an 8px base unit. Full scale in `tokens.css`.
Key values: `4 · 8 · 12 · 16 · 20 · 24 · 32 · 40 · 48 · 64 · 80 · 96 · 128px`

### Layout Grid

| Breakpoint | Columns | Gutter | Side Padding |
|---|---|---|---|
| Mobile (`< 640px`) | 4 | 16px | 16px |
| Tablet (`640px–1024px`) | 8 | 24px | 32px |
| Desktop (`1024px–1280px`) | 12 | 24px | 48px |
| Wide (`> 1280px`) | 12 | 32px | 80px |

**Max site width:** `1440px`, centered with `mx-auto`.

### Section Rhythm

- Hero section: `min-h-screen` or `min-h-[90vh]`
- Section vertical padding: `py-20` mobile → `py-32` desktop
- Component internal padding: `p-6` to `p-10`

---

## Borders & Surfaces

### Dark Theme
- Default border: `1px solid var(--color-espresso-600)` — subtle, barely visible
- Accent border: `1px solid var(--color-gold-500)` — image frames, focused inputs
- Cards: sharp corners, no radius
- Hero image: `ring-1 ring-gold-500`

### Light Theme
- Default border: `1px solid var(--color-latte-400)` — warm, soft
- Accent border: `1px solid var(--color-bronze-500)` — focused elements
- Cards: `rounded-2xl` or `rounded-3xl` for softness
- Feature icon circles: `rounded-full bg-latte-icon`
- No shadow on cards by default; use `--shadow-latte-md` on hover

---

## Button Shape Rules

This is a critical difference between the two themes:

| Theme | Shape | Border Radius |
|---|---|---|
| Dark (1png) | Square/rectangular | `rounded-none` or `rounded-sm` |
| Light (2png) | Pill | `rounded-full` |

Never mix pill buttons with the dark theme or sharp buttons with the light theme.

---

## Motion & Animation

### Principles

- Motion is deliberate and smooth in both themes — never bouncy.
- `ease-out` for entrances, `ease-in` for exits.
- Light theme can afford slightly softer, longer transitions (`300ms`) to match its organic feel.
- Dark theme keeps transitions snappy (`150–250ms`) to feel precise and confident.

### Standard Transitions

| Element | Duration | Easing | Property |
|---|---|---|---|
| Buttons (hover) | 250ms | ease-out | color, background-color, border-color |
| Nav links | 150ms | ease-out | color, opacity |
| Cards (hover lift) | 300ms | ease-out | transform, box-shadow |
| Image zoom on hover | 400ms | ease-out | transform (scale) |
| Section reveals | 600ms | ease-out | transform, opacity |

---

## Iconography

- Use minimal, line-based icons — no filled/solid sets.
- Recommended: **Lucide React** (`lucide-react`)
- Stroke width: `1.5px` (default Lucide)
- Sizes: `16px` inline, `20px` controls, `24px` feature icons, `32px` hero icons

**Light theme feature icons:** Wrap in a `48px` circle (`bg-latte-icon rounded-full`) before the icon.

---

## Photography & Imagery

### Dark Theme (1png)
- Style: Close-up, moody, high-contrast, warm shadows
- Treatment: Deep blacks, rich browns, minimal highlights
- Aspect ratios: Hero `3:2`, Product cards `4:3`
- Always `object-cover object-center`
- Apply `ring-1 ring-gold-500` to hero feature images

### Light Theme (2png)
- Style: Bright, natural light, lifestyle — props like wooden spoons, ceramic bowls, cookies
- Treatment: Soft warm whites, natural textures, shallow depth of field
- Image bleeds into the page — no hard-edged container box
- Objects (spoon, plate) can visually extend past the layout grid for a dynamic feel
- Aspect ratios: Hero is full-bleed right half, product cards `1:1` or `4:3`

---

## Accessibility

Minimum: **WCAG AA** (4.5:1 body, 3:1 large text)

**Dark theme:**
- `#fff` on `#1a1a1a`: ~13.5:1 ✓
- `#c9a84c` on `#1a1a1a`: ~5.8:1 ✓ (large text)
- `#ccc` on `#1a1a1a`: ~8.6:1 ✓

**Light theme:**
- `#2a1409` on `#f2e9da`: ~14.2:1 ✓
- `#b5862b` on `#f2e9da`: ~4.6:1 ✓
- `#5c3522` on `#f2e9da`: ~7.8:1 ✓

**Focus ring — dark theme:**
```
focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2 focus-visible:ring-offset-espresso-800
```

**Focus ring — light theme:**
```
focus-visible:ring-2 focus-visible:ring-bronze-500 focus-visible:ring-offset-2 focus-visible:ring-offset-latte-200
```
