"use client";

import { useState, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import { X, Check } from "lucide-react";
import Button from "@/components/ui/Button";

interface ReserveModalProps {
  triggerLabel?: string;
  triggerVariant?: "primary" | "outline";
  triggerClassName?: string;
}

const TIME_SLOTS = Array.from({ length: 31 }, (_, i) => {
  const totalMinutes = 7 * 60 + i * 30;
  const h = Math.floor(totalMinutes / 60).toString().padStart(2, "0");
  const m = (totalMinutes % 60).toString().padStart(2, "0");
  return `${h}:${m}`;
});

const ATTENDANCE_OPTIONS = ["1–2 guests", "3–4 guests", "5–6 guests", "7+ guests"];

const inputClass =
  "w-full bg-latte-50 border border-latte-400 rounded-full px-5 py-3 font-sans text-sm text-mocha-900 placeholder:text-mocha-500 transition-colors duration-[150ms] hover:border-mocha-600 focus:outline-none focus:border-bronze-500 focus:ring-1 focus:ring-bronze-500/50";

const labelClass = "font-sans text-xs font-medium tracking-wide text-mocha-700 mb-1 block";

export default function ReserveModal({
  triggerLabel = "Reserve a Table",
  triggerVariant = "primary",
  triggerClassName = "",
}: ReserveModalProps) {
  const [mounted, setMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", size: "", date: "", time: "" });

  // createPortal needs document to be available
  useEffect(() => { setMounted(true); }, []);

  const close = useCallback(() => {
    setIsOpen(false);
    setTimeout(() => setIsSubmitted(false), 300);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, close]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name || !form.size || !form.date || !form.time) return;
    setIsSubmitted(true);
  }

  const modalContent = isOpen ? (
    /* Outer overlay — rendered via portal directly on body, outside any stacking context */
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-mocha-950/60 backdrop-blur-sm"
        onClick={close}
      />

      {/* Panel */}
      <div className="relative z-10 bg-latte-50 rounded-3xl shadow-2xl w-full max-w-md flex flex-col max-h-[90vh]">

        {/* Sticky header — always visible even when content scrolls */}
        <div className="px-8 pt-8 pb-2 flex-shrink-0 relative">
          <button
            onClick={close}
            aria-label="Close"
            className="absolute top-5 right-5 p-1.5 text-mocha-500 hover:text-mocha-900 transition-colors rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze-500"
          >
            <X size={20} strokeWidth={1.5} />
          </button>

          {!isSubmitted && (
            <div>
              <div className="flex items-center gap-2 text-bronze-500 mb-2">
                <span className="w-5 h-px bg-bronze-500" />
                <span className="font-sans text-xs font-medium tracking-wide">
                  Karaköy, Istanbul
                </span>
              </div>
              <h2 className="font-display text-2xl font-bold text-mocha-900">
                Reserve a Table
              </h2>
              <p className="font-sans text-sm text-mocha-600 mt-1">
                We&apos;ll hold your spot. Walk-ins always welcome too.
              </p>
            </div>
          )}
        </div>

        {/* Scrollable body */}
        <div className="overflow-y-auto px-8 pb-8 pt-4 flex-1">
          {isSubmitted ? (
            <div className="text-center py-4 flex flex-col items-center gap-5">
              <div className="w-16 h-16 rounded-full bg-bronze-100 flex items-center justify-center">
                <Check className="text-bronze-500" size={32} strokeWidth={1.5} />
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="font-display text-2xl font-bold text-mocha-900">
                  Table Reserved!
                </h3>
                <p className="font-sans text-sm text-mocha-700 leading-relaxed">
                  We&apos;ve received your request and will confirm shortly.
                  See you soon at Brew &amp; Co, Karaköy.
                </p>
              </div>
              <Button variant="outline" onClick={close}>Close</Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <label className={labelClass}>Your Name</label>
                <input
                  type="text"
                  className={inputClass}
                  placeholder="e.g. Defne Kaya"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                />
              </div>

              <div>
                <label className={labelClass}>Party Size</label>
                <select
                  className={inputClass}
                  value={form.size}
                  onChange={(e) => setForm({ ...form, size: e.target.value })}
                  required
                >
                  <option value="" disabled>Select size…</option>
                  {ATTENDANCE_OPTIONS.map((o) => (
                    <option key={o} value={o}>{o}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className={labelClass}>Preferred Date</label>
                <input
                  type="date"
                  className={inputClass}
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  required
                />
              </div>

              <div>
                <label className={labelClass}>Preferred Time</label>
                <select
                  className={inputClass}
                  value={form.time}
                  onChange={(e) => setForm({ ...form, time: e.target.value })}
                  required
                >
                  <option value="" disabled>Select time…</option>
                  {TIME_SLOTS.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>

              <Button type="submit" variant="primary" className="mt-2 w-full">
                Confirm Reservation
              </Button>
            </form>
          )}
        </div>
      </div>
    </div>
  ) : null;

  return (
    <>
      <Button
        variant={triggerVariant}
        onClick={() => setIsOpen(true)}
        className={triggerClassName}
      >
        {triggerLabel}
      </Button>

      {/* Portal renders outside any stacking context — modal always covers the full viewport */}
      {mounted && createPortal(modalContent, document.body)}
    </>
  );
}
