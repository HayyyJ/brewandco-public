"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Coffee } from "lucide-react";
import ReserveModal from "@/components/home/ReserveModal";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Menu", href: "/menu" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="w-full bg-latte-50/95 backdrop-blur-sm border-b border-latte-400 sticky top-0 z-50">
      <div className="max-w-[1440px] mx-auto px-6 md:px-16 py-4 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 flex-shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze-500 rounded-full"
        >
          <Coffee size={20} className="text-bronze-500" strokeWidth={1.5} />
          <span className="font-display text-xl font-bold text-mocha-900 tracking-tight">
            Brew &amp; Co
          </span>
        </Link>

        {/* Desktop nav — centered */}
        <nav className="hidden md:flex items-center gap-8 flex-1 justify-center">
          {NAV_LINKS.map(({ label, href }) => {
            const isActive = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={`
                  font-sans text-sm font-medium tracking-wide
                  relative pb-0.5
                  after:absolute after:bottom-0 after:left-0 after:w-full after:h-px after:bg-mocha-900
                  after:transition-transform after:duration-[200ms] after:ease-out
                  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze-500 rounded-sm
                  ${isActive
                    ? "text-mocha-900 after:scale-x-100"
                    : "text-mocha-700 hover:text-mocha-900 after:scale-x-0 hover:after:scale-x-100"
                  }
                `}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop actions */}
        <div className="hidden md:flex items-center gap-3 flex-shrink-0">
          <ReserveModal triggerLabel="Reserve a Table" triggerVariant="primary" />
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMobileOpen((o) => !o)}
          className="md:hidden p-2 text-mocha-800 hover:text-mocha-900 transition-colors
                     focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze-500 rounded-full"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-latte-50 border-t border-latte-400 px-6 py-5 flex flex-col gap-4">
          {NAV_LINKS.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setMobileOpen(false)}
              className={`font-sans text-base font-medium py-1 transition-colors ${
                pathname === href ? "text-mocha-900" : "text-mocha-700 hover:text-mocha-900"
              }`}
            >
              {label}
            </Link>
          ))}
          <div className="pt-2">
            <ReserveModal triggerLabel="Reserve a Table" triggerVariant="primary" />
          </div>
        </div>
      )}
    </header>
  );
}
