# Brew & Co — Component Specs

All class names are Tailwind v4 utilities. Tokens live in `docs/design/tokens.css`.
Two themes — **Dark** (1png) and **Light** (2png) — are shown side by side where they differ.
Import `Playfair_Display` with `style: ["normal", "italic"]` in `app/layout.tsx`.

---

## Navigation

### Dark Theme (1png)
Transparent over hero, dark on scroll. Logo left, links right, hamburger mobile.

```tsx
<header
  className="fixed top-0 z-50 w-full px-8 py-5 flex items-center justify-between
             transition-colors duration-[400ms]
             data-[scrolled=true]:bg-espresso-900/95 data-[scrolled=true]:backdrop-blur-sm"
>
  <span className="font-display text-lg font-bold text-foreground tracking-tight">
    Brew & Co
  </span>

  <nav className="hidden md:flex items-center gap-8">
    <a className="font-sans text-sm text-stone-300 tracking-wide
                  hover:text-foreground transition-colors duration-[150ms]
                  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500">
      Menu
    </a>
    {/* more links */}
  </nav>

  <button className="md:hidden text-foreground p-2
                     focus-visible:outline-none focus-visible:ring-2
                     focus-visible:ring-gold-500 focus-visible:ring-offset-2
                     focus-visible:ring-offset-espresso-800">
    {/* Lucide Menu 20px */}
  </button>
</header>
```

---

### Light Theme (2png)
Static top bar (not transparent/sticky). Centered links, search + cart icons, pill CTA far right.

```tsx
<header className="w-full bg-latte-200 px-8 py-4 flex items-center justify-between">

  {/* Center: nav links */}
  <nav className="hidden md:flex items-center gap-8 mx-auto">
    {["Home", "About", "Menu", "Shop", "Blog", "Contact"].map((link) => (
      <a
        key={link}
        className="font-sans text-sm font-medium text-mocha-800 tracking-wide
                   relative after:absolute after:bottom-0 after:left-0 after:w-full after:h-px
                   after:bg-mocha-900 after:scale-x-0 hover:after:scale-x-100
                   after:transition-transform after:duration-[200ms]
                   aria-[current=page]:after:scale-x-100
                   focus-visible:outline-none focus-visible:ring-2
                   focus-visible:ring-bronze-500"
      >
        {link}
      </a>
    ))}
  </nav>

  {/* Right: icons + CTA */}
  <div className="flex items-center gap-4 ml-auto">
    <button className="text-mocha-800 p-1 hover:text-mocha-900 transition-colors duration-[150ms]
                       focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze-500">
      {/* Lucide Search 20px */}
    </button>
    <button className="relative text-mocha-800 p-1 hover:text-mocha-900 transition-colors
                       focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze-500">
      {/* Lucide ShoppingBag 20px */}
      <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-bronze-500
                       text-white text-[10px] font-bold flex items-center justify-center">
        2
      </span>
    </button>
    <ButtonLightPrimary>Order Now</ButtonLightPrimary>
  </div>
</header>
```

---

## Hero Section

### Dark Theme (1png)
Hard 50/50 column split. Left = dark content, right = full-bleed image with gold border.

```tsx
<section className="flex min-h-screen">
  {/* Left: Content panel */}
  <div className="flex flex-col justify-between w-full md:w-1/2 bg-espresso-800
                  px-10 py-14 md:px-16 md:py-20">
    <div>{/* logo / top nav */}</div>

    <div className="flex flex-col gap-8 max-w-md">
      {/* Eyebrow */}
      <span className="font-sans text-xs font-medium tracking-widest uppercase text-gold-500">
        Brew & Co
      </span>

      {/* Heading */}
      <h1 className="font-display text-6xl font-bold leading-[1.05] tracking-tight text-white">
        Enjoy Your Morning{" "}
        <span className="text-gold-500">Coffee</span>
      </h1>

      <p className="font-sans text-sm leading-relaxed text-stone-300 max-w-sm">
        Pour your morning cup and discover the finest single-origin blends,
        carefully roasted for depth and character.
      </p>

      <div className="flex items-center gap-8 pt-4">
        <span className="font-display text-2xl font-semibold text-gold-500">$16.00</span>
        <ButtonDarkOutline>Shop Now →</ButtonDarkOutline>
      </div>
    </div>

    <div />
  </div>

  {/* Right: Image */}
  <div className="hidden md:block relative w-1/2 ring-1 ring-gold-500">
    <Image
      src="/hero-coffee.jpg"
      alt="Fresh ground coffee beans and sugar cubes in dark metal bowls"
      fill
      className="object-cover object-center"
      priority
    />
  </div>
</section>
```

