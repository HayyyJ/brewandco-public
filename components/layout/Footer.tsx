import Link from "next/link";
import { Coffee, MapPin, Clock } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-latte-50 border-t border-latte-400">
      <div className="max-w-[1440px] mx-auto px-6 md:px-16 py-16 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-16">
        {/* Brand */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <Coffee size={20} className="text-bronze-500" strokeWidth={1.5} />
            <span className="font-display text-xl font-bold text-mocha-900">
              Brew &amp; Co
            </span>
          </div>
          <p className="font-sans text-sm text-mocha-700 leading-relaxed max-w-xs">
            Specialty coffee in the heart of Karaköy. Come as you are —
            stay as long as you like.
          </p>
          <div className="flex gap-2 mt-2">
            <span className="inline-flex items-center px-2.5 py-1 rounded-full font-sans text-xs font-medium text-bronze-600 border border-bronze-400/50 bg-bronze-100/50">
              Open Talk Sundays
            </span>
            <span className="inline-flex items-center px-2.5 py-1 rounded-full font-sans text-xs font-medium text-mocha-700 border border-latte-400 bg-latte-300/60">
              Tasting Saturdays
            </span>
          </div>
        </div>

        {/* Nav */}
        <div className="flex flex-col gap-3">
          <h3 className="font-sans text-xs font-semibold uppercase tracking-widest text-mocha-500 mb-1">
            Navigate
          </h3>
          {[
            { label: "Home", href: "/" },
            { label: "Menu", href: "/menu" },
            { label: "About Us", href: "/about" },
          ].map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              className="font-sans text-sm text-mocha-700 hover:text-mocha-900 transition-colors duration-[150ms] w-fit"
            >
              {label}
            </Link>
          ))}
        </div>

        {/* Contact / Hours */}
        <div className="flex flex-col gap-4">
          <h3 className="font-sans text-xs font-semibold uppercase tracking-widest text-mocha-500">
            Find Us
          </h3>
          <div className="flex items-start gap-2 text-mocha-700">
            <MapPin size={16} className="mt-0.5 flex-shrink-0 text-bronze-500" strokeWidth={1.5} />
            <span className="font-sans text-sm leading-relaxed">
              Karaköy Mahallesi<br />
              Beyoğlu, Istanbul, Türkiye
            </span>
          </div>
          <div className="flex items-start gap-2 text-mocha-700">
            <Clock size={16} className="mt-0.5 flex-shrink-0 text-bronze-500" strokeWidth={1.5} />
            <div className="font-sans text-sm leading-relaxed">
              <p>Mon – Fri &nbsp; 07:00 – 22:00</p>
              <p>Sat – Sun &nbsp; 08:00 – 23:00</p>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-latte-400 px-6 md:px-16 py-5">
        <p className="font-sans text-xs text-mocha-500 text-center">
          &copy; {new Date().getFullYear()} Brew &amp; Co · Karaköy, Istanbul
        </p>
      </div>
    </footer>
  );
}
