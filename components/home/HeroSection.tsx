import Image from "next/image";
import Link from "next/link";
import ReserveModal from "@/components/home/ReserveModal";

const HERO_IMAGE =
  "https://images.pexels.com/photos/1307698/pexels-photo-1307698.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&dpr=1";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* Background image */}
      <Image
        src={HERO_IMAGE}
        alt="Warm interior of Brew & Co coffee shop in Karaköy"
        fill
        className="object-cover object-center"
        priority
        sizes="100vw"
      />

      {/* Gradient overlay — darkens left, fades right */}
      <div className="absolute inset-0 bg-gradient-to-r from-mocha-950/90 via-mocha-950/65 to-mocha-950/25" />

      {/* Content */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-16 min-h-screen flex items-center">
        <div className="max-w-xl flex flex-col gap-6 py-24 md:py-0">
          {/* Eyebrow */}
          <div className="flex items-center gap-3 text-bronze-300">
            <span className="w-6 h-px bg-bronze-300" />
            <span className="font-sans text-sm font-medium tracking-wide">
              Est. 2023 · Karaköy, Istanbul
            </span>
          </div>

          {/* Dual-serif heading */}
          <h1 className="leading-[1.05]">
            <span className="block font-display text-5xl md:text-7xl font-extrabold text-latte-50 tracking-tight">
              Coffee Crafted for
            </span>
            <span className="block font-display text-5xl md:text-7xl font-bold italic text-bronze-300 tracking-tight">
              Every Moment
            </span>
          </h1>

          <p className="font-sans text-base md:text-lg text-latte-300 leading-relaxed max-w-md">
            Specialty coffee, house-baked pastries, and a warm community in
            the heart of Karaköy. Come as you are — stay as long as you like.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full
                         bg-mocha-900 text-white font-sans text-sm font-semibold tracking-wide
                         transition-colors duration-[250ms] hover:bg-mocha-800
                         focus-visible:outline-none focus-visible:ring-2
                         focus-visible:ring-bronze-300 focus-visible:ring-offset-2
                         focus-visible:ring-offset-mocha-950"
            >
              Explore Menu
            </Link>
            <ReserveModal
              triggerLabel="Reserve a Table"
              triggerVariant="outline"
              triggerClassName="!text-latte-50 !border-latte-300 hover:!bg-latte-50/10"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