---

### Light Theme (2png)
Open layout — content left, image floats right without a hard container. Image objects bleed past edges.

```tsx
<section className="relative min-h-screen bg-latte-200 overflow-hidden">
  {/* Nav sits inside the section at top */}
  <LightNav />

  {/* Content + floating image */}
  <div className="relative z-10 max-w-site mx-auto px-8 md:px-16 pt-12 pb-32 flex items-center">
    {/* Left: Text block */}
    <div className="w-full md:w-1/2 flex flex-col gap-6 max-w-lg">
      {/* Eyebrow */}
      <div className="flex items-center gap-2 text-bronze-500">
        <span className="w-6 h-px bg-bronze-500" />
        {/* coffee bean icon 14px */}
        <span className="font-sans text-sm font-medium">Brewed to Perfection</span>
      </div>

      {/* Heading — dual-line serif */}
      <h1 className="leading-[1.0]">
        <span className="block font-display text-7xl font-extrabold text-mocha-900">
          Coffee Crafted for
        </span>
        <span className="block font-display text-7xl font-bold italic text-bronze-500">
          Every Moment
        </span>
      </h1>

      <p className="font-sans text-base text-mocha-700 leading-relaxed max-w-sm">
        Made with premium beans and passion,
        delivered to elevate your everyday.
      </p>

      {/* Dual CTAs */}
      <div className="flex items-center gap-4 pt-4">
        <ButtonLightPrimary>Explore Menu →</ButtonLightPrimary>
        <ButtonLightOutline>Shop Coffee</ButtonLightOutline>
      </div>
    </div>

    {/* Right: Floating image — no box, bleeds naturally */}
    <div className="hidden md:block absolute right-0 top-0 w-[55%] h-full">
      <Image
        src="/hero-latte.jpg"
        alt="Latte with cinnamon, coffee beans and cookies on a ceramic tray"
        fill
        className="object-cover object-left-center"
        priority
      />
    </div>
  </div>
</section>
```

---

## Buttons

### Dark Theme — Outlined (primary CTA, 1png)
Square corners. Dark fill + gold border. Fills gold on hover.

```tsx
<button
  className="inline-flex items-center gap-3 px-6 py-3
             font-sans text-sm font-medium tracking-wide text-white
             border border-gold-500 bg-espresso-700
             transition-colors duration-[250ms] ease-out
             hover:bg-gold-500 hover:text-espresso-900
             focus-visible:outline-none focus-visible:ring-2
             focus-visible:ring-gold-500 focus-visible:ring-offset-2
             focus-visible:ring-offset-espresso-800"
>
  {children}
</button>
```

### Dark Theme — Ghost (secondary, 1png)

```tsx
<button
  className="inline-flex items-center gap-2 px-6 py-3
             font-sans text-sm font-medium tracking-wide text-stone-300
             bg-transparent border border-espresso-600
             transition-colors duration-[250ms] ease-out
             hover:border-stone-300 hover:text-white
             focus-visible:outline-none focus-visible:ring-2
             focus-visible:ring-gold-500 focus-visible:ring-offset-2
             focus-visible:ring-offset-espresso-800"
>
  {children}
</button>
```

