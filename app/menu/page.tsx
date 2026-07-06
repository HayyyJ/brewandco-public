import type { Metadata } from "next";
import { CATEGORIES, getItemsByCategory } from "@/lib/menu";
import CategoryNav from "@/components/menu/CategoryNav";
import MenuSection from "@/components/menu/MenuSection";

export const metadata: Metadata = {
  title: "Menu — Brew & Co",
  description:
    "Specialty coffee, fresh pastries, sandwiches, and cold drinks. Browse the full Brew & Co menu.",
};

export default function MenuPage() {
  return (
    <div className="bg-latte-200 min-h-screen">
      {/* Page heading */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-16 pt-12 pb-8">
        <div className="flex flex-col gap-3 max-w-lg">
          <div className="flex items-center gap-2 text-bronze-500">
            <span className="w-6 h-px bg-bronze-500" />
            <span className="font-sans text-sm font-medium">Karaköy, Istanbul</span>
          </div>
          <h1 className="leading-tight">
            <span className="block font-display text-4xl md:text-5xl font-extrabold text-mocha-900">
              Everything we make,
            </span>
            <span className="block font-display text-4xl md:text-5xl font-bold italic text-bronze-500">
              made with care.
            </span>
          </h1>
          <p className="font-sans text-base text-mocha-700 leading-relaxed max-w-sm">
            All beans sourced directly. All pastries baked fresh each morning.
            No shortcuts.
          </p>
        </div>
      </div>

      {/* Sticky category nav */}
      <CategoryNav />

      {/* Menu sections */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-16 py-12 flex flex-col gap-20">
        {CATEGORIES.map((category) => (
          <MenuSection
            key={category}
            category={category}
            items={getItemsByCategory(category)}
          />
        ))}
      </div>
    </div>
  );
}
