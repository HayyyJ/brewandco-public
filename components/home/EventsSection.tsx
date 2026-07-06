import Image from "next/image";
import { Calendar, Clock } from "lucide-react";
import { getEventsByType } from "@/lib/events";
import Badge from "@/components/ui/Badge";

export default function EventsSection() {
  const talks = getEventsByType("open-talk").slice(0, 2);
  const tastings = getEventsByType("coffee-tasting").slice(0, 2);

  return (
    <section id="events" className="bg-latte-100 py-20 md:py-32">
      <div className="max-w-[1440px] mx-auto px-6 md:px-16">
        {/* Section heading */}
        <div className="flex flex-col gap-3 max-w-lg mb-12">
          <div className="flex items-center gap-2 text-bronze-500">
            <span className="w-6 h-px bg-bronze-500" />
            <span className="font-sans text-sm font-medium">What&apos;s On</span>
          </div>
          <h2 className="leading-tight">
            <span className="block font-display text-4xl md:text-5xl font-extrabold text-mocha-900">
              Upcoming
            </span>
            <span className="block font-display text-4xl md:text-5xl font-bold italic text-bronze-500">
              Events
            </span>
          </h2>
          <p className="font-sans text-base text-mocha-700 leading-relaxed max-w-sm">
            Community talks every Sunday. Coffee tastings every Saturday morning.
            Always free, always open.
          </p>
        </div>

        {/* Two columns: talks | tastings */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {/* Open Talk column */}
          <div className="flex flex-col gap-5">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-widest text-mocha-500 pb-3 border-b border-latte-400">
              Open Talk Sundays · 6:00 PM
            </h3>
            {talks.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>

          {/* Tasting column */}
          <div className="flex flex-col gap-5">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-widest text-mocha-500 pb-3 border-b border-latte-400">
              Coffee Tasting Saturdays · 10:00 AM
            </h3>
            {tastings.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function EventCard({
  event,
}: {
  event: ReturnType<typeof getEventsByType>[number];
}) {
  const typeLabel =
    event.type === "open-talk" ? "Open Talk" : "Coffee Tasting";

  return (
    <article className="flex flex-col bg-latte-50 rounded-2xl border border-latte-400 overflow-hidden group transition-all duration-[300ms] hover:shadow-[0_10px_24px_-4px_rgb(42_20_9/0.12)]">
      {/* Image */}
      <div className="relative h-44 overflow-hidden">
        <Image
          src={event.imageUrl}
          alt={event.imageAlt}
          fill
          className="object-cover object-center transition-transform duration-[400ms] group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col gap-3">
        <Badge>{typeLabel}</Badge>
        <h4 className="font-display text-xl font-semibold text-mocha-900 leading-snug">
          {event.title}
        </h4>

        <div className="flex flex-wrap gap-4 text-mocha-600">
          <span className="flex items-center gap-1.5 font-sans text-xs">
            <Calendar size={13} strokeWidth={1.5} />
            {event.displayDate}
          </span>
          <span className="flex items-center gap-1.5 font-sans text-xs">
            <Clock size={13} strokeWidth={1.5} />
            {event.displayTime}
          </span>
        </div>

        <p className="font-sans text-sm text-mocha-700 leading-relaxed">
          {event.description}
        </p>
      </div>
    </article>
  );
}