### Dark Theme — Solid (high emphasis, 1png)

```tsx
<button
  className="inline-flex items-center gap-2 px-8 py-3.5
             font-sans text-sm font-semibold tracking-wide text-espresso-900
             bg-gold-500 rounded-none
             transition-colors duration-[250ms] ease-out
             hover:bg-gold-400
             focus-visible:outline-none focus-visible:ring-2
             focus-visible:ring-gold-500 focus-visible:ring-offset-2
             focus-visible:ring-offset-espresso-800"
>
  {children}
</button>
```

---

### Light Theme — Primary Pill (2png)
Mocha fill, white text, fully rounded. Used for "EXPLORE MENU", "ORDER NOW".

```tsx
<button
  className="inline-flex items-center gap-2 px-6 py-3
             font-sans text-sm font-semibold tracking-wide text-white
             bg-mocha-900 rounded-full
             transition-colors duration-[250ms] ease-out
             hover:bg-mocha-800
             focus-visible:outline-none focus-visible:ring-2
             focus-visible:ring-bronze-500 focus-visible:ring-offset-2
             focus-visible:ring-offset-latte-200"
>
  {children}
</button>
```

### Light Theme — Outline Pill (secondary, 2png)
Ghost pill. Used for "SHOP COFFEE".

```tsx
<button
  className="inline-flex items-center gap-2 px-6 py-3
             font-sans text-sm font-semibold tracking-wide text-mocha-900
             bg-transparent border border-mocha-900 rounded-full
             transition-colors duration-[250ms] ease-out
             hover:bg-mocha-900 hover:text-white
             focus-visible:outline-none focus-visible:ring-2
             focus-visible:ring-bronze-500 focus-visible:ring-offset-2
             focus-visible:ring-offset-latte-200"
>
  {children}
</button>
```

---

## Stats Bar (Dark Theme — 1png)

Amber surface, three metrics, display serif numbers.

```tsx
<div className="w-full bg-[#bfa76a] px-10 py-8 flex items-center justify-around">
  {[
    { value: "550+", label: "Happy Customers" },
    { value: "470+", label: "Positive Reviews" },
    { value: "15K+", label: "Total Orders" },
  ].map(({ value, label }) => (
    <div key={label} className="flex flex-col items-center gap-1">
      <span className="font-display text-3xl font-bold text-espresso-900">{value}</span>
      <span className="font-sans text-sm tracking-wide text-espresso-700">{label}</span>
    </div>
  ))}
</div>
```

---

## Features Bar (Light Theme — 2png)

White/cream bar at bottom of hero. Four columns, icon circle + title + description.

```tsx
<div className="w-full bg-latte-50 border-t border-latte-400">
  <div className="max-w-site mx-auto px-8 py-8 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0
                  md:divide-x md:divide-latte-400">
    {features.map(({ icon: Icon, title, description }) => (
      <div key={title} className="flex items-start gap-4 md:px-8 first:pl-0 last:pr-0">
        {/* Icon circle */}
        <div className="flex-shrink-0 w-12 h-12 rounded-full bg-latte-icon
                        flex items-center justify-center">
          <Icon size={22} className="text-mocha-800" strokeWidth={1.5} />
        </div>
        <div className="flex flex-col gap-1">
          <span className="font-sans text-sm font-semibold text-mocha-900">{title}</span>
          <span className="font-sans text-xs text-mocha-600 leading-relaxed">{description}</span>
        </div>
      </div>
    ))}
  </div>
</div>

// Data:
const features = [
  { icon: Coffee,   title: "Premium Beans",    description: "Sourced from the finest coffee farms worldwide." },
  { icon: Flame,    title: "Expertly Roasted", description: "Roasted to perfection for rich aroma and flavor." },
  { icon: Leaf,     title: "Fresh & Natural",  description: "No additives, no shortcuts. Just pure coffee." },
  { icon: Truck,    title: "Fast Delivery",    description: "Freshly packed and delivered to your door." },
];
```

