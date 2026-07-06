"use client";

import { useState, useEffect } from "react";
import { CATEGORIES, Category } from "@/lib/menu";

export default function CategoryNav() {
  const [active, setActive] = useState<Category>(CATEGORIES[0]);

  // IntersectionObserver — update active tab as user scrolls
  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    CATEGORIES.forEach((cat) => {
      const id = cat.toLowerCase().replace(/\s+/g, "-");
      const el = document.getElementById(id);
      if (!el) return;

      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(cat);
        },
        { rootMargin: "-20% 0px -65% 0px" }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  function scrollToCategory(cat: Category) {
    const id = cat.toLowerCase().replace(/\s+/g, "-");
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    setActive(cat);
  }

  return (
    <div className="sticky top-[65px] z-40 bg-latte-50/95 backdrop-blur-sm border-b border-latte-400">
      <div className="max-w-[1440px] mx-auto px-6 md:px-16">
        <div className="flex items-center gap-0 overflow-x-auto scrollbar-none">
          {CATEGORIES.map((cat) => {
            const isActive = active === cat;
            return (
              <button
                key={cat}
                onClick={() => scrollToCategory(cat)}
                className={`
                  flex-shrink-0 px-5 py-4 font-sans text-sm font-medium tracking-wide
                  border-b-2 transition-colors duration-[200ms] ease-out
                  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset
                  focus-visible:ring-bronze-500
                  ${isActive
                    ? "text-mocha-900 border-bronze-500"
                    : "text-mocha-600 border-transparent hover:text-mocha-900 hover:border-latte-400"
                  }
                `}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