---

## Product Card

### Dark Theme (1png)
Sharp corners, gold border on hover, image zoom.

```tsx
<article
  className="flex flex-col bg-espresso-700 border border-espresso-600
             transition-all duration-[300ms] ease-out
             hover:border-gold-500 hover:shadow-[0_0_20px_0_rgb(201_168_76/0.15)]
             group"
>
  <div className="relative aspect-[4/3] overflow-hidden">
    <Image src={product.image} alt={product.imageAlt} fill
      className="object-cover object-center transition-transform duration-[400ms] ease-out
                 group-hover:scale-105" />
  </div>
  <div className="flex flex-col gap-3 p-6">
    <span className="font-sans text-xs uppercase tracking-widest text-gold-500">
      {product.category}
    </span>
    <h3 className="font-display text-xl font-semibold text-white leading-snug">
      {product.name}
    </h3>
    <p className="font-sans text-sm text-stone-300 leading-relaxed">{product.description}</p>
    <div className="flex items-center justify-between pt-2">
      <span className="font-display text-xl font-semibold text-gold-500">${product.price}</span>
      <ButtonDarkOutline>Add to Cart</ButtonDarkOutline>
    </div>
  </div>
</article>
```

### Light Theme (2png)
Rounded corners, warm cream surface, subtle latte shadow on hover.

```tsx
<article
  className="flex flex-col bg-latte-50 rounded-2xl border border-latte-400
             transition-all duration-[300ms] ease-out
             hover:shadow-[0_10px_24px_-4px_rgb(42_20_9/0.14)]
             group overflow-hidden"
>
  <div className="relative aspect-[4/3] overflow-hidden">
    <Image src={product.image} alt={product.imageAlt} fill
      className="object-cover object-center transition-transform duration-[400ms] ease-out
                 group-hover:scale-105" />
  </div>
  <div className="flex flex-col gap-3 p-6">
    <span className="font-sans text-xs font-medium tracking-wider text-bronze-500">
      {product.category}
    </span>
    <h3 className="font-display text-xl font-semibold text-mocha-900 leading-snug">
      {product.name}
    </h3>
    <p className="font-sans text-sm text-mocha-700 leading-relaxed">{product.description}</p>
    <div className="flex items-center justify-between pt-2">
      <span className="font-display text-xl font-semibold text-mocha-900">${product.price}</span>
      <ButtonLightPrimary>Add to Cart</ButtonLightPrimary>
    </div>
  </div>
</article>
```

---

## Section Heading

### Dark Theme

```tsx
<div className="flex flex-col gap-3 max-w-lg">
  <span className="font-sans text-xs uppercase tracking-widest text-gold-500">{eyebrow}</span>
  <h2 className="font-display text-5xl font-bold text-white leading-tight tracking-tight">
    {heading}
  </h2>
  {sub && <p className="font-sans text-base text-stone-300 leading-relaxed max-w-md">{sub}</p>}
</div>
```

### Light Theme (dual-serif pattern)

```tsx
<div className="flex flex-col gap-4 max-w-lg">
  {/* Eyebrow with decoration */}
  <div className="flex items-center gap-2 text-bronze-500">
    <span className="w-6 h-px bg-bronze-500" />
    <span className="font-sans text-sm font-medium">{eyebrow}</span>
  </div>
  <h2 className="leading-tight">
    <span className="block font-display text-5xl font-extrabold text-mocha-900">{headingLine1}</span>
    <span className="block font-display text-5xl font-bold italic text-bronze-500">{headingLine2}</span>
  </h2>
  {sub && <p className="font-sans text-base text-mocha-700 leading-relaxed max-w-md">{sub}</p>}
</div>
```

---

## Dividers

```tsx
{/* Dark theme — gold tint */}
<hr className="border-0 h-px bg-gold-500/30" />
<div className="w-12 h-px bg-gold-500" />  {/* short decorative */}

{/* Light theme — latte */}
<hr className="border-0 h-px bg-latte-400" />
<div className="w-12 h-px bg-bronze-500" />  {/* short decorative */}
```

---

## Input / Form Fields

### Dark Theme

```tsx
<div className="flex flex-col gap-1.5">
  <label className="font-sans text-xs uppercase tracking-wider text-stone-300">{label}</label>
  <input
    className="w-full bg-espresso-700 border border-espresso-600 px-4 py-3
               font-sans text-sm text-white placeholder:text-stone-500
               transition-colors duration-[150ms]
               hover:border-stone-500
               focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500/50"
    placeholder={placeholder}
  />
</div>
```

### Light Theme

```tsx
<div className="flex flex-col gap-1.5">
  <label className="font-sans text-xs font-medium tracking-wide text-mocha-700">{label}</label>
  <input
    className="w-full bg-latte-50 border border-latte-400 rounded-full px-5 py-3
               font-sans text-sm text-mocha-900 placeholder:text-mocha-500
               transition-colors duration-[150ms]
               hover:border-mocha-600
               focus:outline-none focus:border-bronze-500 focus:ring-1 focus:ring-bronze-500/50"
    placeholder={placeholder}
  />
</div>
```

---

## Badge / Tag

```tsx
{/* Dark theme — gold outline */}
<span className="inline-flex items-center px-3 py-1
                 font-sans text-xs font-medium uppercase tracking-wider
                 text-gold-500 border border-gold-500/50">
  {children}
</span>

{/* Light theme — bronze outline, pill */}
<span className="inline-flex items-center px-3 py-1 rounded-full
                 font-sans text-xs font-medium tracking-wide
                 text-bronze-500 border border-bronze-500/50 bg-bronze-100/50">
  {children}
</span>
```

---

## Image Gallery Grid

### Dark Theme (1png)
Mosaic of dark moody photography.

```tsx
<div className="grid grid-cols-2 md:grid-cols-4 gap-1">
  {images.map((img) => (
    <div key={img.src} className="relative aspect-square overflow-hidden group">
      <Image src={img.src} alt={img.alt} fill
        className="object-cover object-center transition-transform duration-[400ms] ease-out
                   group-hover:scale-110" />
      <div className="absolute inset-0 bg-gold-500/0 group-hover:bg-gold-500/10
                      transition-colors duration-[400ms] ease-out" />
    </div>
  ))}
</div>
```

---

## Focus Ring Standards

**Dark theme — apply to every interactive element:**
```
focus-visible:outline-none
focus-visible:ring-2
focus-visible:ring-gold-500
focus-visible:ring-offset-2
focus-visible:ring-offset-espresso-800
```

**Light theme:**
```
focus-visible:outline-none
focus-visible:ring-2
focus-visible:ring-bronze-500
focus-visible:ring-offset-2
focus-visible:ring-offset-latte-200
```

---

## Z-Index Scale

| Layer | Value | Usage |
|---|---|---|
| `z-0` | 0 | Default stacking |
| `z-10` | 10 | Cards, dropdowns |
| `z-20` | 20 | Modals backdrop |
| `z-30` | 30 | Modals content |
| `z-40` | 40 | Toasts, notifications |
| `z-50` | 50 | Navigation (fixed) |

---

## Responsive Breakpoints (Tailwind v4 defaults)

| Prefix | Min-width | Behaviour |
|---|---|---|
| *(none)* | 0px | Mobile base |
| `sm:` | 640px | Large phones |
| `md:` | 768px | Tablet — split layouts, 2-col grids |
| `lg:` | 1024px | Desktop |
| `xl:` | 1280px | Wide desktop |
| `2xl:` | 1536px | Large monitors |

**Dark hero:** collapses to single column on mobile — image stacks above text.
**Light hero:** image hidden on mobile, content full-width.
**Features bar:** 2-col on mobile, 4-col on `md:`.
